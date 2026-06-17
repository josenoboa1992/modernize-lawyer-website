import { ArrowRight } from "lucide-react"
import { BRAND } from "@/lib/brand"

export function ContactSection() {
  return (
    <section id="contacto" className="bg-background">
      <div className="relative">
        <div className="mx-auto max-w-7xl px-6 pt-16">
          <div className="relative z-10 -mb-16 overflow-hidden rounded-3xl border border-border bg-primary px-8 py-10 shadow-xl md:-mb-20 md:px-12 md:py-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl text-primary-foreground">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Contáctanos
                </span>
                <h2 className="mt-2 font-heading text-2xl font-semibold leading-tight md:text-3xl">
                  ¿Necesitas consultar o hacer alguna denuncia?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80 md:text-base">
                  Estamos siempre a tu disposición. Escríbenos y nuestro equipo te responderá
                  a la brevedad posible.
                </p>
              </div>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-accent-foreground transition-transform hover:scale-105"
              >
                Enviar mensaje
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative h-[380px] w-full overflow-hidden md:h-[440px]">
          <iframe
            title={`Ubicación de ${BRAND.fullName}`}
            src={BRAND.mapUrl}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/25 via-transparent to-primary/5" />
          <a
            href={BRAND.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 right-5 rounded-full bg-background/95 px-4 py-2 text-xs font-semibold text-foreground shadow-md backdrop-blur transition-colors hover:text-accent md:right-8"
          >
            Abrir en Google Maps
          </a>
        </div>
      </div>
    </section>
  )
}
