import "server-only";
import manifest from "@/data/images.json";
import type { Photo, TemplatePhotos } from "@/types/template";

const data = manifest as unknown as Record<string, TemplatePhotos>;

const SERVICE_KEYS: Record<string, string[]> = {
  "beauty-salon": ["hair", "color", "bridal", "nails", "spa", "skin"],
  plumber: ["pipes", "panel", "fixtures", "bath", "wiring", "lights"],
  "auto-workshop": ["diagnostics", "repair", "detailing", "tyres", "paint", "oil"],
  gym: ["strength", "coaching", "yoga", "hiit", "boxing", "cardio"],
  boutique: ["dresses", "bridal", "ethnic", "accessories", "menswear", "jewelry"],
  restaurant: ["mains", "chef", "interior", "coffee", "dessert", "drinks"],
  "car-rental": ["luxury", "suv", "sedan", "chauffeur", "airport", "interior"],
  clinic: ["consult", "lab", "dental", "imaging", "pediatrics", "cardio"],
  "home-service": ["cleaning", "pest", "hvac", "landscaping", "interior", "renovation"],
  b2b: ["machinery", "factory", "warehouse", "production", "materials", "logistics"],
  professional: ["legal", "architecture", "consulting", "accounting", "photography", "office"],
  academy: ["study", "coding", "music", "dance", "art", "sports"],
};

const blank = (alt: string): Photo => ({ id: "", src: "", alt, w: 1600, h: 1100, by: "", u: "" });

/**
 * Returns the verified photography set for a template. Until the manifest has
 * been generated (scripts/fetch-images.mjs) an empty set is returned so the
 * layouts still render with neutral placeholders.
 */
export function getPhotos(slug: string): TemplatePhotos {
  const found = data[slug];
  if (found) return found;
  const prefix = slug.replace(/-\d+$/, "");
  const s: Record<string, Photo> = {};
  for (const k of SERVICE_KEYS[prefix] ?? []) s[k] = blank(k);
  return {
    hero: blank("Hero photograph"),
    tall: blank("Portrait photograph"),
    about: blank("About photograph"),
    cta: blank("Call to action photograph"),
    team: [blank("Team member"), blank("Team member"), blank("Team member")],
    gallery: Array.from({ length: 6 }, (_, i) => blank(`Gallery photograph ${i + 1}`)),
    s,
  };
}

/** Number of distinct photographs used across the library. */
export function getPhotoCount(): number {
  const ids = new Set<string>();
  for (const t of Object.values(data)) {
    for (const x of [t.hero, t.tall, t.about, t.cta, ...t.team, ...t.gallery, ...Object.values(t.s)]) ids.add(x.id);
  }
  return ids.size;
}

/** Hero photo for gallery thumbnails. */
export function getThumb(slug: string): Photo {
  return getPhotos(slug).hero;
}

/** All photographers credited in a template. */
export function getCredits(slug: string): { by: string; u: string }[] {
  const p = data[slug];
  if (!p) return [];
  const all = [p.hero, p.tall, p.about, p.cta, ...p.team, ...p.gallery, ...Object.values(p.s)];
  const seen = new Map<string, string>();
  for (const x of all) if (x.by && !seen.has(x.by)) seen.set(x.by, x.u);
  return [...seen].map(([by, u]) => ({ by, u }));
}
