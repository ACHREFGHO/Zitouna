import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Pill button. Press: scale 0.97 in 160ms (DESIGN.md → Motion). */
export const buttonStyles = cva(
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 type-label whitespace-nowrap transition-[transform,background-color,color,border-color] duration-150 ease-out select-none active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      variant: {
        primary: "bg-olive-700 text-cream-50 hover:bg-[#3e4c23]",
        secondary: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-cream-50",
        dark: "bg-ink text-cream-50 hover:bg-[#151810]",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export type ButtonVariant = VariantProps<typeof buttonStyles>["variant"];

export function Button({
  variant,
  className,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonStyles>) {
  return <button type="button" className={cn(buttonStyles({ variant }), className)} {...props} />;
}

export function ButtonLink({
  variant,
  className,
  ...props
}: React.ComponentProps<"a"> & VariantProps<typeof buttonStyles>) {
  return <a className={cn(buttonStyles({ variant }), className)} {...props} />;
}
