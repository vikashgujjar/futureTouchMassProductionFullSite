import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import type { Photo as PhotoData } from "@/types/template";
import { Photo } from "@/components/ui/Photo";
import { CountUp, Float, SplitWords } from "@/components/animations/Motion";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { categories } from "@/data/categories";

type Props = { collage: PhotoData[]; templateCount: number; photoCount: number };

export function GalleryHero({ collage, templateCount, photoCount }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink text-bone grain">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 pt-16 pb-10 md:px-10 md:pt-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal variant="fade">
            <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs tracking-[0.18em] text-bone/70 uppercase">
              <span className="size-1.5 rounded-full bg-signal" /> Template library · Next.js 16
            </p>
          </Reveal>
          <h1 className="font-display text-[clamp(3.2rem,8.6vw,8.8rem)] leading-[0.88] tracking-[-0.02em] text-balance">
            <SplitWords text="Websites for the" />{" "}
            <SplitWords text="businesses" delay={0.2} wordClassName="italic text-signal" />{" "}
            <SplitWords text="that run our streets." delay={0.3} />
          </h1>
          <Reveal delay={0.5} className="mt-10 flex max-w-xl flex-col gap-8 sm:flex-row sm:items-end">
            <p className="text-lg leading-relaxed text-bone/70">
              {templateCount} landing pages for salons, plumbers, garages, gyms, boutiques, restaurants and more. Each
              one has its own art direction, typography, layout and photography.
            </p>
            <Link
              href="#templates"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-signal px-6 py-4 font-medium text-ink transition hover:bg-bone"
            >
              Explore all
              <ArrowDownRight className="size-5 transition-transform group-hover:rotate-[-45deg]" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="relative hidden h-[560px] lg:col-span-5 lg:block" aria-hidden>
          {collage.slice(0, 4).map((p, i) => {
            const pos = [
              "left-[8%] top-0 h-[300px] w-[230px] rotate-[-4deg]",
              "right-0 top-[60px] h-[260px] w-[220px] rotate-[5deg]",
              "left-0 bottom-[30px] h-[220px] w-[280px] rotate-[3deg]",
              "right-[12%] bottom-0 h-[250px] w-[200px] rotate-[-6deg]",
            ][i];
            return (
              <Float key={p.id || i} amplitude={8 + i * 3} duration={5 + i} className={`absolute ${pos}`}>
                <Reveal variant="scale" delay={0.3 + i * 0.12} className="h-full w-full">
                  <div className="h-full w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60">
                    <Photo photo={p} sizes="280px" priority={i < 2} frameClassName="h-full w-full" />
                  </div>
                </Reveal>
              </Float>
            );
          })}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-px border-y border-white/10 bg-white/10 md:grid-cols-4">
        {[
          { n: templateCount, l: "Unique templates" },
          { n: categories.length, l: "Industries" },
          { n: photoCount, l: "Real photographs", s: "+" },
          { n: 100, l: "Statically generated", s: "%" },
        ].map((s) => (
          <div key={s.l} className="bg-ink px-5 py-8 md:px-10">
            <CountUp to={s.n} suffix={s.s} className="font-display text-5xl md:text-6xl" />
            <p className="mt-1 text-sm text-mist">{s.l}</p>
          </div>
        ))}
      </div>

      <Marquee className="border-b border-white/10 py-5" speed={45}>
        {categories.map((c) => (
          <span key={c.slug} className="mx-8 flex items-center gap-8 font-display text-3xl italic text-bone/80">
            {c.name}
            <span className="size-2 rounded-full" style={{ background: c.accent }} />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
