"use client"

import { useCallback, useEffect, useState } from "react"
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Newspaper,
  Scale,
} from "lucide-react"

const LINKS = [
  {
    id: "publicaciones",
    title: "Publicaciones",
    description: "Noticias, artículos y documentos de interés sobre la gestión pública.",
    Icon: Newspaper,
    href: "#publicaciones",
  },
  {
    id: "eventos",
    title: "Eventos",
    description: "Actividades públicas, foros y campañas realizadas por Justicia Sin Fronteras.",
    Icon: CalendarDays,
    href: "/eventos",
  },
  {
    id: "legislacion",
    title: "Legislación",
    description: "Conoce la legislación anticorrupción y los marcos normativos vigentes.",
    Icon: Scale,
    href: "/legislacion",
  },
]

const AUTOPLAY_MS = 4500

function useSlidesPerView() {
  const [slidesPerView, setSlidesPerView] = useState(1)

  useEffect(() => {
    const update = () => setSlidesPerView(window.innerWidth >= 1024 ? 3 : 1)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  return slidesPerView
}

function LinkCard({
  title,
  description,
  Icon,
  href,
}: (typeof LINKS)[number]) {
  return (
    <a
      href={href}
      className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="font-heading text-xl font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      <span className="mt-auto flex items-center gap-1.5 text-sm font-semibold text-accent">
        Explorar
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </a>
  )
}

export function QuickLinks() {
  const count = LINKS.length
  const slidesPerView = useSlidesPerView()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [animate, setAnimate] = useState(true)

  const slides = slidesPerView === 3 ? [...LINKS, ...LINKS] : LINKS
  const isDesktop = slidesPerView === 3

  const trackStyle = isDesktop
    ? { transform: `translateX(calc(-${index} * ((100% - 3rem) / 3 + 1.5rem)))` }
    : { transform: `translateX(-${index * 100}%)` }

  const goTo = useCallback(
    (i: number, withAnimation = true) => {
      setAnimate(withAnimation)
      setIndex((i + count) % count)
    },
    [count],
  )

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  useEffect(() => {
    setIndex(0)
  }, [slidesPerView])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setAnimate(true)
      setIndex((i) => (i + 1) % count)
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, count])

  return (
    <section id="actividades" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Accesos rápidos"
        >
          <div className="overflow-hidden">
            <div
              className={`flex ${isDesktop ? "gap-6" : ""} ${animate ? "transition-transform duration-700 ease-out" : ""}`}
              style={trackStyle}
            >
              {slides.map(({ id, ...link }, i) => (
                <div
                  key={`${id}-${i}`}
                  className={`shrink-0 px-1 sm:px-0 ${isDesktop ? "w-[calc((100%-3rem)/3)]" : "w-full"}`}
                >
                  <LinkCard {...link} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Tarjeta anterior"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-accent/40 hover:bg-accent hover:text-accent-foreground"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2">
              {LINKS.map((link, i) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Ir a ${link.title}`}
                  aria-current={i === index}
                  className={`rounded-full transition-all duration-300 ${
                    i === index
                      ? "h-2.5 w-8 bg-accent"
                      : "h-2.5 w-2.5 bg-accent/30 hover:bg-accent/55"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Tarjeta siguiente"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-accent/40 hover:bg-accent hover:text-accent-foreground"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
