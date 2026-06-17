import { ArrowRight } from "lucide-react"

export function CtaBanner() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-card px-8 py-12 text-center shadow-sm md:flex-row md:justify-between md:px-12 md:text-left">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Súmate
            </span>
            <h2 className="mt-2 text-balance font-heading text-2xl font-semibold leading-tight text-foreground md:text-3xl">
              Tú puedes ayudar a parar la corrupción.
            </h2>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
              Empodérate y sé parte de la solución. Suma tu voz a la lucha por una República
              Dominicana más transparente.
            </p>
          </div>
          <a
            href="/#contacto"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
          >
            Contáctanos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
