import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-body font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      variant: {
        primary: "bg-charcoal text-cream hover:bg-charcoal-soft",
        accent: "bg-tangerine text-white hover:bg-tomato shadow-card",
        mustard: "bg-mustard text-charcoal hover:bg-mustard-deep",
        whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5a] shadow-card",
        outline:
          "border-2 border-charcoal/15 bg-white text-charcoal hover:border-charcoal/40 hover:bg-cream",
        ghost: "text-charcoal hover:bg-charcoal/5",
      },
      size: {
        sm: "h-9 px-3 text-sm min-h-[40px] sm:min-h-0",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
