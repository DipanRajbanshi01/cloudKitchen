# CloudKitchen — Digital Menu

A menu-only website for a cloud kitchen in Nepal. Customers browse the menu,
tap a dish to see the photo and details, build an order locally, and send it
off-site via **WhatsApp** (with Viber, Foodmandu and Pathao Food as
alternatives). No login, no accounts, no in-app payments.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + minimal shadcn-style UI primitives
- Menu lives in a typed array in [`data/menu.ts`](data/menu.ts) — no DB, fully static
- Cart state in React Context ([`context/OrderContext.tsx`](context/OrderContext.tsx))
- Static deploy to **Vercel**, zero config

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
```

## Configure the brand

Everything brand-specific lives in [`data/config.ts`](data/config.ts):

- `whatsapp` / `viber` — intl format, **no leading `+`** (e.g. `9779810223860`)
- `foodmanduUrl`, `pathaoUrl`
- `hours` (24h `HH:MM`), `deliveryZones`, `minOrder`
- `brandName`, `tagline`, `cuisine`

Changing the WhatsApp number is a one-line edit there; every send button reads it.

## Menu photos

Photos live in [`public/menu/`](public/menu/), named after each item's `id`.
While a photo is missing, the UI renders a warm gradient + initials fallback.
`node scripts/fetch-images.mjs` (re-)fetches name-matched photos from Wikimedia
Commons (dev convenience — verify licensing/relevance before going live).

## Deploy to Vercel

1. Import this repo at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Next.js** (auto-detected). No env vars or build config needed.
3. Deploy. Every push to `main` redeploys automatically.
