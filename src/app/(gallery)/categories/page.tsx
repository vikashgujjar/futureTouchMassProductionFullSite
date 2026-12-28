import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/animations/Reveal";
import { categories } from "@/data/categories";
import { getTemplatesByCategory } from "@/data/templates";
import { getPhotos } from "@/lib/images";
import { pad2 } from "@/lib/utils";

export const metadata: Metadata = {
  title: "All industries",
  description: "Browse 12 local-business industries, each with 10 individually designed landing page templates.",
};

export default function CategoriesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-ink text-bone">
        <section className="mx-auto max-w-[1500px] px-5 pt-20 pb-12 md:px-10 md:pt-28">
          <Reveal>
            <p className="mb-4 text-xs tracking-[0.2em] text-mist uppercase">Industries</p>
            <h1 className="font-display text-6xl leading-[0.9] md:text-8xl">
              Twelve trades.
              <br />
              <span className="italic text-mist">One hundred and twenty websites.</span>
            </h1>
          </Reveal>
        </section>
        <ol className="mx-auto max-w-[1500px] px-5 pb-28 md:px-10">
          {categories.map((c, i) => {
            const list = getTemplatesByCategory(c.slug);
            const photos = [1, 4, 7].map((n) => getPhotos(`${c.prefix}-${pad2(n)}`).about);
            return (
              <li key={c.slug} className="border-t border-white/10 last:border-b">
                <Link href={`/categories/${c.slug}`} className="group grid items-center gap-6 py-10 md:grid-cols-12">
                  <span className="font-mono text-sm text-mist md:col-span-1">{pad2(i + 1)}</span>
                  <div className="md:col-span-5">
                    <h2 className="font-display text-4xl leading-none transition-colors group-hover:text-signal md:text-5xl">{c.name}</h2>
                    <p className="mt-3 max-w-md text-sm text-bone/60">{c.description}</p>
                  </div>
                  <div className="flex gap-3 md:col-span-5">
                    {photos.map((p, j) => (
                      <Photo
                        key={j}
                        photo={p}
                        sizes="160px"
                        frameClassName="aspect-[4/5] w-1/3 rounded-xl transition-transform duration-700 group-hover:-translate-y-1"
                      />
                    ))}
                  </div>
                  <span className="flex items-center gap-2 text-sm text-bone/70 md:col-span-1 md:justify-end">
                    {list.length}
                    <ArrowUpRight className="size-5 transition group-hover:rotate-45 group-hover:text-signal" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </main>
      <SiteFooter />
    </>
  );
}
