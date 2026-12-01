"use client";

import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="bg-ink text-cream-200">
      <div className="shell flex flex-col gap-8 pt-16 pb-[calc(4rem+env(safe-area-inset-bottom))] sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-4">
          <span dir="ltr" className="self-start">
            <Logo tone="dark" />
          </span>
          <p className="type-caption">{t.footer.tagline}</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-6 type-caption">
          <li>
            <a href="#" className="inline-flex min-h-11 items-center underline-offset-4 transition-colors duration-150 hover:text-cream-50 hover:underline active:text-cream-50">
              {t.footer.instagram}
            </a>
          </li>
          <li>
            <a href="#" className="inline-flex min-h-11 items-center underline-offset-4 transition-colors duration-150 hover:text-cream-50 hover:underline active:text-cream-50">
              {t.footer.contact}
            </a>
          </li>
          <li dir="ltr">[EMAIL]</li>
        </ul>
      </div>
    </footer>
  );
}
