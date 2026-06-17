"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
} from "lucide-react"
import { EVENTS } from "@/lib/events"

const AUTOPLAY_MS = 7000

function getOffset(slideIndex: number, activeIndex: number, total: number) {
  let diff = slideIndex - activeIndex
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

type EventsCarouselProps = {
  embedded?: boolean
}

export function EventsCarousel({ embedded = false }: EventsCarouselProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = EVENTS.length

  const goTo = useCallback((i: number) => setIndex((i + count) % count), [count])
  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, count])

  return (
    <section className="relative overflow-hidden bg-secondary">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, color-mix(in oklch, var(--accent) 25%, transparent), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20">
        {!embedded && (
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Eventos realizados
              </span>
              <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Nuestra labor en acción
              </h2>
              <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                Foros, talleres y actividades ciudadanas donde llevamos la justicia y la
                transparencia a las comunidades.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Evento anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all hover:border-accent/40 hover:bg-accent hover:text-accent-foreground"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Evento siguiente"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all hover:border-accent/40 hover:bg-accent hover:text-accent-foreground"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {embedded && (
          <div className="mb-8 flex justify-end gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Evento anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all hover:border-accent/40 hover:bg-accent hover:text-accent-foreground"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Evento siguiente"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all hover:border-accent/40 hover:bg-accent hover:text-accent-foreground"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Eventos realizados"
        >
          <div className="relative mx-auto h-[420px] max-w-5xl md:h-[460px]">
            {EVENTS.map((event, i) => {
              const offset = getOffset(i, index, count)
              const isActive = offset === 0
              const isVisible = Math.abs(offset) <= 1

              if (!isVisible) return null

              return (
                <article
                  key={event.title}
                  aria-hidden={!isActive}
                  className="absolute left-1/2 top-1/2 w-[min(100%,520px)] transition-all duration-700 ease-out md:w-[540px]"
                  style={{
                    transform: `translate(-50%, -50%) translateX(${offset * 72}%) scale(${isActive ? 1 : 0.88})`,
                    opacity: isActive ? 1 : 0.45,
                    zIndex: isActive ? 20 : 10 - Math.abs(offset),
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  <a
                    href={event.href}
                    tabIndex={isActive ? 0 : -1}
                    className="group block overflow-hidden rounded-3xl border border-border/80 bg-card shadow-xl shadow-primary/10 ring-1 ring-black/5 transition-shadow hover:shadow-2xl hover:shadow-accent/15 dark:ring-white/5"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={event.image}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 540px"
                        priority={i === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
                      <span className="absolute left-5 top-5 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent-foreground shadow-md">
                        {event.category}
                      </span>
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                        <h3 className="font-heading text-xl font-semibold leading-snug md:text-2xl">
                          {event.title}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-4 p-6">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {event.description}
                      </p>
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          {event.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          {event.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          {event.attendees}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors group-hover:text-primary">
                        Ver detalles del evento
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </a>
                </article>
              )
            })}
          </div>

          <div className="mt-10 flex flex-col items-center gap-5">
            <div className="flex items-center gap-2">
              {EVENTS.map((event, i) => (
                <button
                  key={event.title}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Ir al evento: ${event.title}`}
                  aria-current={i === index}
                  className={`rounded-full transition-all duration-300 ${
                    i === index
                      ? "h-2.5 w-10 bg-accent"
                      : "h-2.5 w-2.5 bg-accent/30 hover:bg-accent/55"
                  }`}
                />
              ))}
            </div>

            <div className="h-1 w-full max-w-md overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-accent transition-all duration-700 ease-out"
                style={{ width: `${((index + 1) / count) * 100}%` }}
              />
            </div>

            {!embedded && (
              <Link
                href="/eventos"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                Ver todos los eventos
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
