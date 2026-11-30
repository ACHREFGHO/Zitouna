"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { toast, Toaster } from "sonner";
import { OILS, type Oil, type Size } from "@/lib/oils";
import { useLanguage } from "@/components/language-provider";
import { OrderDrawer } from "@/components/order-drawer";

type BasketContextValue = {
  count: number;
  /** Increases every time something is added, so the header can replay its drop animation */
  pulse: number;
  add: (oil: Oil, quantity?: number, size?: Size) => void;
  drawerOpen: boolean;
  drawerOilId: Oil["id"];
  openDrawer: (oilId?: Oil["id"]) => void;
  setDrawerOpen: (open: boolean) => void;
};

const BasketContext = createContext<BasketContextValue | null>(null);

export function BasketProvider({ children }: { children: React.ReactNode }) {
  const { t, dir } = useLanguage();
  const [count, setCount] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerOilId, setDrawerOilId] = useState<Oil["id"]>(OILS[0].id);

  const add = useCallback(
    (oil: Oil, quantity = 1, size: Size = "500 ml") => {
      setCount((c) => c + quantity);
      setPulse((p) => p + 1);
      toast(t.basket.added(t.oils.items[oil.id].name), {
        description: quantity > 1 ? `${quantity} × ${size}` : size,
      });
    },
    [t],
  );

  const openDrawer = useCallback((oilId?: Oil["id"]) => {
    if (oilId) setDrawerOilId(oilId);
    setDrawerOpen(true);
  }, []);

  const value = useMemo(
    () => ({ count, pulse, add, drawerOpen, drawerOilId, openDrawer, setDrawerOpen }),
    [count, pulse, add, drawerOpen, drawerOilId, openDrawer],
  );

  return (
    <BasketContext.Provider value={value}>
      {children}
      <OrderDrawer />
      <Toaster
        dir={dir}
        position="bottom-center"
        offset={24}
        toastOptions={{
          classNames: { description: "!text-cream-200" },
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
