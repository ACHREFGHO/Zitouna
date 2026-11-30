"use client";

import { useLanguage } from "@/components/language-provider";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { OILS } from "@/lib/oils";

export function Oils() {
  const { t } = useLanguage();
  return (
    <section id="oils" className="shell flex flex-col gap-12 py-16 lg:gap-16 lg:py-32">
      <Reveal className="flex max-w-[560px] flex-col gap-4">
        <p className="type-eyebrow text-gold-700">{t.oils.eyebrow}</p>
        <h2 className="type-display-lg">{t.oils.title}</h2>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {OILS.map((oil, i) => (
          <ProductCard key={oil.id} oil={oil} index={i} />
        ))}
      </div>
    </section>
  );
}
