"use client"

import React from "react"

import { cn } from "@/lib/utils"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

interface SectionWrapperProps {
  children: React.ReactNode
  id?: string
  className?: string
  /** Optional label shown above the section heading */
  label?: string
  /** Background variant */
  variant?: "default" | "surface" | "card"
  /** Whether to show the bottom divider */
  divider?: boolean
  /** Animation style */
  animation?: "up" | "fade" | "left" | "right" | "none"
}

export function SectionWrapper({
  children,
  id,
  className,
  label,
  variant = "default",
  divider = true,
  animation = "up",
}: SectionWrapperProps) {
  const { ref, isRevealed } = useScrollReveal<HTMLElement>()

  const bgClass = {
    default: "bg-background",
    surface: "bg-surface",
    card: "bg-card",
  }[variant]

  const animClass = animation === "none" ? "" : `reveal-${animation}`

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "relative px-6 py-20 md:px-12 lg:px-20 xl:px-32",
        bgClass,
        animClass,
        isRevealed && "revealed",
        className
      )}
    >
      <div className="mx-auto max-w-5xl">
        {label && (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {label}
          </p>
        )}
        {children}
      </div>
      {divider && (
        <div className="section-divider mx-auto mt-20 max-w-5xl" />
      )}
    </section>
  )
}
