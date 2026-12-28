import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoryBySlug } from "@/data/categories";
import { siteServices } from "@/data/site-pages";
import { getTemplate } from "@/data/templates";
import { getThumb } from "@/lib/images";
import { PAGE_LABELS, resolvePage } from "@/lib/site";
import { loadWebsite, websiteSlugs } from "@/sites/registry";
import { WebsiteShell } from "@/sites/shells";
import { PreviewPill } from "@/sites/kit/Pill";

export async function generateStaticParams() {
  const all = await Promise.all(websiteSlugs().map(async (slug) => [slug, (await loadWebsite(slug))!.services] as const));
  return all.flatMap(([slug, own]) => {
    const services = siteServices[slug];
    // The proxy only knows the URLs in site-pages.ts: keep it in step with the websites themselves.
    if ((services ?? []).join() !== own.map((s) => s.slug).join()) {
      throw new Error(`site-pages.ts lists [${services ?? ""}] for ${slug}, but the website has [${own.map((s) => s.slug)}]`);
    }
    return [
      { slug, page: [] },
      ...(["about", "services", "contact", "faq", "privacy", "terms"] as const).map((p) => ({ slug, page: [p] })),
      ...own.map((s) => ({ slug, page: ["services", s.slug] })),
    ];
  });
}

async function resolve(params: PageProps<"/sites/[slug]/[[...page]]">["params"]) {
  const { slug, page } = await params;
  const t = getTemplate(slug);
  const target = resolvePage(page);
  if (!t || !target) return null;
  const site = await loadWebsite(slug);
  if (!site) return null;
  const service = target.service ? site.services.find((s) => s.slug === target.service) : undefined;
  if (target.key === "service" && !service) return null;
  return { t, site, target, service, Page: site.pages[target.key] };
}

export async function generateMetadata({ params }: PageProps<"/sites/[slug]/[[...page]]">): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return { title: "Page not found" };
  const { t, target, service } = r;
  const hero = getThumb(t.slug);
  const page = service ? service.name : target.key === "home" ? null : PAGE_LABELS[target.key as keyof typeof PAGE_LABELS];
  const title = page ? `${page} — ${t.business}` : t.business;
  return {
    title: { absolute: title },
    description: t.description,
    openGraph: {
      title,
      description: t.description,
      type: "website",
      siteName: t.business,
      images: hero.src ? [{ url: `${hero.src}?auto=format&fit=crop&w=1200&h=630&q=75`, width: 1200, height: 630, alt: hero.alt }] : undefined,
    },
  };
}

export default async function WebsitePage({ params }: PageProps<"/sites/[slug]/[[...page]]">) {
  const r = await resolve(params);
  if (!r) notFound();
  const { t, target, Page } = r;
  const category = categoryBySlug.get(t.category)!;
  return (
    <>
      {/* Keyed per URL: a new page starts with its menu closed and its entrance animations replaying. */}
      <WebsiteShell key={`${target.key}/${target.service ?? ""}`} slug={t.slug}>
        <Page slug={target.service ?? ""} />
      </WebsiteShell>
      <PreviewPill slug={t.slug} category={category.slug} />
    </>
  );
}
