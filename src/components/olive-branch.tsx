"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const LEAVES = [
  { cx: 49, cy: 45, r: -50, fill: "var(--color-olive-700)" },
  { cx: 82, cy: 58, r: 30, fill: "var(--color-leaf-300)" },
  { cx: 109, cy: 35, r: -50, fill: "var(--color-leaf-300)" },
  { cx: 142, cy: 47, r: 30, fill: "var(--color-olive-700)" },
  { cx: 169, cy: 24, r: -50, fill: "var(--color-olive-700)" },
  { cx: 202, cy: 36, r: 30, fill: "var(--color-leaf-300)" },
];
const OLIVES = [
  { cx: 122, cy: 52, rx: 6, ry: 8, fill: "var(--color-gold-500)" },
  { cx: 184, cy: 40, rx: 5, ry: 7, fill: "var(--color-olive-700)" },
];

/**
 * Each leaf is a 14 × 4.5 ellipse turned by `r` degrees; its lower-left tip touches the stem.
 * Returns that tip as a percentage of the leaf's bounding box, so the leaf grows out of the branch.
 */
function stemOrigin(r: number) {
  const a = (r * Math.PI) / 180;
  const [rx, ry] = [14, 4.5];
  const halfW = Math.hypot(rx * Math.cos(a), ry * Math.sin(a));
  const halfH = Math.hypot(rx * Math.sin(a), ry * Math.cos(a));
  const x = ((halfW - rx * Math.cos(a)) / (2 * halfW)) * 100;
  const y = ((halfH - rx * Math.sin(a)) / (2 * halfH)) * 100;
  return `${x.toFixed(1)}% ${y.toFixed(1)}%`;
}

/** Motion touch 4: a section divider. The stem draws itself, then leaves and olives open one by one. */
export function OliveBranch({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const pop = (i: number, origin = "50% 50%", from = 0.6) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, scale: from },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 0.4, delay: reduce ? 0 : 0.5 + i * 0.07, ease: [0.22, 1, 0.36, 1] as const },
    style: { transformBox: "fill-box" as const, transformOrigin: origin },
  });
  return (
    <div className={cn("flex justify-center py-6", className)} aria-hidden="true">
      <svg viewBox="0 0 240 80" className="w-[200px] sm:w-[240px]">
        <motion.path
          d="M8 62 C 70 52, 140 40, 232 22"
          fill="none"
          stroke="var(--color-olive-700)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 0 : 1 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduce ? 0.4 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        {LEAVES.map((l, i) => (
          <motion.g key={i} {...pop(i, stemOrigin(l.r), 0.4)}>
            <ellipse cx={l.cx} cy={l.cy} rx="14" ry="4.5" fill={l.fill} transform={`rotate(${l.r} ${l.cx} ${l.cy})`} />
          </motion.g>
        ))}
        {OLIVES.map((o, i) => (
          <motion.ellipse key={i} cx={o.cx} cy={o.cy} rx={o.rx} ry={o.ry} fill={o.fill} {...pop(LEAVES.length + i)} />
        ))}
      </svg>
    </div>
  );
}
