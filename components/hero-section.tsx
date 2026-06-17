"use client"

import { useCallback, useEffect, useState } from "react"
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, User } from "lucide-react"

type Article = {
  title: string
  image: string
  tags: string[]
  author: string
  date: string
  href: string
}

const SLIDES: Article[] = [
  {
    title: "Justicia Sin Fronteras respalda medidas para enfrentar la crisis económica",
    image: "/news/economia.png",
    tags: ["Declaraciones", "Noticias", "Publicaciones"],
    author: "Justicia Sin Fronteras",
    date: "12 junio, 2026",
    href: "#",
  },
  {
    title: "Demanda convocatoria urgente del CNM para escoger nuevos jueces de la SCJ",
    image: "/news/justicia.png",
    tags: ["Declaraciones", "Noticias"],
    author: "Justicia Sin Fronteras",
    date: "6 mayo, 2026",
    href: "#",
  },
  {
    title: "Falta de transparencia en contrataciones por excepción en el Servicio Nacional de Salud",
    image: "/news/salud.png",
    tags: ["Declaraciones", "Noticias"],
    author: "Justicia Sin Fronteras",
    date: "16 febrero, 2026",
    href: "#",
  },
  {
    title: "Impulso de acuerdos de integridad en los procesos de contratación pública",
    image: "/news/transparencia.png",
    tags: ["Actividades", "Transparencia"],
    author: "Justicia Sin Fronteras",
    date: "28 enero, 2026",
    href: "#",
  },
]

const AUTOPLAY_MS = 6000

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span
          key={t}
          className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent-foreground"
        >
          {t}
        </span>
      ))}
    </div>
  )
}

export function HeroSection() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const count = SLIDES.length
  const goTo = useCallback((i: number) => setIndex((i + count) % count), [count])
  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, count])

  return (
    <section id="inicio" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-10 md:pt-14">
        <div className="mb-8 flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Lo más reciente
            </span>
            <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Justicia, transparencia y derechos sin fronteras
            </h1>
          </div>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            Defendemos el acceso a la justicia y damos seguimiento a la gestión pública
            dominicana con independencia y compromiso ciudadano.
          </p>
        </div>

        <div
          className="group relative overflow-hidden rounded-2xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Últimas noticias"
        >
          {/* Slides track */}
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {SLIDES.map((slide, i) => (
              <a
                key={slide.title}
                href={slide.href}
                aria-hidden={i !== index}
                tabIndex={i === index ? 0 : -1}
                className="relative flex min-h-[380px] w-full shrink-0 flex-col justify-end overflow-hidden md:min-h-[480px]"
              >
                <img
                  src={slide.image || "/placeholder.svg"}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/10" />
                <div className="relative z-10 flex max-w-3xl flex-col gap-4 p-6 pl-16 md:p-10 md:pl-20">
                  <Tags tags={slide.tags} />
                  <h2 className="text-balance font-heading text-2xl font-semibold leading-tight text-foreground md:text-4xl">
                    {slide.title}
                  </h2>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5" aria-hidden="true" /> {slide.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" /> {slide.date}
                    </span>
                    <span className="ml-1 hidden items-center gap-1 font-semibold text-accent sm:flex">
                      Leer más <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Noticia anterior"
            className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/85 text-foreground shadow-md backdrop-blur transition-colors hover:bg-card md:left-4"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Noticia siguiente"
            className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/85 text-foreground shadow-md backdrop-blur transition-colors hover:bg-card md:right-4"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir a la noticia ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-7 bg-foreground" : "w-2 bg-foreground/35 hover:bg-foreground/60"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <a
            href="#publicaciones"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Ver todas las publicaciones
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
