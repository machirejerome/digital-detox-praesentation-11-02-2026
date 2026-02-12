"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import { SectionWrapper } from "@/components/section-wrapper"
import { GradientInsightBox } from "@/components/gradient-insight-box"
import { cn } from "@/lib/utils"
import {
  Compass,
  Layers,
  Rocket,
  Check,
  ShieldCheck,
  Cpu,
  MousePointerClick,
  Calculator,
  ChevronDown,
  ArrowRight,
  Users,
  Briefcase,
  Trophy,
  BarChart3,
  Server,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface Deliverable {
  icon: React.ReactNode
  title: string
  bullets: string[]
  result: string
}

interface PhaseData {
  number: number
  title: string
  subtitle: string
  price: string
  duration: string
  color: string       // hex
  colorClass: string  // tailwind token name
  icon: React.ReactNode
  description: string
  deliverables?: Deliverable[]
  focusItems?: { icon: React.ReactNode; label: string }[]
  result?: string
  badge?: string
}

const phases: PhaseData[] = [
  {
    number: 1,
    title: "Der Bauplan & die Statik",
    subtitle: "Discovery & Design",
    price: "4.500 \u20AC",
    duration: "3\u20134 Wochen",
    color: "#2563EB",
    colorClass: "accent",
    icon: <Compass className="h-5 w-5" />,
    description:
      "Bevor ein einziger Code geschrieben wird, entsch\u00E4rfen wir die 3 Minenfelder und liefern Ihnen Klarheit, Sicherheit und einen pr\u00E4zisen Bauplan.",
    badge: "100% auf Phase 2 angerechnet",
    deliverables: [
      {
        icon: <ShieldCheck className="h-4 w-4" />,
        title: "Store-Compliance-Strategie (Dual-Platform)",
        bullets: [
          "Detaillierte Analyse der Richtlinien von Apple und Google Play bezüglich Spenden und 'Real Money Gaming'",
          "Ausarbeitung eines wasserdichten Payment-Flows (z.B. Credit-System), der in beiden Stores zugelassen wird und Gebühren minimiert",
        ],
        result:
          "Sie wissen exakt, wie Ihr Payment-Modell auf beiden Plattformen funktioniert – kein Rätselraten mehr",
      },
      {
        icon: <Cpu className="h-4 w-4" />,
        title: "Tech-Proof-of-Concept (Cross-Platform)",
        bullets: [
          "Entwicklung eines internen Prototypen zur Validierung der kritischen Schnittstellen (iOS API, Android Services)",
          "Beweis, dass die 'Fokus-Bruch-Erkennung' auch bei Akku-Spar-Maßnahmen zuverlässig feuert",
        ],
        result:
          "Technische Machbarkeit auf iOS & Android bewiesen – die App-Kernfunktion steht auf solidem Grund",
      },
      {
        icon: <MousePointerClick className="h-4 w-4" />,
        title: "Klickbarer Design-Dummy (Investor-Ready)",
        bullets: [
          "Interaktiver High-Fidelity-Prototyp der kompletten User Journey",
          "Optimiert f\u00FCr Pr\u00E4sentationen, Investor-Pitches und fr\u00FChes User-Feedback",
        ],
        result:
          "Sie k\u00F6nnen Ihre Vision anfassen und verkaufen \u2013 bevor Sie Entwicklungskosten tragen",
      },
      {
        icon: <Calculator className="h-4 w-4" />,
        title: "Budget-Sicherheit f\u00FCr Phase 2 & 3",
        bullets: [
          "Pr\u00E4zise Aufwandssch\u00E4tzung auf Basis validierter technischer und rechtlicher Erkenntnisse",
          "Keine b\u00F6sen \u00DCberraschungen, keine versteckten Kosten",
        ],
        result:
          "Sie entscheiden mit allen Fakten auf dem Tisch, ob Sie weitermachen \u2013 oder stoppen",
      },
    ],
  },
  {
    number: 2,
    title: "Das Fundament",
    subtitle: "MVP Development (Market Ready)",
    price: "ca. 35.000\u201345.000 \u20AC",
    duration: "10\u201314 Wochen",
    color: "#059669",
    colorClass: "success",
    icon: <Layers className="h-5 w-5" />,
    description:
      "Entwicklung des voll funktionsf\u00E4higen Core-Products \u2013 bereit f\u00FCr den App Store und erste zahlende Nutzer.",
    focusItems: [
      { icon: <ArrowRight className="h-3.5 w-3.5" />, label: "Core-Loop: Fokus-Timer, Breach-Detection, Donation-Trigger" },
      { icon: <ArrowRight className="h-3.5 w-3.5" />, label: "Sichere und Apple-konforme Zahlungsfl\u00FCsse" },
      { icon: <ArrowRight className="h-3.5 w-3.5" />, label: "App Store Release-Vorbereitung inkl. Testing & Compliance" },
      { icon: <ArrowRight className="h-3.5 w-3.5" />, label: "Backend-Infrastruktur f\u00FCr User-Management & Reporting" },
    ],
    result:
      "Eine voll funktionsf\u00E4hige App im App Store \u2013 bereit f\u00FCr erste zahlende Nutzer und echtes Markt-Feedback.",
  },
  {
    number: 3,
    title: "Die Vision",
    subtitle: "Scale & Advanced Features",
    price: "Nach Bedarf & Erfolg",
    duration: "Iterativ",
    color: "#F1F5F9",
    colorClass: "foreground",
    icon: <Rocket className="h-5 w-5" />,
    description:
      "Aus einer App wird eine Bewegung \u2013 skalierbarer Impact f\u00FCr Millionen von Nutzern.",
    focusItems: [
      { icon: <Users className="h-3.5 w-3.5" />, label: "Gruppen-Challenges, Leaderboards, Kollektiv-Spendenziele" },
      { icon: <Briefcase className="h-3.5 w-3.5" />, label: "B2B White-Label-L\u00F6sungen f\u00FCr Unternehmen" },
      { icon: <Trophy className="h-3.5 w-3.5" />, label: "\u201EWinner\u2019s Pot\u201C-Mechanik: Preispool f\u00FCr erfolgreiche Nutzer" },
      { icon: <BarChart3 className="h-3.5 w-3.5" />, label: "Advanced Analytics & Fokus-Performance Insights" },
      { icon: <Server className="h-3.5 w-3.5" />, label: "Skalierungs-Infrastruktur f\u00FCr tausende Nutzer" },
    ],
    result:
      "Aus einer App wird eine Bewegung \u2013 skalierbarer Impact f\u00FCr Millionen von Nutzern.",
  },
]

/* ------------------------------------------------------------------ */
/*  Timeline connector with scroll-driven fill                        */
/* ------------------------------------------------------------------ */

function TimelineConnector({
  phaseRefs,
  activePhase,
}: {
  phaseRefs: React.RefObject<(HTMLDivElement | null)[]>
  activePhase: number
}) {
  const connectorRef = useRef<HTMLDivElement>(null)
  const [fillHeight, setFillHeight] = useState(0)

  useEffect(() => {
    const update = () => {
      const refs = phaseRefs.current
      if (!refs || !connectorRef.current) return
      const first = refs[0]
      const last = refs[refs.length - 1]
      if (!first || !last) return

      const containerTop = connectorRef.current.getBoundingClientRect().top
      const viewportMid = window.innerHeight * 0.55

      // Calculate how far through the timeline we've scrolled
      const firstTop = first.getBoundingClientRect().top
      const lastTop = last.getBoundingClientRect().top
      const totalHeight = lastTop - firstTop
      const scrolled = viewportMid - firstTop + containerTop - connectorRef.current.getBoundingClientRect().top

      if (totalHeight <= 0) return
      const pct = Math.max(0, Math.min(1, scrolled / (totalHeight + 60)))
      setFillHeight(pct * 100)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update, { passive: true })
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [phaseRefs])

  return (
    <div
      ref={connectorRef}
      className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-border md:left-[23px]"
      aria-hidden="true"
    >
      <div
        className="w-full rounded-full transition-[height] duration-300 ease-out"
        style={{
          height: `${fillHeight}%`,
          background: `linear-gradient(to bottom, #2563EB 0%, #059669 60%, #F1F5F9 100%)`,
        }}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Phase node (the circle on the timeline)                           */
/* ------------------------------------------------------------------ */

function PhaseNode({
  phase,
  isActive,
  isRevealed,
}: {
  phase: PhaseData
  isActive: boolean
  isRevealed: boolean
}) {
  return (
    <div
      className={cn(
        "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 md:h-12 md:w-12",
        isRevealed
          ? "border-current"
          : "border-border"
      )}
      style={{
        color: isRevealed ? phase.color : undefined,
        backgroundColor: isActive && isRevealed ? `${phase.color}15` : "var(--card)",
        borderColor: isRevealed ? phase.color : undefined,
      }}
    >
      <div
        className="transition-all duration-500"
        style={{ color: isRevealed ? phase.color : "var(--muted-foreground)" }}
      >
        {phase.icon}
      </div>
      {/* Pulse ring for active phase */}
      {isActive && isRevealed && (
        <span
          className="absolute inset-0 animate-ping rounded-full opacity-20"
          style={{ backgroundColor: phase.color }}
        />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Deliverable card (for Phase 1)                                    */
/* ------------------------------------------------------------------ */

function DeliverableCard({ d, index }: { d: Deliverable; index: number }) {
  return (
    <div
      className={cn(
        "group relative rounded-lg border border-border/60 bg-secondary/50 p-4 transition-all duration-300 hover:border-accent/40 hover:bg-secondary/80"
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="mb-2.5 flex items-center gap-2.5">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent/10 text-accent">
          {d.icon}
        </div>
        <h5 className="text-sm font-semibold text-foreground">
          {d.title}
        </h5>
      </div>
      <ul className="mb-2.5 flex flex-col gap-1.5 pl-[38px]">
        {d.bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <Check className="mt-0.5 h-3 w-3 shrink-0 text-accent/70" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <div className="ml-[38px] rounded-md bg-accent/5 px-3 py-2">
        <p className="text-xs font-medium leading-relaxed text-accent">
          {d.result}
        </p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Phase card                                                        */
/* ------------------------------------------------------------------ */

function PhaseCard({
  phase,
  isExpanded,
  onToggle,
  isRevealed,
}: {
  phase: PhaseData
  isExpanded: boolean
  onToggle: () => void
  isRevealed: boolean
}) {
  const hasExpandable = !!(phase.deliverables || phase.focusItems)

  return (
    <div
      className={cn(
        "rounded-xl border transition-all duration-500",
        isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        isExpanded
          ? "border-current/20 shadow-lg"
          : "border-border hover:border-current/20"
      )}
      style={{
        borderColor: isExpanded ? `${phase.color}30` : undefined,
        boxShadow: isExpanded ? `0 0 40px ${phase.color}08` : undefined,
      }}
    >
      {/* Card header - always visible */}
      <button
        onClick={hasExpandable ? onToggle : undefined}
        className={cn(
          "flex w-full items-start gap-4 p-5 text-left md:p-6",
          hasExpandable && "cursor-pointer"
        )}
        aria-expanded={isExpanded}
        type="button"
      >
        <div className="flex-1">
          {/* Phase number + title */}
          <div className="mb-1 flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest"
              style={{
                backgroundColor: `${phase.color}15`,
                color: phase.color,
              }}
            >
              Phase {phase.number}
            </span>
            {phase.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-success">
                <Check className="h-2.5 w-2.5" />
                {phase.badge}
              </span>
            )}
          </div>

          <h3
            className="mt-2 text-lg font-bold tracking-tight md:text-xl"
            style={{ color: phase.color }}
          >
            {"\u201E"}{phase.title}{"\u201C"}
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {phase.subtitle}
          </p>

          {/* Price + duration */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
            <span
              className="font-mono font-bold"
              style={{ color: phase.color }}
            >
              {phase.price}
            </span>
            <span className="h-3 w-px bg-border" aria-hidden="true" />
            <span className="text-muted-foreground">
              {phase.duration}
            </span>
          </div>

          {/* Description */}
          <p className="mt-3 text-sm leading-relaxed text-surface-foreground">
            {phase.description}
          </p>
        </div>

        {/* Chevron */}
        {hasExpandable && (
          <ChevronDown
            className={cn(
              "mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300",
              isExpanded && "rotate-180"
            )}
            style={{ color: isExpanded ? phase.color : undefined }}
          />
        )}
      </button>

      {/* Expandable content */}
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-in-out",
          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border/50 px-5 pb-5 pt-4 md:px-6 md:pb-6">
            {/* Phase 1 deliverables */}
            {phase.deliverables && (
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                  Ihre 4 konkreten Deliverables
                </p>
                <div className="grid gap-3 md:grid-cols-2">
                  {phase.deliverables.map((d, i) => (
                    <DeliverableCard key={i} d={d} index={i} />
                  ))}
                </div>
              </div>
            )}

            {/* Phase 2 & 3 focus items */}
            {phase.focusItems && (
              <div className="flex flex-col gap-3">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.15em]"
                  style={{ color: phase.color }}
                >
                  Fokus
                </p>
                <ul className="flex flex-col gap-2.5">
                  {phase.focusItems.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-surface-foreground"
                    >
                      <span
                        className="mt-1 shrink-0"
                        style={{ color: phase.color }}
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
                {phase.result && (
                  <div
                    className="mt-2 rounded-md px-4 py-3"
                    style={{ backgroundColor: `${phase.color}08` }}
                  >
                    <p
                      className="text-sm font-medium leading-relaxed"
                      style={{ color: phase.color }}
                    >
                      {phase.result}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export function RoadmapTimeline() {
  const [expandedPhase, setExpandedPhase] = useState<number>(1)
  const [revealedPhases, setRevealedPhases] = useState<Set<number>>(new Set())
  const phaseRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activePhase, setActivePhase] = useState(0)

  const setPhaseRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    phaseRefs.current[index] = el
  }, [])

  // Observe each phase node for reveal + active tracking
  useEffect(() => {
    const observers: IntersectionObserver[] = []

    phaseRefs.current.forEach((el, i) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setRevealedPhases((prev) => {
              const next = new Set(prev)
              next.add(i)
              return next
            })
            setActivePhase(i)
          }
        },
        { threshold: 0.3 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const handleToggle = (phaseNum: number) => {
    setExpandedPhase((prev) => (prev === phaseNum ? -1 : phaseNum))
  }

  return (
    <SectionWrapper id="masterplan" label="Der Masterplan" variant="default">
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        Die 3-Phasen-Roadmap
      </h2>
      <p className="mb-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Erfolg baut man nicht auf Hoffnung {"\u2014"} sondern auf Fakten, Tests und einem soliden Fundament.
      </p>
      <p className="mb-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Statt blind {"\u20AC"}50k+ in die Entwicklung zu stecken, gehen wir strategisch vor: Wir beseitigen erst die Risiken, dann bauen wir.
      </p>

      {/* Timeline container */}
      <div className="relative">
        {/* Vertical connector line */}
        <TimelineConnector phaseRefs={phaseRefs} activePhase={activePhase} />

        {/* Phase nodes */}
        <div className="flex flex-col gap-10 md:gap-14">
          {phases.map((phase, i) => (
            <div
              key={phase.number}
              ref={setPhaseRef(i)}
              className="flex items-start gap-4 md:gap-6"
            >
              {/* Node circle on timeline */}
              <PhaseNode
                phase={phase}
                isActive={activePhase === i}
                isRevealed={revealedPhases.has(i)}
              />

              {/* Card */}
              <div className="flex-1 min-w-0">
                <PhaseCard
                  phase={phase}
                  isExpanded={expandedPhase === phase.number}
                  onToggle={() => handleToggle(phase.number)}
                  isRevealed={revealedPhases.has(i)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom insight box */}
      <div className="mt-14">
        <GradientInsightBox title="Der strategische Vorteil dieser Roadmap">
          <p>
            Sie investieren nie mehr als Sie m{"\u00FC"}ssen. Jede Phase liefert konkrete Ergebnisse.
            Sie validieren, bevor Sie skalieren.{" "}
            <strong className="text-foreground">
              Risiko minimiert. ROI maximiert. Kontrolle garantiert.
            </strong>
          </p>
        </GradientInsightBox>
      </div>
    </SectionWrapper>
  )
}
