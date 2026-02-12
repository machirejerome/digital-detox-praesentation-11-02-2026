"use client"

import { Rocket } from "lucide-react"

export function AnimatedCTAButton() {
  return (
    <a
      href="#angebot"
      className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-lg px-8 py-4 text-base font-semibold tracking-wide text-accent-foreground transition-all duration-300 ease-out hover:shadow-[0_0_32px_rgba(37,99,235,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background md:px-10 md:py-5 md:text-lg"
      style={{
        background: "#2563EB",
      }}
    >
      {/* Persistent pulse ring */}
      <span
        className="pointer-events-none absolute inset-0 rounded-lg"
        style={{
          animation: "ctaPulse 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        }}
        aria-hidden="true"
      />

      {/* Hover glow intensifier */}
      <span
        className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow: "inset 0 0 24px rgba(255,255,255,0.12), 0 0 48px rgba(37,99,235,0.4)",
        }}
        aria-hidden="true"
      />

      {/* Hover brighten overlay */}
      <span
        className="pointer-events-none absolute inset-0 rounded-lg bg-white/0 transition-colors duration-300 group-hover:bg-white/10"
        aria-hidden="true"
      />

      {/* Rocket icon — slides in from left on hover */}
      <span className="relative mr-0 inline-flex w-0 -translate-x-3 items-center overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:mr-3 group-hover:w-5 group-hover:translate-x-0 group-hover:opacity-100 md:group-hover:w-6">
        <Rocket className="h-5 w-5 -rotate-45 md:h-6 md:w-6" />
      </span>

      {/* Button label */}
      <span className="relative whitespace-nowrap">
        Phase 1 gemeinsam zünden!
      </span>

      {/* Inline keyframes */}
      <style>{`
        @keyframes ctaPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.45);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(37, 99, 235, 0);
          }
        }
      `}</style>
    </a>
  )
}
