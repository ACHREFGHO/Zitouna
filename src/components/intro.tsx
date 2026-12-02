"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { useLanguage } from "@/components/language-provider";
import { DROP_PATH, LEAF_PATH, VEIN_PATH } from "@/components/logo";
import { INTRO_STORAGE_KEY as STORAGE_KEY } from "@/lib/intro";

/**
 * Welcome screen, shown once per visit (sessionStorage). About 3.5s:
 * 0.0  a thin stream of oil pours from the top of the screen
 * 0.45 the golden drop forms, squashes softly, ripples spread; a warm sun glow rises behind
 * 0.9  the leaf grows, the light catches the drop; faint Tunisian stars appear
 * 1.2  "Zitouna" sharpens out of a blur, letter by letter
 * 1.9  زيتونة appears in Arabic; then "Cold-pressed in Sfax, Tunisia" settles into place
 * 3.5  the screen lifts like a curtain (0.7s) with a gold edge; the hero plays underneath
 * Skippable (button or Escape). Reduced motion: a still logo, then a fade.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const CURTAIN = [0.76, 0, 0.24, 1] as const;

/**
 * done:   the welcome screen has finished (or was skipped, or was already seen this session)
 * played: it actually played on this page load, so the hero waits for the curtain
 */
const IntroContext = createContext<{ done: boolean; played: boolean }>({ done: true, played: false });

export function useIntro() {
  return useContext(IntroContext);
}

/** The boot script (lib/intro.ts) marks <html> before the first paint when the intro was already seen. */
function alreadySeen() {
  return document.documentElement.dataset.intro === "seen";
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  // "pending": not known yet (server render and hydration show the overlay, hidden by CSS if seen)
  const [phase, setPhase] = useState<"pending" | "playing" | "skipped" | "done">("pending");

  useEffect(() => {
    setPhase(alreadySeen() ? "skipped" : "playing");
  }, []);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setPhase("done");
  }, []);

  const done = phase === "done" || phase === "skipped";
  return (
    <IntroContext.Provider value={{ done, played: phase === "done" }}>
      {children}
      {/* Already seen: unmount at once, with no exit animation and no scroll lock */}
      {phase !== "skipped" && <AnimatePresence>{!done && <Intro key="intro" onFinish={finish} />}</AnimatePresence>}
    </IntroContext.Provider>
  );
}

function Intro({ onFinish }: { onFinish: () => void }) {
  const reduce = useReducedMotion();
  const { t } = useLanguage();
  const finished = useRef(false);
  const minDuration = reduce ? 900 : 3500;

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    onFinish();
  }, [onFinish]);

  useEffect(() => {
    // Returning visitor: the overlay is hidden by CSS and is about to unmount. Leave the page alone.
    if (alreadySeen()) return;

    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    // The curtain always reveals the top of the page, not a remembered scroll position
    window.scrollTo({ top: 0, behavior: "instant" });

    let cancelled = false;
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    Promise.all([fontsReady, new Promise((r) => setTimeout(r, minDuration))]).then(() => {
      if (!cancelled) finish();
    });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previous;
    };
  }, [finish, minDuration]);

  const letters: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: reduce ? 0 : 1.2 } },
  };
  const letter: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: "0.45em", filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
  };
  const at = (delay: number, duration = 0.6) => ({ duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: EASE });

  return (
    <motion.div
      data-intro-overlay=""
      role="status"
      aria-label={t.intro.welcome}
      className="fixed inset-0 z-[100] overflow-hidden bg-cream-50"
      exit={reduce ? { opacity: 0 } : { y: "-100%" }}
      // The curtain moves across the screen, so a strong ease-in-out; it starts the moment the intro ends
      transition={reduce ? { duration: 0.35 } : { duration: 0.7, ease: CURTAIN }}
    >
      {/* Faint Tunisian eight-point stars */}
      <motion.svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        initial={reduce ? false : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={at(0.8, 2.0)}
      >
        <defs>
          <pattern id="intro-khatam" width="64" height="64" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="var(--color-olive-700)" strokeWidth="1.1">
              <rect x="18" y="18" width="28" height="28" />
              <rect x="18" y="18" width="28" height="28" transform="rotate(45 32 32)" />
              <circle cx="32" cy="32" r="4" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#intro-khatam)" />
      </motion.svg>

      {/* Warm sun glow rising behind the drop (transform + opacity only: the blur is expensive to repaint) */}
      <motion.div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[560px] rounded-full bg-gold-500 blur-3xl"
        style={{ x: "-50%" }}
        initial={reduce ? { opacity: 0.12, y: "-62%" } : { opacity: 0, y: "-30%" }}
        animate={{ opacity: 0.14, y: "-62%" }}
        transition={at(0.4, 2.0)}
      />

      {/* A thin stream of oil pours down into the drop (falling: gravity, so it accelerates) */}
      {!reduce && (
        <div aria-hidden="true" className="absolute top-0 left-1/2 h-[calc(50%-9.75rem)] w-[3px] -translate-x-1/2 overflow-hidden sm:h-[calc(50%-10.9rem)]">
          <motion.div
            className="h-full w-full rounded-full bg-gold-500"
            initial={{ y: "-100%" }}
            animate={{ y: ["-100%", "0%", "100%"] }}
            transition={{ duration: 0.75, times: [0, 0.55, 1], ease: [0.55, 0, 1, 0.45] }}
          />
        </div>
      )}

      <motion.div
        className="relative flex h-full flex-col items-center justify-center px-6 text-center"
        exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.25, ease: EASE_OUT }}
      >
        {/* The golden drop forms, squashes, grows its leaf */}
        <div className="relative">
          {!reduce &&
            [0, 0.15].map((d, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 block h-4 w-28 rounded-[50%] border border-gold-500"
                style={{ x: "-50%" }}
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: [0.3, 1.6], opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.0, delay: 0.62 + d, ease: EASE_OUT }}
              />
            ))}
          <motion.svg
            viewBox="8 -4 116 156"
            aria-hidden="true"
            className="relative h-28 w-auto overflow-visible sm:h-32"
            style={{ originY: 1 }}
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={reduce ? undefined : { scale: 1, opacity: 1, scaleX: [1, 1.12, 0.96, 1], scaleY: [1, 0.88, 1.05, 1] }}
            transition={{
              scale: { duration: 0.3, delay: 0.45, ease: EASE_OUT },
              opacity: { duration: 0.15, delay: 0.45 },
              scaleX: { duration: 0.5, delay: 0.62, times: [0, 0.3, 0.65, 1] },
              scaleY: { duration: 0.5, delay: 0.62, times: [0, 0.3, 0.65, 1] },
            }}
          >
            <defs>
              <mask id="zt-intro-leaf" maskUnits="userSpaceOnUse" x="8" y="-4" width="116" height="156">
                <rect x="8" y="-4" width="116" height="156" fill="white" />
                <motion.path
                  d={LEAF_PATH}
                  fill="black"
                  style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}
                  initial={reduce ? false : { scale: 0.4, opacity: 0, rotate: -20 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={at(0.9, 0.5)}
                />
              </mask>
            </defs>
            <path d={DROP_PATH} fill="var(--color-gold-500)" mask="url(#zt-intro-leaf)" />
            <motion.path
              d={VEIN_PATH}
              fill="none"
              stroke="var(--color-gold-500)"
              strokeWidth="3.2"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={at(1.3, 0.4)}
            />
          </motion.svg>
        </div>

        {/* The name sharpens out of a blur, letter by letter */}
        <motion.p
          dir="ltr"
          className="mt-7 flex pb-[0.08em] font-brand text-[3.75rem] leading-none font-semibold tracking-[-0.01em] text-ink sm:text-[5rem]"
          variants={letters}
          initial="hidden"
          animate="show"
          aria-hidden="true"
        >
          {"Zitouna".split("").map((ch, i) => (
            <motion.span key={i} variants={letter} className="inline-block">
              {ch}
            </motion.span>
          ))}
        </motion.p>

        <motion.p
          lang="ar"
          dir="rtl"
          aria-hidden="true"
          className="mt-3 font-arabic text-[1.75rem] leading-none text-olive-700"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={at(1.9, 0.7)}
        >
          زيتونة
        </motion.p>

        {/* Settles into place: transform, opacity and a light blur (no letter-spacing, which reflows text) */}
        <motion.p
          className="mt-6 type-eyebrow text-gold-700"
          initial={reduce ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={at(2.2, 0.9)}
        >
          {t.intro.place}
        </motion.p>

        {/* A line of oil fills while the page loads */}
        <div className="mt-10 h-0.5 w-40 overflow-hidden rounded-full bg-cream-200" aria-hidden="true">
          <motion.div
            className="h-full origin-left rounded-full bg-gold-500"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: minDuration / 1000, ease: [0.45, 0, 0.55, 1] }}
          />
        </div>
      </motion.div>

      {/* Gold edge that shows as the curtain lifts */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] bg-gold-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0 }}
        exit={reduce ? undefined : { opacity: 1 }}
        transition={{ duration: 0.15 }}
      />

      <button
        type="button"
        onClick={finish}
        // 44px tall, and clear of the home bar (and of the notch in landscape)
        className="absolute end-[max(1.5rem,env(safe-area-inset-right))] bottom-[calc(1.5rem+env(safe-area-inset-bottom))] min-h-11 rounded-full px-4 type-caption text-muted transition-colors duration-150 hover:text-ink active:text-ink rtl:end-[max(1.5rem,env(safe-area-inset-left))]"
      >
        {t.intro.skip}
      </button>
    </motion.div>
  );
}
