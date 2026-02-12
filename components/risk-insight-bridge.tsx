"use client"

import { SectionWrapper } from "@/components/section-wrapper"
import { GradientInsightBox } from "@/components/gradient-insight-box"

export function RiskInsightBridge() {
  return (
    <SectionWrapper variant="surface" divider={false} animation="fade">
      <GradientInsightBox title="Der entscheidende Unterschied">
        <p>
          Die meisten Startups scheitern nicht, weil die Idee schlecht war — sondern weil
          sie die falschen Risiken zur falschen Zeit eingegangen sind.{" "}
          <strong className="text-foreground">
            Phase 1 ist Ihre Risikoversicherung:
          </strong>{" "}
          Wir entschärfen systematisch die drei Minenfelder, bevor Sie
          Entwicklungsbudget investieren. Das ist nicht Vorsicht — das ist
          strategische Überlegenheit.
        </p>
      </GradientInsightBox>
    </SectionWrapper>
  )
}
