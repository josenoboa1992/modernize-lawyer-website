import { SiteShell } from "@/components/site-shell"
import { HeroSection } from "@/components/hero-section"
import { ImpactStats } from "@/components/impact-stats"
import { EventsCarousel } from "@/components/events-carousel"
import { QuickLinks } from "@/components/quick-links"
import { CtaBanner } from "@/components/cta-banner"
import { LatestPublications } from "@/components/latest-publications"

export default function Page() {
  return (
    <SiteShell>
      <HeroSection />
      <ImpactStats />
      <EventsCarousel />
      <CtaBanner />
      <QuickLinks />
      <LatestPublications />
    </SiteShell>
  )
}
