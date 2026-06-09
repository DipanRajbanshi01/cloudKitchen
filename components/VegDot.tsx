import { cn } from "@/lib/utils";

/**
 * South-Asian veg/non-veg marker: a square dot inside a square outline.
 * Green = veg, red = non-veg.
 */
export function VegDot({
  isVeg,
  className,
}: {
  isVeg: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-4 w-4 items-center justify-center rounded-[3px] border-2",
        isVeg ? "border-veg" : "border-nonveg",
        className,
      )}
      role="img"
      aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-[1px]",
          isVeg ? "bg-veg" : "bg-nonveg",
        )}
      />
    </span>
  );
}
