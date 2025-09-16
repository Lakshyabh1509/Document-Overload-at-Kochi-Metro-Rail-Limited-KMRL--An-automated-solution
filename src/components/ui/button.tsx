import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--primary)] text-[var(--primary-foreground)] hover:brightness-105 shadow-sm",
        secondary:
          "bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:brightness-110 shadow-sm",
        outline:
          "border border-slate-300 dark:border-slate-600 bg-transparent hover:bg-slate-100/60 dark:hover:bg-slate-800/60",
        ghost:
          "hover:bg-slate-100/60 dark:hover:bg-slate-800/60 text-[var(--foreground)]",
        accent:
          "bg-[var(--accent)] text-[var(--accent-foreground)] hover:brightness-110",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const classes = twMerge(buttonVariants({ variant, size }), className);
    if (asChild) {
      // Slot accepts arbitrary element; forward as unknown then cast by consumer if needed.
      return <Slot className={classes} {...props} />;
    }
    return (
      <button className={classes} ref={ref} {...props} />
    );
  }
);
Button.displayName = "Button";
