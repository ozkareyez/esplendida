import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Droplets,
  Eye,
  MapPin,
  Paintbrush,
  Scissors,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { BUSINESS, MAPS_DIRECTIONS_URL, whatsappLink } from "@/lib/negocio";

export const metadata: Metadata = {
  title: "Servicios de belleza",
  description:
    "Limpieza facial, pestañas, diseño de cejas y depilación con cera en el salón Espléndida. Cotiza tu cita por WhatsApp.",
};

const SERVICES = [
  {
    icon: Droplets,
    name: "Limpieza facial",
    tagline: "Dale a tu piel el cuidado que merece. ✨",
    description:
      "Disfruta de una experiencia de limpieza facial enfocada en mejorar la apariencia de tu piel, eliminar impurezas, favorecer su renovación y devolverle una sensación de frescura, suavidad y luminosidad.",
    pointsLabel: "¿Qué puedes conseguir con este tratamiento?",
    points: [
      "Tratamientos personalizados.",
      "Eliminación de impurezas superficiales.",
      "Mejor apariencia y textura de la piel.",
      "Una agradable sensación de hidratación y bienestar.",
    ],
  },
  {
    icon: Eye,
    name: "Pestañas",
    tagline: "Realza tu mirada y descubre el diseño de pestañas ideal para ti. 💗",
    description:
      "Trabajamos con fibras tecnológicas para crear diferentes estilos y efectos que aportan personalidad, definición y un acabado especial a tu mirada.",
    pointsLabel: "Nuestros diseños:",
    points: [
      "Efecto hawaiano.",
      "Efecto aurora.",
      "Diseños personalizados.",
      "Diferentes estilos y volúmenes según tu preferencia.",
    ],
  },
  {
    icon: Paintbrush,
    name: "Diseño de cejas",
    tagline: "Tus cejas también merecen un diseño especial. ✨",
    description:
      "Realizamos diseños personalizados teniendo en cuenta tus facciones y rasgos faciales, buscando armonizar tu mirada y resaltar la expresión natural de tu rostro.",
    pointsLabel: "Nuestro servicio incluye:",
    points: [
      "Diseño de cejas de acuerdo con tus facciones.",
      "Depilación con cera.",
      "Aplicación de henna para aportar definición y un acabado más marcado.",
    ],
  },
  {
    icon: Scissors,
    name: "Depilación con cera",
    tagline: "Regálale a tu piel una sensación de suavidad y frescura.",
    description:
      "Retiramos el vello desde la raíz para dejar tu piel delicada, suave y libre de vello por más tiempo. ¡Un momento de cuidado para ti! 💗",
    pointsLabel: "Zonas:",
    points: [
      "Bikini parcial y completo.",
      "Axilas.",
      "Media pierna o pierna completa.",
      "Otras zonas.",
    ],
  },
];

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="El salón"
        title="Servicios de belleza"
        description="Además de nuestra tienda, en Espléndida realizamos tratamientos faciales, pestañas, cejas y depilación con manos expertas y productos de calidad."
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Servicios" }]}
      />

      <section className="container mx-auto px-4 py-14 lg:px-6 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.name}
                className="card-elevated flex flex-col p-6 lg:p-8"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-lighter text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>

                <h2 className="text-h3 mt-5 font-bold text-foreground">{service.name}</h2>
                <p className="text-body-sm mt-2 font-medium text-foreground/90">
                  {service.tagline}
                </p>
                <p className="text-body-sm mt-2 text-muted-foreground">{service.description}</p>

                <p className="text-body-sm mt-5 font-semibold text-foreground">
                  {service.pointsLabel}
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-body-sm text-foreground/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(`Hola Espléndida, quiero cotizar el servicio de ${service.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center justify-center gap-1.5 self-start text-body-sm font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Cotiza tu cita por WhatsApp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start gap-6 rounded-2xl border border-border bg-primary-lighter/40 p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-primary">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-body font-semibold text-foreground">Te atendemos en el salón</p>
              <p className="text-body-sm mt-0.5 text-muted-foreground">
                {BUSINESS.address}
                {BUSINESS.city ? `, ${BUSINESS.city}` : ""}
                {BUSINESS.schedule ? ` · ${BUSINESS.schedule}` : ""}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink("Hola Espléndida, quiero agendar una cita.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex min-h-11 items-center gap-2"
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              Agendar cita
            </a>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex min-h-11 items-center gap-2"
            >
              Cómo llegar
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/tienda"
            className="inline-flex min-h-11 items-center gap-1.5 text-body-sm font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Ver los productos que usamos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
