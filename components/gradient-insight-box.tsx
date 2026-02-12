"use client"

import React from "react"

import { cn } from "@/lib/utils"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { Lightbulb } from "lucide-react"

interface GradientInsightBoxProps {
  title?: string
  children: React.ReactNode
  className?: string
}

export function GradientInsightBox({ title, children, className }: GradientInsightBoxProps) {
  const { ref, isRevealed } = useScrollReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={cn(
        "reveal-up group relative overflow-hidden rounded-xl border border-accent/20 bg-accent/5 p-8",
        isRevealed && "revealed",
        className
      )}
    >
      {/* Subtle accent glow */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {title && (
          <div className="mb-3 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-accent" />
            <h4 className="text-sm font-bold uppercase tracking-wide text-accent">
              {title}
            </h4>
          </div>
        )}
        <div className="text-sm leading-relaxed text-surface-foreground md:text-base">
          {children}
        </div>
      </div>
    </div>
  )
}
