"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useBasket } from "@/components/basket-provider";
import { Bottle } from "@/components/bottle";
import { Button } from "@/components/button";
import { useLanguage } from "@/components/language-provider";
import { formatPrice } from "@/lib/format";
import { DEFAULT_SIZE, priceOf, type Oil } from "@/lib/oils";

/** Hover: the card rises 4px with shadow-soft and oil rises inside the bottle (motion touch 8).
 *  On touch screens, the bottle fills once when the card scrolls into view. */
export function ProductCard({ oil, index }: { oil: Oil; index: number }) {
  const { add } = useBasket();
  const { t, locale } = useLanguage();
  const copy = t.oils.items[oil.id];
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [hovered, setHovered] = useState(false);
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    setTouch(window.matchMedia("(hover: none)").matches);
  }, []);

  const filled = hovered || (touch && inView);

  return (
    <motion.article
      ref={ref}
      // Entrance (rise + fade, staggered together) is Motion's transform; the hover lift is the CSS
      // `translate` property, so the stagger delay never slows the hover and Tailwind gates it to real pointers.
      className="flex flex-col gap-4 rounded-md bg-cream-200 p-6 transition-[translate,box-shadow] duration-300 ease-oil hover:-translate-y-1 hover:shadow-soft motion-reduce:hover:translate-y-0"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div className="grid h-60 place-items-center rounded-md bg-cream-50">
        <div className="w-[76px]">
          <Bottle glass={oil.glass} oil={oil.oil} filled={filled} />
        </div>
      </div>
      <p className="type-eyebrow text-gold-700">{copy.tag}</p>
      <h3 className="type-heading">{copy.name}</h3>
      <p className="type-body text-muted">{copy.notes}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
        <p className="type-label">
          {formatPrice(priceOf(oil.id, DEFAULT_SIZE), locale)} <span className="type-caption font-normal text-muted">· {t.oils.size}</span>
        </p>
        <Button onClick={() => add(oil)} aria-label={t.basket.addOil(copy.name)}>
          {t.oils.add}
        </Button>
      </div>
    </motion.article>
  );
}
