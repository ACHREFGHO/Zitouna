"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DROP_PATH, LEAF_PATH } from "@/components/logo";
import { cn } from "@/lib/utils";

/** Motion touch 3: a harvest stamp whose text turns very slowly. */
export function HarvestSeal({ className, label = "Harvest 2026, Sfax, Tunisia, cold-pressed" }: { className?: string; label?: string }) {
  const ringId = useId();
  const reduce = useReducedMotion();
  return (
    <svg dir="ltr" style={{ direction: "ltr" }} viewBox="0 0 180 180" role="img" aria-label={label} className={cn("size-32", className)}>
      <defs>
        <path id={ringId} d="M90,90 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0" />
      </defs>
      <circle cx="90" cy="90" r="86" fill="var(--color-cream-50)" stroke="var(--color-olive-700)" strokeWidth="1.5" />
      <circle cx="90" cy="90" r="50" fill="none" stroke="var(--color-leaf-300)" strokeWidth="1" />
      <motion.g
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        <text fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600" letterSpacing="3.1" fill="var(--color-olive-700)">
          <textPath href={`#${ringId}`}>HARVEST 2026 · SFAX · TUNISIA · COLD-PRESSED ·</textPath>
        </text>
      </motion.g>
      <g transform="translate(68 65) scale(0.34)">
        <path d={DROP_PATH} fill="var(--color-gold-500)" />
        <path d={LEAF_PATH} fill="var(--color-olive-700)" />
      </g>
    </svg>
  );
}
