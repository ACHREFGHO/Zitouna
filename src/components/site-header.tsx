"use client";

import { Fragment, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useBasket } from "@/components/basket-provider";
import { Button } from "@/components/button";
import { useLanguage } from "@/components/language-provider";
import { DROP_PATH, Logo } from "@/components/logo";
import { LOCALES, LOCALE_META } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SECTIONS = ["story", "oils", "newsletter"] as const;

/** Highlights the link of the section currently in view. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const sections = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

function useLinks() {
  const { t } = useLanguage();
  return [
    { id: "story", label: t.nav.story },
    { id: "oils", label: t.nav.oils },
    { id: "newsletter", label: t.nav.newsletter },
  ];
}

/** EN · FR · ع — each one is a real button; the current language is marked as pressed. */
function LanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();
  return (
    <div role="group" aria-label={t.language} className={cn("items-center gap-1", className)}>
      {LOCALES.map((l, i) => (
        <Fragment key={l}>
          {i > 0 && (
            <span aria-hidden="true" className="type-caption text-leaf-300">
              ·
            </span>
          )}
          <button
            type="button"
            lang={l}
            aria-pressed={locale === l}
            aria-label={LOCALE_META[l].name}
            onClick={() => setLocale(l)}
            className={cn(
              // 32px wide to the eye, 44px to the finger: the hit area reaches into the gaps beside the dots
              "relative grid min-h-11 min-w-8 cursor-pointer place-items-center rounded-sm px-1 transition-colors duration-150 before:absolute before:inset-y-0 before:-inset-x-1.5 active:text-ink",
              l === "ar" && "font-arabic text-[1.0625rem]",
              locale === l ? "type-label text-ink" : "type-caption text-muted hover:text-ink",
            )}
          >
            {LOCALE_META[l].label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}

function BasketButton() {
  const { count, pulse, setBasketOpen } = useBasket();
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      onClick={() => setBasketOpen(true)}
      aria-label={count > 0 ? t.basket.items(count) : t.basket.empty}
      aria-haspopup="dialog"
      className="relative grid size-11 cursor-pointer shrink-0 place-items-center rounded-full border-[1.5px] border-cream-200 text-ink transition-colors duration-150 hover:border-leaf-300 active:bg-cream-200"
    >
      <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" aria-hidden="true">
        <path d="M4 10h16l-1.6 9.2a2 2 0 0 1-2 1.8H7.6a2 2 0 0 1-2-1.8L4 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M8.5 10 12 4l3.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* Motion touch 7: a drop falls into the basket */}
      <AnimatePresence>
        {pulse > 0 && !reduce && (
          <motion.svg
            key={pulse}
            viewBox="8 -4 116 156"
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1/2 h-3.5 w-auto -translate-x-1/2"
            initial={{ y: -36, opacity: 0 }}
            animate={{ y: 6, opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.6, ease: [0.5, 0, 0.75, 0], times: [0, 0.2, 0.85, 1] }}
          >
            <path d={DROP_PATH} fill="var(--color-gold-500)" />
          </motion.svg>
        )}
      </AnimatePresence>

      {/* Pops only when something was added (pulse), as the drop lands; not on load or removal */}
      {count > 0 && (
        <motion.span
          key={pulse}
          className="absolute -top-1 -end-1 grid min-w-[18px] place-items-center rounded-full bg-gold-500 px-1 text-[11px] leading-[18px] font-semibold text-ink"
          initial={false}
          animate={reduce || pulse === 0 ? undefined : { scale: [1, 1.15, 1] }}
          transition={{ duration: 0.25, delay: 0.45, ease: [0.23, 1, 0.32, 1] }}
        >
          {count}
        </motion.span>
      )}
    </button>
  );
}

export function SiteHeader() {
  const active = useActiveSection();
  const links = useLinks();
  const { t } = useLanguage();
  const { openDrawer } = useBasket();
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200 bg-cream-50/90 backdrop-blur-md">
      <div className="shell grid h-[76px] grid-cols-[1fr_auto_1fr] items-center gap-4 lg:h-[92px]">
        {/* Start: links (desktop) or menu button (mobile) */}
        <nav aria-label={t.nav.main} className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="group relative type-body text-ink">
              {l.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -bottom-2 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-gold-500 transition-[opacity,scale] duration-200",
                  active === l.id ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-60",
                )}
              />
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="-ms-2.5 grid size-11 place-items-center rounded-full transition-colors duration-150 active:bg-cream-200 lg:hidden"
          aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>

        {/* Centre: logo (always the Latin wordmark, like the bottle label) */}
        <a href="#top" aria-label={t.nav.backToTop} className="justify-self-center" dir="ltr">
          <Logo className="origin-center scale-[0.82] lg:scale-100" />
        </a>

        {/* End: language, basket, order */}
        <div className="flex items-center justify-end gap-3 sm:gap-6">
          <LanguageSwitch className="hidden md:flex" />
          <BasketButton />
          <Button className="hidden sm:inline-flex" onClick={() => openDrawer()}>
            {t.orderNow}
          </Button>
        </div>
      </div>

      {/* Mobile menu: a panel laid over the page (doesn't push it down), revealed from the top edge */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label={t.nav.main}
            className="absolute inset-x-0 top-full border-y border-cream-200 bg-cream-50 lg:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          >
            <ul className="shell flex flex-col gap-1 py-4">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="block py-3 type-heading transition-colors duration-150 active:text-olive-700" onClick={() => setMenuOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="py-2 md:hidden">
                <LanguageSwitch className="flex" />
              </li>
              <li className="pt-2">
                <Button
                  className="w-full"
                  onClick={() => {
                    setMenuOpen(false);
                    openDrawer();
                  }}
                >
                  {t.orderNow}
                </Button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
