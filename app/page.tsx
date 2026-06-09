"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { menu, type MenuItem } from "@/data/menu";
import { useOrder } from "@/context/OrderContext";
import { Header } from "@/components/Header";
import { MenuList } from "@/components/MenuList";
import { ItemShowcase } from "@/components/ItemShowcase";
import { OrderBar } from "@/components/OrderBar";

const FIRST_ITEM = menu[0];

export default function Page() {
  const { closeDrawer } = useOrder();
  const [activeItem, setActiveItem] = useState<MenuItem>(FIRST_ITEM);
  // Mobile slide-up overlay visibility (desktop showcase is always shown).
  const [itemOpen, setItemOpen] = useState(false);

  const handleSelect = useCallback((item: MenuItem) => {
    setActiveItem(item);
    // Only open the slide-up overlay on mobile; on desktop the showcase is
    // already visible, and flipping itemOpen would needlessly lock body scroll.
    if (window.matchMedia("(max-width: 767px)").matches) {
      setItemOpen(true);
    }
  }, []);

  const handleGoHome = useCallback(() => {
    setItemOpen(false);
    closeDrawer();
    setActiveItem(FIRST_ITEM);
    // Smooth-scroll every internal scroller back to the top.
    window.scrollTo({ top: 0, behavior: "smooth" });
    document
      .querySelectorAll<HTMLElement>("[data-menu-scroll], [data-showcase-scroll]")
      .forEach((el) => el.scrollTo({ top: 0, behavior: "smooth" }));
  }, [closeDrawer]);

  // Lock body scroll only while the mobile overlay is open.
  useEffect(() => {
    if (itemOpen) {
      document.body.classList.add("overlay-open");
    } else {
      document.body.classList.remove("overlay-open");
    }
    return () => document.body.classList.remove("overlay-open");
  }, [itemOpen]);

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden">
      <Header onGoHome={handleGoHome} />

      <main className="flex flex-1 overflow-hidden">
        {/* Left: menu list (full width on mobile, ~38% on desktop) */}
        <section className="h-full w-full md:w-[38%] md:max-w-[480px]">
          <MenuList activeId={activeItem.id} onSelect={handleSelect} />
        </section>

        {/* Right: showcase (desktop only). key remounts on item change so
            scroll/qty/add-ons/tier/heart all reset cleanly. */}
        <section className="hidden h-full flex-1 md:block">
          <ItemShowcase key={activeItem.id} item={activeItem} />
        </section>
      </main>

      {/* Mobile slide-up overlay */}
      <div
        className={`fixed inset-0 z-40 transition-transform duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          itemOpen ? "translate-y-0" : "translate-y-full pointer-events-none"
        }`}
        aria-hidden={!itemOpen}
      >
        {/* Back-to-menu pill pinned to the top of the overlay */}
        <div className="absolute inset-x-0 top-0 z-10 flex justify-center pt-3">
          <button
            type="button"
            onClick={() => setItemOpen(false)}
            className="flex items-center gap-1.5 rounded-full bg-charcoal/90 px-4 py-2 text-sm font-semibold text-cream shadow-card backdrop-blur"
          >
            <ChevronDown className="h-4 w-4" />
            Back to menu
          </button>
        </div>

        {/* Remount the showcase each time the overlay opens for a fresh start. */}
        {itemOpen && <ItemShowcase key={activeItem.id} item={activeItem} />}
      </div>

      {/* Cart drawer (driven by drawerOpen in OrderContext) */}
      <OrderBar />
    </div>
  );
}
