import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Nepali Rupee formatter.
 * Preserves decimals only when the value is non-integer:
 *   309.99 -> "Rs. 309.99"
 *   280    -> "Rs. 280"
 */
export function formatNpr(value: number): string {
  const isInteger = Number.isInteger(value);
  const body = isInteger
    ? value.toLocaleString("en-IN")
    : value.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
  return `Rs. ${body}`;
}
