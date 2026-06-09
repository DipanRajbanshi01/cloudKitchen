"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Mini [− qty +] stepper. At qty === 1 the minus button shows a Trash icon
 * to signal "next tap removes". Used in pills, the showcase and the drawer.
 */
export function QtyStepper({
  qty,
  onDec,
  onInc,
  size = "md",
  className,
}: {
  qty: number;
  onDec: () => void;
  onInc: () => void;
  size?: "sm" | "md";
  className?: string;
}) {
  const btn =
    size === "sm"
      ? "h-8 w-8 min-h-[32px] min-w-[32px]"
      : "h-10 w-10 min-h-[40px] min-w-[40px]";
  const icon = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-charcoal text-cream",
        className,
      )}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDec();
        }}
        className={cn(
          "flex items-center justify-center rounded-full transition active:scale-90 hover:text-mustard",
          btn,
        )}
        aria-label={qty === 1 ? "Remove" : "Decrease quantity"}
      >
        {qty === 1 ? (
          <Trash2 className={cn(icon, "text-tomato")} />
        ) : (
          <Minus className={icon} />
        )}
      </button>
      <span
        className={cn(
          "min-w-[1.25rem] text-center font-body font-bold tabular-nums",
          size === "sm" ? "text-sm" : "text-base",
        )}
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onInc();
        }}
        className={cn(
          "flex items-center justify-center rounded-full transition active:scale-90 hover:text-mustard",
          btn,
        )}
        aria-label="Increase quantity"
      >
        <Plus className={icon} />
      </button>
    </div>
  );
}
