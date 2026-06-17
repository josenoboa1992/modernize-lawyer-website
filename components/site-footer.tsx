"use client"

import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Send } from "lucide-react"
import { BRAND } from "@/lib/brand"
import { SocialLinks } from "@/components/social-links"

const FOOTER_LINKS = {
  Navegación: [
    { label: "Inicio", href: "/" },
    { label: "Nosotros", href: "/nosotros" },
    { label: "Eventos", href: "/eventos" },
    { label: "Publicaciones", href: "/#publicaciones" },
    { label: "Legislación", href: "/legislacion" },
  ],
  Recursos: [
    { label: "Declaraciones", href: "/#publicaciones" },
    { label: "Noticias", href: "/#publicaciones" },
    { label: "Documentos", href: "/#publicaciones" },
    { label: "Legislación anticorrupción", href: "/legislacion" },
    { label: "Contacto", href: "/#contacto" },
  ],
} as const

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
          {/* Brand */}
          <div>
            <Image
              src={BRAND.logo}
              alt={BRAND.fullName}
              width={280}
              height={84}
              className="h-16 w-auto max-w-[260px] object-contain md:h-20 md:max-w-[320px]"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {BRAND.description}
            </p>
            <div className="mt-5">
              <SocialLinks variant="footer" />
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold">{title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact + newsletter */}
          <div>
            <h3 className="text-sm font-semibold">Mantente informado</h3>
            <form className="mt-4 flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Tu correo electrónico"
                aria-label="Correo electrónico"
                className="w-full rounded-full border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Suscribirse"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <ul className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {BRAND.address}
                  <br />
                  {BRAND.city}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-accent">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.fullName}. Todos los derechos reservados.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-accent">
              Política de privacidad
            </a>
            <a href="#" className="hover:text-accent">
              Términos de uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
