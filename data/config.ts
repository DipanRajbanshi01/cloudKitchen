// Single source of truth for brand + kitchen settings.
// Architected so a brand/kitchen switcher could read from a `brands` map later;
// for now we expose one active brand via `config`.

export interface DeliveryZone {
  name: string;
  etaMin: number; // approximate delivery ETA in minutes
}

export interface KitchenConfig {
  brandId: string;
  brandName: string;
  tagline: string;
  cuisine: string;
  /** WhatsApp number in intl format, NO leading + (e.g. 9779810223860). */
  whatsapp: string;
  /** Viber number in intl format, NO leading + . */
  viber: string;
  foodmanduUrl: string;
  pathaoUrl: string;
  /** 24h "HH:MM" strings, local kitchen time. */
  hours: { open: string; close: string };
  deliveryZones: DeliveryZone[];
  minOrder: number; // NPR
  currency: string;
}

export const config: KitchenConfig = {
  brandId: "cloudkitchen",
  brandName: "CloudKitchen",
  tagline: "Kathmandu flavours, delivered hot.",
  cuisine: "Multi-cuisine — momo, biryani & Newari favourites",

  // TODO: replace with the real numbers before launch.
  whatsapp: "9779810223860",
  viber: "9779810223860",

  foodmanduUrl: "https://foodmandu.com/",
  pathaoUrl: "https://food.pathao.com/",

  hours: { open: "10:00", close: "22:00" },

  deliveryZones: [
    { name: "Baluwatar", etaMin: 25 },
    { name: "Naxal", etaMin: 30 },
    { name: "Lazimpat", etaMin: 30 },
    { name: "Dillibazar", etaMin: 35 },
    { name: "Baneshwor", etaMin: 40 },
  ],

  minOrder: 300,
  currency: "Rs.",
};
