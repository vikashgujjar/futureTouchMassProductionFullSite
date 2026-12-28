import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, info, jobs, links, p, plans, services, slas, team, to, type Service } from "./data";

/*
 * FleetCare, the website: "The Manifest". The landing page is a dark ops console; the website is the paperwork that
 * moves freight: kraft shipping labels with barcodes, stencilled crates for the numbers, a corridor map with trucks
 * running Mumbai–Pune and Mumbai–Nashik, a manifest of vehicles in the bays, and a bill of lading to onboard a fleet.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-manrope text-[11px] font-extrabold tracking-[0.22em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const navy = "#13233a";
const red = "#e63b2e";

/* ───────────────────────── Paperwork ───────────────────────── */

/** A barcode drawn from the characters of a string, so each label gets its own. */
function Barcode({ code, className = "", light }: { code: string; className?: string; light?: boolean }) {
  const bars: number[] = [];
  for (const ch of code) {
    const c = ch.charCodeAt(0);
    bars.push((c % 3) + 1, (c % 2) + 1, ((c >> 2) % 3) + 1, 1);
  }
  const total = bars.reduce((a, b) => a + b, 0);
  let x = 0;
  return (
    <svg viewBox={`0 0 ${total} 20`} preserveAspectRatio="none" className={className} aria-hidden>
      {bars.map((w, i) => {
        const r = i % 2 === 0 ? <rect key={i} x={x} y="0" width={w} height="20" fill={light ? "#f7f1e3" : navy} /> : null;
        x += w;
        return r;
      })}
    </svg>
  );
}

/** A tear-off shipping label. */
function Label({ code, children, className = "", tone = "paper" }: { code: string; children: ReactNode; className?: string; tone?: "paper" | "navy" | "red" }) {
  const tones = { paper: "bg-[#fbf7ee] text-[#13233a]", navy: "bg-[#13233a] text-[#f7f1e3]", red: "bg-[#e63b2e] text-white" };
  return (
    <div className={`relative rounded-[6px] shadow-[0_18px_40px_-22px_rgb(19_35_58/0.55)] ${tones[tone]} ${className}`}>
      <span aria-hidden className="absolute top-1/2 -left-2 size-4 -translate-y-1/2 rounded-full bg-[#efe6d4]" />
      <span aria-hidden className="absolute top-1/2 -right-2 size-4 -translate-y-1/2 rounded-full bg-[#efe6d4]" />
      <div className="flex items-center justify-between gap-4 border-b-2 border-dashed border-current/25 px-5 py-3">
        <span className={`${small} opacity-70`}>FleetCare · {code}</span>
        <Barcode code={code} light={tone !== "paper"} className="h-6 w-28" />
      </div>
      <div className="p-5 md:p-6">{children}</div>
    </div>
  );
}

/** A rubber stamp. */
function Stamp({ children, className = "", color = red }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <span className={`fc-stamp inline-block -rotate-6 rounded-[6px] border-[3px] px-3 py-1 font-bebas text-2xl leading-none tracking-wider ${className}`} style={{ color, borderColor: color }}>
      {children}
    </span>
  );
}

/** A stencilled crate holding one number. */
function Crate({ n, unit, label, i }: { n: string; unit?: string; label: string; i: number }) {
  return (
    <div className="fc-crate relative bg-[#c99a5b] p-2 shadow-[0_24px_40px_-24px_rgb(19_35_58/0.7)]" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
      <div className="relative h-full border-[3px] border-[#8a6236] bg-[repeating-linear-gradient(0deg,#d4a768_0_38px,#b98a4e_38px_41px)] px-5 pt-5 pb-4">
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48.6%,#8a6236_48.6%_51.4%,transparent_51.4%)] opacity-40" />
        <p className="relative font-bebas text-[clamp(3.2rem,6vw,5rem)] leading-none text-[#13233a]">{n}<span className="text-[0.5em]">{unit}</span></p>
        <p className={`relative mt-1 ${small} text-[#13233a]/80`}>{label}</p>
        <p aria-hidden className="relative mt-3 font-bebas text-sm tracking-[0.3em] text-[#e63b2e]">↑↑ This way up</p>
      </div>
    </div>
  );
}

/** The corridors we cover, with trucks running along them. */
function Corridors() {
  const mp = "M190 262 C 260 290, 330 336, 440 338";
  const mn = "M190 262 C 220 196, 262 120, 338 74";
  const city = "M120 230 C 150 250, 170 258, 190 262";
  return (
    <div className="relative overflow-clip rounded-[10px] bg-[#13233a] p-4 text-[#f7f1e3] md:p-6">
      <svg viewBox="0 0 560 400" className="h-auto w-full" role="img" aria-label="Map of FleetCare's breakdown cover: Mumbai to Pune and Mumbai to Nashik, from the Turbhe workshop">
        <defs>
          <pattern id="fc-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#f7f1e3" strokeOpacity=".06" /></pattern>
        </defs>
        <rect width="560" height="400" fill="url(#fc-grid)" />
        <path d="M0 120 C 60 160, 80 230, 110 300 S 140 380, 150 400" fill="none" stroke="#4d7fae" strokeWidth="2" strokeDasharray="2 6" opacity=".6" />
        <text x="30" y="330" className="fill-[#4d7fae] font-manrope text-[11px] font-bold tracking-[0.3em]">ARABIAN SEA</text>
        {[mp, mn, city].map((dd) => <path key={dd} d={dd} fill="none" stroke="#f7f1e3" strokeOpacity=".16" strokeWidth="14" strokeLinecap="round" />)}
        {[mp, mn, city].map((dd) => <path key={`${dd}-l`} className="fc-lane" d={dd} fill="none" stroke="#f2a900" strokeWidth="2" strokeDasharray="8 8" />)}
        {[
          [mp, "0s"],
          [mp, "-5s"],
          [mn, "-2s"],
          [mn, "-7s"],
        ].map(([path, delay], i) => (
          <g key={i} className="fc-truck" style={{ offsetPath: `path("${path}")`, animationDelay: delay, animationDirection: i % 2 ? "reverse" : "normal" } as CSSProperties}>
            <rect x="-11" y="-6" width="15" height="12" rx="1.5" fill="#f7f1e3" />
            <rect x="4" y="-4" width="7" height="10" rx="1.5" fill={red} />
          </g>
        ))}
        {[
          [120, 230, "Mumbai", -12, -14],
          [190, 262, "Turbhe workshop", -14, 30],
          [440, 338, "Pune", -10, -16],
          [338, 74, "Nashik", 14, 4],
        ].map(([x, y, n, dx, dy]) => (
          <g key={n as string}>
            <circle cx={x} cy={y} r={n === "Turbhe workshop" ? 9 : 6} fill={n === "Turbhe workshop" ? red : "#f7f1e3"} stroke="#13233a" strokeWidth="3" />
            <text x={(x as number) + (dx as number)} y={(y as number) + (dy as number)} textAnchor={(dx as number) < 0 ? "end" : "start"} className="fill-[#f7f1e3] font-bebas text-[22px] tracking-wider">{n}</text>
          </g>
        ))}
        <text x="290" y="338" className="fill-[#f2a900] font-manrope text-[10px] font-bold tracking-[0.2em]" transform="rotate(16 290 338)">MUMBAI – PUNE</text>
        <text x="262" y="196" className="fill-[#f2a900] font-manrope text-[10px] font-bold tracking-[0.2em]" transform="rotate(-58 262 196)">MUMBAI – NASHIK</text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#f7f1e3]/70">
        <span className="flex items-center gap-2"><span className="size-3 rounded-full bg-[#e63b2e]" />Workshop & breakdown desk</span>
        <span className="flex items-center gap-2"><span className="h-0.5 w-5 border-t-2 border-dashed border-[#f2a900]" />Breakdown cover</span>
      </div>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="FleetCare, home">
      <span aria-hidden className="grid size-11 place-items-center rounded-[6px] bg-[#e63b2e] font-bebas text-2xl text-white">FC</span>
      <span className="leading-none">
        <span className={`block font-bebas text-[28px] tracking-wide ${light ? "text-[#f7f1e3]" : "text-[#13233a]"}`}>FleetCare</span>
        <span className={`block text-[10px] font-bold tracking-[0.24em] uppercase ${light ? "text-[#f7f1e3]/55" : "text-[#13233a]/55"}`}>Fleet workshops · Navi Mumbai</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[#13233a] text-[#f7f1e3]">
        <div className={`${wrap} flex h-8 items-center justify-between gap-4 text-[11px] font-bold tracking-[0.18em] uppercase`}>
          <span className="flex items-center gap-2"><span className="fc-blink size-2 rounded-full bg-[#7ddc4a]" />Breakdown desk open 24 × 7</span>
          <a href={tel} className="hidden text-[#f2a900] sm:block">{info.phone}</a>
        </div>
      </div>
      <div className="border-b-2 border-[#13233a]/[calc(0.1+var(--sh)*0.9)] bg-[rgb(239_230_212/calc(0.75+var(--sh)*0.23))] backdrop-blur-lg">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l, i) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`group flex items-baseline gap-2 rounded-[6px] px-4 py-2.5 font-bebas text-[22px] tracking-wide transition ${l.key === active ? "bg-[#13233a] text-[#f7f1e3]" : "hover:bg-[#13233a]/8"}`}>
                <span className={`font-manrope text-[10px] font-extrabold ${l.key === active ? "text-[#f2a900]" : "text-[#e63b2e]"}`}>0{i + 1}</span>{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#lading`} className="hidden items-center gap-2 rounded-[6px] bg-[#e63b2e] px-5 py-3 font-bebas text-xl tracking-wide text-white transition hover:bg-[#13233a] sm:inline-flex">Free fleet audit <ArrowRight className="size-4" aria-hidden /></Link>
            <Menu
              id="fc-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5"><i className="block h-0.5 w-5 bg-[#f7f1e3]" /><i className="block h-0.5 w-5 bg-[#f2a900]" /><i className="block h-0.5 w-3 bg-[#f7f1e3]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-[6px] bg-[#13233a]"
              panelClassName="bg-[#efe6d4] p-6 text-[#13233a]"
              top={<Logo />}
              closeClassName="rounded-[6px] bg-[#13233a] px-5 py-3 text-sm font-bold text-[#f7f1e3]"
              linkClassName="block border-b-2 border-dashed border-[#13233a]/20 py-4 font-bebas text-5xl tracking-wide transition hover:text-[#e63b2e]"
              currentClassName="text-[#e63b2e]"
              bottom={<a href={tel} className="block rounded-[6px] bg-[#e63b2e] py-4 text-center font-bebas text-2xl tracking-wide text-white">Breakdown? Call 91670 00247</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#13233a] text-[#f7f1e3]">
      <span aria-hidden className="block h-3 bg-[repeating-linear-gradient(-45deg,#f2a900_0_16px,#13233a_16px_32px)]" />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-6 font-bebas text-5xl leading-[0.95] tracking-wide md:text-6xl">Your vehicles earn<br />on the road. <span className="text-[#e63b2e]">Not in the bay.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#f7f1e3]/45`}>Consignor</p>
          <p className="mt-4 text-[#f7f1e3]/80">{info.legalName}<br />{info.address}</p>
          <a href={tel} className="mt-3 block font-bebas text-3xl tracking-wide text-[#f2a900]">91670 00247</a>
          <a href={`mailto:${info.email}`} className="block text-[#f7f1e3]/80 hover:text-[#f2a900]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#f7f1e3]/45`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f7f1e3]/75 transition hover:text-[#f2a900]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 border-t border-[#f7f1e3]/10 py-6`}>
        <p className="text-xs text-[#f7f1e3]/45">© 2026 {info.legalName} · MIDC Turbhe, Navi Mumbai</p>
        <Barcode code="FLEETCARE-400705" light className="h-6 w-40 opacity-60" />
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-[6px] focus:bg-[#13233a] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, light }: { kicker: string; children: ReactNode; light?: boolean }) {
  return (
    <div className="sv-up max-w-3xl">
      <p className={`flex items-center gap-3 ${small} ${light ? "text-[#f2a900]" : "text-[#e63b2e]"}`}><span className="h-0.5 w-8 bg-current" />{kicker}</p>
      <h2 className={`mt-4 font-bebas text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.92] tracking-wide ${light ? "text-[#f7f1e3]" : "text-[#13233a]"}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, code, photo, children }: { kicker: string; title: ReactNode; intro: string; code: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade flex items-center gap-3 ${small} text-[#13233a]/60`}><span className="rounded-[4px] bg-[#13233a] px-2 py-1 text-[#f2a900]">{code}</span>{kicker}</p>
          <h1 className="ld-up mt-5 font-bebas text-[clamp(3.4rem,9vw,8.4rem)] leading-[0.86] tracking-wide text-[#13233a]" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#13233a]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <div className="rotate-2 rounded-[6px] bg-[#fbf7ee] p-3 pb-14 shadow-[0_30px_50px_-28px_rgb(19_35_58/0.7)]">
              <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[3px]" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                <Barcode code={code} className="h-7 w-36" />
                <span className={`${small} text-[#13233a]/60`}>Proof of delivery</span>
              </div>
            </div>
            <Stamp className="absolute -top-4 -left-4 bg-[#efe6d4]/80">Inspected</Stamp>
          </div>
        )}
      </div>
    </section>
  );
}

/** Services as a stack of shipping labels. */
function Labels({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <Link key={s.slug} href={to.service(s.slug)} className={`group block transition duration-300 hover:-translate-y-1.5 ${i % 2 ? "md:rotate-1" : "md:-rotate-1"} hover:rotate-0`}>
          <Label code={s.code} className="h-full">
            <div className="flex items-start justify-between gap-4">
              <p className="font-bebas text-4xl leading-none tracking-wide">{s.name}</p>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-[#13233a] transition group-hover:bg-[#e63b2e] group-hover:text-white group-hover:border-[#e63b2e]"><ArrowUpRight className="size-5" aria-hidden /></span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#13233a]/70">{s.line}</p>
            <div className="mt-5 grid grid-cols-[auto_1fr] items-end gap-x-4 border-t-2 border-[#13233a] pt-3">
              <span className="font-bebas text-3xl leading-none text-[#e63b2e]">{s.sla}</span>
              <span className={`${small} text-[#13233a]/55`}>{s.slaLabel}</span>
            </div>
          </Label>
        </Link>
      ))}
    </div>
  );
}

/** The manifest of vehicles in the bays today (sample). */
function Manifest() {
  const tag = { ok: ["Ready", "bg-[#7ddc4a] text-[#13233a]"], wip: ["In bay", "bg-[#f2a900] text-[#13233a]"], road: ["Recovery", "bg-[#e63b2e] text-white"] } as const;
  return (
    <div className="sv-up overflow-clip rounded-[6px] bg-[#fbf7ee] shadow-[0_30px_50px_-30px_rgb(19_35_58/0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#13233a] px-5 py-4 text-[#f7f1e3]">
        <p className="font-bebas text-2xl tracking-wide">Vehicle manifest · Turbhe</p>
        <p className={`${small} text-[#f2a900]`}>Sample client view</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left">
          <thead>
            <tr className={`${small} text-[#13233a]/50`}><th className="px-5 py-3 font-extrabold">Reg. no.</th><th className="px-5 py-3 font-extrabold">Vehicle</th><th className="px-5 py-3 font-extrabold">Job</th><th className="px-5 py-3 font-extrabold">Status</th></tr>
          </thead>
          <tbody>
            {jobs.map(([reg, v, job, st]) => (
              <tr key={reg} className="fc-row border-t-2 border-dashed border-[#13233a]/15">
                <td className="px-5 py-4"><span className="rounded-[4px] border-2 border-[#13233a] bg-white px-2 py-1 font-bebas text-lg tracking-wider">{reg}</span></td>
                <td className="px-5 py-4 font-semibold">{v}</td>
                <td className="px-5 py-4 text-[#13233a]/70">{job}</td>
                <td className="px-5 py-4"><span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold tracking-wider uppercase ${tag[st][1]}`}>{st === "road" && <span className="fc-blink size-1.5 rounded-full bg-white" />}{tag[st][0]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Service levels as inspection tags with gauge bars. */
function Slas() {
  return (
    <div className="sv-kids grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {slas.map(([n, target, actual, f]) => (
        <div key={n} className="relative rounded-[6px] bg-[#fbf7ee] p-5 pt-8 shadow-[0_18px_40px_-24px_rgb(19_35_58/0.6)]">
          <span aria-hidden className="absolute top-3 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#efe6d4] ring-2 ring-[#13233a]/25" />
          <p className={`${small} text-[#13233a]/55`}>{n}</p>
          <p className="mt-3 font-bebas text-5xl leading-none text-[#13233a]">{actual}</p>
          <div className="mt-4 h-3 overflow-clip rounded-full bg-[#13233a]/10">
            <span className="sv-clip-x block h-full rounded-full bg-[repeating-linear-gradient(-45deg,#e63b2e_0_8px,#c92d22_8px_16px)]" style={{ width: `${f * 100}%` }} />
          </div>
          <p className="mt-3 text-sm text-[#13233a]/65">Target <b className="text-[#13233a]">{target}</b> · last 12 months</p>
        </div>
      ))}
    </div>
  );
}

/** Contracts as parcel labels. */
function Plans() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {plans.map((pl) => (
        <Label key={pl.n} code={`PLAN-${pl.n.toUpperCase()}`} tone={pl.hot ? "navy" : "paper"} className="sv-up">
          {pl.hot && <Stamp className="absolute -top-5 right-6 bg-[#13233a]" color="#f2a900">Most fleets</Stamp>}
          <p className="font-bebas text-5xl leading-none tracking-wide">{pl.n}</p>
          <p className={`mt-2 ${small} ${pl.hot ? "text-[#f2a900]" : "text-[#e63b2e]"}`}>{pl.v}</p>
          <ul className="mt-6 space-y-3">
            {pl.f.map((x) => (
              <li key={x} className="flex gap-3"><span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-[3px] border-2 ${pl.hot ? "border-[#f2a900] text-[#f2a900]" : "border-[#13233a]"}`}><Check className="size-3" strokeWidth={3} aria-hidden /></span>{x}</li>
            ))}
          </ul>
          <Link href={`${to.contact}#lading`} className={`mt-8 flex items-center justify-between rounded-[6px] px-5 py-3 font-bebas text-xl tracking-wide transition ${pl.hot ? "bg-[#e63b2e] text-white hover:bg-[#f2a900] hover:text-[#13233a]" : "bg-[#13233a] text-[#f7f1e3] hover:bg-[#e63b2e]"}`}>Get a quote <ArrowRight className="size-5" aria-hidden /></Link>
        </Label>
      ))}
    </div>
  );
}

/** The bill of lading: onboard a fleet. */
function Lading({ preset }: { preset?: string }) {
  return (
    <section id="lading" className="scroll-mt-28 bg-[#13233a] py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Onboard a fleet" light>Free audit of five vehicles.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f7f1e3]/75">A fleet engineer inspects five of your vehicles and shares a cost-per-kilometre benchmark against fleets like yours. No lock-in beyond 90 days if you sign.</p>
          <ol className="sv-kids mt-10 space-y-4">
            {["You send the bill of lading", "We call within one working day", "An engineer audits five vehicles", "You get a benchmark and a quote"].map((x, i) => (
              <li key={x} className="flex items-center gap-4 text-[#f7f1e3]"><span className="grid size-10 shrink-0 place-items-center rounded-[6px] border-2 border-[#f2a900] font-bebas text-xl text-[#f2a900]">{i + 1}</span>{x}</li>
            ))}
          </ol>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="relative rounded-[6px] bg-[#fbf7ee] text-[#13233a] shadow-[0_40px_60px_-30px_#000]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#13233a] px-6 py-4">
              <div><p className="font-bebas text-3xl leading-none tracking-wide">Bill of lading</p><p className={`mt-1 ${small} text-[#13233a]/55`}>Consignee: FleetCare, Turbhe</p></div>
              <Barcode code="BOL-FLEET-AUDIT" className="h-8 w-36" />
            </div>
            <div className="p-6 md:p-8">
              <ContactForm
                fields={[
                  { name: "name", label: "Your name", type: "text", required: true, half: true },
                  { name: "company", label: "Company", type: "text", required: true, half: true },
                  { name: "email", label: "Work email", type: "email", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                  { name: "size", label: "Fleet size", type: "select", options: ["10–49", "50–249", "250–999", "1,000+"], required: true, half: true },
                  { name: "type", label: "Vehicle type", type: "select", options: ["LCV / cargo", "HCV / trucks", "Buses", "Cabs", "Mixed"], required: true, half: true },
                  { name: "service", label: "Most interested in", type: "select", options: ["Not sure yet", ...services.map((s) => s.name)], defaultValue: preset ?? "Not sure yet" },
                  { name: "message", label: "Routes, depots, anything else", type: "textarea", rows: 3 },
                ]}
                submitLabel="Book my free audit"
                successTitle="Consignment received."
                successMessage="A fleet engineer will call within one working day to schedule your audit."
                labelClassName="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#13233a]/60"
                inputClassName="mt-1.5 w-full rounded-[4px] border-2 border-[#13233a]/20 bg-white px-3 py-3 text-[#13233a] outline-none transition focus:border-[#e63b2e]"
                buttonClassName="flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#e63b2e] px-6 py-4 font-bebas text-2xl tracking-wide text-white transition hover:bg-[#13233a]"
                successClassName="rounded-[6px] border-2 border-dashed border-[#13233a] p-8 text-center [&_h3]:font-bebas [&_h3]:text-4xl"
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
      <section className={`${wrap} pt-10 pb-16 md:pt-14`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade flex flex-wrap items-center gap-3 ${small} text-[#13233a]/60`}><span className="rounded-[4px] bg-[#13233a] px-2 py-1 text-[#f2a900]">Manifest 2026</span>Logistics · cabs · school buses</p>
            <h1 className="ld-up mt-5 font-bebas text-[clamp(4rem,11vw,10rem)] leading-[0.84] tracking-wide text-[#13233a]" style={d(0.08)}>
              Your fleet,<br /><span className="text-[#e63b2e]">back on the road</span><br />by the next shift.
            </h1>
            <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#13233a]/75" style={d(0.2)}>Preventive maintenance, breakdown recovery and compliance for commercial fleets, from a workshop in MIDC Turbhe with cover along the Mumbai–Pune and Mumbai–Nashik corridors.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#lading`} className="inline-flex items-center gap-2 rounded-[6px] bg-[#e63b2e] px-6 py-4 font-bebas text-2xl tracking-wide text-white transition hover:bg-[#13233a]">Free audit of 5 vehicles <ArrowRight className="size-5" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-[6px] border-2 border-[#13233a] px-6 py-4 font-bebas text-2xl tracking-wide transition hover:bg-[#13233a] hover:text-[#f7f1e3]">What we cover</Link>
            </div>
          </div>
          <div className="ld-scale relative lg:col-span-5" style={d(0.15)}>
            <div className="-rotate-2 rounded-[6px] bg-[#fbf7ee] p-3 shadow-[0_40px_60px_-30px_rgb(19_35_58/0.75)]">
              <Photo photo={p.hero} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[3px]" />
              <div className="grid grid-cols-3 gap-3 border-t-2 border-dashed border-[#13233a]/25 px-2 pt-3 pb-1">
                {[["Reg.", "MH-04-KL-2231"], ["Bay", "04"], ["Ready", "14:30"]].map(([k, v]) => <div key={k}><p className={`${small} text-[#13233a]/50`}>{k}</p><p className="font-bebas text-xl tracking-wide">{v}</p></div>)}
              </div>
            </div>
            <Stamp className="absolute -bottom-5 -left-3 bg-[#efe6d4]/85 text-3xl">Back on the road</Stamp>
          </div>
        </div>
      </section>

      <section className={`${wrap} pb-20`}>
        <div className="grid gap-6 sm:grid-cols-3">
          <Crate i={0} n="98.6" unit="%" label="Fleet uptime · 12 months" />
          <Crate i={1} n="1,840" label="Vehicles under contract" />
          <Crate i={2} n="6.4" unit=" hrs" label="Average turnaround" />
        </div>
      </section>

      <section className="border-y-2 border-[#13233a] bg-[#e5d9c1] py-20 md:py-28">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="Services">Built for vehicles that work for a living.</Heading>
            <Link href={to.services} className="sv-up inline-flex items-center gap-2 font-bebas text-2xl tracking-wide text-[#e63b2e]">All services <ArrowRight className="size-5" aria-hidden /></Link>
          </div>
          <div className="mt-14"><Labels list={services.slice(0, 3)} /></div>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Where we run">Two corridors. One number to call.</Heading>
          <p className="sv-up mt-6 text-lg leading-relaxed text-[#13233a]/75">Mobile vans and tow trucks wait along the Mumbai–Pune and Mumbai–Nashik corridors. Inside city limits, we reach a broken-down vehicle in 90 minutes or less.</p>
          <a href={tel} className="sv-up mt-8 inline-flex items-center gap-3 rounded-[6px] bg-[#13233a] px-6 py-4 font-bebas text-2xl tracking-wide text-[#f7f1e3] transition hover:bg-[#e63b2e]"><span className="fc-blink size-2.5 rounded-full bg-[#7ddc4a]" />Breakdown desk · 91670 00247</a>
        </div>
        <div className="sv-scale lg:col-span-7"><Corridors /></div>
      </section>

      <section className="bg-[#e5d9c1] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Service levels">Promises we publish.</Heading>
          <div className="mt-14"><Slas /></div>
          <div className="mt-14"><Manifest /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="sv-zoom relative">
            <Photo photo={p.gallery[1]} sizes="(min-width:1024px) 45vw, 90vw" frameClassName="aspect-[4/3] rounded-[6px]" />
            <Stamp className="absolute top-6 right-6 bg-[#efe6d4]/90 text-4xl">Delivered</Stamp>
          </div>
          <div>
            <Heading kicker="Case study · last-mile logistics">180 delivery vans, one year.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#13233a]/75">A regional logistics operator moved its light-commercial fleet to a FleetCare contract with predictive maintenance from telematics data.</p>
            <dl className="sv-kids mt-8 grid grid-cols-3 gap-4">
              {[["−31%", "maintenance cost per km"], ["+6.2 pts", "fleet uptime"], ["0.7 days", "time off-road, from 2.1"]].map(([v, k]) => (
                <div key={k} className="border-t-4 border-[#e63b2e] pt-3"><dt className="sr-only">{k}</dt><dd className="font-bebas text-4xl leading-none md:text-5xl">{v}</dd><dd className="mt-2 text-sm text-[#13233a]/65">{k}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-[#13233a] bg-[#e5d9c1] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Maintenance contracts">Per vehicle, per month.</Heading>
          <p className="sv-up mt-4 max-w-xl text-lg text-[#13233a]/75">No lock-in beyond 90 days. Priced after a free audit of five of your vehicles.</p>
          <div className="mt-16"><Plans /></div>
        </div>
      </section>

      <Lading />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover code="CO-01" kicker="Company" title={<>Workshops for<br /><span className="text-[#e63b2e]">working vehicles.</span></>} intro="FleetCare runs one job: keeping commercial vehicles earning. We look after logistics vans, trucks, cabs and school buses from our workshop at MIDC Turbhe, with breakdown cover on the corridors our clients drive every day." photo={p.about} />

      <section className={`${wrap} pb-20`}>
        <div className="grid gap-6 sm:grid-cols-3">
          <Crate i={0} n="1,840" label="Vehicles under contract" />
          <Crate i={1} n="24×7" label="Breakdown desk" />
          <Crate i={2} n="2" label="Corridors covered" />
        </div>
      </section>

      <section className="border-y-2 border-[#13233a] bg-[#e5d9c1] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How we work">Four rules on the workshop wall.</Heading>
          <div className="sv-kids mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Schedule, don't wait", "Every vehicle has a service date set from its own kilometres and engine hours."],
              ["Fix the cause", "We trace repeat faults to the root, which is why our repeat-repair rate stays under 2%."],
              ["Show everything", "Every job has photos and a digital job card, visible on your dashboard the same day."],
              ["Return by the next shift", "Scheduled services are back on the road inside 8 hours."],
            ].map(([t, x], i) => (
              <Label key={t} code={`RULE-0${i + 1}`}>
                <p className="font-bebas text-6xl leading-none text-[#e63b2e]">0{i + 1}</p>
                <p className="mt-3 font-bebas text-3xl leading-none tracking-wide">{t}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#13233a]/70">{x}</p>
              </Label>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="People">On the workshop floor.</Heading>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {team.map((m, i) => (
            <div key={m.n} className={`sv-up rounded-[6px] bg-[#fbf7ee] p-3 shadow-[0_30px_50px_-30px_rgb(19_35_58/0.6)] ${i ? "md:mt-16 md:rotate-1" : "md:-rotate-1"}`}>
              <Photo photo={m.photo} sizes="(min-width:768px) 45vw, 90vw" frameClassName="aspect-[4/3] rounded-[3px]" />
              <div className="flex flex-wrap items-end justify-between gap-4 p-4">
                <div><p className="font-bebas text-4xl leading-none tracking-wide">{m.n}</p><p className="mt-2 text-sm text-[#13233a]/65">{m.r}</p></div>
                <Barcode code={m.n} className="h-7 w-28" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#e5d9c1] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Where we run">Turbhe, and the roads out of it.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#13233a]/75">Our workshop sits in the TTC industrial belt, minutes from the Thane–Belapur road, so vehicles on the Pune and Nashik highways reach a bay fast.</p>
          </div>
          <div className="sv-scale lg:col-span-7"><Corridors /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="In the yard">A day&apos;s work.</Heading>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[p.gallery[2], p.gallery[4], p.gallery[5], p.cta].map((ph, i) => (
            <div key={ph.src} className={`sv-up rounded-[6px] bg-[#fbf7ee] p-2 shadow-[0_20px_40px_-26px_rgb(19_35_58/0.6)] ${i % 2 ? "lg:translate-y-10" : ""}`}>
              <Photo photo={ph} sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[3/4] rounded-[3px]" />
            </div>
          ))}
        </div>
      </section>

      <Lading />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover code="SV-05" kicker="Services" title={<>Five services.<br /><span className="text-[#e63b2e]">One contract.</span></>} intro="Every contract covers your fleet from scheduled service to the roadside, with a live job board so you always know where each vehicle is." />
      <section className={`${wrap} pb-20`}><Labels /></section>

      <section className="border-y-2 border-[#13233a] bg-[#e5d9c1] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Service levels">Measured every month.</Heading>
          <div className="mt-14"><Slas /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Contracts">Pick a plan by fleet size.</Heading>
        <div className="mt-16"><Plans /></div>
      </section>

      <Lading />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover code={s.code} kicker={`Service level ${s.sla} · ${s.slaLabel}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#lading`} className="inline-flex items-center gap-2 rounded-[6px] bg-[#e63b2e] px-6 py-4 font-bebas text-2xl tracking-wide text-white transition hover:bg-[#13233a]">Book a free audit <ArrowRight className="size-5" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-[6px] border-2 border-[#13233a] px-6 py-4 font-bebas text-2xl tracking-wide transition hover:bg-[#13233a] hover:text-[#f7f1e3]">All services</Link>
        </div>
      </Cover>

      <section className="border-y-2 border-[#13233a] bg-[#e5d9c1] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Packing list">What&apos;s on the job card.</Heading>
            <div className="sv-up mt-8 rounded-[6px] bg-[#13233a] p-6 text-[#f7f1e3]">
              <p className={`${small} text-[#f2a900]`}>Service level</p>
              <p className="mt-2 font-bebas text-7xl leading-none">{s.sla}</p>
              <p className="mt-2 text-[#f7f1e3]/70">{s.slaLabel}</p>
            </div>
          </div>
          <Label code={`${s.code}-CHK`} className="sv-up lg:col-span-7">
            <ul className="divide-y-2 divide-dashed divide-[#13233a]/15">
              {s.checklist.map((x) => (
                <li key={x} className="flex items-center gap-4 py-4">
                  <span className="fc-tick grid size-8 shrink-0 place-items-center rounded-[4px] border-2 border-[#13233a] text-[#e63b2e]"><Check className="size-5" strokeWidth={3} aria-hidden /></span>
                  <span className="text-[17px]">{x}</span>
                </li>
              ))}
            </ul>
          </Label>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Route">From call to back on the road.</Heading>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4">
          <span aria-hidden className="sv-clip-x absolute top-6 right-0 left-0 hidden h-1 bg-[repeating-linear-gradient(90deg,#13233a_0_14px,transparent_14px_24px)] md:block" />
          {s.steps.map(([t, x], i) => (
            <li key={t} className="sv-up relative">
              <span className="relative grid size-12 place-items-center rounded-[6px] bg-[#e63b2e] font-bebas text-2xl text-white shadow-[0_0_0_6px_#efe6d4]">{i + 1}</span>
              <p className="mt-5 font-bebas text-3xl tracking-wide">{t}</p>
              <p className="mt-2 leading-relaxed text-[#13233a]/70">{x}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#13233a] py-16">
        <div className={`${wrap} flex flex-wrap items-center gap-x-10 gap-y-4`}>
          <p className={`${small} text-[#f2a900]`}>Fits</p>
          {s.fits.map((x) => <p key={x} className="font-bebas text-3xl tracking-wide text-[#f7f1e3] md:text-4xl">{x}</p>)}
        </div>
      </section>

      <section className={`${wrap} grid gap-12 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-4"><Heading kicker="Questions">About {s.name.toLowerCase()}.</Heading></div>
        <div className="lg:col-span-8">
          <Faq
            name={`fc-${s.slug}`}
            items={s.faq}
            className="space-y-3"
            itemClassName="rounded-[6px] bg-[#fbf7ee] shadow-[0_14px_30px_-24px_rgb(19_35_58/0.6)]"
            summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-bebas text-2xl tracking-wide"
            answerClassName="px-5 pb-5 leading-relaxed text-[#13233a]/70"
            icon={<Plus className="size-5 shrink-0 text-[#e63b2e] transition group-open:rotate-45" aria-hidden />}
          />
        </div>
      </section>

      <section className="border-t-2 border-[#13233a] bg-[#e5d9c1] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Also in the contract">Other services.</Heading>
          <div className="mt-14"><Labels list={others.slice(0, 3)} /></div>
        </div>
      </section>

      <Lading preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover code="CT-24" kicker="Onboard a fleet" title={<>Plot C-17,<br /><span className="text-[#e63b2e]">MIDC Turbhe.</span></>} intro="Book a free audit of five vehicles, visit the workshop, or call the breakdown desk at any hour." photo={p.gallery[2]} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-6 md:grid-cols-3">
          <Label code="CT-ADDR">
            <p className={`${small} text-[#13233a]/55`}>Workshop</p>
            <p className="mt-3 text-lg">{info.address}</p>
          </Label>
          <Label code="CT-CALL" tone="red">
            <p className={`${small} text-white/75`}>Breakdown desk · 24 × 7</p>
            <a href={tel} className="mt-3 block font-bebas text-5xl leading-none tracking-wide">91670 00247</a>
            <a href={`mailto:${info.email}`} className="mt-3 block break-all text-white/90">{info.email}</a>
          </Label>
          <Label code="CT-HRS" tone="navy">
            <p className={`${small} text-[#f2a900]`}>Hours</p>
            <dl className="mt-3 space-y-2">
              {info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#f7f1e3]/60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
            </dl>
          </Label>
        </div>
      </section>
      <section className={`${wrap} pb-20`}><Corridors /></section>
      <Lading />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover code="FQ-07" kicker="FAQ" title={<>Questions<br /><span className="text-[#e63b2e]">from fleet managers.</span></>} intro="About contracts and pricing, uptime and response times, and how onboarding works." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-14">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="sv-up font-bebas text-7xl leading-none text-[#e63b2e]">0{gi + 1}</p>
                <h2 className="sv-up mt-2 font-bebas text-4xl tracking-wide">{group}</h2>
              </div>
              <div className="lg:col-span-8">
                <Faq
                  name={`fc-faq-${gi}`}
                  items={items}
                  className="space-y-3"
                  itemClassName="rounded-[6px] bg-[#fbf7ee] shadow-[0_14px_30px_-24px_rgb(19_35_58/0.6)]"
                  summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-bebas text-2xl tracking-wide"
                  answerClassName="px-5 pb-5 leading-relaxed text-[#13233a]/70"
                  icon={<Plus className="size-5 shrink-0 text-[#e63b2e] transition group-open:rotate-45" aria-hidden />}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
      <Lading />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover code={current === "privacy" ? "LG-PRV" : "LG-TRM"} kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your fleet's vehicles, data, contracts and payments.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[6px] bg-[#fbf7ee] p-6 shadow-[0_30px_50px_-34px_rgb(19_35_58/0.6)] md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[6px] bg-[#efe6d4] p-5 border-2 border-dashed border-[#13233a]/20",
              tocTitle: `${small} text-[#13233a]/55`,
              tocLink: "text-sm text-[#13233a]/75 hover:text-[#e63b2e] [&>span]:font-bebas [&>span]:text-base [&>span]:text-[#e63b2e]",
              section: "border-t-2 border-dashed border-[#13233a]/15 py-8 first:border-0 first:pt-0",
              h2: "font-bebas text-4xl tracking-wide",
              num: "mr-3 text-[#e63b2e]",
              p: "mt-4 leading-relaxed text-[#13233a]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#13233a]/75 before:mt-1.5 before:size-3 before:shrink-0 before:rounded-[2px] before:border-2 before:border-[#e63b2e] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy<br /><span className="text-[#e63b2e]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp;<br /><span className="text-[#e63b2e]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
