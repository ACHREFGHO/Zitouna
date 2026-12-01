"use client";

import { toast } from "sonner";

type ToastCardProps = {
  /** Sonner's id for this toast, so the action can close it */
  id: string | number;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
};

/**
 * Headless Sonner toast (rendered with toast.custom): Sonner keeps the position, stacking,
 * swipe-to-dismiss and timing; the look comes from DESIGN.md, without fighting Sonner's styles.
 * Ink with cream text, 12px radius, flat (no shadow), label + caption type, a gold pill action.
 * Logical padding (ps/pe), so it mirrors in Arabic with the Toaster's `dir`.
 */
export function ToastCard({ id, title, description, action }: ToastCardProps) {
  return (
    <div className="flex w-full items-center gap-4 rounded-md bg-ink py-2 ps-4 pe-2 text-cream-50 font-sans">
      <div className="flex min-w-0 flex-1 flex-col py-1">
        <p className="type-label">{title}</p>
        {description && <p className="type-caption text-cream-200 tabular-nums">{description}</p>}
      </div>
      {action && (
        <button
          type="button"
          onClick={() => {
            action.onClick();
            toast.dismiss(id);
          }}
          className="min-h-11 shrink-0 cursor-pointer rounded-full bg-gold-500 px-4 type-label text-ink transition-[scale] duration-150 ease-oil select-none focus-visible:outline-gold-500 active:scale-[0.97] motion-reduce:active:scale-100"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
