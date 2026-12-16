import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "sh-button inline-flex items-center justify-center gap-2 font-sans text-base font-bold tracking-[-.015em] rounded-none transition-transform duration-150 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-manga-red active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
  {
    variants: {
      variant: {
        ink: "border-2 border-ink bg-ink text-paper shadow-[4px_4px_0_0_var(--color-manga-red)] hover:bg-ink-soft",
        primary:
          "border-2 border-ink bg-ink text-paper shadow-[4px_4px_0_0_var(--color-manga-red)] hover:bg-ink-soft",
        accent:
          "border-2 border-ink bg-manga-red text-white shadow-[4px_4px_0_0_var(--color-ink)] hover:bg-manga-red-deep",
        outline:
          "border-2 border-ink bg-paper text-ink shadow-[4px_4px_0_0_var(--color-ink)] hover:bg-paper-2",
        ghost: "text-ink hover:bg-ink/5",
        invert:
          "border-2 border-paper bg-paper text-ink shadow-[4px_4px_0_0_var(--color-manga-red)] hover:bg-paper-2",
      },
      size: {
        sm: "min-h-11 px-4 py-2 text-[.95rem]",
        md: "min-h-12 px-5 py-2.5",
        lg: "min-h-14 px-6 py-3 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>
>(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
));
Button.displayName = "Button";

// Shared variant helper is intentionally exported for link-style controls.
// eslint-disable-next-line react-refresh/only-export-components
export { buttonVariants };
