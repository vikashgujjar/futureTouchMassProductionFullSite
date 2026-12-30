import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm, type Field } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import type { LegalSection } from "@/lib/legal";
import type { SitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";
import { cn } from "@/lib/utils";
import { Menu, type NavLink } from "./Menu";
import { Faq } from "./Faq";

/*
 * The realistic website kit. Every website builds its pages from these parts, the way real small-business sites are
 * built: a top bar with hours and phone, a sticky header with one booking button, photo banners with a breadcrumb,
 * price lists, hours tables, review cards, a booking form, a four-column footer. Each site gives its own colours,
 * fonts, corner radius, header layout and wording through `realSite(config)`, so no two sites look the same.
 */

export type Tone = "bg" | "soft" | "white" | "dark" | "accent";

export interface RealConfig {
  to: SitePaths;
  info: SiteInfo;
  /** Logo text, and the small line under it. */
  name: string;
  sub?: string;
  /** Nav links: services, about, faq, contact (in that order). */
  links: NavLink[];
  /** Header button label, e.g. "Book a table". */
  cta: string;
  ctaHref?: string;
  /** Heading class, e.g. "font-playfair" or "font-oswald font-semibold uppercase". */
  head: string;
  colors: { ac: string; acDark: string; ink: string; bg: string; soft: string; dark: string; onAc?: string };
  /** Corner radius for cards, and for buttons. */
  radius?: string;
  button?: string;
  /** Left part of the top bar. */
  top: string;
  /** Show WhatsApp links (mobile numbers). */
  whatsapp?: boolean;
  /** "bar": logo left, links right. "center": logo centred above the links. "dark": dark header. */
  header?: "bar" | "center" | "dark";
  /** One or two sentences for the footer. */
  about: string;
  /** Extra line under the address (floor, landmark, parking). */
  where?: string;
  year?: number;
}

const wrap = "mx-auto max-w-[1200px] px-5 md:px-8";

export function realSite(c: RealConfig) {
  const { to, info } = c;
  const tel = `tel:${info.phone.replace(/[^\d+]/g, "")}`;
  const wa = `https://wa.me/${info.phone.replace(/\D/g, "")}`;
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${info.business}, ${info.address}`)}`;
  const ctaHref = c.ctaHref ?? `${to.contact}#book`;
  const nav: NavLink[] = [{ label: "Home", href: to.home, key: "home" }, ...c.links];
  const vars = {
    "--ac": c.colors.ac,
    "--acd": c.colors.acDark,
    "--ink": c.colors.ink,
    "--bg": c.colors.bg,
    "--soft": c.colors.soft,
    "--dk": c.colors.dark,
    "--on": c.colors.onAc ?? "#ffffff",
    "--r": c.radius ?? "6px",
    "--rb": c.button ?? c.radius ?? "6px",
  } as CSSProperties;
  const H = c.head;
  const tones: Record<Tone, string> = {
    bg: "bg-[var(--bg)] text-[var(--ink)]",
    soft: "bg-[var(--soft)] text-[var(--ink)]",
    white: "bg-white text-[var(--ink)]",
    dark: "bg-[var(--dk)] text-white",
    accent: "bg-[var(--ac)] text-[var(--on)]",
  };

  /* ── small parts ── */

  function Btn({ href, children, kind = "solid", className, external }: { href: string; children: ReactNode; kind?: "solid" | "outline" | "light" | "ghost"; className?: string; external?: boolean }) {
    const k = {
      solid: "bg-[var(--ac)] text-[var(--on)] hover:bg-[var(--acd)]",
      outline: "border border-current/25 hover:border-current",
      light: "bg-white text-[var(--ink)] hover:bg-white/90",
      ghost: "border border-white/40 text-white hover:bg-white/10",
    }[kind];
    const cls = cn("inline-flex items-center justify-center gap-2 rounded-[var(--rb)] px-6 py-3.5 text-[15px] font-semibold transition", k, className);
    if (external || href.startsWith("http") || href.startsWith("tel:")) return <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
    return <Link href={href} className={cls}>{children}</Link>;
  }

  function Logo({ light }: { light?: boolean }) {
    return (
      <Link href={to.home} className="leading-none" aria-label={`${info.business}, home`}>
        <span className={cn(H, "block text-[26px] leading-none", light ? "text-white" : "text-[var(--ink)]")}>{c.name}</span>
        {c.sub && <span className={cn("mt-1 block text-[11px] tracking-[0.08em]", light ? "text-white/60" : "text-[var(--ink)]/55")}>{c.sub}</span>}
      </Link>
    );
  }

  function Header({ current }: { current: PageKey }) {
    const active = current === "service" ? "services" : current;
    const dark = c.header === "dark";
    const links = (
      <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
        {nav.map((l) => (
          <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={cn("py-2 text-[15px] transition", l.key === active ? "font-semibold text-[var(--ac)]" : dark ? "text-white/75 hover:text-white" : "text-[var(--ink)]/75 hover:text-[var(--ink)]")}>{l.label}</Link>
        ))}
      </nav>
    );
    const menu = (
      <Menu
        id={`${info.business.replace(/\W/g, "").toLowerCase()}-menu`}
        links={nav}
        current={active}
        button={<span aria-hidden className="flex flex-col gap-[5px]">{[0, 1, 2].map((i) => <span key={i} className={cn("block h-0.5 w-6", dark ? "bg-white" : "bg-[var(--ink)]")} />)}</span>}
        buttonClassName={cn("lg:hidden grid size-11 place-items-center rounded-[var(--rb)] border", dark ? "border-white/25" : "border-[var(--ink)]/15")}
        panelClassName="bg-white p-6 text-[var(--ink)]"
        top={<Logo />}
        closeClassName="rounded-[var(--rb)] border border-[var(--ink)]/20 px-4 py-2 text-sm"
        linkClassName="block border-b border-[var(--ink)]/10 py-4 text-xl"
        currentClassName="font-semibold text-[var(--ac)]"
        bottom={<div className="grid grid-cols-2 gap-3"><a href={tel} className="rounded-[var(--rb)] bg-[var(--ac)] py-3.5 text-center font-semibold text-[var(--on)]">Call</a>{c.whatsapp ? <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-[var(--rb)] border border-[var(--ink)]/20 py-3.5 text-center font-semibold">WhatsApp</a> : <Link href={ctaHref} className="rounded-[var(--rb)] border border-[var(--ink)]/20 py-3.5 text-center font-semibold">{c.cta}</Link>}</div>}
      />
    );
    const button = <Link href={ctaHref} className="hidden rounded-[var(--rb)] bg-[var(--ac)] px-5 py-2.5 text-[15px] font-semibold text-[var(--on)] transition hover:bg-[var(--acd)] sm:inline-block">{c.cta}</Link>;
    return (
      <header className="sh">
        <div className="hidden bg-[var(--dk)] text-[13px] text-white/80 md:block">
          <div className={cn(wrap, "flex h-9 items-center justify-between gap-6")}>
            <span className="flex items-center gap-2 truncate"><Clock className="size-3.5 shrink-0" aria-hidden /> {c.top}</span>
            <span className="flex shrink-0 items-center gap-5">
              {c.whatsapp && <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white"><MessageCircle className="size-3.5" aria-hidden /> WhatsApp</a>}
              <a href={tel} className="flex items-center gap-1.5 hover:text-white"><Phone className="size-3.5" aria-hidden /> {info.phone}</a>
            </span>
          </div>
        </div>
        {c.header === "center" ? (
          <div className="border-b border-[var(--ink)]/10 bg-white">
            <div className={cn(wrap, "flex items-center justify-between gap-4 py-4 lg:flex-col lg:gap-1 lg:pt-5 lg:pb-1")}>
              <Logo />
              <div className="flex items-center gap-2 lg:hidden">{button}{menu}</div>
              <div className="hidden w-full items-center justify-center gap-8 lg:flex">{links}<span className="ml-2">{button}</span></div>
            </div>
          </div>
        ) : (
          <div className={cn("border-b", dark ? "border-white/10 bg-[var(--dk)]" : "border-[var(--ink)]/10 bg-white")}>
            <div className={cn(wrap, "flex h-[76px] items-center justify-between gap-4")}>
              <Logo light={dark} />
              {links}
              <div className="flex items-center gap-2">{button}{menu}</div>
            </div>
          </div>
        )}
      </header>
    );
  }

  function Footer() {
    return (
      <footer className="bg-[var(--dk)] text-white/70">
        <div className={cn(wrap, "grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4")}>
          <div><Logo light /><p className="mt-5 text-sm leading-relaxed">{c.about}</p></div>
          <div>
            <p className="font-semibold text-white">Address</p>
            <p className="mt-3 text-sm leading-relaxed">{info.address}</p>
            {c.where && <p className="mt-1 text-sm">{c.where}</p>}
            <a href={maps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-white underline underline-offset-4">Get directions</a>
          </div>
          <div>
            <p className="font-semibold text-white">Opening hours</p>
            <dl className="mt-3 space-y-1 text-sm">{info.hours.map(([k, v]) => <div key={k}><dt className="inline">{k}: </dt><dd className="inline text-white">{v}</dd></div>)}</dl>
            <a href={tel} className="mt-3 block text-sm text-white">{info.phone}</a>
            <a href={`mailto:${info.email}`} className="block text-sm break-all">{info.email}</a>
          </div>
          <nav aria-label="Footer">
            <p className="font-semibold text-white">Pages</p>
            <ul className="mt-3 space-y-1.5 text-sm">{[...nav, { label: "Privacy policy", href: to.privacy, key: "privacy" }, { label: "Terms & conditions", href: to.terms, key: "terms" }].map((l) => <li key={l.key}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}</ul>
          </nav>
        </div>
        <div className="border-t border-white/10"><p className={cn(wrap, "py-5 text-xs text-white/50")}>© {c.year ?? 2026} {info.legalName}. All rights reserved.</p></div>
      </footer>
    );
  }

  function Page({ current, children }: { current: PageKey; children: ReactNode }) {
    return (
      <div style={vars} className="bg-[var(--bg)] text-[var(--ink)]">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Header current={current} />
        <main id="main" className="overflow-x-clip">{children}</main>
        <Footer />
      </div>
    );
  }

  function Section({ tone = "bg", id, children, className, narrow }: { tone?: Tone; id?: string; children: ReactNode; className?: string; narrow?: boolean }) {
    return <section id={id} className={cn(tones[tone], "py-16 md:py-24", className)}><div className={cn(wrap, narrow && "max-w-[880px]")}>{children}</div></section>;
  }

  function H2({ children, sub, center, light, more }: { children: ReactNode; sub?: ReactNode; center?: boolean; light?: boolean; more?: [string, string] }) {
    return (
      <div className={cn("flex flex-wrap items-end justify-between gap-4", center && "justify-center text-center")}>
        <div className={cn("max-w-2xl", center && "mx-auto")}>
          <h2 className={cn(H, "text-[clamp(1.85rem,3.5vw,2.7rem)] leading-[1.12]")}>{children}</h2>
          {sub && <p className={cn("mt-3 text-lg", light ? "text-white/75" : "text-[var(--ink)]/70")}>{sub}</p>}
        </div>
        {more && <Link href={more[1]} className={cn("inline-flex items-center gap-2 font-semibold hover:underline", light ? "text-white" : "text-[var(--ac)]")}>{more[0]} <ArrowRight className="size-4" aria-hidden /></Link>}
      </div>
    );
  }

  function H3({ children, className }: { children: ReactNode; className?: string }) {
    return <h3 className={cn(H, "text-2xl leading-tight", className)}>{children}</h3>;
  }

  function Banner({ title, crumb, photo, children }: { title: ReactNode; crumb: [string, string?][]; photo: PhotoData; children?: ReactNode }) {
    return (
      <section className="relative isolate bg-[var(--dk)] text-white">
        <Photo photo={photo} alt="" priority sizes="100vw" frameClassName="absolute inset-0 -z-10" className="opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/50 to-transparent" />
        <div className={cn(wrap, "py-14 md:py-20")}>
          <nav aria-label="Breadcrumb" className="text-sm text-white/75">
            <Link href={to.home} className="hover:text-white">Home</Link>
            {crumb.map(([label, href]) => <span key={label}> / {href ? <Link href={href} className="hover:text-white">{label}</Link> : <span className="text-white">{label}</span>}</span>)}
          </nav>
          <h1 className={cn(H, "mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.08]")}>{title}</h1>
          {children}
        </div>
      </section>
    );
  }

  /** Hero with text beside a photo (or a pair of photos). */
  function HeroSplit({ kicker, title, text, photo, photo2, actions, note, tone = "soft", flip }: { kicker: string; title: ReactNode; text: ReactNode; photo: PhotoData; photo2?: PhotoData; actions?: ReactNode; note?: ReactNode; tone?: Tone; flip?: boolean }) {
    return (
      <section className={tones[tone]}>
        <div className={cn(wrap, "grid items-center gap-10 py-12 md:grid-cols-2 md:py-16")}>
          <div className={cn(flip && "md:order-2")}>
            <p className="text-[15px] font-semibold text-[var(--ac)]">{kicker}</p>
            <h1 className={cn(H, "mt-3 text-[clamp(2.4rem,5.2vw,3.9rem)] leading-[1.06]")}>{title}</h1>
            <div className="mt-5 max-w-lg text-lg leading-relaxed opacity-80">{text}</div>
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
            {note && <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm opacity-65">{note}</div>}
          </div>
          {photo2 ? (
            <div className="grid grid-cols-[1.35fr_1fr] gap-3">
              <Photo photo={photo} priority sizes="(min-width:768px) 30vw, 60vw" frameClassName="aspect-[3/4] rounded-[var(--r)]" />
              <Photo photo={photo2} sizes="(min-width:768px) 20vw, 40vw" frameClassName="mt-12 aspect-[3/4] rounded-[var(--r)]" />
            </div>
          ) : (
            <Photo photo={photo} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-[var(--r)] md:aspect-[5/4]" />
          )}
        </div>
      </section>
    );
  }

  /** Full-width photo hero with text over a dark gradient. */
  function HeroFull({ kicker, title, text, photo, actions, center }: { kicker: string; title: ReactNode; text: ReactNode; photo: PhotoData; actions?: ReactNode; center?: boolean }) {
    return (
      <section className="relative isolate bg-[var(--dk)] text-white">
        <Photo photo={photo} priority sizes="100vw" frameClassName="absolute inset-0 -z-10" className="opacity-60" />
        <div className={cn("absolute inset-0 -z-10", center ? "bg-black/45" : "bg-gradient-to-r from-black/80 via-black/45 to-transparent")} />
        <div className={cn(wrap, "py-24 md:py-36", center && "text-center")}>
          <p className="font-semibold text-white/85">{kicker}</p>
          <h1 className={cn(H, "mt-3 max-w-2xl text-[clamp(2.6rem,6.5vw,4.8rem)] leading-[1.03]", center && "mx-auto max-w-3xl")}>{title}</h1>
          <div className={cn("mt-5 max-w-xl text-lg text-white/85", center && "mx-auto")}>{text}</div>
          {actions && <div className={cn("mt-8 flex flex-wrap gap-3", center && "justify-center")}>{actions}</div>}
        </div>
      </section>
    );
  }

  /** The row of practical facts under a hero. */
  function Strip({ items }: { items: [ReactNode, ReactNode][] }) {
    return (
      <div className="border-b border-[var(--ink)]/10 bg-white">
        <div className={cn(wrap, "grid sm:grid-cols-3 sm:divide-x sm:divide-[var(--ink)]/10")}>
          {items.map(([a, b], i) => <div key={i} className="py-5 sm:px-6 sm:first:pl-0"><p className="font-semibold">{a}</p><p className="text-sm text-[var(--ink)]/60">{b}</p></div>)}
        </div>
      </div>
    );
  }

  function Ticks({ items, cols, light }: { items: ReactNode[]; cols?: boolean; light?: boolean }) {
    return <ul className={cn("gap-3", cols ? "grid sm:grid-cols-2" : "space-y-2.5")}>{items.map((x, i) => <li key={i} className="flex gap-2.5"><Check className={cn("mt-1 size-4 shrink-0", light ? "text-white" : "text-[var(--ac)]")} aria-hidden /><span>{x}</span></li>)}</ul>;
  }

  function Prose({ children, className }: { children: ReactNode; className?: string }) {
    return <div className={cn("space-y-4 text-lg leading-relaxed text-[var(--ink)]/80", className)}>{children}</div>;
  }

  function Split({ photo, children, flip, square }: { photo: PhotoData; children: ReactNode; flip?: boolean; square?: boolean }) {
    return (
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <Photo photo={photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName={cn("rounded-[var(--r)]", square ? "aspect-square" : "aspect-[4/3]", flip && "md:order-2")} />
        <div>{children}</div>
      </div>
    );
  }

  type Card = { title: ReactNode; text?: ReactNode; photo?: PhotoData; href?: string; kicker?: ReactNode; meta?: ReactNode; extra?: ReactNode };
  function Cards({ items, cols = 3, aspect = "aspect-[3/2]", plain }: { items: Card[]; cols?: 2 | 3 | 4; aspect?: string; plain?: boolean }) {
    const grid = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
    return (
      <div className={cn("grid gap-6", grid)}>
        {items.map((it, i) => {
          const body = (
            <>
              {it.photo && <Photo photo={it.photo} sizes={cols === 4 ? "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"} frameClassName={cn(aspect, plain && "rounded-[var(--r)]")} className="transition duration-500 group-hover:scale-[1.03]" />}
              <div className={cn("flex flex-1 flex-col", plain ? "pt-4" : "p-5")}>
                {it.kicker && <p className="text-sm text-[var(--ink)]/55">{it.kicker}</p>}
                <p className={cn("text-lg font-semibold", it.href && "group-hover:text-[var(--ac)]")}>{it.title}</p>
                {it.text && <p className="mt-1.5 flex-1 text-[var(--ink)]/70">{it.text}</p>}
                {it.extra}
                {it.meta && <div className={cn("mt-4 flex items-center justify-between gap-3 text-sm", !plain && "border-t border-[var(--ink)]/10 pt-4")}>{it.meta}{it.href && <span className="inline-flex items-center gap-1 font-semibold text-[var(--ac)]">Details <ArrowRight className="size-4" aria-hidden /></span>}</div>}
              </div>
            </>
          );
          const cls = cn("group flex flex-col overflow-hidden", !plain && "rounded-[var(--r)] border border-[var(--ink)]/10 bg-white transition hover:shadow-[0_8px_28px_rgb(0_0_0/0.08)]");
          return it.href ? <Link key={i} href={it.href} className={cls}>{body}</Link> : <div key={i} className={cls}>{body}</div>;
        })}
      </div>
    );
  }

  function PriceList({ title, items, note }: { title?: ReactNode; items: [ReactNode, ReactNode | undefined, ReactNode][]; note?: ReactNode }) {
    return (
      <div>
        {title && <H3 className="border-b-2 border-[var(--ac)] pb-2">{title}</H3>}
        <ul>
          {items.map(([n, d, p], i) => (
            <li key={i} className="flex items-baseline gap-4 border-b border-[var(--ink)]/10 py-3.5">
              <span className="min-w-0 flex-1"><span className="font-semibold">{n}</span>{d && <span className="block text-sm text-[var(--ink)]/60">{d}</span>}</span>
              <span className="font-semibold whitespace-nowrap">{p}</span>
            </li>
          ))}
        </ul>
        {note && <p className="mt-3 text-sm text-[var(--ink)]/60">{note}</p>}
      </div>
    );
  }

  function Table({ head, rows, min = "min-w-[520px]" }: { head: string[]; rows: ReactNode[][]; min?: string }) {
    return (
      <div className="overflow-x-auto rounded-[var(--r)] border border-[var(--ink)]/12 bg-white">
        <table className={cn("w-full text-left", min)}>
          <thead className="bg-[var(--soft)] text-sm"><tr>{head.map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-[var(--ink)]/10">{r.map((cell, j) => <td key={j} className={cn("px-5 py-3.5", j === 0 ? "font-semibold" : "text-[var(--ink)]/75")}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }

  function Steps({ items, light }: { items: [ReactNode, ReactNode][]; light?: boolean }) {
    return (
      <ol className={cn("grid gap-6", items.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4")}>
        {items.map(([t, x], i) => (
          <li key={i} className={cn("rounded-[var(--r)] p-6", light ? "bg-white/[0.07]" : "border border-[var(--ink)]/10 bg-white")}>
            <p className={cn("text-sm font-semibold", light ? "text-white/70" : "text-[var(--ac)]")}>Step {i + 1}</p>
            <p className="mt-2 text-lg font-semibold">{t}</p>
            <p className={cn("mt-2", light ? "text-white/75" : "text-[var(--ink)]/70")}>{x}</p>
          </li>
        ))}
      </ol>
    );
  }

  function Reviews({ items, light }: { items: [string, string, string?][]; light?: boolean }) {
    return (
      <div className={cn("grid gap-6", items.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2")}>
        {items.map(([q, n, m]) => (
          <figure key={n} className={cn("rounded-[var(--r)] p-6", light ? "bg-white/[0.07]" : "border border-[var(--ink)]/10 bg-white")}>
            <p aria-hidden className="text-sm tracking-[0.15em] text-[#e0a526]">★★★★★</p>
            <blockquote className={cn("mt-3 leading-relaxed", light ? "text-white/85" : "text-[var(--ink)]/85")}>&ldquo;{q}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm"><span className="font-semibold">{n}</span>{m && <span className={light ? "text-white/60" : "text-[var(--ink)]/55"}> · {m}</span>}</figcaption>
          </figure>
        ))}
      </div>
    );
  }

  function Team({ items, round }: { items: { name: string; role: ReactNode; photo?: PhotoData; text?: ReactNode }[]; round?: boolean }) {
    return (
      <div className={cn("grid gap-8", items.length === 2 ? "sm:grid-cols-2" : items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3")}>
        {items.map((t) => (
          <figure key={t.name} className={round ? "text-center" : ""}>
            {t.photo ? (
              <Photo photo={t.photo} sizes="(min-width:640px) 30vw, 100vw" frameClassName={round ? "mx-auto aspect-square max-w-[260px] rounded-full" : "aspect-[4/5] rounded-[var(--r)]"} />
            ) : (
              <span aria-hidden className={cn(H, "grid aspect-[4/5] place-items-center rounded-[var(--r)] bg-[var(--soft)] text-5xl text-[var(--ac)]", round && "mx-auto aspect-square max-w-[260px] rounded-full")}>{t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
            )}
            <figcaption className="mt-4"><span className="block text-lg font-semibold">{t.name}</span><span className="text-[var(--ink)]/60">{t.role}</span>{t.text && <span className="mt-2 block text-sm text-[var(--ink)]/70">{t.text}</span>}</figcaption>
          </figure>
        ))}
      </div>
    );
  }

  function Gallery({ photos }: { photos: PhotoData[] }) {
    return <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{photos.map((p, i) => <Photo key={i} photo={p} sizes="(min-width:768px) 25vw, 50vw" frameClassName="aspect-square rounded-[var(--r)]" />)}</div>;
  }

  function Facts({ items, light }: { items: [ReactNode, ReactNode][]; light?: boolean }) {
    return <dl className={cn("grid grid-cols-2 gap-6 sm:grid-cols-4")}>{items.map(([a, b], i) => <div key={i}><dt className={cn(H, "text-3xl", light ? "text-white" : "text-[var(--ac)]")}>{a}</dt><dd className={cn("mt-1 text-sm", light ? "text-white/70" : "text-[var(--ink)]/65")}>{b}</dd></div>)}</dl>;
  }

  function Hours({ className }: { className?: string }) {
    return <dl className={cn("divide-y divide-[var(--ink)]/10", className)}>{info.hours.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-[var(--ink)]/70">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}</dl>;
  }

  function Questions({ name, items }: { name: string; items: readonly (readonly [string, string])[] }) {
    return (
      <Faq
        name={name}
        items={items}
        className="divide-y divide-[var(--ink)]/10 rounded-[var(--r)] border border-[var(--ink)]/12 bg-white"
        itemClassName="px-5"
        summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-4 text-[17px] font-semibold"
        answerClassName="pb-5 leading-relaxed text-[var(--ink)]/75"
        icon={<span aria-hidden className="text-2xl leading-none text-[var(--ac)] transition group-open:rotate-45">+</span>}
      />
    );
  }

  function FaqGroups({ groups }: { groups: [string, readonly (readonly [string, string])[]][] }) {
    return (
      <div className="space-y-12">
        {groups.map(([g, items], i) => <div key={g}><H3>{g}</H3><div className="mt-4"><Questions name={`faq-${i}`} items={items} /></div></div>)}
        <p className="text-[var(--ink)]/75">Still have a question? Call <a href={tel} className="font-semibold text-[var(--ac)]">{info.phone}</a>{c.whatsapp && <> or <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--ac)]">message us on WhatsApp</a></>}.</p>
      </div>
    );
  }

  /** The booking or enquiry section: hours and contact on one side, the form on the other. */
  function Book({ title, sub, fields, submit, success, tone = "soft", side }: { title: string; sub: string; fields: Field[]; submit: string; success: string; tone?: Tone; side?: ReactNode }) {
    const light = tone === "dark" || tone === "accent";
    return (
      <section id="book" className={cn(tones[tone], "scroll-mt-28 py-16 md:py-20")}>
        <div className={cn(wrap, "grid gap-10 lg:grid-cols-12")}>
          <div className="lg:col-span-5">
            <H2 sub={sub} light={light}>{title}</H2>
            <div className={cn("mt-8 rounded-[var(--r)] p-6", light ? "bg-white/[0.07]" : "bg-white")}>
              {side ?? (
                <>
                  <p className="font-semibold">Opening hours</p>
                  <dl className={cn("mt-2 divide-y", light ? "divide-white/10" : "divide-[var(--ink)]/10")}>{info.hours.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className={light ? "text-white/70" : "text-[var(--ink)]/70"}>{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}</dl>
                </>
              )}
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={tel} className={cn("flex items-center gap-2 rounded-[var(--rb)] px-5 py-2.5 font-semibold", light ? "bg-white text-[var(--ink)]" : "bg-[var(--ac)] text-[var(--on)]")}><Phone className="size-4" aria-hidden /> {info.phone}</a>
                {c.whatsapp && <a href={wa} target="_blank" rel="noopener noreferrer" className={cn("flex items-center gap-2 rounded-[var(--rb)] border px-5 py-2.5 font-semibold", light ? "border-white/30" : "border-[var(--ink)]/20")}><MessageCircle className="size-4" aria-hidden /> WhatsApp</a>}
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-[var(--r)] bg-white p-6 text-[var(--ink)] shadow-[0_1px_3px_rgb(0_0_0/0.08)] md:p-8">
              <ContactForm
                fields={fields}
                submitLabel={submit}
                successTitle="Thank you!"
                successMessage={success}
                labelClassName="text-sm font-medium text-[var(--ink)]/80"
                inputClassName="mt-1 w-full rounded-[min(var(--r),8px)] border border-[var(--ink)]/20 bg-white px-3 py-2.5 outline-none transition focus:border-[var(--ac)] focus:ring-2 focus:ring-[var(--ac)]/15"
                buttonClassName="w-full rounded-[var(--rb)] bg-[var(--ac)] px-6 py-3.5 font-semibold text-[var(--on)] transition hover:bg-[var(--acd)]"
                successClassName="p-8 text-center [&_h3]:text-3xl"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  /** Address, phone and hours as three cards (contact page). */
  function ContactCards({ note, extra }: { note?: ReactNode; extra?: ReactNode }) {
    const card = "rounded-[var(--r)] border border-[var(--ink)]/10 bg-white p-6";
    return (
      <div className="grid gap-6 md:grid-cols-3">
        <div className={card}><MapPin className="size-5 text-[var(--ac)]" aria-hidden /><p className="mt-3 font-semibold">Address</p><p className="mt-1 text-[var(--ink)]/75">{info.address}</p>{note && <p className="mt-2 text-sm text-[var(--ink)]/60">{note}</p>}<a href={maps} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-[var(--ac)] underline underline-offset-4">Open in Google Maps</a></div>
        <div className={card}><Phone className="size-5 text-[var(--ac)]" aria-hidden /><p className="mt-3 font-semibold">Phone{c.whatsapp ? ", WhatsApp" : ""} & email</p><a href={tel} className="mt-1 block text-[var(--ink)]/75">{info.phone}</a>{c.whatsapp && <a href={wa} target="_blank" rel="noopener noreferrer" className="block text-[var(--ink)]/75">WhatsApp us</a>}<a href={`mailto:${info.email}`} className="flex items-center gap-1.5 break-all text-[var(--ink)]/75"><Mail className="size-3.5 shrink-0" aria-hidden />{info.email}</a>{extra}</div>
        <div className={card}><Clock className="size-5 text-[var(--ac)]" aria-hidden /><p className="mt-3 font-semibold">Opening hours</p><Hours className="mt-1 text-sm" /></div>
      </div>
    );
  }

  /** The sticky price box on a service page. */
  function Aside({ label = "Price", price, lines, button, children }: { label?: string; price: ReactNode; lines?: ReactNode[]; button?: string; children?: ReactNode }) {
    return (
      <div className="sticky top-32 rounded-[var(--r)] border border-[var(--ink)]/12 bg-white p-6">
        <p className="text-sm text-[var(--ink)]/60">{label}</p>
        <p className={cn(H, "text-3xl")}>{price}</p>
        {lines && <ul className="mt-3 space-y-1.5 text-sm text-[var(--ink)]/70">{lines.map((l, i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-[var(--ac)]" aria-hidden />{l}</li>)}</ul>}
        {children}
        <Link href={ctaHref} className="mt-6 block rounded-[var(--rb)] bg-[var(--ac)] py-3 text-center font-semibold text-[var(--on)] transition hover:bg-[var(--acd)]">{button ?? c.cta}</Link>
        <a href={c.whatsapp ? wa : tel} {...(c.whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-3 block rounded-[var(--rb)] border border-[var(--ink)]/20 py-3 text-center font-semibold">{c.whatsapp ? "Ask on WhatsApp" : `Call ${info.phone}`}</a>
      </div>
    );
  }

  /** Main column + sticky aside, for service pages. */
  function WithAside({ children, aside }: { children: ReactNode; aside: ReactNode }) {
    return <section className={cn(wrap, "grid gap-12 py-16 md:py-20 lg:grid-cols-12")}><div className="min-w-0 lg:col-span-8">{children}</div><aside className="lg:col-span-4">{aside}</aside></section>;
  }

  function Legal({ current, title, sections }: { current: PageKey; title: string; sections: LegalSection[] }) {
    return (
      <Page current={current}>
        <section className="border-b border-[var(--ink)]/10 bg-[var(--soft)]">
          <div className={cn(wrap, "py-12")}>
            <nav aria-label="Breadcrumb" className="text-sm text-[var(--ink)]/60"><Link href={to.home} className="hover:text-[var(--ink)]">Home</Link> / {title}</nav>
            <h1 className={cn(H, "mt-2 text-4xl")}>{title}</h1>
            <p className="mt-2 text-[var(--ink)]/60">Last updated {info.updated}</p>
          </div>
        </section>
        <section className={cn(wrap, "py-12 md:py-16")}>
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[var(--r)] border border-[var(--ink)]/10 bg-white p-5",
              tocTitle: "font-semibold",
              tocLink: "text-sm text-[var(--ink)]/75 hover:text-[var(--ac)]",
              section: "border-t border-[var(--ink)]/10 py-8 first:border-0 first:pt-0",
              h2: cn(H, "text-2xl"),
              num: "mr-2 text-[var(--ink)]/45",
              p: "mt-3 leading-relaxed text-[var(--ink)]/80",
              ul: "mt-3 list-disc space-y-1.5 pl-5",
              li: "leading-relaxed text-[var(--ink)]/80",
            }}
          />
        </section>
      </Page>
    );
  }

  return { tel, wa, maps, ctaHref, Btn, Page, Section, H2, H3, Banner, HeroSplit, HeroFull, Strip, Ticks, Prose, Split, Cards, PriceList, Table, Steps, Reviews, Team, Gallery, Facts, Hours, Questions, FaqGroups, Book, ContactCards, Aside, WithAside, Legal };
}

/** The name/phone fields every booking form starts with. */
export const contactFields: Field[] = [
  { name: "name", label: "Name", type: "text", required: true, half: true },
  { name: "phone", label: "Mobile number", type: "tel", required: true, half: true },
];
