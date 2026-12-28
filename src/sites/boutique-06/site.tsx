import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { collection, cutters, faq, info, links, measures, p, services, steps, to, words, type Service } from "./data";

/*
 * Monochrome Men, the website: "The Cutting Room". The landing page is a cloth room of sliding bolts and a fit guide;
 * the website is the bench where a suit is made: the home page opens on dark suiting with a jacket pattern being
 * chalked onto it, line by line; a lapel picker switches notch, peak and shawl without any script; the wardrobe hangs
 * in garment bags with order tickets; the client's measurements are written into a ruled order book; and every
 * booking is a slip from that book.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-bodoni";
const small = "text-[11px] font-semibold tracking-[0.28em] uppercase";
const camel = "#c19a6b";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Bench pieces ───────────────────────── */

/** A four-hole suit button. */
function Button({ size = 28, color = camel }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 30 30" width={size} height={size} aria-hidden>
      <circle cx="15" cy="15" r="13" fill={color} />
      <circle cx="15" cy="15" r="10" fill="none" stroke="#1b1b1d" strokeOpacity=".25" strokeWidth="1.2" />
      {[[11.5, 11.5], [18.5, 11.5], [11.5, 18.5], [18.5, 18.5]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.7" fill="#1b1b1d" />)}
    </svg>
  );
}

const chalk: [string, number][] = [
  ["M96 52 L178 30 C184 78 204 106 246 114 L262 300 L250 468 L74 476 L64 300 C60 196 74 120 96 52Z", 0.2],
  ["M96 52 C116 126 130 196 158 262", 0.9],
  ["M188 206 L197 336 L206 206", 1.3],
  ["M98 344 L172 338", 1.55],
  ["M150 128 V430 M142 142 L150 128 L158 142 M142 416 L150 430 L158 416", 1.75],
  ["M70 240 Q160 232 258 240", 2.05],
];

/** The home page's hero: a jacket front chalked onto dark suiting. */
function Chalk() {
  return (
    <div className="mm-pin relative mx-auto aspect-[4/5] w-full max-w-md overflow-clip rounded-[2px] bg-[#26262a] shadow-[0_50px_80px_-40px_rgb(0_0_0/0.9)]" role="img" aria-label="A jacket front pattern chalked onto charcoal suiting, with chest and waist measurements">
      <svg viewBox="0 0 330 520" className="absolute inset-0 h-full w-full" aria-hidden>
        {chalk.map(([path, delay], i) => (
          <path key={i} className="mm-chalk" pathLength={1} d={path} style={d(delay)} fill="none" stroke="#f2efe9" strokeOpacity={i === 5 ? 0.45 : 0.85} strokeWidth={i ? 1.6 : 2.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={i === 5 ? "0.01 0.012" : undefined} />
        ))}
        {[300, 360].map((y) => <circle key={y} cx="150" cy={y} r="6" fill="none" stroke="#f2efe9" strokeOpacity=".7" strokeWidth="1.5" />)}
      </svg>
      <span className={`ld-fade absolute top-[44%] left-[64%] text-sm text-[#f2efe9]/80 ${serif} italic`} style={d(2.2)}>chest 104</span>
      <span className={`ld-fade absolute top-[66%] left-[8%] text-sm text-[#f2efe9]/80 ${serif} italic`} style={d(2.4)}>pocket 14</span>
      <span className={`ld-fade absolute top-[6%] left-[62%] text-sm text-[#f2efe9]/80 ${serif} italic`} style={d(2.6)}>shoulder 46.5</span>
      <span className="absolute right-5 bottom-5 rotate-[-4deg] rounded-[2px] bg-[#f2efe9] px-3 py-2 text-[#1b1b1d] shadow-lg">
        <span className={`${small} block text-[9px] text-[#1b1b1d]/55`}>Pattern no.</span>
        <span className={`${serif} block text-2xl italic leading-none`}>1986 / K.D.</span>
      </span>
    </div>
  );
}

const lapels: [string, string, string][] = [
  ["notch", "M198 62 L150 72 L118 172 L138 178 L126 198 L198 334", "The everyday lapel: business, travel, most of life."],
  ["peak", "M198 62 L150 72 L110 168 L156 148 L130 198 L198 334", "Points up and out: double-breasted, evenings, weddings."],
  ["shawl", "M198 62 L150 72 C104 150 116 250 198 334", "One smooth curve: dinner jackets and velvet."],
];

/** Choose a lapel: three radio buttons switch the drawing, no script. */
function LapelPicker() {
  return (
    <div className="group grid items-center gap-10 lg:grid-cols-2">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-sm rounded-[2px] bg-[#f2efe9] p-6">
        {lapels.map(([k, path]) => (
          <svg key={k} viewBox="0 0 400 480" className={`h-full w-full ${{ notch: "group-has-[#mm-peak:checked]:hidden group-has-[#mm-shawl:checked]:hidden", peak: "hidden group-has-[#mm-peak:checked]:block", shawl: "hidden group-has-[#mm-shawl:checked]:block" }[k]}`} aria-hidden>
            <path d="M170 66 L200 130 L230 66Z" fill="#fff" stroke="#1b1b1d" strokeWidth="2" />
            <path d="M192 94 L208 94 L214 240 L200 262 L186 240Z" fill={camel} />
            {[0, 1].map((m) => (
              <g key={m} transform={m ? "translate(400 0) scale(-1 1)" : undefined}>
                <path d="M150 72 L84 94 L66 470 L198 470 L198 334" fill="#2c2c30" stroke="#1b1b1d" strokeWidth="2" strokeLinejoin="round" />
                <path d={path} fill="#38383d" stroke="#1b1b1d" strokeWidth="2" strokeLinejoin="round" />
              </g>
            ))}
            {[372, 420].map((y) => <circle key={y} cx="200" cy={y} r="8" fill={camel} />)}
            <path d="M96 300 L150 296" stroke="#f2efe9" strokeOpacity=".5" strokeWidth="2" />
          </svg>
        ))}
      </div>
      <fieldset>
        <legend className={`${small} text-[#c19a6b]`}>Choose a lapel</legend>
        <div className="mt-6 grid gap-3">
          {lapels.map(([k, , text], i) => (
            <label key={k} className="flex cursor-pointer items-start gap-4 rounded-[2px] border border-[#f2efe9]/15 p-5 transition hover:border-[#f2efe9]/40 has-[:checked]:border-[#c19a6b] has-[:checked]:bg-[#c19a6b]/10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#c19a6b]">
              <input type="radio" name="mm-lapel" id={`mm-${k}`} defaultChecked={i === 0} className="mt-2 size-4 accent-[#c19a6b]" />
              <span>
                <span className={`${serif} block text-3xl capitalize`}>{k} lapel</span>
                <span className="mt-1 block text-[#f2efe9]/65">{text}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

/** A garment bag on the rail, with its order ticket. */
function Bag({ s, className = "" }: { s: Service; className?: string }) {
  return (
    <Link href={to.service(s.slug)} className={`group relative block pt-10 ${className}`}>
      <svg aria-hidden viewBox="0 0 60 44" className="absolute top-0 left-1/2 h-11 w-16 -translate-x-1/2"><path d="M30 40 V28 M30 28 C30 20 40 20 40 12 C40 4 30 2 26 8" fill="none" stroke={camel} strokeWidth="3" strokeLinecap="round" /><path d="M4 42 L30 28 L56 42" fill="none" stroke={camel} strokeWidth="3" strokeLinecap="round" /></svg>
      <div className="relative rounded-t-[40%_14%] rounded-b-[4px] bg-[#2a2a2e] p-4 pt-8 shadow-[0_40px_50px_-30px_rgb(0_0_0/0.8)] transition duration-500 group-hover:-translate-y-1">
        <span aria-hidden className="absolute top-6 bottom-4 left-1/2 w-px border-l border-dashed border-[#f2efe9]/20" />
        <div className="relative mx-auto w-[78%] overflow-clip rounded-[3px] border-4 border-[#3a3a3f]"><Photo photo={s.photo} sizes="(min-width:1024px) 22vw, (min-width:640px) 40vw, 80vw" frameClassName="aspect-[3/4]" className="grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" /></div>
        <div className="relative mt-5 flex items-end justify-between gap-3">
          <div>
            <p className={`${serif} text-[1.8rem] leading-tight`}>{s.name}</p>
            <p className="mt-1 text-sm text-[#f2efe9]/60">{s.line}</p>
          </div>
          <span className="relative shrink-0 rotate-3 rounded-[2px] bg-[#f2efe9] px-3 pt-4 pb-2 text-center text-[#1b1b1d] shadow transition group-hover:rotate-0">
            <span aria-hidden className="absolute top-1.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-[#2a2a2e]" />
            <span className={`${small} block text-[8px] text-[#1b1b1d]/55`}>No. {s.no}</span>
            <span className="block text-[13px] font-semibold whitespace-nowrap">{s.from}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

function Rail({ list = services }: { list?: Service[] }) {
  return (
    <div className="relative">
      <span aria-hidden className="absolute inset-x-0 top-1 hidden h-1.5 rounded-full bg-[linear-gradient(90deg,#8a6a45,#c19a6b,#8a6a45)] lg:block" />
      <div className="sv-kids grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{list.map((s, i) => <Bag key={s.slug} s={s} className={i % 3 === 1 ? "lg:mt-10" : ""} />)}</div>
    </div>
  );
}

/** A page from the order book: ruled paper, the client's measurements in ink. */
function Ledger() {
  return (
    <div className="mm-ruled relative rotate-[0.6deg] rounded-[2px] bg-[#f2efe9] px-6 py-8 pl-14 text-[#1b1b1d] shadow-[0_50px_70px_-40px_rgb(0_0_0/0.9)] md:px-10 md:pl-20">
      <span aria-hidden className="absolute inset-y-0 left-8 w-px bg-[#b3413a]/60 md:left-12" />
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#1b1b1d] pb-3">
        <p className={`${serif} text-3xl italic`}>Order book</p>
        <p className={`${small} text-[#1b1b1d]/55`}>Client 2,418 · Two-piece · cm</p>
      </div>
      <dl className="sv-kids mt-2 grid gap-x-10 sm:grid-cols-2">
        {measures.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-3 border-b border-[#1b1b1d]/10 py-2.5">
            <dt className="text-sm text-[#1b1b1d]/60">{k}</dt>
            <dd className={`${serif} text-2xl italic text-[#24345e]`}>{v}</dd>
          </div>
        ))}
      </dl>
      <p className={`${serif} mt-6 text-xl italic text-[#24345e]`}>Notes: right shoulder 1 cm low; prefers a slim sleeve; no break.</p>
      <p className={`${small} mt-4 text-[#1b1b1d]/45`}>+ 16 further measurements</p>
    </div>
  );
}

/** The four steps, joined by a basting thread. */
function Basting({ list = steps }: { list?: [string, string][] }) {
  return (
    <ol className="sv-kids relative grid gap-8 md:grid-cols-4">
      <span aria-hidden className="absolute top-7 right-8 left-8 hidden border-t-2 border-dashed border-[#f2efe9]/35 md:block" />
      {list.map(([t, x], i) => (
        <li key={t} className="relative">
          <span className={`relative grid size-14 place-items-center rounded-full border border-[#c19a6b] bg-[#1b1b1d] ${serif} text-2xl italic text-[#c19a6b]`}>{i + 1}</span>
          <p className={`${serif} mt-6 text-3xl`}>{t}</p>
          <p className="mt-2 leading-relaxed text-[#f2efe9]/65">{x}</p>
        </li>
      ))}
    </ol>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Monochrome Men, home">
      <Button size={32} />
      <span className="leading-none">
        <span className={`${serif} block text-[28px] tracking-[-0.02em]`}>Monochrome<span className="text-[#c19a6b]">.</span></span>
        <span className="block text-[9.5px] font-semibold tracking-[0.36em] text-[#f2efe9]/55">TAILORS SINCE 1986 · COLABA</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#f2efe9]/[calc(0.06+var(--sh)*0.08)] bg-[rgb(27_27_29/calc(0.78+var(--sh)*0.2))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[80px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[15px] font-medium transition ${l.key === active ? "text-[#c19a6b]" : "text-[#f2efe9]/70 hover:text-[#f2efe9]"}`}>
                {l.label}{l.key === active && <span aria-hidden className="absolute inset-x-0 -bottom-0.5 border-b border-dashed border-[#c19a6b]" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#book`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-[2px] bg-[#c19a6b] px-5 py-3 text-[15px] font-semibold text-[#1b1b1d] transition hover:bg-[#f2efe9] sm:inline-flex">Book a fitting</Link>
            <Menu
              id="mm-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5" aria-hidden><span className="h-px w-6 bg-[#1b1b1d]" /><span className="h-px w-4 bg-[#1b1b1d]" /><span className="h-px w-6 bg-[#1b1b1d]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-[2px] bg-[#c19a6b]"
              panelClassName="mm-pin bg-[#1b1b1d] p-6 text-[#f2efe9]"
              top={<Logo />}
              closeClassName="rounded-[2px] bg-[#c19a6b] px-5 py-3 text-sm font-semibold text-[#1b1b1d]"
              linkClassName="block border-b border-[#f2efe9]/10 py-4 font-bodoni text-4xl transition hover:text-[#c19a6b]"
              currentClassName="italic text-[#c19a6b]"
              bottom={<a href={tel} className="block rounded-[2px] border border-[#c19a6b] py-4 text-center font-semibold text-[#c19a6b]">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mm-pin border-t border-[#f2efe9]/10 bg-[#141416]">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo />
          <p className={`${serif} mt-8 text-[clamp(2.4rem,5vw,4rem)] leading-[1.02]`}>Cut for you.<br /><span className="italic text-[#c19a6b]">Not for a size chart.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#c19a6b]`}>The cutting room</p>
          <p className="mt-4 text-[#f2efe9]/75">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f2efe9]/75 hover:text-[#c19a6b]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block break-all text-[#f2efe9]/75 hover:text-[#c19a6b]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#c19a6b]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f2efe9]/70 transition hover:text-[#c19a6b]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f2efe9]/10 py-6 text-xs text-[#f2efe9]/45`}>© 2026 {info.legalName} · Colaba, Mumbai</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-[2px] focus:bg-[#c19a6b] focus:px-4 focus:py-2 focus:text-[#1b1b1d]">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, center, dark }: { kicker: string; children: ReactNode; center?: boolean; dark?: boolean }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`${small} ${dark ? "text-[#8a6a45]" : "text-[#c19a6b]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02] tracking-[-0.02em]`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#c19a6b]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-4 text-[clamp(3rem,7.4vw,6.4rem)] leading-[0.98] tracking-[-0.03em] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#f2efe9]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="overflow-clip rounded-[2px]"><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" /></div>
            <span className="absolute -bottom-5 -left-5"><Button size={56} /></span>
          </div>
        )}
      </div>
    </section>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="book" className="scroll-mt-28 bg-[#c19a6b] py-20 text-[#1b1b1d] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Appointments" dark>Book a fitting.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#1b1b1d]/80">At the Colaba store, or we come to your office or home anywhere in Mumbai. The first appointment takes about an hour and carries no obligation.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[#1b1b1d]/20 pb-2"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="mm-ruled relative bg-[#f2efe9] p-6 pl-12 shadow-[0_40px_60px_-30px_rgb(0_0_0/0.5)] md:p-10 md:pl-16">
            <span aria-hidden className="absolute inset-y-0 left-7 w-px bg-[#b3413a]/60 md:left-10" />
            <p className={`${serif} text-4xl italic`}>Order book · new client</p>
            <div className="mt-8">
              <ContactForm
                fields={[
                  { name: "name", label: "Name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                  { name: "garment", label: "Garment", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                  { name: "where", label: "Where", type: "select", options: ["Colaba store", "My office", "My home"], half: true },
                  { name: "date", label: "Preferred date", type: "date", half: true },
                  { name: "occasion", label: "Occasion (if any)", type: "text", half: true },
                ]}
                submitLabel="Write me in"
                successTitle="You're in the book."
                successMessage="Your tailor will call to confirm the time and address."
                labelClassName="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1b1b1d]/55"
                inputClassName="mt-1.5 w-full border-0 border-b border-[#1b1b1d]/30 bg-transparent px-0 py-3 text-[#1b1b1d] outline-none transition focus:border-[#1b1b1d]"
                buttonClassName="flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#1b1b1d] px-6 py-4 font-semibold text-[#f2efe9] transition hover:bg-[#33333a]"
                successClassName="p-8 text-center text-[#1b1b1d] [&_h3]:font-bodoni [&_h3]:text-4xl [&_h3]:italic"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Questions({ name, items }: { name: string; items: [string, string][] }) {
  return (
    <Faq
      name={name}
      items={items}
      className="divide-y divide-[#f2efe9]/10 border-y border-[#f2efe9]/10"
      itemClassName=""
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-6 font-bodoni text-2xl"
      answerClassName="pb-6 leading-relaxed text-[#f2efe9]/70"
      icon={<span className="shrink-0 transition duration-500 group-open:rotate-180"><Button size={22} /></span>}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade ${small} text-[#c19a6b]`}>Made to measure · Colaba, Mumbai</p>
            <h1 className={`ld-blur ${serif} mt-4 text-[clamp(3.4rem,8.4vw,7.6rem)] leading-[0.92] tracking-[-0.035em]`} style={d(0.08)}>Drawn in chalk.<br /><span className="italic text-[#c19a6b]">Cut for you.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#f2efe9]/70" style={d(0.2)}>Suits, bandhgalas and shirts made from your own paper pattern: 28 measurements, two fittings, Italian, English and Indian cloth, ready in three to four weeks.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#book`} className="inline-flex items-center gap-2 rounded-[2px] bg-[#c19a6b] px-7 py-4 font-semibold text-[#1b1b1d] transition hover:bg-[#f2efe9]">Book a fitting <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-[2px] border border-[#f2efe9]/25 px-7 py-4 font-semibold transition hover:border-[#f2efe9]">The wardrobe</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-5" style={d(0.1)}><Chalk /></div>
        </div>
      </section>

      <section className="mm-pin bg-[#141416] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The wardrobe">On the rail.</Heading>
          <div className="mt-14"><Rail list={services.slice(0, 3)} /></div>
          <Link href={to.services} className="sv-up mt-12 inline-flex items-center gap-2 font-semibold text-[#c19a6b] hover:underline">All five, with alterations and weddings <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Details are yours">Notch, peak or shawl?</Heading>
          <div className="mt-14"><LapelPicker /></div>
        </div>
      </section>

      <section className="mm-pin bg-[#141416] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Your pattern">28 measurements, and how you stand.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f2efe9]/70">Every client gets a page in the order book and a paper pattern of their own. We note posture too, the low shoulder and the forward neck, because that&apos;s where off-the-rack suits fail.</p>
          </div>
          <div className="sv-up lg:col-span-7"><Ledger /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How it works">Four steps of patience.</Heading>
          <div className="mt-14"><Basting /></div>
        </div>
      </section>

      <section className="mm-pin bg-[#141416] py-20 md:py-28">
        <div className={wrap}>
          <div className="grid gap-12 lg:grid-cols-2">
            {words.map(([q, who], i) => (
              <figure key={who} className={`sv-up ${i ? "lg:mt-24" : ""}`}>
                <span aria-hidden className={`${serif} block text-8xl leading-none text-[#c19a6b]`}>&ldquo;</span>
                <blockquote className={`${serif} -mt-6 text-[clamp(1.7rem,2.8vw,2.4rem)] leading-snug italic`}>{q}</blockquote>
                <figcaption className={`${small} mt-6 text-[#f2efe9]/55`}>{who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Book />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The house" title={<>Tailors <span className="italic text-[#c19a6b]">since 1986.</span></>} intro="Monochrome began as a two-man cutting room on Mereweather Road. It is still a cutting room first: every suit is drafted, cut and basted on the premises, and the person who measures you is the person who fits you." photo={p.about} />
      <section className="mm-pin bg-[#141416] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="At the bench" center>Who will measure you.</Heading>
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {cutters.map(([n, r, ph], i) => (
              <figure key={n} className={`sv-up ${i ? "sm:mt-16" : ""}`}>
                <div className="overflow-clip rounded-[2px]"><Photo photo={ph} sizes="(min-width:640px) 40vw, 90vw" frameClassName="aspect-[4/5]" className="grayscale" /></div>
                <figcaption className="mt-5 flex items-center gap-4"><Button size={26} /><span><span className={`${serif} block text-3xl`}>{n}</span><span className={`${small} text-[#c19a6b]`}>{r}</span></span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The cutting room">Paper, chalk and shears.</Heading>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[p.gallery[0], p.gallery[3], p.hero, p.gallery[5]].map((ph, i) => (
              <div key={ph.src} className={`sv-up overflow-clip rounded-[2px] ${i % 2 ? "md:mt-12" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" frameClassName="aspect-[3/4]" className="grayscale transition duration-700 hover:grayscale-0" /></div>
            ))}
          </div>
        </div>
      </section>
      <section className="mm-pin bg-[#141416] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How it works">Four steps of patience.</Heading>
          <div className="mt-14"><Basting /></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The wardrobe" title={<>Five orders, <span className="italic text-[#c19a6b]">one pattern.</span></>} intro="Suits, bandhgalas, shirts, whole wedding wardrobes, and alterations to the suits you already own. Everything we make starts from the same paper pattern, drafted for you." />
      <section className={`${wrap} pb-24`}><Rail /></section>
      <section className="mm-pin bg-[#141416] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Also on the rail">Separates &amp; shoes.</Heading>
          <ul className="sv-kids mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {collection.map(([n, pr, ph]) => (
              <li key={n}>
                <div className="overflow-clip rounded-[2px]"><Photo photo={ph} sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-square" className="grayscale transition duration-700 hover:grayscale-0" /></div>
                <p className={`${serif} mt-4 text-2xl`}>{n}</p>
                <p className="text-sm text-[#c19a6b]">{pr}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Details are yours">Notch, peak or shawl?</Heading>
          <div className="mt-14"><LapelPicker /></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`Order no. ${s.no} · ${s.weeks}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap items-center gap-4" style={d(0.3)}>
          <span className={`${serif} rounded-[2px] border border-[#c19a6b]/50 px-5 py-3 text-xl italic text-[#c19a6b]`}>{s.from}</span>
          <Link href={`${to.contact}#book`} className="inline-flex items-center gap-2 rounded-[2px] bg-[#c19a6b] px-7 py-4 font-semibold text-[#1b1b1d] transition hover:bg-[#f2efe9]">Book a fitting <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="mm-pin bg-[#141416] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The ticket">The details.</Heading>
          <dl className="sv-kids mt-12 grid gap-px overflow-clip rounded-[2px] bg-[#f2efe9]/10 sm:grid-cols-2 lg:grid-cols-4">
            {s.details.map(([k, v]) => <div key={k} className="bg-[#1b1b1d] p-7"><dt className={`${small} text-[#c19a6b]`}>{k}</dt><dd className={`${serif} mt-3 text-3xl`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How it works">From chalk to collection.</Heading>
          <div className="mt-14"><Basting /></div>
        </div>
      </section>
      <section className="mm-pin bg-[#141416] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">Clients ask.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`mm-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The wardrobe">Also on the rail.</Heading>
          <div className="mt-14"><Rail list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Book preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="The cutting room" title={<>4 Mereweather Road, <span className="italic text-[#c19a6b]">Colaba.</span></>} intro="A short walk from the Gateway of India. Come in for a fitting, or we'll come to your office or home anywhere in Mumbai." photo={p.tall} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-px overflow-clip rounded-[2px] bg-[#f2efe9]/10 md:grid-cols-3">
          <div className="bg-[#1b1b1d] p-8"><p className={`${small} text-[#c19a6b]`}>Address</p><p className={`${serif} mt-3 text-2xl`}>{info.address}</p></div>
          <div className="bg-[#1b1b1d] p-8"><p className={`${small} text-[#c19a6b]`}>Call or write</p><a href={tel} className={`${serif} mt-3 block text-3xl hover:text-[#c19a6b]`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#f2efe9]/70 hover:text-[#c19a6b]">{info.email}</a></div>
          <div className="bg-[#1b1b1d] p-8"><p className={`${small} text-[#c19a6b]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#f2efe9]/50">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Before the <span className="italic text-[#c19a6b]">first fitting.</span></>} intro="Fittings and timing, cloth and cost, payment, cancellations and alterations." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><p className={`${serif} text-6xl italic text-[#c19a6b]`}>0{gi + 1}</p><h2 className={`sv-up ${serif} mt-2 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`mm-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Book />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles appointments, orders, your measurements and payments.`} />
      <section className={`${wrap} pb-24`}>
        <div className="mm-ruled relative rounded-[2px] bg-[#f2efe9] p-6 pl-12 text-[#1b1b1d] md:p-12 md:pl-20">
          <span aria-hidden className="absolute inset-y-0 left-7 w-px bg-[#b3413a]/60 md:left-12" />
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[2px] bg-[#1b1b1d] p-5 text-[#f2efe9]",
              tocTitle: `${small} text-[#c19a6b]`,
              tocLink: "text-sm text-[#f2efe9]/75 hover:text-[#c19a6b]",
              section: "border-t border-[#1b1b1d]/15 py-8 first:border-0 first:pt-0",
              h2: "font-bodoni text-3xl",
              num: "mr-3 italic text-[#8a6a45]",
              p: "mt-4 leading-relaxed text-[#1b1b1d]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#1b1b1d]/80 before:mt-2.5 before:h-px before:w-4 before:shrink-0 before:bg-[#8a6a45] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#c19a6b]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#c19a6b]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
