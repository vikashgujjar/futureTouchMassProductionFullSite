import type { ComponentType } from "react";

export type CategorySlug =
  | "beauty-salons"
  | "plumbers-electricians"
  | "car-workshops"
  | "gyms-fitness"
  | "boutiques"
  | "restaurants"
  | "car-rentals"
  | "clinics"
  | "home-services"
  | "b2b-industrial"
  | "professional-services"
  | "coaching-academies";

export interface Category {
  slug: CategorySlug;
  /** Prefix used for template slugs, e.g. `beauty-salon` → `beauty-salon-01`. */
  prefix: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  accent: string;
}

export interface TemplateMeta {
  slug: string;
  category: CategorySlug;
  number: number;
  /** Fictional business the template is art-directed for. */
  business: string;
  /** Design direction name. */
  style: string;
  description: string;
  tags: string[];
  /** Two-colour swatch used on gallery cards: [background, accent]. */
  palette: [string, string, string];
  fonts: string;
}

export interface Photo {
  id: string;
  src: string;
  alt: string;
  w: number;
  h: number;
  by: string;
  u: string;
}

export interface TemplatePhotos {
  hero: Photo;
  tall: Photo;
  about: Photo;
  cta: Photo;
  team: Photo[];
  gallery: Photo[];
  s: Record<string, Photo>;
}

export type TemplateComponent = ComponentType;
export type TemplateLoader = () => Promise<{ default: TemplateComponent }>;
