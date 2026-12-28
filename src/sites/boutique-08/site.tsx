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
import { faq, info, links, p, pledge, services, sizes, to, words, type Service } from "./data";

/*
 * Petite Pastel, the website: "Building Blocks & the Wash Test". The landing page is floating pastel shapes and
 * height bars; the website is the playroom floor: the home page headline is a stack of wooden alphabet blocks that
 * drop in and bounce; each age range is a toy block with its own colour; the cotton pledge is sewn-on patches; a
 * washing machine spins a romper while a counter runs to 50 washes as you scroll; the gift box lifts its lid; and a
 * height chart on the wall finds your child's size.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const display = "font-bricolage";
const small = "text-[12px] font-bold tracking-[0.18em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const blockColors = ["#ffb3c6", "#8fd0f8", "#ffd76a", "#a8e0a0", "#c9b6ff"];

/* ───────────────────────── Playroom pieces ───────────────────────── */

/** A word spelled in wooden alphabet blocks that drop in and bounce. */
function Blocks({ word, start = 0, offset = 0, className = "" }: { word: string; start?: number; offset?: number; className?: string }) {
  return (
    <span className={`flex flex-wrap gap-1.5 md:gap-2.5 ${className}`} aria-hidden>
      {word.split("").map((ch, i) => (
        <span key={i} className={`pp-drop grid size-[clamp(3rem,8.4vw,6.4rem)] place-items-center rounded-[14%] text-[clamp(1.9rem,5.6vw,4.4rem)] font-extrabold text-[#3b3355] shadow-[inset_-5px_-6px_0_rgb(0_0_0/0.12),0_10px_18px_-10px_rgb(59_51_85/0.5)] ${display}`} style={{ ...d(start + i * 0.09), background: blockColors[(i + offset) % blockColors.length], rotate: `${[-4, 3, -2, 5, -3, 2][(i + offset) % 6]}deg` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** A toy block for one age range. */
function Toy({ s, className = "" }: { s: Service; className?: string }) {
  return (
    <Link href={to.service(s.slug)} className={`group relative block rounded-[2rem] p-3 shadow-[inset_-8px_-10px_0_rgb(0_0_0/0.07)] transition duration-300 hover:-translate-y-1.5 hover:rotate-[-1deg] ${className}`} style={{ background: s.color }}>
      <div className="overflow-clip rounded-[1.5rem] border-4 border-white"><Photo photo={s.photo} sizes="(min-width:1024px) 26vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[5/4]" className="transition duration-700 group-hover:scale-105" /></div>
      <div className="px-3 pt-5 pb-3">
        <span className="inline-block rounded-full bg-white px-3 py-1 text-sm font-bold" style={{ color: s.deep }}>{s.age}</span>
        <p className={`${display} mt-3 text-[1.9rem] leading-tight font-extrabold`}>{s.name}</p>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[#3b3355]/75">{s.line}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: s.deep }}>Have a look <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
      </div>
    </Link>
  );
}

function Floor({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{list.map((s, i) => <Toy key={s.slug} s={s} className={i % 3 === 1 ? "lg:mt-8" : ""} />)}</div>;
}

/** The cotton pledge as sewn-on patches. */
function Patches() {
  return (
    <ul className="sv-kids grid grid-cols-2 gap-4 md:grid-cols-3">
      {pledge.map(([t, c], i) => (
        <li key={t} className="rounded-[1.4rem] p-1.5" style={{ background: c, rotate: `${[-2, 1.5, -1, 2, -1.5, 1][i]}deg` }}>
          <div className="grid min-h-28 place-items-center rounded-[1.1rem] border-2 border-dashed border-[#3b3355]/35 p-4 text-center">
            <p className={`${display} text-xl leading-tight font-bold md:text-2xl`}>{t}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A washing machine spinning a romper, with a scroll-driven counter to 50 washes. */
function Washer() {
  return (
    <div className="relative mx-auto w-full max-w-sm" role="img" aria-label="A washing machine spinning a pastel romper; the counter reads 50 washes">
      <div className="rounded-[2.2rem] bg-white p-5 shadow-[0_30px_50px_-30px_rgb(59_51_85/0.5)] ring-1 ring-[#3b3355]/10">
        <div className="flex items-center justify-between px-2">
          <div className="flex gap-2">{["#ffb3c6", "#8fd0f8", "#a8e0a0"].map((c) => <span key={c} className="size-3 rounded-full" style={{ background: c }} />)}</div>
          <span className="rounded-lg bg-[#3b3355] px-3 py-1.5 font-mono text-lg font-bold text-[#a8e0a0]"><span className="pp-count" /> washes</span>
        </div>
        <div className="mt-5 grid aspect-square place-items-center rounded-full bg-[#eef0f6] p-5">
          <div className="grid size-full place-items-center rounded-full border-[10px] border-[#d9dcea] bg-[radial-gradient(circle_at_35%_30%,#dff3ff,#9fd3f3)]">
            <svg viewBox="0 0 100 100" className="pp-spin size-[70%]" aria-hidden>
              <path d="M34 22 L46 18 Q50 24 54 18 L66 22 L74 34 L66 40 L64 36 L64 70 Q64 80 56 80 L54 80 L50 72 L46 80 L44 80 Q36 80 36 70 L36 36 L34 40 L26 34Z" fill="#ffb3c6" stroke="#3b3355" strokeWidth="2" strokeLinejoin="round" />
              {[40, 50, 60].map((y) => <circle key={y} cx="50" cy={y - 8} r="2.2" fill="#fff" stroke="#3b3355" strokeWidth="1" />)}
              {[[20, 60], [80, 30], [76, 72], [26, 82]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="#fff" fillOpacity=".8" />)}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A gift box whose lid lifts on hover. */
function GiftBox({ name, price, note, color }: { name: string; price: string; note: string; color: string }) {
  return (
    <div className="group text-center">
      <div className="relative mx-auto h-44 w-48">
        <div className="absolute inset-x-2 bottom-0 h-28 rounded-b-xl" style={{ background: color }}>
          <span className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[#3b3355]/80" />
        </div>
        <div className="absolute inset-x-0 bottom-24 h-10 rounded-lg shadow-md transition duration-500 group-hover:-translate-y-6 group-hover:-rotate-6" style={{ background: color }}>
          <span className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[#3b3355]/80" />
          <svg viewBox="0 0 60 30" className="absolute -top-6 left-1/2 h-8 w-16 -translate-x-1/2" aria-hidden><path d="M30 28 C18 4 4 10 10 22 C14 28 26 28 30 28 C34 28 46 28 50 22 C56 10 42 4 30 28Z" fill="#3b3355" fillOpacity=".85" /></svg>
        </div>
      </div>
      <p className={`${display} mt-5 text-2xl font-extrabold`}>{name}</p>
      <p className="mt-1 text-[#3b3355]/70">{note}</p>
      <p className="mt-2 inline-block rounded-full bg-[#3b3355] px-4 py-1.5 font-bold text-white">{price}</p>
    </div>
  );
}

/** A height chart on the wall: find their size by height. */
function HeightChart() {
  return (
    <div className="relative mx-auto max-w-xl rounded-[2rem] bg-white p-6 shadow-[0_30px_50px_-30px_rgb(59_51_85/0.5)] md:p-8">
      <div className="flex gap-5">
        <div className="pp-ruler relative w-12 shrink-0 rounded-xl bg-[#ffd76a]" aria-hidden>
          {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="absolute left-0 text-[10px] font-bold text-[#3b3355]/70" style={{ bottom: `${(i / 6) * 100 + 2}%`, left: "50%", translate: "-50% 0" }}>{[60, 72, 84, 96, 108, 120][i]}</span>)}
        </div>
        <ol className="flex flex-1 flex-col-reverse gap-2">
          {sizes.map(([age, h], i) => (
            <li key={age} className="flex items-center justify-between gap-3 rounded-xl px-4 py-3" style={{ background: `${blockColors[i % 5]}55` }}>
              <span className={`${display} text-xl font-extrabold`}>{age}</span>
              <span className="text-sm font-semibold text-[#3b3355]/75">{h}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-5 text-center text-sm font-semibold text-[#3b3355]/70">Go by height, not age. Between sizes? Size up, they grow fast!</p>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2" aria-label="Petite Pastel, home">
      <span aria-hidden className="flex -space-x-1">
        {["P", "P"].map((c, i) => <span key={i} className={`grid size-9 place-items-center rounded-lg text-lg font-extrabold text-[#3b3355] shadow-[inset_-3px_-3px_0_rgb(0_0_0/0.12)] ${display}`} style={{ background: blockColors[i], rotate: i ? "6deg" : "-6deg" }}>{c}</span>)}
      </span>
      <span className={`${display} text-[24px] leading-none font-extrabold ${light ? "text-white" : ""}`}>petite <span className={light ? "text-[#ffb3c6]" : "text-[#e0577f]"}>pastel</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(255_250_245/calc(0.84+var(--sh)*0.14))] shadow-[0_10px_30px_-20px_rgb(59_51_85/calc(var(--sh)*0.45))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
            {links.slice(0, 3).map((l, i) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-4 py-2 text-[15px] font-bold transition ${l.key === active ? "text-[#3b3355]" : "text-[#3b3355]/70 hover:bg-white"}`} style={l.key === active ? { background: blockColors[i] } : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#visit`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#3b3355] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[#e0577f] sm:inline-flex">Book a play visit</Link>
            <Menu
              id="pp-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="grid grid-cols-2 gap-1" aria-hidden>{blockColors.slice(0, 4).map((c) => <span key={c} className="size-2.5 rounded-[3px]" style={{ background: c }} />)}</span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-2xl bg-[#3b3355]"
              panelClassName="bg-[#fffaf5] p-6 text-[#3b3355]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#3b3355] px-5 py-3 text-sm font-bold text-white"
              linkClassName="block border-b-2 border-dotted border-[#3b3355]/15 py-4 font-bricolage text-4xl font-extrabold transition hover:text-[#e0577f]"
              currentClassName="text-[#e0577f]"
              bottom={<a href={tel} className="block rounded-full bg-[#ffb3c6] py-4 text-center font-bold text-[#3b3355]">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3b3355] text-white">
      <div aria-hidden className="flex h-3">{Array.from({ length: 5 }, (_, i) => <span key={i} className="flex-1" style={{ background: blockColors[i] }} />)}</div>
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-8 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] font-extrabold`}>Soft clothes for<br /><span className="text-[#ffd76a]">big adventures.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#ffb3c6]`}>The store</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#ffd76a]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#ffd76a]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#ffb3c6]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#ffd76a]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/15 py-6 text-xs text-white/55`}>© 2026 {info.legalName} · Velachery, Chennai · Made in Tiruppur</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#3b3355] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, center, light, color = "#e0577f" }: { kicker: string; children: ReactNode; center?: boolean; light?: boolean; color?: string }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`${small} inline-block rounded-full px-3 py-1 ${light ? "bg-white/10 text-[#ffd76a]" : "bg-white"}`} style={light ? undefined : { color }}>{kicker}</p>
      <h2 className={`${display} mt-4 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1] font-extrabold tracking-[-0.02em] ${light ? "text-white" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, color = "#ffd6e0", children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; color?: string; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} inline-block rounded-full px-3 py-1`} style={{ background: color }}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-5 text-[clamp(2.9rem,7vw,6rem)] leading-[0.98] font-extrabold tracking-[-0.025em] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#3b3355]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="rotate-2 rounded-[2.4rem] p-3 shadow-[inset_-8px_-10px_0_rgb(0_0_0/0.07)]" style={{ background: color }}><div className="overflow-clip rounded-[1.8rem] border-4 border-white"><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" /></div></div>
            <span aria-hidden className={`absolute -bottom-5 -left-4 grid size-16 -rotate-6 place-items-center rounded-2xl bg-[#ffd76a] text-3xl font-extrabold shadow-[inset_-4px_-5px_0_rgb(0_0_0/0.12)] ${display}`}>★</span>
          </div>
        )}
      </div>
    </section>
  );
}

function Visit({ preset }: { preset?: string }) {
  return (
    <section id="visit" className="scroll-mt-28 bg-[#3b3355] py-20 text-white md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Play-and-shop" light>Come and try the slide.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/80">Book a free 45-minute slot: we&apos;ll keep the reading nook free, lay out sizes for your child&apos;s age, and help with fitting while they play.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-white/15 pb-2"><dt className="text-white/70">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="relative rounded-[2rem] bg-[#fffaf5] p-6 text-[#3b3355] md:p-10">
            <span aria-hidden className="absolute -top-5 right-8 flex gap-1.5">{blockColors.slice(0, 3).map((c, i) => <span key={c} className="size-10 rounded-xl shadow-[inset_-3px_-4px_0_rgb(0_0_0/0.12)]" style={{ background: c, rotate: `${[-8, 4, -3][i]}deg` }} />)}</span>
            <p className={`${display} text-4xl font-extrabold`}>Book a visit</p>
            <div className="mt-8">
              <ContactForm
                fields={[
                  { name: "name", label: "Your name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                  { name: "kids", label: "Children's ages", type: "select", options: ["0–12 months", "1–3 years", "4–8 years", "More than one!"], half: true },
                  { name: "date", label: "Date", type: "date", required: true, half: true },
                  { name: "interest", label: "Looking for", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[4].name },
                ]}
                submitLabel="See you soon!"
                successTitle="Yay! 🎈"
                successMessage="We'll text you a reminder (and save the slide for you)."
                labelClassName="text-[12px] font-bold tracking-[0.14em] uppercase text-[#3b3355]/60"
                inputClassName="mt-1.5 w-full rounded-2xl border-2 border-[#3b3355]/10 bg-white px-4 py-3 outline-none transition focus:border-[#e0577f]"
                buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#e0577f] px-6 py-4 text-lg font-bold text-white transition hover:bg-[#c2406a]"
                successClassName="p-8 text-center [&_h3]:font-bricolage [&_h3]:text-4xl [&_h3]:font-extrabold"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Questions({ name, items, color = "#ffd6e0" }: { name: string; items: [string, string][]; color?: string }) {
  return (
    <Faq
      name={name}
      items={items}
      className="space-y-3"
      itemClassName="rounded-[1.4rem] bg-white shadow-[0_10px_24px_-18px_rgb(59_51_85/0.5)]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-bricolage text-xl font-bold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#3b3355]/75"
      icon={<span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-lg text-xl font-extrabold transition group-open:rotate-45" style={{ background: color }}>+</span>}
    />
  );
}

function Words() {
  return (
    <div className="sv-kids grid gap-6 md:grid-cols-3">
      {words.map(([q, who], i) => (
        <figure key={who} className="relative rounded-[2rem] bg-white p-7 shadow-[0_20px_30px_-24px_rgb(59_51_85/0.5)]">
          <span aria-hidden className="absolute -top-4 left-6 rounded-full px-3 py-1 text-lg tracking-widest text-[#3b3355]" style={{ background: blockColors[i] }}>★★★★★</span>
          <blockquote className="mt-3 text-lg leading-relaxed">&ldquo;{q}&rdquo;</blockquote>
          <figcaption className={`${display} mt-4 font-bold text-[#e0577f]`}>{who}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade ${small} inline-block rounded-full bg-[#d9f5d0] px-3 py-1`}>Kidswear · newborn to 8 years · Chennai</p>
            <h1 className="mt-6">
              <span className="sr-only">Play. Wash. Repeat. Soft organic cotton kidswear.</span>
              <Blocks word="PLAY" start={0.1} />
              <Blocks word="WASH" start={0.5} offset={2} className="mt-1.5 md:mt-2.5 md:ml-10" />
              <Blocks word="REPEAT" start={0.9} offset={1} className="mt-1.5 md:mt-2.5" />
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#3b3355]/75" style={d(1.4)}>Organic cotton, nickel-free snaps and prints our kids actually picked, knitted and stitched in Tiruppur. Soft enough for newborns, tough enough for fifty washes.</p>
            <div className="ld-up mt-8 flex flex-wrap gap-3" style={d(1.5)}>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full bg-[#3b3355] px-7 py-4 font-bold text-white transition hover:bg-[#e0577f]">Shop by age <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("gift-boxes")} className="inline-flex items-center gap-2 rounded-full bg-[#ffd76a] px-7 py-4 font-bold transition hover:bg-[#ffc93c]">Gift boxes</Link>
            </div>
          </div>
          <div className="ld-scale relative lg:col-span-5" style={d(0.2)}>
            <div className="mx-auto max-w-md rotate-2 rounded-[2.6rem] bg-[#cdeefe] p-3 shadow-[inset_-8px_-10px_0_rgb(0_0_0/0.07)]">
              <div className="overflow-clip rounded-[2rem] border-4 border-white"><Photo photo={p.gallery[2]} priority sizes="(min-width:1024px) 34vw, 90vw" frameClassName="aspect-[4/5]" /></div>
            </div>
            <span className="absolute -bottom-4 left-2 -rotate-6 rounded-2xl bg-[#ffb3c6] px-4 py-3 shadow-[inset_-4px_-5px_0_rgb(0_0_0/0.1)] md:left-0">
              <span className={`${display} block text-2xl font-extrabold`}>0–8 yrs</span>
              <span className="block text-xs font-bold">sized by height</span>
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[#fff1e6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Shop by age">Pick a block.</Heading>
          <div className="mt-14"><Floor list={services.slice(0, 3)} /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="The wash test" color="#2f8fc9">Fifty washes later, still soft.</Heading>
            <p className="sv-up mt-6 max-w-lg text-lg leading-relaxed text-[#3b3355]/75">Every new fabric goes through fifty washes in our studio machine before we use it. If the colour runs, the seams twist or the snaps loosen, it doesn&apos;t make the cut.</p>
            <div className="mt-10"><Patches /></div>
          </div>
          <div className="sv-up lg:col-span-6"><Washer /></div>
        </div>
      </section>

      <section className="bg-[#fff1e6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Gift boxes" center color="#4c9a45">Wrapped with a bow.</Heading>
          <div className="sv-kids mt-16 grid gap-12 md:grid-cols-3">
            <GiftBox name="Hello, baby!" price="₹2,499" note="Onesie, swaddle, cap & booties" color="#ffd6e0" />
            <GiftBox name="First birthday" price="₹3,299" note="Party romper, bib & soft toy" color="#fff1b8" />
            <GiftBox name="Big sibling" price="₹2,899" note="Matching tees for both kids" color="#d9f5d0" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5"><Heading kicker="Find their size" color="#c9971a">On the height chart.</Heading></div>
          <div className="sv-up lg:col-span-7"><HeightChart /></div>
        </div>
      </section>

      <section className="bg-[#fff1e6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Happy parents" center>Notes from the school gate.</Heading>
          <div className="mt-16"><Words /></div>
        </div>
      </section>

      <Visit />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Our cotton" title={<>Made in Tiruppur, <span className="text-[#e0577f]">tested by kids.</span></>} intro="Petite Pastel started with one parent, one too many scratchy labels and a cousin's knitting unit in Tiruppur. Today we make every piece there, in organic cotton, and our own children choose the prints." photo={p.gallery[4]} color="#d9f5d0" />
      <section className="bg-[#fff1e6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Our cotton pledge">Six promises, sewn on.</Heading>
          <div className="mt-12"><Patches /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="The wash test" color="#2f8fc9">Fifty washes before you see it.</Heading>
            <ol className="sv-kids mt-10 space-y-4">
              {[["Knit", "Organic cotton, knitted in Tiruppur."], ["Dye", "Azo-free dyes in soft pastels."], ["Wash ×50", "Colour, seams and snaps checked after fifty washes."], ["Pick", "Our kids choose which prints make it."]].map(([t, x], i) => (
                <li key={t} className="flex items-start gap-4 rounded-[1.4rem] bg-white p-5"><span className={`${display} grid size-11 shrink-0 place-items-center rounded-xl text-xl font-extrabold shadow-[inset_-3px_-4px_0_rgb(0_0_0/0.12)]`} style={{ background: blockColors[i] }}>{i + 1}</span><span><span className={`${display} block text-xl font-bold`}>{t}</span><span className="text-[#3b3355]/70">{x}</span></span></li>
              ))}
            </ol>
          </div>
          <div className="sv-up lg:col-span-6"><Washer /></div>
        </div>
      </section>
      <section className="bg-[#fff1e6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Happy parents" center>What families say.</Heading>
          <div className="mt-16"><Words /></div>
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Shop by age" title={<>A block for <span className="text-[#2f8fc9]">every age.</span></>} intro="Newborns, toddlers and big kids, plus gift boxes wrapped with a bow and play-and-shop visits to our Velachery store." color="#cdeefe" />
      <section className={`${wrap} pb-24`}><Floor /></section>
      <section className="bg-[#fff1e6] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5"><Heading kicker="Find their size" color="#c9971a">On the height chart.</Heading></div>
          <div className="sv-up lg:col-span-7"><HeightChart /></div>
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.age} title={s.name} intro={s.lead} photo={s.photo} color={s.color}>
        <ul className="ld-up mt-8 flex flex-wrap gap-2" style={d(0.3)}>
          {s.items.map((it, i) => <li key={it} className="rounded-full px-4 py-2 font-bold" style={{ background: i % 2 ? "#fff" : s.color }}>{it}</li>)}
        </ul>
      </Cover>
      <section className="py-20 md:py-28" style={{ background: `${s.color}66` }}>
        <div className={wrap}>
          <Heading kicker="Good to know" center color={s.deep}>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v], i) => (
              <div key={k} className="rounded-[1.6rem] bg-white p-6 text-center shadow-[0_16px_24px_-20px_rgb(59_51_85/0.5)]" style={{ rotate: `${[-1.5, 1, -1, 1.5][i]}deg` }}>
                <dt className={`${small}`} style={{ color: s.deep }}>{k}</dt><dd className={`${display} mt-2 text-2xl font-extrabold`}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {s.slug === "gift-boxes" ? (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="Three boxes" center color={s.deep}>Lift a lid.</Heading>
            <div className="sv-kids mt-16 grid gap-12 md:grid-cols-3">
              <GiftBox name="Hello, baby!" price="₹2,499" note="Onesie, swaddle, cap & booties" color="#ffd6e0" />
              <GiftBox name="First birthday" price="₹3,299" note="Party romper, bib & soft toy" color="#fff1b8" />
              <GiftBox name="Big sibling" price="₹2,899" note="Matching tees for both kids" color="#d9f5d0" />
            </div>
          </div>
        </section>
      ) : (
        <section className="py-20 md:py-28">
          <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
            <div className="lg:col-span-5"><Heading kicker="Find their size" color={s.deep}>On the height chart.</Heading></div>
            <div className="sv-up lg:col-span-7"><HeightChart /></div>
          </div>
        </section>
      )}
      <section className="bg-[#fff1e6] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions" color={s.deep}>Parents ask.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`pp-${s.slug}`} items={s.faq} color={s.color} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Keep playing">More blocks.</Heading>
          <div className="mt-14"><Floor list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Visit preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit us" title={<>A store with <span className="text-[#7a5cc9]">a slide.</span></>} intro="On Velachery Main Road, with a reading nook, a slide, a feeding corner and a step-free entrance for prams. Come any day, or book a play-and-shop slot." photo={p.team[1]} color="#e6dcff" />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[1.8rem] bg-[#ffd6e0] p-7"><p className={small}>Address</p><p className={`${display} mt-3 text-2xl font-bold`}>{info.address}</p></div>
          <div className="rounded-[1.8rem] bg-[#cdeefe] p-7"><p className={small}>Call or write</p><a href={tel} className={`${display} mt-3 block text-3xl font-extrabold`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all font-semibold">{info.email}</a></div>
          <div className="rounded-[1.8rem] bg-[#fff1b8] p-7"><p className={small}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#3b3355]/65">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Parents <span className="text-[#e0577f]">ask.</span></>} intro="About sizes and fit, our cotton and safety, and orders, exchanges and gifts." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span aria-hidden className={`${display} grid size-14 place-items-center rounded-2xl text-2xl font-extrabold shadow-[inset_-4px_-5px_0_rgb(0_0_0/0.12)]`} style={{ background: blockColors[gi], rotate: "-6deg" }}>{["A", "B", "C"][gi]}</span>
                <h2 className={`sv-up ${display} mt-4 text-4xl font-extrabold`}>{group}</h2>
              </div>
              <div className="lg:col-span-8"><Questions name={`pp-faq-${gi}`} items={items} color={services[gi].color} /></div>
            </div>
          ))}
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles orders, exchanges, play visits and your details.`} color="#cdeefe" />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_20px_40px_-30px_rgb(59_51_85/0.5)] md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[1.4rem] bg-[#fff1e6] p-5",
              tocTitle: `${small} text-[#e0577f]`,
              tocLink: "text-sm text-[#3b3355]/75 hover:text-[#e0577f]",
              section: "border-t-2 border-dotted border-[#3b3355]/15 py-8 first:border-0 first:pt-0",
              h2: "font-bricolage text-3xl font-extrabold",
              num: "mr-3 text-[#e0577f]",
              p: "mt-4 leading-relaxed text-[#3b3355]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#3b3355]/80 before:mt-1.5 before:size-3 before:shrink-0 before:rounded-[4px] before:bg-[#ffb3c6] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#2f8fc9]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#2f8fc9]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
