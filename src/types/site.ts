import type { ComponentType } from "react";
import type { CategorySlug } from "./template";

/** The eight pages every website has. "service" is the detail page of one service. */
export type PageKey = "home" | "about" | "services" | "service" | "contact" | "faq" | "privacy" | "terms";

/** A page component. `slug` is the service slug on the service detail page, empty elsewhere. */
export type SitePage = ComponentType<{ slug: string }>;

export type SiteService = { slug: string; name: string };

/** What a website module (src/sites/<slug>/site.tsx) exports. */
export interface SiteModule {
  pages: Record<PageKey, SitePage>;
  services: SiteService[];
}

/** Contact and legal details of a fictional business, used on its contact and legal pages. */
export interface SiteInfo {
  business: string;
  /** Registered name used in the legal pages. */
  legalName: string;
  industry: CategorySlug;
  address: string;
  city: string;
  phone: string;
  email: string;
  hours: [days: string, time: string][];
  /** Shown as "Last updated" on the legal pages. */
  updated: string;
  /** This business's own deposit rule, replacing the industry default sentence in the terms. */
  deposit?: string;
}
