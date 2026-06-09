"use client";

import { useOrder } from "@/context/OrderContext";
import type { MenuItem } from "@/data/menu";
import { effectiveUnitPrice, lineKey, type Tier } from "@/lib/whatsapp";
import { formatNpr } from "@/lib/utils";
import { QtyStepper } from "@/components/QtyStepper";
import { cn } from "@/lib/utils";

/**
 * A single price pill that adds 1× of a tier (base price, no add-ons) on tap,
 * then collapses into a mini stepper for that exact tier line.
 */
function Pill({
  item,
  tier,
  label,
}: {
  item: MenuItem;
  tier: Tier;
  label?: string;
}) {
  const { addLine, updateQty, qtyOf } = useOrder();
  const qty = qtyOf(item, tier, []);
  const price = effectiveUnitPrice(item, tier);
  const key = lineKey(item.id, tier, []);

  if (qty > 0) {
    return (
      <div className="flex flex-col items-end gap-0.5">
        {label && (
          <span className="text-[10px] font-semibold uppercase tracking-wide text-charcoal/50">
            {label}
          </span>
        )}
        <QtyStepper
          qty={qty}
          size="sm"
          onDec={() => updateQty(key, qty - 1)}
          onInc={() => updateQty(key, qty + 1)}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        addLine(item, tier, [], 1);
      }}
      className={cn(
        "group/pill flex flex-col items-center rounded-2xl border-2 px-3 py-1.5 transition active:scale-95 min-h-[40px] justify-center",
        tier === "mealdeal"
          ? "border-tangerine/40 bg-tangerine/5 hover:border-tangerine hover:bg-tangerine/10"
          : "border-charcoal/15 bg-white hover:border-charcoal/40 hover:bg-cream",
      )}
      aria-label={`Add ${item.name}${label ? ` ${label}` : ""} for ${formatNpr(
        price,
      )}`}
    >
      {label && (
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-wide",
            tier === "mealdeal" ? "text-tangerine" : "text-charcoal/50",
          )}
        >
          {label}
        </span>
      )}
      <span className="font-body text-sm font-bold text-charcoal tabular-nums">
        {formatNpr(price)}
      </span>
    </button>
  );
}

/**
 * Per-row quick-add control rendered at the right edge of each menu row.
 * - mealdeal item   → two pills (Base + Mealdeal), each independently tappable
 * - combo item      → single pill labelled "Combo"
 * - plain item      → single unlabelled pill
 */
export function TieredButton({ item }: { item: MenuItem }) {
  const hasMealdeal = item.mealdealPrice != null;

  if (hasMealdeal) {
    return (
      <div className="flex items-end gap-2">
        <Pill item={item} tier="base" label="Base" />
        <Pill item={item} tier="mealdeal" label="Mealdeal" />
      </div>
    );
  }

  return (
    <Pill
      item={item}
      tier="base"
      label={item.comesWithCombo ? "Combo" : undefined}
    />
  );
}
