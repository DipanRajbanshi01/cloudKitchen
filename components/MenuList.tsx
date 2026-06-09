"use client";

import { useMemo, useState } from "react";
import { Search, Truck, Clock, Sparkles } from "lucide-react";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  menu,
  type Category,
  type MenuItem,
} from "@/data/menu";
import { config } from "@/data/config";
import { formatNpr, cn } from "@/lib/utils";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { VegDot } from "@/components/VegDot";
import { SpiceLevel } from "@/components/SpiceLevel";
import { TieredButton } from "@/components/TieredButton";
import { MenuImage } from "@/components/MenuImage";
import { KitchenStatusBadge } from "@/components/KitchenStatusBadge";

function MenuRow({
  item,
  active,
  onSelect,
}: {
  item: MenuItem;
  active: boolean;
  onSelect: (item: MenuItem) => void;
}) {
  return (
    <li>
      <div
        className={cn(
          "group flex items-start gap-3 rounded-2xl border-2 p-3 transition",
          active
            ? "border-mustard bg-white shadow-card"
            : "border-transparent bg-white/60 hover:bg-white hover:shadow-card",
        )}
      >
        {/* Tap target: name area opens the showcase */}
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="flex min-w-0 flex-1 items-start gap-3 text-left"
        >
          <MenuImage
            src={item.photo}
            alt={item.name}
            className="h-16 w-16 shrink-0"
            rounded="rounded-xl"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <VegDot isVeg={item.isVeg} className="shrink-0" />
              <h4 className="truncate font-body font-bold text-charcoal">
                {item.name}
              </h4>
              <SpiceLevel level={item.spiceLevel} />
            </div>
            {item.nameNp && (
              <p className="font-body text-sm text-charcoal/55">{item.nameNp}</p>
            )}
            <p className="mt-0.5 line-clamp-2 text-xs text-charcoal/60">
              {item.shortDesc}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {item.isBestseller && (
                <Badge variant="bestseller">★ Bestseller</Badge>
              )}
              {item.isNew && <Badge variant="new">New</Badge>}
              {item.isHalal && <Badge variant="halal">Halal</Badge>}
            </div>
          </div>
        </button>

        {/* Right edge: tappable price pill(s) */}
        <div className="shrink-0 self-center">
          <TieredButton item={item} />
        </div>
      </div>
    </li>
  );
}

function FamilyPackCard({
  item,
  onSelect,
}: {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}) {
  const save =
    item.originalPrice != null ? item.originalPrice - item.price : 0;
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="relative w-full overflow-hidden rounded-3xl bg-charcoal p-4 text-left text-cream shadow-card transition active:scale-[0.99]"
    >
      <div className="flex items-center gap-4">
        <MenuImage
          src={item.photo}
          alt={item.name}
          className="h-24 w-24 shrink-0 ring-2 ring-mustard/40"
          rounded="rounded-2xl"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-mustard" />
            <span className="text-xs font-semibold uppercase tracking-widest text-mustard">
              Best value
            </span>
          </div>
          <h3 className="mt-1 font-display text-2xl leading-tight">
            {item.name}
          </h3>
          <p className="line-clamp-1 text-xs text-cream/70">{item.shortDesc}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="font-body text-lg font-bold text-mustard">
              {formatNpr(item.price)}
            </span>
            {item.originalPrice != null && (
              <span className="text-sm text-cream/50 line-through">
                {formatNpr(item.originalPrice)}
              </span>
            )}
            {save > 0 && (
              <Badge variant="save">Save {formatNpr(save)}</Badge>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}

export function MenuList({
  activeId,
  onSelect,
}: {
  activeId: string | null;
  onSelect: (item: MenuItem) => void;
}) {
  const [query, setQuery] = useState("");

  const familyPack = useMemo(
    () => menu.find((m) => m.id === "family-feast-pack"),
    [],
  );

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = (m: MenuItem) =>
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.nameNp?.includes(query.trim()) ||
      m.shortDesc.toLowerCase().includes(q) ||
      m.ingredients.some((i) => i.toLowerCase().includes(q));

    const result: { category: Category; items: MenuItem[] }[] = [];
    for (const category of CATEGORY_ORDER) {
      const items = menu.filter(
        (m) => m.category === category && matches(m),
      );
      if (items.length) result.push({ category, items });
    }
    return result;
  }, [query]);

  const hasResults = grouped.length > 0;

  return (
    <div className="menu-grain flex h-full flex-col bg-mustard">
      {/* Brand block */}
      <div className="px-5 pt-6 sm:px-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-body text-xs font-bold uppercase tracking-[0.3em] text-charcoal/60">
              {config.brandName}
            </p>
            <h2 className="font-display text-6xl leading-[0.85] tracking-tight text-charcoal sm:text-7xl">
              MENU
            </h2>
            <p className="mt-1 max-w-xs font-body text-sm text-charcoal/70">
              {config.tagline}
            </p>
          </div>
          <KitchenStatusBadge />
        </div>

        {/* Search */}
        <div className="relative mt-5">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search momo, biryani, sekuwa…"
            className="pl-10"
            aria-label="Search the menu"
          />
        </div>
      </div>

      {/* Scrollable menu body */}
      <div
        data-menu-scroll
        className="mt-4 flex-1 overflow-y-auto px-5 pb-4 sm:px-7"
      >
        {familyPack && !query && (
          <div className="mb-5">
            <FamilyPackCard item={familyPack} onSelect={onSelect} />
          </div>
        )}

        {!hasResults && (
          <div className="rounded-2xl bg-white/70 p-8 text-center">
            <p className="font-body font-semibold text-charcoal">
              No dishes match “{query}”.
            </p>
            <p className="mt-1 text-sm text-charcoal/60">
              Try “momo”, “biryani” or “veg”.
            </p>
          </div>
        )}

        <div className="space-y-6">
          {grouped.map(({ category, items }) => (
            <section key={category}>
              <h3 className="sticky top-0 z-10 -mx-1 mb-2 bg-mustard/95 px-1 py-1 font-display text-xl tracking-wide text-charcoal/80 backdrop-blur">
                {CATEGORY_LABELS[category]}
              </h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <MenuRow
                    key={item.id}
                    item={item}
                    active={item.id === activeId}
                    onSelect={onSelect}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      {/* Sticky delivery footer */}
      <div className="border-t-2 border-charcoal/10 bg-mustard-deep/95 px-5 py-3 sm:px-7">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-charcoal">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5" />
            {config.deliveryZones
              .slice(0, 3)
              .map((z) => z.name)
              .join(" · ")}
            {config.deliveryZones.length > 3 && " & more"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />~{config.deliveryZones[0]?.etaMin}–
            {config.deliveryZones[config.deliveryZones.length - 1]?.etaMin} min
          </span>
          <span>Min order {formatNpr(config.minOrder)}</span>
        </div>
      </div>
    </div>
  );
}
