"use client"

import { SectionWrapper } from "@/components/section-wrapper"
import { AnimatedCTAButton } from "@/components/animated-cta-button"

export function CTASection() {
  return (
    <SectionWrapper variant="card" divider={false} animation="fade">
      <div className="flex flex-col items-center gap-8 py-16 text-center md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Next Step
        </p>
        <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
          {"Bereit für den Startschuss?"}
        </h2>
        <p className="max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
          {"Lassen Sie uns die Zukunft nicht warten."}
        </p>
        <div className="pt-2">
          <AnimatedCTAButton />
        </div>
        <p className="text-xs text-muted-foreground">
          {"Phase 1 — 4.500 € (100% anrechenbar auf Phase 2)"}
        </p>
      </div>
    </SectionWrapper>
  )
}
