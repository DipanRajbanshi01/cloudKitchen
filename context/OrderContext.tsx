"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AddOn, MenuItem } from "@/data/menu";
import {
  effectiveUnitPrice,
  lineKey,
  orderCount,
  orderTotal,
  type OrderLine,
  type Tier,
} from "@/lib/whatsapp";

interface OrderContextValue {
  lines: OrderLine[];
  count: number;
  total: number;
  addLine: (item: MenuItem, tier: Tier, addOns?: AddOn[], qty?: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clear: () => void;
  /** Current qty of a specific item+tier+addOns combo (0 if not in cart). */
  qtyOf: (item: MenuItem, tier: Tier, addOns?: AddOn[]) => number;

  // Drawer state lives here so any button anywhere can open/close it.
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<OrderLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const addLine = useCallback(
    (item: MenuItem, tier: Tier, addOns: AddOn[] = [], qty = 1) => {
      const key = lineKey(item.id, tier, addOns);
      setLines((prev) => {
        const existing = prev.find((l) => l.key === key);
        if (existing) {
          return prev.map((l) =>
            l.key === key ? { ...l, qty: l.qty + qty } : l,
          );
        }
        const newLine: OrderLine = {
          key,
          itemId: item.id,
          name: item.name,
          tier,
          basePrice: effectiveUnitPrice(item, tier),
          addOns,
          qty,
        };
        return [...prev, newLine];
      });
    },
    [],
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.key !== key)
        : prev.map((l) => (l.key === key ? { ...l, qty } : l)),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const qtyOf = useCallback(
    (item: MenuItem, tier: Tier, addOns: AddOn[] = []) => {
      const key = lineKey(item.id, tier, addOns);
      // Read latest via functional closure isn't possible synchronously here,
      // so derive from current `lines` snapshot.
      return lines.find((l) => l.key === key)?.qty ?? 0;
    },
    [lines],
  );

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const value = useMemo<OrderContextValue>(
    () => ({
      lines,
      count: orderCount(lines),
      total: orderTotal(lines),
      addLine,
      updateQty,
      removeLine,
      clear,
      qtyOf,
      drawerOpen,
      openDrawer,
      closeDrawer,
    }),
    [
      lines,
      addLine,
      updateQty,
      removeLine,
      clear,
      qtyOf,
      drawerOpen,
      openDrawer,
      closeDrawer,
    ],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return ctx;
}
