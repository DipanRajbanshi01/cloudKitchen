import { config } from "@/data/config";
import type { AddOn, MenuItem } from "@/data/menu";

export type Tier = "base" | "mealdeal";

/**
 * A single cart line. Each tier of an item is its own line, and lines are
 * keyed by `id::tier::sortedAddOnKey` so 2× base + 1× mealdeal of the same
 * item stay separate.
 */
export interface OrderLine {
  key: string;
  itemId: string;
  name: string;
  tier: Tier;
  /** Unit price of the chosen tier, BEFORE add-ons. */
  basePrice: number;
  addOns: AddOn[];
  qty: number;
}

/** Stable key for a line given its tier + chosen add-ons. */
export function lineKey(itemId: string, tier: Tier, addOns: AddOn[]): string {
  const addOnKey = addOns
    .map((a) => a.name)
    .sort()
    .join("|");
  return `${itemId}::${tier}::${addOnKey}`;
}

/** Price of one unit at the given tier (no add-ons). */
export function effectiveUnitPrice(item: MenuItem, tier: Tier): number {
  if (tier === "mealdeal" && item.mealdealPrice != null) {
    return item.mealdealPrice;
  }
  return item.price;
}

/** Per-unit price including add-ons. */
function unitWithAddOns(line: OrderLine): number {
  const addOnSum = line.addOns.reduce((s, a) => s + a.price, 0);
  return line.basePrice + addOnSum;
}

/** Total for a cart line (unit + add-ons) × qty. */
export function lineSubtotal(line: OrderLine): number {
  return unitWithAddOns(line) * line.qty;
}

export function orderTotal(lines: OrderLine[]): number {
  return lines.reduce((s, l) => s + lineSubtotal(l), 0);
}

export function orderCount(lines: OrderLine[]): number {
  return lines.reduce((s, l) => s + l.qty, 0);
}

import { formatNpr } from "@/lib/utils";

/**
 * Builds the pre-filled WhatsApp message body.
 * Each line: `qty × name [Mealdeal] (add-ons) — Rs. price`
 */
export function buildOrderMessage(lines: OrderLine[]): string {
  const header = `Hi ${config.brandName}! I'd like to order:`;

  const body = lines
    .map((l) => {
      const tierTag = l.tier === "mealdeal" ? " [Mealdeal]" : "";
      const addOnTag =
        l.addOns.length > 0
          ? ` (${l.addOns.map((a) => a.name).join(", ")})`
          : "";
      return `• ${l.qty} × ${l.name}${tierTag}${addOnTag} — ${formatNpr(
        lineSubtotal(l),
      )}`;
    })
    .join("\n");

  const total = `Total: ${formatNpr(orderTotal(lines))}`;

  return [
    header,
    body,
    "",
    total,
    "",
    "Name: ",
    "Delivery address: ",
    "Notes: ",
  ].join("\n");
}

/** wa.me deep-link with the encoded order message. */
export function whatsappUrl(lines: OrderLine[]): string {
  const message = lines.length
    ? buildOrderMessage(lines)
    : `Hi ${config.brandName}! I'd like to place an order.`;
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Viber deep-link (no order body — Viber's URI scheme is limited). */
export function viberUrl(): string {
  return `viber://chat?number=%2B${config.viber}`;
}
