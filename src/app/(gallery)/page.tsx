import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { CategoryGrid } from "@/components/gallery/CategoryGrid";
import { TemplateGrid } from "@/components/gallery/TemplateGrid";
import { Reveal } from "@/components/animations/Reveal";
import { filterOptions, getCards, getCategoryCovers } from "@/lib/gallery";
import { getPhotoCount, getPhotos } from "@/lib/images";
import { templates } from "@/data/templates";

const principles = [
  { k: "01", t: "Art-directed, not re-skinned", d: "Every template has its own header, hero, section rhythm, footer, type pairing and motion language." },
  { k: "02", t: "Real photography", d: "Thousands of real photographs matched to each industry and section, never abstract filler." },
  { k: "03", t: "Server-first Next.js 16", d: "React Server Components by default, statically generated routes, lazy-loaded client islands." },
  { k: "04", t: "Built to convert", d: "Working navigation, forms, booking flows and CTAs tuned to how each trade wins customers." },
];

export default function Home() {
  const cards = getCards();
  const collage = ["beauty-salon-01", "restaurant-01", "gym-01", "boutique-01"].map((s) => getPhotos(s).tall);
  const photoCount = getPhotoCount();

  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-ink text-bone">
        <GalleryHero collage={collage} templateCount={templates.length} photoCount={photoCount} />

        <section aria-labelledby="industries" className="mx-auto max-w-[1500px] px-5 py-24 md:px-10 md:py-32">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="mb-4 text-xs tracking-[0.2em] text-mist uppercase">12 industries</p>
              <h2 id="industries" className="max-w-3xl font-display text-5xl leading-[0.95] md:text-7xl">
                Pick a trade. <span className="text-mist italic">Get ten points of view.</span>
              </h2>
            </Reveal>
            <Link href="/categories" className="group inline-flex items-center gap-2 text-sm text-bone/80 hover:text-signal">
              All industries <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden />
            </Link>
          </div>
          <CategoryGrid items={getCategoryCovers()} />
        </section>

        <section id="templates" aria-labelledby="library" className="mx-auto max-w-[1500px] px-5 pb-24 md:px-10 md:pb-32">
          <Reveal className="mb-12 border-t border-white/10 pt-16">
            <p className="mb-4 text-xs tracking-[0.2em] text-mist uppercase">The library</p>
            <h2 id="library" className="font-display text-5xl leading-[0.95] md:text-7xl">
              {templates.length} templates, <span className="italic text-signal">zero clones.</span>
            </h2>
          </Reveal>
          <TemplateGrid templates={cards} categories={filterOptions} />
        </section>

        <section id="approach" aria-labelledby="approach-h" className="border-t border-white/10 bg-ink-2">
          <div className="mx-auto grid max-w-[1500px] gap-16 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="mb-4 text-xs tracking-[0.2em] text-mist uppercase">Approach</p>
              <h2 id="approach-h" className="font-display text-5xl leading-[0.95] md:text-6xl">
                Designed the way an agency designs, <span className="italic">one client at a time.</span>
              </h2>
            </Reveal>
            <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-7">
              {principles.map((p, i) => (
                <Reveal key={p.k} delay={i * 0.08} className="bg-ink-2 p-8">
                  <span className="font-mono text-xs text-signal">{p.k}</span>
                  <h3 className="mt-6 text-xl font-medium">{p.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone/60">{p.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
