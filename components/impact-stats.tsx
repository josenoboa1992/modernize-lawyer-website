const STATS = [
  { value: "+20", label: "Años defendiendo la transparencia" },
  { value: "+350", label: "Investigaciones y denuncias publicadas" },
  { value: "+50", label: "Casos de seguimiento a la gestión pública" },
  { value: "100%", label: "Independencia y compromiso ciudadano" },
]

export function ImpactStats() {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:items-center md:gap-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Nuestro impacto
            </span>
            <h2 className="mt-2 text-balance font-heading text-2xl font-semibold leading-tight text-foreground md:text-3xl">
              Una alianza que fiscaliza, denuncia y propone.
            </h2>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
              Trabajamos por una República Dominicana libre de corrupción, fortaleciendo las
              instituciones y el acceso a la información pública.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-card p-6">
                <dt className="font-heading text-3xl font-bold text-primary md:text-4xl">
                  {s.value}
                </dt>
                <dd className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
