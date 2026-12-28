import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { TemplateGrid } from "@/components/gallery/TemplateGrid";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/animations/Reveal";
import { categories, getCategory } from "@/data/categories";
import { filterOptions, getCards } from "@/lib/gallery";
import { getPhotos } from "@/lib/images";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categories/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return { title: "Industry not found" };
  const cover = getPhotos(`${c.prefix}-01`).hero;
  return {
    title: `${c.name} website templates`,
    description: `10 premium, individually designed landing page templates for ${c.name.toLowerCase()}. ${c.description}`,
    openGraph: {
      title: `${c.name} website templates · Atelier 120`,
      description: c.description,
      images: cover.src ? [{ url: `${cover.src}?auto=format&fit=crop&w=1200&h=630&q=75`, width: 1200, height: 630, alt: cover.alt }] : undefined,
    },
  };
}

export default async function CategoryPage({ params }: PageProps<"/categories/[category]">) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();

  const idx = categories.findIndex((x) => x.slug === c.slug);
  const prev = categories[(idx - 1 + categories.length) % categories.length];
  const next = categories[(idx + 1) % categories.length];
  const cover = getPhotos(`${c.prefix}-01`).hero;

  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-ink text-bone">
        <section className="relative overflow-hidden">
          <Photo photo={cover} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink" />
          <div className="relative mx-auto max-w-[1500px] px-5 pt-20 pb-20 md:px-10 md:pt-32">
            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-bone/60">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-bone">
                    Library
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/categories" className="hover:text-bone">
                    Industries
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-bone">
                  {c.shortName}
                </li>
              </ol>
            </nav>
            <Reveal>
              <p className="mb-5 text-xs tracking-[0.2em] uppercase" style={{ color: c.accent }}>
                {c.tagline}
              </p>
              <h1 className="max-w-5xl font-display text-6xl leading-[0.9] md:text-8xl">{c.name}</h1>
              <p className="mt-8 max-w-2xl text-lg text-bone/70">{c.description}</p>
            </Reveal>
          </div>
        </section>

        <section aria-label={`${c.name} templates`} className="mx-auto max-w-[1500px] px-5 py-16 md:px-10">
          <TemplateGrid templates={getCards(c.slug)} categories={filterOptions} showFilters={false} />
        </section>

        <nav aria-label="Other industries" className="mx-auto grid max-w-[1500px] gap-px border-y border-white/10 bg-white/10 sm:grid-cols-2">
          <Link href={`/categories/${prev.slug}`} className="group bg-ink px-5 py-10 md:px-10">
            <span className="flex items-center gap-2 text-sm text-mist">
              <ArrowLeft className="size-4 transition group-hover:-translate-x-1" aria-hidden /> Previous industry
            </span>
            <span className="mt-2 block font-display text-3xl group-hover:text-signal md:text-4xl">{prev.name}</span>
          </Link>
          <Link href={`/categories/${next.slug}`} className="group bg-ink px-5 py-10 text-right md:px-10">
            <span className="flex items-center justify-end gap-2 text-sm text-mist">
              Next industry <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
            </span>
            <span className="mt-2 block font-display text-3xl group-hover:text-signal md:text-4xl">{next.name}</span>
          </Link>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
