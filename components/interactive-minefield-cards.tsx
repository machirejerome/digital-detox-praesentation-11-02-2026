"use client"

import React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { Shield, Zap, CreditCard, ChevronDown, AlertTriangle } from "lucide-react"

interface MinefieldCard {
  id: number
  icon: React.ComponentType<{ className?: string }>
  title: string
  summary: string
  problem: string
  solution: string
}

const minefields: MinefieldCard[] = [
  {
    id: 1,
    icon: Shield,
    title: "Store-Compliance & Spenden",
    summary: "Store-Regularien (Apple & Google) verbieten oft direkte Spenden ohne 30% Gebühr.",
    problem:
      "Sowohl Apple als auch Google verbieten direkte Spenden in Apps, wenn diese nicht von zertifizierten NGOs stammen, und verlangen 15-30% Gebühr auf Transaktionen. Wir müssen eine Architektur finden, die auf beiden Plattformen akzeptiert wird, ohne dass 30% der 'Strafe' an den Store fließen.",
    solution:
      "Wir analysieren die Richtlinien von Apple und Google Play, identifizieren eine konforme Architektur und entwickeln einen wasserdichten Payment-Flow (z.B. Credit-System), der Gebühren minimiert und zugelassen wird.",
  },
  {
    id: 2,
    icon: Zap,
    title: "Background Restrictions",
    summary: "Technische Hürden: iOS Sandbox & Android Fragmentierung.",
    problem:
      "Das Problem ist zweigeteilt: iOS riegelt den Hintergrund ab (Sandbox) und braucht spezielle 'Entitlements'. Android leidet unter Fragmentierung: Hersteller wie Samsung oder Xiaomi 'töten' aggressive Hintergrund-Apps, um Akku zu sparen. Das Risiko: Die App läuft bei Ihnen, aber nicht beim Kunden.",
    solution:
      "Wir entwickeln eine 'Cross-Platform-Strategie', die auf allen Geräten wach bleibt. Wir bauen einen internen Prototypen, um die kritischen Schnittstellen (iOS Screen-Time API, Android Background Services) gegen die Akku-Spar-Maßnahmen zu validieren.",
  },
  {
    id: 3,
    icon: CreditCard,
    title: "Payment-Flow Komplexität",
    summary: "Ein reibungsloser und konformer Zahlungsfluss ist kritisch für den Erfolg.",
    problem:
      "Ein 'Spenden bei Fokusbruch'-Mechanismus ist kein Standard-Checkout. Sie müssen Payment-Provider-Integration, Steuerkonformität, Datenschutz (DSGVO), und Apple-Richtlinien in einem reibungslosen User Flow vereinen. Falsche Architektur führt zu rechtlichen Problemen, hohen Transaktionskosten oder schlechter User Experience – drei Todessünden für App-basierte Business-Modelle. Die Frage ist nicht nur 'funktioniert es?', sondern auch 'ist es wirtschaftlich skalierbar?'",
    solution:
      "Wir entwerfen den optimalen Payment-Flow-Blueprint, prüfen Payment-Provider-Optionen, kalkulieren Transaktionskosten und erstellen ein DSGVO- und Apple-konformes Architektur-Konzept – bevor eine Zeile Code geschrieben wird.",
  },
]

export function InteractiveMinefieldCards() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const toggleCard = (id: number) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="space-y-4">
      {minefields.map((minefield, index) => (
        <MinefieldCardItem
          key={minefield.id}
          minefield={minefield}
          isExpanded={expandedId === minefield.id}
          onToggle={() => toggleCard(minefield.id)}
          index={index}
        />
      ))}
    </div>
  )
}

interface MinefieldCardItemProps {
  minefield: MinefieldCard
  isExpanded: boolean
  onToggle: () => void
  index: number
}

function MinefieldCardItem({ minefield, isExpanded, onToggle, index }: MinefieldCardItemProps) {
  const { ref, isRevealed } = useScrollReveal<HTMLDivElement>()
  const Icon = minefield.icon

  return (
    <div
      ref={ref}
      className={cn(
        "reveal-up group relative cursor-pointer overflow-hidden rounded-lg border bg-card transition-all duration-300",
        isRevealed && "revealed",
        isExpanded
          ? "border-warning/50 shadow-lg shadow-warning/10"
          : "border-border hover:border-warning/30 hover:shadow-md hover:shadow-warning/5",
        index === 0 && "stagger-1",
        index === 1 && "stagger-2",
        index === 2 && "stagger-3"
      )}
      onClick={onToggle}
    >
      {/* Accent glow effect on hover/active */}
      <div
        className={cn(
          "pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full opacity-0 transition-opacity duration-500",
          isExpanded ? "opacity-20" : "group-hover:opacity-10"
        )}
        style={{ background: "radial-gradient(circle, var(--warning) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 p-6">
        {/* Header section - always visible */}
        <div className="flex items-start gap-4">
          <div
            className={cn(
              "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border transition-colors duration-300",
              isExpanded
                ? "border-warning/40 bg-warning/15 text-warning"
                : "border-border bg-muted text-muted-foreground group-hover:border-warning/30 group-hover:bg-warning/10 group-hover:text-warning"
            )}
          >
            <Icon className="h-6 w-6" />
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle
                  className={cn(
                    "h-4 w-4 transition-colors",
                    isExpanded ? "text-warning" : "text-warning/60"
                  )}
                />
                <h3 className="text-base font-bold leading-tight text-foreground md:text-lg">
                  {minefield.title}
                </h3>
              </div>
              <ChevronDown
                className={cn(
                  "h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform duration-300",
                  isExpanded && "rotate-180"
                )}
              />
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">{minefield.summary}</p>
          </div>
        </div>

        {/* Expanded content */}
        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-500 ease-in-out",
            isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <div className="overflow-hidden min-h-0">
            <div className="mt-6 space-y-5 border-t border-border pt-6">
              {/* Problem section */}
              <div className="space-y-2">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-warning">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-warning/15 text-xs">
                    !
                  </span>
                  Das Problem
                </h4>
                <p className="text-sm leading-relaxed text-surface-foreground">
                  {minefield.problem}
                </p>
              </div>

              {/* Solution section */}
              <div className="space-y-2">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-success">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-xs">
                    ✓
                  </span>
                  Phase 1 Lösung
                </h4>
                <p className="text-sm leading-relaxed text-surface-foreground">
                  {minefield.solution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
