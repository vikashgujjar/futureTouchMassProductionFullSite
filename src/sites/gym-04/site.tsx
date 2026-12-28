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
import { faq, info, links, p, packages, results, services, team, to, type Service } from "./data";

/*
 * Peak Performance Lab, the website: "The Lab Notebook". The landing page is a clinical white dashboard; the website
 * is the physiologist's notebook: graph paper, charts plotted point by point with red-pen notes in the margin, the
 * tests standing in a rack as test tubes, results as before/after plots, and a requisition form to book a slot.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-space-grotesk text-[11px] font-bold tracking-[0.22em] uppercase";
const pen = "font-newsreader italic text-[#e5484d]";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const grid = "bg-[linear-gradient(#d6e6dc_1px,transparent_1px),linear-gradient(90deg,#d6e6dc_1px,transparent_1px)] bg-[length:24px_24px]";
const card = `rounded-[6px] border border-[#14213d]/15 bg-white shadow-[0_18px_40px_-30px_rgb(20_33_61/0.6)]`;

/* ───────────────────────── Charts ───────────────────────── */

function Axes({ x, y }: { x: string; y: string }) {
  return (
    <>
      <path d="M60 20V320H580" fill="none" stroke="#14213d" strokeWidth="1.5" />
      <text x="580" y="344" textAnchor="end" className="fill-[#14213d]/60 font-space-grotesk text-[12px] font-bold">{x} →</text>
      <text x="16" y="24" className="fill-[#14213d]/60 font-space-grotesk text-[12px] font-bold">{y}</text>
    </>
  );
}

/** Blood lactate against speed, with LT1 and LT2 marked in red pen. */
function LactateChart() {
  const v = [1.1, 1.2, 1.3, 1.6, 2.0, 2.6, 3.6, 5.2, 7.8];
  const pts = v.map((l, i) => [90 + i * 60, 320 - l * 34] as const);
  return (
    <svg viewBox="0 0 600 360" className="h-auto w-full" role="img" aria-label="Lactate curve: flat at first, then rising sharply. LT1 near 2 millimoles, LT2 near 4.">
      <rect x="60" y="20" width="210" height="300" fill="#2f6bff" opacity=".07" />
      <rect x="270" y="20" width="150" height="300" fill="#ffd166" opacity=".14" />
      <rect x="420" y="20" width="160" height="300" fill="#e5484d" opacity=".08" />
      <Axes x="Speed" y="Lactate (mmol/L)" />
      <polyline className="pp-draw" points={pts.map((pt) => pt.join(",")).join(" ")} fill="none" stroke="#14213d" strokeWidth="2.5" strokeLinejoin="round" pathLength="1" />
      {pts.map(([x, y], i) => <circle key={i} className="pp-dot" cx={x} cy={y} r="5" fill="#fff" stroke="#14213d" strokeWidth="2" style={{ animationDelay: `${0.2 + i * 0.12}s` }} />)}
      {[[270, "LT1"], [420, "LT2"]].map(([x, t]) => (
        <g key={t as string}>
          <line x1={x} y1="30" x2={x} y2="320" stroke="#e5484d" strokeWidth="1.5" strokeDasharray="5 5" />
          <text x={(x as number) + 8} y="48" className="fill-[#e5484d] font-newsreader text-[22px] italic">{t}</text>
        </g>
      ))}
      <text x="110" y="300" className="fill-[#2f6bff] font-newsreader text-[17px] italic">easy all day</text>
      <text x="282" y="300" className="fill-[#b8860b] font-newsreader text-[17px] italic">tempo</text>
      <text x="432" y="300" className="fill-[#e5484d] font-newsreader text-[17px] italic">short &amp; hard</text>
    </svg>
  );
}

/** A ramp test: oxygen uptake climbing stage by stage to a plateau. */
function RampChart() {
  const steps = Array.from({ length: 12 }, (_, i) => Math.min(40 + i * 22, 265));
  const dd = steps.map((h, i) => `${i ? "L" : "M"}${70 + i * 42} ${320 - h}H${112 + i * 42}`).join("");
  return (
    <svg viewBox="0 0 600 360" className="h-auto w-full" role="img" aria-label="Ramp test: oxygen uptake rises each minute and levels off at VO₂max.">
      <Axes x="Time (min)" y="VO₂ (ml/kg/min)" />
      <path className="pp-draw" d={dd} fill="none" stroke="#2f6bff" strokeWidth="3" pathLength="1" />
      <line x1="60" y1="55" x2="580" y2="55" stroke="#e5484d" strokeWidth="1.5" strokeDasharray="5 5" />
      <text x="330" y="44" className="fill-[#e5484d] font-newsreader text-[22px] italic">plateau = VO₂max</text>
      <text x="160" y="210" className="fill-[#14213d]/70 font-newsreader text-[17px] italic">+1 km/h every minute</text>
    </svg>
  );
}

/** A countermovement jump on the force plate. */
function ForceChart() {
  return (
    <svg viewBox="0 0 600 360" className="h-auto w-full" role="img" aria-label="Force trace of a jump: a dip, a big push, zero force in the air, then a landing spike.">
      <Axes x="Time" y="Force (× body weight)" />
      <line x1="60" y1="240" x2="580" y2="240" stroke="#14213d" strokeOpacity=".25" strokeDasharray="3 5" />
      <path className="pp-draw" d="M60 240H170C190 240 200 290 220 290S250 120 280 110S300 240 310 320H400C410 320 412 60 420 50S440 240 470 240H580" fill="none" stroke="#14213d" strokeWidth="2.5" pathLength="1" />
      <text x="180" y="315" className="fill-[#e5484d] font-newsreader text-[17px] italic">dip</text>
      <text x="270" y="96" className="fill-[#e5484d] font-newsreader text-[17px] italic">push</text>
      <text x="320" y="306" className="fill-[#e5484d] font-newsreader text-[17px] italic">in the air</text>
      <text x="430" y="70" className="fill-[#e5484d] font-newsreader text-[17px] italic">landing</text>
    </svg>
  );
}

/** Left/right balance as mirrored bars. */
function BalanceChart({ rows }: { rows: [string, number, number][] }) {
  return (
    <div className="space-y-4" role="img" aria-label="Left and right side compared, test by test">
      <div className={`grid grid-cols-[1fr_120px_1fr] ${small} text-[#14213d]/55`}><span className="text-right">Left</span><span /><span>Right</span></div>
      {rows.map(([n, l, r]) => (
        <div key={n} className="grid grid-cols-[1fr_120px_1fr] items-center gap-2">
          <span className="flex justify-end"><span className="sv-clip-x block h-5 origin-right rounded-l-full bg-[#2f6bff]" style={{ width: `${l}%` }} /></span>
          <span className="text-center text-sm font-bold">{n}</span>
          <span className="sv-clip-x block h-5 rounded-r-full bg-[#ff9f1c]" style={{ width: `${r}%` }} />
        </div>
      ))}
    </div>
  );
}

function ChartFor({ slug }: { slug: string }) {
  if (slug === "lactate-profiling") return <LactateChart />;
  if (slug === "force-plate") return <ForceChart />;
  if (slug === "body-composition") return <BalanceChart rows={[["Arms · lean", 70, 74], ["Legs · lean", 88, 84], ["Trunk · lean", 80, 80], ["Fat", 34, 36]]} />;
  if (slug === "return-to-play") return <BalanceChart rows={[["Quad strength", 78, 96], ["Hamstring", 84, 92], ["Single-leg hop", 81, 95], ["Drop jump", 76, 94]]} />;
  return <RampChart />;
}

/** The tests, standing in a rack as test tubes. */
function Rack({ list = services }: { list?: Service[] }) {
  return (
    <div className="relative isolate">
      <div className="flex items-end justify-center gap-4 px-2 md:gap-8">
        {list.map((s, i) => (
          <Link key={s.slug} href={to.service(s.slug)} className="group flex w-[18%] max-w-[110px] flex-col items-center" aria-label={`${s.name}, ${s.time}`}>
            <span className="relative block h-[240px] w-full overflow-clip rounded-t-[8px] rounded-b-full border-2 border-[#14213d]/30 bg-white/60 shadow-[inset_8px_0_14px_rgb(255_255_255/0.9)] transition duration-300 group-hover:-translate-y-3 md:h-[300px]">
              <span className="pp-fill absolute inset-x-0 bottom-0" style={{ height: `${s.fill * 100}%`, background: `linear-gradient(180deg, color-mix(in oklab, ${s.tint} 70%, white), ${s.tint})`, animationDelay: `${0.3 + i * 0.12}s` }}>
                <span className="pp-wave absolute -top-2 left-0 h-4 w-[200%] bg-[radial-gradient(circle_at_10px_-2px,transparent_9px,currentColor_10px)] bg-[length:20px_16px]" style={{ color: `color-mix(in oklab, ${s.tint} 70%, white)` }} />
              </span>
              <span className="absolute inset-x-0 top-4 text-center font-space-grotesk text-xs font-bold text-[#14213d]/70">{s.code}</span>
              <span className="absolute top-1/2 left-1/2 -translate-1/2 -rotate-90 font-space-grotesk text-sm font-bold whitespace-nowrap text-[#14213d] md:text-base">{s.name.split(" ")[0]}</span>
            </span>
            <span className="mt-3 text-center text-xs font-semibold text-[#14213d]/70 md:text-sm">{s.time}</span>
          </Link>
        ))}
      </div>
      <span aria-hidden className="absolute inset-x-0 bottom-[46px] -z-10 mx-auto h-5 max-w-[90%] rounded-[4px] bg-[#c9b48f] shadow-[0_6px_0_#a8936e]" />
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Peak Performance Lab, home">
      <svg viewBox="0 0 40 40" className="size-10" aria-hidden>
        <rect x="1" y="1" width="38" height="38" rx="6" fill={light ? "#fff" : "#14213d"} />
        <path d="M7 30 15 22 20 26 32 10" fill="none" stroke={light ? "#14213d" : "#d8f45a"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="10" r="3" fill="#e5484d" />
      </svg>
      <span className="leading-none">
        <span className={`block font-space-grotesk text-xl font-bold tracking-tight ${light ? "text-white" : "text-[#14213d]"}`}>Peak Performance</span>
        <span className={`block text-[10px] font-bold tracking-[0.34em] uppercase ${light ? "text-white/55" : "text-[#14213d]/55"}`}>Lab · Hyderabad</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#14213d]/[calc(0.06+var(--sh)*0.1)] bg-[rgb(245_247_242/calc(0.72+var(--sh)*0.26))] backdrop-blur-lg">
        <div className={`${wrap} flex h-[74px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l, i) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`flex items-baseline gap-1.5 rounded-[6px] px-4 py-2.5 font-space-grotesk text-[15px] font-semibold transition ${l.key === active ? "bg-[#d8f45a]" : "hover:bg-[#14213d]/5"}`}>
                <span className="text-[10px] text-[#14213d]/45">{String(i + 1).padStart(2, "0")}</span>{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#requisition`} className="hidden items-center gap-2 rounded-[6px] bg-[#14213d] px-5 py-3 font-space-grotesk text-[15px] font-semibold text-white transition hover:bg-[#2f6bff] sm:inline-flex">Book a baseline <ArrowRight className="size-4" aria-hidden /></Link>
            <Menu
              id="pp-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<svg viewBox="0 0 24 24" className="size-6" aria-hidden><path d="M3 18 9 12 13 15 21 6" fill="none" stroke="#d8f45a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-[6px] bg-[#14213d]"
              panelClassName={`bg-[#f5f7f2] ${grid} p-6 text-[#14213d]`}
              top={<Logo />}
              closeClassName="rounded-[6px] bg-[#14213d] px-5 py-3 text-sm font-semibold text-white"
              linkClassName="block border-b border-[#14213d]/15 py-4 font-space-grotesk text-4xl font-bold tracking-tight transition hover:text-[#2f6bff]"
              currentClassName="text-[#2f6bff]"
              bottom={<a href={tel} className="block rounded-[6px] bg-[#14213d] py-4 text-center font-semibold text-white">Call 040 4567 2210</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#14213d] text-white">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-6 font-space-grotesk text-4xl leading-tight font-bold tracking-tight md:text-5xl">Train on data,<br /><span className="font-newsreader font-normal italic text-[#d8f45a]">not guesswork.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/45`}>The lab</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#d8f45a]">040 4567 2210</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#d8f45a]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-white/45`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#d8f45a]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/45`}>© 2026 {info.legalName} · Gachibowli, Hyderabad</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-[6px] focus:bg-[#14213d] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className={`overflow-x-clip ${grid}`}>{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, note, light }: { kicker: string; children: ReactNode; note?: string; light?: boolean }) {
  return (
    <div className="sv-up max-w-3xl">
      <p className={`${small} ${light ? "text-[#d8f45a]" : "text-[#2f6bff]"}`}>{kicker}</p>
      <h2 className={`mt-4 font-space-grotesk text-[clamp(2.2rem,4.8vw,4rem)] leading-[1] font-bold tracking-[-0.03em] ${light ? "text-white" : ""}`}>{children}</h2>
      {note && <p className={`${pen} mt-3 text-xl`}>↳ {note}</p>}
    </div>
  );
}

function Cover({ kicker, title, intro, photo, note, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; note?: string; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#2f6bff]`}>{kicker}</p>
          <h1 className="ld-up mt-5 font-space-grotesk text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.95] font-bold tracking-[-0.04em]" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#14213d]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <figure className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <div className="rotate-1 bg-white p-3 pb-12 shadow-[0_30px_50px_-30px_rgb(20_33_61/0.7)]">
              <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5]" />
              {note && <figcaption className={`${pen} absolute right-5 bottom-3 left-5 text-lg`}>{note}</figcaption>}
            </div>
            <span aria-hidden className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2 bg-[#d8f45a]/80" />
          </figure>
        )}
      </div>
    </section>
  );
}

/** The tests as notebook entries. */
function Entries({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <Link key={s.slug} href={to.service(s.slug)} className={`group flex flex-col p-6 transition hover:-translate-y-1 ${card}`}>
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-[4px] px-2 py-1 font-space-grotesk text-xs font-bold text-white" style={{ background: s.tint }}>{s.code}</span>
            <span className="text-sm font-semibold text-[#14213d]/60">{s.time}</span>
          </div>
          <p className="mt-5 font-space-grotesk text-2xl leading-tight font-bold tracking-tight">{s.name}</p>
          <p className="mt-3 flex-1 text-[#14213d]/70">{s.line}</p>
          <p className="mt-5 flex items-center justify-between border-t border-dashed border-[#14213d]/20 pt-4 font-semibold">
            <span className={`${pen} text-lg`}>measures {s.measures[0][0]}</span>
            <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
          </p>
        </Link>
      ))}
    </div>
  );
}

/** Requisition form: book a test slot. */
function Requisition({ preset }: { preset?: string }) {
  return (
    <section id="requisition" className="scroll-mt-28 bg-[#14213d] py-20 text-white md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Book a test" light>Start with a baseline.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/70">Baseline from ₹6,500. You&apos;ll get a pre-test checklist (sleep, food, caffeine) by email, and your report within 48 hours.</p>
          <ul className="sv-kids mt-10 space-y-3 text-white/85">
            {["Health questionnaire before every test", "A physiologist supervises throughout", "Plain-language report in 48 hours", "12-week focus list from your physiologist"].map((x) => <li key={x} className="flex items-center gap-3"><span aria-hidden className="grid size-6 place-items-center rounded-[4px] bg-[#d8f45a] text-xs font-bold text-[#14213d]">✓</span>{x}</li>)}
          </ul>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className={`bg-white p-6 text-[#14213d] md:p-8 ${grid} rounded-[6px]`}>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-[#14213d] pb-4">
              <p className="font-space-grotesk text-2xl font-bold tracking-tight">Test requisition</p>
              <p className={`${pen} text-lg`}>No. PPL-2027-____</p>
            </div>
            <ContactForm
              fields={[
                { name: "name", label: "Athlete's name", type: "text", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "sport", label: "Sport", type: "text", required: true, half: true },
                { name: "test", label: "Test", type: "select", options: ["Baseline package", "Season prep package", ...services.map((s) => s.name)], defaultValue: preset ?? "Baseline package" },
                { name: "message", label: "Injuries, goals, competition dates", type: "textarea", rows: 3 },
              ]}
              submitLabel="Request test slot"
              successTitle="Slot requested."
              successMessage="You'll get a pre-test checklist (sleep, food, caffeine) by email."
              labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#14213d]/60"
              inputClassName="mt-1.5 w-full rounded-[4px] border border-[#14213d]/25 bg-white px-3 py-3 text-[#14213d] outline-none transition focus:border-[#2f6bff] focus:ring-2 focus:ring-[#2f6bff]/20"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#14213d] px-6 py-4 font-space-grotesk font-bold text-white transition hover:bg-[#2f6bff]"
              successClassName="rounded-[6px] border-2 border-dashed border-[#14213d] bg-white p-8 text-center [&_h3]:font-space-grotesk [&_h3]:text-3xl [&_h3]:font-bold"
            />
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
      itemClassName={card}
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-space-grotesk text-lg font-bold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#14213d]/75"
      icon={<Plus className="size-5 shrink-0 text-[#e5484d] transition group-open:rotate-45" aria-hidden />}
    />
  );
}

function Packages() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {packages.map((pk) => (
        <div key={pk.n} className={`sv-up flex flex-col p-6 ${card} ${pk.hot ? "ring-2 ring-[#2f6bff]" : ""}`}>
          <p className={`${small} text-[#14213d]/55`}>Package</p>
          <p className="mt-2 font-space-grotesk text-3xl font-bold">{pk.n}</p>
          <p className="mt-1 font-space-grotesk text-4xl font-bold text-[#2f6bff]">{pk.pr}</p>
          <ul className="mt-6 flex-1 space-y-3">
            {pk.f.map((x) => <li key={x} className="flex items-center gap-3"><span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-[3px] border-2 border-[#14213d] text-[10px] font-bold">✓</span>{x}</li>)}
          </ul>
          {pk.hot && <p className={`${pen} mt-5 text-lg`}>most athletes start here →</p>}
          <Link href={`${to.contact}#requisition`} className="mt-6 flex items-center justify-between rounded-[6px] bg-[#14213d] px-5 py-3 font-semibold text-white transition hover:bg-[#2f6bff]">Book <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-10 pb-16 md:pt-14`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#2f6bff]`}>Sports science lab · Gachibowli, Hyderabad</p>
            <h1 className="ld-up mt-5 font-space-grotesk text-[clamp(3.2rem,8vw,7rem)] leading-[0.92] font-bold tracking-[-0.045em]" style={d(0.08)}>Train on data,<br /><span className="font-newsreader font-normal italic text-[#2f6bff]">not guesswork.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#14213d]/75" style={d(0.2)}>VO₂max, lactate threshold, force-plate and body-composition testing, turned into a training plan by sports scientists who&apos;ve worked with competitive athletes.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#requisition`} className="inline-flex items-center gap-2 rounded-[6px] bg-[#14213d] px-7 py-4 font-semibold text-white transition hover:bg-[#2f6bff]">Book a baseline test <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-[6px] border-2 border-[#14213d] px-7 py-4 font-semibold transition hover:bg-[#d8f45a]">See the tests</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.15)}>
            <div className={`relative p-5 md:p-7 ${card}`}>
              <div className="flex items-baseline justify-between gap-4"><p className={`${small} text-[#14213d]/55`}>Fig. 1 · Lactate step test</p><p className={`${pen} text-lg`}>athlete #0412</p></div>
              <LactateChart />
              <p className={`${pen} mt-2 text-lg`}>train most of the week left of LT1.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The rack" note="tap a tube to see what it measures">Five tests.</Heading>
          <div className="sv-up mt-14"><Rack /></div>
        </div>
      </section>

      <section className="bg-white/70 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Protocols">Every test, published and repeatable.</Heading>
          <div className="mt-12"><Entries /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Results" note="re-tested under identical conditions">What our athletes posted.</Heading>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {results.map((r) => (
            <figure key={r.n} className={`sv-up overflow-clip ${card}`}>
              <Photo photo={r.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[16/10]" className="saturate-50" />
              <figcaption className="p-5">
                <p className={`${small} text-[#14213d]/55`}>{r.n} · {r.m}</p>
                <p className="mt-3 flex items-center gap-3 font-space-grotesk text-2xl font-bold"><span className="text-[#14213d]/45 line-through decoration-[#e5484d] decoration-2">{r.from}</span><ArrowRight className="size-5 text-[#e5484d]" aria-hidden /><span className="text-[#2f6bff]">{r.to}</span></p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-white/70 py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The report" note="every page in plain language">What you take home.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#14213d]/75">Every test ends with a report, percentile bands for your sport and a 12-week focus list from your physiologist.</p>
          </div>
          <div className={`sv-up p-5 lg:col-span-7 md:p-7 ${card}`}>
            <p className={`${small} text-[#14213d]/55`}>Fig. 2 · Countermovement jump</p>
            <ForceChart />
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Packages">Testing packages.</Heading>
        <div className="mt-12"><Packages /></div>
      </section>

      <Requisition />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The lab" title={<>A lab, <span className="font-newsreader font-normal italic text-[#2f6bff]">not a gym.</span></>} intro="Peak Performance Lab is a sports science lab on Gachibowli Stadium Road. We don't sell memberships; we measure. Athletes come to us to find out where they are, train with their coach, and come back to see what changed." photo={p.about} note="treadmill bay, 6 am" />

      <section className="bg-white/70 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Method" note="the same way, every time">How we test.</Heading>
          <ol className="sv-kids mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[["Screen", "Health questionnaire and history before any test."], ["Control", "Same time of day, same warm-up, same equipment."], ["Measure", "A physiologist supervises and records every stage."], ["Explain", "A plain-language report and a debrief, not just numbers."]].map(([t, x], i) => (
              <li key={t} className={`p-6 ${card}`}>
                <span className={`${pen} text-4xl`}>{i + 1}.</span>
                <p className="mt-2 font-space-grotesk text-2xl font-bold">{t}</p>
                <p className="mt-2 text-[#14213d]/70">{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Scientists">Who&apos;s holding the clipboard.</Heading>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {team.map((m, i) => (
            <figure key={m.n} className={`sv-up bg-white p-3 pb-6 shadow-[0_30px_50px_-30px_rgb(20_33_61/0.6)] ${i ? "md:mt-16 md:rotate-1" : "md:-rotate-1"}`}>
              <Photo photo={m.photo} sizes="(min-width:768px) 45vw, 90vw" frameClassName="aspect-[4/3]" />
              <figcaption className="px-3 pt-4"><p className="font-space-grotesk text-2xl font-bold">{m.n}</p><p className="text-[#14213d]/65">{m.r}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-white/70 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Equipment">On the bench.</Heading>
          <ul className="sv-kids mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[["Metabolic cart", "breath-by-breath gas analysis"], ["Treadmill & ergometer", "for runners and cyclists"], ["Lactate analyser", "a drop of blood per stage"], ["Dual force plates", "1,000 readings a second, each leg"], ["DEXA scanner", "lean, fat and bone by region"], ["Strength dynamometer", "left vs right, joint by joint"]].map(([t, x]) => (
              <li key={t} className={`flex items-baseline justify-between gap-4 p-5 ${card}`}><span className="font-space-grotesk text-lg font-bold">{t}</span><span className={`${pen} text-right`}>{x}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="The rack">Five tests.</Heading>
        <div className="sv-up mt-14"><Rack /></div>
      </section>

      <Requisition />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Tests" title={<>Five tests. <span className="font-newsreader font-normal italic text-[#2f6bff]">One clear plan.</span></>} intro="Each test is a published protocol, run the same way every time, with a report in 48 hours. Most athletes start with a Baseline and add tests from there." />
      <section className={`${wrap} pb-20`}><div className="sv-up"><Rack /></div></section>
      <section className="bg-white/70 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Protocols">What each test measures.</Heading>
          <div className="mt-12"><Entries /></div>
        </div>
      </section>
      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Packages">Testing packages.</Heading>
        <div className="mt-12"><Packages /></div>
      </section>
      <Requisition />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.code} · ${s.time}`} title={s.name} intro={s.lead} photo={s.photo} note={s.line}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#requisition`} className="inline-flex items-center gap-2 rounded-[6px] bg-[#14213d] px-7 py-4 font-semibold text-white transition hover:bg-[#2f6bff]">Book this test <ArrowRight className="size-4" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-[6px] border-2 border-[#14213d] px-7 py-4 font-semibold transition hover:bg-[#d8f45a]">All tests</Link>
        </div>
      </Cover>

      <section className="bg-white/70 py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="What we measure" note="sample data, not a real athlete">On the chart.</Heading>
            <dl className="sv-kids mt-10 divide-y divide-dashed divide-[#14213d]/20 border-y border-dashed border-[#14213d]/20">
              {s.measures.map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-4 py-3"><dt className="font-space-grotesk text-lg font-bold">{k}</dt><dd className={`${pen} text-right`}>{v}</dd></div>)}
            </dl>
          </div>
          <div className={`sv-up p-5 lg:col-span-7 md:p-7 ${card}`}><p className={`${small} mb-3 text-[#14213d]/55`}>Fig. · {s.name}</p><ChartFor slug={s.slug} /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Protocol">Step by step.</Heading>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-4">
          <span aria-hidden className="sv-clip-x absolute top-5 right-0 left-0 hidden h-0.5 bg-[repeating-linear-gradient(90deg,#14213d_0_8px,transparent_8px_14px)] md:block" />
          {s.protocol.map(([t, x], i) => (
            <li key={t} className="sv-up relative">
              <span className="relative grid size-10 place-items-center rounded-full font-space-grotesk font-bold text-white shadow-[0_0_0_6px_#f5f7f2]" style={{ background: s.tint }}>{i + 1}</span>
              <p className="mt-4 font-space-grotesk text-xl font-bold">{t}</p>
              <p className="mt-2 text-[#14213d]/70">{x}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white/70 py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Before you come">Pre-test checklist.</Heading>
            <ul className="sv-kids mt-8 space-y-3">{s.prep.map((x) => <li key={x} className={`flex items-center gap-3 p-4 ${card}`}><span aria-hidden className="size-5 shrink-0 rounded-[3px] border-2 border-[#14213d]" />{x}</li>)}</ul>
          </div>
          <div className="lg:col-span-7">
            <Heading kicker="Questions">Asked in the lab.</Heading>
            <div className="mt-8"><Questions name={`pp-${s.slug}`} items={s.faq} /></div>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Other tests">Add to your baseline.</Heading>
        <div className="mt-12"><Entries list={others.slice(0, 3)} /></div>
      </section>

      <Requisition preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Book a test" title={<>Gachibowli <span className="font-newsreader font-normal italic text-[#2f6bff]">Stadium Road.</span></>} intro="Book a test slot online or by phone. Testing runs in the mornings, when you're fresh; debriefs in the afternoons." photo={p.cta} note="arrive rested, leave with numbers" />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className={`p-7 ${card}`}><p className={`${small} text-[#14213d]/55`}>The lab</p><p className="mt-3 text-lg">{info.address}</p></div>
          <div className="rounded-[6px] bg-[#d8f45a] p-7"><p className={`${small} text-[#14213d]/60`}>Call or write</p><a href={tel} className="mt-3 block font-space-grotesk text-3xl font-bold">040 4567 2210</a><a href={`mailto:${info.email}`} className="mt-2 block break-all font-semibold">{info.email}</a></div>
          <div className="rounded-[6px] bg-[#14213d] p-7 text-white"><p className={`${small} text-white/55`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-white/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Requisition />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Questions <span className="font-newsreader font-normal italic text-[#2f6bff]">from the lab.</span></>} intro="About preparing for a test, reading your results, and testing a whole team." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className={`sv-up ${pen} text-4xl`}>§{gi + 1}</p>
                <h2 className="sv-up mt-2 font-space-grotesk text-3xl font-bold tracking-tight">{group}</h2>
              </div>
              <div className="lg:col-span-8"><Questions name={`pp-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Requisition />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, test results, health information, payments and personal details.`} />
      <section className={`${wrap} pb-24`}>
        <div className={`p-6 md:p-14 ${card}`}>
          <LegalArticle
            sections={sections}
            c={{
              toc: `rounded-[6px] bg-[#f5f7f2] ${grid} p-5 border border-[#14213d]/15`,
              tocTitle: `${small} text-[#14213d]/55`,
              tocLink: "text-sm text-[#14213d]/75 hover:text-[#2f6bff] [&>span]:font-bold [&>span]:text-[#e5484d]",
              section: "border-t border-dashed border-[#14213d]/20 py-8 first:border-0 first:pt-0",
              h2: "font-space-grotesk text-3xl font-bold tracking-tight",
              num: "mr-3 font-newsreader italic text-[#e5484d]",
              p: "mt-4 leading-relaxed text-[#14213d]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#14213d]/75 before:mt-1.5 before:size-3 before:shrink-0 before:rounded-[2px] before:border-2 before:border-[#2f6bff] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="font-newsreader font-normal italic text-[#2f6bff]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="font-newsreader font-normal italic text-[#2f6bff]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
