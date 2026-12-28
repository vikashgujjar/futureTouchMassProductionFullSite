// Verifies every photo in src/data/images.json resolves on the image CDN.
// Usage: node scripts/verify-images.mjs
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../src/data/images.json", import.meta.url), "utf8"));
const photos = [];
for (const [slug, t] of Object.entries(manifest)) {
  const all = { hero: t.hero, tall: t.tall, about: t.about, cta: t.cta };
  t.team.forEach((p, i) => (all[`team${i}`] = p));
  t.gallery.forEach((p, i) => (all[`gallery${i}`] = p));
  for (const [k, p] of Object.entries(t.s)) all[`s.${k}`] = p;
  for (const [slot, p] of Object.entries(all)) photos.push({ slug, slot, p });
}

const ids = new Set();
const dupes = photos.filter(({ p }) => (ids.has(p.id) ? true : (ids.add(p.id), false)));
let failed = [];
let i = 0;
async function worker() {
  while (i < photos.length) {
    const item = photos[i++];
    const url = item.p.src.includes("unsplash") ? `${item.p.src}?w=16&q=10` : `${item.p.src}?w=16`;
    try {
      const res = await fetch(url, { method: "HEAD" });
      if (!res.ok) failed.push({ ...item, status: res.status });
    } catch (e) {
      failed.push({ ...item, status: String(e) });
    }
  }
}
await Promise.all(Array.from({ length: 16 }, worker));
console.log(`Checked ${photos.length} photos · ${failed.length} failed · ${dupes.length} duplicates`);
for (const f of failed) console.log(`  ✗ ${f.slug} ${f.slot} ${f.status} ${f.p.src}`);
process.exit(failed.length || dupes.length ? 1 : 0);
