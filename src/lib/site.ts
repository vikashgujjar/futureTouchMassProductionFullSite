import type { PageKey } from "@/types/site";

export const PAGE_LABELS: Record<Exclude<PageKey, "service">, string> = {
  home: "Home",
  about: "About",
  services: "Services",
  contact: "Contact",
  faq: "FAQ",
  privacy: "Privacy policy",
  terms: "Terms & conditions",
};

/** URL of every page of one website. */
export function sitePaths(slug: string) {
  const base = `/sites/${slug}`;
  return {
    home: base,
    about: `${base}/about`,
    services: `${base}/services`,
    service: (service: string) => `${base}/services/${service}`,
    contact: `${base}/contact`,
    faq: `${base}/faq`,
    privacy: `${base}/privacy`,
    terms: `${base}/terms`,
  };
}

export type SitePaths = ReturnType<typeof sitePaths>;

/** Which page a URL segment list points to, or null for a URL that isn't one. */
export function resolvePage(segments: string[] | undefined): { key: PageKey; service?: string } | null {
  const [a, b, ...rest] = segments ?? [];
  if (rest.length) return null;
  if (!a) return { key: "home" };
  if (a === "services" && b) return { key: "service", service: b };
  if (b) return null;
  return a in PAGE_LABELS && a !== "home" ? { key: a as PageKey } : null;
}
