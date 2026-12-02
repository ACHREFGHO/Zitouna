"use client";

import { useId, useRef } from "react";
import { useInView } from "motion/react";
import { MARK_PATH, VEIN_PATH } from "@/components/logo";
import { cn } from "@/lib/utils";

/**
 * Motion touch 3: a harvest stamp whose text turns very slowly.
 * The turning ring is its own <svg> spun by a CSS animation (composited, off the main thread),
 * paused while off-screen, and still for reduced motion (`motion-safe:`).
 */
export function HarvestSeal({ className, label = "Harvest 2026, Sfax, Tunisia, cold-pressed" }: { className?: string; label?: string }) {
  const ringId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} role="img" aria-label={label} dir="ltr" className={cn("relative size-32", className)}>
      <svg viewBox="0 0 180 180" aria-hidden="true" className="absolute inset-0 size-full">
        <circle cx="90" cy="90" r="86" fill="var(--color-cream-50)" stroke="var(--color-olive-700)" strokeWidth="1.5" />
        <circle cx="90" cy="90" r="50" fill="none" stroke="var(--color-leaf-300)" strokeWidth="1" />
        <g transform="translate(68 65) scale(0.34)">
          <path d={MARK_PATH} fill="var(--color-gold-500)" fillRule="evenodd" />
          <path d={VEIN_PATH} fill="none" stroke="var(--color-gold-500)" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      </svg>
      <svg
        viewBox="0 0 180 180"
        aria-hidden="true"
        style={{ direction: "ltr" }}
        className={cn("absolute inset-0 size-full motion-safe:animate-seal-spin", !inView && "[animation-play-state:paused]")}
      >
        <defs>
          <path id={ringId} d="M90,90 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0" />
        </defs>
        <text fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600" letterSpacing="3.1" fill="var(--color-olive-700)">
          <textPath href={`#${ringId}`}>HARVEST 2026 · SFAX · TUNISIA · COLD-PRESSED ·</textPath>
        </text>
      </svg>
    </div>
  );
}
