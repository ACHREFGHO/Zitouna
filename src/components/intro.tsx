"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { useLanguage } from "@/components/language-provider";
import { DROP_PATH, LEAF_PATH } from "@/components/logo";
import { INTRO_STORAGE_KEY as STORAGE_KEY } from "@/lib/intro";

/**
 * Welcome screen, shown once per visit (sessionStorage). About 4.5s:
 * 0.0  a thin stream of oil pours from the top of the screen
 * 0.6  the golden drop forms, squashes softly, ripples spread; a warm sun glow rises behind
 * 1.1  the leaf grows, the light catches the drop; faint Tunisian stars appear
 * 1.5  "Zitouna" sharpens out of a blur, letter by letter
 * 2.3  زيتونة appears in Arabic; then "Cold-pressed in Sfax, Tunisia" settles into place
 * 4.5  the screen lifts like a curtain with a gold edge; the hero plays underneath
 * Skippable (button or Escape). Reduced motion: a still logo, then a fade.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const CURTAIN = [0.76, 0, 0.24, 1] as const;

const IntroContext = createContext<{ done: boolean }>({ done: true });

export function useIntro() {
  return useContext(IntroContext);
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) setDone(true);
    } catch {
      setDone(true);
    }
  }, []);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setDone(true);
  }, []);

  return (
    <IntroContext.Provider value={{ done }}>
      {children}
      <AnimatePresence>{!done && <Intro key="intro" onFinish={finish} />}</AnimatePresence>
    </IntroContext.Provider>
  );
}

function Intro({ onFinish }: { onFinish: () => void }) {
  const reduce = useReducedMotion();
  const { t, locale } = useLanguage();
  const finished = useRef(false);
  const minDuration = reduce ? 900 : 4500;

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    onFinish();
  }, [onFinish]);

  useEffect(() => {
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
    show: { transition: { staggerChildren: 0.08, delayChildren: reduce ? 0 : 1.5 } },
  };
  const letter: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: "0.45em", filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE } },
  };
  const at = (delay: number, duration = 0.6) => ({ duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: EASE });

  return (
    <motion.div
      data-intro-overlay=""
      role="status"
      aria-label={t.intro.welcome}
      className="fixed inset-0 z-[100] overflow-hidden bg-cream-50"
      exit={reduce ? { opacity: 0 } : { y: "-100%" }}
      transition={reduce ? { duration: 0.35 } : { duration: 0.95, ease: CURTAIN, delay: 0.25 }}
    >
      {/* Faint Tunisian eight-point stars */}
      <motion.svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        initial={reduce ? false : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={at(1.0, 2.4)}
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

      {/* Warm sun glow rising behind the drop */}
      <motion.div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[560px] rounded-full bg-gold-500 blur-3xl"
        style={{ x: "-50%", y: "-62%" }}
        initial={reduce ? { opacity: 0.12 } : { opacity: 0, scale: 0.6, top: "70%" }}
        animate={{ opacity: 0.14, scale: 1, top: "50%" }}
        transition={at(0.5, 2.6)}
      />

      {/* A thin stream of oil pours down into the drop */}
      {!reduce && (
        <div aria-hidden="true" className="absolute top-0 left-1/2 h-[calc(50%-9.75rem)] w-[3px] -translate-x-1/2 overflow-hidden sm:h-[calc(50%-10.9rem)]">
          <motion.div
            className="h-full w-full rounded-full bg-gold-500"
            initial={{ y: "-100%" }}
            animate={{ y: ["-100%", "0%", "100%"] }}
            transition={{ duration: 0.9, times: [0, 0.55, 1], ease: [0.55, 0, 1, 0.45] }}
          />
        </div>
      )}

      <motion.div
        className="relative flex h-full flex-col items-center justify-center px-6 text-center"
        exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.35, ease: "easeIn" }}
      >
        {/* The golden drop forms, squashes, grows its leaf */}
        <div className="relative">
          {!reduce &&
            [0, 0.18].map((d, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 block h-4 w-28 rounded-[50%] border border-gold-500"
                style={{ x: "-50%" }}
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: [0.3, 1.6], opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.2, delay: 0.75 + d, ease: "easeOut" }}
              />
            ))}
          <motion.svg
            viewBox="8 -4 116 156"
            aria-hidden="true"
            className="relative h-28 w-auto overflow-visible sm:h-32"
            style={{ originY: 1 }}
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={reduce ? undefined : { scale: 1, opacity: 1, scaleX: [1, 1.12, 0.96, 1], scaleY: [1, 0.88, 1.05, 1] }}
            transition={{
              scale: { duration: 0.35, delay: 0.55, ease: [0.34, 1.3, 0.64, 1] },
              opacity: { duration: 0.15, delay: 0.55 },
              scaleX: { duration: 0.55, delay: 0.75, times: [0, 0.3, 0.65, 1] },
              scaleY: { duration: 0.55, delay: 0.75, times: [0, 0.3, 0.65, 1] },
            }}
          >
            <path d={DROP_PATH} fill="var(--color-gold-500)" />
            <motion.path
              d={LEAF_PATH}
              fill="var(--color-olive-700)"
              style={{ transformBox: "fill-box", transformOrigin: "0% 50%" }}
              initial={reduce ? false : { scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={at(1.1, 0.55)}
            />
            <motion.path
              d="M34 98 C 34 82, 42 68, 50 56"
              fill="none"
              stroke="var(--color-cream-50)"
              strokeWidth="6"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.55 }}
              transition={at(1.3, 0.6)}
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
          transition={at(2.3, 0.8)}
        >
          زيتونة
        </motion.p>

        <motion.p
          className="mt-6 type-eyebrow text-gold-700"
          initial={reduce ? false : { opacity: 0, letterSpacing: locale === "ar" ? "0em" : "0.45em" }}
          animate={{ opacity: 1, letterSpacing: locale === "ar" ? "0em" : "0.16em" }}
          transition={at(2.7, 1.2)}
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
        transition={{ duration: 0.2 }}
      />

      <button
        type="button"
        onClick={finish}
        className="absolute end-6 bottom-6 rounded-full px-4 py-2 type-caption text-muted transition-colors duration-150 hover:text-ink"
      >
        {t.intro.skip}
      </button>
    </motion.div>
  );
}
