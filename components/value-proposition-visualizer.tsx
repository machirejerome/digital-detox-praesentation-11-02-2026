"use client"

import React from "react"

import { useEffect, useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import { Shield, Lightbulb, Handshake, PiggyBank, ArrowRight, Check } from "lucide-react"

/* ─── Benefit data ─── */
const benefits = [
  {
    icon: Shield,
    title: "Null-Risiko-Garantie",
    description: "Jeder Euro fließt in Ihr finales Produkt — kein verlorenes Kapital.",
    color: "#059669",
  },
  {
    icon: Lightbulb,
    title: "Klarheit vor Chaos",
    description: "Validierter Plan statt teure Korrekturen im laufenden Bau.",
    color: "#2563EB",
  },
  {
    icon: Handshake,
    title: "Investoren-Ready",
    description: "Der klickbare Dummy öffnet Türen zu Finanzierung und strategischen Partnern.",
    color: "#D97706",
  },
  {
    icon: PiggyBank,
    title: "Budget-Sicherheit",
    description: "Präzise Kostenschätzung verhindert unangenehme Überraschungen.",
    color: "#7C3AED",
  },
]

/* ─── Main component ─── */
export function ValuePropositionVisualizer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [animationPhase, setAnimationPhase] = useState<
    "idle" | "flowing" | "connected" | "complete"
  >("idle")

  /* Watch visibility and trigger the credit flow animation */
  const hasTriggered = useRef(false)

  const startAnimation = useCallback(() => {
    if (hasTriggered.current) return
    hasTriggered.current = true
    setAnimationPhase("flowing")
    setTimeout(() => setAnimationPhase("connected"), 1200)
    setTimeout(() => setAnimationPhase("complete"), 2000)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation()
          observer.unobserve(el)
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [startAnimation])

  const isFlowing = animationPhase === "flowing" || animationPhase === "connected" || animationPhase === "complete"
  const isConnected = animationPhase === "connected" || animationPhase === "complete"
  const isComplete = animationPhase === "complete"

  return (
    <div ref={containerRef} className="flex flex-col gap-12">
      {/* ─── Credit Flow Visualization ─── */}
      <div className="relative flex flex-col items-center gap-6 md:flex-row md:items-stretch md:gap-0">
        {/* Phase 1 Card */}
        <div
          className={cn(
            "relative z-10 flex w-full flex-col items-center justify-center rounded-lg border p-6 transition-all duration-700 md:w-[260px] md:shrink-0",
            isFlowing
              ? "border-accent/50 bg-accent/10 shadow-[0_0_24px_rgba(37,99,235,0.15)]"
              : "border-border bg-card"
          )}
        >
          <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Phase 1 Investment
          </span>
          <span
            className={cn(
              "text-3xl font-bold tracking-tight transition-colors duration-500 md:text-4xl",
              isFlowing ? "text-accent" : "text-foreground"
            )}
          >
            4.500 €
          </span>
          <span className="mt-1 text-xs text-muted-foreground">Pauschal</span>
        </div>

        {/* ─── Animated Arrow / Connector ─── */}
        {/* Desktop: horizontal connector between cards */}
        <div className="hidden flex-1 items-center justify-center md:flex">
          <div className="relative h-[2px] w-full overflow-hidden">
            {/* Track */}
            <div className="absolute inset-0 bg-border/40" />
            {/* Animated flow line */}
            <div
              className={cn(
                "absolute inset-y-0 left-0 origin-left transition-transform duration-1000 ease-out",
                isFlowing ? "scale-x-100" : "scale-x-0"
              )}
              style={{ background: "linear-gradient(90deg, #2563EB, #059669)", width: "100%" }}
            />
            {/* Travelling dot */}
            <div
              className={cn(
                "absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full transition-all duration-1000 ease-out",
                isFlowing ? "left-[calc(100%-6px)] opacity-100" : "left-0 opacity-0"
              )}
              style={{ background: "#059669", boxShadow: "0 0 12px #059669" }}
            />
          </div>
          {/* Arrow tip */}
          <ArrowRight
            className={cn(
              "h-5 w-5 shrink-0 transition-all duration-500",
              isConnected ? "text-success opacity-100" : "text-muted-foreground opacity-40"
            )}
          />
        </div>

        {/* Mobile: vertical connector */}
        <div className="flex flex-col items-center gap-1 md:hidden">
          <div className="relative h-16 w-[2px] overflow-hidden">
            <div className="absolute inset-0 bg-border/40" />
            <div
              className={cn(
                "absolute inset-x-0 top-0 origin-top transition-transform duration-1000 ease-out",
                isFlowing ? "scale-y-100" : "scale-y-0"
              )}
              style={{ background: "linear-gradient(180deg, #2563EB, #059669)", height: "100%" }}
            />
          </div>
          <div
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full transition-all duration-500",
              isConnected
                ? "bg-success/20 text-success scale-100"
                : "bg-border/20 text-muted-foreground scale-75"
            )}
          >
            {isConnected ? (
              <Check className="h-4 w-4" />
            ) : (
              <ArrowRight className="h-4 w-4 rotate-90" />
            )}
          </div>
        </div>

        {/* Phase 2 Card */}
        <div
          className={cn(
            "relative z-10 flex w-full flex-col items-center justify-center rounded-lg border p-6 transition-all duration-700 md:w-[320px] md:shrink-0",
            isConnected
              ? "border-success/50 bg-success/10 shadow-[0_0_32px_rgba(5,150,105,0.18)]"
              : "border-border bg-card"
          )}
        >
          <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Phase 2 Entwicklung
          </span>

          {/* Price display with credit animation */}
          <div className="relative flex flex-col items-center">
            <span
              className={cn(
                "text-3xl font-bold tracking-tight transition-all duration-500 md:text-4xl",
                isConnected ? "text-success" : "text-foreground"
              )}
            >
              {isComplete ? "30.5k - 40.5k €" : "35k - 45k €"}
            </span>

            {/* Credit badge */}
            <div
              className={cn(
                "mt-2 flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-500",
                isConnected
                  ? "border-success/40 bg-success/15 text-success opacity-100 translate-y-0"
                  : "border-transparent bg-transparent text-transparent opacity-0 translate-y-2"
              )}
            >
              <Check className="h-3 w-3" />
              <span>100% angerechnet</span>
            </div>
          </div>

          {/* Struck-through original badge */}
          <div
            className={cn(
              "mt-2 transition-all duration-500",
              isComplete ? "opacity-60" : "opacity-0"
            )}
          >
            <span className="text-xs text-muted-foreground line-through">
              35.000 - 45.000 €
            </span>
          </div>
        </div>
      </div>

      {/* Connector label */}
      <p className="text-center text-sm leading-relaxed text-muted-foreground">
        <strong className="text-foreground">
          Die 4.500 € für Phase 1 werden zu 100% auf Phase 2 angerechnet.
        </strong>{" "}
        Dies ist keine Ausgabe, sondern eine strategische Anzahlung für Ihren Erfolg.
      </p>

      {/* ─── Benefit Cards ─── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {benefits.map((b, i) => (
          <BenefitCard key={b.title} benefit={b} index={i} />
        ))}
      </div>

      {/* Closing statement */}
      <p className="text-center text-base font-semibold text-foreground md:text-lg">
        Das ist keine Beratung — das ist Versicherung gegen Millionenverluste.
      </p>
    </div>
  )
}

/* ─── Benefit card sub-component ─── */

interface BenefitCardProps {
  benefit: (typeof benefits)[number]
  index: number
}

function BenefitCard({ benefit, index }: BenefitCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const Icon = benefit.icon

  return (
    <div
      ref={ref}
      className={cn(
        "group relative flex gap-4 rounded-lg border border-border bg-card p-5 transition-all duration-700 cursor-default",
        "hover:border-[var(--benefit-color)]/40 hover:bg-[var(--benefit-color)]/5",
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      )}
      style={
        {
          "--benefit-color": benefit.color,
          transitionDelay: `${index * 100 + 200}ms`,
        } as React.CSSProperties
      }
    >
      {/* Icon circle */}
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-300"
        style={{
          backgroundColor: `${benefit.color}15`,
          border: `1px solid ${benefit.color}30`,
        }}
      >
        <Icon className="h-5 w-5" style={{ color: benefit.color }} />
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1">
        <h4 className="text-sm font-bold text-foreground">{benefit.title}</h4>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {benefit.description}
        </p>
      </div>
    </div>
  )
}
