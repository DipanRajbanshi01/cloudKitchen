"use client";

import { useState } from "react";
import { Heart, Plus, Check, Layers } from "lucide-react";
import type { AddOn, MenuItem } from "@/data/menu";
import { config } from "@/data/config";
import { useOrder } from "@/context/OrderContext";
import {
  effectiveUnitPrice,
  whatsappUrl,
  type Tier,
} from "@/lib/whatsapp";
import { formatNpr, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { VegDot } from "@/components/VegDot";
import { SpiceLevel } from "@/components/SpiceLevel";
import { MenuImage } from "@/components/MenuImage";
import { QtyStepper } from "@/components/QtyStepper";
import { WhatsappIcon } from "@/components/icons";

export function ItemShowcase({ item }: { item: MenuItem }) {
  const { addLine, lines } = useOrder();
  const hasMealdeal = item.mealdealPrice != null;

  const [tier, setTier] = useState<Tier>("base");
  const [selectedAddOns, setSelectedAddOns] = useState<AddOn[]>([]);
  const [qty, setQty] = useState(1);
  const [faved, setFaved] = useState(false);
  const [added, setAdded] = useState(false);

  const unit = effectiveUnitPrice(item, tier);
  const addOnSum = selectedAddOns.reduce((s, a) => s + a.price, 0);
  const subtotal = (unit + addOnSum) * qty;
  const save =
    item.originalPrice != null ? item.originalPrice - item.price : 0;

  const toggleAddOn = (a: AddOn) => {
    setSelectedAddOns((prev) =>
      prev.some((x) => x.name === a.name)
        ? prev.filter((x) => x.name !== a.name)
        : [...prev, a],
    );
  };

  const handleAdd = () => {
    addLine(item, tier, selectedAddOns, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="flex h-full flex-col bg-cream">
      {/* Scrollable showcase body */}
      <div data-showcase-scroll className="flex-1 overflow-y-auto">
        {/* Hero image with coloured glow */}
        <div className="relative px-6 pt-8 sm:px-10 sm:pt-12">
          <button
            type="button"
            onClick={() => setFaved((v) => !v)}
            className="absolute right-8 top-10 z-10 rounded-full bg-white/90 p-2.5 shadow-card backdrop-blur transition active:scale-90 sm:right-12"
            aria-label={faved ? "Remove from favourites" : "Add to favourites"}
            aria-pressed={faved}
          >
            <Heart
              className={cn(
                "h-5 w-5 transition",
                faved ? "fill-tomato text-tomato" : "text-charcoal/50",
              )}
            />
          </button>

          <div className="relative mx-auto max-w-md">
            <div
              className="absolute inset-6 -z-0 rounded-full bg-tangerine/40 blur-3xl"
              aria-hidden
            />
            <MenuImage
              src={item.photo}
              alt={item.name}
              className="relative z-[1] aspect-square w-full shadow-glow"
              rounded="rounded-[2rem]"
            />
          </div>

          {/* Badges */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {item.isBestseller && (
              <Badge variant="bestseller">★ Bestseller</Badge>
            )}
            {item.isNew && <Badge variant="new">New</Badge>}
            {item.isHalal && <Badge variant="halal">Halal</Badge>}
            {save > 0 && <Badge variant="save">Save {formatNpr(save)}</Badge>}
          </div>
        </div>

        {/* Title block */}
        <div className="px-6 pt-5 sm:px-10">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <VegDot isVeg={item.isVeg} />
                <SpiceLevel level={item.spiceLevel} />
              </div>
              <h1 className="mt-1 font-display text-4xl leading-none tracking-tight text-charcoal sm:text-5xl">
                {item.name}
              </h1>
              {item.nameNp && (
                <p className="mt-1 font-body text-lg text-charcoal/60">
                  {item.nameNp}
                </p>
              )}
            </div>
            <div className="shrink-0 text-right">
              <p className="font-display text-3xl text-tangerine">
                {formatNpr(unit)}
              </p>
              {item.originalPrice != null && (
                <p className="text-sm text-charcoal/40 line-through">
                  {formatNpr(item.originalPrice)}
                </p>
              )}
            </div>
          </div>

          <p className="mt-3 font-body text-charcoal/75">{item.longDesc}</p>

          {/* Layer stack visual */}
          {item.layers.length > 0 && (
            <div className="mt-5 rounded-2xl border-2 border-charcoal/10 bg-white p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-charcoal/50">
                <Layers className="h-3.5 w-3.5" />
                What's inside, top to bottom
              </div>
              <div className="space-y-1.5">
                {item.layers.map((layer, i) => (
                  <div
                    key={layer}
                    className="flex items-center gap-2 rounded-lg bg-cream-soft px-3 py-1.5"
                    style={{ marginLeft: `${i * 8}px` }}
                  >
                    <span className="h-2 w-2 rounded-full bg-tangerine" />
                    <span className="font-body text-sm text-charcoal/80">
                      {layer}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ingredient pills */}
          {item.ingredients.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-charcoal/50">
                Ingredients
              </p>
              <div className="flex flex-wrap gap-2">
                {item.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full bg-white px-3 py-1 text-sm text-charcoal/75 ring-1 ring-charcoal/10"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Base / Mealdeal toggle */}
          {hasMealdeal && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-charcoal/50">
                Choose your portion
              </p>
              <div className="grid grid-cols-2 gap-2">
                <TierOption
                  active={tier === "base"}
                  title="Base"
                  desc="Dish only"
                  price={item.price}
                  onClick={() => setTier("base")}
                />
                <TierOption
                  active={tier === "mealdeal"}
                  title="Mealdeal"
                  desc={item.comboOptions?.join(" · ") ?? "+ rice + drink"}
                  price={item.mealdealPrice!}
                  onClick={() => setTier("mealdeal")}
                />
              </div>
            </div>
          )}

          {/* Add-ons */}
          {item.addOns && item.addOns.length > 0 && (
            <div className="mt-6 pb-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-charcoal/50">
                Add-ons
              </p>
              <div className="space-y-2">
                {item.addOns.map((a) => {
                  const checked = selectedAddOns.some(
                    (x) => x.name === a.name,
                  );
                  return (
                    <button
                      key={a.name}
                      type="button"
                      onClick={() => toggleAddOn(a)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3 text-left transition",
                        checked
                          ? "border-tangerine bg-tangerine/5"
                          : "border-charcoal/10 bg-white hover:border-charcoal/25",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded-md border-2 transition",
                            checked
                              ? "border-tangerine bg-tangerine text-white"
                              : "border-charcoal/25",
                          )}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <span className="font-body text-charcoal">
                          {a.name}
                        </span>
                      </span>
                      <span className="font-body font-semibold text-charcoal/70">
                        + {formatNpr(a.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky bottom bar */}
      <div className="border-t-2 border-charcoal/10 bg-cream-soft/95 px-4 py-3 backdrop-blur sm:px-6">
        <div className="mb-2 flex items-center justify-between">
          <QtyStepper
            qty={qty}
            onDec={() => setQty((q) => Math.max(1, q - 1))}
            onInc={() => setQty((q) => q + 1)}
          />
          <div className="text-right">
            <p className="text-xs text-charcoal/50">Subtotal</p>
            <p className="font-display text-2xl text-charcoal">
              {formatNpr(subtotal)}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="accent"
            size="lg"
            className="flex-1"
            onClick={handleAdd}
          >
            {added ? (
              <>
                <Check className="h-5 w-5" /> Added
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" /> Add to order
              </>
            )}
          </Button>
          <Button
            variant="whatsapp"
            size="lg"
            onClick={() => window.open(whatsappUrl(lines), "_blank")}
            aria-label={`Order ${config.brandName} on WhatsApp`}
          >
            <WhatsappIcon className="h-5 w-5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

function TierOption({
  active,
  title,
  desc,
  price,
  onClick,
}: {
  active: boolean;
  title: string;
  desc: string;
  price: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-2xl border-2 p-3 text-left transition",
        active
          ? "border-tangerine bg-tangerine/5 shadow-card"
          : "border-charcoal/10 bg-white hover:border-charcoal/25",
      )}
      aria-pressed={active}
    >
      <div className="flex items-center justify-between">
        <span className="font-body font-bold text-charcoal">{title}</span>
        <span className="font-body font-bold text-tangerine">
          {formatNpr(price)}
        </span>
      </div>
      <p className="mt-0.5 line-clamp-1 text-xs text-charcoal/55">{desc}</p>
    </button>
  );
}
