export type Oil = {
  id: "classic" | "organic" | "lemon";
  /** Tag, name and tasting notes live in the dictionaries (lib/i18n.ts → oils.items) */
  /** Bottle glass colour */
  glass: string;
  /** Colour of the oil that rises inside the bottle on hover */
  oil: string;
  /** Placeholder until real prices are decided (see PRODUCT.md) */
  price: string;
};

export const OILS: Oil[] = [
  {
    id: "classic",
    glass: "var(--color-olive-700)",
    oil: "var(--color-gold-500)",
    price: "[PRICE] TND",
  },
  {
    id: "organic",
    glass: "var(--color-ink)",
    oil: "var(--color-gold-500)",
    price: "[PRICE] TND",
  },
  {
    id: "lemon",
    glass: "var(--color-gold-500)",
    oil: "var(--color-cream-50)",
    price: "[PRICE] TND",
  },
];

/** Size labels are the same in all three languages (Arabic uses Western digits on Tunisian labels too) */
export const SIZES = ["250 ml", "500 ml", "1 L"] as const;
export type Size = (typeof SIZES)[number];
