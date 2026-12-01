"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const GLASS =
  "M33 30 H47 V50 C47 62 70 68 70 94 V188 A12 12 0 0 1 58 200 H22 A12 12 0 0 1 10 188 V94 C10 68 33 62 33 50 Z";

type BottleProps = {
  glass?: string;
  /** Colour of the oil that rises inside (motion touch 8) */
  oil?: string;
  /** When true, the oil rises; when false, it drains */
  filled?: boolean;
  className?: string;
};

/** Illustrated olive-oil bottle: cap, gold collar, shoulders, label with the golden drop. */
export function Bottle({ glass = "var(--color-olive-700)", oil, filled = false, className }: BottleProps) {
  const clipId = useId();
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 80 200" aria-hidden="true" className={cn("h-auto w-full overflow-visible", className)}>
      <defs>
        <clipPath id={clipId}>
          <path d={GLASS} />
        </clipPath>
      </defs>
      <path d={GLASS} fill={glass} />
      {oil && (
        <g clipPath={`url(#${clipId})`}>
          <motion.rect
            x="0"
            width="80"
            height="170"
            fill={oil}
            opacity={0.45}
            initial={false}
            animate={{ y: filled ? 64 : 200 }}
            transition={
              reduce
                ? { duration: 0 }
                : filled
                  ? { duration: 0.7, ease: [0.45, 0, 0.55, 1] } // pours in slowly
                  : { duration: 0.35, ease: [0.23, 1, 0.32, 1] } // drains back quickly
            }
          />
        </g>
      )}
      <rect x="31" y="24" width="18" height="7" rx="1.5" fill="var(--color-gold-500)" />
      <rect x="29" y="0" width="22" height="25" rx="4" fill="var(--color-ink)" />
      <rect x="16" y="112" width="48" height="58" rx="4" fill="var(--color-cream-50)" />
      <path d="M40 122 C40 122 47 132 47 137 A7 7 0 0 1 33 137 C33 132 40 122 40 122 Z" fill="var(--color-gold-500)" />
      <rect x="26" y="152" width="28" height="3" rx="1.5" fill="var(--color-muted)" />
      <rect x="30" y="159" width="20" height="2" rx="1" fill="var(--color-muted)" />
      <path d="M18 100 V178" fill="none" stroke="var(--color-cream-50)" strokeWidth="4" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}
