import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Phone, Plus, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, info, links, notes, p, projects, reviews, services, team, to, type Service } from "./data";

/*
 * Volt & Wire, the website: "The Drawing Set". The landing page's dark blueprint becomes the printed drawing set an
 * engineer hands over: white sheets with a grid-referenced border and a title block, single-line diagram symbols,
 * red-line mark-ups, a drawing register for projects and a revision table for how a job runs.
 */

const mono = "font-jetbrains text-[11px] tracking-[0.12em] uppercase";
const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Drafting ───────────────────────── */

/** A drawing sheet: double border, grid references along the edges and an optional title block. */
function Sheet({ children, no, title, className = "" }: { children: ReactNode; no?: string; title?: string; className?: string }) {
  return (
    <div className={`relative border-2 border-[#10233d] bg-white p-2 shadow-[8px_8px_0_rgb(16_35_61/0.08)] ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-x-6 top-0 hidden justify-between font-jetbrains text-[9px] text-[#10233d]/50 sm:flex">
        {"ABCDEF".split("").map((c) => <span key={c}>{c}</span>)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-6 left-0.5 hidden flex-col justify-between font-jetbrains text-[9px] text-[#10233d]/50 sm:flex">
        {"1234".split("").map((c) => <span key={c}>{c}</span>)}
      </div>
      <div className="relative h-full border border-[#10233d]/60 p-5 md:p-8">
        {children}
        {no && (
          <div className="mt-8 ml-auto grid w-full max-w-sm grid-cols-[1fr_auto] border border-[#10233d] font-jetbrains text-[10px] uppercase">
            <span className="border-r border-b border-[#10233d] px-2 py-1">Volt &amp; Wire Electricals</span>
            <span className="border-b border-[#10233d] px-2 py-1">Rev C</span>
            <span className="border-r border-[#10233d] px-2 py-1 text-[#10233d]/70">{title}</span>
            <span className="px-2 py-1 font-bold">{no}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/** Single-line diagram symbols drawn in SVG. */
function Symbol({ kind, className = "" }: { kind: "mcb" | "earth" | "lamp" | "socket" | "meter"; className?: string }) {
  const paths: Record<string, ReactNode> = {
    mcb: <><line x1="20" y1="2" x2="20" y2="14" /><line x1="20" y1="14" x2="30" y2="26" /><line x1="20" y1="28" x2="20" y2="38" /><line x1="16" y1="14" x2="24" y2="14" /></>,
    earth: <><line x1="20" y1="2" x2="20" y2="20" /><line x1="8" y1="20" x2="32" y2="20" /><line x1="12" y1="26" x2="28" y2="26" /><line x1="16" y1="32" x2="24" y2="32" /></>,
    lamp: <><circle cx="20" cy="20" r="12" /><line x1="11" y1="11" x2="29" y2="29" /><line x1="29" y1="11" x2="11" y2="29" /></>,
    socket: <><path d="M8 26 A12 12 0 0 1 32 26" /><line x1="20" y1="14" x2="20" y2="4" /><line x1="6" y1="26" x2="34" y2="26" /></>,
    meter: <><circle cx="20" cy="20" r="13" /><text x="20" y="25" textAnchor="middle" fontSize="13" fill="currentColor" stroke="none">kWh</text></>,
  };
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      {paths[kind]}
    </svg>
  );
}

/** A red-line mark-up note with a hand-drawn ring. */
function Redline({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`relative inline-block font-jetbrains text-xs text-[#d6362b] ${className}`}>
      <svg viewBox="0 0 120 50" className="absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)]" preserveAspectRatio="none" aria-hidden>
        <path d="M8 26 C 10 6, 108 2, 114 22 C 118 44, 14 50, 6 30 C 4 20, 30 8, 60 8" fill="none" stroke="#d6362b" strokeWidth="1.5" />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

const icons: ("mcb" | "socket" | "lamp" | "meter" | "earth")[] = ["mcb", "socket", "lamp", "meter", "earth"];

/** A service as a small drawing sheet with its spec table. */
function SheetCard({ s }: { s: Service }) {
  const i = services.indexOf(s);
  return (
    <Link href={to.service(s.slug)} className="group block border-2 border-[#10233d] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_#d6362b]">
      <div className="flex items-center justify-between border-b-2 border-[#10233d] px-4 py-2">
        <span className={`${mono} font-bold`}>{s.code}</span>
        <Symbol kind={icons[i % 5]} className="size-7 text-[#1f5f8b]" />
      </div>
      <div className="relative">
        <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[16/9]" className="grayscale transition duration-700 group-hover:grayscale-0" />
        <span className="absolute right-3 bottom-3 grid size-9 place-items-center bg-[#10233d] text-white transition group-hover:bg-[#d6362b]"><ArrowUpRight className="size-4" aria-hidden /></span>
      </div>
      <div className="p-5">
        <h3 className="text-2xl font-bold tracking-tight">{s.name}</h3>
        <p className="mt-2 text-sm text-[#10233d]/70">{s.line}</p>
        <dl className="mt-4 border-t border-dashed border-[#10233d]/40">
          {s.spec.slice(0, 3).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-dashed border-[#10233d]/25 py-1.5 font-jetbrains text-[11px]">
              <dt className="text-[#10233d]/55 uppercase">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 font-jetbrains text-xs">From <span className="text-base font-bold">{s.from}</span></p>
      </div>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Volt & Wire Electricals, home">
      <span className="grid size-10 place-items-center border-2 border-[#10233d]">
        <Symbol kind="mcb" className="size-6" />
      </span>
      <span className="leading-none">
        <span className="block text-xl font-bold tracking-tight">Volt &amp; Wire</span>
        <span className={`${mono} mt-1 block !text-[9px] text-[#10233d]/55`}>Electrical contractors</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(244_245_240/calc(0.8+var(--sh)*0.18))] backdrop-blur-md">
      <div className={`${wrap} flex h-[72px] items-center justify-between gap-6 border-b-2 border-[#10233d]`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-stretch self-stretch md:flex">
          {links.map((l, i) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`flex items-center gap-2 border-l-2 border-[#10233d] px-5 ${mono} transition ${l.key === active ? "bg-[#10233d] text-white" : "hover:bg-white"}`}>
              <span className="text-[#d6362b]">0{i + 1}</span> {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#survey`} className={`hidden border-2 border-[#10233d] bg-[#d6362b] px-4 py-2.5 ${mono} font-bold text-white transition hover:bg-[#10233d] sm:inline-block`}>
            Book a survey
          </Link>
          <Menu
            id="vw-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Zap className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-11 place-items-center border-2 border-[#10233d] bg-white"
            panelClassName="bg-[#f4f5f0] p-6 text-[#10233d] [background-image:linear-gradient(rgb(16_35_61/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(16_35_61/0.06)_1px,transparent_1px)] [background-size:24px_24px]"
            top={<Logo />}
            closeClassName={`border-2 border-[#10233d] px-3 py-2 ${mono}`}
            linkClassName="block border-b-2 border-[#10233d] py-4 text-4xl font-bold tracking-tight transition hover:text-[#d6362b]"
            currentClassName="text-[#d6362b]"
            bottom={<p className={`${mono} text-[#10233d]/70`}>{info.phone}</p>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#10233d] text-[#f4f5f0]">
      <div className={`${wrap} py-16`}>
        <div className="grid gap-10 border border-white/30 p-6 md:grid-cols-4 md:p-8">
          <div className="md:col-span-2">
            <p className="text-4xl font-bold tracking-tight md:text-5xl">Drawn, built, <span className="text-[#ff8a7f]">tested.</span></p>
            <p className={`${mono} mt-4 text-white/60`}>Licensed electrical contractors · Bengaluru</p>
          </div>
          <div className="space-y-2 text-sm text-white/75">
            <p className={`${mono} text-[#8fc7ea]`}>Office</p>
            <p>{info.address}</p>
            <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="block hover:text-white">{info.phone}</a>
            <a href={`mailto:${info.email}`} className="block hover:text-white">{info.email}</a>
          </div>
          <nav aria-label="Footer">
            <p className={`${mono} text-[#8fc7ea]`}>Sheet index</p>
            <ul className="mt-2 space-y-1 text-sm text-white/75">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l, i) => (
                <li key={l.href}><Link href={l.href} className="hover:text-white"><span className="mr-2 font-jetbrains text-xs text-white/40">A-{String(i).padStart(2, "0")}</span>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className={`${mono} mt-6 text-white/40`}>© 2026 {info.legalName}</p>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#d6362b] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip bg-[linear-gradient(rgb(16_35_61/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(16_35_61/0.05)_1px,transparent_1px)] bg-[size:24px_24px]">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

function Cover({ code, title, accent, intro, photo, mark }: { code: string; title: string; accent: string; intro: string; photo?: Service["photo"]; mark?: string }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-end gap-10 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-5xl"}>
          <p className={`ld-up ${mono} text-[#1f5f8b]`}>{code}</p>
          <h1 className="mt-5 text-[clamp(3rem,8vw,7.4rem)] leading-[0.9] font-bold tracking-[-0.04em]">
            <span className="ld-blur block">{title}</span>
            <span className="ld-blur block text-[#d6362b]" style={d(0.12)}>{accent}</span>
          </h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#10233d]/75" style={d(0.25)}>{intro}</p>
          {mark && <p className="ld-up mt-8" style={d(0.35)}><Redline>{mark}</Redline></p>}
        </div>
        {photo && (
          <div className="ld-scale lg:col-span-5" style={d(0.15)}>
            <Sheet>
              <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/3]" />
            </Sheet>
          </div>
        )}
      </div>
    </section>
  );
}

function Heading({ code, children, className = "" }: { code: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${mono} text-[#1f5f8b]`}>{code}</p>
      <h2 className="sv-up mt-3 text-5xl leading-[0.95] font-bold tracking-[-0.035em] md:text-6xl">{children}</h2>
    </div>
  );
}

function Survey({ preset }: { preset?: string }) {
  return (
    <section id="survey" className="py-24">
      <div className={wrap}>
        <Sheet no="A-90" title="Request for survey">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Heading code="Form A-90">Book a site survey.</Heading>
              <p className="sv-fade mt-6 max-w-sm text-[#10233d]/70">An engineer calls within four working hours to fix a time. You get a drawing and a written quotation within three working days of the visit.</p>
              <p className="sv-fade mt-8"><Redline>Free for projects</Redline></p>
            </div>
            <div className="lg:col-span-7">
              <ContactForm
                fields={[
                  { name: "name", label: "Name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                  { name: "type", label: "Property type", type: "select", options: ["Apartment", "Independent house / villa", "Office", "Retail / restaurant", "Industrial"], required: true, half: true },
                  { name: "service", label: "Service", type: "select", options: services.map((s) => `${s.code} ${s.name}`), defaultValue: preset, required: true, half: true },
                  { name: "details", label: "Scope / load details", type: "textarea", rows: 4 },
                ]}
                submitLabel="Submit for survey"
                successTitle="Received."
                successMessage="An engineer will call within 4 working hours to schedule your survey."
                inputClassName="w-full border-2 border-[#10233d] bg-[#f4f5f0] px-4 py-3 font-jetbrains text-sm outline-none focus:border-[#d6362b]"
                labelClassName={`${mono} text-[#10233d]/70`}
                buttonClassName={`mt-2 w-full border-2 border-[#10233d] bg-[#d6362b] px-6 py-4 ${mono} font-bold text-white transition hover:bg-[#10233d]`}
                successClassName="py-10 text-center text-4xl font-bold"
              />
            </div>
          </div>
        </Sheet>
      </div>
    </section>
  );
}

function Register() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Heading code="Drawing register">Recent jobs, on file.</Heading>
        <div className="sv-up mt-10 overflow-x-auto border-2 border-[#10233d] bg-white">
          <table className="w-full min-w-[680px] text-left">
            <caption className="sr-only">Recent projects with location, connected load and duration</caption>
            <thead>
              <tr className="border-b-2 border-[#10233d] bg-[#10233d] text-white">
                {["Job no.", "Project", "Location", "Load", "Duration"].map((h) => <th key={h} scope="col" className={`px-4 py-3 ${mono}`}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {projects.map(([no, t, l, k, dur]) => (
                <tr key={no} className="border-b border-[#10233d]/20 last:border-0 hover:bg-[#f4f5f0]">
                  <td className="px-4 py-4 font-jetbrains text-xs text-[#d6362b]">{no}</td>
                  <th scope="row" className="px-4 py-4 font-bold">{t}</th>
                  <td className="px-4 py-4 text-sm">{l}</td>
                  <td className="px-4 py-4 font-jetbrains text-sm">{k}</td>
                  <td className="px-4 py-4 font-jetbrains text-sm">{dur}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Revisions() {
  const revs = [["A", "Survey", "Load measured, existing installation photographed and charted."], ["B", "Design", "Single-line diagram and layout drawing, approved by you before work."], ["C", "Install", "Licensed supervisor on site daily; stage inspections signed off."], ["D", "Test & hand over", "Insulation, earth and RCD tests recorded; drawings updated to as-built."]];
  return (
    <section className="py-24">
      <div className={wrap}>
        <Heading code="Revision table">How every job runs.</Heading>
        <div className="sv-up mt-10 border-2 border-[#10233d] bg-white">
          {revs.map(([r, t, b]) => (
            <div key={r} className="grid gap-2 border-b border-[#10233d]/25 p-5 last:border-0 md:grid-cols-[5rem_14rem_1fr] md:items-center">
              <span className="grid size-12 place-items-center border-2 border-[#10233d] font-jetbrains text-xl font-bold">{r}</span>
              <span className="text-2xl font-bold">{t}</span>
              <span className="text-[#10233d]/70">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Heading code="Signatories">Who signs your drawings.</Heading>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.n} className="sv-up border-2 border-[#10233d] bg-white">
              <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/3]" className="grayscale" />
              <figcaption className="border-t-2 border-[#10233d] p-5">
                <p className="text-2xl font-bold">{m.n}</p>
                <p className="text-sm">{m.r}</p>
                <p className={`${mono} mt-3 text-[#1f5f8b]`}>{m.y}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-up ${mono} text-[#1f5f8b]`}>Sheet A-01 · Licensed electrical contractors · Bengaluru</p>
            <h1 className="mt-5 text-[clamp(3.4rem,9vw,8.6rem)] leading-[0.86] font-bold tracking-[-0.05em]">
              <span className="ld-blur block">Wiring,</span>
              <span className="ld-blur block" style={d(0.1)}>drawn before</span>
              <span className="ld-blur block text-[#d6362b]" style={d(0.2)}>it&apos;s built.</span>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#10233d]/75" style={d(0.3)}>
              Every Volt &amp; Wire job starts with a drawing you approve and ends with test readings you keep. Boards, rewiring, lighting and audits for homes and businesses across Bengaluru.
            </p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.4)}>
              <Link href="#survey" className={`border-2 border-[#10233d] bg-[#d6362b] px-6 py-4 ${mono} font-bold text-white transition hover:bg-[#10233d]`}>Book a site survey</Link>
              <a href={`tel:${info.phone.replace(/\s/g, "")}`} className={`inline-flex items-center gap-2 border-2 border-[#10233d] bg-white px-6 py-4 ${mono} font-bold transition hover:bg-[#10233d] hover:text-white`}><Phone className="size-4" aria-hidden /> {info.phone}</a>
            </div>
          </div>
          <div className="ld-scale lg:col-span-5" style={d(0.15)}>
            <Sheet no="A-01" title="Typical DB, single line">
              <svg viewBox="0 0 320 240" className="w-full text-[#10233d]" fill="none" stroke="currentColor" strokeWidth="2" role="img" aria-label="Single-line diagram of a typical home distribution board">
                <text x="140" y="16" className="font-jetbrains text-[10px]" fill="currentColor" stroke="none">SUPPLY 230 V</text>
                <line x1="160" y1="22" x2="160" y2="50" />
                <circle cx="160" cy="64" r="14" /><text x="160" y="68" textAnchor="middle" className="text-[9px]" fill="currentColor" stroke="none">kWh</text>
                <line x1="160" y1="78" x2="160" y2="100" />
                <rect x="140" y="100" width="40" height="26" /><text x="160" y="117" textAnchor="middle" className="text-[9px]" fill="currentColor" stroke="none">RCCB</text>
                <line x1="160" y1="126" x2="160" y2="146" />
                <line x1="40" y1="146" x2="280" y2="146" strokeWidth="3" />
                {[60, 120, 180, 240].map((x, i) => (
                  <g key={x}>
                    <line x1={x} y1="146" x2={x} y2="160" /><line x1={x} y1="160" x2={x + 8} y2="172" /><line x1={x} y1="174" x2={x} y2="196" />
                    <text x={x} y="212" textAnchor="middle" className="font-jetbrains text-[9px]" fill="currentColor" stroke="none">{["LIGHTS", "SOCKETS", "AC", "GEYSER"][i]}</text>
                    <text x={x} y="226" textAnchor="middle" className="font-jetbrains text-[8px]" fill="#d6362b" stroke="none">{["6 A", "16 A", "20 A", "20 A"][i]}</text>
                  </g>
                ))}
                <path d="M222 92 C 300 70, 316 140, 260 132" stroke="#d6362b" strokeWidth="1.5" />
                <text x="232" y="86" className="font-jetbrains text-[9px]" fill="#d6362b" stroke="none">30 mA</text>
              </svg>
            </Sheet>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className={wrap}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <Heading code="Sheets E-101 to E-105">Five services, fully specified.</Heading>
            <Link href={to.services} className={`sv-fade inline-flex items-center gap-2 ${mono} font-bold text-[#d6362b]`}>Full specification <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <SheetCard key={s.slug} s={s} />)}
          </div>
        </div>
      </section>

      <Revisions />
      <Register />

      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading code="General notes">The fine print, up front.</Heading>
          </div>
          <ol className="sv-up border-2 border-[#10233d] bg-white lg:col-span-7">
            {notes.map((n, i) => (
              <li key={n} className="flex gap-4 border-b border-[#10233d]/20 px-5 py-4 last:border-0">
                <span className="font-jetbrains text-sm font-bold text-[#d6362b]">{String(i + 1).padStart(2, "0")}</span>
                <span>{n}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Team />

      <section className="pb-12">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {reviews.map((r) => (
            <figure key={r.a} className="sv-up border-2 border-[#10233d] bg-white p-6">
              <p className={`${mono} text-[#d6362b]`}>Client note</p>
              <blockquote className="mt-4 text-xl leading-snug font-medium">“{r.q}”</blockquote>
              <figcaption className={`${mono} mt-5 text-[#10233d]/60`}>{r.n} · {r.a}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Survey />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover code="Sheet A-02 · The practice" title="Engineers who" accent="still pull cable." intro="R. Venkatesh started Volt & Wire in 2007 after a decade as a site engineer, tired of handing clients installations nobody had drawn. Every job since has had a drawing before and a test report after." photo={p.about} mark="Since 2007" />
      <section className="pb-16">
        <div className={`${wrap} grid gap-px border-2 border-[#10233d] bg-[#10233d] sm:grid-cols-2 lg:grid-cols-4`}>
          {[["1,900+", "Installations handed over"], ["< 1 Ω", "Earth resistance target"], ["5 yrs", "Workmanship warranty"], ["100%", "Jobs with test reports"]].map(([n, l]) => (
            <div key={l} className="sv-up bg-white p-6">
              <p className="font-jetbrains text-4xl font-bold">{n}</p>
              <p className={`${mono} mt-2 text-[#10233d]/60`}>{l}</p>
            </div>
          ))}
        </div>
      </section>
      <Revisions />
      <Team />
      <Survey />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover code="Sheets E-101 – E-105" title="The specification," accent="in full." intro="What we install, to what standard, and what you receive at handover. Prices are starting points; your quotation follows the survey." />
      <section className="pb-12">
        <div className={`${wrap} sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s) => <SheetCard key={s.slug} s={s} />)}
        </div>
      </section>
      <Register />
      <Survey />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover code={`Sheet ${s.code} · from ${s.from}`} title={s.name.split(" ")[0]} accent={s.name.split(" ").slice(1).join(" ") || "."} intro={s.lead} photo={s.photo} mark={s.line} />
      <section className="pb-16">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className={`${mono} text-[#10233d]/60`}>
            <Link href={to.services} className="hover:text-[#d6362b]">Services</Link> / <span className="text-[#10233d]">{s.code}</span>
          </nav>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Sheet no={s.code} title="Specification">
              <dl>
                {s.spec.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 border-b border-dashed border-[#10233d]/30 py-3">
                    <dt className={`${mono} text-[#10233d]/60`}>{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </Sheet>
            <Sheet no={`${s.code}-H`} title="Handover set">
              <p className={`${mono} text-[#1f5f8b]`}>You receive</p>
              <ul className="mt-4 space-y-3">
                {s.deliver.map((x) => (
                  <li key={x} className="flex gap-3"><span className="mt-1 grid size-5 shrink-0 place-items-center border-2 border-[#10233d] text-[10px] font-bold">✓</span>{x}</li>
                ))}
              </ul>
            </Sheet>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className={wrap}>
          <Heading code="Method statement">Step by step.</Heading>
          <div className="sv-up mt-10 border-2 border-[#10233d] bg-white">
            {s.steps.map(([t, b], i) => (
              <div key={t} className="grid gap-2 border-b border-[#10233d]/25 p-5 last:border-0 md:grid-cols-[5rem_14rem_1fr] md:items-center">
                <span className="grid size-12 place-items-center border-2 border-[#10233d] font-jetbrains text-xl font-bold">{"ABCD"[i]}</span>
                <span className="text-2xl font-bold">{t}</span>
                <span className="text-[#10233d]/70">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Heading code="RFI" className="lg:col-span-4">Requests for information.</Heading>
          <Faq name={`vw-${s.slug}`} items={s.faq} className="border-2 border-[#10233d] bg-white lg:col-span-8" itemClassName="border-b border-[#10233d]/25 px-5 last:border-0" summaryClassName="py-5 text-lg font-bold" answerClassName="pb-5 text-[#10233d]/70" icon={<Plus className="size-5 text-[#d6362b]" />} />
        </div>
      </section>
      <section className="py-16">
        <div className={wrap}>
          <p className={`sv-fade mb-6 ${mono} text-[#1f5f8b]`}>Related sheets</p>
          <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => <SheetCard key={o.slug} s={o} />)}
          </div>
        </div>
      </section>
      <Survey preset={`${s.code} ${s.name}`} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover code="Sheet A-80 · Contact" title="Site address," accent="HSR Layout." intro="Our office and stores are in HSR Layout Sector 6. Surveys are by appointment; the breakdown line runs 24 hours for maintenance-contract clients." />
      <section className="pb-8">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[["Office", info.address, "https://maps.google.com/?q=HSR+Layout+Sector+6+Bengaluru", "Open map"], ["Phone", info.phone, `tel:${info.phone.replace(/\s/g, "")}`, "Call"], ["Email", info.email, `mailto:${info.email}`, "Write"]].map(([k, v, href, cta]) => (
            <div key={k} className="sv-up border-2 border-[#10233d] bg-white p-6">
              <p className={`${mono} text-[#1f5f8b]`}>{k}</p>
              <p className="mt-3 text-xl font-bold">{v}</p>
              <a href={href} className={`mt-5 inline-flex items-center gap-2 ${mono} font-bold text-[#d6362b]`}>{cta} <ArrowRight className="size-4" aria-hidden /></a>
            </div>
          ))}
        </div>
        <div className={`${wrap} mt-6`}>
          <Sheet no="A-81" title="Location plan, not to scale">
            <svg viewBox="0 0 800 260" className="w-full text-[#10233d]" fill="none" stroke="currentColor" role="img" aria-label="Location plan: Volt & Wire office on 2nd Cross, HSR Layout Sector 6">
              <path d="M0 130 H800" strokeWidth="22" stroke="#e3e6e0" />
              <path d="M300 0 V260" strokeWidth="16" stroke="#e3e6e0" />
              <path d="M600 0 V260" strokeWidth="16" stroke="#e3e6e0" />
              <text x="20" y="120" className="font-jetbrains text-[11px]" fill="currentColor" stroke="none">27TH MAIN RD</text>
              <text x="310" y="20" className="font-jetbrains text-[11px]" fill="currentColor" stroke="none">2ND CROSS</text>
              <rect x="320" y="150" width="70" height="50" strokeWidth="2" />
              <path d="M300 175 C 250 230, 420 240, 400 170" stroke="#d6362b" strokeWidth="1.5" />
              <text x="410" y="230" className="font-jetbrains text-[12px]" fill="#d6362b" stroke="none">VOLT &amp; WIRE · NO. 88</text>
              <path d="M740 40 l0 -26 m-8 10 l8 -10 l8 10" strokeWidth="2" /><text x="736" y="60" className="font-jetbrains text-[11px]" fill="currentColor" stroke="none">N</text>
            </svg>
          </Sheet>
        </div>
      </section>
      <Survey />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover code="Sheet A-70 · FAQ" title="Requests for" accent="information." intro="What clients ask before a survey. Anything not answered here, put it in the survey form and the engineer will reply." />
      <section className="pb-12">
        <div className={`${wrap} space-y-6`}>
          {Object.entries(faq).map(([k, items], i) => (
            <Sheet key={k} no={`A-7${i + 1}`} title={k}>
              <div className="grid gap-6 md:grid-cols-[14rem_1fr]">
                <h2 className="text-3xl font-bold tracking-tight">{k}</h2>
                <Faq name="vw-faq" items={items} itemClassName="border-b border-[#10233d]/25 last:border-0" summaryClassName="py-4 font-bold" answerClassName="pb-4 text-[#10233d]/70" icon={<Plus className="size-5 text-[#d6362b]" />} />
              </div>
            </Sheet>
          ))}
        </div>
      </section>
      <Survey />
    </Page>
  );
}

function Legal({ current, title, accent, sections }: { current: PageKey; title: string; accent: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover code={`Rev ${info.updated}`} title={title} accent={accent} intro={`How ${info.legalName} handles your surveys, projects, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <Sheet>
          <LegalArticle
            sections={sections}
            c={{
              toc: "border-2 border-[#10233d] p-5",
              tocTitle: `${mono} text-[#1f5f8b]`,
              tocLink: "text-sm text-[#10233d]/70 hover:text-[#d6362b] [&>span]:font-jetbrains [&>span]:text-[#d6362b]",
              section: "border-t border-dashed border-[#10233d]/40 py-8 first:border-0 first:pt-0",
              h2: "text-3xl font-bold tracking-tight",
              num: "mr-3 font-jetbrains text-[#d6362b]",
              p: "mt-4 leading-relaxed text-[#10233d]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#10233d]/80 before:mt-2 before:size-2 before:shrink-0 before:border-2 before:border-[#10233d] before:content-['']",
            }}
          />
        </Sheet>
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
    privacy: () => <Legal current="privacy" title="Privacy" accent="policy." sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title="Terms &" accent="conditions." sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
