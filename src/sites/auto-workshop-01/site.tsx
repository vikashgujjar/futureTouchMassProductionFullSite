import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Phone, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { bays, faq, info, links, p, reviews, services, team, to, type Service } from "./data";

/*
 * Torque Garage, the website: "The Tool Chest". The landing page is a gritty shop-floor poster; the website is the
 * workshop's own tool chest: services are drawers that slide open onto foam-lined trays, a torque wrench dial sweeps
 * to its click, a live board of the 14 bays, carbon-copy job cards for booking and stamped steel price tags.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const label = "font-teko text-lg font-medium tracking-[0.18em] uppercase leading-none";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const O = "#ff6a13";

/* ───────────────────────── Steel ───────────────────────── */

/** A row of rivets, like the edge of a steel panel. */
function Rivets({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`block h-3 bg-[radial-gradient(circle,#55585e_0_2.5px,#2b2d31_3px,transparent_3.5px)] bg-[length:28px_12px] bg-center ${className}`} />;
}

/** An embossed label plate, screwed on at both ends. */
function Plate({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`relative inline-flex items-center gap-3 rounded-[3px] bg-[linear-gradient(#e9e9e6,#bdbdb8)] px-5 py-1.5 text-[#141416] shadow-[inset_0_1px_0_#fff,0_2px_0_#0008] ${className}`}>
      <i aria-hidden className="size-1.5 rounded-full bg-[#6b6b66] shadow-[inset_0_1px_0_#0006]" />
      {children}
      <i aria-hidden className="size-1.5 rounded-full bg-[#6b6b66] shadow-[inset_0_1px_0_#0006]" />
    </span>
  );
}

/** A torque wrench dial: the needle sweeps up the scale and clicks at the set torque. */
function Dial({ set = 110, unit = "N·m", caption }: { set?: number; unit?: string; caption?: string }) {
  const ticks = Array.from({ length: 41 }, (_, i) => i);
  const angle = (v: number) => -120 + (v / 200) * 240;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <svg viewBox="0 0 300 300" className="size-full" role="img" aria-label={`Torque dial set to ${set} ${unit}`}>
        <defs>
          <radialGradient id="tg-face" cx="50%" cy="40%" r="65%"><stop offset="0" stopColor="#2c2e33" /><stop offset="1" stopColor="#111214" /></radialGradient>
          <linearGradient id="tg-bezel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9d9d6" /><stop offset=".5" stopColor="#6e7075" /><stop offset="1" stopColor="#c5c5c0" /></linearGradient>
        </defs>
        <circle cx="150" cy="150" r="146" fill="url(#tg-bezel)" />
        <circle cx="150" cy="150" r="134" fill="url(#tg-face)" />
        <path d={`M ${150 + 112 * Math.sin((angle(set) * Math.PI) / 180)} ${150 - 112 * Math.cos((angle(set) * Math.PI) / 180)} A 112 112 0 0 1 ${150 + 112 * Math.sin((120 * Math.PI) / 180)} ${150 - 112 * Math.cos((120 * Math.PI) / 180)}`} fill="none" stroke={O} strokeWidth="6" strokeOpacity="0.85" />
        {ticks.map((i) => {
          const a = ((-120 + i * 6) * Math.PI) / 180;
          const major = i % 5 === 0;
          const r1 = major ? 96 : 104;
          return <line key={i} x1={150 + r1 * Math.sin(a)} y1={150 - r1 * Math.cos(a)} x2={150 + 116 * Math.sin(a)} y2={150 - 116 * Math.cos(a)} stroke="#ececec" strokeOpacity={major ? 0.9 : 0.35} strokeWidth={major ? 2.5 : 1.2} />;
        })}
        {[0, 50, 100, 150, 200].map((v) => {
          const a = (angle(v) * Math.PI) / 180;
          return <text key={v} x={150 + 80 * Math.sin(a)} y={155 - 80 * Math.cos(a)} textAnchor="middle" fill="#ececec" fontSize="15" fontFamily="var(--font-teko)">{v}</text>;
        })}
        <text x="150" y="214" textAnchor="middle" fill="#ececec" fillOpacity=".5" fontSize="13" letterSpacing="3" fontFamily="var(--font-teko)">{unit}</text>
        <g className="tg-needle" style={{ "--to": `${angle(set)}deg` } as CSSProperties}>
          <path d="M150 50 L155 150 L150 172 L145 150 Z" fill={O} />
        </g>
        <circle cx="150" cy="150" r="13" fill="#d9d9d6" />
        <circle cx="150" cy="150" r="5" fill="#141416" />
      </svg>
      <span aria-hidden className={`tg-click absolute top-[18%] right-[4%] rotate-12 bg-[#ff6a13] px-3 py-1 font-teko text-3xl font-bold tracking-widest text-[#141416]`}>CLICK!</span>
      {caption && <p className={`${label} mt-3 text-center !text-sm text-[#ececec]/55`}>{caption}</p>}
    </div>
  );
}

/** A stamped steel price tag on a ring. */
function Tag({ name, price, note, i = 0 }: { name: string; price: string; note: string; i?: number }) {
  return (
    <div className="tg-swing relative pt-10" style={{ "--r": `${[-3, 2, -1.5, 3, -2.5][i % 5]}deg`, animationDelay: `${i * 0.4}s` } as CSSProperties}>
      <span aria-hidden className="absolute top-0 left-1/2 h-12 w-6 -translate-x-1/2 rounded-full border-[3px] border-[#8d9096]" />
      <div className="relative rounded-[6px_6px_18px_18px] bg-[linear-gradient(160deg,#d5d6d3,#9ea0a2)] p-5 pt-9 text-[#141416] shadow-[0_18px_30px_-12px_#000c,inset_0_1px_0_#fff]">
        <span aria-hidden className="absolute top-3 left-1/2 size-4 -translate-x-1/2 rounded-full bg-[#141416] shadow-[inset_0_2px_2px_#000]" />
        <p className={`${label} !text-base text-[#141416]/60`}>{note}</p>
        <p className="mt-1 font-teko text-2xl leading-tight font-semibold uppercase">{name}</p>
        <p className="mt-3 border-t border-dashed border-[#141416]/40 pt-2 font-teko text-4xl font-bold">{price}</p>
      </div>
    </div>
  );
}

/** A drawer of the tool chest: the front is a label and a handle; hovering slides it open onto its foam-lined tray. */
function Drawer({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group/dr block">
      <div className="relative z-10 flex items-center gap-4 rounded-[4px] border-t border-white/15 bg-[linear-gradient(#ff7a2b,#e25500)] px-4 py-4 text-[#141416] shadow-[0_6px_0_#8a3300,0_10px_20px_-6px_#000] transition duration-500 group-hover/dr:translate-y-1 md:gap-6 md:px-6">
        <Plate className="shrink-0 !px-3 font-teko text-xl font-bold">{s.no}</Plate>
        <span className="min-w-0 flex-1 truncate font-teko text-2xl font-semibold tracking-wide uppercase md:text-3xl">{s.name}</span>
        <span className="hidden font-teko text-xl font-medium sm:block">from {s.from}</span>
        <span aria-hidden className="hidden h-3 w-16 shrink-0 rounded-full sm:block bg-[linear-gradient(#f4f4f2,#9b9c9f)] shadow-[0_2px_0_#0007] md:w-28" />
      </div>
      <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover/dr:grid-rows-[1fr] group-focus-visible/dr:grid-rows-[1fr]">
        <div className="overflow-hidden">
          <div className="mx-2 grid gap-5 rounded-b-[4px] bg-[#0c0c0d] p-4 shadow-[inset_0_10px_20px_-8px_#000] sm:grid-cols-[220px_1fr] md:mx-4">
            <div className="overflow-hidden rounded-[10px] border-4 border-[#24252a]"><Photo photo={s.photo} sizes="220px" frameClassName="aspect-[4/3]" /></div>
            <div className="py-1">
              <p className="text-[#ececec]/75">{s.line}</p>
              <p className={`${label} mt-4 text-[#ff6a13]`}>{s.time} · open drawer <ArrowRight className="inline size-4" aria-hidden /></p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function Title({ kicker, children, className = "" }: { kicker: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${label} text-[#ff6a13]`}>{"// "}{kicker}</p>
      <h2 className="sv-up mt-3 font-teko text-6xl leading-[0.85] font-semibold uppercase md:text-8xl">{children}</h2>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Torque Garage, home">
      <span aria-hidden className="grid size-11 place-items-center rounded-full border-[3px] border-[#ff6a13] bg-[#141416]">
        <span className="size-5 bg-[#ececec] [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)]" />
      </span>
      <span className="font-teko text-[1.9rem] leading-[0.8] font-bold tracking-wide uppercase">Torque<br /><span className="text-[#ff6a13]">Garage</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-black bg-[rgb(28_29_32/calc(0.82+var(--sh)*0.16))] shadow-[0_10px_30px_-20px_#000] backdrop-blur">
        <Rivets className="opacity-[calc(1-var(--sh))]" />
        <div className={`${wrap} flex h-[72px] items-center justify-between gap-6`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-[3px] px-4 pt-2 pb-1.5 font-teko text-xl font-medium tracking-[0.14em] uppercase transition ${l.key === active ? "bg-[linear-gradient(#e9e9e6,#bdbdb8)] text-[#141416] shadow-[inset_0_1px_0_#fff]" : "text-[#ececec]/80 hover:bg-white/5 hover:text-white"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={tel} className="hidden items-center gap-2 font-teko text-2xl font-medium text-[#ff6a13] xl:flex"><Phone className="size-4" aria-hidden /> 98450 12345</a>
            <Link href={`${to.contact}#book`} className="hidden rounded-[3px] bg-[#ff6a13] px-5 pt-2.5 pb-2 font-teko text-xl font-semibold tracking-widest text-[#141416] uppercase shadow-[0_4px_0_#8a3300] transition hover:translate-y-0.5 hover:shadow-[0_2px_0_#8a3300] sm:block">Book a bay</Link>
            <Menu
              id="tg-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5"><i className="block h-0.5 w-6 bg-current" /><i className="block h-0.5 w-6 bg-current" /><i className="block h-0.5 w-4 bg-[#ff6a13]" /></span>}
              buttonClassName="lg:hidden grid size-11 place-items-center rounded-[3px] border border-white/20"
              panelClassName="bg-[#141416] p-6 text-[#ececec]"
              top={<Logo />}
              closeClassName={`rounded-[3px] border border-white/25 px-4 pt-2 pb-1.5 ${label}`}
              linkClassName="block border-b border-white/10 py-4 font-teko text-5xl font-semibold uppercase transition hover:text-[#ff6a13]"
              currentClassName="text-[#ff6a13]"
              bottom={<a href={tel} className="block rounded-[3px] bg-[#ff6a13] py-4 text-center font-teko text-2xl font-semibold tracking-widest text-[#141416] uppercase">Call 98450 12345</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative bg-[#0c0c0d]">
      <Rivets />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm font-teko text-4xl leading-[0.95] uppercase">Built tough. <span className="text-[#ff6a13]">Torqued to spec.</span></p>
          <p className="mt-5 max-w-sm text-sm text-[#ececec]/55">Independent workshop in Peenya since 2004. Labour plus genuine parts, a written estimate before any spanner turns.</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${label} text-[#ff6a13]`}>Workshop</p>
          <p className="mt-4 text-[#ececec]/75">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#ececec]/75 hover:text-white">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#ececec]/75 hover:text-white">{info.email}</a>
          <ul className="mt-4 space-y-1 text-sm text-[#ececec]/55">{info.hours.map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${label} text-[#ff6a13]`}>Drawers</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#ececec]/75 transition hover:text-[#ff6a13]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-[#ececec]/40`}>© 2026 {info.legalName} · Peenya, Bengaluru</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded focus:bg-[#ff6a13] focus:px-4 focus:py-2 focus:text-[#141416]">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className="relative overflow-clip border-b border-black bg-[linear-gradient(180deg,#1c1d20,#141416)]">
      <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle,#ffffff10_1.5px,transparent_2px)] bg-[length:26px_26px]" />
      <div className={`${wrap} relative grid items-center gap-10 py-14 md:py-20 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${label} text-[#ff6a13]`}>{kicker}</p>
          <h1 className="ld-blur mt-4 font-teko text-[clamp(3.6rem,9vw,8.5rem)] leading-[0.82] font-semibold uppercase" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-6 max-w-xl text-lg text-[#ececec]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale lg:col-span-5" style={d(0.12)}>
            <div className="rounded-[14px] border-[6px] border-[#2a2c30] bg-[#0c0c0d] p-2 shadow-[0_30px_60px_-30px_#000]">
              <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/3] rounded-[8px]" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Chest({ list = services }: { list?: Service[] }) {
  return (
    <div className="rounded-[10px] bg-[linear-gradient(#2a2c30,#1c1d20)] p-3 shadow-[0_40px_80px_-40px_#000,inset_0_1px_0_#ffffff20] md:p-5">
      <div className="mb-4 flex items-center justify-between rounded-[4px] bg-[#0c0c0d] px-4 py-2">
        <span className={`${label} !text-sm text-[#ececec]/50`}>Torque Garage · roll cab no. 1</span>
        <span className="flex gap-1.5" aria-hidden><i className="size-2.5 rounded-full bg-[#ff6a13]" /><i className="size-2.5 rounded-full bg-[#3a3c41]" /></span>
      </div>
      <div className="sv-kids space-y-4">{list.map((s) => <Drawer key={s.slug} s={s} />)}</div>
      <p className="mt-4 text-center text-xs text-[#ececec]/40">Hover or tab to a drawer to open it.</p>
    </div>
  );
}

function BayBoard() {
  return (
    <div className="rounded-[10px] border border-white/10 bg-[#0c0c0d] p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <p className={`${label} text-[#ff6a13]`}>Bay board · Peenya</p>
        <p className="flex gap-4 text-xs text-[#ececec]/55">
          <span className="flex items-center gap-1.5"><i className="tg-blink size-2 rounded-full bg-[#ff6a13]" />Spanners turning</span>
          <span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#3ccf7a]" />Ready</span>
          <span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#3a3c41]" />Free</span>
        </p>
      </div>
      <ol className="sv-kids mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {bays.map(([no, car, job, st]) => (
          <li key={no} className={`relative min-h-28 rounded-[4px] border p-3 ${st === "free" ? "border-dashed border-white/15" : "border-white/10 bg-[#1c1d20]"}`}>
            <span className="font-teko text-3xl leading-none font-semibold text-[#ececec]/30">{no}</span>
            <i aria-hidden className={`absolute top-3 right-3 size-2 rounded-full ${st === "live" ? "tg-blink bg-[#ff6a13]" : st === "done" ? "bg-[#3ccf7a]" : "bg-[#3a3c41]"}`} />
            <p className="mt-2 font-teko text-xl leading-none uppercase">{car || "Open"}</p>
            <p className="mt-1 text-xs text-[#ececec]/55">{job || "Walk-ins welcome"}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-[#ececec]/40">A typical Saturday morning. Bay 14 is the paint booth.</p>
    </div>
  );
}

function Ratchet() {
  const steps: [string, string][] = [["Inspect", "Lift, scan and road test."], ["Film", "A video of every worn part, sent to your phone."], ["Approve", "A written estimate. Nothing added without a yes."], ["Fix", "Genuine parts, torqued to spec."], ["Return", "Road-tested, washed, old parts in the boot."]];
  return (
    <section className="py-20 md:py-28">
      <div className={wrap}>
        <Title kicker="How a job runs">Five clicks.<br /><span className="text-[#ff6a13]">No surprises.</span></Title>
        <ol className="mt-14 grid gap-4 md:grid-cols-5">
          {steps.map(([t, x], i) => (
            <li key={t} className="sv-up relative rounded-[8px] border border-white/10 bg-[#1c1d20] p-6">
              <span aria-hidden className="tg-ratchet mb-6 grid size-16 place-items-center rounded-full border-4 border-[#ff6a13]" style={{ animationDelay: `${i * 0.25}s` }}>
                <span className="size-7 bg-[#ececec] [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)]" />
              </span>
              <p className="font-teko text-xl text-[#ff6a13]">Click {i + 1}</p>
              <p className="font-teko text-4xl leading-none font-semibold uppercase">{t}</p>
              <p className="mt-3 text-sm text-[#ececec]/65">{x}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TagRail() {
  const list: [string, string, string][] = [["Basic service", "₹2,899", "Hatchback"], ["Comprehensive service", "₹5,499", "Sedan"], ["Clutch overhaul", "₹7,800+", "Hatch / sedan"], ["Full diagnostic scan", "₹999", "All cars"], ["Brake pads", "₹2,450", "Front axle"]];
  return (
    <section className="relative overflow-clip bg-[#1c1d20] py-20 md:py-28">
      <div className={wrap}>
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <Title kicker="Price tags">No-nonsense<br />pricing.</Title>
          <p className="sv-fade max-w-md text-lg text-[#ececec]/65 md:justify-self-end">Labour plus genuine parts, GST extra. Your written estimate comes before any work starts, and the bill matches it.</p>
        </div>
        <div className="relative mt-12">
          <span aria-hidden className="absolute top-0 right-0 left-0 h-2 rounded-full bg-[linear-gradient(#c4c5c3,#6d6f73)]" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {list.map(([n, pr, no], i) => <Tag key={n} name={n} price={pr} note={no} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="py-20 md:py-28">
      <div className={wrap}>
        <Title kicker="Word on the street">Pinned to<br />the board.</Title>
        <div className="mt-12 grid gap-6 rounded-[12px] bg-[#b98b4f] bg-[radial-gradient(circle,#0005_2px,transparent_2.5px)] bg-[length:22px_22px] p-6 md:grid-cols-3 md:p-10">
          {reviews.map(([q, w], i) => (
            <figure key={w} className="sv-up relative bg-[#f3efe4] p-6 pt-8 text-[#141416] shadow-[0_14px_24px_-12px_#000a]" style={{ rotate: `${[-1.5, 1, -0.6][i]}deg` }}>
              <span aria-hidden className="absolute -top-2 left-1/2 h-5 w-20 -translate-x-1/2 rotate-[-3deg] bg-[#ff6a13]/80" />
              <blockquote className="font-teko text-3xl leading-[1] uppercase">“{q}”</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-[#141416]/60">{w} · ★★★★★</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function JobCard({ preset, title = "Book a bay" }: { preset?: string; title?: string }) {
  return (
    <section id="book" className="py-20 md:py-28">
      <div className={`${wrap} grid items-start gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title kicker="Job card">{title}</Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-[#ececec]/65">Fill in the card. Our service advisor calls back within the hour to confirm the slot and the pickup.</p>
          <ul className="sv-kids mt-8 space-y-3">
            {["Free pickup within 10 km", "Video of every worn part", "Written estimate first", "12-month workmanship warranty"].map((x) => (
              <li key={x} className="flex items-center gap-3 font-teko text-2xl uppercase"><span className="grid size-6 place-items-center rounded-full bg-[#ff6a13] text-[#141416]"><Check className="size-4" aria-hidden /></span>{x}</li>
            ))}
          </ul>
        </div>
        <div className="sv-up relative lg:col-span-7">
          <span aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rotate-[1.2deg] bg-[#f6c9a8]" />
          <div className="relative bg-[#f7f4ec] p-6 text-[#141416] shadow-[0_30px_60px_-30px_#000] md:p-9">
            <span aria-hidden className="absolute top-0 right-0 left-0 h-3 bg-[radial-gradient(circle_at_50%_0,#141416_4px,transparent_4.5px)] bg-[length:18px_12px]" />
            <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#141416] pb-3">
              <p className="font-teko text-4xl leading-none font-bold uppercase">Job card</p>
              <p className="font-teko text-lg tracking-widest text-[#141416]/55 uppercase">No. TG-26-<span className="text-[#e25500]">0418</span> · customer copy</p>
            </div>
            <ContactForm
              className="mt-6"
              fields={[
                { name: "name", label: "Customer name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "car", label: "Make, model & reg. no.", type: "text", required: true, half: true },
                { name: "date", label: "Preferred date", type: "date", required: true, half: true },
                { name: "service", label: "Work requested", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true },
                { name: "notes", label: "What's the car doing?", type: "textarea", rows: 3 },
              ]}
              submitLabel="Lock it in"
              successTitle="Bay booked."
              successMessage="Our service advisor will call to confirm the slot and the pickup."
              labelClassName="font-teko text-base tracking-[0.14em] uppercase text-[#141416]/60"
              inputClassName="w-full border-0 border-b-2 border-dashed border-[#141416]/35 bg-transparent px-0 py-2 text-[#141416] outline-none focus:border-solid focus:border-[#e25500]"
              buttonClassName="w-full rounded-[3px] bg-[#141416] py-4 font-teko text-2xl font-semibold tracking-[0.2em] text-[#ff6a13] uppercase shadow-[0_4px_0_#000] transition hover:translate-y-0.5"
              successClassName="py-10 text-center font-teko text-2xl uppercase"
            />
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
      <section className="relative overflow-clip border-b border-black bg-[radial-gradient(ellipse_at_70%_40%,#2a2c30,#141416_65%)]">
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle,#ffffff0d_1.5px,transparent_2px)] bg-[length:26px_26px]" />
        <div className={`${wrap} relative grid items-center gap-10 pt-12 pb-16 lg:min-h-[calc(100svh-84px)] lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <p className={`ld-fade ${label} text-[#ff6a13]`}>Independent workshop · Peenya, Bengaluru · since 2004</p>
            <h1 className="mt-5 font-teko text-[clamp(4.4rem,12vw,11rem)] leading-[0.78] font-semibold uppercase">
              <span className="ld-up block" style={d(0.05)}>Torqued</span>
              <span className="ld-up block" style={d(0.15)}>to <span className="text-[#ff6a13]">spec.</span></span>
            </h1>
            <p className="ld-up mt-7 max-w-xl text-lg text-[#ececec]/75" style={d(0.3)}>Dealer-level diagnostics without dealer-level bills. Fourteen bays, twenty-two mechanics and a straight answer on what your car actually needs.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.4)}>
              <Link href={`${to.contact}#book`} className="inline-flex items-center gap-3 rounded-[3px] bg-[#ff6a13] px-7 pt-3.5 pb-3 font-teko text-2xl font-semibold tracking-widest text-[#141416] uppercase shadow-[0_5px_0_#8a3300] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#8a3300]">Book a bay <ArrowRight className="size-5" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-3 rounded-[3px] border border-white/25 px-7 pt-3.5 pb-3 font-teko text-2xl font-medium tracking-widest uppercase transition hover:border-[#ff6a13] hover:text-[#ff6a13]">Open the chest</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-5" style={d(0.1)}><Dial caption="Set to 110 N·m · wheel nuts, Polo GT" /></div>
        </div>
        <dl className="relative border-t border-white/10 bg-[#0c0c0d]/80">
          <div className={`${wrap} grid grid-cols-2 md:grid-cols-4`}>
            {[["41,000+", "Cars serviced"], ["22", "Certified mechanics"], ["14", "Service bays"], ["4.8★", "Google rating"]].map(([n, l]) => (
              <div key={l} className="border-white/10 py-6 odd:border-r md:border-r md:last:border-0 md:px-6">
                <dt className={`${label} !text-sm text-[#ececec]/50`}>{l}</dt>
                <dd className="font-teko text-5xl leading-none font-semibold text-[#ff6a13]">{n}</dd>
              </div>
            ))}
          </div>
        </dl>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Title kicker="Services">Open a<br /><span className="text-[#ff6a13]">drawer.</span></Title>
            <p className="sv-fade mt-6 text-lg text-[#ececec]/65">Five drawers, one for each kind of job we do. Pull one to see what&apos;s inside, what it costs and how long it takes.</p>
            <Link href={to.services} className={`sv-fade mt-8 inline-flex items-center gap-2 ${label} text-[#ff6a13]`}>All services <ArrowUpRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="lg:col-span-8"><Chest /></div>
        </div>
      </section>

      <section className="bg-[#1c1d20] py-20 md:py-28">
        <div className={wrap}>
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <Title kicker="The shop floor">Fourteen bays.<br />One standard.</Title>
            <p className="sv-fade max-w-md text-lg text-[#ececec]/65 md:justify-self-end">12,000 sq ft in Peenya with four hydraulic lifts, a full diagnostic suite and a paint booth. You&apos;re welcome to stand next to your car while we work.</p>
          </div>
          <div className="mt-12"><BayBoard /></div>
        </div>
      </section>

      <Ratchet />
      <TagRail />

      <section className="relative">
        <div className="grid md:grid-cols-3">
          {[p.gallery[0], p.tall, p.gallery[4]].map((ph, i) => (
            <div key={i} className="group relative overflow-hidden">
              <Photo photo={ph} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/5]" className="sv-zoom grayscale transition duration-700 group-hover:grayscale-0" />
              <span className={`absolute bottom-4 left-4 ${label} bg-[#141416]/80 px-3 py-2`}>{["Under the hood", "Under the car", "On the wheels"][i]}</span>
            </div>
          ))}
        </div>
      </section>

      <Reviews />
      <JobCard />
    </Page>
  );
}

function About() {
  const history: [string, string][] = [["2004", "Suresh Rao opens a two-bay shed in Peenya with one lift and a toolbox from his father."], ["2009", "Moves to the current 12,000 sq ft unit; bays go from two to eight."], ["2014", "Diagnostic suite and the paint booth arrive. Video reports start."], ["2019", "Fabrication bay opens: welding, exhausts, chassis repair."], ["2026", "Fourteen bays, twenty-two mechanics, 41,000 cars and counting."]];
  return (
    <Page current="about">
      <Cover kicker="The workshop" title={<>Peenya&apos;s <span className="text-[#ff6a13]">straight</span> answer.</>} intro="Torque Garage started in 2004 as a two-bay shed with one rule: show the customer the worn part before you replace it. Twenty-two years and fourteen bays later, the rule hasn't changed." photo={p.about} />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <Title kicker="Service history" className="lg:col-span-4">Stamped,<br />every year.</Title>
          <ol className="lg:col-span-8">
            {history.map(([y, t], i) => (
              <li key={y} className="sv-up grid grid-cols-[110px_1fr] items-center gap-6 border-b border-dashed border-white/15 py-6">
                <span className="grid size-24 rotate-[-8deg] place-items-center rounded-full border-[3px] border-[#ff6a13] font-teko text-3xl leading-none font-bold text-[#ff6a13]" style={{ rotate: `${[-8, 6, -4, 9, -6][i]}deg` }}>{y}</span>
                <p className="text-lg text-[#ececec]/80">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-[#1c1d20] py-20 md:py-28">
        <div className={wrap}>
          <Title kicker="The floor today">Live on the board.</Title>
          <div className="mt-12"><BayBoard /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Title kicker="The crew">Who turns<br />the spanners.</Title>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {team.map((m, i) => (
              <figure key={m.n} className="sv-up relative pt-8" style={{ rotate: `${[-1.2, 0.8, -0.5][i]}deg` }}>
                <span aria-hidden className="absolute top-0 left-1/2 h-10 w-3 -translate-x-1/2 rounded-b bg-[#8d9096]" />
                <div className="rounded-[12px] bg-[#ececec] p-3 pb-5 text-[#141416] shadow-[0_24px_40px_-20px_#000]">
                  <div className="flex items-center justify-between px-1 pb-2"><span className="font-teko text-lg font-bold tracking-widest uppercase">Torque Garage</span><span className="font-teko text-lg text-[#e25500]">ID {String(i + 1).padStart(3, "0")}</span></div>
                  <Photo photo={m.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5] rounded-[6px]" />
                  <figcaption className="px-1 pt-4">
                    <p className="font-teko text-3xl leading-none font-semibold uppercase">{m.n}</p>
                    <p className="mt-1 text-sm text-[#141416]/60">{m.r}</p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-black bg-[#ff6a13] py-16 text-[#141416]">
        <div className={`${wrap} grid gap-8 md:grid-cols-3`}>
          {[["Show, then fix", "Every worn part is filmed before it comes off. You decide."], ["Spec, not guesswork", "Manufacturer torque settings, fluids and parts, every time."], ["Old parts back", "In a bag in the boot, so you know what was replaced."]].map(([t, x]) => (
            <div key={t} className="sv-up">
              <p className="font-teko text-4xl leading-none font-bold uppercase">{t}</p>
              <p className="mt-3 text-[#141416]/75">{x}</p>
            </div>
          ))}
        </div>
      </section>
      <Reviews />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Services" title={<>The <span className="text-[#ff6a13]">chest.</span></>} intro="Everything we do, drawer by drawer, with starting prices for a hatchback or sedan. Every job starts with an inspection and a written estimate." />
      <section className="py-16 md:py-24">
        <div className={wrap}><Chest /></div>
      </section>
      <section className="bg-[#1c1d20] py-20 md:py-28">
        <div className={`${wrap} grid gap-6 md:grid-cols-2 lg:grid-cols-5`}>
          {services.map((s) => (
            <Link key={s.slug} href={to.service(s.slug)} className="group sv-up flex flex-col rounded-[8px] border border-white/10 bg-[#141416] p-5 transition hover:border-[#ff6a13]">
              <span className="font-teko text-5xl leading-none font-bold text-[#ff6a13]/40 transition group-hover:text-[#ff6a13]">{s.no}</span>
              <span className="mt-4 font-teko text-3xl leading-none font-semibold uppercase">{s.name}</span>
              <span className="mt-3 flex-1 text-sm text-[#ececec]/60">{s.line}</span>
              <span className={`mt-5 ${label} !text-base text-[#ececec]/50`}>{s.time}</span>
            </Link>
          ))}
        </div>
      </section>
      <TagRail />
      <JobCard />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug?: string }) {
  const s = services.find((x) => x.slug === slug) ?? services[0];
  return (
    <Page current="service">
      <Cover kicker={`Drawer ${s.no} · from ${s.from} · ${s.time}`} title={s.name} intro={s.lead} photo={s.photo}>
        <Link href="#book" className="ld-up mt-8 inline-flex items-center gap-3 rounded-[3px] bg-[#ff6a13] px-7 pt-3.5 pb-3 font-teko text-2xl font-semibold tracking-widest text-[#141416] uppercase shadow-[0_5px_0_#8a3300]" style={d(0.3)}>Book this job <ArrowRight className="size-5" aria-hidden /></Link>
      </Cover>
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div>
            <Title kicker="Spec sheet">The numbers.</Title>
            <dl className="sv-kids mt-10 divide-y divide-white/10 border-y border-white/10">
              {s.spec.map(([k, v]) => (
                <div key={k} className="grid grid-cols-2 gap-4 py-4">
                  <dt className={`${label} !text-base text-[#ececec]/55`}>{k}</dt>
                  <dd className="font-teko text-2xl leading-none uppercase">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="sv-up rounded-[10px] bg-[#f7f4ec] p-6 text-[#141416] md:p-9">
            <p className="font-teko text-3xl font-bold uppercase">On every job card</p>
            <ul className="mt-5 space-y-4">
              {s.checks.map((c) => (
                <li key={c} className="flex gap-4 border-b border-dashed border-[#141416]/25 pb-4 text-lg"><span className="grid size-7 shrink-0 place-items-center border-2 border-[#141416]"><Check className="size-4 text-[#e25500]" aria-hidden /></span>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-[#1c1d20] py-20 md:py-28">
        <div className={wrap}>
          <Title kicker="The job, step by step">Four clicks.</Title>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {s.steps.map(([t, x], i) => (
              <li key={t} className="sv-up rounded-[8px] border border-white/10 bg-[#141416] p-6">
                <span aria-hidden className="tg-ratchet mb-5 grid size-14 place-items-center rounded-full border-4 border-[#ff6a13]" style={{ animationDelay: `${i * 0.25}s` }}><span className="size-6 bg-[#ececec] [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)]" /></span>
                <p className="font-teko text-4xl leading-none font-semibold uppercase">{t}</p>
                <p className="mt-3 text-sm text-[#ececec]/65">{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="Questions" className="lg:col-span-4">Asked<br />at the desk.</Title>
          <Faq name={`tg-${s.slug}`} items={s.faq} className="border-t border-white/15 lg:col-span-8" itemClassName="border-b border-white/15" summaryClassName="py-5 font-teko text-3xl uppercase" answerClassName="pb-5 text-lg text-[#ececec]/70" icon={<Plus className="size-6 text-[#ff6a13]" />} />
        </div>
      </section>
      <section className="pb-8">
        <div className={wrap}>
          <p className={`sv-fade ${label} text-[#ff6a13]`}>{"// "}Other drawers</p>
          <div className="mt-6"><Chest list={services.filter((o) => o.slug !== s.slug)} /></div>
        </div>
      </section>
      <JobCard preset={s.name} title={`Book: ${s.name}`} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Contact" title={<>Find the <span className="text-[#ff6a13]">orange</span> shutter.</>} intro="We're in Peenya 2nd Stage, two lanes in from the main road. Look for the orange shutter and the queue of cars that look happier leaving than arriving." />
      <section className="py-16 md:py-24">
        <div className={`${wrap} grid gap-8 lg:grid-cols-3`}>
          <a href="https://maps.google.com/?q=Peenya+2nd+Stage+Bengaluru" className="group sv-up rounded-[10px] border border-white/10 bg-[#1c1d20] p-7 transition hover:border-[#ff6a13] lg:col-span-2">
            <p className={`${label} text-[#ff6a13]`}>Workshop</p>
            <div className="mt-6 inline-block rounded-[8px] border-4 border-[#141416] bg-[#f4f4f2] px-5 py-3 text-[#141416] shadow-[0_0_0_3px_#ececec]">
              <p className="font-teko text-[clamp(2rem,5vw,3.6rem)] leading-none font-bold tracking-[0.08em]">KA 41 · PEENYA</p>
            </div>
            <p className="mt-6 text-xl">{info.address}</p>
            <p className={`mt-4 inline-flex items-center gap-2 ${label} !text-base text-[#ececec]/60 group-hover:text-[#ff6a13]`}>Open in maps <ArrowUpRight className="size-4" aria-hidden /></p>
          </a>
          <div className="sv-up space-y-4">
            <a href={tel} className="block rounded-[10px] bg-[#ff6a13] p-7 text-[#141416] transition hover:translate-y-0.5">
              <p className={`${label} !text-base`}>Call the desk</p>
              <p className="mt-2 font-teko text-5xl leading-none font-bold">98450 12345</p>
            </a>
            <a href={`mailto:${info.email}`} className="block rounded-[10px] border border-white/10 bg-[#1c1d20] p-7 transition hover:border-[#ff6a13]">
              <p className={`${label} !text-base text-[#ececec]/55`}>Email</p>
              <p className="mt-2 font-teko text-3xl break-all">{info.email}</p>
            </a>
          </div>
        </div>
        <div className={`${wrap} mt-8`}>
          <div className="grid gap-px overflow-hidden rounded-[10px] bg-white/10 sm:grid-cols-3">
            {info.hours.map(([k, v]) => (
              <div key={k} className="sv-up bg-[#141416] p-6">
                <p className={`${label} !text-base text-[#ececec]/55`}>{k}</p>
                <p className="mt-2 font-teko text-3xl uppercase">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <JobCard />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Asked at <span className="text-[#ff6a13]">the desk.</span></>} intro="The questions our service advisors answer most, about booking, prices, parts and warranty." />
      <section className="py-16 md:py-24">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <nav aria-label="FAQ sections" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-32 space-y-2">
              {Object.keys(faq).map((k, i) => <a key={k} href={`#q${i}`} className="flex items-center gap-3 rounded-[3px] px-3 py-2 font-teko text-xl uppercase transition hover:bg-white/5 hover:text-[#ff6a13]"><span className="text-[#ff6a13]">0{i + 1}</span>{k}</a>)}
            </div>
          </nav>
          <div className="space-y-14 lg:col-span-9">
            {Object.entries(faq).map(([k, items], i) => (
              <div key={k} id={`q${i}`}>
                <h2 className="sv-up flex items-center gap-4 font-teko text-5xl leading-none font-semibold uppercase"><Plate className="!px-3 text-xl font-bold">0{i + 1}</Plate>{k}</h2>
                <Faq name="tg-faq" items={items} className="mt-5 border-t border-white/15" itemClassName="border-b border-white/15" summaryClassName="py-5 font-teko text-3xl uppercase" answerClassName="pb-5 text-lg text-[#ececec]/70" icon={<Plus className="size-6 text-[#ff6a13]" />} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <JobCard />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, vehicles, payments and personal information.`} />
      <section className={`${wrap} py-16 md:py-24`}>
        <div className="rounded-[10px] bg-[#f7f4ec] p-6 text-[#141416] md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[6px] border-t-4 border-[#ff6a13] bg-[#141416] p-5 text-[#ececec]",
              tocTitle: `${label} text-[#ff6a13]`,
              tocLink: "text-sm text-[#ececec]/70 hover:text-[#ff6a13] [&>span]:font-teko [&>span]:text-lg [&>span]:text-[#ff6a13]",
              section: "border-t border-dashed border-[#141416]/25 py-8 first:border-0 first:pt-0",
              h2: "font-teko text-4xl leading-none font-semibold uppercase",
              num: "mr-3 text-[#e25500]",
              p: "mt-4 leading-relaxed text-[#141416]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#141416]/75 before:mt-2 before:size-2 before:shrink-0 before:bg-[#e25500] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#ff6a13]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#ff6a13]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
