export type Oil = {
  id: "classic" | "organic" | "lemon";
  /** Tag, name and tasting notes live in the dictionaries (lib/i18n.ts → oils.items) */
  /** Bottle glass colour */
  glass: string;
  /** Colour of the oil that rises inside the bottle on hover */
  oil: string;
};

export const OILS: Oil[] = [
  { id: "classic", glass: "var(--color-olive-700)", oil: "var(--color-gold-500)" },
  { id: "organic", glass: "var(--color-ink)", oil: "var(--color-gold-500)" },
  { id: "lemon", glass: "var(--color-gold-500)", oil: "var(--color-cream-50)" },
];

/** Size labels are the same in all three languages */
export const SIZES = ["250 ml", "500 ml", "1 L"] as const;
export type Size = (typeof SIZES)[number];
export const DEFAULT_SIZE: Size = "500 ml";

/**
 * Prices in Tunisian dinars (TND), set Nov 30, 2026 against the Tunisian market:
 * supermarket extra virgin ≈ 9 TND / 500 ml, craft brands 25–30, premium 40–49, gift boxes 60–75.
 * Zitouna sits in the premium band. Change them here only: the server recomputes every order from this table.
 */
export const PRICES: Record<Oil["id"], Record<Size, number>> = {
  classic: { "250 ml": 18, "500 ml": 32, "1 L": 58 },
  organic: { "250 ml": 24, "500 ml": 42, "1 L": 76 },
  lemon: { "250 ml": 21, "500 ml": 36, "1 L": 65 },
};

/** Delivery across Tunisia: flat fee, free from a minimum order */
export const DELIVERY_FEE = 8;
export const FREE_DELIVERY_FROM = 120;
export const MAX_QTY = 12;

export function priceOf(oilId: Oil["id"], size: Size) {
  return PRICES[oilId][size];
}

export type BasketItem = { oilId: Oil["id"]; size: Size; qty: number };

export function totalsOf(items: BasketItem[]) {
  const subtotal = items.reduce((sum, i) => sum + priceOf(i.oilId, i.size) * i.qty, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}

export function isOilId(v: unknown): v is Oil["id"] {
  return v === "classic" || v === "organic" || v === "lemon";
}
export function isSize(v: unknown): v is Size {
  return typeof v === "string" && (SIZES as readonly string[]).includes(v);
}

/** The 24 governorates of Tunisia (delivery area) */
export const GOVERNORATES = [
  { id: "ariana", latin: "Ariana", ar: "أريانة" },
  { id: "beja", latin: "Béja", ar: "باجة" },
  { id: "ben-arous", latin: "Ben Arous", ar: "بن عروس" },
  { id: "bizerte", latin: "Bizerte", ar: "بنزرت" },
  { id: "gabes", latin: "Gabès", ar: "قابس" },
  { id: "gafsa", latin: "Gafsa", ar: "قفصة" },
  { id: "jendouba", latin: "Jendouba", ar: "جندوبة" },
  { id: "kairouan", latin: "Kairouan", ar: "القيروان" },
  { id: "kasserine", latin: "Kasserine", ar: "القصرين" },
  { id: "kebili", latin: "Kébili", ar: "قبلي" },
  { id: "kef", latin: "Le Kef", ar: "الكاف" },
  { id: "mahdia", latin: "Mahdia", ar: "المهدية" },
  { id: "manouba", latin: "La Manouba", ar: "منوبة" },
  { id: "medenine", latin: "Médenine", ar: "مدنين" },
  { id: "monastir", latin: "Monastir", ar: "المنستير" },
  { id: "nabeul", latin: "Nabeul", ar: "نابل" },
  { id: "sfax", latin: "Sfax", ar: "صفاقس" },
  { id: "sidi-bouzid", latin: "Sidi Bouzid", ar: "سيدي بوزيد" },
  { id: "siliana", latin: "Siliana", ar: "سليانة" },
  { id: "sousse", latin: "Sousse", ar: "سوسة" },
  { id: "tataouine", latin: "Tataouine", ar: "تطاوين" },
  { id: "tozeur", latin: "Tozeur", ar: "توزر" },
  { id: "tunis", latin: "Tunis", ar: "تونس" },
  { id: "zaghouan", latin: "Zaghouan", ar: "زغوان" },
] as const;
export type GovernorateId = (typeof GOVERNORATES)[number]["id"];
