import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { navidadActiva } from "@/lib/navidad";

interface CategoryCard {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
}

const CATEGORY_IMAGES: Record<string, string> = {
  maquillaje: "/categorias/maquillaje.jpeg",
  skincare: "/categorias/facial.jpeg",
  facial: "/categorias/facial.jpeg",
  capilar: "/categorias/capilar.jpeg",
  corporal: "/categorias/corporal.jpeg",
  "cuidado-corporal": "/categorias/corporal.jpeg",
};

function getCategoryImage(category: CategoryCard): string | null {
  const key = category.slug.toLowerCase();
  if (CATEGORY_IMAGES[key]) return CATEGORY_IMAGES[key];
  const name = category.name.toLowerCase();
  if (name.includes("maquillaje")) return CATEGORY_IMAGES.maquillaje;
  if (name.includes("facial") || name.includes("skincare")) return CATEGORY_IMAGES.skincare;
  if (name.includes("capilar") || name.includes("cabello")) return CATEGORY_IMAGES.capilar;
  if (name.includes("corporal") || name.includes("cuerpo")) return CATEGORY_IMAGES.corporal;
  return category.imageUrl;
}

async function getCategories(): Promise<CategoryCard[]> {
  try {
    const { prisma } = await import("@/lib/prisma");
    return await prisma.category.findMany({
      where: { parentId: null, visible: true },
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, slug: true, description: true, imageUrl: true },
    });
  } catch (error) {
    console.error(
      "No se pudieron cargar las categorías:",
      error instanceof Error ? error.message : error
    );
    return [];
  }
}

export async function CategoriesGrid() {
  const navidad = navidadActiva();
  const categories = await getCategories();

  if (categories.length === 0) return null;

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Encabezado de sección */}
        <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
          {navidad ? (
            <>
              <p className="text-caption mb-3 text-primary animate-fade-in">Regalos de temporada</p>
              <h2 className="text-h2 animate-fade-in stagger-1">
                Encuentra el regalo{" "}
                <span className="text-primary">ideal</span>
              </h2>
              <p className="text-body mt-4 text-muted-foreground animate-fade-in stagger-2">
                Maquillaje, skincare y cuidado capilar para consentir a quien más quieres
              </p>
            </>
          ) : (
            <>
              <p className="text-caption mb-3 text-primary animate-fade-in">Categorías</p>
              <h2 className="text-h2 animate-fade-in stagger-1">
                Encuentra lo que{" "}
                <span className="text-primary">necesitas</span>
              </h2>
              <p className="text-body mt-4 text-muted-foreground animate-fade-in stagger-2">
                Seleccionamos cuidadosamente cada producto para tu rutina de belleza
              </p>
            </>
          )}
        </div>

        {/* Retícula — DESIGN.md §26 */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {categories.map((category) => {
            const imageSrc = getCategoryImage(category);
            return (
              <Link
                key={category.id}
                href={`/tienda/${category.slug}`}
                className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <article className="card-elevated overflow-hidden">
                  <div className="img-zoom-container relative aspect-[4/5]">
                    {imageSrc ? (
                      <Image
                        src={imageSrc}
                        alt=""
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="h-full w-full bg-primary-lighter" aria-hidden="true" />
                    )}
                  </div>

                  <div className="border-t border-primary/10 bg-white p-5 lg:p-6">
                    {category.description && (
                      <p className="text-caption mb-2 text-muted-foreground">{category.description}</p>
                    )}
                    <h3 className="text-h3 text-primary">
                      <span className="sr-only">Ver productos de </span>
                      {category.name}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-body-sm font-semibold text-primary">
                      Ver productos
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
