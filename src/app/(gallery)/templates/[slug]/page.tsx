import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewBar } from "@/components/navigation/PreviewBar";
import { categoryBySlug } from "@/data/categories";
import { getSiblings, getTemplate } from "@/data/templates";
import { builtSlugs, templateRegistry } from "@/lib/template-registry";
import { getThumb } from "@/lib/images";
import { pad2 } from "@/lib/utils";
import { hasWebsite } from "@/data/site-pages";
import { IndustryShell } from "@/templates/industry-shell";

export function generateStaticParams() {
  return builtSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/templates/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t || !templateRegistry[slug]) return { title: "Template not found" };
  const category = categoryBySlug.get(t.category)!;
  const hero = getThumb(slug);
  const title = `${t.business} — ${t.style} ${category.shortName.toLowerCase()} template`;
  return {
    title,
    description: `${t.description} A premium ${category.name.toLowerCase()} landing page template (${t.fonts}).`,
    keywords: [category.name, t.style, ...t.tags, "website template", "Next.js"],
    openGraph: {
      title,
      description: t.description,
      type: "website",
      images: hero.src ? [{ url: `${hero.src}?auto=format&fit=crop&w=1200&h=630&q=75`, width: 1200, height: 630, alt: hero.alt }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description: t.description },
  };
}

export default async function TemplatePage({ params }: PageProps<"/templates/[slug]">) {
  const { slug } = await params;
  const t = getTemplate(slug);
  const load = templateRegistry[slug];
  if (!t || !load) notFound();

  const { default: Template } = await load();
  const category = categoryBySlug.get(t.category)!;

  // Prev / next stay within built templates so preview navigation never dead-ends.
  const built = builtSlugs();
  let { prev, next } = getSiblings(slug);
  if (!built.includes(prev.slug) || !built.includes(next.slug)) {
    const i = built.indexOf(slug);
    prev = getTemplate(built[(i - 1 + built.length) % built.length])!;
    next = getTemplate(built[(i + 1) % built.length])!;
  }

  return (
    <>
      <IndustryShell industry={t.category}>
        <Template />
      </IndustryShell>
      <PreviewBar
        title={`${t.business} · ${t.style}`}
        position={`${pad2(t.number)} / 10`}
        categoryName={category.shortName}
        categoryHref={`/categories/${category.slug}`}
        prevHref={`/templates/${prev.slug}`}
        nextHref={`/templates/${next.slug}`}
        prevLabel={prev.business}
        nextLabel={next.business}
        websiteHref={hasWebsite(slug) ? `/sites/${slug}` : undefined}
      />
    </>
  );
}
