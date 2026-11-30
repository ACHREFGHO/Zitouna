import { cn } from "@/lib/utils";

const DROP = "M60 10 C 60 10, 104 70, 104 104 A 44 44 0 0 1 16 104 C 16 70, 60 10, 60 10 Z";
const LEAF = "M60 12 C 74 -2, 98 0, 112 10 C 98 26, 74 28, 60 12 Z";

type Tone = "light" | "dark" | "olive";

/** The golden drop: an olive and the drop of oil it becomes. */
export function DropMark({ tone = "light", className }: { tone?: Tone; className?: string }) {
  const leaf =
    tone === "light" ? "var(--color-olive-700)" : tone === "dark" ? "var(--color-leaf-300)" : "var(--color-cream-50)";
  return (
    <svg viewBox="8 -4 116 156" aria-hidden="true" className={cn("h-8 w-auto shrink-0", className)}>
      <path d={DROP} fill="var(--color-gold-500)" />
      <path d={LEAF} fill={leaf} />
      {tone === "light" && (
        <>
          <path d="M64 12 Q 86 14, 108 10" fill="none" stroke="var(--color-cream-50)" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M34 98 C 34 82, 42 68, 50 56"
            fill="none"
            stroke="var(--color-cream-50)"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.5"
          />
        </>
      )}
    </svg>
  );
}

export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <DropMark tone={tone} className="h-9" />
      <span
        className={cn(
          "font-brand text-[2.125rem] leading-none font-semibold tracking-[-0.01em]",
          tone === "light" ? "text-ink" : "text-cream-50",
        )}
      >
        Zitouna
      </span>
    </span>
  );
}

export { DROP as DROP_PATH, LEAF as LEAF_PATH };
