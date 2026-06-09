"use client";

import { ShoppingBag, ChefHat } from "lucide-react";
import { useOrder } from "@/context/OrderContext";
import { config } from "@/data/config";
import { whatsappUrl } from "@/lib/whatsapp";
import { formatNpr, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { WhatsappIcon } from "@/components/icons";

export function Header({ onGoHome }: { onGoHome: () => void }) {
  const { count, total, lines, openDrawer } = useOrder();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b-2 border-charcoal/10 bg-cream/95 px-3 backdrop-blur md:h-16 md:px-5">
      {/* Brand — a button that resets to home */}
      <button
        type="button"
        onClick={onGoHome}
        className="flex items-center gap-2 rounded-full py-1 pr-3 transition hover:bg-charcoal/5 active:scale-[0.98]"
        aria-label={`${config.brandName} — back to menu`}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal text-mustard md:h-10 md:w-10">
          <ChefHat className="h-5 w-5" />
        </span>
        <span className="text-left">
          <span className="block font-display text-xl leading-none tracking-wide text-charcoal md:text-2xl">
            {config.brandName}
          </span>
          <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-charcoal/50 sm:block">
            {config.cuisine.split("—")[0].trim()}
          </span>
        </span>
      </button>

      <div className="flex items-center gap-2">
        {/* WhatsApp — hidden label on mobile */}
        <Button
          variant="whatsapp"
          size="sm"
          className="hidden sm:inline-flex"
          onClick={() => window.open(whatsappUrl(lines), "_blank")}
        >
          <WhatsappIcon className="h-4 w-4" />
          Order on WhatsApp
        </Button>

        {/* My Order pill */}
        <button
          type="button"
          onClick={openDrawer}
          className="relative flex items-center gap-2 rounded-full bg-charcoal px-3 py-2 text-cream transition hover:bg-charcoal-soft active:scale-[0.98] md:px-4"
          aria-label={`My order, ${count} item${count === 1 ? "" : "s"}`}
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="hidden font-body text-sm font-semibold md:inline">
            {count > 0 ? formatNpr(total) : "My Order"}
          </span>
          {count > 0 && (
            <span
              className={cn(
                "absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-tomato px-1 text-xs font-bold text-white",
              )}
            >
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
