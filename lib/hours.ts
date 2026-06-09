import { config } from "@/data/config";

export interface KitchenStatus {
  open: boolean;
  /** Helper line, e.g. "Closes at 22:00" or "Opens at 10:00". */
  helper: string;
  label: "Open" | "Closed";
}

function parseHHMM(hhmm: string): number {
  const [h, m] = hhmm.split(":").map((n) => parseInt(n, 10));
  return h * 60 + (m || 0);
}

function fmt(hhmm: string): string {
  return hhmm;
}

/**
 * Computes live open/closed status from config.hours.
 * Handles both same-day windows (10:00–22:00) and overnight windows
 * (e.g. 18:00–02:00) where close < open.
 */
export function getKitchenStatus(now: Date = new Date()): KitchenStatus {
  const minutes = now.getHours() * 60 + now.getMinutes();
  const open = parseHHMM(config.hours.open);
  const close = parseHHMM(config.hours.close);

  const overnight = close <= open;
  const isOpen = overnight
    ? minutes >= open || minutes < close
    : minutes >= open && minutes < close;

  if (isOpen) {
    return {
      open: true,
      label: "Open",
      helper: `Closes at ${fmt(config.hours.close)}`,
    };
  }

  return {
    open: false,
    label: "Closed",
    helper: `Opens at ${fmt(config.hours.open)}`,
  };
}
