"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, useTransition } from "react";
import { Drawer } from "vaul";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
  type Variants,
} from "motion/react";
import { ArrowLeft, Minus, Plus, Trash2, X } from "lucide-react";
import { placeOrder, type OrderField } from "@/app/actions";
import { useBasket } from "@/components/basket-provider";
import { Bottle } from "@/components/bottle";
import { Button } from "@/components/button";
import { useLanguage } from "@/components/language-provider";
import { DROP_PATH, LEAF_PATH } from "@/components/logo";
import { formatPrice } from "@/lib/format";
import { FREE_DELIVERY_FROM, GOVERNORATES, MAX_QTY, OILS, priceOf, type BasketItem } from "@/lib/oils";
import { cn } from "@/lib/utils";

type Step = "basket" | "details" | "review" | "done";
type Details = {
  name: string;
  phone: string;
  governorate: string;
  address: string;
  notes: string;
  gift: boolean;
  giftMessage: string;
};
const EMPTY_DETAILS: Details = { name: "", phone: "", governorate: "", address: "", notes: "", gift: false, giftMessage: "" };

/** Same rules as the server (app/actions.ts), so mistakes show before the review step. */
function validate(d: Details): OrderField[] {
  const f: OrderField[] = [];
  if (d.name.trim().length < 2) f.push("name");
  if (!/^\+?[0-9][0-9\s-]{6,17}[0-9]$/.test(d.phone.trim()) || d.phone.replace(/\D/g, "").length < 8) f.push("phone");
  if (!GOVERNORATES.some((g) => g.id === d.governorate)) f.push("governorate");
  if (d.address.trim().length < 5) f.push("address");
  return f;
}

const STEP_ORDER: Step[] = ["basket", "details", "review", "done"];
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Step change: the old step leaves fast (120ms), the new one settles (200ms).
 * Forward slides toward the reading direction's start, Back the other way; mirrored in Arabic.
 * Reduced motion: a quick crossfade only.
 */
function stepVariants(rtl: boolean, reduce: boolean): Variants {
  const offset = (forward: boolean) => (rtl ? -1 : 1) * (forward ? 16 : -16);
  return {
    enter: (forward: boolean) => (reduce ? { opacity: 0 } : { opacity: 0, x: offset(forward) }),
    center: { opacity: 1, x: 0, transition: { duration: 0.2, ease: EASE_OUT } },
    exit: (forward: boolean) => ({
      opacity: 0,
      ...(reduce ? {} : { x: -offset(forward) }),
      transition: { duration: 0.12, ease: EASE_OUT },
    }),
  };
}

/** Vaul's own sheet timing (500ms, iOS curve), so a height change feels like the same object moving. */
const SHEET = { duration: 0.5, ease: [0.32, 0.72, 0, 1] as const };

/**
 * Bottom sheet only: the scroll body's height follows its content, as a MotionValue (no re-render).
 * When the step changes, the new height is animated with the sheet's own curve. Changes inside a step
 * (a line removed, the gift field opening) already animate themselves, so the body follows them 1:1.
 * Reduced motion: the height simply jumps, no movement.
 */
function useSheetHeight(step: Step, enabled: boolean, reduce: boolean) {
  const height = useMotionValue(0);
  const stepRef = useRef(step);
  useLayoutEffect(() => {
    stepRef.current = step;
  }, [step]);

  // A callback ref, not an effect: the drawer's portal renders its content a moment after it opens,
  // so the observer attaches whenever the element actually appears (React 19 runs the returned cleanup).
  const measure = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el || !enabled) return;
      let measuredStep: Step | null = null;
      // ResizeObserver reports before the first paint, so the sheet never shows at height 0
      const observer = new ResizeObserver(() => {
        const next = el.offsetHeight;
        if (measuredStep !== null && measuredStep !== stepRef.current && !reduce) {
          animate(height, next, SHEET);
        } else {
          height.jump(next);
        }
        measuredStep = stepRef.current;
      });
      observer.observe(el);
      return () => observer.disconnect();
    },
    [enabled, reduce, height],
  );

  return [measure, height] as const;
}

/** Phones and tablets: swipe gestures on basket lines. Mouse and trackpad keep the visible buttons only. */
function useCoarsePointer() {
  const [coarse, setCoarse] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setCoarse(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return coarse;
}

function useWideScreen() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return wide;
}

/**
 * Basket → delivery details → review → confirmation, in one drawer.
 * Phones: a bottom sheet. Wider screens: a side panel (from the right, or the left in Arabic).
 */
export function BasketDrawer() {
  const basket = useBasket();
  const { t, dir, locale } = useLanguage();
  const wide = useWideScreen();
  const coarse = useCoarsePointer();
  const reduce = useReducedMotion();
  // Remember which way the flow moved, so Back slides the other way (spatial consistency)
  const [{ step, forward }, setFlow] = useState<{ step: Step; forward: boolean }>({ step: "basket", forward: true });
  const setStep = (next: Step) =>
    setFlow((f) => ({ step: next, forward: STEP_ORDER.indexOf(next) >= STEP_ORDER.indexOf(f.step) }));
  const [measureSheet, sheetHeight] = useSheetHeight(step, basket.basketOpen && !wide, !!reduce);
  const [details, setDetails] = useState<Details>(EMPTY_DETAILS);
  const [errors, setErrors] = useState<OrderField[]>([]);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();
  const [confirmation, setConfirmation] = useState<{ orderId: string; total: number; name: string } | null>(null);

  const price = (n: number) => formatPrice(n, locale);
  const governorateName = (id: string) => {
    const g = GOVERNORATES.find((x) => x.id === id);
    return g ? (locale === "ar" ? g.ar : g.latin) : "";
  };

  const onOpenChange = (open: boolean) => {
    basket.setBasketOpen(open);
    if (!open && step === "done") {
      setStep("basket");
      setConfirmation(null);
    }
  };

  const goToReview = () => {
    const f = validate(details);
    setErrors(f);
    if (f.length === 0) setStep("review");
  };

  const confirm = () => {
    setFailed(false);
    startTransition(async () => {
      try {
        const result = await placeOrder({ items: basket.items, ...details });
        if (result.ok) {
          setConfirmation({ orderId: result.orderId, total: result.total, name: details.name.trim().split(" ")[0] });
          basket.clear();
          setDetails(EMPTY_DETAILS);
          setStep("done");
        } else {
          setErrors(result.fields);
          setStep(result.fields.includes("items") ? "basket" : "details");
        }
      } catch {
        setFailed(true);
      }
    });
  };

  const titles: Record<Step, string> = {
    basket: t.checkout.basketTitle,
    details: t.checkout.detailsTitle,
    review: t.checkout.reviewTitle,
    done: t.checkout.doneTitle,
  };
  const stepIndex = step === "basket" ? 0 : step === "details" ? 1 : step === "review" ? 2 : 3;
  const direction = wide ? (dir === "rtl" ? "left" : "right") : "bottom";

  return (
    <Drawer.Root open={basket.basketOpen} onOpenChange={onOpenChange} direction={direction}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-ink/45" />
        <Drawer.Content
          dir={dir}
          className={cn(
            // The cream reaches the screen edge; the content stays clear of the home bar (bottom inset)
            // and, for the side panel on a phone in landscape, of the notch (left or right inset).
            "fixed z-50 flex flex-col bg-cream-50 pb-[env(safe-area-inset-bottom)] shadow-soft outline-none",
            wide
              ? "inset-y-0 w-[min(460px,100vw)] " +
                  (dir === "rtl" ? "left-0 rounded-r-md pl-[env(safe-area-inset-left)]" : "right-0 rounded-l-md pr-[env(safe-area-inset-right)]")
              : "inset-x-0 bottom-0 max-h-[94dvh] rounded-t-md",
          )}
        >
          {/* Vaul's handle: a 44px hit area around the visible bar (styled in globals.css) */}
          {!wide && <Drawer.Handle className="shrink-0" />}

          {/* Header */}
          <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4">
            <div className="flex flex-col gap-3">
              {step !== "done" && (
                <ol className="flex items-center gap-2" aria-label={t.checkout.steps.join(" → ")}>
                  {t.checkout.steps.map((label, i) => (
                    <li key={label} className="flex items-center gap-2">
                      {i > 0 && <span aria-hidden="true" className="h-px w-4 bg-leaf-300" />}
                      <span
                        aria-current={i === stepIndex ? "step" : undefined}
                        className={cn("type-caption", i === stepIndex ? "font-semibold text-ink" : i < stepIndex ? "text-olive-700" : "text-muted")}
                      >
                        {label}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
              <Drawer.Title className={cn("type-heading", step === "done" && "sr-only")}>{titles[step]}</Drawer.Title>
              <Drawer.Description className="sr-only">{t.checkout.steps.join(", ")}</Drawer.Description>
            </div>
            <Drawer.Close
              aria-label={t.checkout.close}
              className="-me-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-150 hover:bg-cream-200 active:bg-cream-200"
            >
              <X className="size-5" strokeWidth={1.5} />
            </Drawer.Close>
          </div>

          {/* Body. On phones its height follows the content, so the sheet's top edge glides
              between checkout steps instead of jumping. `overscroll-contain` keeps a scroll that
              hits the end from bouncing the page; Vaul only takes over the drag at scrollTop 0. */}
          <motion.div
            className={cn("overflow-y-auto overscroll-contain", wide ? "flex-1" : "min-h-0 shrink")}
            style={wide ? undefined : { height: sheetHeight }}
          >
            <div ref={measureSheet} className="px-6 pb-4">
              <AnimatePresence mode="wait" initial={false} custom={forward}>
                <motion.div
                  key={step}
                  custom={forward}
                  variants={stepVariants(dir === "rtl", !!reduce)}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {step === "basket" && <BasketStep errorEmpty={errors.includes("items")} swipe={!wide && coarse} />}
                  {step === "details" && <DetailsStep details={details} setDetails={setDetails} errors={errors} />}
                  {step === "review" && (
                    <ReviewStep details={details} governorate={governorateName(details.governorate)} onEdit={() => setStep("details")} />
                  )}
                  {step === "done" && confirmation && <DoneStep {...confirmation} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Footer: totals and the next action */}
          {step !== "done" && basket.items.length > 0 && (
            <div className="flex flex-col gap-4 border-t border-cream-200 px-6 pt-4 pb-6">
              <Totals />
              {failed && (
                <p role="alert" className="type-caption text-clay-600">
                  {t.checkout.errors.generic}
                </p>
              )}
              <div className="flex gap-3">
                {step !== "basket" && (
                  <Button
                    variant="secondary"
                    className="px-4"
                    onClick={() => setStep(step === "review" ? "details" : "basket")}
                    aria-label={t.checkout.back}
                  >
                    <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
                  </Button>
                )}
                {step === "basket" && (
                  <Button className="min-h-13 flex-1" onClick={() => setStep("details")}>
                    {t.checkout.checkout}
                  </Button>
                )}
                {step === "details" && (
                  <Button className="min-h-13 flex-1" onClick={goToReview}>
                    {t.checkout.continue}
                  </Button>
                )}
                {step === "review" && (
                  <Button className="min-h-13 flex-1" onClick={confirm} disabled={pending}>
                    {pending ? t.checkout.placing : t.checkout.confirm(price(basket.total))}
                  </Button>
                )}
              </div>
            </div>
          )}
          {step === "done" && (
            <div className="border-t border-cream-200 px-6 pt-4 pb-6">
              <Drawer.Close asChild>
                <Button className="min-h-13 w-full">{t.checkout.done}</Button>
              </Drawer.Close>
            </div>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

/* --------------------------------- Steps --------------------------------- */

function BasketStep({ errorEmpty, swipe }: { errorEmpty: boolean; swipe: boolean }) {
  const { items, remove, restore, setBasketOpen } = useBasket();
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  // The last line removed (by swipe or by the bin button), offered back with Undo until the step closes
  const [removed, setRemoved] = useState<{ item: BasketItem; index: number } | null>(null);

  const removeAt = (item: BasketItem, index: number) => {
    setRemoved({ item, index });
    remove(item.oilId, item.size);
  };
  const undo = () => {
    if (!removed) return;
    restore(removed.item, removed.index);
    setRemoved(null);
  };

  // A line leaves by collapsing (after a swipe it has already slid out); reduced motion: fade only
  const rowMotion = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, height: 0 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, height: "auto" },
    exit: reduce ? { opacity: 0 } : { opacity: 0, height: 0 },
    transition: { duration: 0.25, ease: EASE_OUT },
  };

  const undoRow = removed && (
    <motion.li key="undo" {...rowMotion} className="overflow-hidden">
      <div className="flex min-h-14 items-center justify-between gap-4 py-2" role="status">
        <p className="type-caption text-muted">{t.checkout.removed(t.oils.items[removed.item.oilId].name)}</p>
        <button
          type="button"
          onClick={undo}
          className="-me-2 min-h-11 cursor-pointer rounded-full px-3 type-label text-olive-700 underline underline-offset-4 transition-colors duration-150 hover:text-ink active:text-ink"
        >
          {t.checkout.undo}
        </button>
      </div>
    </motion.li>
  );

  if (items.length === 0) {
    return (
      <>
        {undoRow && <ul>{undoRow}</ul>}
        <div className="flex flex-col items-center gap-5 py-12 text-center">
          <svg viewBox="8 -4 116 156" aria-hidden="true" className="h-16 w-auto opacity-60">
            <path d={DROP_PATH} fill="var(--color-cream-200)" stroke="var(--color-leaf-300)" strokeWidth="3" />
          </svg>
          <p className={cn("type-body", errorEmpty ? "text-clay-600" : "text-muted")}>{t.checkout.empty}</p>
          <a
            href="#oils"
            onClick={() => setBasketOpen(false)}
            className="inline-flex min-h-11 items-center px-2 type-label text-olive-700 underline underline-offset-4 transition-colors duration-150 hover:text-ink active:text-ink"
          >
            {t.checkout.emptyCta}
          </a>
        </div>
      </>
    );
  }

  const rows = items.map((item, index) => (
    <motion.li key={`${item.oilId}-${item.size}`} {...rowMotion} className="overflow-hidden">
      <BasketLine item={item} swipe={swipe} onRemove={() => removeAt(item, index)} />
    </motion.li>
  ));
  // Undo sits exactly where the removed line was
  if (removed && undoRow) rows.splice(Math.min(removed.index, rows.length), 0, undoRow);

  return (
    <ul className="flex flex-col divide-y divide-cream-200">
      <AnimatePresence initial={false}>{rows}</AnimatePresence>
    </ul>
  );
}

/** Swipe past 40% of the row toward the start edge, or flick, and the line goes. */
const SWIPE_DISTANCE = 0.4;
const SWIPE_VELOCITY = 500; // px/s

/**
 * One basket line. On touch screens with the bottom sheet, it can be swiped toward the start edge
 * (left, or right in Arabic) to remove it, like iOS lists. The bin button stays: the swipe is a shortcut,
 * never the only way. Track: the row is the finger (MotionValue, no re-render). Release: a spring seeded
 * with the finger's speed. The wrong direction rubber-bands. Reduced motion: tracking stays (it is the
 * visitor's own movement); the release settles without bounce and the line fades instead of flying out.
 */
function BasketLine({ item, swipe, onRemove }: { item: BasketItem; swipe: boolean; onRemove: () => void }) {
  const { setQty } = useBasket();
  const { t, dir, locale } = useLanguage();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const toStart = dir === "rtl" ? 1 : -1; // sign of x when moving toward the start edge
  // The "remove" hint behind the row is linked to the drag itself, so it is always exactly as revealed as the row has moved
  const hintOpacity = useTransform(x, (v) => Math.min(1, Math.max(0, (v * toStart) / 72)));
  const oil = OILS.find((o) => o.id === item.oilId)!;
  const name = t.oils.items[item.oilId].name;

  const onDragEnd = (_: PointerEvent, info: PanInfo) => {
    const width = ref.current?.offsetWidth ?? 320;
    const distance = info.offset.x * toStart;
    const speed = info.velocity.x * toStart;
    if (distance > width * SWIPE_DISTANCE || (speed > SWIPE_VELOCITY && distance > 24)) {
      if (reduce) return onRemove();
      // Leave at the finger's speed, then the list closes the gap
      animate(x, toStart * width, { type: "spring", duration: 0.3, bounce: 0, velocity: info.velocity.x }).then(onRemove);
    } else {
      // Not far enough: snap back quickly; a drag applied force, so a slight bounce is physical
      animate(x, 0, reduce ? { duration: 0.2, ease: EASE_OUT } : { type: "spring", duration: 0.35, bounce: 0.2, velocity: info.velocity.x });
    }
  };

  return (
    <div ref={ref} className="relative">
      {swipe && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-end gap-2 px-4 text-ink"
          style={{ opacity: hintOpacity }}
        >
          <Trash2 className="size-4" strokeWidth={1.75} />
          <span className="type-label">{t.checkout.remove(name)}</span>
        </motion.div>
      )}
      <motion.div
        className="relative flex gap-4 bg-cream-50 py-4"
        style={{ x, touchAction: "pan-y" }}
        drag={swipe ? "x" : false}
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        // Free (1:1) toward the start edge, resistance the other way
        dragElastic={dir === "rtl" ? { left: 0.2, right: 1 } : { left: 1, right: 0.2 }}
        dragMomentum={false}
        onDragEnd={onDragEnd}
      >
        <div className="grid h-24 w-20 shrink-0 place-items-center rounded-md bg-cream-200">
          <div className="w-8">
            <Bottle glass={oil.glass} />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="type-label">{name}</p>
              <p className="type-caption text-muted">
                {item.size} · {formatPrice(priceOf(item.oilId, item.size), locale)}
              </p>
            </div>
            <button
              type="button"
              onClick={onRemove}
              aria-label={t.checkout.remove(name)}
              className="-me-2 -mt-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted transition-colors duration-150 hover:bg-cream-200 hover:text-clay-600 active:bg-cream-200"
            >
              <Trash2 className="size-4" strokeWidth={1.75} />
            </button>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1" role="group" aria-label={`${t.drawer.quantity}, ${name}`}>
              <QtyButton label={t.drawer.fewer} disabled={item.qty <= 1} onClick={() => setQty(item.oilId, item.size, item.qty - 1)}>
                <Minus className="size-3.5" strokeWidth={2} />
              </QtyButton>
              <span className="w-7 text-center type-label tabular-nums" aria-live="polite">
                {item.qty}
              </span>
              <QtyButton label={t.drawer.more} disabled={item.qty >= MAX_QTY} onClick={() => setQty(item.oilId, item.size, item.qty + 1)}>
                <Plus className="size-3.5" strokeWidth={2} />
              </QtyButton>
            </div>
            <p className="type-label tabular-nums">{formatPrice(priceOf(item.oilId, item.size) * item.qty, locale)}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function DetailsStep({
  details,
  setDetails,
  errors,
}: {
  details: Details;
  setDetails: React.Dispatch<React.SetStateAction<Details>>;
  errors: OrderField[];
}) {
  const { t, locale } = useLanguage();
  const reduce = useReducedMotion();
  const set = <K extends keyof Details>(key: K, value: Details[K]) => setDetails((d) => ({ ...d, [key]: value }));
  return (
    <form className="flex flex-col gap-5 py-2" onSubmit={(e) => e.preventDefault()} noValidate>
      <Field label={t.checkout.name} error={errors.includes("name") ? t.checkout.errors.name : undefined}>
        {(p) => <input {...p} autoComplete="name" autoCapitalize="words" enterKeyHint="next" value={details.name} onChange={(e) => set("name", e.target.value)} />}
      </Field>
      <Field
        label={t.checkout.phone}
        hint={t.checkout.phoneHint}
        error={errors.includes("phone") ? t.checkout.errors.phone : undefined}
      >
        {(p) => (
          <input
            {...p}
            type="tel"
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            placeholder="+216 XX XXX XXX"
            value={details.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={cn(p.className, "rtl:text-right")}
          />
        )}
      </Field>
      <Field label={t.checkout.governorate} error={errors.includes("governorate") ? t.checkout.errors.governorate : undefined}>
        {(p) => (
          <select {...p} value={details.governorate} onChange={(e) => set("governorate", e.target.value)}>
            <option value="" disabled>
              {t.checkout.chooseGovernorate}
            </option>
            {GOVERNORATES.map((g) => (
              <option key={g.id} value={g.id}>
                {locale === "ar" ? g.ar : g.latin}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field
        label={t.checkout.address}
        hint={t.checkout.addressHint}
        error={errors.includes("address") ? t.checkout.errors.address : undefined}
      >
        {(p) => (
          <textarea
            {...p}
            rows={2}
            autoComplete="street-address"
            value={details.address}
            onChange={(e) => set("address", e.target.value)}
            className={cn(p.className, "h-auto py-3")}
          />
        )}
      </Field>
      <Field label={t.checkout.notes}>
        {(p) => <input {...p} enterKeyHint="done" value={details.notes} onChange={(e) => set("notes", e.target.value)} />}
      </Field>

      <label className="flex min-h-11 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={details.gift}
          onChange={(e) => set("gift", e.target.checked)}
          className="size-5 accent-olive-700"
        />
        <span className="type-label">{t.checkout.gift}</span>
      </label>
      <AnimatePresence initial={false}>
        {details.gift && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <Field label={t.checkout.giftMessage} hint={t.checkout.giftHint}>
              {(p) => (
                <textarea
                  {...p}
                  rows={3}
                  maxLength={300}
                  value={details.giftMessage}
                  onChange={(e) => set("giftMessage", e.target.value)}
                  className={cn(p.className, "h-auto py-3")}
                />
              )}
            </Field>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

function ReviewStep({ details, governorate, onEdit }: { details: Details; governorate: string; onEdit: () => void }) {
  const { items } = useBasket();
  const { t, locale } = useLanguage();
  return (
    <div className="flex flex-col gap-6 py-2">
      <ul className="flex flex-col gap-2">
        {items.map((i) => (
          <li key={`${i.oilId}-${i.size}`} className="flex justify-between gap-4 type-body">
            <span>
              {i.qty} × {t.oils.items[i.oilId].name} <span className="text-muted">· {i.size}</span>
            </span>
            <span className="tabular-nums">{formatPrice(priceOf(i.oilId, i.size) * i.qty, locale)}</span>
          </li>
        ))}
      </ul>

      <section className="flex flex-col gap-2 rounded-md bg-cream-200 p-4">
        <div className="flex items-center justify-between">
          <h3 className="type-eyebrow text-gold-700">{t.checkout.deliverTo}</h3>
          <button type="button" onClick={onEdit} className="-mx-2 min-h-11 min-w-11 cursor-pointer px-2 type-caption text-olive-700 underline underline-offset-4 transition-colors duration-150 active:text-ink">
            {t.checkout.edit}
          </button>
        </div>
        <p className="type-label">{details.name}</p>
        <p className="type-body text-muted" dir="ltr" style={{ textAlign: "start" }}>
          {details.phone}
        </p>
        <p className="type-body text-muted">
          {details.address}, {governorate}
        </p>
        {details.notes && <p className="type-caption text-muted">“{details.notes}”</p>}
        {details.gift && (
          <p className="type-caption text-olive-700">
            {t.checkout.gift}
            {details.giftMessage && ` · “${details.giftMessage}”`}
          </p>
        )}
      </section>

      <section className="flex flex-col gap-2">
        <h3 className="type-eyebrow text-gold-700">{t.checkout.payment}</h3>
        <div className="flex items-start gap-3 rounded-md border-[1.5px] border-olive-700 p-4">
          <span aria-hidden="true" className="mt-1 grid size-4 shrink-0 place-items-center rounded-full border-[1.5px] border-olive-700">
            <span className="size-2 rounded-full bg-olive-700" />
          </span>
          <div>
            <p className="type-label">{t.checkout.payOnDelivery}</p>
            <p className="type-caption text-muted">{t.checkout.payOnDeliveryNote}</p>
          </div>
        </div>
        <p className="type-caption text-muted">{t.checkout.estimate}</p>
      </section>
    </div>
  );
}

function DoneStep({ orderId, total, name }: { orderId: string; total: number; name: string }) {
  const { t, locale } = useLanguage();
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-col items-center gap-5 py-8 text-center">
      {/* The golden drop lands, then a check is drawn beside it */}
      <div className="relative">
        <motion.svg
          viewBox="8 -4 116 156"
          aria-hidden="true"
          className="h-24 w-auto"
          style={{ originY: 1 }}
          initial={reduce ? false : { y: -60, opacity: 0 }}
          animate={reduce ? undefined : { y: 0, opacity: 1, scaleY: [1, 0.88, 1.04, 1], scaleX: [1, 1.1, 0.97, 1] }}
          transition={{
            y: { duration: 0.45, ease: [0.55, 0, 1, 0.45] },
            opacity: { duration: 0.15 },
            scaleX: { duration: 0.5, delay: 0.45, times: [0, 0.3, 0.65, 1] },
            scaleY: { duration: 0.5, delay: 0.45, times: [0, 0.3, 0.65, 1] },
          }}
        >
          <path d={DROP_PATH} fill="var(--color-gold-500)" />
          <path d={LEAF_PATH} fill="var(--color-olive-700)" />
          <motion.path
            d="M38 102 l14 14 l28 -30"
            fill="none"
            stroke="var(--color-cream-50)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.svg>
      </div>
      <h3 className="type-heading">{t.checkout.doneTitle}</h3>
      <p className="max-w-[340px] type-body text-muted">{t.checkout.doneText(name)}</p>
      <div className="flex flex-col items-center gap-1 rounded-md bg-cream-200 px-6 py-4">
        <span className="type-eyebrow text-gold-700">{t.checkout.orderNumber}</span>
        {/* Selectable and copyable: Vaul turns off text selection in the drawer and would drag instead */}
        <span data-vaul-no-drag className="font-brand text-[2rem] leading-none font-semibold tracking-wide select-text" dir="ltr">
          {orderId}
        </span>
      </div>
      <p className="type-label">{t.checkout.payLater(formatPrice(total, locale))}</p>
      <p className="type-caption text-muted">{t.checkout.estimate}</p>
    </div>
  );
}

/* -------------------------------- Pieces -------------------------------- */

function Totals() {
  const { subtotal, delivery, total } = useBasket();
  const { t, locale } = useLanguage();
  const reduce = useReducedMotion();
  const left = Math.max(0, FREE_DELIVERY_FROM - subtotal);
  const progress = Math.min(1, subtotal / FREE_DELIVERY_FROM);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1.5">
        <p className={cn("type-caption", left === 0 ? "text-olive-700" : "text-muted")}>
          {left === 0 ? t.checkout.freeReached : t.checkout.freeLeft(formatPrice(left, locale))}
        </p>
        <div className="h-1 overflow-hidden rounded-full bg-cream-200" aria-hidden="true">
          <motion.div
            className="h-full origin-left rounded-full bg-gold-500 rtl:origin-right"
            initial={false}
            animate={{ scaleX: progress }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
      <dl className="flex flex-col gap-1 type-body">
        <div className="flex justify-between">
          <dt className="text-muted">{t.checkout.subtotal}</dt>
          <dd className="tabular-nums">{formatPrice(subtotal, locale)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">{t.checkout.delivery}</dt>
          <dd className={cn("tabular-nums", delivery === 0 && "text-olive-700")}>
            {delivery === 0 ? t.checkout.free : formatPrice(delivery, locale)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-cream-200 pt-2 type-label">
          <dt>{t.checkout.total}</dt>
          <dd className="tabular-nums">{formatPrice(total, locale)}</dd>
        </div>
      </dl>
    </div>
  );
}

type FieldProps = {
  id: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  /** Pressing in a field selects text or scrolls a textarea; it never starts dragging the drawer */
  "data-vaul-no-drag": true;
  className: string;
};

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: (props: FieldProps) => React.ReactNode;
}) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="type-label">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
        "data-vaul-no-drag": true,
        className:
          "h-12 w-full rounded-sm border-[1.5px] border-muted bg-cream-50 px-4 type-body text-ink placeholder:text-muted/70 aria-invalid:border-clay-600",
      })}
      {hint && (
        <p id={`${id}-hint`} className="type-caption text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="type-caption text-clay-600">
          {error}
        </p>
      )}
    </div>
  );
}

function QtyButton({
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
      className="grid size-11 cursor-pointer place-items-center rounded-full border-[1.5px] border-cream-200 text-ink transition-[scale,opacity,border-color] duration-150 ease-oil hover:border-leaf-300 active:scale-[0.97] disabled:cursor-default disabled:opacity-40 motion-reduce:active:scale-100"
    >
      {children}
    </button>
  );
}
