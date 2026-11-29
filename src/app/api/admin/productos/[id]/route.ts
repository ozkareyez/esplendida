import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { getSession, requireAdminApi } from "@/lib/auth-guard";
import { parseTones, syncProductTones, ToneValidationError } from "@/lib/variants";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const denied = await requireAdminApi();
    if (denied) return denied;
    const { prisma } = await import("@/lib/prisma");
    const session = await getSession();
    const { id } = await params;
    const body = await req.json();
    const { name, slug, description, price, images, active, featured, brandId, categoryId } = body;

    const barcode =
      typeof body.barcode === "string" && body.barcode.trim() ? body.barcode.trim() : undefined;
    const minStock =
      body.minStock !== undefined && body.minStock !== null ? Number(body.minStock) : undefined;
    const hasTonesPayload = Array.isArray(body.tones);

    let tones;
    try {
      tones = hasTonesPayload ? parseTones(body.tones) : null;
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof ToneValidationError ? error.message : "Tonos inválidos" },
        { status: 400 }
      );
    }

    if (barcode) {
      const existing = await prisma.productVariant.findFirst({
        where: { barcode, NOT: { productId: id } },
        select: { id: true },
      });
      if (existing) {
        return NextResponse.json({ error: "El código de barras ya existe" }, { status: 400 });
      }
    }

    const product = await prisma.$transaction(async (tx) => {
      const updated = await tx.product.update({
        where: { id },
        data: {
          name,
          slug,
          description: description === undefined ? undefined : description || null,
          price: !hasTonesPayload && price !== undefined && price !== null ? Number(price) : undefined,
          images: Array.isArray(images) ? images : undefined,
          active: typeof active === "boolean" ? active : undefined,
          featured: typeof featured === "boolean" ? featured : undefined,
          brandId: brandId || undefined,
          categoryId: categoryId || undefined,
        },
        include: {
          brand: { select: { name: true, slug: true } },
          category: { select: { name: true, slug: true } },
        },
      });

      if (tones) {
        await syncProductTones(
          tx,
          { id: updated.id, slug: updated.slug },
          tones,
          Number(price) || 0,
          session?.user.id ?? null
        );
      }

      if (barcode !== undefined || minStock !== undefined) {
        const first = await tx.productVariant.findFirst({
          where: { productId: id },
          orderBy: { createdAt: "asc" },
          select: { id: true },
        });
        if (first) {
          await tx.productVariant.update({
            where: { id: first.id },
            data: {
              barcode: barcode === undefined ? undefined : barcode || null,
              minStock,
            },
          });
        }
      }

      return updated;
    });

    revalidatePath(`/producto/${product.slug}`);
    revalidatePath("/tienda");
    revalidatePath("/");

    const variants = await prisma.productVariant.findMany({
      where: { productId: id },
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        sku: true,
        name: true,
        barcode: true,
        stock: true,
        minStock: true,
        colorName: true,
        colorHex: true,
        imageUrl: true,
        price: true,
      },
    });
    const v = variants[0] ?? { sku: "", barcode: "", stock: 0, minStock: 0 };

    return NextResponse.json({
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: Number(product.price),
      images: product.images,
      active: product.active,
      featured: product.featured,
      brand: product.brand,
      category: product.category,
      brandId: product.brandId,
      categoryId: product.categoryId,
      sku: v.sku,
      barcode: v.barcode ?? "",
      stock: v.stock,
      minStock: v.minStock,
      tones: variants
        .filter((variant) => variant.colorHex)
        .map((variant) => ({
          id: variant.id,
          name: variant.colorName ?? variant.name,
          colorHex: variant.colorHex,
          imageUrl: variant.imageUrl ?? "",
          price: Number(variant.price),
          stock: variant.stock,
        })),
    });
  } catch (error) {
    console.error("PUT /api/admin/productos/[id] error:", error);
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
      }
      if (error.code === "P2002") {
        return NextResponse.json({ error: "El slug ya existe" }, { status: 400 });
      }
    }
    return NextResponse.json({ error: "No se pudo actualizar el producto" }, { status: 500 });
  }
}
