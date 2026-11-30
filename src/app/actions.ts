"use server";

import { GOVERNORATES, MAX_QTY, isOilId, isSize, totalsOf, type BasketItem } from "@/lib/oils";

/* ---------------------------------- Newsletter ---------------------------------- */

/** The visible message is chosen on the client from the dictionaries, so the action only returns a status. */
export type SubscribeState = {
  status: "idle" | "success" | "error";
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!EMAIL.test(email)) {
    return { status: "error" };
  }

  // TODO: save the address to a real list (a database, Resend, Mailchimp…).
  console.log(`[newsletter] new subscriber: ${email}`);

  return { status: "success" };
}

/* ------------------------------------ Orders ------------------------------------ */

export type OrderInput = {
  items: BasketItem[];
  name: string;
  phone: string;
  governorate: string;
  address: string;
  notes?: string;
  gift?: boolean;
  giftMessage?: string;
};

export type OrderField = "name" | "phone" | "governorate" | "address" | "items";

export type OrderResult =
  | { ok: true; orderId: string; subtotal: number; delivery: number; total: number }
  | { ok: false; fields: OrderField[] };

/** Tunisian mobile/landline (8 digits, optional +216) or an international number for buyers abroad. */
const PHONE = /^\+?[0-9][0-9\s-]{6,17}[0-9]$/;

export async function placeOrder(input: OrderInput): Promise<OrderResult> {
  const fields: OrderField[] = [];

  const items = Array.isArray(input.items)
    ? input.items.filter(
        (i) => isOilId(i?.oilId) && isSize(i?.size) && Number.isInteger(i?.qty) && i.qty >= 1 && i.qty <= MAX_QTY,
      )
    : [];
  if (items.length === 0) fields.push("items");

  const name = String(input.name ?? "").trim();
  const phone = String(input.phone ?? "").trim();
  const address = String(input.address ?? "").trim();
  if (name.length < 2 || name.length > 80) fields.push("name");
  if (!PHONE.test(phone) || phone.replace(/\D/g, "").length < 8) fields.push("phone");
  if (!GOVERNORATES.some((g) => g.id === input.governorate)) fields.push("governorate");
  if (address.length < 5 || address.length > 300) fields.push("address");

  if (fields.length > 0) return { ok: false, fields };

  // Totals are always recomputed here from the price table, never trusted from the browser.
  const { subtotal, delivery, total } = totalsOf(items);
  const orderId = `ZT-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;

  // TODO: save the order (database, Google Sheet, email to the shop…). For now it is only logged on the server.
  console.log("[order]", {
    orderId,
    items,
    total,
    customer: { name, phone, governorate: input.governorate, address },
    notes: input.notes?.slice(0, 500),
    gift: Boolean(input.gift),
    giftMessage: input.giftMessage?.slice(0, 300),
  });

  return { ok: true, orderId, subtotal, delivery, total };
}
