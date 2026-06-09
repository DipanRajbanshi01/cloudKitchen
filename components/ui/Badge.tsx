import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold font-body leading-none tracking-wide",
  {
    variants: {
      variant: {
        bestseller: "bg-mustard text-charcoal",
        new: "bg-tangerine text-white",
        halal: "bg-veg/10 text-veg ring-1 ring-veg/30",
        save: "bg-tomato text-white",
        open: "bg-veg text-white",
        closed: "bg-charcoal/70 text-cream",
        neutral: "bg-charcoal/8 text-charcoal/70",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
