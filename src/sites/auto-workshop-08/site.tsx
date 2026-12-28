import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { builds, chips, faq, formulas, info, links, p, reviews, services, team, to, type Service } from "./data";

/*
 * Kolor Kustoms, the website: "The Fan Deck". The landing page is a near-black booth sprayed with neon; the website is
 * the bright mixing room: a paint fan deck that swings open, mixing formulas weighed toner by toner on the scale,
 * finish spheres from gloss to colour-shift, coats stacking up in section, and an order slip for your colour.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-figtree text-xs font-bold tracking-[0.2em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const rainbow = "bg-[linear-gradient(90deg,#ff2e93,#ff6b1a,#c6ff00,#00e5ff,#7b2cff)]";

/* ───────────────────────── Colour ───────────────────────── */

/** A paint fan deck whose strips swing open from the pivot. */
function FanDeck({ small: compact }: { small?: boolean }) {
  const n = chips.length;
  return (
    <div className={`relative mx-auto ${compact ? "h-[300px] max-w-[420px]" : "h-[380px] max-w-[560px] md:h-[480px]"}`} aria-hidden>
      {chips.map((c, i) => {
        const a = -48 + (i * 96) / (n - 1);
        return (
          <div key={c.code} className="kk-fan absolute bottom-6 left-1/2 w-[62px] origin-[50%_calc(100%-22px)] md:w-[76px]" style={{ "--a": `${a}deg`, animationDelay: `${0.2 + i * 0.06}s`, height: compact ? 260 : "88%", marginLeft: compact ? -31 : -38 } as CSSProperties}>
            <div className="flex h-full flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_10px_30px_-12px_rgb(20_18_23/0.5)] ring-1 ring-black/5">
              <span className="block flex-1" style={{ background: c.c }} />
              <span className="block h-[18%]" style={{ background: `color-mix(in oklab, ${c.c} 60%, white)` }} />
              <span className="block h-[12%]" style={{ background: `color-mix(in oklab, ${c.c} 30%, white)` }} />
              <span className="flex h-[26%] flex-col items-center justify-center gap-1 px-1 text-center">
                <span className="font-figtree text-[9px] font-bold tracking-wider text-[#141217]/60">{c.code}</span>
                <span className="font-gloock text-[11px] leading-tight">{c.n}</span>
              </span>
              <span className="mx-auto mb-2 size-3 shrink-0 rounded-full border-2 border-[#141217]/30" />
            </div>
          </div>
        );
      })}
      <span className="absolute bottom-[22px] left-1/2 z-10 size-7 -translate-x-1/2 translate-y-1/2 rounded-full border-4 border-[#141217] bg-[#d9d4c7]" />
    </div>
  );
}

/** A sphere showing a finish. */
function Sphere({ kind, className = "" }: { kind: "gloss" | "satin" | "matte" | "shift"; className?: string }) {
  const bg = {
    gloss: "radial-gradient(circle at 32% 24%, #fff 0 5%, #ffb3d8 9%, #ff2e93 34%, #8a0046 78%, #ff7dbb 100%)",
    satin: "radial-gradient(circle at 34% 28%, #d9d9e6, #7d7d92 42%, #2b2b38 88%)",
    matte: "radial-gradient(circle at 36% 30%, #55555f, #2f2f37 60%, #1b1b20)",
    shift: "radial-gradient(circle at 32% 24%, #fff 0 4%, transparent 12%), conic-gradient(from 210deg at 60% 60%, #00e5ff, #7b2cff, #ff2e93, #c6ff00, #00e5ff)",
  }[kind];
  return <span aria-hidden className={`block aspect-square rounded-full shadow-[0_30px_40px_-20px_rgb(20_18_23/0.6)] ${kind === "shift" ? "kk-shift" : ""} ${className}`} style={{ background: bg }} />;
}

/** Mixing formulas, weighed toner by toner; pick a colour to see its formula. */
function Mixer() {
  const show = ["group-has-[#kk-f0:checked]/f:block", "group-has-[#kk-f1:checked]/f:block", "group-has-[#kk-f2:checked]/f:block"];
  const ring = ["group-has-[#kk-f0:checked]/f:ring-4", "group-has-[#kk-f1:checked]/f:ring-4", "group-has-[#kk-f2:checked]/f:ring-4"];
  return (
    <div className="group/f grid gap-8 lg:grid-cols-12">
      <fieldset className="flex gap-3 lg:col-span-4 lg:flex-col">
        <legend className={`mb-4 ${small} text-[#141217]/55`}>Pick a colour</legend>
        {formulas.map((f, i) => (
          <label key={f.n} className={`flex flex-1 cursor-pointer items-center gap-4 rounded-[18px] bg-white p-3 ring-[#141217] transition hover:shadow-md lg:flex-none ${ring[i]}`}>
            <input id={`kk-f${i}`} type="radio" name="kk-formula" defaultChecked={i === 0} className="sr-only" />
            <span className="size-12 shrink-0 rounded-full" style={{ background: f.c }} />
            <span className="hidden font-gloock text-xl sm:block">{f.n}</span>
          </label>
        ))}
      </fieldset>
      <div className="lg:col-span-8">
        {formulas.map((f, i) => {
          const total = f.toners.reduce((a, [, g]) => a + g, 0);
          return (
            <div key={f.n} className={`hidden rounded-[28px] bg-[#141217] p-6 text-white md:p-8 ${show[i]}`}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div><p className={`${small} text-white/50`}>Formula · 1 litre</p><p className="mt-2 font-gloock text-4xl">{f.n}</p></div>
                <p className="rounded-[12px] bg-[#0b0a0d] px-4 py-2 font-figtree text-3xl font-bold text-[#c6ff00] tabular-nums shadow-[inset_0_2px_8px_#000]">{total.toLocaleString("en-IN")}.0 g</p>
              </div>
              <div className="mt-6 flex h-6 overflow-hidden rounded-full">
                {f.toners.map(([n, g, c]) => <span key={n} className="kk-pour h-full" style={{ width: `${(g / total) * 100}%`, background: c }} />)}
              </div>
              <ul className="mt-6 divide-y divide-white/10">
                {f.toners.map(([n, g, c]) => (
                  <li key={n} className="flex items-center justify-between py-3"><span className="flex items-center gap-3"><span className="size-4 rounded-full ring-1 ring-white/20" style={{ background: c }} />{n}</span><span className="font-bold tabular-nums">{g} g</span></li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-white/45">An illustration of how a colour is built. Your car&apos;s formula is mixed from a reading of its own paint.</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Coats of paint stacking up in section. */
function Coats({ steps }: { steps: [string, string][] }) {
  const looks = ["bg-[repeating-linear-gradient(90deg,#9a9da3_0_3px,#878a90_3px_7px)]", "bg-[#c9c2b0]", `${rainbow}`, "bg-[linear-gradient(180deg,rgb(255_255_255/0.9),rgb(255_255_255/0.4))] ring-1 ring-black/10"];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="flex flex-col-reverse gap-1.5">
        {steps.map(([t], i) => (
          <div key={t} className={`sv-left relative h-16 rounded-[12px] md:h-20 ${looks[i] ?? looks[0]}`}>
            <span className={`absolute top-1/2 left-5 -translate-y-1/2 font-gloock text-xl ${i === 0 ? "text-white" : "text-[#141217]"}`}>{i + 1}. {t}</span>
          </div>
        ))}
      </div>
      <ol className="space-y-5">
        {steps.map(([t, x], i) => (
          <li key={t} className="sv-up flex gap-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#141217] font-figtree text-sm font-bold text-white">{i + 1}</span>
            <div><p className="font-gloock text-2xl">{t}</p><p className="mt-1 text-[#141217]/65">{x}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Title({ kicker, children, className = "", light }: { kicker: string; children: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      <p className={`sv-fade inline-flex items-center gap-3 ${small} ${light ? "text-white/60" : "text-[#141217]/55"}`}><span className={`h-1.5 w-10 rounded-full ${rainbow}`} />{kicker}</p>
      <h2 className="sv-up mt-4 font-gloock text-5xl leading-[0.98] md:text-7xl">{children}</h2>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Kolor Kustoms, home">
      <span aria-hidden className="kk-shift size-9 rounded-full bg-[conic-gradient(#ff2e93,#ff6b1a,#c6ff00,#00e5ff,#7b2cff,#ff2e93)]" />
      <span className={`font-gloock text-2xl leading-none ${light ? "text-white" : ""}`}>Kolor <span className="italic">Kustoms</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <span aria-hidden className={`block h-1.5 ${rainbow}`} />
      <div className="border-b border-[#141217]/[calc(var(--sh)*0.08)] bg-[rgb(251_250_247/calc(0.7+var(--sh)*0.28))] backdrop-blur-lg">
        <div className={`${wrap} flex h-[74px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
            {links.map((l, i) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-semibold transition ${l.key === active ? "bg-[#141217] text-white" : "hover:bg-[#141217]/5"}`}>
                <span aria-hidden className="size-2.5 rounded-full" style={{ background: chips[i * 2].c }} />{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#slip`} className="hidden items-center gap-2 rounded-full bg-[#141217] py-3 pr-3 pl-5 text-[15px] font-semibold text-white transition hover:bg-[#ff2e93] sm:inline-flex">Colour quote <span className="kk-shift size-6 rounded-full bg-[conic-gradient(#ff2e93,#ff6b1a,#c6ff00,#00e5ff,#7b2cff,#ff2e93)]" /></Link>
            <Menu
              id="kk-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5"><i className="block h-0.5 w-5 bg-[#ff2e93]" /><i className="block h-0.5 w-5 bg-[#00e5ff]" /><i className="block h-0.5 w-5 bg-[#c6ff00]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#141217]"
              panelClassName="bg-[#fbfaf7] p-6 text-[#141217]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#141217] px-5 py-3 text-sm font-semibold text-white"
              linkClassName="block border-b border-[#141217]/10 py-4 font-gloock text-5xl transition hover:text-[#ff2e93]"
              currentClassName="italic text-[#ff2e93]"
              bottom={<a href={tel} className="block rounded-full bg-[#141217] py-4 text-center font-semibold text-white">Call 98110 77099</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#141217] text-white">
      <span aria-hidden className={`block h-2 ${rainbow}`} />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-6 font-gloock text-4xl leading-tight md:text-5xl">2,400 colours.<br /><span className="italic text-[#ff2e93]">One is yours.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/45`}>The booth</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#00e5ff]">98110 77099</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#00e5ff]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-white/45`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#c6ff00]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/40`}>© 2026 {info.legalName} · Mayapuri, New Delhi</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#141217] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, color, photo, children }: { kicker: string; title: ReactNode; intro: string; color?: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade inline-flex items-center gap-3 ${small} text-[#141217]/55`}><span className="h-1.5 w-10 rounded-full" style={{ background: color ?? "linear-gradient(90deg,#ff2e93,#ff6b1a,#c6ff00,#00e5ff,#7b2cff)" }} />{kicker}</p>
          <h1 className="ld-blur mt-5 font-gloock text-[clamp(3rem,7.6vw,7rem)] leading-[0.95]" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#141217]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <span aria-hidden className="absolute -inset-3 rotate-3 rounded-[34px]" style={{ background: color }} />
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="relative aspect-[4/5] rounded-[28px]" />
          </div>
        )}
      </div>
    </section>
  );
}

function Strips({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {list.map((s) => (
        <Link key={s.slug} href={to.service(s.slug)} className="group flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_20px_40px_-30px_rgb(20_18_23/0.6)] transition duration-500 hover:-translate-y-2">
          <span className="relative block h-40 overflow-hidden" style={{ background: s.color }}>
            <span className="absolute inset-0 translate-y-full transition duration-500 group-hover:translate-y-0"><Photo photo={s.photo} sizes="(min-width:1024px) 18vw, 90vw" frameClassName="h-full" /></span>
          </span>
          <span className="block h-4" style={{ background: `color-mix(in oklab, ${s.color} 55%, white)` }} />
          <span className="block h-3" style={{ background: `color-mix(in oklab, ${s.color} 25%, white)` }} />
          <span className="flex flex-1 flex-col p-5">
            <span className={`${small} !text-[10px] text-[#141217]/45`}>{s.code}</span>
            <span className="mt-1 font-gloock text-2xl leading-tight">{s.name}</span>
            <span className="mt-2 flex-1 text-sm text-[#141217]/60">{s.line}</span>
            <span className="mt-4 flex items-center justify-between text-sm font-semibold">from {s.from}<ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden /></span>
          </span>
        </Link>
      ))}
    </div>
  );
}

function Finishes() {
  const f: ["gloss" | "satin" | "matte" | "shift", string, string][] = [["gloss", "Gloss", "₹65,000+"], ["satin", "Satin", "₹78,000+"], ["matte", "Matte", "₹82,000+"], ["shift", "Colour-shift", "₹1,25,000+"]];
  return (
    <section className="bg-[#141217] py-20 text-white md:py-28">
      <div className={wrap}>
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <Title kicker="Finishes" light>Pick a<br /><span className="italic">finish.</span></Title>
          <p className="sv-fade max-w-md text-lg text-white/65 md:justify-self-end">Full respray prices for a mid-size hatchback. SUVs and sedans are quoted after inspection.</p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
          {f.map(([k, n, pr], i) => (
            <div key={k} className="sv-up text-center" style={d(i * 0.08)}>
              <Sphere kind={k} className="mx-auto w-full max-w-52" />
              <p className="mt-6 font-gloock text-3xl">{n}</p>
              <p className="mt-1 text-white/60">{pr}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Builds() {
  return (
    <section className="py-20 md:py-28">
      <div className={wrap}>
        <Title kicker="Out of the booth">Recent<br /><span className="italic">builds.</span></Title>
        <div className="mt-12 grid gap-4 md:grid-cols-12">
          {builds.map((b, i) => (
            <figure key={b.t} className={`group sv-up relative overflow-hidden rounded-[26px] ${["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"][i]}`}>
              <Photo photo={b.photo} sizes="(min-width:768px) 58vw, 92vw" frameClassName="aspect-[16/11]" className="transition duration-700 group-hover:scale-105" />
              <figcaption className="absolute bottom-4 left-4 rounded-[16px] bg-white/90 px-4 py-3 backdrop-blur"><p className="font-gloock text-xl">{b.t}</p><p className="text-sm text-[#141217]/60">{b.s}</p></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Slip({ preset }: { preset?: string }) {
  return (
    <section id="slip" className="py-20 md:py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title kicker="Get a quote">What colour<br />are we <span className="italic">thinking?</span></Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-[#141217]/65">Send your car and a colour idea. We&apos;ll reply with a digital mock-up and a fixed quote within 48 hours.</p>
          <div className="sv-up mt-8 hidden lg:block"><FanDeck small /></div>
        </div>
        <div className="sv-up relative lg:col-span-7">
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-40px_rgb(20_18_23/0.45)]">
            <div className={`flex items-center justify-between px-6 py-4 md:px-10 ${rainbow}`}><p className="font-gloock text-2xl text-[#141217]">Colour order</p><p className={`${small} text-[#141217]/70`}>Nº KK-26-0517</p></div>
            <div className="p-6 md:p-10">
              <ContactForm
                fields={[
                  { name: "name", label: "Name", type: "text", required: true, half: true },
                  { name: "phone", label: "WhatsApp", type: "tel", required: true, half: true },
                  { name: "car", label: "Car or bike", type: "text", required: true, half: true },
                  { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
                  { name: "idea", label: "Colour idea (a code, a name or a description)", type: "textarea", rows: 3 },
                ]}
                submitLabel="Get my mock-up"
                successTitle="Mixing it up."
                successMessage="Your mock-up and quote will land in your WhatsApp within 48 hours."
                labelClassName={`${small} !text-[10px] text-[#141217]/55`}
                inputClassName="rounded-[14px] border-2 border-[#141217]/10 bg-[#fbfaf7] px-4 py-3.5 focus:border-[#7b2cff]"
                buttonClassName="mt-2 w-full rounded-full bg-[#141217] py-4 font-semibold text-white transition hover:bg-[#ff2e93]"
                successClassName="font-gloock"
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
      <section className={`${wrap} grid items-center gap-8 pt-10 pb-16 lg:min-h-[calc(100svh-80px)] lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <p className={`ld-fade inline-flex items-center gap-3 ${small} text-[#141217]/55`}><span className={`h-1.5 w-10 rounded-full ${rainbow}`} />Custom paint & wraps · Mayapuri, Delhi</p>
          <h1 className="mt-6 font-gloock text-[clamp(3.4rem,8.6vw,8rem)] leading-[0.92]">
            <span className="ld-up block" style={d(0.05)}>Pick a colour.</span>
            <span className="ld-up block italic" style={d(0.15)}>Any <span className="bg-[linear-gradient(90deg,#ff2e93,#ff6b1a,#7b2cff)] bg-clip-text text-transparent">colour.</span></span>
          </h1>
          <p className="ld-up mt-8 max-w-lg text-lg text-[#141217]/70" style={d(0.3)}>Custom resprays, candy and colour-shift finishes, satin wraps and full body restorations, mixed by hand from 2,400 codes in Delhi&apos;s most colourful booth.</p>
          <div className="ld-up mt-10 flex flex-wrap gap-3" style={d(0.4)}>
            <Link href={`${to.contact}#slip`} className="inline-flex items-center gap-2 rounded-full bg-[#141217] px-7 py-4 font-semibold text-white transition hover:bg-[#ff2e93]">Get a colour quote <ArrowRight className="size-4" aria-hidden /></Link>
            <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#141217] px-7 py-4 font-semibold transition hover:bg-white">See services</Link>
          </div>
        </div>
        <div className="lg:col-span-6"><FanDeck /></div>
      </section>

      <section className="py-16 md:py-24">
        <div className={wrap}>
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <Title kicker="Services">Five ways<br />to <span className="italic">change colour.</span></Title>
            <p className="sv-fade max-w-md text-lg text-[#141217]/65 md:justify-self-end">Hover a strip to see the work behind it.</p>
          </div>
          <div className="mt-12"><Strips /></div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className={wrap}>
          <Title kicker="The mixing room">Weighed,<br /><span className="italic">toner by toner.</span></Title>
          <div className="mt-12"><Mixer /></div>
        </div>
      </section>

      <Finishes />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Title kicker="Coat on coat on coat">Built up<br /><span className="italic">in layers.</span></Title>
          <div className="mt-12"><Coats steps={services[0].steps} /></div>
        </div>
      </section>

      <Builds />

      <section className="pb-8">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {reviews.map(([q, n, c]) => (
            <figure key={n} className="sv-up rounded-[26px] bg-white p-7 shadow-[0_20px_40px_-30px_rgb(20_18_23/0.5)]">
              <span aria-hidden className="block h-2 w-16 rounded-full" style={{ background: c }} />
              <blockquote className="mt-5 font-gloock text-2xl leading-snug">“{q}”</blockquote>
              <figcaption className="mt-5 font-bold" style={{ color: c }}>{n}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Slip />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The booth" title={<>A mixing room <span className="italic">with a booth attached.</span></>} intro="Kolor Kustoms began with a spray gun, a borrowed shed in Mayapuri and a simple belief: your car should be the colour you actually want. Today we mix more than 2,400 codes in-house and paint in a downdraft booth held at 22°C." color="#ff2e93" photo={p.hero} />
      <section className="py-16">
        <div className={`${wrap} grid gap-4 md:grid-cols-4`}>
          {[["2,400+", "Codes mixed in-house"], ["22°C", "Booth temperature, every coat"], ["48 h", "Mock-up and quote"], ["3", "Coats of clear, minimum"]].map(([n, l], i) => (
            <div key={l} className="sv-up rounded-[24px] p-7 text-[#141217]" style={{ background: chips[[0, 1, 2, 3][i]].c }}>
              <p className="font-gloock text-5xl">{n}</p><p className="mt-2 font-semibold">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Title kicker="The people">Steady hands,<br /><span className="italic">sharp eyes.</span></Title></div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {team.map((m, i) => (
              <figure key={m.n} className="sv-up overflow-hidden rounded-[26px] bg-white">
                <div className="relative"><Photo photo={m.photo} sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[4/5]" /><span className="absolute top-4 left-4 size-12 rounded-full ring-4 ring-white" style={{ background: chips[i === 0 ? 4 : 0].c }} /></div>
                <figcaption className="p-6"><p className="font-gloock text-2xl">{m.n}</p><p className="mt-1 text-[#141217]/60">{m.r}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className={wrap}>
          <Title kicker="The chip wall">This season&apos;s<br /><span className="italic">favourites.</span></Title>
          <ul className="sv-kids mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {chips.map((c) => (
              <li key={c.code} className="overflow-hidden rounded-[18px] bg-white shadow-[0_14px_30px_-24px_#000]">
                <span className="block aspect-[4/3]" style={{ background: c.c }} />
                <span className="block p-4"><span className={`${small} !text-[10px] text-[#141217]/45`}>{c.code}</span><span className="block font-gloock text-xl">{c.n}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Finishes />
      <Slip />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Services" title={<>Resprays, wraps <span className="italic">&amp; everything between.</span></>} intro="Every job starts the same way: your car, your colour idea, and a digital mock-up with a fixed quote within 48 hours." />
      <section className="pb-16"><div className={wrap}><Strips /></div></section>
      <section className="py-16">
        <div className={`${wrap} space-y-6`}>
          {services.map((s, i) => (
            <Link key={s.slug} href={to.service(s.slug)} className={`group sv-up grid items-center gap-8 rounded-[30px] bg-white p-4 md:grid-cols-2 md:p-6 ${i % 2 ? "md:[&>*:first-child]:order-last" : ""}`}>
              <div className="relative overflow-hidden rounded-[22px]"><Photo photo={s.photo} sizes="(min-width:768px) 45vw, 90vw" frameClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" /><span className="absolute top-4 left-4 h-3 w-20 rounded-full" style={{ background: s.color }} /></div>
              <div className="p-2 md:p-6">
                <p className={`${small} text-[#141217]/45`}>{s.code} · {s.days}</p>
                <p className="mt-3 font-gloock text-4xl md:text-5xl">{s.name}</p>
                <p className="mt-4 text-lg text-[#141217]/65">{s.line}</p>
                <p className="mt-6 inline-flex items-center gap-2 font-semibold">From {s.from}<ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Finishes />
      <Slip />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`${s.code} · from ${s.from} · ${s.days}`} title={s.name} intro={s.lead} color={s.color} photo={s.photo}>
        <Link href="#slip" className="ld-up mt-8 inline-flex items-center gap-2 rounded-full bg-[#141217] px-7 py-4 font-semibold text-white transition hover:bg-[#ff2e93]" style={d(0.3)}>Get a quote <ArrowRight className="size-4" aria-hidden /></Link>
      </Cover>
      <section className="py-16 md:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div>
            <Title kicker="The spec">In detail.</Title>
            <dl className="sv-kids mt-10 grid gap-3 sm:grid-cols-2">
              {s.spec.map(([k, v], i) => <div key={k} className="rounded-[20px] bg-white p-5"><span aria-hidden className="block h-1.5 w-10 rounded-full" style={{ background: chips[i].c }} /><dt className={`mt-4 ${small} !text-[10px] text-[#141217]/50`}>{k}</dt><dd className="mt-1 font-gloock text-2xl">{v}</dd></div>)}
            </dl>
          </div>
          <div className="sv-up rounded-[28px] p-8 md:p-10" style={{ background: `color-mix(in oklab, ${s.color} 22%, white)` }}>
            <p className="font-gloock text-3xl">Included</p>
            <ul className="mt-6 space-y-4">{s.includes.map((x) => <li key={x} className="flex items-center gap-4 border-b border-[#141217]/10 pb-4 text-lg"><span className="size-4 shrink-0 rounded-full" style={{ background: s.color }} />{x}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className={wrap}>
          <Title kicker="Step by step">How it&apos;s <span className="italic">done.</span></Title>
          <div className="mt-12"><Coats steps={s.steps} /></div>
        </div>
      </section>
      <section className="py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="Questions" className="lg:col-span-4">Good to <span className="italic">know.</span></Title>
          <Faq name={`kk-${s.slug}`} items={s.faq} className="space-y-3 lg:col-span-8" itemClassName="rounded-[20px] bg-white px-6" summaryClassName="py-5 font-gloock text-xl" answerClassName="pb-5 text-lg text-[#141217]/65" icon={<Plus className="size-5" />} />
        </div>
      </section>
      <section className="pb-8">
        <div className={wrap}>
          <p className={`sv-fade ${small} text-[#141217]/50`}>Other services</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.filter((o) => o.slug !== s.slug).map((o) => (
              <Link key={o.slug} href={to.service(o.slug)} className="group sv-up flex items-center gap-4 rounded-[20px] bg-white p-4 transition hover:shadow-lg">
                <span className="size-14 shrink-0 rounded-full transition group-hover:scale-110" style={{ background: o.color }} />
                <span><span className="block font-gloock text-xl leading-tight">{o.name}</span><span className="text-sm text-[#141217]/55">from {o.from}</span></span>
              </Link>
            ))}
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
      <Cover kicker="Get a quote" title={<>Mayapuri, <span className="italic">Phase II.</span></>} intro="Visit the booth by appointment to see the chip wall and test panels in daylight, or send us photos and a colour idea for a mock-up." color="#00e5ff" photo={p.about} />
      <section className="pb-8">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {[["The booth", info.address, "https://maps.google.com/?q=Mayapuri+Industrial+Area+Phase+II+New+Delhi", "#ff2e93"], ["WhatsApp & phone", "98110 77099", tel, "#c6ff00"], ["Email", info.email, `mailto:${info.email}`, "#00e5ff"]].map(([k, v, h, c]) => (
            <a key={k} href={h} className="group sv-up overflow-hidden rounded-[24px] bg-white transition hover:-translate-y-1 hover:shadow-lg">
              <span className="block h-16" style={{ background: c }} />
              <span className="block p-6"><span className={`${small} !text-[10px] text-[#141217]/50`}>{k}</span><span className="mt-2 block font-gloock text-2xl break-words">{v}</span></span>
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-4 grid gap-4 sm:grid-cols-2`}>{info.hours.map(([k, v]) => <p key={k} className="sv-up rounded-[20px] bg-white p-5"><span className={`${small} !text-[10px] text-[#141217]/50`}>{k}</span><span className="mt-1 block font-semibold">{v}</span></p>)}</div>
      </section>
      <Slip />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Colour <span className="italic">questions.</span></>} intro="About quotes and mock-ups, choosing between a respray and a wrap, and time in the booth." />
      <section className="pb-16">
        <div className={`${wrap} space-y-12`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="grid gap-6 lg:grid-cols-12">
              <h2 className="sv-up flex items-center gap-4 font-gloock text-4xl lg:col-span-4"><span className="size-8 shrink-0 rounded-full" style={{ background: chips[i * 2].c }} />{k}</h2>
              <Faq name="kk-faq" items={items} className="space-y-3 lg:col-span-8" itemClassName="rounded-[20px] bg-white px-6" summaryClassName="py-5 font-gloock text-xl" answerClassName="pb-5 text-lg text-[#141217]/65" icon={<Plus className="size-5" />} />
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
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your quotes, vehicles, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[28px] bg-white p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[20px] bg-[#fbfaf7] p-5 ring-1 ring-[#141217]/10",
              tocTitle: `${small} text-[#141217]/55`,
              tocLink: "text-sm text-[#141217]/70 hover:text-[#ff2e93] [&>span]:font-gloock [&>span]:text-[#7b2cff]",
              section: "border-t border-[#141217]/10 py-8 first:border-0 first:pt-0",
              h2: "font-gloock text-3xl",
              num: "mr-3 text-[#ff2e93]",
              p: "mt-4 leading-relaxed text-[#141217]/70",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#141217]/70 before:mt-1.5 before:size-3 before:shrink-0 before:rounded-full before:bg-[conic-gradient(#ff2e93,#c6ff00,#00e5ff,#7b2cff,#ff2e93)] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
