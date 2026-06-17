import { Eye, HeartHandshake, Scale, Shield } from "lucide-react"
import { BRAND } from "@/lib/brand"

const VALUES = [
  {
    title: "Independencia",
    description:
      "Actuamos con autonomía y sin comprometer nuestra labor frente a intereses particulares o políticos.",
    Icon: Shield,
  },
  {
    title: "Transparencia",
    description:
      "Promovemos el acceso a la información pública y la rendición de cuentas en todas las instituciones.",
    Icon: Eye,
  },
  {
    title: "Justicia",
    description:
      "Defendemos el derecho de todas las personas a una justicia imparcial, accesible y sin fronteras.",
    Icon: Scale,
  },
  {
    title: "Compromiso ciudadano",
    description:
      "Trabajamos junto a la sociedad civil para fortalecer la participación y la vigilancia democrática.",
    Icon: HeartHandshake,
  },
]

export function AboutContent() {
  return (
    <>
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Nuestra misión
              </span>
              <h2 className="mt-3 font-heading text-2xl font-semibold leading-tight text-foreground md:text-3xl">
                Defender la justicia y los derechos de la ciudadanía
              </h2>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                {BRAND.fullName} nace con el propósito de vigilar la gestión pública, denunciar
                irregularidades y promover reformas que fortalezcan el Estado de derecho en la
                República Dominicana.
              </p>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                Acompañamos a víctimas, comunidades y organizaciones en la búsqueda de respuestas
                institucionales, impulsando una cultura de integridad que trascienda fronteras.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Nuestra visión
              </span>
              <h2 className="mt-3 font-heading text-2xl font-semibold leading-tight text-foreground">
                Una sociedad donde la justicia sea un derecho real para todos
              </h2>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                Aspiramos a una República Dominicana donde las instituciones funcionen con
                transparencia, los abusos de poder sean sancionados y cada persona pueda acceder a
                la justicia sin barreras económicas, geográficas ni políticas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Nuestros valores
            </span>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground md:text-3xl">
              Los principios que guían nuestro trabajo
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Historia
            </span>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground md:text-3xl">
              Más de dos décadas de lucha ciudadana
            </h2>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              Desde nuestros inicios, hemos acompañado investigaciones, denuncias públicas y
              propuestas de política pública orientadas a combatir la corrupción. Nuestra trayectoria
              se ha construido con el apoyo de ciudadanos, profesionales del derecho y organizaciones
              que creen en una democracia más justa y transparente.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
