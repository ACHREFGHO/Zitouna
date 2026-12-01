import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, IBM_Plex_Sans_Arabic, Instrument_Sans } from "next/font/google";
import { BasketProvider } from "@/components/basket-provider";
import { IntroProvider } from "@/components/intro";
import { LanguageProvider } from "@/components/language-provider";
import { localeBootScript } from "@/lib/i18n";
import { introBootScript } from "@/lib/intro";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "600"],
});

/** Arabic display face (headlines) */
const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

/** Arabic text face (body, labels, buttons) */
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Zitouna · Cold-pressed olive oil from Tunisia",
  description:
    "Three olive oils from one family grove near Sfax. Picked by hand in November, pressed within six hours.",
};

export const viewport: Viewport = {
  // The browser bar takes the colour of the sticky header (cream-50), the part of the page that stays on top.
  // The site has one (light) theme, so one value; colorScheme keeps native controls light in OS dark mode.
  themeColor: "#f7f2e7",
  colorScheme: "light",
  // Paint edge to edge (under the notch in landscape); content is padded back with env(safe-area-inset-*).
  viewportFit: "cover",
  // Android Chrome: the keyboard shrinks the layout, so dvh-sized drawers stay above it.
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [cormorant, instrument, amiri, plexArabic].map((f) => f.variable).join(" ");
  return (
    <html lang="en" dir="ltr" className={`${fonts} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeBootScript + introBootScript }} />
      </head>
      <body className="min-h-dvh bg-cream-50 text-ink">
        <LanguageProvider>
          <IntroProvider>
            <BasketProvider>{children}</BasketProvider>
          </IntroProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
