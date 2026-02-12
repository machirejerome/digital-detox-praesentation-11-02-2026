"use client"

import { SectionWrapper } from "@/components/section-wrapper"
import { ValuePropositionVisualizer } from "@/components/value-proposition-visualizer"

export function OfferSection() {
  return (
    <SectionWrapper id="angebot" label="Das Angebot" variant="surface">
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {"Der \"No-Brainer\""}
      </h2>
      <p className="mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Investieren Sie jetzt in Klarheit und Sicherheit.
      </p>
      <ValuePropositionVisualizer />
    </SectionWrapper>
  )
}
