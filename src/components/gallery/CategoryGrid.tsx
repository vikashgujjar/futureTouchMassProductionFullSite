import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category, Photo as PhotoData } from "@/types/template";
import { Photo } from "@/components/ui/Photo";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { pad2 } from "@/lib/utils";

type Props = { items: { category: Category; cover: PhotoData; count: number }[] };

export function CategoryGrid({ items }: Props) {
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
      {items.map(({ category, cover, count }, i) => (
        <StaggerItem key={category.slug}>
          <Link
            href={`/categories/${category.slug}`}
            className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl bg-ink-3 p-6 text-bone"
          >
            <Photo
              photo={cover}
              sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
              frameClassName="absolute inset-0"
              className="scale-105 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 transition-opacity group-hover:opacity-90" />
            <div className="relative flex items-start justify-between">
              <span className="font-mono text-xs text-bone/70">{pad2(i + 1)}</span>
              <span className="grid size-10 place-items-center rounded-full bg-bone/10 backdrop-blur transition group-hover:bg-signal group-hover:text-ink">
                <ArrowUpRight className="size-5" aria-hidden />
              </span>
            </div>
            <div className="relative">
              <p className="mb-2 text-xs tracking-[0.18em] uppercase" style={{ color: category.accent }}>
                {count} templates
              </p>
              <h3 className="font-display text-3xl leading-none">{category.name}</h3>
              <p className="mt-2 text-sm text-bone/70">{category.tagline}</p>
            </div>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
