"use client";

import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="bg-ink text-cream-200">
      <div className="shell flex flex-col gap-8 py-16 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-4">
          <span dir="ltr" className="self-start">
            <Logo tone="dark" />
          </span>
          <p className="type-caption">{t.footer.tagline}</p>
        </div>
        <ul className="flex flex-wrap gap-6 type-caption">
          <li>
            <a href="#" className="underline-offset-4 hover:text-cream-50 hover:underline">
              {t.footer.instagram}
            </a>
          </li>
          <li>
            <a href="#" className="underline-offset-4 hover:text-cream-50 hover:underline">
              {t.footer.contact}
            </a>
          </li>
          <li dir="ltr">[EMAIL]</li>
        </ul>
      </div>
    </footer>
  );
}
