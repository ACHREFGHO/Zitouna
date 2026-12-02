import { cn } from "@/lib/utils";

/*
 * The golden drop, v2: a geometric drop (a circle of r=44 and two tangent
 * lines from a tip two radii above its centre) with an olive leaf cut out of
 * it. Everything lives in the same box as v1 (viewBox "8 -4 116 156"), so
 * every component that draws DROP_PATH keeps its sizing.
 */
const DROP = "M60 16 L98.11 82 A44 44 0 1 1 21.89 82 Z";
const LEAF = "M38 130.4 C 44.6 104, 62.2 86.4, 84.2 77.6 C 77.6 104, 62.2 121.6, 38 130.4 Z";
const VEIN = "M43.5 124.9 Q 62.2 105.1 78.7 83.1";
/** Drop with the leaf as a hole: draw it with fillRule="evenodd". */
const MARK = `${DROP} ${LEAF}`;

type Tone = "light" | "dark" | "olive" | "mono";

/** The golden drop: an olive leaf held inside a drop of oil. */
export function DropMark({ tone = "light", className }: { tone?: Tone; className?: string }) {
  const fill = tone === "mono" ? "currentColor" : "var(--color-gold-500)";
  return (
    <svg viewBox="8 -4 116 156" aria-hidden="true" className={cn("h-8 w-auto shrink-0", className)}>
      <path d={MARK} fill={fill} fillRule="evenodd" />
      <path d={VEIN} fill="none" stroke={fill} strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <DropMark tone={tone} className="h-9" />
      <span
        className={cn(
          "font-brand text-[2.125rem] leading-none font-semibold tracking-[0.06em]",
          tone === "light" ? "text-ink" : "text-cream-50",
        )}
      >
        Zitouna
      </span>
    </span>
  );
}

export { DROP as DROP_PATH, LEAF as LEAF_PATH, VEIN as VEIN_PATH, MARK as MARK_PATH };
