import type { ReactNode } from "react";
import type { LegalSection } from "@/lib/legal";
import { cn } from "@/lib/utils";

type Classes = Partial<Record<"root" | "toc" | "tocTitle" | "tocLink" | "body" | "section" | "num" | "h2" | "p" | "ul" | "li", string>>;

/**
 * A long legal document: a sticky contents list beside numbered sections. Layout only; every website passes its own
 * classes (and optionally its own number style) so the document reads in that site's design.
 */
export function LegalArticle({
  sections,
  c = {},
  number = (i) => String(i + 1).padStart(2, "0"),
  tocTitle = "Contents",
  aside,
}: {
  sections: LegalSection[];
  c?: Classes;
  number?: (i: number) => ReactNode;
  tocTitle?: string;
  aside?: ReactNode;
}) {
  return (
    <div className={cn("grid gap-12 lg:grid-cols-[minmax(14rem,18rem)_1fr] lg:gap-20", c.root)}>
      <nav aria-label={tocTitle} className={cn("self-start lg:sticky lg:top-28", c.toc)}>
        <p className={c.tocTitle}>{tocTitle}</p>
        <ol className="mt-4 space-y-2">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={cn("flex gap-3", c.tocLink)}>
                <span aria-hidden>{number(i)}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
        {aside}
      </nav>
      <div className={cn("max-w-3xl", c.body)}>
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className={c.section}>
            <h2 className={c.h2}>
              <span className={c.num}>{number(i)}</span> {s.title}
            </h2>
            {s.body.map((b, k) =>
              typeof b === "string" ? (
                <p key={k} className={c.p}>
                  {b}
                </p>
              ) : (
                <ul key={k} className={c.ul}>
                  {b.list.map((x) => (
                    <li key={x} className={c.li}>
                      {x}
                    </li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
