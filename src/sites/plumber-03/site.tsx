import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Phone, Plus, Scissors, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { areas, faq, family, info, links, p, promises, reviews, services, timeline, to, type Service } from "./data";

/*
 * Sharma & Sons, the website: "The Shop Sign". A South Delhi family shop since 1979, told through the things on its
 * walls: a hanging enamel signboard, a hand-painted rate board, rubber-stamped promises, a family tree, a bus-route
 * map of the colonies they serve, and a tear-off call-back slip.
 */

const wrap = "mx-auto max-w-[1240px] px-5 md:px-10";
const cap = "font-mulish text-xs font-extrabold tracking-[0.22em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Shop fittings ───────────────────────── */

/** An enamel plate: rounded tin with a rolled rim, a gloss sheen and four rivets. */
function Enamel({ children, tone = "red", className = "" }: { children: ReactNode; tone?: "red" | "green" | "cream"; className?: string }) {
  const tones = {
    red: "bg-[#b3261e] text-[#fbf3e2] ring-[#7d1712]",
    green: "bg-[#1d4d3a] text-[#f6d27a] ring-[#123327]",
    cream: "bg-[#fbf3e2] text-[#2a1a12] ring-[#2a1a12]/25",
  };
  return (
    <div className={`relative rounded-[18px] p-2 shadow-[0_18px_40px_-18px_rgb(42_26_18/0.55)] ring-4 ring-inset ${tones[tone]} ${className}`}>
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[18px] bg-[linear-gradient(130deg,rgb(255_255_255/0.28),transparent_38%,transparent_70%,rgb(255_255_255/0.08))]" />
      {["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos) => (
        <span key={pos} aria-hidden className={`absolute ${pos} size-2.5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff8,#0004)] ring-1 ring-black/20`} />
      ))}
      <div className="relative h-full rounded-[12px] border-2 border-current/40 px-6 py-6 md:px-10">{children}</div>
    </div>
  );
}

/** A red rubber stamp, slightly rotated and inked unevenly. */
function Stamp({ title, text, rot }: { title: string; text: string; rot: number }) {
  return (
    <div className="sv-scale text-center" style={{ rotate: `${rot}deg` }}>
      <div className="mx-auto grid aspect-square w-44 place-items-center rounded-full border-[5px] border-double border-[#b3261e] p-5 text-[#b3261e] opacity-90 [mask-image:radial-gradient(circle_at_30%_70%,#000_60%,#000a_80%,#000_100%)]">
        <div>
          <p className={`${cap} !text-[9px]`}>Sharma promise</p>
          <p className={`mt-1 font-abril leading-tight ${title.length > 20 ? "text-base" : "text-xl"}`}>{title}</p>
          <p className={`${cap} mt-1 !text-[9px]`}>Since 1979</p>
        </div>
      </div>
      {text && <p className="mx-auto mt-4 max-w-[15rem] text-sm leading-relaxed text-[#2a1a12]/75">{text}</p>}
    </div>
  );
}

/** The hand-painted rate board: painted lettering with dotted leaders. */
function RateBoard({ rows, title, className = "" }: { rows: [string, string, string?][]; title: string; className?: string }) {
  return (
    <Enamel tone="green" className={className}>
      <p className={`${cap} text-center text-[#fbf3e2]/80`}>Rate board</p>
      <p className="mt-1 text-center font-abril text-3xl md:text-4xl">{title}</p>
      <ul className="mt-6 space-y-3">
        {rows.map(([name, price, href]) => {
          const row = (
            <span className="flex items-baseline gap-3">
              <span className="font-mulish font-bold text-[#fbf3e2]">{name}</span>
              <span aria-hidden className="mb-1 flex-1 border-b-2 border-dotted border-[#f6d27a]/50" />
              <span className="font-abril text-xl whitespace-nowrap">{price}</span>
            </span>
          );
          return <li key={name}>{href ? <Link href={href} className="block transition hover:translate-x-1">{row}</Link> : row}</li>;
        })}
      </ul>
      <p className="mt-6 text-center text-xs text-[#fbf3e2]/60">Visit charge ₹199, waived if you go ahead · Prices include labour</p>
    </Enamel>
  );
}

/** A photo hung on the wall from a nail, slightly askew. */
function Framed({ photo, rot = -2, label, priority, sizes }: { photo: Service["photo"]; rot?: number; label?: string; priority?: boolean; sizes: string }) {
  return (
    <figure className="relative mx-auto max-w-md pt-10" style={{ rotate: `${rot}deg` }}>
      <svg aria-hidden viewBox="0 0 200 50" className="absolute inset-x-0 top-0 mx-auto h-12 w-1/2" fill="none" stroke="#2a1a12" strokeWidth="1.5">
        <path d="M10 48 L100 6 L190 48" /><circle cx="100" cy="6" r="4" fill="#2a1a12" />
      </svg>
      <div className="border-[10px] border-[#5a3a24] bg-[#fbf3e2] p-3 shadow-[0_20px_40px_-20px_rgb(42_26_18/0.6)]">
        <Photo photo={photo} priority={priority} sizes={sizes} frameClassName="aspect-[4/3]" className="sepia-[0.25]" />
      </div>
      {label && <figcaption className="mt-3 text-center text-sm text-[#2a1a12]/70 italic">{label}</figcaption>}
    </figure>
  );
}

function SectionTitle({ kicker, children, className = "", center }: { kicker: string; children: ReactNode; className?: string; center?: boolean }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <p className={`sv-fade ${cap} text-[#b3261e]`}>{kicker}</p>
      <h2 className="sv-up mt-3 font-abril text-5xl leading-[1] md:text-6xl">{children}</h2>
    </div>
  );
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group block">
      <div className="relative overflow-hidden rounded-[20px] border-4 border-[#2a1a12]">
        <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[4/3]" className="sepia-[0.2] transition duration-700 group-hover:scale-105 group-hover:sepia-0" />
        <span className="absolute top-3 left-3 grid size-14 place-items-center rounded-full bg-[#b3261e] font-abril text-2xl text-[#fbf3e2] shadow-lg ring-4 ring-[#fbf3e2]">{s.no}</span>
        <span className="absolute right-3 bottom-3 rounded-full bg-[#f2b134] px-4 py-1.5 font-mulish text-sm font-extrabold text-[#2a1a12]">from {s.from}</span>
      </div>
      <h3 className="mt-4 font-abril text-3xl leading-tight transition group-hover:text-[#b3261e]">{s.name}</h3>
      <p className="mt-2 text-[#2a1a12]/70">{s.line}</p>
      <span className={`mt-3 inline-flex items-center gap-2 ${cap} text-[#b3261e]`}>See rates <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Sharma & Sons Plumbing, home">
      <span className="relative grid h-11 w-14 place-items-center rounded-lg bg-[#b3261e] font-abril text-lg text-[#fbf3e2] shadow ring-2 ring-inset ring-[#7d1712]">
        S&amp;S
      </span>
      <span className="leading-none">
        <span className={`block font-abril text-2xl ${light ? "text-[#fbf3e2]" : ""}`}>Sharma &amp; Sons</span>
        <span className={`${cap} mt-1 block !text-[9px] ${light ? "text-[#f2b134]" : "text-[#b3261e]"}`}>Plumbing · since 1979</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh border-b-4 border-[#b3261e] bg-[rgb(251_243_226/calc(0.85+var(--sh)*0.13))] shadow-[0_10px_30px_-20px_rgb(42_26_18/calc(var(--sh)*0.6))] backdrop-blur">
      <div className={`${wrap} flex h-[76px] items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-4 py-2 font-mulish font-bold transition ${l.key === active ? "bg-[#2a1a12] text-[#fbf3e2]" : "hover:bg-[#f2b134]/40"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={tel} className="hidden items-center gap-2 rounded-full bg-[#f2b134] px-5 py-3 font-mulish font-extrabold text-[#2a1a12] shadow-[0_4px_0_#2a1a12] transition hover:translate-y-0.5 hover:shadow-[0_2px_0_#2a1a12] sm:inline-flex">
            <Phone className="size-4" aria-hidden /> {info.phone}
          </a>
          <Menu
            id="ss-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Wrench className="size-5" aria-hidden />}
            buttonClassName="lg:hidden grid size-11 place-items-center rounded-full bg-[#b3261e] text-[#fbf3e2]"
            panelClassName="bg-[#fbf3e2] p-6 text-[#2a1a12]"
            top={<Logo />}
            closeClassName={`rounded-full border-2 border-[#2a1a12] px-4 py-2 ${cap}`}
            linkClassName="block border-b-2 border-dotted border-[#2a1a12]/30 py-4 font-abril text-4xl transition hover:text-[#b3261e]"
            currentClassName="text-[#b3261e]"
            bottom={<a href={tel} className="block rounded-full bg-[#f2b134] py-4 text-center font-mulish font-extrabold">Call {info.phone}</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2a1a12] text-[#fbf3e2]">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-6 max-w-sm text-[#fbf3e2]/70">Serving South Delhi families since 1979. Still answering the phone ourselves.</p>
          <p className="mt-6 font-abril text-2xl text-[#f2b134]">With love, the Sharmas</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${cap} text-[#f2b134]`}>The shop</p>
          <p className="mt-3 text-[#fbf3e2]/80">{info.address}</p>
          <a href={tel} className="mt-2 block font-bold hover:text-[#f2b134]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#fbf3e2]/80 hover:text-[#f2b134]">{info.email}</a>
          <ul className="mt-4 space-y-1 text-sm text-[#fbf3e2]/70">
            {info.hours.map(([k, v]) => <li key={k}><span className="font-bold text-[#fbf3e2]">{k}:</span> {v}</li>)}
          </ul>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${cap} text-[#f2b134]`}>Pages</p>
          <ul className="mt-3 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#fbf3e2]/80 hover:text-[#f2b134]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#fbf3e2]/15 py-6 text-xs text-[#fbf3e2]/50`}>© 2026 {info.legalName}</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#b3261e] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, label }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; label?: string }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "mx-auto max-w-4xl text-center"}>
          <p className={`ld-fade inline-block rounded-full bg-[#b3261e] px-4 py-1.5 ${cap} text-[#fbf3e2]`}>{kicker}</p>
          <h1 className="ld-blur mt-6 font-abril text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.98]" style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-6 text-lg leading-relaxed text-[#2a1a12]/75 ${photo ? "max-w-xl" : "mx-auto max-w-2xl"}`} style={d(0.2)}>{intro}</p>
        </div>
        {photo && (
          <div className="ld-scale lg:col-span-5" style={d(0.15)}>
            <Framed photo={photo} priority rot={2} label={label} sizes="(min-width:1024px) 36vw, 90vw" />
          </div>
        )}
      </div>
    </section>
  );
}

function Promises() {
  return (
    <section className="bg-[#f5e6c8] py-24">
      <div className={wrap}>
        <SectionTitle kicker="Stamped on every job card" center>The Sharma promise.</SectionTitle>
        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(([t, b], i) => <Stamp key={t} title={t} text={b} rot={[-6, 4, -3, 7][i]} />)}
        </div>
      </div>
    </section>
  );
}

function FamilyTree() {
  const node = (i: number) => (
    <figure className="sv-up w-full max-w-[15rem] text-center">
      <div className="mx-auto size-36 overflow-hidden rounded-full border-[6px] border-[#fbf3e2] shadow-[0_0_0_3px_#b3261e]">
        <Photo photo={p.team[i]} alt={`Portrait of ${family[i].n}`} sizes="160px" frameClassName="aspect-square h-full" className="sepia-[0.3]" />
      </div>
      <figcaption className="mt-4">
        <p className="font-abril text-2xl">{family[i].n}</p>
        <p className={`${cap} mt-1 !text-[10px] text-[#b3261e]`}>{family[i].r}</p>
        <p className="mt-2 text-sm text-[#2a1a12]/70">{family[i].d}</p>
      </figcaption>
    </figure>
  );
  const plate = (name: string, sub: string) => (
    <div className="sv-up mx-auto w-fit"><Enamel tone="cream" className="text-center"><p className="font-abril text-2xl">{name}</p><p className={`${cap} mt-1 !text-[10px] text-[#b3261e]`}>{sub}</p></Enamel></div>
  );
  return (
    <section className="py-24">
      <div className={wrap}>
        <SectionTitle kicker="Three generations" center>The family tree.</SectionTitle>
        <div className="mt-14">
          {plate("Ram Prakash Sharma", "Founder · 1979")}
          <div aria-hidden className="mx-auto h-10 w-0.5 bg-[#2a1a12]/40" />
          <div aria-hidden className="mx-auto hidden h-0.5 w-1/2 bg-[#2a1a12]/40 sm:block" />
          <div className="grid justify-items-center gap-12 sm:grid-cols-2 sm:gap-6">
            <div className="flex flex-col items-center"><span aria-hidden className="hidden h-8 w-0.5 bg-[#2a1a12]/40 sm:block" />{node(0)}</div>
            <div className="flex flex-col items-center"><span aria-hidden className="hidden h-8 w-0.5 bg-[#2a1a12]/40 sm:block" />{node(2)}</div>
          </div>
          <div aria-hidden className="mx-auto mt-10 h-10 w-0.5 bg-[#2a1a12]/40" />
          <div className="grid items-start justify-items-center gap-12 sm:grid-cols-2 sm:gap-6">
            {node(1)}
            <div className="pt-10">{plate("Pooja Sharma", "Third generation · Bookings")}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RouteMap() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <SectionTitle kicker="Route no. 1979" center>Where we work.</SectionTitle>
        <p className="sv-fade mx-auto mt-5 max-w-xl text-center text-[#2a1a12]/70">Every colony on this route gets a 30-minute arrival window. Just off it? Call anyway; we usually still come.</p>
        <ol className="sv-kids mt-14 flex flex-wrap justify-center gap-y-10" aria-label="Colonies we serve">
          {areas.map((a, i) => (
            <li key={a} className="relative flex w-1/2 flex-col items-center sm:w-1/3 lg:w-1/5">
              <span aria-hidden className={`absolute top-[13px] h-2 bg-[#b3261e] ${i === 0 ? "left-1/2 w-1/2" : i === areas.length - 1 ? "right-1/2 w-1/2" : "inset-x-0"}`} />
              <span className={`relative z-10 grid size-8 place-items-center rounded-full border-4 border-[#b3261e] ${a === "Lajpat Nagar" ? "bg-[#f2b134]" : "bg-[#fbf3e2]"}`}>
                {a === "Lajpat Nagar" && <span className="size-2 rounded-full bg-[#b3261e]" />}
              </span>
              <span className="mt-3 font-mulish font-bold">{a}</span>
              {a === "Lajpat Nagar" && <span className={`${cap} !text-[9px] text-[#b3261e]`}>Our shop · B-14</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Letters() {
  return (
    <section className="bg-[#f5e6c8] py-24">
      <div className={wrap}>
        <SectionTitle kicker="From the neighbours">Letters on the shop wall.</SectionTitle>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {reviews.map((r, i) => (
            <figure key={r.n} className="sv-up bg-[#fffaf0] p-7 shadow-[0_14px_30px_-18px_rgb(42_26_18/0.5)] [background-image:repeating-linear-gradient(transparent_0_31px,rgb(29_77_58/0.15)_31px_32px)]" style={{ rotate: `${[-1.5, 1, -0.5][i]}deg` }}>
              <p className="font-abril text-xl text-[#b3261e]">Dear Sharma-ji,</p>
              <blockquote className="mt-3 text-lg leading-8">{r.q}</blockquote>
              <figcaption className="mt-4 text-right font-bold">{r.n}<span className="block text-sm font-normal text-[#2a1a12]/60">{r.a}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Slip({ preset }: { preset?: string }) {
  return (
    <section id="book" className="py-24">
      <div className={wrap}>
        <div className="relative mx-auto max-w-4xl border-[3px] border-dashed border-[#2a1a12]/50 bg-[#fffaf0] p-6 md:p-12">
          <Scissors className="absolute -top-3.5 left-10 size-6 rotate-90 bg-[#fbf3e2] text-[#2a1a12]/60" aria-hidden />
          <div className="grid gap-10 md:grid-cols-5">
            <div className="md:col-span-2">
              <p className={`${cap} text-[#b3261e]`}>Call-back slip</p>
              <h2 className="mt-3 font-abril text-5xl leading-none">Book a family visit.</h2>
              <p className="mt-5 text-[#2a1a12]/70">Tell us what&apos;s wrong and when suits you. Pooja calls back within 30 minutes, 8 am to 9 pm.</p>
              <a href={tel} className="mt-6 inline-flex items-center gap-2 font-abril text-2xl text-[#b3261e]"><Phone className="size-5" aria-hidden /> {info.phone}</a>
            </div>
            <div className="md:col-span-3">
              <ContactForm
                fields={[
                  { name: "name", label: "Your name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone number", type: "tel", required: true, half: true },
                  { name: "area", label: "Colony / area", type: "select", options: [...areas, "Somewhere else"], required: true, half: true },
                  { name: "service", label: "What needs fixing?", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
                  { name: "details", label: "Anything we should know?", type: "textarea", rows: 3 },
                ]}
                submitLabel="Request a call-back"
                successTitle="Thank you!"
                successMessage="Pooja will call you back within 30 minutes to fix a time."
                inputClassName="w-full border-0 border-b-2 border-[#2a1a12]/40 bg-transparent px-1 py-2.5 font-mulish text-lg outline-none focus:border-[#b3261e]"
                labelClassName={`${cap} !text-[10px] text-[#2a1a12]/60`}
                buttonClassName="mt-4 w-full rounded-full bg-[#b3261e] px-6 py-4 font-mulish text-lg font-extrabold text-[#fbf3e2] shadow-[0_5px_0_#2a1a12] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#2a1a12]"
                successClassName="py-10 text-center font-abril text-4xl text-[#b3261e]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative pt-6 pb-20">
        <div className={`${wrap} grid items-start gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <div className="ss-swing relative origin-top pt-16">
              <svg aria-hidden viewBox="0 0 400 70" className="absolute inset-x-0 top-0 h-16 w-full" preserveAspectRatio="none" fill="none" stroke="#2a1a12" strokeWidth="2" strokeDasharray="6 4">
                <path d="M60 70 L60 0 M340 70 L340 0" />
              </svg>
              <Enamel className="ld-scale">
                <p className={`${cap} text-center text-[#f6d27a]`}>Est. 1979 · Lajpat Nagar · New Delhi</p>
                <h1 className="mt-3 text-center font-abril leading-[0.9]">
                  <span className="block text-[clamp(3.2rem,9vw,7.5rem)]">Sharma</span>
                  <span className="block text-[clamp(2rem,5vw,3.6rem)] text-[#f6d27a]">&amp; Sons</span>
                </h1>
                <p className="mx-auto mt-4 w-fit rounded-full bg-[#fbf3e2] px-5 py-1.5 font-abril text-lg text-[#b3261e] md:text-2xl">Plumbing for three generations</p>
              </Enamel>
            </div>
            <p className="ld-up mt-10 max-w-xl text-xl leading-relaxed text-[#2a1a12]/80" style={d(0.3)}>
              Dadaji started with a bicycle and a toolbag. Today it&apos;s twelve vans and 34 plumbers, and a Sharma still answers when you call.
            </p>
            <div className="ld-up mt-8 flex flex-wrap gap-3" style={d(0.4)}>
              <Link href="#book" className="rounded-full bg-[#b3261e] px-7 py-4 font-mulish text-lg font-extrabold text-[#fbf3e2] shadow-[0_5px_0_#2a1a12] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#2a1a12]">Book a visit</Link>
              <a href={tel} className="inline-flex items-center gap-2 rounded-full border-2 border-[#2a1a12] px-7 py-4 font-mulish text-lg font-extrabold transition hover:bg-[#2a1a12] hover:text-[#fbf3e2]"><Phone className="size-5" aria-hidden /> {info.phone}</a>
            </div>
          </div>
          <div className="ld-up lg:col-span-5 lg:pt-16" style={d(0.25)}>
            <RateBoard title="Today's rates" rows={services.map((s) => [s.name, s.from, to.service(s.slug)])} />
          </div>
        </div>
      </section>

      <Promises />

      <section className="py-24">
        <div className={wrap}>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionTitle kicker="Everything water, under one roof">What we fix.</SectionTitle>
            <Link href={to.services} className={`sv-fade inline-flex items-center gap-2 ${cap} text-[#b3261e]`}>All services <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.slug} s={s} />)}
          </div>
        </div>
      </section>

      <FamilyTree />
      <Letters />
      <RouteMap />
      <Slip />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Our family" title={<>A bicycle, a toolbag, <span className="text-[#b3261e]">and 47 years.</span></>} intro="Ram Prakash Sharma fixed his first tap in Lajpat Nagar in 1979. His sons opened the shop on Ring Road; his grandchildren brought the vans and the WhatsApp line. The promise hasn't changed: fair price, clean floors, and a Sharma on the phone." photo={p.tall} label="Dadaji's hammers, still in the shop" />
      <section className="bg-[#2a1a12] py-24 text-[#fbf3e2]">
        <div className={wrap}>
          <p className={`sv-fade ${cap} text-[#f2b134]`}>One decade at a time</p>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {timeline.map(([y, t], i) => (
              <li key={y} className="sv-up" style={d(i * 0.08)}>
                <Enamel tone={i % 2 ? "green" : "red"} className="h-full">
                  <p className="font-abril text-5xl text-[#f6d27a]">{y}</p>
                  <p className="mt-4 text-[#fbf3e2]/90">{t}</p>
                </Enamel>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FamilyTree />
      <section className="pb-24">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <Framed photo={p.about} rot={-2} label="The same spanner set, re-chromed twice" sizes="(min-width:768px) 40vw, 90vw" />
          <div>
            <SectionTitle kicker="How we train">Every plumber learns from Sunil-ji.</SectionTitle>
            <p className="sv-fade mt-6 text-lg leading-relaxed text-[#2a1a12]/75">New plumbers spend three months on jobs alongside Sunil Sharma before they get their own van. They learn to fix it properly, explain it simply, and clean up before they leave.</p>
          </div>
        </div>
      </section>
      <Promises />
      <Slip />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Services & rates" title={<>Everything water, <span className="text-[#b3261e]">priced up front.</span></>} intro="The rates we've painted on the board are the rates you pay for labour. Parts are extra, at shop price, and always written on the quote first." />
      <section className="pb-16">
        <div className={`${wrap} grid gap-8 lg:grid-cols-2`}>
          {services.map((s) => (
            <RateBoard key={s.slug} title={s.name} rows={s.rates} className="sv-up" />
          ))}
        </div>
      </section>
      <section className="py-16">
        <div className={`${wrap} sv-kids grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s) => <ServiceCard key={s.slug} s={s} />)}
        </div>
      </section>
      <Slip />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`No. ${s.no} · from ${s.from}`} title={s.name} intro={s.lead} photo={s.photo} label={s.line} />
      <section className="pb-16">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#2a1a12]/60">
            <Link href={to.services} className="font-bold hover:text-[#b3261e]">Services</Link> / <span>{s.name}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-2">
            <RateBoard title="Rate card" rows={s.rates} className="sv-up" />
            <div>
              <p className={`sv-fade ${cap} text-[#b3261e]`}>How the visit goes</p>
              <ol className="mt-6 space-y-6">
                {s.steps.map(([t, b], i) => (
                  <li key={t} className="sv-up flex gap-5">
                    <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#b3261e] font-abril text-2xl text-[#fbf3e2] ring-4 ring-[#f2b134]">{i + 1}</span>
                    <span><span className="block font-abril text-2xl">{t}</span><span className="text-[#2a1a12]/70">{b}</span></span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f5e6c8] py-20">
        <div className={`${wrap} grid gap-12 sm:grid-cols-3`}>
          {s.promise.map((t, i) => <Stamp key={t} title={t} text="" rot={[-5, 3, -2][i]} />)}
        </div>
      </section>
      <section className="py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <SectionTitle kicker={`You asked · ${s.name}`} className="lg:col-span-4">Questions, answered.</SectionTitle>
          <Faq name={`ss-${s.slug}`} items={s.faq} className="lg:col-span-8" itemClassName="border-b-2 border-dotted border-[#2a1a12]/30" summaryClassName="py-5 font-abril text-2xl" answerClassName="pb-5 text-lg text-[#2a1a12]/75" icon={<Plus className="size-6 text-[#b3261e]" />} />
        </div>
      </section>
      <section className="pb-8">
        <div className={wrap}>
          <p className={`sv-fade ${cap} text-[#b3261e]`}>We also fix</p>
          <div className="sv-kids mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
            {services.filter((o) => o.slug !== slug).map((o) => <ServiceCard key={o.slug} s={o} />)}
          </div>
        </div>
      </section>
      <Slip preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit the shop" title={<>B-14, Ring Road Market, <span className="text-[#b3261e]">Lajpat Nagar.</span></>} intro="Drop in for a part, a quote or a cup of chai. Or call: a Sharma answers, every day." />
      <section className="pb-16">
        <div className={`${wrap} grid items-end gap-10 lg:grid-cols-2`}>
          <div className="sv-up">
            <svg viewBox="0 0 400 300" className="w-full" role="img" aria-label="Drawing of the Sharma & Sons shop front with its signboard and half-open shutter">
              <rect x="20" y="40" width="360" height="250" fill="#e8d3ab" stroke="#2a1a12" strokeWidth="3" />
              <rect x="40" y="60" width="320" height="60" rx="10" fill="#b3261e" stroke="#7d1712" strokeWidth="4" />
              <text x="200" y="100" textAnchor="middle" className="font-abril" fontSize="30" fill="#fbf3e2">SHARMA &amp; SONS</text>
              <text x="200" y="114" textAnchor="middle" fontSize="9" fill="#f6d27a" letterSpacing="3">PLUMBING · B-14</text>
              <rect x="50" y="140" width="300" height="150" fill="#3b2a1e" />
              <g className="ss-shutter">
                {Array.from({ length: 9 }, (_, i) => <rect key={i} x="50" y={140 + i * 10} width="300" height="9" fill="#9aa1a6" stroke="#6b7378" />)}
              </g>
              <rect x="150" y="240" width="100" height="50" fill="#f2b134" opacity="0.85" />
              <text x="200" y="270" textAnchor="middle" fontSize="12" fill="#2a1a12" fontWeight="800">OPEN · 8 AM</text>
            </svg>
          </div>
          <div className="space-y-6">
            <Enamel tone="green">
              <p className={`${cap} text-[#fbf3e2]/80`}>Shop hours</p>
              <ul className="mt-4 space-y-3">
                {info.hours.map(([k, v]) => (
                  <li key={k} className="flex flex-wrap items-baseline gap-3"><span className="font-abril text-2xl">{k}</span><span aria-hidden className="flex-1 border-b-2 border-dotted border-[#f6d27a]/50" /><span className="text-[#fbf3e2]">{v}</span></li>
                ))}
              </ul>
            </Enamel>
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={tel} className="sv-up block rounded-2xl border-4 border-[#2a1a12] p-5 transition hover:bg-[#f2b134]">
                <p className={`${cap} text-[#b3261e]`}>Call</p><p className="mt-2 font-abril text-2xl">{info.phone}</p>
              </a>
              <a href={`mailto:${info.email}`} className="sv-up block rounded-2xl border-4 border-[#2a1a12] p-5 transition hover:bg-[#f2b134]">
                <p className={`${cap} text-[#b3261e]`}>Email</p><p className="mt-2 font-abril text-xl break-all">{info.email}</p>
              </a>
            </div>
            <a href="https://maps.google.com/?q=Ring+Road+Market+Lajpat+Nagar+IV+New+Delhi" className={`inline-flex items-center gap-2 ${cap} text-[#b3261e]`}>Open in maps <ArrowRight className="size-4" aria-hidden /></a>
          </div>
        </div>
      </section>
      <RouteMap />
      <Slip />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>What neighbours <span className="text-[#b3261e]">ask us most.</span></>} intro="If your question isn't here, call the shop. It's quicker, and we like talking." />
      <section className="pb-12">
        <div className={`${wrap} mx-auto max-w-4xl space-y-14`}>
          {Object.entries(faq).map(([k, items]) => (
            <div key={k}>
              <h2 className="sv-up inline-block rounded-full bg-[#2a1a12] px-5 py-2 font-abril text-2xl text-[#fbf3e2]">{k}</h2>
              <Faq name="ss-faq" items={items} className="mt-4" itemClassName="border-b-2 border-dotted border-[#2a1a12]/30" summaryClassName="py-5 font-abril text-2xl" answerClassName="pb-5 text-lg text-[#2a1a12]/75" icon={<Plus className="size-6 text-[#b3261e]" />} />
            </div>
          ))}
        </div>
      </section>
      <Slip />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`The plain-language rules ${info.business} works by: your bookings, payments, guarantees and personal details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="mx-auto max-w-5xl rounded-[24px] border-4 border-[#2a1a12] bg-[#fffaf0] p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-2xl bg-[#f5e6c8] p-5",
              tocTitle: `${cap} text-[#b3261e]`,
              tocLink: "text-sm hover:text-[#b3261e] [&>span]:font-abril [&>span]:text-[#b3261e]",
              section: "border-t-2 border-dotted border-[#2a1a12]/25 py-8 first:border-0 first:pt-0",
              h2: "font-abril text-3xl",
              num: "mr-3 text-[#b3261e]",
              p: "mt-4 leading-relaxed text-[#2a1a12]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#2a1a12]/80 before:mt-2.5 before:size-2 before:shrink-0 before:rounded-full before:bg-[#b3261e] before:content-['']",
            }}
          />
        </div>
      </section>
    </Page>
  );
}

const site: SiteModule = {
  pages: {
    home: Home,
    about: About,
    services: Services,
    service: ServiceDetail,
    contact: Contact,
    faq: FaqPage,
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#b3261e]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#b3261e]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
