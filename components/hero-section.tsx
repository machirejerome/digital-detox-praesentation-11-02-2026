"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const { ref: headingRef, isRevealed: headingRevealed } = useScrollReveal<HTMLHeadingElement>()
  const { ref: missionRef, isRevealed: missionRevealed } = useScrollReveal<HTMLParagraphElement>()
  const { ref: arrowRef, isRevealed: arrowRevealed } = useScrollReveal<HTMLDivElement>()

  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center bg-background px-6 py-24 md:px-12">
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      {/* Top label */}
      <div className="relative z-10 mb-8">
        <span className="inline-block rounded-full border border-border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Executive One-Pager
        </span>
      </div>

      {/* Headline */}
      <h1
        ref={headingRef}
        className={cn(
          "reveal-up relative z-10 mx-auto max-w-4xl text-balance text-center text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl xl:text-7xl",
          headingRevealed && "revealed"
        )}
      >
        DETOX{" "}
        <span className="text-accent">& DONATE</span>
      </h1>

      {/* Subheading */}
      <p className="relative z-10 mx-auto mt-6 max-w-2xl text-balance text-center text-lg leading-relaxed text-muted-foreground md:text-xl">
        Digitale Disziplin trifft soziale Wirkung — Ihre Vision, unser Masterplan.
      </p>

      {/* Mission statement */}
      <p
        ref={missionRef}
        className={cn(
          "reveal-up stagger-2 relative z-10 mx-auto mt-12 max-w-3xl border-l-2 border-accent py-2 pl-6 text-base leading-relaxed text-surface-foreground md:text-lg",
          missionRevealed && "revealed"
        )}
      >
        Wir verbinden Deep Work mit messbarem Social Impact und schaffen eine neue
        Dimension der digitalen Selbstbeherrschung.
      </p>

      {/* Scroll hint */}
      <div
        ref={arrowRef}
        className={cn(
          "reveal-fade stagger-4 absolute bottom-10 left-1/2 z-10 -translate-x-1/2",
          arrowRevealed && "revealed"
        )}
      >
        <a
          href="#executive-summary"
          className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-accent"
          aria-label="Weiter scrollen"
        >
          <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
