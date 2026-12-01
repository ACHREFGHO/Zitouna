"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast, Toaster } from "sonner";
import { BasketDrawer } from "@/components/basket-drawer";
import { useLanguage } from "@/components/language-provider";
import { OrderDrawer } from "@/components/order-drawer";
import { formatPrice } from "@/lib/format";
import {
  DEFAULT_SIZE,
  MAX_QTY,
  OILS,
  isOilId,
  isSize,
  priceOf,
  totalsOf,
  type BasketItem,
  type Oil,
  type Size,
} from "@/lib/oils";

const STORAGE_KEY = "zitouna-basket";
/** Vaul closes in 500ms on a strong ease-out; by 350ms the sheet is almost gone. */
const DRAWER_SETTLE_MS = 350;

type AddOptions = { afterDrawerClose?: boolean };

type BasketContextValue = {
  items: BasketItem[];
  count: number;
  subtotal: number;
  delivery: number;
  total: number;
  /** Increases every time something is added, so the header can replay its drop animation */
  pulse: number;
  add: (oil: Oil, quantity?: number, size?: Size, options?: AddOptions) => void;
  setQty: (oilId: Oil["id"], size: Size, qty: number) => void;
  remove: (oilId: Oil["id"], size: Size) => void;
  restore: (item: BasketItem, index: number) => void;
  clear: () => void;
  /** Product drawer: choose oil, size and quantity */
  drawerOpen: boolean;
  drawerOilId: Oil["id"];
  openDrawer: (oilId?: Oil["id"]) => void;
  setDrawerOpen: (open: boolean) => void;
  /** Basket drawer: review, checkout, confirmation */
  basketOpen: boolean;
  setBasketOpen: (open: boolean) => void;
};

const BasketContext = createContext<BasketContextValue | null>(null);

function readSaved(): BasketItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (i) => isOilId(i?.oilId) && isSize(i?.size) && Number.isInteger(i?.qty) && i.qty >= 1 && i.qty <= MAX_QTY,
    );
  } catch {
    return [];
  }
}

export function BasketProvider({ children }: { children: React.ReactNode }) {
  const { t, dir, locale } = useLanguage();
  const [items, setItems] = useState<BasketItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerOilId, setDrawerOilId] = useState<Oil["id"]>(OILS[0].id);
  const [basketOpen, setBasketOpen] = useState(false);

  // The basket survives a page reload
  useEffect(() => {
    setItems(readSaved());
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, loaded]);

  const add = useCallback(
    (oil: Oil, quantity = 1, size: Size = DEFAULT_SIZE, options?: AddOptions) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.oilId === oil.id && i.size === size);
        if (existing) {
          return prev.map((i) => (i === existing ? { ...i, qty: Math.min(MAX_QTY, i.qty + quantity) } : i));
        }
        return [...prev, { oilId: oil.id, size, qty: Math.min(MAX_QTY, quantity) }];
      });
      const line = `${quantity} × ${size} · ${formatPrice(priceOf(oil.id, size) * quantity, locale)}`;
      const feedback = () => {
        setPulse((p) => p + 1);
        toast(t.basket.added(t.oils.items[oil.id].name), {
          description: line,
          action: { label: t.basket.view, onClick: () => setBasketOpen(true) },
        });
      };
      // From the order drawer: wait until the sheet has mostly slid away, so the drop into the
      // basket isn't hidden behind the overlay and the toast doesn't cross the sheet going down.
      if (options?.afterDrawerClose) setTimeout(feedback, DRAWER_SETTLE_MS);
      else feedback();
    },
    [t, locale],
  );

  const setQty = useCallback((oilId: Oil["id"], size: Size, qty: number) => {
    setItems((prev) =>
      prev.map((i) => (i.oilId === oilId && i.size === size ? { ...i, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : i)),
    );
  }, []);

  const remove = useCallback((oilId: Oil["id"], size: Size) => {
    setItems((prev) => prev.filter((i) => !(i.oilId === oilId && i.size === size)));
  }, []);

  /** Undo a removal: put the line back where it was (merging if the same oil and size was added since). */
  const restore = useCallback((item: BasketItem, index: number) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.oilId === item.oilId && i.size === item.size);
      if (existing) {
        return prev.map((i) => (i === existing ? { ...i, qty: Math.min(MAX_QTY, i.qty + item.qty) } : i));
      }
      const next = [...prev];
      next.splice(Math.min(index, next.length), 0, item);
      return next;
    });
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const openDrawer = useCallback((oilId?: Oil["id"]) => {
    if (oilId) setDrawerOilId(oilId);
    setDrawerOpen(true);
  }, []);

  const value = useMemo(() => {
    const { subtotal, delivery, total } = totalsOf(items);
    const count = items.reduce((n, i) => n + i.qty, 0);
    return {
      items,
      count,
      subtotal,
      delivery,
      total,
      pulse,
      add,
      setQty,
      remove,
      restore,
      clear,
      drawerOpen,
      drawerOilId,
      openDrawer,
      setDrawerOpen,
      basketOpen,
      setBasketOpen,
    };
  }, [items, pulse, add, setQty, remove, restore, clear, drawerOpen, drawerOilId, openDrawer, basketOpen]);

  return (
    <BasketContext.Provider value={value}>
      {children}
      <OrderDrawer />
      <BasketDrawer />
      <Toaster
        dir={dir}
        position="bottom-center"
        offset={24}
        toastOptions={{
          classNames: {
            description: "!text-cream-200",
            actionButton: "!bg-gold-500 !text-ink !font-semibold !rounded-full !px-3",
          },
          style: {
            background: "var(--color-ink)",
            color: "var(--color-cream-50)",
            border: "none",
            borderRadius: "var(--radius-md)",
            fontFamily: "var(--zt-sans)",
          },
        }}
      />
    </BasketContext.Provider>
  );
}

export function useBasket() {
  const ctx = useContext(BasketContext);
  if (!ctx) throw new Error("useBasket must be used inside <BasketProvider>");
  return ctx;
}
