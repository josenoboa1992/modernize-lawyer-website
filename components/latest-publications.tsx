import { ArrowUpRight, Calendar } from "lucide-react"

const POSTS = [
  {
    title: "Falta de transparencia en contrataciones por excepción en el Servicio Nacional de Salud",
    image: "/news/salud.png",
    tag: "Declaraciones",
    date: "16 febrero, 2026",
    href: "#",
  },
  {
    title: "Llamado a fortalecer la rendición de cuentas en los ayuntamientos del país",
    image: "/news/transparencia.png",
    tag: "Noticias",
    date: "28 enero, 2026",
    href: "#",
  },
  {
    title: "Demanda convocatoria urgente del CNM para escoger nuevos jueces de la SCJ",
    image: "/news/justicia.png",
    tag: "Publicaciones",
    date: "6 mayo, 2026",
    href: "#",
  },
]

export function LatestPublications() {
  return (
    <section id="publicaciones" className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Publicaciones
            </span>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              Últimas noticias y documentos
            </h2>
          </div>
          <a
            href="#"
            className="hidden items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent sm:flex"
          >
            Ver todo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {POSTS.map((p) => (
            <a
              key={p.title}
              href={p.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={p.image || "/placeholder.svg"}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <span className="w-fit rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent">
                  {p.tag}
                </span>
                <h3 className="text-pretty font-heading text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
                  {p.title}
                </h3>
                <span className="mt-auto flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" /> {p.date}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
