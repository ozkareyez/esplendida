import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { getSession, requireAdminApi } from "@/lib/auth-guard";
import { applyStockMovement } from "@/lib/inventory";
import { parseTones, ToneValidationError, uniqueVariantSku } from "@/lib/variants";

function revalidateProduct(slug: string) {
  revalidatePath(`/producto/${slug}`);
  revalidatePath("/tienda");
  revalidatePath("/");
}

export async function GET() {
  try {
    const denied = await requireAdminApi();
    if (denied) return denied;
    const { prisma } = await import("@/lib/prisma");
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        brand: { select: { name: true, slug: true } },
        category: { select: { name: true, slug: true } },
        variants: {
          orderBy: { createdAt: "asc" },
          select: {
            id: true,
            sku: true,
            name: true,
            price: true,
            barcode: true,
            stock: true,
            minStock: true,
            colorName: true,
            colorHex: true,
            imageUrl: true,
          },
        },
      },
    });
    return NextResponse.json(
      products.map((p) => {
        const v = p.variants[0];
        return {
          id: p.id,
          name: p.name,
          slug: p.slug,
          description: p.description,
          price: Number(p.price),
          images: p.images,
          active: p.active,
          featured: p.featured,
          brand: p.brand,
          category: p.category,
          brandId: p.brandId,
          categoryId: p.categoryId,
          sku: v?.sku ?? "",
          barcode: v?.barcode ?? "",
          stock: v?.stock ?? 0,
          minStock: v?.minStock ?? 0,
          tones: p.variants
            .filter((variant) => variant.colorHex)
            .map((variant) => ({
              id: variant.id,
              name: variant.colorName ?? variant.name,
              colorHex: variant.colorHex,
              imageUrl: variant.imageUrl ?? "",
              price: Number(variant.price),
              stock: variant.stock,
            })),
        };
      })
    );
  } catch (error) {
    console.error("GET /api/admin/productos error:", error);
    return NextResponse.json({ error: "No se pudieron cargar los productos" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const denied = await requireAdminApi();
    if (denied) return denied;
    const { prisma } = await import("@/lib/prisma");
    const session = await getSession();
    const body = await req.json();
    const { name, slug, description, price, images, active, featured, brandId, categoryId, barcode } =
      body;

    if (!name || !slug || !brandId || !categoryId || price === undefined || price === null) {
      return NextResponse.json({ error: "Faltan campos obligatorios" }, { status: 400 });
    }

    let tones;
    try {
      tones = parseTones(body.tones);
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof ToneValidationError ? error.message : "Tonos inválidos" },
        { status: 400 }
      );
    }

    if (barcode && typeof barcode === "string") {
      const exists = await prisma.productVariant.findUnique({ where: { barcode: barcode.trim() } });
      if (exists) {
        return NextResponse.json({ error: "El código de barras ya existe" }, { status: 400 });
      }
    }

    const result = await prisma.$transaction(async (tx) => {
      const created = await tx.product.create({
        data: {
          name,
          slug,
          description: description || null,
          price: tones.length ? Math.min(...tones.map((t) => t.price)) : Number(price),
          images: Array.isArray(images) ? images : [],
          active: Boolean(active),
          featured: Boolean(featured),
          brandId,
          categoryId,
        },
        include: {
          brand: { select: { name: true, slug: true } },
          category: { select: { name: true, slug: true } },
        },
      });

      let firstVariantId = "";
      if (tones.length > 0) {
        for (const [index, tone] of tones.entries()) {
          const variant = await tx.productVariant.create({
            data: {
              productId: created.id,
              sku: await uniqueVariantSku(tx, created.slug, tone.name),
              barcode: index === 0 && typeof barcode === "string" && barcode.trim() ? barcode.trim() : null,
              name: tone.name,
              colorName: tone.colorName,
              colorHex: tone.colorHex,
              imageUrl: tone.imageUrl,
              price: tone.price,
              stock: 0,
              minStock: index === 0 ? Number(body.minStock) || 0 : 0,
            },
          });
          if (index === 0) firstVariantId = variant.id;
          if (tone.stock > 0) {
            await applyStockMovement(tx, {
              variantId: variant.id,
              type: "ENTRADA",
              delta: tone.stock,
              motivo: "Stock inicial del tono",
              createdById: session?.user.id ?? null,
            });
          }
        }
      } else {
        const baseSku = `${created.slug}-unico`;
        const skuTaken = await tx.productVariant.findUnique({ where: { sku: baseSku } });
        const variant = await tx.productVariant.create({
          data: {
            productId: created.id,
            sku: skuTaken ? `${baseSku}-${created.id.slice(0, 8)}` : baseSku,
            barcode: typeof barcode === "string" && barcode.trim() ? barcode.trim() : null,
            name: "Único",
            price: Number(price),
            stock: Number(body.stock) || 0,
            minStock: Number(body.minStock) || 0,
          },
        });
        firstVariantId = variant.id;
      }

      const firstVariant = await tx.productVariant.findUnique({
        where: { id: firstVariantId },
        select: { sku: true, barcode: true, stock: true, minStock: true },
      });

      return { product: created, variant: firstVariant };
    });

    revalidateProduct(result.product.slug);

    return NextResponse.json(
      {
        id: result.product.id,
        name: result.product.name,
        slug: result.product.slug,
        description: result.product.description,
        price: Number(result.product.price),
        images: result.product.images,
        active: result.product.active,
        featured: result.product.featured,
        brand: result.product.brand,
        category: result.product.category,
        brandId: result.product.brandId,
        categoryId: result.product.categoryId,
        sku: result.variant?.sku ?? "",
        barcode: result.variant?.barcode ?? "",
        stock: result.variant?.stock ?? 0,
        minStock: result.variant?.minStock ?? 0,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/productos error:", error);
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ error: "El slug ya existe" }, { status: 400 });
    }
    return NextResponse.json({ error: "No se pudo crear el producto" }, { status: 500 });
  }
}
