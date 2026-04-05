import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ring-offset)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-green-500 text-black hover:bg-green-600 rounded-xl px-5 py-2.5",
        secondary:
          "bg-[var(--surface-elevated)] hover:bg-[var(--border)] border border-[var(--border)] text-[var(--foreground)] rounded-xl px-5 py-2.5",
        ghost:
          "hover:bg-[var(--accent-green-soft)] text-green-600 dark:text-green-400 rounded-xl px-4 py-2",
        outline:
          "border border-[var(--border)] bg-transparent hover:bg-[var(--nav-hover)] rounded-xl px-5 py-2.5 text-[var(--foreground)]",
        danger: "bg-red-600 hover:bg-red-700 text-white rounded-xl px-5 py-2.5",
        link: "text-green-600 underline-offset-4 hover:underline dark:text-green-400",
      },
      size: {
        default: "h-10 px-5 py-2.5",
        sm: "h-9 rounded-lg px-3",
        lg: "h-12 rounded-xl px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
