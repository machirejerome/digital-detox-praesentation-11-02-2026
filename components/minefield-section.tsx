"use client"

import { SectionWrapper } from "@/components/section-wrapper"
import { InteractiveMinefieldCards } from "@/components/interactive-minefield-cards"
import { MetricCard } from "@/components/metric-card"
import { GradientInsightBox } from "@/components/gradient-insight-box"

export function MinefieldSection() {
  return (
    <SectionWrapper id="reality-check" label="Reality Check" variant="default">
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        REALITY CHECK – Warum wir nicht blind starten
      </h2>
      <p className="mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Große Visionen scheitern nicht am mangelnden Willen, sondern an vermeidbaren Risiken, die
        man vorher nicht erkannt hat. Diese drei Minenfelder könnten Ihr Projekt sprengen – oder
        Ihr strategischer Vorteil werden, wenn wir sie jetzt entschärfen:
      </p>

      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        {/* Main content: Minefield cards */}
        <div>
          <InteractiveMinefieldCards />
        </div>

        {/* Sidebar: Metric cards */}
        <div className="space-y-4">
          <MetricCard
            metric="3 Risiken"
            description="Identifiziert und in Phase 1 entschärfbar"
            sentiment="warning"
          />
          <MetricCard
            metric="100%"
            description="Klarheit über technische und rechtliche Machbarkeit nach Phase 1"
            sentiment="good"
          />
        </div>
      </div>

      {/* Insight box */}
      <div className="mt-12">
        <GradientInsightBox title="Der entscheidende Unterschied">
          <p>
            Die meisten Startups scheitern nicht, weil die Idee schlecht war – sondern weil sie die
            falschen Risiken zur falschen Zeit eingegangen sind.{" "}
            <strong>Phase 1 ist Ihre Risikoversicherung:</strong> Wir entschärfen systematisch die
            drei Minenfelder, bevor Sie Entwicklungsbudget investieren. Das ist nicht Vorsicht –
            das ist strategische Überlegenheit.
          </p>
        </GradientInsightBox>
      </div>
    </SectionWrapper>
  )
}
