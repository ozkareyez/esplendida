import type { Prisma } from "@prisma/client";
import { applyStockMovement } from "@/lib/inventory";
import { slugify } from "@/lib/utils";

type Tx = Prisma.TransactionClient;

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

export interface ToneInput {
  id?: string;
  name: string;
  colorName: string;
  colorHex: string;
  imageUrl: string | null;
  price: number;
  stock: number;
}

export class ToneValidationError extends Error {}

export function parseTones(value: unknown): ToneInput[] {
  if (!Array.isArray(value)) return [];

  return value.map((raw, index) => {
    const tone = (raw ?? {}) as Record<string, unknown>;
    const name = typeof tone.name === "string" ? tone.name.trim() : "";
    const colorHex = typeof tone.colorHex === "string" ? tone.colorHex.trim() : "";

    if (!name) {
      throw new ToneValidationError(`El tono ${index + 1} necesita un nombre`);
    }
    if (!HEX_COLOR.test(colorHex)) {
      throw new ToneValidationError(
        `El tono ${name} necesita un color hexadecimal válido (#RRGGBB)`
      );
    }

    const price = Number(tone.price);
    if (!Number.isFinite(price) || price < 0) {
      throw new ToneValidationError(`El precio del tono ${name} no es válido`);
    }

    const stock = Number(tone.stock);
    if (!Number.isInteger(stock) || stock < 0) {
      throw new ToneValidationError(`El stock del tono ${name} no es válido`);
    }

    const imageUrl =
      typeof tone.imageUrl === "string" && tone.imageUrl.trim() ? tone.imageUrl.trim() : null;
    const id = typeof tone.id === "string" && tone.id.trim() ? tone.id.trim() : undefined;

    return {
      id,
      name,
      colorName: name,
      colorHex,
      imageUrl,
      price,
      stock,
    };
  });
}

export function isValidColorHex(value: unknown): value is string {
  return typeof value === "string" && HEX_COLOR.test(value.trim());
}

export async function uniqueVariantSku(
  tx: Tx,
  productSlug: string,
  name: string,
  excludeId?: string
): Promise<string> {
  const base = `${productSlug}-${slugify(name) || "tono"}`;
  let sku = base;
  let suffix = 2;

  while (true) {
    const existing = await tx.productVariant.findUnique({ where: { sku } });
    if (!existing || existing.id === excludeId) return sku;
    sku = `${base}-${suffix++}`;
  }
}

export async function syncProductTones(
  tx: Tx,
  product: { id: string; slug: string },
  tones: ToneInput[],
  basePrice: number,
  createdById: string | null
): Promise<void> {
  const existing = await tx.productVariant.findMany({
    where: { productId: product.id },
    select: {
      id: true,
      stock: true,
      colorHex: true,
      orderItems: { select: { id: true } },
    },
  });

  const toneIds = new Set(existing.filter((v) => v.colorHex).map((v) => v.id));
  for (const tone of tones) {
    if (tone.id && !toneIds.has(tone.id)) {
      throw new ToneValidationError("Uno de los tonos no pertenece a este producto");
    }
  }

  if (tones.length === 0) {
    for (const variant of existing) {
      if (variant.colorHex && variant.orderItems.length === 0) {
        await tx.productVariant.delete({ where: { id: variant.id } });
      }
    }
    const hasBaseVariant = existing.some((v) => !v.colorHex);
    if (!hasBaseVariant) {
      await tx.productVariant.create({
        data: {
          productId: product.id,
          sku: await uniqueVariantSku(tx, product.slug, "Único"),
          name: "Único",
          price: basePrice,
          stock: 0,
          minStock: 0,
        },
      });
    }
    await tx.product.update({ where: { id: product.id }, data: { price: basePrice } });
    return;
  }

  const submittedIds = new Set(tones.map((t) => t.id).filter(Boolean) as string[]);

  for (const tone of tones) {
    if (tone.id) {
      const current = existing.find((v) => v.id === tone.id)!;
      await tx.productVariant.update({
        where: { id: tone.id },
        data: {
          name: tone.name,
          colorName: tone.colorName,
          colorHex: tone.colorHex,
          imageUrl: tone.imageUrl,
          price: tone.price,
          sku: await uniqueVariantSku(tx, product.slug, tone.name, tone.id),
        },
      });

      const delta = tone.stock - current.stock;
      if (delta !== 0) {
        await applyStockMovement(tx, {
          variantId: tone.id,
          type: "AJUSTE",
          delta,
          motivo: "Ajuste desde tonos",
          createdById,
        });
      }
    } else {
      const created = await tx.productVariant.create({
        data: {
          productId: product.id,
          sku: await uniqueVariantSku(tx, product.slug, tone.name),
          name: tone.name,
          colorName: tone.colorName,
          colorHex: tone.colorHex,
          imageUrl: tone.imageUrl,
          price: tone.price,
          stock: 0,
          minStock: 0,
        },
      });

      if (tone.stock > 0) {
        await applyStockMovement(tx, {
          variantId: created.id,
          type: "ENTRADA",
          delta: tone.stock,
          motivo: "Stock inicial del tono",
          createdById,
        });
      }
    }
  }

  for (const variant of existing) {
    const keep = submittedIds.has(variant.id) || (!variant.colorHex && variant.orderItems.length > 0);
    if (!keep && variant.orderItems.length === 0) {
      await tx.productVariant.delete({ where: { id: variant.id } });
    }
  }

  const minPrice = Math.min(...tones.map((t) => t.price));
  await tx.product.update({ where: { id: product.id }, data: { price: minPrice } });
}
