import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-heading font-semibold uppercase tracking-wide transition-all duration-200 outline-none focus-visible:ring-4 focus-visible:ring-accent/40 disabled:pointer-events-none disabled:opacity-60 active:translate-y-px [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        accent: "bg-accent text-navy shadow-[0_6px_0_var(--color-accent-deep)] hover:-translate-y-0.5 hover:shadow-[0_8px_0_var(--color-accent-deep)] active:shadow-[0_3px_0_var(--color-accent-deep)]",
        navy: "bg-navy text-white hover:bg-navy-soft",
        outline: "border-2 border-white/70 text-white hover:bg-white hover:text-navy",
        "outline-dark": "border-2 border-navy text-navy hover:bg-navy hover:text-white",
      },
      size: {
        md: "h-12 px-6 text-base",
        lg: "h-14 px-8 text-lg",
        sm: "h-10 px-4 text-sm",
      },
    },
    defaultVariants: { variant: "accent", size: "md" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
