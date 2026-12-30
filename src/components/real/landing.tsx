import type { CSSProperties, ReactNode } from "react";
import { Check, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm, type Field } from "@/components/ui/ContactForm";
import type { Photo as PhotoData } from "@/types/template";
import { cn } from "@/lib/utils";

/*
 * The realistic landing-page kit: one-page business sites built the way real small businesses build them. A sticky
 * header with anchor links and one action, a photo hero, practical facts, priced services, the team, reviews,
 * questions and a contact block with a form. Each template gives its own colours, fonts, corners and wording through
 * `realLanding(config)`, so every template still looks like its own business.
 */

export type LTone = "bg" | "soft" | "white" | "dark" | "accent";

export interface LandingConfig {
  name: string;
  /** Small line beside or under the logo. */
  sub?: string;
  /** Anchor links, e.g. [{ label: "Services", href: "#services" }]. */
  links: { label: string; href: string }[];
  cta: string;
  ctaHref?: string;
  head: string;
  body: string;
  colors: { ac: string; acDark: string; ink: string; bg: string; soft: string; dark: string; onAc?: string };
  radius?: string;
  button?: string;
  phone: string;
  whatsapp?: boolean;
  address: string;
  hours: [string, string][];
  email?: string;
  legal: string;
  /** "light" (white bar) or "dark" header. */
  header?: "light" | "dark";
}

const wrap = "mx-auto max-w-6xl px-5 md:px-8";

export function realLanding(c: LandingConfig) {
  const tel = `tel:${c.phone.replace(/[^\d+]/g, "")}`;
  const wa = `https://wa.me/${c.phone.replace(/\D/g, "")}`;
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.name}, ${c.address}`)}`;
  const ctaHref = c.ctaHref ?? "#contact";
  const H = c.head;
  const vars = {
    "--ac": c.colors.ac, "--act": c.colors.onAc ? c.colors.ink : c.colors.ac, "--acd": c.colors.acDark, "--ink": c.colors.ink, "--bg": c.colors.bg, "--soft": c.colors.soft, "--dk": c.colors.dark,
    "--on": c.colors.onAc ?? "#ffffff", "--r": c.radius ?? "8px", "--rb": c.button ?? c.radius ?? "8px",
  } as CSSProperties;
  const tones: Record<LTone, string> = {
    bg: "bg-[var(--bg)] text-[var(--ink)]",
    soft: "bg-[var(--soft)] text-[var(--ink)]",
    white: "bg-white text-[var(--ink)]",
    dark: "bg-[var(--dk)] text-white",
    accent: "bg-[var(--ac)] text-[var(--on)]",
  };

  function Btn({ href, children, kind = "solid", className }: { href: string; children: ReactNode; kind?: "solid" | "outline" | "light" | "ghost"; className?: string }) {
    const k = {
      solid: "bg-[var(--ac)] text-[var(--on)] hover:bg-[var(--acd)]",
      outline: "border border-current/25 hover:border-current",
      light: "bg-white text-[var(--ink)] hover:bg-white/90",
      ghost: "border border-white/45 text-white hover:bg-white/10",
    }[kind];
    const ext = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return <a href={href} {...ext} className={cn("inline-flex items-center justify-center gap-2 rounded-[var(--rb)] px-6 py-3.5 text-[15px] font-semibold transition", k, className)}>{children}</a>;
  }

  function Root({ children }: { children: ReactNode }) {
    const dark = c.header === "dark";
    return (
      <div style={vars} className={cn(c.body, "bg-[var(--bg)] text-[var(--ink)]")}>
        <header className={cn("sticky top-0 z-40 border-b backdrop-blur", dark ? "border-white/10 bg-[var(--dk)]/95 text-white" : "border-[var(--ink)]/10 bg-white/95")}>
          <div className={cn(wrap, "flex items-center justify-between gap-4 py-3.5")}>
            <a href="#top" className="leading-none">
              <span className={cn(H, "block text-[26px] leading-none")}>{c.name}</span>
              {c.sub && <span className={cn("mt-1 block text-[11px]", dark ? "text-white/60" : "text-[var(--ink)]/55")}>{c.sub}</span>}
            </a>
            <nav aria-label="Primary" className="hidden items-center gap-7 text-[15px] md:flex">
              {c.links.map((l) => <a key={l.href} href={l.href} className={dark ? "text-white/75 hover:text-white" : "text-[var(--ink)]/75 hover:text-[var(--ink)]"}>{l.label}</a>)}
              <a href={tel} className={cn("flex items-center gap-1.5", dark ? "text-white/75 hover:text-white" : "text-[var(--ink)]/75 hover:text-[var(--ink)]")}><Phone className="size-4" aria-hidden />{c.phone}</a>
              <a href={ctaHref} className="rounded-[var(--rb)] bg-[var(--ac)] px-5 py-2.5 font-semibold text-[var(--on)] hover:bg-[var(--acd)]">{c.cta}</a>
            </nav>
            <MobileMenu
              links={[...c.links, { label: c.cta, href: ctaHref }]}
              variant="dropdown"
              buttonClassName={dark ? "text-white" : "text-[var(--ink)]"}
              panelClassName={cn("border-t", dark ? "border-white/10 bg-[var(--dk)] text-white" : "border-[var(--ink)]/10 bg-white text-[var(--ink)]")}
              linkClassName={cn(H, "text-2xl")}
              footer={<a href={c.whatsapp ? wa : tel} className="block rounded-[var(--rb)] bg-[var(--ac)] py-3 text-center font-semibold text-[var(--on)]">{c.whatsapp ? "WhatsApp us" : `Call ${c.phone}`}</a>}
            />
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-[var(--dk)] py-10 text-sm text-white/65">
          <div className={cn(wrap, "flex flex-col justify-between gap-4 md:flex-row md:items-center")}>
            <p><span className={cn(H, "text-2xl text-white")}>{c.name}</span><br />{c.address}</p>
            <p>{c.hours.map(([d, t]) => `${d}: ${t}`).join(" · ")}<br /><a href={tel} className="text-white hover:underline">{c.phone}</a>{c.email && <> · <a href={`mailto:${c.email}`} className="hover:text-white">{c.email}</a></>}</p>
            <p>© 2026 {c.legal}</p>
          </div>
        </footer>
      </div>
    );
  }

  function Section({ id, tone = "bg", children, narrow, className }: { id?: string; tone?: LTone; children: ReactNode; narrow?: boolean; className?: string }) {
    return <section id={id} className={cn(tones[tone], "scroll-mt-20 py-16 md:py-20", className)}><div className={cn(wrap, narrow && "max-w-3xl")}>{children}</div></section>;
  }

  function H2({ children, sub, center, light }: { children: ReactNode; sub?: ReactNode; center?: boolean; light?: boolean }) {
    return (
      <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
        <h2 className={cn(H, "text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.12]")}>{children}</h2>
        {sub && <p className={cn("mt-3 text-lg", light ? "text-white/75" : "text-[var(--ink)]/70")}>{sub}</p>}
      </div>
    );
  }

  function HeroFull({ kicker, title, text, photo, actions }: { kicker: string; title: ReactNode; text: ReactNode; photo: PhotoData; actions?: ReactNode }) {
    return (
      <section id="top" className="relative isolate overflow-hidden bg-[var(--dk)] text-white">
        <Photo photo={photo} priority sizes="100vw" frameClassName="absolute inset-0 -z-10" className="object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div className={cn(wrap, "py-24 md:py-36")}>
          <p className="text-[15px] font-medium text-white/85">{kicker}</p>
          <h1 className={cn(H, "mt-3 max-w-2xl text-[clamp(2.6rem,6.2vw,4.8rem)] leading-[1.03]")}>{title}</h1>
          <div className="mt-5 max-w-lg text-lg text-white/85">{text}</div>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </section>
    );
  }

  function HeroSplit({ kicker, title, text, photos, actions, tone = "bg" }: { kicker: string; title: ReactNode; text: ReactNode; photos: [PhotoData] | [PhotoData, PhotoData, PhotoData]; actions?: ReactNode; tone?: LTone }) {
    return (
      <section id="top" className={tones[tone]}>
        <div className={cn(wrap, "grid items-center gap-10 py-12 md:grid-cols-[1fr_1.1fr] md:py-16")}>
          <div>
            <p className="text-[15px] font-semibold text-[var(--act)]">{kicker}</p>
            <h1 className={cn(H, "mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[1.06]")}>{title}</h1>
            <div className="mt-5 max-w-md text-lg leading-relaxed opacity-80">{text}</div>
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {photos.length === 3 ? (
            <div className="grid grid-cols-[1.4fr_1fr] gap-3">
              <Photo photo={photos[0]} priority sizes="(min-width:768px) 32vw, 60vw" frameClassName="row-span-2 aspect-[3/4] rounded-[var(--r)]" />
              <Photo photo={photos[1]} sizes="(min-width:768px) 20vw, 40vw" frameClassName="aspect-square rounded-[var(--r)]" />
              <Photo photo={photos[2]} sizes="(min-width:768px) 20vw, 40vw" frameClassName="aspect-square rounded-[var(--r)]" />
            </div>
          ) : (
            <Photo photo={photos[0]} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-[var(--r)]" />
          )}
        </div>
      </section>
    );
  }

  /** Hours, address and phone in a row under the hero. */
  function Facts({ items }: { items?: [ReactNode, ReactNode][] }) {
    const list: [ReactNode, ReactNode, ReactNode][] = items
      ? items.map(([a, b]) => [<Check key="i" className="size-5 shrink-0 text-[var(--ac)]" aria-hidden />, a, b])
      : [
          [<Clock key="c" className="size-5 shrink-0 text-[var(--ac)]" aria-hidden />, c.hours[0][0], c.hours[0][1]],
          [<MapPin key="m" className="size-5 shrink-0 text-[var(--ac)]" aria-hidden />, "Find us", <a key="a" href={maps} target="_blank" rel="noopener noreferrer" className="hover:underline">{c.address.split(",").slice(0, 2).join(",")}</a>],
          [<Phone key="p" className="size-5 shrink-0 text-[var(--ac)]" aria-hidden />, "Call us", <a key="t" href={tel} className="hover:underline">{c.phone}</a>],
        ];
    return (
      <div className="border-b border-[var(--ink)]/10 bg-white">
        <div className={cn(wrap, "grid gap-4 py-5 sm:grid-cols-3")}>
          {list.map(([i, a, b], n) => <div key={n} className="flex items-start gap-3"><span className="mt-0.5">{i}</span><span><span className="block font-semibold">{a}</span><span className="text-sm text-[var(--ink)]/65">{b}</span></span></div>)}
        </div>
      </div>
    );
  }

  type Card = { title: ReactNode; text?: ReactNode; photo?: PhotoData; price?: ReactNode; meta?: ReactNode };
  function Cards({ items, cols = 3, aspect = "aspect-[4/3]" }: { items: Card[]; cols?: 2 | 3 | 4; aspect?: string }) {
    const grid = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
    return (
      <div className={cn("grid gap-6", grid)}>
        {items.map((it, i) => (
          <article key={i} className="flex flex-col overflow-hidden rounded-[var(--r)] bg-white shadow-[0_1px_3px_rgb(0_0_0/0.08)]">
            {it.photo && <Photo photo={it.photo} sizes={cols === 4 ? "(min-width:1024px) 25vw, 50vw" : "(min-width:1024px) 33vw, 50vw"} frameClassName={aspect} />}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-semibold">{it.title}</h3>
              {it.text && <p className="mt-1 flex-1 text-sm text-[var(--ink)]/70">{it.text}</p>}
              {(it.price || it.meta) && <p className="mt-4 flex justify-between gap-3 border-t border-[var(--ink)]/10 pt-3 text-sm"><span className="font-semibold">{it.price}</span><span className="text-[var(--ink)]/55">{it.meta}</span></p>}
            </div>
          </article>
        ))}
      </div>
    );
  }

  function PriceList({ title, items, note }: { title?: ReactNode; items: [ReactNode, ReactNode | undefined, ReactNode][]; note?: ReactNode }) {
    return (
      <div>
        {title && <h3 className={cn(H, "border-b-2 border-[var(--ac)] pb-2 text-2xl")}>{title}</h3>}
        <ul>{items.map(([n, d, p], i) => <li key={i} className="flex items-baseline gap-4 border-b border-dashed border-[var(--ink)]/15 py-3"><span className="min-w-0 flex-1"><span className="font-semibold">{n}</span>{d && <span className="ml-2 text-sm text-[var(--ink)]/55">{d}</span>}</span><span className="font-semibold whitespace-nowrap">{p}</span></li>)}</ul>
        {note && <p className="mt-3 text-sm text-[var(--ink)]/60">{note}</p>}
      </div>
    );
  }

  function Ticks({ items, cols, light }: { items: ReactNode[]; cols?: boolean; light?: boolean }) {
    return <ul className={cn("gap-3", cols ? "grid sm:grid-cols-2" : "space-y-2.5")}>{items.map((x, i) => <li key={i} className="flex gap-2.5"><Check className={cn("mt-1 size-4 shrink-0", light ? "text-white" : "text-[var(--ac)]")} aria-hidden /><span>{x}</span></li>)}</ul>;
  }

  function Split({ photo, children, flip }: { photo: PhotoData; children: ReactNode; flip?: boolean }) {
    return (
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <Photo photo={photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName={cn("aspect-[4/3] rounded-[var(--r)]", flip && "md:order-2")} />
        <div>{children}</div>
      </div>
    );
  }

  function Team({ items, round }: { items: { name: string; role: ReactNode; photo?: PhotoData }[]; round?: boolean }) {
    return (
      <div className={cn("grid gap-8", items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
        {items.map((t) => (
          <figure key={t.name} className={round ? "text-center" : "flex items-center gap-4 rounded-[var(--r)] bg-white p-3 shadow-[0_1px_3px_rgb(0_0_0/0.06)]"}>
            {t.photo ? (
              <Photo photo={t.photo} sizes={round ? "(min-width:640px) 30vw, 100vw" : "96px"} frameClassName={round ? "mx-auto aspect-square max-w-[240px] rounded-full" : "size-24 shrink-0 rounded-[var(--r)]"} />
            ) : (
              <span aria-hidden className={cn(H, "grid shrink-0 place-items-center bg-[var(--soft)] text-3xl text-[var(--ac)]", round ? "mx-auto aspect-square w-40 rounded-full" : "size-24 rounded-[var(--r)]")}>{t.name.replace(/^(Dr\.|Ustad)\s/, "").split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
            )}
            <figcaption className={round ? "mt-4" : ""}><span className="block text-lg font-semibold">{t.name}</span><span className="text-[var(--ink)]/60">{t.role}</span></figcaption>
          </figure>
        ))}
      </div>
    );
  }

  function Reviews({ items, light }: { items: [string, string][]; light?: boolean }) {
    return (
      <div className="grid gap-6 md:grid-cols-3">
        {items.map(([q, n]) => (
          <figure key={n} className={cn("rounded-[var(--r)] p-6", light ? "bg-white/[0.07]" : "bg-white shadow-[0_1px_3px_rgb(0_0_0/0.07)]")}>
            <p aria-hidden className="text-[#e0a526]">★★★★★</p>
            <blockquote className={cn("mt-3 leading-relaxed", light ? "text-white/85" : "text-[var(--ink)]/85")}>&ldquo;{q}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm font-semibold">{n}</figcaption>
          </figure>
        ))}
      </div>
    );
  }

  function Faq({ items }: { items: [string, string][] }) {
    return (
      <div className="divide-y divide-[var(--ink)]/10 border-y border-[var(--ink)]/10">
        {items.map(([q, a]) => (
          <details key={q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">{q}<span aria-hidden className="text-2xl text-[var(--ac)] transition group-open:rotate-45">+</span></summary>
            <p className="mt-2 leading-relaxed text-[var(--ink)]/70">{a}</p>
          </details>
        ))}
      </div>
    );
  }

  function Contact({ title, sub, fields, submit, success, note, tone = "white" }: { title: string; sub: string; fields: Field[]; submit: string; success: string; note?: ReactNode; tone?: LTone }) {
    const light = tone === "dark";
    return (
      <section id="contact" className={cn(tones[tone], "scroll-mt-20 py-16 md:py-20")}>
        <div className={cn(wrap, "grid gap-12 lg:grid-cols-[1fr_1.2fr]")}>
          <div>
            <H2 sub={sub} light={light}>{title}</H2>
            <ul className={cn("mt-8 space-y-5", light ? "text-white/85" : "")}>
              <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-[var(--ac)]" aria-hidden /><span>{c.hours.map(([d, t]) => <span key={d} className="block"><b className="font-semibold">{d}</b> · {t}</span>)}</span></li>
              <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-[var(--ac)]" aria-hidden /><span>{c.address}{note && <span className="block text-sm opacity-65">{note}</span>}<a href={maps} target="_blank" rel="noopener noreferrer" className="mt-1 block font-semibold text-[var(--ac)] underline underline-offset-4">Get directions</a></span></li>
              <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-[var(--ac)]" aria-hidden /><a href={tel} className="hover:underline">{c.phone}</a></li>
              {c.whatsapp && <li className="flex gap-3"><MessageCircle className="mt-0.5 size-5 shrink-0 text-[var(--ac)]" aria-hidden /><a href={wa} target="_blank" rel="noopener noreferrer" className="hover:underline">Message us on WhatsApp</a></li>}
            </ul>
          </div>
          <div className="rounded-[var(--r)] bg-white p-6 text-[var(--ink)] shadow-[0_1px_3px_rgb(0_0_0/0.08)] md:p-8">
            <ContactForm
              fields={fields}
              labelClassName="text-sm font-medium text-[var(--ink)]"
              inputClassName="rounded-[min(var(--r),8px)] border border-[var(--ink)]/20 bg-white px-3 py-2.5 text-[var(--ink)] focus:border-[var(--ac)]"
              buttonClassName="w-full rounded-[var(--rb)] bg-[var(--ac)] py-3.5 font-semibold text-[var(--on)] hover:bg-[var(--acd)]"
              submitLabel={submit}
              successTitle="Thank you!"
              successMessage={success}
              successClassName="text-[var(--ink)]"
            />
          </div>
        </div>
      </section>
    );
  }

  return { tel, wa, maps, ctaHref, Btn, Root, Section, H2, HeroFull, HeroSplit, Facts, Cards, PriceList, Ticks, Split, Team, Reviews, Faq, Contact };
}

export const nameFields: Field[] = [
  { name: "name", label: "Name", type: "text", required: true, half: true },
  { name: "phone", label: "Mobile number", type: "tel", required: true, half: true },
];
