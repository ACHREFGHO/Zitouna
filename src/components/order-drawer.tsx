"use client";

import { useEffect, useState } from "react";
import { Drawer } from "vaul";
import { Minus, Plus } from "lucide-react";
import { useBasket } from "@/components/basket-provider";
import { Bottle } from "@/components/bottle";
import { Button } from "@/components/button";
import { useLanguage } from "@/components/language-provider";
import { formatPrice } from "@/lib/format";
import { MAX_QTY, OILS, SIZES, priceOf, type Size } from "@/lib/oils";
import { cn } from "@/lib/utils";

/** Order drawer (Vaul): slides up from the bottom, follows the finger, closes on swipe down. */
export function OrderDrawer() {
  const { drawerOpen, setDrawerOpen, drawerOilId, add } = useBasket();
  const { t, dir, locale } = useLanguage();
  const [oilId, setOilId] = useState(drawerOilId);
  const [size, setSize] = useState<Size>("500 ml");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (drawerOpen) {
      setOilId(drawerOilId);
      setQty(1);
    }
  }, [drawerOpen, drawerOilId]);

  const oil = OILS.find((o) => o.id === oilId) ?? OILS[0];
  const copy = t.oils.items[oil.id];

  return (
    <Drawer.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-ink/45" />
        <Drawer.Content dir={dir} className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] max-w-xl flex-col rounded-t-md bg-cream-50 pb-[env(safe-area-inset-bottom)] shadow-soft outline-none">
          {/* Vaul's handle: a 44px hit area around the visible bar (styled in globals.css) */}
          <Drawer.Handle className="shrink-0" />
          {/* Scrolls on short phones; Vaul only drags the sheet once this is scrolled back to the top */}
          <div className="flex flex-col gap-6 overflow-y-auto overscroll-contain px-6 pt-5 pb-8">
            <div className="flex items-center gap-4">
              <div className="grid h-24 w-20 shrink-0 place-items-center rounded-md bg-cream-200">
                <div className="w-8">
                  <Bottle glass={oil.glass} />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <p className="type-eyebrow text-gold-700">{copy.tag}</p>
                <Drawer.Title className="type-heading">{copy.name}</Drawer.Title>
                <Drawer.Description className="type-caption text-muted">{copy.notes}</Drawer.Description>
              </div>
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 type-label">{t.drawer.oil}</legend>
              <div className="grid grid-cols-3 gap-2">
                {OILS.map((o) => (
                  <Chip key={o.id} selected={o.id === oilId} onClick={() => setOilId(o.id)}>
                    {t.oils.items[o.id].name}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 type-label">{t.drawer.size}</legend>
              <div className="grid grid-cols-3 gap-2">
                {SIZES.map((s) => (
                  <Chip key={s} selected={s === size} onClick={() => setSize(s)}>
                    <span className="flex flex-col items-center leading-tight">
                      <span>{s}</span>
                      <span className="type-caption font-normal text-muted">{formatPrice(priceOf(oil.id, s), locale)}</span>
                    </span>
                  </Chip>
                ))}
              </div>
            </fieldset>

            <div className="flex items-center justify-between">
              <p className="type-label" id="qty-label">
                {t.drawer.quantity}
              </p>
              <div className="flex items-center gap-2" role="group" aria-labelledby="qty-label">
                <StepButton label={t.drawer.fewer} onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>
                  <Minus className="size-4" strokeWidth={1.75} />
                </StepButton>
                <span className="w-8 text-center type-label tabular-nums" aria-live="polite">
                  {qty}
                </span>
                <StepButton label={t.drawer.more} onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}>
                  <Plus className="size-4" strokeWidth={1.75} />
                </StepButton>
              </div>
            </div>

            <Button
              className="min-h-13 w-full"
              onClick={() => {
                // Feedback (drop into the basket, toast) waits until the sheet has mostly gone
                add(oil, qty, size, { afterDrawerClose: true });
                setDrawerOpen(false);
              }}
            >
              {t.drawer.add} · {formatPrice(priceOf(oil.id, size) * qty, locale)}
            </Button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        // Responds the instant the finger lands (the tap highlight is off site-wide)
        "min-h-11 rounded-sm border-[1.5px] px-2 py-1.5 type-label transition-[scale,background-color,border-color] duration-150 ease-oil active:scale-[0.97] motion-reduce:active:scale-100",
        selected ? "border-olive-700 bg-cream-200 text-ink" : "border-leaf-300 text-ink hover:border-olive-700",
      )}
    >
      {children}
    </button>
  );
}

function StepButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-11 place-items-center rounded-full border-[1.5px] border-muted text-ink transition-[scale,opacity] duration-150 ease-oil active:scale-[0.97] disabled:opacity-40 motion-reduce:active:scale-100"
    >
      {children}
    </button>
  );
}
