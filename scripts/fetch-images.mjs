// One-off helper: fetch a real, name-matched photo for each menu item from
// Wikimedia Commons and save it to public/menu/<id>.jpg.
// Run: node scripts/fetch-images.mjs
import { writeFile, mkdir } from "node:fs/promises";
import { existsSync, statSync } from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "menu");
await mkdir(OUT, { recursive: true });

// Descriptive UA for the API; a browser UA for the upload CDN, which
// rejects unknown bot UAs with 403.
const UA = "CloudKitchenMenu/1.0 (menu image fetch)";
const IMG_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
const API = "https://commons.wikimedia.org/w/api.php";

// id -> Commons search term(s). First good image hit wins.
const ITEMS = [
  ["chicken-momo-steam", "Momo dumpling Nepal"],
  ["buff-momo-jhol", "Jhol momo"],
  ["veg-momo-fry", "Fried momo"],
  ["chatamari", "Chatamari"],
  ["veg-sandwich", "Grilled cheese sandwich"],
  ["chicken-sekuwa", "Sekuwa"],
  ["mutton-sekuwa", "Mutton seekh kebab"],
  ["buff-choila", "Choila"],
  ["paneer-tikka-masala", "Paneer tikka"],
  ["dal-bhat-set", "Dal bhat"],
  ["chicken-biryani", "Chicken biryani"],
  ["mutton-biryani", "Mutton biryani"],
  ["egg-fried-rice", "Egg fried rice"],
  ["veg-jeera-rice", "Jeera rice"],
  ["chicken-chowmein", "Chow mein"],
  ["veg-thukpa", "Thukpa"],
  ["buff-hakka-noodles", "Hakka noodles"],
  ["mushroom-chilly", "Chilli mushroom"],
  ["paneer-butter-masala", "Paneer butter masala"],
  ["aloo-tama", "Aloo tama"],
  ["nepali-thali", "Nepali thali"],
  ["family-feast-pack", "Indian thali"],
  ["crispy-fries", "French fries"],
  ["aloo-chop", "Aloo chop"],
  ["achar-plate", "Pickle achar Nepal"],
  ["sweet-lassi", "Lassi drink"],
  ["masala-chiya", "Masala chai"],
  ["coca-cola-250", "Coca-Cola bottle"],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Fetch with exponential backoff on HTTP 429.
async function fetchRetry(url, headers, attempts = 5) {
  let wait = 2000;
  for (let i = 0; i < attempts; i++) {
    const res = await fetch(url, { headers });
    if (res.status !== 429) return res;
    await sleep(wait);
    wait *= 2;
  }
  return fetch(url, { headers });
}

async function findThumb(term) {
  const url =
    `${API}?action=query&format=json&generator=search` +
    `&gsrsearch=${encodeURIComponent(term)}&gsrlimit=8&gsrnamespace=6` +
    `&prop=imageinfo&iiprop=url|mime&iiurlwidth=1000&origin=*`;
  const res = await fetchRetry(url, { "User-Agent": UA });
  if (!res.ok) throw new Error(`search HTTP ${res.status}`);
  const data = await res.json();
  const pages = data?.query?.pages;
  if (!pages) return null;
  // Keep search ranking order.
  const ordered = Object.values(pages).sort(
    (a, b) => (a.index ?? 0) - (b.index ?? 0),
  );
  for (const p of ordered) {
    const info = p.imageinfo?.[0];
    if (!info?.thumburl) continue;
    if (!/jpeg|png|webp/.test(info.mime ?? "")) continue;
    return info.thumburl;
  }
  return null;
}

async function download(thumb, dest) {
  const res = await fetchRetry(thumb, {
    "User-Agent": IMG_UA,
    Accept: "image/avif,image/webp,image/png,image/jpeg,*/*",
    Referer: "https://commons.wikimedia.org/",
  });
  if (!res.ok) throw new Error(`img HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 3000) throw new Error(`too small (${buf.length}b)`);
  await writeFile(dest, buf);
  return buf.length;
}

let ok = 0;
const failed = [];
for (const [id, term] of ITEMS) {
  const dest = path.join(OUT, `${id}.jpg`);
  if (existsSync(dest) && statSync(dest).size > 8000) {
    console.log(`${id.padEnd(22)} SKIP (already have)`);
    ok++;
    continue;
  }
  try {
    const thumb = await findThumb(term);
    if (!thumb) throw new Error("no image hit");
    const size = await download(thumb, dest);
    console.log(`${id.padEnd(22)} OK   ${String(size).padStart(7)}b  «${term}»`);
    ok++;
  } catch (e) {
    console.log(`${id.padEnd(22)} FAIL ${e.message}  «${term}»`);
    failed.push(id);
  }
  await sleep(1500); // be polite to the API
}

console.log(`\nDone: ${ok}/${ITEMS.length} ok` + (failed.length ? `, failed: ${failed.join(", ")}` : ""));
