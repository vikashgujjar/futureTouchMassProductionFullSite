// Builds src/data/images.json: a verified, de-duplicated set of real Unsplash
// photographs for every template, one image per semantic slot.
// Usage: node scripts/fetch-images.mjs
import { writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { OVERRIDES } from "./overrides.mjs";

const OUT = new URL("../src/data/images.json", import.meta.url);
const CACHE = new URL("./.image-cache.json", import.meta.url);

/**
 * Each category defines slots. Every template receives one unique photo per slot.
 * `n` = how many photos a single template needs for that slot.
 */
const CATEGORIES = {
  "beauty-salon": {
    hero: ["luxury hair salon stylist", "beauty salon woman hairstyle", "hair stylist blow dry"],
    tall: ["makeup artist applying makeup", "woman hairstyle portrait salon"],
    about: ["beauty salon interior", "luxury salon interior chairs"],
    cta: ["spa relaxing treatment", "salon mirror styling"],
    team: ["hairstylist portrait", "makeup artist portrait", "beautician portrait"],
    gallery: ["hairstyle woman", "makeup look", "manicure nails", "hair salon", "beauty products skincare", "bridal hairstyle"],
    s: {
      hair: ["woman haircut salon"],
      color: ["hair coloring salon", "hair dye balayage"],
      bridal: ["bridal makeup", "bride makeup"],
      nails: ["nail art manicure", "nail salon"],
      spa: ["spa massage", "massage therapy"],
      skin: ["facial treatment", "skincare facial mask"],
    },
  },
  plumber: {
    hero: ["plumber working", "electrician working", "plumber repairing pipe"],
    tall: ["electrician tools", "plumber tools"],
    about: ["tradesman van tools", "workshop tools wall"],
    cta: ["modern bathroom", "electrical work"],
    team: ["construction worker portrait", "tradesman portrait", "electrician portrait"],
    gallery: ["copper pipes", "plumbing tools", "circuit breaker panel", "electrical wiring", "kitchen sink faucet", "solar panel installation"],
    exclude: /\b(sea|ocean|beach|toy|doll|barbie|gym|lake|mountain|fitness)\b/i,
    s: {
      pipes: ["plumber fixing pipe", "plumbing pipes"],
      panel: ["electrical panel", "fuse box"],
      fixtures: ["kitchen faucet", "bathroom sink faucet"],
      bath: ["bathroom renovation", "shower installation"],
      wiring: ["electrician wiring", "electric cables"],
      lights: ["light fixture installation", "pendant lights ceiling"],
    },
  },
  "auto-workshop": {
    hero: ["auto repair shop mechanic", "car mechanic garage", "mechanic working on car"],
    tall: ["mechanic under car", "car engine repair"],
    about: ["car garage workshop", "auto workshop interior"],
    cta: ["sports car garage", "car lift garage"],
    team: ["mechanic portrait", "auto mechanic", "car mechanic smiling"],
    gallery: ["car engine", "garage tools", "classic car garage", "car wash foam", "car wheel rim", "car headlight"],
    s: {
      diagnostics: ["car diagnostics", "car engine bay"],
      repair: ["mechanic repairing car", "car repair"],
      detailing: ["car detailing", "car polishing"],
      tyres: ["tire change", "car tyre"],
      paint: ["car paint spray", "car body shop"],
      oil: ["oil change car", "engine oil"],
    },
  },
  gym: {
    hero: ["gym workout", "athlete training gym", "weightlifting gym"],
    tall: ["fitness woman training", "bodybuilder"],
    about: ["gym interior", "modern gym equipment"],
    cta: ["running athlete", "gym motivation"],
    team: ["personal trainer portrait", "gym trainer", "fitness trainer"],
    exclude: /\b(fencing|fencer|swim\w*|ski\w*|golf|basketball|tennis|football|baseball|soccer|book)\b/i,
    gallery: ["dumbbells", "kettlebell workout", "gym athlete", "gym", "pull up workout", "battle ropes"],
    s: {
      strength: ["barbell deadlift", "weightlifting"],
      coaching: ["personal trainer client", "personal training"],
      yoga: ["yoga class", "yoga pose"],
      hiit: ["crossfit", "hiit workout"],
      boxing: ["boxing training", "boxing gloves"],
      cardio: ["spin class cycling", "treadmill running"],
    },
  },
  boutique: {
    hero: ["fashion model editorial", "fashion woman street style", "fashion editorial"],
    tall: ["fashion model portrait", "woman dress fashion"],
    about: ["boutique store interior", "clothing store interior"],
    cta: ["clothing rack boutique", "fashion shopping"],
    team: ["fashion designer", "stylist woman portrait", "tailor"],
    gallery: ["fashion model", "clothes hanger", "designer clothes", "fashion shoes", "fabric textile", "handbag fashion"],
    s: {
      dresses: ["designer dress", "evening gown"],
      bridal: ["indian bridal lehenga", "bridal gown"],
      ethnic: ["saree", "indian traditional dress"],
      accessories: ["fashion accessories", "handbag"],
      menswear: ["menswear suit", "tailored suit"],
      jewelry: ["jewelry necklace", "gold jewelry"],
    },
  },
  restaurant: {
    hero: ["fine dining", "restaurant dinner table food", "gourmet food"],
    tall: ["chef plating food", "cocktail"],
    about: ["restaurant interior", "cozy restaurant"],
    cta: ["dinner party food", "restaurant bar"],
    team: ["chef portrait", "chef kitchen", "waiter restaurant"],
    gallery: ["food photography", "indian food", "pasta dish", "wood fired pizza", "wine dinner", "brunch food"],
    s: {
      mains: ["gourmet plated dish", "steak dinner"],
      chef: ["chef cooking", "chef kitchen flames"],
      interior: ["restaurant dining room", "restaurant seating"],
      coffee: ["barista coffee", "latte art"],
      dessert: ["dessert plating", "cake dessert"],
      drinks: ["cocktail bar", "bartender"],
    },
  },
  "car-rental": {
    hero: ["luxury car road", "sports car driving", "car on highway"],
    tall: ["luxury car", "car front view"],
    about: ["car dealership showroom", "parking garage cars"],
    cta: ["road trip car", "car mountain road"],
    team: ["customer service representative smiling", "professional driver portrait", "businesswoman smiling portrait"],
    exclude: /\b(military|soldier|army|general|veteran|house|real estate|icon|illustration)\b/i,
    gallery: ["car keys", "convertible car", "electric car", "car dashboard", "black car", "white car"],
    s: {
      luxury: ["luxury sedan", "mercedes car"],
      suv: ["suv car", "4x4 off road"],
      sedan: ["sedan car", "family car"],
      chauffeur: ["chauffeur", "driver car door"],
      airport: ["airport", "airport terminal"],
      interior: ["car interior leather", "car interior"],
    },
  },
  clinic: {
    hero: ["doctor patient consultation", "modern clinic", "doctor smiling"],
    tall: ["female doctor", "doctor stethoscope"],
    about: ["hospital interior", "clinic waiting room"],
    cta: ["healthcare", "nurse patient"],
    team: ["doctor portrait", "female doctor portrait", "surgeon portrait"],
    gallery: ["medical equipment", "test tubes laboratory", "stethoscope", "pharmacy medicine", "hospital corridor", "microscope"],
    s: {
      consult: ["doctor consulting patient", "doctor talking to patient"],
      lab: ["laboratory scientist", "lab technician"],
      dental: ["dentist", "dental clinic"],
      imaging: ["mri scan", "ultrasound scan"],
      pediatrics: ["pediatrician child", "child doctor"],
      cardio: ["blood pressure measurement", "ecg heart"],
    },
  },
  "home-service": {
    hero: ["modern home interior", "house cleaning service", "home renovation"],
    tall: ["interior design", "cleaning professional"],
    about: ["modern living room", "modern kitchen"],
    cta: ["beautiful house exterior", "garden landscape"],
    team: ["cleaning staff", "handyman portrait", "construction worker smiling"],
    exclude: /\b(elderly|old woman|old man|wrinkle\w*|bikini|swimsuit)\b/i,
    gallery: ["kitchen renovation", "painting wall roller", "lawn garden", "modern bathroom interior", "office interior", "house exterior"],
    s: {
      cleaning: ["house cleaning", "cleaning service"],
      pest: ["pest control spraying", "exterminator spraying"],
      hvac: ["air conditioner technician", "hvac"],
      landscaping: ["landscaping garden", "gardener"],
      interior: ["interior design living room", "interior designer"],
      renovation: ["home renovation", "carpenter"],
    },
  },
  b2b: {
    hero: ["manufacturing factory", "industrial factory", "cnc machine"],
    tall: ["factory worker", "industrial engineer"],
    about: ["warehouse interior", "factory floor"],
    cta: ["shipping port containers", "logistics truck"],
    team: ["factory worker", "warehouse worker", "engineer hard hat"],
    exclude: /\b(beach|dress|singer|sunglasses|fashion|model|bikini)\b/i,
    gallery: ["forklift warehouse", "welding sparks", "packaging boxes", "metal work", "steel pipes", "conveyor belt"],
    s: {
      machinery: ["industrial machinery", "lathe machine"],
      factory: ["factory production", "manufacturing plant"],
      warehouse: ["warehouse shelves", "warehouse"],
      production: ["production line", "assembly line"],
      materials: ["steel industry", "metal sheets"],
      logistics: ["shipping containers", "cargo logistics"],
    },
  },
  professional: {
    hero: ["professional office", "business people meeting", "modern office"],
    tall: ["businesswoman portrait", "business man suit"],
    about: ["office interior", "coworking space"],
    cta: ["city skyline office", "handshake business"],
    team: ["business portrait", "professional headshot", "corporate portrait"],
    gallery: ["meeting room", "desk workspace", "architecture model", "camera photographer", "signing documents", "laptop work"],
    s: {
      legal: ["lawyer", "law books"],
      architecture: ["architect blueprint", "architect"],
      consulting: ["business consultant", "business strategy meeting"],
      accounting: ["accountant", "financial documents calculator"],
      photography: ["photography studio", "photographer studio"],
      office: ["office interior design", "modern workspace"],
    },
  },
  academy: {
    hero: ["students classroom", "teacher teaching students", "students studying together"],
    tall: ["student studying", "music lesson"],
    about: ["classroom", "library study"],
    cta: ["graduation", "students group"],
    team: ["teacher portrait", "teacher", "music teacher"],
    gallery: ["library students", "violin lesson", "chess game", "ballet class", "students laptop", "art supplies"],
    exclude: /\b(degas|painting by|oil painting|sculpture)\b/i,
    s: {
      study: ["students studying", "student exam"],
      coding: ["coding class", "programming laptop"],
      music: ["guitar lesson", "piano lesson"],
      dance: ["dance class", "dancers"],
      art: ["art class painting", "painting workshop"],
      sports: ["sports coaching kids", "football training kids"],
    },
  },
};

const PER_CATEGORY = 10;
const BLOCK = existsSync(new URL("./blocklist.json", import.meta.url))
  ? JSON.parse(await readFile(new URL("./blocklist.json", import.meta.url), "utf8"))
  : [];
// Photos rejected during visual review are pre-marked as used so they are never picked.
const used = new Set(BLOCK);
const cache = existsSync(CACHE) ? JSON.parse(await readFile(CACHE, "utf8")) : {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const UNSPLASH_KEY = process.env.UNSPLASH_ACCESS_KEY;
const PEXELS_KEY = process.env.PEXELS_API_KEY;
// Provider priority: official Unsplash API → official Pexels API → Unsplash public search (approved by the project owner).
const PROVIDER = UNSPLASH_KEY ? "unsplash" : PEXELS_KEY ? "pexels" : "unsplash-public";

function buildRequest(query, page, orientation) {
  if (PROVIDER === "unsplash-public") {
    const url = new URL("https://unsplash.com/napi/search/photos");
    url.searchParams.set("query", query);
    url.searchParams.set("per_page", "30");
    url.searchParams.set("page", String(page));
    if (orientation) url.searchParams.set("orientation", orientation);
    return [url, { headers: { accept: "application/json" } }];
  }
  if (PROVIDER === "unsplash") {
    const url = new URL("https://api.unsplash.com/search/photos");
    url.searchParams.set("query", query);
    url.searchParams.set("per_page", "30");
    url.searchParams.set("page", String(page));
    url.searchParams.set("content_filter", "high");
    if (orientation) url.searchParams.set("orientation", orientation);
    return [url, { headers: { Authorization: `Client-ID ${UNSPLASH_KEY}`, "Accept-Version": "v1" } }];
  }
  const url = new URL("https://api.pexels.com/v1/search");
  url.searchParams.set("query", query);
  url.searchParams.set("per_page", "80");
  url.searchParams.set("page", String(page));
  if (orientation) url.searchParams.set("orientation", orientation);
  return [url, { headers: { Authorization: PEXELS_KEY } }];
}

function normalise(json, query) {
  if (PROVIDER !== "pexels") {
    return json.results
      .filter((r) => !r.premium && !r.plus && r.urls.raw.startsWith("https://images.unsplash.com/"))
      .map((r) => ({
        id: `u-${r.id}`,
        src: r.urls.raw.split("?")[0],
        alt: (r.alt_description || r.description || query).replace(/\s+/g, " ").trim(),
        w: r.width,
        h: r.height,
        by: r.user.name,
        u: `https://unsplash.com/@${r.user.username}`,
      }));
  }
  return json.photos.map((p) => ({
    id: `p-${p.id}`,
    src: p.src.original.split("?")[0],
    alt: (p.alt || query).replace(/\s+/g, " ").trim(),
    w: p.width,
    h: p.height,
    by: p.photographer,
    u: p.photographer_url,
  }));
}

async function search(query, page, orientation) {
  const key = `${PROVIDER}|${query}|${page}|${orientation ?? ""}`;
  if (cache[key]) return cache[key];
  const [url, init] = buildRequest(query, page, orientation);
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, init);
    if (res.ok) {
      const list = normalise(await res.json(), query);
      cache[key] = list;
      await writeFile(CACHE, JSON.stringify(cache));
      await sleep(250);
      return list;
    }
    const remaining = res.headers.get("x-ratelimit-remaining");
    if (res.status === 429 || remaining === "0") {
      console.error("Rate limit reached. Progress is cached in scripts/.image-cache.json - re-run later to resume.");
      process.exit(2);
    }
    if (res.status === 401 || res.status === 403) throw new Error(`API key rejected (${res.status})`);
    console.warn(`  ${res.status} for "${query}" p${page}, retrying`);
    await sleep(2000 * (attempt + 1));
  }
  throw new Error(`Failed: ${query}`);
}

/** Take `count` unused photos, interleaving queries round-robin so every template gets a varied set. */
async function take(queries, count, orientation, exclude) {
  const out = [];
  const state = queries.map((q) => ({ q, page: 0, buf: [], done: false }));
  while (out.length < count) {
    let progressed = false;
    for (const st of state) {
      if (out.length >= count) break;
      while (!st.buf.length && !st.done) {
        st.page += 1;
        if (st.page > 8) { st.done = true; break; }
        const list = await search(st.q, st.page, orientation);
        if (!list.length) st.done = true;
        st.buf.push(...list);
      }
      while (st.buf.length) {
        const p = st.buf.shift();
        if (used.has(p.id) || (exclude && exclude.test(p.alt))) continue;
        used.add(p.id);
        out.push(p);
        progressed = true;
        break;
      }
    }
    if (!progressed && state.every((st) => st.done && !st.buf.length)) break;
  }
  if (out.length < count) throw new Error(`Not enough images for ${queries.join(", ")}`);
  return out;
}

const pad = (n) => String(n).padStart(2, "0");
const manifest = {};

for (const [prefix, def] of Object.entries(CATEGORIES)) {
  console.log(`Category ${prefix}`);
  const ex = def.exclude;
  const heroes = await take(def.hero, PER_CATEGORY, "landscape", ex);
  const talls = await take(def.tall, PER_CATEGORY, "portrait", ex);
  const abouts = await take(def.about, PER_CATEGORY, undefined, ex);
  const ctas = await take(def.cta, PER_CATEGORY, "landscape", ex);
  const teams = await take(def.team, PER_CATEGORY * 3, "portrait", ex);
  const galleries = await take(def.gallery, PER_CATEGORY * 6, undefined, ex);
  const services = {};
  for (const [k, qs] of Object.entries(def.s)) services[k] = await take(qs, PER_CATEGORY, undefined, ex);

  const manifestStart = Object.keys(manifest).length;
  for (let i = 0; i < PER_CATEGORY; i++) {
    const slug = `${prefix}-${pad(i + 1)}`;
    const s = {};
    for (const k of Object.keys(services)) s[k] = services[k][i];
    manifest[slug] = {
      hero: heroes[i],
      tall: talls[i],
      about: abouts[i],
      cta: ctas[i],
      team: teams.slice(i * 3, i * 3 + 3),
      gallery: galleries.slice(i * 6, i * 6 + 6),
      s,
    };
  }
  // Per-template overrides: niche businesses get photos from their own queries.
  for (const [slug, o] of Object.entries(OVERRIDES).filter(([k]) => k.startsWith(`${prefix}-`))) {
    const t = manifest[slug];
    for (const slot of ["hero", "tall", "about", "cta"]) {
      if (o[slot]) t[slot] = (await take(o[slot], 1, slot === "hero" || slot === "cta" ? "landscape" : slot === "tall" ? "portrait" : undefined, ex))[0];
    }
    if (o.team) t.team = await take(o.team, 3, "portrait", ex);
    if (o.gallery) t.gallery = await take(o.gallery, 6, undefined, ex);
    for (const [k, qs] of Object.entries(o.s ?? {})) t.s[k] = (await take(qs, 1, undefined, ex))[0];
  }
  void manifestStart;
  await writeFile(CACHE, JSON.stringify(cache));
}

await writeFile(OUT, JSON.stringify(manifest, null, 0));
console.log(`Wrote ${Object.keys(manifest).length} templates, ${used.size} unique photos`);
