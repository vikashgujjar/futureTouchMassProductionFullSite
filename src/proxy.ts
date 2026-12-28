import { NextResponse, type NextRequest } from "next/server";
import { templateBySlug } from "@/data/templates";
import { categoryBySlug } from "@/data/categories";
import { siteServices } from "@/data/site-pages";
import type { CategorySlug } from "@/types/template";

const PAGES = new Set(["about", "services", "contact", "faq", "privacy", "terms"]);

/**
 * Cache Components stream a 200 shell before `notFound()` can run inside the page, so unknown website pages and
 * category slugs are rejected here first to return a real 404 status. /templates/<slug> is the landing page,
 * /sites/<slug>/… the full website.
 */
export function proxy(request: NextRequest) {
  const [, section, slug, page, service, extra] = request.nextUrl.pathname.split("/");
  let valid = false;
  if (section === "templates") valid = templateBySlug.has(slug) && !page;
  if (section === "categories") valid = categoryBySlug.has(slug as CategorySlug) && !page;
  if (section === "sites" && templateBySlug.has(slug) && !extra) {
    const services = siteServices[slug];
    // A template without its website yet: show its landing page.
    if (!services) return NextResponse.redirect(new URL(`/templates/${slug}`, request.url), 307);
    if (!page) valid = true;
    else if (!service) valid = PAGES.has(page);
    else if (page === "services") valid = services.includes(service);
  }
  if (!valid) {
    return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
  }
}

export const config = {
  matcher: ["/templates/:path+", "/categories/:path+", "/sites/:path+"],
};
