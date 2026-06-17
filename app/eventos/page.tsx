import type { Metadata } from "next"
import { EventsCarousel } from "@/components/events-carousel"
import { EventsGrid } from "@/components/events-grid"
import { PageHero } from "@/components/page-hero"
import { SiteShell } from "@/components/site-shell"
import { BRAND } from "@/lib/brand"

export const metadata: Metadata = {
  title: `Eventos — ${BRAND.fullName}`,
  description: `Foros, talleres y actividades ciudadanas organizadas por ${BRAND.fullName}.`,
}

export default function EventosPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Eventos"
        title="Nuestra labor en acción"
        description="Foros, talleres y actividades ciudadanas donde llevamos la justicia y la transparencia a las comunidades."
      />
      <EventsCarousel embedded />
      <EventsGrid />
    </SiteShell>
  )
}
