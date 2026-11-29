"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, User, Menu, X, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { cloudinary, IMG } from "@/lib/cdn";
import { useCart } from "@/hooks/use-cart";
import { useMounted } from "@/hooks/use-mounted";
import { navidadActiva } from "@/lib/navidad";

const NAV_ITEMS = [
  { label: "Tienda", href: "/tienda" },
  { label: "Maquillaje", href: "/tienda/maquillaje" },
  { label: "Skincare", href: "/tienda/skincare" },
  { label: "Cuidado Capilar", href: "/tienda/capilar" },
  { label: "Marcas", href: "/marcas" },
  { label: "Servicios", href: "/servicios" },
  { label: "Nosotros", href: "/nosotros" },
];

const CHRISTMAS_ANNOUNCEMENT = "Pedidos hasta el 20 de diciembre llegan a tiempo";

const ANNOUNCEMENTS = [
  "Belleza con brillo propio: maquillaje, skincare y cuidado capilar",
  "Asesoría personalizada por WhatsApp para encontrar tu look ideal",
  "Descubre nuestras marcas aliadas en un solo lugar",
];

const ICON_BUTTON =
  "inline-flex h-11 w-11 items-center justify-center rounded-lg text-primary-deep transition-colors duration-200 hover:bg-white/60 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary-lighter";

export function Header() {
  const navidad = navidadActiva();
  const announcements = navidad ? [CHRISTMAS_ANNOUNCEMENT, ...ANNOUNCEMENTS] : ANNOUNCEMENTS;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const mounted = useMounted();
  const itemCount = useCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(
      () => setAnnouncementIndex((i) => (i + 1) % announcements.length),
      5000
    );
    return () => clearInterval(timer);
  }, [announcements.length]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Barra de anuncios */}
      <div
        className={cn(
          "text-primary-foreground",
          navidad ? "bg-primary-deep" : "bg-primary"
        )}
      >
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex h-9 items-center justify-center gap-2 text-center">
            <Sparkles
              className={cn(
                "h-3.5 w-3.5 shrink-0",
                navidad ? "text-accent" : "text-primary-foreground/80"
              )}
              aria-hidden="true"
            />
            <p className="truncate text-[11px] font-medium tracking-wide sm:text-xs">
              {announcements[announcementIndex % announcements.length]}
            </p>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "bg-primary-lighter/95 shadow-[0_2px_16px_rgba(190,24,93,0.08)] backdrop-blur supports-[backdrop-filter]:bg-primary-lighter/90"
            : "bg-primary-lighter"
        )}
      >
        <div className="container mx-auto px-4 lg:px-6">
          {/* Fila superior: logo centrado */}
          <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-20">
            <div className="justify-self-start">
              <button
                type="button"
                className={cn(ICON_BUTTON, "-ml-2 lg:hidden")}
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Abrir menú"
                aria-expanded={mobileMenuOpen}
                aria-controls="menu-movil"
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <Link
              href="/"
              className="flex shrink-0 items-center justify-self-center"
              aria-label="Espléndida — Inicio"
            >
              <Image
                src={cloudinary(IMG.logo)}
                alt="Espléndida Makeup"
                width={200}
                height={67}
                priority
                className="h-auto w-auto max-w-[150px] lg:max-w-[190px]"
              />
            </Link>

            <div className="flex items-center justify-self-end gap-0.5 sm:gap-1">
              <Link
                href="/contacto"
                className={cn(ICON_BUTTON, "hidden lg:inline-flex")}
                aria-label="Mi cuenta"
              >
                <User className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/carrito"
                className={cn(ICON_BUTTON, "relative -mr-2")}
                aria-label={`Carrito de compras${mounted && itemCount > 0 ? `, ${itemCount} productos` : ""}`}
              >
                <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                {mounted && itemCount > 0 && (
                  <span className="absolute right-0.5 top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                    {itemCount > 99 ? "99+" : itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Navegación desktop */}
          <nav
            className="hidden items-center justify-center gap-0.5 border-t border-primary-dark/10 py-0.5 lg:flex"
            aria-label="Navegación principal"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative whitespace-nowrap px-3 py-2.5 text-sm font-medium text-foreground/75 transition-colors duration-200 after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:bg-primary-deep after:transition-all after:duration-200 hover:text-primary-deep hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary-lighter xl:px-4"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Drawer móvil — DESIGN.md §8 (80–90% del ancho) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="menu-movil"
            className="absolute inset-y-0 left-0 flex w-[85vw] max-w-sm flex-col bg-white shadow-[0_0_40px_rgba(0,0,0,0.2)] animate-slide-in-right"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
              <Image
                src={cloudinary(IMG.logo)}
                alt="Espléndida Makeup"
                width={150}
                height={50}
                className="h-auto w-auto max-w-[130px]"
              />
              <button
                type="button"
                className={ICON_BUTTON}
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Navegación móvil">
              <ul className="flex flex-col gap-0.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-11 items-center rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors duration-200 hover:bg-primary-lighter/25 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="my-4 border-t border-border" role="presentation" />

              <ul className="flex flex-col gap-0.5">
                <li>
                  <Link
                    href="/carrito"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-muted-foreground transition-colors duration-200 hover:bg-primary-lighter/25 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ShoppingCart className="h-5 w-5 text-primary" aria-hidden="true" />
                    Mi carrito
                    {mounted && itemCount > 0 && (
                      <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
                        {itemCount}
                      </span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contacto"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-muted-foreground transition-colors duration-200 hover:bg-primary-lighter/25 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <User className="h-5 w-5 text-primary" aria-hidden="true" />
                    Mi cuenta
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="shrink-0 border-t border-border p-4">
              <Link
                href="/tienda"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full"
              >
                Ver tienda
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
