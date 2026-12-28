import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, FileText, Plus, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, info, links, offices, p, phases, projects, safety, sectors, services, stats, team, to, type Service } from "./data";

/*
 * PipeLine Masters, the website: "The Bid Book". An MEP contractor that answers tenders, so the site reads like a
 * technical bid: numbered clauses, an exploded axonometric of a building's service layers, a programme (Gantt) for the
 * delivery model, a project register, a site safety board and key-personnel CVs.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const mono = "font-jetbrains text-[11px] tracking-[0.1em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Drawings ───────────────────────── */

const layers = [
  { n: "Plant & solar", c: "#ff7a1a" },
  { n: "HVAC & BMS", c: "#8fb7d9" },
  { n: "Power & data", c: "#ffd23f" },
  { n: "Water & fire", c: "#46c8f0" },
];

/** An exploded axonometric: four service layers lift apart from the slab. */
function Exploded() {
  return (
    <svg viewBox="0 0 520 470" className="w-full" role="img" aria-label="Exploded view of a building's service layers: plant and solar, HVAC and BMS, power and data, water and fire">
      {layers.map((l, i) => {
        const y = 40 + i * 92;
        return (
          <g key={l.n} className="pm-plate" style={{ "--from": `${(3 - i) * 92}px`, "--d": `${0.3 + i * 0.12}s` } as CSSProperties}>
            <path d={`M190 ${y} L350 ${y + 70} L190 ${y + 140} L30 ${y + 70} Z`} fill="#0b1f3a" stroke={l.c} strokeWidth="2.5" />
            <path d={`M190 ${y + 14} L322 ${y + 70} L190 ${y + 126} L58 ${y + 70} Z`} fill="none" stroke={l.c} strokeOpacity="0.35" strokeDasharray="5 5" />
            <path d={`M110 ${y + 70} L190 ${y + 35} L270 ${y + 70}`} fill="none" stroke={l.c} strokeWidth="2" className="pm-dash" />
            <line x1="350" y1={y + 70} x2="392" y2={y + 70} stroke="#0b1f3a" strokeOpacity="0.4" />
            <circle cx="350" cy={y + 70} r="3.5" fill={l.c} />
            <text x="398" y={y + 66} className="font-jetbrains" fontSize="10" fill="#0b1f3a" opacity="0.55">L0{4 - i}</text>
            <text x="398" y={y + 81} className="font-epilogue" fontSize="14" fontWeight="700" fill="#0b1f3a">{l.n}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** A Gantt programme; bars draw in from the left. */
function Programme() {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[720px]">
        <div className="grid grid-cols-[14rem_1fr] border-b border-white/20 pb-2">
          <span className={`${mono} text-white/40`}>Phase</span>
          <div className="grid grid-cols-12">{Array.from({ length: 12 }, (_, i) => <span key={i} className={`${mono} !text-[9px] text-white/40`}>M{i + 1}</span>)}</div>
        </div>
        {phases.map(([t, b, start, width], i) => (
          <div key={t} className="grid grid-cols-[14rem_1fr] items-center border-b border-white/10 py-4">
            <div className="pr-4">
              <p className="font-bold">{t}</p>
              <p className="mt-1 text-xs text-white/50">{b}</p>
            </div>
            <div className="relative h-9 bg-[repeating-linear-gradient(90deg,transparent_0_calc(100%/12-1px),rgb(255_255_255/0.08)_calc(100%/12-1px)_calc(100%/12))]">
              <div className="pm-bar absolute inset-y-1 flex items-center bg-[#c6f432] px-3 font-jetbrains text-[10px] font-bold text-[#0b1f3a]" style={{ left: `${start}%`, width: `${width}%`, "--d": `${0.2 + i * 0.15}s` } as CSSProperties}>
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Clause({ no, children, light, className = "" }: { no: string; children: ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${mono} ${light ? "text-[#c6f432]" : "text-[#0b1f3a]/50"}`}>§ {no}</p>
      <h2 className="sv-up mt-3 font-epilogue text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] md:text-6xl">{children}</h2>
    </div>
  );
}

function CapabilityRow({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group grid items-center gap-6 border-t border-[#0b1f3a]/15 py-7 md:grid-cols-12">
      <span className="font-jetbrains text-sm text-[#0b1f3a]/50 md:col-span-1">{s.clause}</span>
      <div className="md:col-span-5">
        <h3 className="font-epilogue text-3xl font-extrabold tracking-tight transition group-hover:translate-x-2">{s.name}</h3>
        <p className="mt-2 text-[#0b1f3a]/65">{s.line}</p>
      </div>
      <span className="flex items-center gap-2 md:col-span-2"><span className="size-3" style={{ background: s.color }} /><span className={`${mono} text-[#0b1f3a]/60`}>{s.layer}</span></span>
      <div className="relative overflow-hidden md:col-span-3">
        <Photo photo={s.photo} sizes="(min-width:768px) 22vw, 90vw" frameClassName="aspect-[16/9]" className="grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
      </div>
      <span className="grid size-12 place-items-center justify-self-end bg-[#0b1f3a] text-white transition group-hover:bg-[#c6f432] group-hover:text-[#0b1f3a] md:col-span-1"><ArrowUpRight className="size-5" aria-hidden /></span>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="PipeLine Masters, home">
      <span aria-hidden className="flex gap-1">
        {[1, 0.6, 0.3].map((o) => <span key={o} className="h-8 w-2 bg-[#c6f432]" style={{ opacity: o }} />)}
      </span>
      <span className={`font-epilogue leading-none font-extrabold tracking-tight ${light ? "text-white" : ""}`}>
        <span className="block text-sm">PIPELINE</span>
        <span className="block text-xl">MASTERS</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="hidden bg-[#0b1f3a] text-white/60 md:block">
        <div className={`${wrap} flex justify-between py-1.5 ${mono} !text-[10px]`}>
          <span>ISO 9001 · ISO 14001 · ISO 45001 · Class-I MEP contractor</span>
          <span><a href={tel} className="hover:text-white">{info.phone}</a> · <a href={`mailto:${info.email}`} className="hover:text-white">{info.email}</a></span>
        </div>
      </div>
      <div className="border-b border-[#0b1f3a]/15 bg-[rgb(251_251_248/calc(0.85+var(--sh)*0.13))] backdrop-blur">
        <div className={`${wrap} flex h-[72px] items-center justify-between gap-6`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.map((l, i) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`group flex items-baseline gap-1.5 text-sm font-bold transition ${l.key === active ? "text-[#0b1f3a]" : "text-[#0b1f3a]/60 hover:text-[#0b1f3a]"}`}>
                <span className="font-jetbrains text-[10px] text-[#0b1f3a]/40">§{i + 1}</span>
                <span className={l.key === active ? "border-b-2 border-[#c6f432]" : ""}>{l.label}</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#proposal`} className="hidden items-center gap-2 bg-[#0b1f3a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#c6f432] hover:text-[#0b1f3a] sm:inline-flex"><FileText className="size-4" aria-hidden /> Request a proposal</Link>
            <Menu
              id="pm-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<FileText className="size-5" aria-hidden />}
              buttonClassName="lg:hidden grid size-11 place-items-center bg-[#0b1f3a] text-[#c6f432]"
              panelClassName="bg-[#0b1f3a] p-6 text-white"
              top={<Logo light />}
              closeClassName={`border border-white/40 px-3 py-2 ${mono}`}
              linkClassName="block border-b border-white/15 py-4 font-epilogue text-3xl font-extrabold tracking-tight transition hover:text-[#c6f432]"
              currentClassName="text-[#c6f432]"
              bottom={<a href={`mailto:${info.email}`} className={`block bg-[#c6f432] py-4 text-center font-bold text-[#0b1f3a]`}>{info.email}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b1f3a] text-white">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-6 max-w-sm text-white/60">MEP design-build, testing &amp; commissioning and AMC. Since 1996.</p>
          <p className={`${mono} mt-6 !text-[10px] text-white/40`}>CIN U45200MH1996PLC102233</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${mono} text-[#c6f432]`}>Offices</p>
          {offices.map(([k, v]) => <p key={k} className="mt-3 text-white/75"><span className="font-bold text-white">{k}:</span> {v}</p>)}
          <a href={tel} className="mt-3 block text-white/75 hover:text-white">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-white/75 hover:text-white">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${mono} text-[#c6f432]`}>Contents</p>
          <ul className="mt-3 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l, i) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 hover:text-[#c6f432]"><span className="mr-2 font-jetbrains text-xs text-white/35">{i}.0</span>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/40`}>© 2026 {info.legalName}</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#c6f432] focus:px-4 focus:py-2 focus:text-[#0b1f3a]">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ no, title, intro, photo, side }: { no: string; title: ReactNode; intro: string; photo?: Service["photo"]; side?: ReactNode }) {
  const aside = side ?? (photo && (
    <figure className="border border-[#0b1f3a]/20 bg-white p-3">
      <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/3]" className="grayscale" />
      <figcaption className={`${mono} mt-3 !text-[10px] text-[#0b1f3a]/50`}>Exhibit {no}</figcaption>
    </figure>
  ));
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-12 ${aside ? "lg:grid-cols-12" : ""}`}>
        <div className={aside ? "lg:col-span-7" : "max-w-5xl"}>
          <p className={`ld-fade ${mono} text-[#0b1f3a]/50`}>Volume I · Section {no}</p>
          <h1 className="ld-blur mt-5 font-epilogue text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.95] font-extrabold tracking-[-0.045em]" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#0b1f3a]/70" style={d(0.2)}>{intro}</p>
        </div>
        {aside && <div className="ld-scale lg:col-span-5" style={d(0.15)}>{aside}</div>}
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="border-y border-[#0b1f3a]/15 bg-[#c6f432]">
      <div className={`${wrap} grid grid-cols-2 gap-px bg-[#0b1f3a]/20 lg:grid-cols-4`}>
        {stats.map(([n, l], i) => (
          <div key={l} className="sv-up bg-[#c6f432] px-4 py-8 lg:px-6" style={d(i * 0.06)}>
            <p className="font-epilogue text-5xl font-extrabold tracking-tight md:text-6xl">{n}</p>
            <p className={`${mono} mt-2 text-[#0b1f3a]/70`}>{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Delivery({ title = "Five phases that overlap on purpose." }: { title?: string }) {
  return (
    <section className="bg-[#0b1f3a] py-24 text-white">
      <div className={wrap}>
        <Clause no="4.0 · Delivery model" light>{title}</Clause>
        <p className="sv-fade mt-4 max-w-xl text-white/60">That overlap is where the time is saved: risers are prefabricated while the structure rises, and testing starts floor by floor, not at the end.</p>
        <div className="sv-up mt-12"><Programme /></div>
      </div>
    </section>
  );
}

function Register() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Clause no="5.0 · Project register">Selected projects.</Clause>
        <div className="sv-up mt-10 overflow-x-auto border border-[#0b1f3a]/20 bg-white">
          <table className="w-full min-w-[720px] text-left">
            <caption className="sr-only">Selected projects with sector, city, MEP value and year</caption>
            <thead><tr className="bg-[#0b1f3a] text-white">{["Project", "Sector", "City", "MEP value", "Year"].map((h) => <th key={h} scope="col" className={`px-5 py-3 ${mono} !text-[10px]`}>{h}</th>)}</tr></thead>
            <tbody>
              {projects.map(([n, s, c, v, y]) => (
                <tr key={n} className="border-t border-[#0b1f3a]/10 transition hover:bg-[#c6f432]/25">
                  <th scope="row" className="px-5 py-4 font-bold">{n}</th>
                  <td className="px-5 py-4 text-sm">{s}</td>
                  <td className="px-5 py-4 text-sm">{c}</td>
                  <td className="px-5 py-4 font-jetbrains text-sm font-bold">{v}</td>
                  <td className="px-5 py-4 font-jetbrains text-sm text-[#0b1f3a]/60">{y}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function SafetyBoard() {
  return (
    <section className="py-24">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Clause no="6.0 · Health & safety">Safety is the first line item.</Clause>
          <p className="sv-fade mt-5 text-lg text-[#0b1f3a]/70">Every worker is inducted for 48 hours, insured and equipped before stepping on site. Our numbers are posted at every site gate, like this.</p>
        </div>
        <div className="sv-up rounded-md border-[10px] border-[#e7e7e0] bg-[#0f5a35] p-6 text-white shadow-xl md:p-8 lg:col-span-7">
          <div className="flex items-center justify-between border-b-2 border-white/40 pb-3">
            <p className="font-epilogue text-xl font-extrabold tracking-tight uppercase md:text-2xl">Site safety board</p>
            <ShieldCheck className="size-8 text-[#c6f432]" aria-hidden />
          </div>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {safety.map(([v, l]) => (
              <div key={l}>
                <dt className={`${mono} !text-[10px] text-white/70`}>{l}</dt>
                <dd className="mt-2 flex gap-1">
                  {v.split("").map((ch, i) => <span key={i} className={`grid h-10 min-w-6 place-items-center rounded bg-white px-0.5 font-jetbrains text-lg sm:h-14 sm:min-w-9 sm:px-1 sm:text-3xl font-bold text-[#0f5a35] ${ch === " " ? "invisible min-w-2" : ""}`}>{ch}</span>)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Personnel() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Clause no="7.0 · Key personnel">The people who sign the bid.</Clause>
        <div className="mt-10 border-t border-[#0b1f3a]/20">
          {team.map((m, i) => (
            <div key={m.n} className="sv-up grid items-center gap-5 border-b border-[#0b1f3a]/20 py-5 sm:grid-cols-[5rem_1fr] md:grid-cols-[5rem_1.2fr_1fr_1fr_8rem]" style={d(i * 0.06)}>
              <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="80px" frameClassName="aspect-square" className="grayscale" />
              <div><p className="font-epilogue text-2xl font-extrabold tracking-tight">{m.n}</p><p className="text-sm text-[#0b1f3a]/60">{m.r}</p></div>
              <p className="text-sm"><span className={`${mono} block !text-[9px] text-[#0b1f3a]/45`}>Qualification</span>{m.q}</p>
              <p className="text-sm"><span className={`${mono} block !text-[9px] text-[#0b1f3a]/45`}>Experience</span>{m.y}</p>
              <span className={`${mono} w-fit bg-[#c6f432] px-2 py-1 !text-[10px]`}>CV on request</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Proposal({ preset }: { preset?: string }) {
  return (
    <section id="proposal" className="py-24">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Clause no="9.0 · Form of enquiry">Request a proposal.</Clause>
          <p className="sv-fade mt-5 text-[#0b1f3a]/70">Share drawings or a brief and our estimation team will revert with a budgetary proposal in 5 working days.</p>
          <dl className="sv-fade mt-8 space-y-4">
            {offices.map(([k, v]) => <div key={k}><dt className={`${mono} text-[#0b1f3a]/50`}>{k}</dt><dd className="mt-1 font-bold">{v}</dd></div>)}
          </dl>
        </div>
        <div className="border border-[#0b1f3a]/20 bg-white p-6 md:p-10 lg:col-span-8">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "company", label: "Company", type: "text", required: true, half: true },
              { name: "email", label: "Work email", type: "email", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "sector", label: "Sector", type: "select", options: ["Healthcare", "Hospitality", "Commercial & IT", "Industrial", "Residential high-rise"], required: true, half: true },
              { name: "package", label: "Package", type: "select", options: [...services.map((s) => s.name), "Complete MEP"], defaultValue: preset, required: true, half: true },
              { name: "area", label: "Built-up area", type: "select", options: ["Under 50,000 sq ft", "50,000–2 lakh sq ft", "2–5 lakh sq ft", "Over 5 lakh sq ft"], required: true },
              { name: "brief", label: "Brief / timeline", type: "textarea", rows: 4 },
            ]}
            submitLabel="Submit enquiry"
            successTitle="Enquiry received."
            successMessage="Reference PLM-ENQ has been created. A business development manager will contact you within 2 working days."
            inputClassName="w-full border border-[#0b1f3a]/20 bg-[#fbfbf8] px-4 py-3 outline-none focus:border-[#0b1f3a] focus:ring-2 focus:ring-[#c6f432]"
            labelClassName={`${mono} !text-[10px] text-[#0b1f3a]/60`}
            buttonClassName="mt-2 w-full bg-[#0b1f3a] px-6 py-4 font-bold text-white transition hover:bg-[#c6f432] hover:text-[#0b1f3a]"
            successClassName="py-12 text-center font-epilogue text-4xl font-extrabold"
          />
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
            <p className={`ld-fade ${mono} text-[#0b1f3a]/50`}>Volume I · Technical bid · Integrated MEP</p>
            <h1 className="mt-6 font-epilogue text-[clamp(3rem,7.6vw,7rem)] leading-[0.92] font-extrabold tracking-[-0.05em]">
              <span className="ld-blur block">Every service.</span>
              <span className="ld-blur block" style={d(0.1)}>Every floor.</span>
              <span className="ld-blur block" style={d(0.2)}><span className="bg-[#c6f432] px-2">Zero downtime.</span></span>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#0b1f3a]/70" style={d(0.3)}>
              Plumbing, electrical, fire and building management for hospitals, hotels, IT parks and plants, with single-point responsibility from design coordination to AMC.
            </p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.4)}>
              <Link href="#proposal" className="inline-flex items-center gap-2 bg-[#0b1f3a] px-7 py-4 font-bold text-white transition hover:bg-[#c6f432] hover:text-[#0b1f3a]">Request a proposal <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className="border border-[#0b1f3a]/40 px-7 py-4 font-bold transition hover:border-[#0b1f3a]">Capabilities</Link>
            </div>
          </div>
          <div className="ld-fade lg:col-span-5" style={d(0.2)}><Exploded /></div>
        </div>
      </section>

      <Stats />

      <section className="py-24">
        <div className={wrap}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <Clause no="2.0 · Scope of capabilities">Integrated MEP, one contract.</Clause>
            <Link href={to.services} className={`sv-fade inline-flex items-center gap-2 ${mono} font-bold`}>Full scope <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids border-b border-[#0b1f3a]/15">{services.map((s) => <CapabilityRow key={s.slug} s={s} />)}</div>
        </div>
      </section>

      <section className="pb-24">
        <div className={wrap}>
          <Clause no="3.0 · Sectors">Where we work.</Clause>
          <div className="mt-10 grid gap-px bg-[#0b1f3a]/15 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map(([t, b], i) => (
              <div key={t} className="sv-up bg-[#fbfbf8] p-6 transition hover:bg-[#0b1f3a] hover:text-white" style={d(i * 0.06)}>
                <p className="font-jetbrains text-sm text-[#0b1f3a]/40">3.{i + 1}</p>
                <h3 className="mt-10 font-epilogue text-2xl font-extrabold">{t}</h3>
                <p className="mt-2 text-sm opacity-70">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Delivery />
      <Register />
      <SafetyBoard />
      <Proposal />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover no="1.0" title={<>Thirty years of <span className="bg-[#c6f432] px-1">services</span> nobody sees.</>} intro="PipeLine Masters was founded in Mumbai in 1996 as a plumbing contractor. Today 1,150 skilled people deliver integrated MEP packages across 14 states, still under one rule: what goes behind the ceiling is engineered, tested and documented like it will be inspected tomorrow." photo={p.hero} />
      <Stats />
      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <Clause no="1.1 · Management systems">Certified, audited, repeated.</Clause>
          <ul className="sv-kids grid gap-px bg-[#0b1f3a]/15 sm:grid-cols-3">
            {[["ISO 9001", "Quality management"], ["ISO 14001", "Environmental management"], ["ISO 45001", "Occupational health & safety"]].map(([t, b]) => (
              <li key={t} className="bg-[#fbfbf8] p-6"><p className="font-epilogue text-2xl font-extrabold">{t}</p><p className="mt-2 text-sm text-[#0b1f3a]/60">{b}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <Personnel />
      <SafetyBoard />
      <Delivery />
      <Proposal />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover no="2.0" title={<>Scope of <span className="bg-[#c6f432] px-1">capabilities.</span></>} intro="Single-point responsibility for every building service, from BOQ and design coordination through testing, commissioning and annual maintenance." side={<Exploded />} />
      <section className="pb-16">
        <div className={`${wrap} sv-kids border-b border-[#0b1f3a]/15`}>{services.map((s) => <CapabilityRow key={s.slug} s={s} />)}</div>
      </section>
      <Delivery />
      <Register />
      <Proposal />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover no={s.clause} title={s.name} intro={s.lead} photo={s.photo} />
      <section className="pb-16">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className={`${mono} mb-8 text-[#0b1f3a]/50`}><Link href={to.services} className="hover:text-[#0b1f3a]">Capabilities</Link> / § {s.clause}</nav>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="sv-up border border-[#0b1f3a]/20 bg-white p-6 md:p-8">
              <p className={`${mono} text-[#0b1f3a]/50`}>§ {s.clause}.1 · Scope of work</p>
              <ol className="mt-6 space-y-3">
                {s.scope.map((x, i) => <li key={x} className="flex gap-4 border-b border-[#0b1f3a]/10 pb-3"><span className="font-jetbrains text-sm text-[#0b1f3a]/45">{s.clause}.1.{i + 1}</span><span className="font-medium">{x}</span></li>)}
              </ol>
            </div>
            <div className="sv-up bg-[#0b1f3a] p-6 text-white md:p-8">
              <p className={`${mono} text-[#c6f432]`}>§ {s.clause}.2 · Standards & testing</p>
              <dl className="mt-6">
                {s.standards.map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-b border-white/15 py-3 sm:grid-cols-[10rem_1fr]">
                    <dt className={`${mono} !text-[10px] text-white/50`}>{k}</dt><dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 flex items-center gap-3 text-sm text-white/60"><span className="size-3" style={{ background: s.color }} /> Service layer: {s.layer}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className={wrap}>
          <Clause no={`${s.clause}.3 · Method statement`}>How it&apos;s delivered.</Clause>
          <ol className="mt-10 grid gap-px bg-[#0b1f3a]/15 md:grid-cols-4">
            {s.steps.map(([t, b], i) => (
              <li key={t} className="sv-up bg-[#fbfbf8] p-6" style={d(i * 0.08)}>
                <span className="font-epilogue text-6xl font-extrabold text-[#c6f432] [-webkit-text-stroke:1.5px_#0b1f3a]">{i + 1}</span>
                <h3 className="mt-4 font-epilogue text-xl font-extrabold">{t}</h3>
                <p className="mt-2 text-sm text-[#0b1f3a]/65">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Clause no={`${s.clause}.4 · Clarifications`} className="lg:col-span-4">Pre-bid queries.</Clause>
          <Faq name={`pm-${s.slug}`} items={s.faq} className="border-t border-[#0b1f3a]/20 lg:col-span-8" itemClassName="border-b border-[#0b1f3a]/20" summaryClassName="py-5 text-lg font-bold" answerClassName="pb-5 text-[#0b1f3a]/70" icon={<Plus className="size-5" />} />
        </div>
      </section>
      <section className="py-12">
        <div className={wrap}>
          <p className={`sv-fade ${mono} text-[#0b1f3a]/50`}>Other capabilities</p>
          <div className="sv-kids mt-4 border-b border-[#0b1f3a]/15">{services.filter((o) => o.slug !== slug).map((o) => <CapabilityRow key={o.slug} s={o} />)}</div>
        </div>
      </section>
      <Proposal preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover no="9.0" title={<>Tenders, <span className="bg-[#c6f432] px-1">enquiries</span> &amp; site visits.</>} intro="Send tender documents to our estimation team, or request a site visit by one of our project directors." />
      <section className="pb-8">
        <div className={`${wrap} grid gap-px bg-[#0b1f3a]/15 md:grid-cols-3`}>
          {[["Tenders & estimation", info.email, `mailto:${info.email}`], ["Head office", info.phone, tel], ["Directions", "Lodha Excelus, Mahalaxmi", "https://maps.google.com/?q=Lodha+Excelus+Mahalaxmi+Mumbai"]].map(([k, v, href], i) => (
            <a key={k} href={href} className="group sv-up bg-[#fbfbf8] p-7 transition hover:bg-[#0b1f3a] hover:text-white" style={d(i * 0.06)}>
              <p className={`${mono} opacity-50`}>{k}</p>
              <p className="mt-3 font-epilogue text-xl font-extrabold break-words">{v}</p>
              <ArrowUpRight className="mt-6 size-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-8 grid gap-6 md:grid-cols-2`}>
          {[...offices, ...info.hours].map(([k, v]) => (
            <div key={k} className="border-l-4 border-[#c6f432] pl-5"><p className={`${mono} text-[#0b1f3a]/50`}>{k}</p><p className="mt-1 text-lg font-bold">{v}</p></div>
          ))}
        </div>
      </section>
      <Proposal />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover no="8.0" title={<>Pre-bid <span className="bg-[#c6f432] px-1">clarifications.</span></>} intro="Answers to the questions clients and consultants raise most often before awarding an MEP package." />
      <section className="pb-12">
        <div className={`${wrap} space-y-14`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="grid gap-8 lg:grid-cols-12">
              <h2 className="sv-up font-epilogue text-3xl font-extrabold tracking-tight lg:col-span-4"><span className="mr-3 font-jetbrains text-base text-[#0b1f3a]/40">8.{i + 1}</span>{k}</h2>
              <Faq name="pm-faq" items={items} className="border-t border-[#0b1f3a]/20 lg:col-span-8" itemClassName="border-b border-[#0b1f3a]/20" summaryClassName="py-5 text-lg font-bold" answerClassName="pb-5 text-[#0b1f3a]/70" icon={<Plus className="size-5" />} />
            </div>
          ))}
        </div>
      </section>
      <Proposal />
    </Page>
  );
}

function Legal({ current, no, title, sections }: { current: PageKey; no: string; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover no={no} title={title} intro={`How ${info.legalName} handles enquiries, contracts, site visits and personal information. Updated ${info.updated}.`} />
      <section className={`${wrap} pb-24`}>
        <div className="border border-[#0b1f3a]/20 bg-white p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "bg-[#0b1f3a] p-5 text-white",
              tocTitle: `${mono} text-[#c6f432]`,
              tocLink: "text-sm text-white/70 hover:text-[#c6f432] [&>span]:font-jetbrains [&>span]:text-white/40",
              section: "border-t border-[#0b1f3a]/15 py-8 first:border-0 first:pt-0",
              h2: "font-epilogue text-2xl font-extrabold tracking-tight md:text-3xl",
              num: "mr-3 font-jetbrains text-base text-[#0b1f3a]/40",
              p: "mt-4 leading-relaxed text-[#0b1f3a]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#0b1f3a]/75 before:mt-2 before:size-2.5 before:shrink-0 before:bg-[#c6f432] before:ring-1 before:ring-[#0b1f3a] before:content-['']",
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
    privacy: () => <Legal current="privacy" no="10.0" title={<>Privacy <span className="bg-[#c6f432] px-1">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" no="11.0" title={<>Terms &amp; <span className="bg-[#c6f432] px-1">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
