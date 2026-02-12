"use client"

import { cn } from "@/lib/utils"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

interface MetricCardProps {
  metric: string
  description: string
  sentiment?: "good" | "warning" | "neutral"
  className?: string
}

export function MetricCard({ metric, description, sentiment = "neutral", className }: MetricCardProps) {
  const { ref, isRevealed } = useScrollReveal<HTMLDivElement>()

  const accentColor = {
    good: "text-success border-success/30 bg-success/5",
    warning: "text-warning border-warning/30 bg-warning/5",
    neutral: "text-accent border-accent/30 bg-accent/5",
  }[sentiment]

  const metricColor = {
    good: "text-success",
    warning: "text-warning",
    neutral: "text-accent",
  }[sentiment]

  return (
    <div
      ref={ref}
      className={cn(
        "reveal-up flex flex-col gap-2 rounded-lg border p-5",
        accentColor,
        isRevealed && "revealed",
        className
      )}
    >
      <span className={cn("text-3xl font-bold tracking-tight md:text-4xl", metricColor)}>
        {metric}
      </span>
      <span className="text-xs leading-relaxed text-muted-foreground">
        {description}
      </span>
    </div>
  )
}
