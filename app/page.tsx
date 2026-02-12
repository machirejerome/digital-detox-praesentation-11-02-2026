import { HeroSection } from "@/components/hero-section"
import { ExecutiveSummary } from "@/components/executive-summary"
import { MinefieldSection } from "@/components/minefield-section"
import { RoadmapTimeline } from "@/components/roadmap-timeline"
import { OfferSection } from "@/components/offer-section"
import { CTASection } from "@/components/cta-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen">
      {/* 1. HERO: Vision headline + mission statement */}
      <HeroSection />

      {/* 2. EXECUTIVE SUMMARY: Key takeaways + table of contents */}
      <ExecutiveSummary />

      {/* 3. REALITY CHECK: Die 3 Minenfelder — interactive risk cards */}
      <MinefieldSection />



      {/* 5. DER MASTERPLAN: 3-Phase vertical timeline roadmap */}
      <RoadmapTimeline />

      {/* 6. DAS ANGEBOT: The "No-Brainer" offer with credit visual */}
      <OfferSection />

      {/* 7. NEXT STEP: Final CTA */}
      <CTASection />

      {/* FOOTER */}
      <SiteFooter />
    </main>
  )
}
