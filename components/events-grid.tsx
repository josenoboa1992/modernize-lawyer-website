import Image from "next/image"
import { ArrowUpRight, Calendar, MapPin, Users } from "lucide-react"
import { EVENTS } from "@/lib/events"

export function EventsGrid() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {EVENTS.map((event) => (
            <a
              key={event.title}
              href={event.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={event.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent-foreground">
                  {event.category}
                </span>
                <h2 className="absolute bottom-0 left-0 right-0 p-5 font-heading text-xl font-semibold leading-snug text-primary-foreground md:text-2xl">
                  {event.title}
                </h2>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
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
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Ver detalles
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
