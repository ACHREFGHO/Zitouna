import type { Locale } from "@/lib/i18n";

const LOCALE_TAGS: Record<Locale, string> = {
  en: "en-TN",
  fr: "fr-TN",
  // Tunisian labels and prices use Western digits
  ar: "ar-TN-u-nu-latn",
};

/** Dinars are shown without millimes: "32 TND", "32 DT", "32 د.ت." */
export function formatPrice(amount: number, locale: Locale) {
  return new Intl.NumberFormat(LOCALE_TAGS[locale], {
    style: "currency",
    currency: "TND",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
