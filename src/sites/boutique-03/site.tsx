import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { archive, crew, drop, faq, info, links, p, rules, services, sizes, to, type Service } from "./data";

/*
 * Thread & Theory, the website: "The Riso Zine". The landing page is a brutalist white grid with orange tags; the
 * website is the zine handed out on drop night: newsprint, two riso inks (fluorescent pink and blue) printed slightly
 * out of register, duotone photos with halftone dots, masking tape, stickers slapped at angles, and a raffle ticket
 * you tear off at the perforation.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const display = "font-anton uppercase leading-[0.88]";
const small = "font-work-sans text-[11px] font-bold tracking-[0.22em] uppercase";
const pink = "#ff48b0";
const blue = "#0078bf";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const mis = "[text-shadow:4px_3px_0_rgb(255_72_176/0.85),-3px_-2px_0_rgb(0_120_191/0.75)]";

/* ───────────────────────── Zine pieces ───────────────────────── */

/** A duotone, halftoned photo. */
function Duo({ photo, ink = pink, sizes, priority, className = "", frame = "aspect-[4/5]" }: { photo: Service["photo"]; ink?: string; sizes: string; priority?: boolean; className?: string; frame?: string }) {
  return (
    <div className={`relative isolate overflow-clip ${className}`} style={{ background: ink }}>
      <Photo photo={photo} priority={priority} sizes={sizes} frameClassName={frame} className="grayscale contrast-125 mix-blend-multiply" />
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(21_21_21/0.35)_1px,transparent_1.4px)] bg-[size:5px_5px] mix-blend-multiply" />
    </div>
  );
}

/** A strip of masking tape. */
function Tape({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`absolute z-10 h-7 w-28 bg-[#f3e8b8]/85 shadow-sm [clip-path:polygon(3%_0,97%_6%,100%_100%,0_92%)] ${className}`} />;
}

/** A round sticker slapped on at an angle. */
function Sticker({ children, color = blue, className = "" }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <span className={`tt-wobble absolute z-10 grid size-28 place-items-center rounded-full text-center ${display} text-xl text-[#f2efe6] shadow-[0_8px_16px_-6px_rgb(0_0_0/0.4)] ${className}`} style={{ background: color }}>
      <span>{children}</span>
    </span>
  );
}

/** Drop rules, scrolling like a ticker. */
function Ticker() {
  const line = rules.map(([t]) => t).concat(["No restocks", "Made in Mumbai", "200 a piece"]);
  return (
    <div aria-hidden className="overflow-clip border-y-2 border-[#151515] bg-[#ffe800] py-2.5">
      <div className="tt-ticker flex w-max gap-8">
        {[...line, ...line, ...line].map((t, i) => <span key={i} className={`${display} flex items-center gap-8 text-2xl`}>{t}<span className="text-[#ff48b0]">✸</span></span>)}
      </div>
    </div>
  );
}

/** The pieces of the drop, pasted up like a zine page. */
function PasteUp() {
  return (
    <div className="sv-kids grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3">
      {drop.map((it, i) => (
        <figure key={it.code} className={`relative ${["-rotate-2", "rotate-1 md:mt-10", "-rotate-1", "rotate-2", "-rotate-1 md:mt-10", "rotate-1"][i]}`}>
          <Tape className={i % 2 ? "-top-3 right-6 rotate-6" : "-top-3 left-6 -rotate-6"} />
          <div className="bg-white p-2.5 shadow-[0_18px_30px_-20px_rgb(0_0_0/0.6)]">
            <Duo photo={it.photo} ink={i % 2 ? blue : pink} sizes="(min-width:768px) 30vw, 45vw" frame="aspect-square" />
            <figcaption className="flex items-end justify-between gap-2 px-1 pt-3">
              <span><span className="block font-mono text-[10px] text-[#151515]/55">{it.code}</span><span className="block font-bold leading-tight">{it.t}</span></span>
              <span className={`${display} text-2xl`}>{it.pr}</span>
            </figcaption>
          </div>
          {it.tag !== "New" && <span className={`absolute -right-2 top-6 z-10 rotate-12 px-2 py-1 ${small} text-white`} style={{ background: it.tag === "Raffle" ? blue : "#151515" }}>{it.tag}</span>}
        </figure>
      ))}
    </div>
  );
}

/** Sold-out stamps for the archive. */
function Archive() {
  return (
    <ul className="sv-kids grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {archive.map(([n, t, s], i) => (
        <li key={n} className="relative overflow-clip border-2 border-[#151515] bg-white p-6">
          <p className="font-mono text-sm text-[#151515]/55">DROP {n}</p>
          <p className={`${display} mt-3 text-5xl`}>{t}</p>
          <p className="mt-2 font-semibold">{s}</p>
          <span className={`absolute right-3 bottom-4 -rotate-12 border-4 px-2 pt-1.5 ${display} text-2xl opacity-80`} style={{ color: i % 2 ? blue : pink, borderColor: i % 2 ? blue : pink }}>Sold out</span>
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2" aria-label="Thread & Theory, home">
      <span className={`${display} text-4xl ${light ? "text-[#f2efe6]" : ""} [text-shadow:2px_2px_0_rgb(255_72_176/0.9),-1.5px_-1px_0_rgb(0_120_191/0.8)]`}>T&amp;T</span>
      <span className={`hidden font-mono text-[10px] leading-tight sm:block ${light ? "text-[#f2efe6]/60" : "text-[#151515]/60"}`}>THREAD &amp;<br />THEORY ⁄ BOM</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(242_239_230/calc(0.85+var(--sh)*0.13))] backdrop-blur-md">
        <div className={`${wrap} flex h-[72px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
            {links.map((l, i) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${display} px-3 pt-2 pb-1 text-2xl transition ${l.key === active ? "text-[#f2efe6]" : "hover:text-[#ff48b0]"} ${i % 2 ? "rotate-1" : "-rotate-1"}`} style={l.key === active ? { background: i % 2 ? blue : pink } : undefined}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.service("raffles")}#raffle`} className={`hidden sm:inline-flex ${display} items-center gap-2 bg-[#151515] px-5 pt-3 pb-2 text-xl text-[#f2efe6] transition hover:bg-[#0078bf]`}>Enter raffle</Link>
            <Menu
              id="tt-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className={`${display} text-xl text-[#f2efe6]`}>Menu</span>}
              buttonClassName="lg:hidden grid h-12 place-items-center bg-[#ff48b0] px-4"
              panelClassName="bg-[#0078bf] p-6 text-[#f2efe6]"
              top={<Logo light />}
              closeClassName="bg-[#ffe800] px-5 py-3 font-anton text-lg uppercase text-[#151515]"
              linkClassName="block border-b-2 border-[#f2efe6]/30 pt-4 pb-2 font-anton text-6xl uppercase transition hover:text-[#ffe800]"
              currentClassName="text-[#ffe800]"
              bottom={<a href={tel} className="block bg-[#151515] py-4 text-center font-bold">Call the store</a>}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className="h-[3px] bg-[linear-gradient(90deg,#ff48b0_50%,#0078bf_50%)] bg-[size:24px_3px]" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#151515] text-[#f2efe6]">
      <Ticker />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} tt-mis mt-8 text-[clamp(3.4rem,7vw,6rem)] ${mis}`}>No restocks.<br />Ever.</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#ff48b0]`}>The store</p>
          <p className="mt-4 text-[#f2efe6]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f2efe6]/80 hover:text-[#ffe800]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f2efe6]/80 hover:text-[#ffe800]">{info.email}</a>
          <p className="mt-3 text-[#f2efe6]/55">Tue – Sun, 12 – 9 pm</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#ff48b0]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f2efe6]/75 transition hover:text-[#ffe800]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f2efe6]/15 py-6 font-mono text-xs text-[#f2efe6]/45`}>© 2026 {info.legalName.toUpperCase()} ⁄ PRINTED IN MUMBAI ⁄ 2 INKS</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#151515] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, light, center }: { kicker: string; children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}`}>
      <p className={`${small} inline-block -rotate-1 px-2 py-1 text-white`} style={{ background: light ? pink : blue }}>{kicker}</p>
      <h2 className={`${display} tt-mis mt-5 text-[clamp(3.2rem,7.4vw,6.6rem)] ${mis} ${light ? "text-[#f2efe6]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, ink = pink, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; ink?: string; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-5xl"}>
          <p className={`ld-fade ${small} inline-block -rotate-1 bg-[#151515] px-2 py-1 text-[#f2efe6]`}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-6 text-[clamp(4rem,10.4vw,9.6rem)] break-words ${mis}`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#151515]/80" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative rotate-2 lg:col-span-5" style={d(0.12)}>
            <Tape className="-top-3 left-10 -rotate-6" />
            <Tape className="-bottom-3 right-10 rotate-6" />
            <div className="bg-white p-3 shadow-[0_30px_50px_-30px_rgb(0_0_0/0.6)]"><Duo photo={photo} ink={ink} priority sizes="(min-width:1024px) 38vw, 90vw" /></div>
          </div>
        )}
      </div>
    </section>
  );
}

function Pages({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <Link key={s.slug} href={to.service(s.slug)} className={`group relative flex flex-col border-2 border-[#151515] bg-white transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#151515] ${i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"}`}>
          <Duo photo={s.photo} ink={s.ink} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" frame="aspect-[16/11]" />
          <span className={`absolute top-3 left-3 ${display} bg-[#151515] px-2 pt-1.5 text-xl text-[#f2efe6]`}>{s.code}</span>
          <div className="flex flex-1 flex-col p-6">
            <p className={`${display} text-4xl`}>{s.name}</p>
            <p className="mt-2 flex-1 text-[#151515]/75">{s.line}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-bold">Read the page <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** The raffle ticket: tear along the perforation. */
function Raffle({ preset }: { preset?: string }) {
  return (
    <section id="raffle" className="scroll-mt-28 bg-[#0078bf] py-20 text-[#f2efe6] md:py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Raffle & alerts" light>Your ticket.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f2efe6]/85">40 pairs per sneaker raffle, one entry each, drawn Friday at 8 pm with winners told by SMS. Or just sign up for a 10-minute warning before every drop.</p>
          <ol className="sv-kids mt-8 space-y-2">{rules.map(([t, x]) => <li key={t} className="flex gap-3"><span className={`${display} text-xl text-[#ffe800]`}>✸</span><span><strong>{t}.</strong> <span className="text-[#f2efe6]/75">{x}</span></span></li>)}</ol>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="relative -rotate-1 bg-[#f2efe6] text-[#151515] shadow-[12px_12px_0_#151515]">
            <span aria-hidden className="absolute top-1/2 -left-4 size-8 -translate-y-1/2 rounded-full bg-[#0078bf]" />
            <span aria-hidden className="absolute top-1/2 -right-4 size-8 -translate-y-1/2 rounded-full bg-[#0078bf]" />
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#151515]/40 px-6 py-4 md:px-10">
              <span className={`${display} text-3xl`}>Admit one ✸ entry</span>
              <span className="font-mono text-sm">Nº 017-{String(4027).padStart(5, "0")}</span>
            </div>
            <div className="p-6 md:p-10">
              <ContactForm
                fields={[
                  { name: "name", label: "Name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone (for SMS)", type: "tel", required: true, half: true },
                  { name: "email", label: "Email", type: "email", required: true },
                  { name: "for", label: "Entering for", type: "select", options: ["Sneaker raffle", "Drop alerts only", ...services.filter((s) => s.slug === "screen-print-studio").map((s) => s.name)], defaultValue: preset === "Screen-print studio" ? preset : "Sneaker raffle", half: true },
                  { name: "size", label: "Size (UK)", type: "select", options: ["5", "6", "7", "8", "9", "10", "11", "12"], defaultValue: "8", half: true },
                ]}
                submitLabel="Enter the draw"
                successTitle="You're in the draw."
                successMessage="Good luck. Winners get an SMS on Friday at 8 pm."
                labelClassName="font-mono text-[11px] uppercase text-[#151515]/60"
                inputClassName="mt-1.5 w-full border-2 border-[#151515] bg-white px-4 py-3 outline-none transition focus:bg-[#fff6c2]"
                buttonClassName="flex w-full items-center justify-center gap-2 bg-[#ff48b0] px-6 pt-4 pb-3 font-anton text-2xl uppercase text-[#151515] transition hover:bg-[#ffe800]"
                successClassName="p-8 text-center [&_h3]:font-anton [&_h3]:text-5xl [&_h3]:uppercase"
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
      className="space-y-3"
      itemClassName="border-2 border-[#151515] bg-white"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-bold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#151515]/75"
      icon={<span className="grid size-8 shrink-0 place-items-center bg-[#ff48b0]"><Plus className="size-4 transition group-open:rotate-45" aria-hidden /></span>}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-10 pb-20 md:pt-14`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade ${small} inline-block -rotate-1 bg-[#151515] px-2 py-1 text-[#f2efe6]`}>Issue 017 ⁄ Signal ⁄ Saturday 6 pm</p>
            <h1 className={`ld-blur ${display} mt-6 text-[clamp(4.6rem,13vw,12rem)] ${mis}`} style={d(0.08)}>200 of<br />each.<br />Then gone.</h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#151515]/80" style={d(0.2)}>Streetwear cut and printed in Mumbai in small batches. Every other Saturday at 6 pm, online and at our Chapel Road store. No restocks, ever.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={to.service("drop-017")} className={`${display} inline-flex items-center gap-2 bg-[#ff48b0] px-7 pt-4 pb-3 text-2xl transition hover:bg-[#ffe800]`}>See drop 017 <ArrowRight className="size-5" aria-hidden /></Link>
              <Link href={`${to.service("raffles")}#raffle`} className={`${display} inline-flex items-center gap-2 border-2 border-[#151515] px-7 pt-4 pb-3 text-2xl transition hover:bg-white`}>Enter the raffle</Link>
            </div>
          </div>
          <div className="ld-scale relative rotate-2 lg:col-span-5" style={d(0.15)}>
            <Tape className="-top-3 left-10 -rotate-6" />
            <div className="bg-white p-3 shadow-[0_30px_50px_-30px_rgb(0_0_0/0.6)]"><Duo photo={p.hero} priority sizes="(min-width:1024px) 38vw, 90vw" /></div>
            <Sticker className="-bottom-8 -left-8" color={blue}>No<br />restocks</Sticker>
            <Sticker className="-top-8 -right-4 size-24 text-lg" color="#151515">Sat<br />6 pm</Sticker>
          </div>
        </div>
      </section>

      <Ticker />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Drop 017 ⁄ Signal">The pieces.</Heading>
          <div className="mt-16"><PasteUp /></div>
        </div>
      </section>

      <section className="bg-[#151515] py-20 text-[#f2efe6] md:py-28">
        <div className={wrap}>
          <Heading kicker="Inside this zine" light>Five pages.</Heading>
          <div className="mt-14 text-[#151515]"><Pages /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The archive">Gone, for good.</Heading>
          <div className="mt-14"><Archive /></div>
        </div>
      </section>

      <section className="bg-[#ffe800] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Size guide">Cut big.</Heading>
            <p className="sv-up mt-6 text-lg">Heavyweight 320 GSM hoodies, measured flat in cm. We cut oversized, so size down for a regular fit.</p>
          </div>
          <div className="sv-up lg:col-span-7">
            <table className="w-full border-2 border-[#151515] bg-white text-left">
              <thead className={`${display} bg-[#151515] text-xl text-[#f2efe6]`}><tr>{["Size", "Chest", "Length", "Fit"].map((h) => <th key={h} className="px-4 pt-3 pb-2">{h}</th>)}</tr></thead>
              <tbody>{sizes.map((r) => <tr key={r[0]} className="border-t-2 border-[#151515]">{r.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? `${display} text-3xl` : "font-semibold"}`}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <Raffle />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The crew" title={<>Made in Mumbai.</>} intro="Thread & Theory is a small crew in Bandra: a designer, a print studio and a cutting table. We make each drop in one batch of 200, print it ourselves, and never make it again." photo={p.about} ink={blue} />
      <Ticker />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Who prints it">Two names on the masthead.</Heading>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {crew.map((c, i) => (
              <figure key={c.n} className={`sv-up relative ${i ? "rotate-1 md:mt-16" : "-rotate-1"}`}>
                <Tape className="-top-3 left-1/2 -translate-x-1/2" />
                <div className="bg-white p-3"><Duo photo={c.photo} ink={i ? blue : pink} sizes="(min-width:768px) 45vw, 90vw" /></div>
                <figcaption className="mt-4"><span className={`${display} block text-5xl`}>{c.n}</span><span className="font-semibold">{c.r}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#151515] py-20 text-[#f2efe6] md:py-28">
        <div className={wrap}>
          <Heading kicker="How a drop happens" light>Sketch to Saturday.</Heading>
          <ol className="sv-kids mt-14 grid gap-5 md:grid-cols-4">
            {[["Sketch", "Six pieces, drawn in the back room."], ["Sample", "Cut and sewn in Mumbai, then worn for a month."], ["Batch", "200 of each, never more."], ["Drop", "Saturday 6 pm, online and in store."]].map(([t, x], i) => (
              <li key={t} className="border-2 border-[#f2efe6]/25 p-6"><span className={`${display} text-6xl`} style={{ color: i % 2 ? blue : pink }}>0{i + 1}</span><p className={`${display} mt-4 text-3xl`}>{t}</p><p className="mt-2 text-[#f2efe6]/70">{x}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The archive">016 drops so far.</Heading>
          <div className="mt-14"><Archive /></div>
        </div>
      </section>
      <Raffle />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Drops & more" title={<>Five pages.</>} intro="The current drop, the sneaker raffles, the archive, our Saturday screen-print workshops, and the Chapel Road store." />
      <section className={`${wrap} pb-24`}><Pages /></section>
      <Ticker />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Drop 017 ⁄ Signal">On the shelf now.</Heading>
          <div className="mt-16"><PasteUp /></div>
        </div>
      </section>
      <Raffle />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`Page ${s.code}`} title={s.name} intro={s.lead} photo={s.photo} ink={s.ink}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href="#raffle" className={`${display} inline-flex items-center gap-2 bg-[#151515] px-7 pt-4 pb-3 text-2xl text-[#f2efe6] transition hover:bg-[#0078bf]`}>{s.slug === "screen-print-studio" ? "Book a place" : "Get alerts"} <ArrowRight className="size-5" aria-hidden /></Link>
        </div>
      </Cover>
      <Ticker />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The facts">In brief.</Heading>
          <dl className="sv-kids mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v], i) => <div key={k} className={`border-2 border-[#151515] bg-white p-6 ${i % 2 ? "rotate-1" : "-rotate-1"}`}><dt className="font-mono text-xs text-[#151515]/55 uppercase">{k}</dt><dd className={`${display} mt-3 text-4xl`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="py-20 text-[#f2efe6] md:py-28" style={{ background: s.ink === "#ffe800" ? "#151515" : s.ink }}>
        <div className={wrap}>
          <Heading kicker="Step by step" light>How it works.</Heading>
          <ol className="sv-kids mt-12 grid gap-5 md:grid-cols-4">
            {s.how.map(([t, x], i) => <li key={t} className="bg-[#f2efe6] p-6 text-[#151515]"><span className={`${display} text-5xl text-[#151515]/25`}>0{i + 1}</span><p className={`${display} mt-3 text-3xl`}>{t}</p><p className="mt-2 text-[#151515]/75">{x}</p></li>)}
          </ol>
        </div>
      </section>
      {s.slug === "drop-017" && (
        <section className="py-20 md:py-28"><div className={wrap}><Heading kicker="The pieces">All six.</Heading><div className="mt-16"><PasteUp /></div></div></section>
      )}
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">Asked in the queue.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`tt-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="bg-[#151515] py-20 text-[#f2efe6] md:py-28">
        <div className={wrap}>
          <Heading kicker="Turn the page" light>More pages.</Heading>
          <div className="mt-14 text-[#151515]"><Pages list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Raffle preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="The store" title={<>7 Chapel Road.</>} intro="Bandra West, a short walk from the station. Try on every piece, get denim hemmed free while you wait, and see the archive in the back room." photo={p.s.dresses} ink={blue} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="-rotate-1 border-2 border-[#151515] bg-white p-7"><p className="font-mono text-xs uppercase text-[#151515]/55">Store</p><p className={`${display} mt-3 text-3xl`}>{info.address}</p></div>
          <div className="rotate-1 bg-[#ff48b0] p-7"><p className="font-mono text-xs uppercase">Call / email</p><a href={tel} className={`${display} mt-3 block text-4xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block font-semibold break-all">{info.email}</a></div>
          <div className="-rotate-1 bg-[#151515] p-7 text-[#f2efe6]"><p className="font-mono text-xs uppercase text-[#f2efe6]/55">Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#f2efe6]/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Raffle />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Asked in the queue.</>} intro="About drops, orders and shipping, and how our pieces fit." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><h2 className={`sv-up ${display} text-6xl ${mis}`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`tt-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Raffle />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`The small print, printed big: how ${info.legalName} handles orders, raffles, payments and your data.`} />
      <section className={`${wrap} pb-24`}>
        <div className="border-2 border-[#151515] bg-white p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "border-2 border-[#151515] bg-[#ffe800] p-5",
              tocTitle: `${small}`,
              tocLink: "text-sm font-medium hover:text-[#ff48b0]",
              section: "border-t-2 border-dashed border-[#151515]/25 py-8 first:border-0 first:pt-0",
              h2: "font-anton text-4xl uppercase",
              num: "mr-3 text-[#ff48b0]",
              p: "mt-4 leading-relaxed text-[#151515]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#151515]/80 before:mt-2 before:size-2.5 before:shrink-0 before:bg-[#0078bf] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy.</>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>The terms.</>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
