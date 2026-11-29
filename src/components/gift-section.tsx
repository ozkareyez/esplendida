import Link from "next/link";
import { ArrowRight, Gift, Heart, Sparkles, Star } from "lucide-react";

const GIFTS = [
  {
    title: "Maquillaje para brillar",
    description: "Paletas, labiales y sets listos para sorprender.",
    href: "/tienda/maquillaje",
    Icon: Sparkles,
  },
  {
    title: "Rutinas de cuidado",
    description: "Sérums y humectantes para mimar su piel.",
    href: "/tienda/skincare",
    Icon: Heart,
  },
  {
    title: "Cabello renovado",
    description: "Keratina y aceites para un acabado espectacular.",
    href: "/tienda/capilar",
    Icon: Gift,
  },
];

export function GiftSection() {
  return (
    <section className="relative isolate overflow-hidden py-20 text-white lg:py-28">
      <div
        className="absolute inset-0 -z-20 bg-[linear-gradient(155deg,#9E144C_0%,#BE185D_52%,#8E123F_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-accent/20 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 right-0 -z-10 h-96 w-96 rounded-full bg-primary-light/30 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(circle_at_20%_30%,white_1px,transparent_1px),radial-gradient(circle_at_75%_65%,white_1px,transparent_1px)] [background-size:90px_90px,130px_130px]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4 lg:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <Star className="h-3.5 w-3.5 fill-accent" aria-hidden="true" />
            Diciembre
          </span>
          <h2 className="text-h2 mt-6">
            Regalos bajo el <span className="text-accent">árbol</span>
          </h2>
          <p className="text-body mx-auto mt-4 max-w-xl text-white/75">
            Tres formas de acertar con quien más quieres, sin salir de casa.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-7">
          {GIFTS.map(({ title, description, href, Icon }) => (
            <Link
              key={title}
              href={href}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-7 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-[#9E144C] lg:p-8"
            >
              <span
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-80"
                aria-hidden="true"
              />
              <span
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 blur-xl"
                aria-hidden="true"
              />
              <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-accent/5 text-accent ring-1 ring-accent/40">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-h3 relative mt-6">{title}</h3>
              <p className="text-body-sm relative mt-2 text-white/70">{description}</p>
              <span className="relative mt-7 inline-flex items-center gap-2 text-body-sm font-semibold text-accent">
                Ver regalos
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
