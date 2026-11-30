"use client";

import { useLanguage } from "@/components/language-provider";

export function AnnouncementBar() {
  const { t } = useLanguage();
  return (
    <div className="bg-olive-700 text-cream-50">
      <p className="shell flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-2.5 text-center">
        <span className="type-eyebrow">{t.announcement.lead}</span>
        <span aria-hidden="true" className="size-1.5 rounded-full bg-gold-500" />
        <a
          href="#oils"
          className="type-caption text-cream-200 underline decoration-cream-200/50 underline-offset-4 transition-colors duration-150 hover:text-cream-50 hover:decoration-cream-50"
        >
          {t.announcement.link} <span aria-hidden="true">{t.announcement.arrow}</span>
        </a>
      </p>
    </div>
  );
}
