import type { Metadata } from "next"
import { LegislationLibrary } from "@/components/legislation-library"
import { PageHero } from "@/components/page-hero"
import { SiteShell } from "@/components/site-shell"
import { BRAND } from "@/lib/brand"

export const metadata: Metadata = {
  title: `Legislación — ${BRAND.fullName}`,
  description:
    "Consulta y descarga leyes, decretos y convenios anticorrupción de la República Dominicana.",
}

export default function LegislacionPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Legislación"
        title="Legislación anticorrupción"
        description="Conoce las leyes que te protegen de la corrupción administrativa. Consulta la vista previa o descarga los documentos en PDF."
      />
      <LegislationLibrary />
    </SiteShell>
  )
}
