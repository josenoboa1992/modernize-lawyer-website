import type { Metadata } from "next"
import { AboutContent } from "@/components/about-content"
import { CtaBanner } from "@/components/cta-banner"
import { ImpactStats } from "@/components/impact-stats"
import { PageHero } from "@/components/page-hero"
import { SiteShell } from "@/components/site-shell"
import { BRAND } from "@/lib/brand"

export const metadata: Metadata = {
  title: `Nosotros — ${BRAND.fullName}`,
  description: `Conoce la misión, visión y valores de ${BRAND.fullName}.`,
}

export default function NosotrosPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Nosotros"
        title="Quiénes somos"
        description={BRAND.description}
      />
      <AboutContent />
      <ImpactStats />
      <CtaBanner />
    </SiteShell>
  )
}
