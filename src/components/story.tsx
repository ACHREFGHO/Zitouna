"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";

const LEAF = "M2 12 C 18 0, 46 0, 62 12 C 46 24, 18 24, 2 12 Z";

/** Motion touch 5: two or three leaves drift down behind the text, like the sea wind in the grove. */
const DRIFT = [
  { left: "12%", w: 48, fill: "var(--color-leaf-300)", delay: 0, duration: 9 },
  { left: "58%", w: 40, fill: "var(--color-cream-200)", delay: 3.2, duration: 10.5 },
  { left: "84%", w: 44, fill: "var(--color-leaf-300)", delay: 6.1, duration: 9.5 },
];

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { t } = useLanguage();
  const inView = useInView(ref, { amount: 0.1 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const patternY = useTransform(scrollYProgress, [0, 1], [-48, 48]);

  return (
    <section id="story" ref={ref} className="relative isolate overflow-hidden bg-olive-700 text-cream-50">
      {/* Motion touch 6: Tunisian eight-point stars, drifting with the scroll */}
      <motion.div
        aria-hidden="true"
        className="absolute -inset-y-16 inset-x-0 -z-10 opacity-[0.18]"
        style={reduce ? undefined : { y: patternY }}
      >
        <svg className="size-full">
          <defs>
            <pattern id="khatam" width="64" height="64" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="var(--color-leaf-300)" strokeWidth="1.2">
                <rect x="18" y="18" width="28" height="28" />
                <rect x="18" y="18" width="28" height="28" transform="rotate(45 32 32)" />
                <circle cx="32" cy="32" r="4" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#khatam)" />
        </svg>
      </motion.div>

      {!reduce &&
        inView &&
        DRIFT.map((l, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 64 24"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -z-10"
            style={{ left: l.left, width: l.w }}
            initial={{ y: -40, x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: [-40, 120, 260, 420, 560],
              x: [0, 26, -12, 22, 0],
              rotate: [0, 28, -12, 18, -6],
              opacity: [0, 0.9, 0.9, 0.9, 0],
            }}
            transition={{
              // The sway eases through each turn like a leaf on the wind; the fall itself stays steady
              default: { duration: l.duration, delay: l.delay, ease: "easeInOut", repeat: Infinity },
              y: { duration: l.duration, delay: l.delay, ease: "linear", repeat: Infinity },
            }}
          >
            <path d={LEAF} fill={l.fill} />
          </motion.svg>
        ))}

      <div className="shell grid gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-32">
        <Reveal className="flex flex-col gap-4">
          <p className="type-eyebrow text-cream-200">{t.story.eyebrow}</p>
          <h2 className="type-display-lg">
            {t.story.line1}
            <br />
            {t.story.line2}
          </h2>
        </Reveal>
        <div className="flex flex-col gap-8">
          <Reveal delay={0.08}>
            <p className="type-body-lg">{t.story.text}</p>
          </Reveal>
          <ul className="grid grid-cols-3 gap-6 border-t border-leaf-300 pt-8 sm:gap-8">
            {t.story.facts.map((f, i) => (
              <Reveal as="li" key={f.label} delay={0.16 + i * 0.08}>
                <p className="type-display-lg">{f.value}</p>
                <p className="mt-2 type-caption text-cream-200">{f.label}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
