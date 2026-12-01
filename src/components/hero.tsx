"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Bottle } from "@/components/bottle";
import { ButtonLink } from "@/components/button";
import { HarvestSeal } from "@/components/harvest-seal";
import { useIntro } from "@/components/intro";
import { useLanguage } from "@/components/language-provider";
import { DROP_PATH } from "@/components/logo";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Hero choreography (Figma → Motions):
 * 9. the sun rises behind the bottle   (0 → 1.6s)
 * 1. the golden drop lands + ripples    (0.3 → 1.2s)
 * then eyebrow → headline → text → buttons rise in, 70ms apart
 * 2. a stroke of oil underlines "old groves"
 */
/** Plays (again) once the welcome screen starts lifting, so the choreography is seen, not hidden behind it. */
export function Hero() {
  const { done, played } = useIntro();
  return <HeroInner key={done ? "play" : "wait"} afterIntro={played} />;
}

function HeroInner({ afterIntro }: { afterIntro: boolean }) {
  const reduce = useReducedMotion();
  const { t } = useLanguage();

  // After the welcome screen, the text waits for the 0.7s curtain to clear;
  // returning visitors (no welcome screen) see the headline almost at once.
  const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: reduce ? 0 : afterIntro ? 0.6 : 0.15 } },
  };
  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  };

  return (
    <section id="top" className="shell grid items-center gap-12 pt-12 pb-16 lg:grid-cols-2 lg:gap-16 lg:pt-16 lg:pb-32">
      {/* Text */}
      <motion.div className="flex flex-col gap-6" variants={group} initial="hidden" animate="show">
        <motion.p variants={item} className="type-eyebrow text-gold-700">
          {t.hero.eyebrow}
        </motion.p>
        <motion.h1 variants={item} className="type-display-xl text-ink">
          {t.hero.line1}
          <br />
          {t.hero.line2Before}
          <span className="relative inline-block whitespace-nowrap">
            {t.hero.line2Underlined}
            <OilUnderline />
          </span>
          {t.hero.line2After}
        </motion.h1>
        <motion.p variants={item} className="max-w-[440px] type-body-lg text-muted">
          {t.hero.subtitle}
        </motion.p>
        <motion.div variants={item} className="mt-2 flex flex-wrap gap-4">
          <ButtonLink href="#oils">{t.hero.discover}</ButtonLink>
          <ButtonLink href="#story" variant="secondary">
            {t.hero.story}
          </ButtonLink>
        </motion.div>
      </motion.div>

      {/* Visual: bottle on stone, sun behind (placeholder until the real product photo) */}
      <div
        role="img"
        aria-label={t.hero.visual}
        className="relative h-[440px] overflow-hidden rounded-md bg-cream-200 sm:h-[520px] lg:h-[560px]"
      >
        <motion.div
          aria-hidden="true"
          className="absolute top-[60px] left-1/2 size-[260px] rounded-full bg-gold-500 sm:size-[300px] lg:top-[70px] lg:size-[320px]"
          style={{ x: "-50%" }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.4 : 1.6, ease: EASE }}
        />

        <div className="absolute bottom-[56px] left-1/2 h-9 w-[min(360px,80%)] -translate-x-1/2 rounded-md bg-muted" />

        <div className="absolute bottom-[92px] left-1/2 w-[120px] -translate-x-1/2 sm:w-[136px] lg:w-[152px]">
          <Bottle />
        </div>

        <LandingDrop />

        {/* An olive and a leaf resting on the stone */}
        <div aria-hidden="true" className="absolute bottom-[92px] left-[calc(50%-150px)] flex items-end">
          <span className="block h-6 w-[34px] rounded-full bg-leaf-300" />
          <svg viewBox="0 0 64 24" className="-ml-3 mb-0.5 w-16">
            <path d="M2 12 C 18 0, 46 0, 62 12 C 46 24, 18 24, 2 12 Z" fill="var(--color-olive-700)" />
          </svg>
        </div>

        <HarvestSeal label={t.hero.seal} className="absolute top-5 left-5 size-24 sm:size-28 lg:top-6 lg:left-6 lg:size-32" />
      </div>
    </section>
  );
}

/** Motion touch 1: a golden drop falls beside the bottle, squashes softly, and ripples spread on the stone. */
function LandingDrop() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className="absolute bottom-[92px] left-[calc(50%+96px)] sm:left-[calc(50%+108px)]">
      {!reduce &&
        [0, 0.15].map((delay, i) => (
          <motion.span
            key={i}
            className="absolute -bottom-1.5 left-1/2 block h-3 w-14 rounded-[50%] border border-gold-500"
            style={{ x: "-50%" }}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: [0.3, 1.3], opacity: [0, 1, 0] }}
            transition={{ duration: 0.9, delay: 0.75 + delay, ease: "easeOut" }}
          />
        ))}
      <motion.svg
        viewBox="8 -4 116 156"
        className="relative h-11 w-auto"
        style={{ originY: 1 }}
        initial={reduce ? { opacity: 0 } : { y: -260, opacity: 0 }}
        animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1, scaleX: [1, 1, 1.12, 0.97, 1], scaleY: [1, 1, 0.86, 1.04, 1] }}
        transition={
          reduce
            ? { duration: 0.4 }
            : {
                y: { duration: 0.5, delay: 0.3, ease: [0.55, 0, 1, 0.45] },
                opacity: { duration: 0.15, delay: 0.3 },
                scaleX: { duration: 0.5, delay: 0.75, times: [0, 0.05, 0.3, 0.65, 1] },
                scaleY: { duration: 0.5, delay: 0.75, times: [0, 0.05, 0.3, 0.65, 1] },
              }
        }
      >
        <path d={DROP_PATH} fill="var(--color-gold-500)" />
      </motion.svg>
    </div>
  );
}

/** Motion touch 2: a hand-drawn stroke of oil, ending in a tiny drop. */
function OilUnderline() {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden="true" className="pointer-events-none absolute start-0 -bottom-[0.34em] h-[0.3em] w-full">
      {/* The stroke stretches with the underlined words, so it fits every language.
          It is revealed with a clip (not a dash animation), so it always reaches the drop on any screen width. */}
      <motion.svg
        viewBox="0 0 320 28"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible rtl:-scale-x-100"
        initial={{ clipPath: reduce ? "inset(-60% -4% -60% -4%)" : "inset(-60% 100% -60% -4%)", opacity: reduce ? 0 : 1 }}
        animate={{ clipPath: "inset(-60% -4% -60% -4%)", opacity: 1 }}
        transition={{ duration: reduce ? 0.4 : 1.2, delay: reduce ? 0.2 : 1.5, ease: EASE }}
      >
        <path
          d="M4 18 C 60 8, 130 5, 190 11 S 292 20, 316 9"
          fill="none"
          stroke="var(--color-gold-500)"
          strokeWidth="6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>
      {/* The drop keeps its own shape and size (in em, so it scales with the headline)
          and hangs from the tip of the stroke, like oil dripping from the end of a pour */}
      <motion.span
        className="absolute end-0 top-[30%] block w-[0.11em] ltr:translate-x-1/2 rtl:-translate-x-1/2"
        style={{ originY: 0 }}
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.5, y: "-0.04em" }}
        animate={{ opacity: 1, scale: 1, y: reduce ? 0 : "0.05em" }}
        transition={{ duration: reduce ? 0.3 : 0.5, delay: reduce ? 0.2 : 2.55, ease: EASE }}
      >
        <svg viewBox="8 -4 116 156" className="block h-auto w-full">
          <path d={DROP_PATH} fill="var(--color-gold-500)" />
        </svg>
      </motion.span>
    </span>
  );
}
