"use client"

import { SectionWrapper } from "@/components/section-wrapper"
import { Shield, Zap, Target, ArrowRight } from "lucide-react"

const tocItems = [
  {
    icon: Shield,
    label: "Reality Check",
    desc: "Die 3 Minenfelder",
    href: "#reality-check",
  },
  {
    icon: Target,
    label: "Der Masterplan",
    desc: "3-Phasen-Roadmap",
    href: "#masterplan",
  },
  {
    icon: Zap,
    label: "Das Angebot",
    desc: "Der No-Brainer",
    href: "#angebot",
  },
]

export function ExecutiveSummary() {
  return (
    <SectionWrapper id="executive-summary" label="Zusammenfassung" variant="surface">
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        Auf einen Blick
      </h2>
      <p className="mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Eine App, die digitale Disziplin mit sozialem Impact verbindet. 
        Drei kritische Risiken. Ein klarer 3-Phasen-Masterplan. 
        Und ein Angebot ohne Verlustrisiko.
      </p>

      <nav aria-label="Inhaltsverzeichnis">
        <div className="grid gap-4 md:grid-cols-3">
          {tocItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-start gap-4 rounded-lg border border-border bg-card p-5 transition-all hover:border-accent/40 hover:bg-secondary cursor-pointer"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent" />
            </a>
          ))}
        </div>
      </nav>
    </SectionWrapper>
  )
}
