import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Photo as PhotoData, TemplateMeta } from "@/types/template";
import { Photo } from "@/components/ui/Photo";
import { isLight, pad2 } from "@/lib/utils";

export type CardData = TemplateMeta & { thumb: PhotoData; categoryName: string; built: boolean; website: boolean };

export function TemplateCard({ t, priority }: { t: CardData; priority?: boolean }) {
  const [bg, accent] = t.palette;
  const body = (
    <>
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-3">
        {/* browser chrome */}
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-ink-2 px-3 py-2">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="ml-2 truncate font-mono text-[10px] text-mist">/{t.slug}</span>
        </div>
        <div className="relative aspect-[16/11]">
          <Photo
            photo={t.thumb}
            sizes="(min-width:1280px) 30vw, (min-width:768px) 45vw, 100vw"
            priority={priority}
            frameClassName="absolute inset-0"
            className="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${bg}ee)` }} />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
            <p className="max-w-[75%] text-xl leading-tight font-semibold" style={{ color: isLight(bg) ? "#111" : "#fff" }}>
              {t.business}
            </p>
            <div className="flex -space-x-1.5" aria-label="Colour palette">
              {t.palette.map((c) => (
                <span key={c} className="size-5 rounded-full border border-black/20" style={{ background: c }} />
              ))}
            </div>
          </div>
          {t.built ? (
            <span className="absolute top-3 right-3 inline-flex translate-y-2 items-center gap-1 rounded-full bg-signal px-3 py-1.5 text-xs font-semibold text-ink opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
              Live preview <ArrowUpRight className="size-3.5" aria-hidden />
            </span>
          ) : (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1.5 text-xs text-bone backdrop-blur">
              <Clock className="size-3.5" aria-hidden /> In production
            </span>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.14em] text-mist uppercase">
            {t.categoryName} · {pad2(t.number)}
          </p>
          <h3 className="mt-1 font-display text-2xl text-bone">{t.style}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-bone/60">{t.description}</p>
        </div>
        <span className="mt-1 size-3 shrink-0 rounded-full" style={{ background: accent }} aria-hidden />
      </div>
      <p className="mt-3 font-mono text-[11px] text-mist">{t.fonts}</p>
    </>
  );

  return t.built ? (
    <div className="relative">
      <Link href={`/templates/${t.slug}`} className="group block" aria-label={`Landing page preview: ${t.business} – ${t.style}`}>
        {body}
      </Link>
      {t.website && (
        <Link
          href={`/sites/${t.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-signal/40 px-3.5 py-1.5 text-xs font-semibold text-signal transition hover:bg-signal hover:text-ink"
        >
          Full 8-page website <ArrowUpRight className="size-3.5" aria-hidden />
        </Link>
      )}
    </div>
  ) : (
    <div className="group block opacity-80">{body}</div>
  );
}
