"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

interface Props {
  locale: Locale;
  messages: {
    inicio: string;
    servicios: string;
    nosotros: string;
    portfolio: string;
    contacto: string;
  };
}

const otherLocale: Record<Locale, Locale> = { es: "en", en: "es" };
const langLabel: Record<Locale, string> = { es: "EN", en: "ES" };

export default function Header({ locale, messages }: Props) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#inicio", label: messages.inicio },
    { href: "#servicios", label: messages.servicios },
    { href: "#nosotros", label: messages.nosotros },
    { href: "#portfolio", label: messages.portfolio },
    { href: "#contacto", label: messages.contacto },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-sm text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <img
              src="https://res.cloudinary.com/dtw9ukfpk/image/upload/v1781286582/El_prisma_i8t7gf.png"
              alt="El Prisma"
              className="h-10 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium hover:text-gold transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href={`/${otherLocale[locale]}`}
              className="text-sm font-semibold uppercase bg-gold text-primary px-3 py-1 rounded hover:bg-yellow-400 transition-colors"
            >
              {langLabel[locale]}
            </Link>

            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {open && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium hover:text-gold transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
