"use client";

import { useEffect } from "react";
import { ShoppingBag, Trash2, X, AlertCircle } from "lucide-react";
import { useOrder } from "@/context/OrderContext";
import { config } from "@/data/config";
import { lineSubtotal, whatsappUrl, viberUrl } from "@/lib/whatsapp";
import { formatNpr, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { QtyStepper } from "@/components/QtyStepper";
import { WhatsappIcon } from "@/components/icons";

export function OrderBar() {
  const {
    lines,
    total,
    count,
    updateQty,
    removeLine,
    clear,
    drawerOpen,
    closeDrawer,
  } = useOrder();

  // Lock body scroll while the drawer is open (both viewports).
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  // Close on Escape.
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, closeDrawer]);

  const under = total < config.minOrder;

  return (
    <div
      className={cn(
        "fixed inset-0 z-50",
        drawerOpen ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!drawerOpen}
    >
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className={cn(
          "absolute inset-0 bg-charcoal/50 backdrop-blur-sm transition-opacity duration-300",
          drawerOpen ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Panel: bottom sheet on mobile, right slide-out on desktop */}
      <aside
        role="dialog"
        aria-label="Your order"
        aria-modal="true"
        className={cn(
          "absolute flex flex-col bg-cream shadow-card transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          // mobile: bottom sheet
          "inset-x-0 bottom-0 max-h-[88vh] rounded-t-3xl",
          // desktop: right rail
          "md:inset-y-0 md:right-0 md:left-auto md:max-h-none md:w-[420px] md:rounded-none md:rounded-l-3xl",
          drawerOpen
            ? "translate-y-0 md:translate-x-0"
            : "translate-y-full md:translate-y-0 md:translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-charcoal/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-charcoal" />
            <h2 className="font-display text-2xl text-charcoal">My Order</h2>
            {count > 0 && (
              <span className="rounded-full bg-charcoal px-2 py-0.5 text-xs font-bold text-cream">
                {count}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {lines.length > 0 && (
              <button
                type="button"
                onClick={clear}
                className="rounded-full p-2 text-charcoal/50 transition hover:bg-tomato/10 hover:text-tomato"
                aria-label="Clear all items"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onClick={closeDrawer}
              className="rounded-full p-2 text-charcoal/60 transition hover:bg-charcoal/5"
              aria-label="Close order"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Lines */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 rounded-full bg-charcoal/5 p-5">
                <ShoppingBag className="h-8 w-8 text-charcoal/40" />
              </div>
              <p className="font-body font-bold text-charcoal">
                Your order is empty
              </p>
              <p className="mt-1 text-sm text-charcoal/55">
                Add a dish to get started.
              </p>
              <Button
                variant="mustard"
                className="mt-4"
                onClick={closeDrawer}
              >
                Browse the menu
              </Button>
            </div>
          ) : (
            <ul className="space-y-3">
              {lines.map((line) => (
                <li
                  key={line.key}
                  className="rounded-2xl border-2 border-charcoal/10 bg-white p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-body font-bold text-charcoal">
                          {line.name}
                        </h3>
                        {line.tier === "mealdeal" && (
                          <span className="rounded-full bg-tangerine/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-tangerine">
                            Mealdeal
                          </span>
                        )}
                      </div>
                      {line.addOns.length > 0 && (
                        <p className="mt-0.5 text-xs text-charcoal/55">
                          {line.addOns.map((a) => a.name).join(", ")}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(line.key)}
                      className="shrink-0 rounded-full p-1.5 text-charcoal/40 transition hover:bg-tomato/10 hover:text-tomato"
                      aria-label={`Remove ${line.name}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <QtyStepper
                      qty={line.qty}
                      size="sm"
                      onDec={() => updateQty(line.key, line.qty - 1)}
                      onInc={() => updateQty(line.key, line.qty + 1)}
                    />
                    <span className="font-body font-bold text-charcoal">
                      {formatNpr(lineSubtotal(line))}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer: totals + min-order warning + send buttons */}
        {lines.length > 0 && (
          <div className="border-t-2 border-charcoal/10 bg-cream-soft/90 px-5 py-4">
            {under && (
              <div className="mb-3 flex items-start gap-2 rounded-xl bg-tomato/10 px-3 py-2 text-sm text-tomato">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Minimum order is {formatNpr(config.minOrder)}. Add{" "}
                  {formatNpr(config.minOrder - total)} more to check out.
                </span>
              </div>
            )}

            <div className="mb-3 flex items-center justify-between">
              <span className="font-body text-charcoal/60">Total</span>
              <span className="font-display text-3xl text-charcoal">
                {formatNpr(total)}
              </span>
            </div>

            <Button
              variant="whatsapp"
              size="lg"
              className="w-full"
              disabled={under}
              onClick={() => window.open(whatsappUrl(lines), "_blank")}
            >
              <WhatsappIcon className="h-5 w-5" />
              Send order on WhatsApp
            </Button>

            <div className="mt-2 grid grid-cols-3 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(viberUrl(), "_blank")}
              >
                Viber
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(config.foodmanduUrl, "_blank")}
              >
                Foodmandu
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(config.pathaoUrl, "_blank")}
              >
                Pathao
              </Button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
