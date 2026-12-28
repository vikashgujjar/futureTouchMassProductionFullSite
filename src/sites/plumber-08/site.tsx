import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check, Phone, Plus, Sun } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, info, installs, journey, links, p, services, sizes, stats, subsidy, team, to, type Service } from "./data";

/*
 * BrightSpark Solar, the website: "The Sun Path". Everything follows the sun across a Gujarat sky: a sun that travels
 * its arc over a roof of panels while the day's generation curve fills beneath it, a savings dial you set by system
 * size (CSS-only radios), a 30-day sunrise timeline, and a net meter that runs backwards.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const kick = "font-dm-sans text-xs font-bold tracking-[0.2em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Sun & sky ───────────────────────── */

const ARC = "M40 230 Q 300 -70 560 230";

/** The sun travels its arc above a roof of panels while the generation curve fills underneath. */
function SunPath() {
  return (
    <svg viewBox="0 0 600 340" className="w-full" role="img" aria-label="The sun crossing the sky above a rooftop solar array, with the day's generation curve">
      <defs>
        <linearGradient id="bs-gen" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffb100" stopOpacity="0.7" /><stop offset="1" stopColor="#ffb100" stopOpacity="0.05" /></linearGradient>
        <radialGradient id="bs-sun"><stop offset="0.45" stopColor="#ffd25a" /><stop offset="1" stopColor="#ffb100" stopOpacity="0" /></radialGradient>
      </defs>
      <path d={ARC} fill="none" stroke="#102542" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 8" />
      {[["6 AM", 40], ["NOON", 300], ["6 PM", 560]].map(([t, x]) => (
        <text key={t} x={x as number} y="252" textAnchor="middle" fontSize="11" fontWeight="700" fill="#102542" opacity="0.5" className="font-dm-sans" letterSpacing="2">{t}</text>
      ))}
      <path className="bs-curve" d="M60 230 C 160 230, 220 70, 300 70 S 440 230, 540 230 Z" fill="url(#bs-gen)" />
      <g className="bs-sun">
        <circle r="46" fill="url(#bs-sun)" />
        <circle r="20" fill="#ffb100" />
      </g>
      <path d="M90 340 L190 262 H520 L420 340 Z" fill="#102542" />
      {Array.from({ length: 3 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => {
          const x0 = 196 + c * 52 - r * 26, y0 = 268 + r * 24;
          return <path key={`${r}-${c}`} d={`M${x0} ${y0} h46 l-20 20 h-46 Z`} fill="#1f4f8a" stroke="#9cc8ff" strokeWidth="1" className="bs-panel" style={{ "--d": `${(r + c) * 0.08}s` } as CSSProperties} />;
        }),
      )}
    </svg>
  );
}

const pick: Record<number, string> = {
  2: "group-has-[#bs-2:checked]/c:grid",
  3: "group-has-[#bs-3:checked]/c:grid",
  5: "group-has-[#bs-5:checked]/c:grid",
  10: "group-has-[#bs-10:checked]/c:grid",
};

/** Savings by system size; radios switch the readout without any script. */
function Calculator() {
  return (
    <div className="group/c rounded-[32px] bg-[#102542] p-6 text-white md:p-10">
      <fieldset>
        <legend className={`${kick} text-[#ffb100]`}>Choose a system size</legend>
        <div className="mt-4 grid grid-cols-4 gap-2 rounded-full bg-white/10 p-1.5">
          {sizes.map((s) => (
            <label key={s.kw} className="cursor-pointer">
              <input type="radio" name="bs-kw" id={`bs-${s.kw}`} defaultChecked={s.kw === 3} className="peer sr-only" />
              <span className="block rounded-full py-2.5 text-center font-bricolage text-lg font-bold transition peer-checked:bg-[#ffb100] peer-checked:text-[#102542] peer-focus-visible:ring-2 peer-focus-visible:ring-white">{s.kw} kW</span>
            </label>
          ))}
        </div>
      </fieldset>
      {sizes.map((s) => (
        <dl key={s.kw} className={`mt-8 hidden gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 ${pick[s.kw]}`}>
          {[["Generation / month", `${s.units} units`], ["Bill saving / month", s.save], ["System cost (approx.)", s.cost], ["Subsidy (if eligible)", s.subsidy], ["Payback after subsidy", s.payback], ["Panel warranty", "25 years"]].map(([k, v]) => (
            <div key={k} className="bg-[#102542] p-5">
              <dt className={`${kick} !text-[10px] text-white/50`}>{k}</dt>
              <dd className="mt-1 font-bricolage text-3xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      ))}
      <p className="mt-6 text-xs text-white/50">Indicative only: assumes 4.7 units per kW per day and ₹7 per unit. Your proposal uses your roof, your bills and the subsidy rules at the time of approval.</p>
    </div>
  );
}

function NetMeter() {
  return (
    <svg viewBox="0 0 220 220" className="w-full max-w-[220px]" role="img" aria-label="A net meter running backwards as solar power is exported">
      <circle cx="110" cy="110" r="100" fill="#fff" stroke="#102542" strokeWidth="6" />
      <circle cx="110" cy="110" r="78" fill="none" stroke="#102542" strokeOpacity="0.15" strokeWidth="14" />
      <path className="bs-export" d="M110 32 A78 78 0 1 0 188 110" fill="none" stroke="#ffb100" strokeWidth="14" strokeLinecap="round" />
      <text x="110" y="104" textAnchor="middle" fontSize="13" fontWeight="700" fill="#102542" opacity="0.5" className="font-dm-sans" letterSpacing="2">EXPORTING</text>
      <text x="110" y="134" textAnchor="middle" fontSize="30" fontWeight="800" fill="#102542" className="font-bricolage">−4.2 kW</text>
    </svg>
  );
}

function Title({ kicker, children, center, light, className = "" }: { kicker: string; children: ReactNode; center?: boolean; light?: boolean; className?: string }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <p className={`sv-fade inline-flex items-center gap-2 ${kick} ${light ? "text-[#ffb100]" : "text-[#e06c00]"}`}><Sun className="size-4" aria-hidden /> {kicker}</p>
      <h2 className="sv-up mt-3 font-bricolage text-5xl leading-[0.98] font-extrabold tracking-[-0.035em] md:text-6xl">{children}</h2>
    </div>
  );
}

function SolutionCard({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group relative block overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_-30px_rgb(16_37_66/0.45)] transition hover:-translate-y-1">
      <div className="relative">
        <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" />
        <span className="absolute top-4 left-4 rounded-full bg-[#ffb100] px-3 py-1 font-bricolage text-sm font-bold text-[#102542]">{s.size}</span>
      </div>
      <div className="p-6">
        <h3 className="font-bricolage text-2xl font-bold">{s.name}</h3>
        <p className="mt-2 text-[#102542]/65">{s.line}</p>
        <p className="mt-5 flex items-center justify-between text-sm"><span className="font-semibold">From {s.from}</span><ArrowRight className="size-5 text-[#e06c00] transition group-hover:translate-x-1" aria-hidden /></p>
      </div>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="BrightSpark Solar, home">
      <span className="relative grid size-9 place-items-center rounded-full bg-[#ffb100]">
        <Sun className="bs-spin size-5 text-[#102542]" aria-hidden />
      </span>
      <span className={`font-bricolage text-xl font-extrabold tracking-tight ${light ? "text-white" : ""}`}>BrightSpark<span className="font-medium opacity-60"> Solar</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(255_248_236/calc(0.75+var(--sh)*0.23))] shadow-[0_10px_30px_-24px_rgb(16_37_66/calc(var(--sh)*0.8))] backdrop-blur-md">
      <div className={`${wrap} flex h-[74px] items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-4 py-2 font-medium transition ${l.key === active ? "bg-[#102542] text-white" : "hover:bg-[#ffb100]/25"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#survey`} className="hidden rounded-full bg-[#ffb100] px-5 py-3 font-bold text-[#102542] transition hover:bg-[#102542] hover:text-white sm:inline-block">Free roof survey</Link>
          <Menu
            id="bs-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Sun className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-11 place-items-center rounded-full bg-[#102542] text-[#ffb100]"
            panelClassName="bg-[#102542] p-6 text-white"
            top={<Logo light />}
            closeClassName={`rounded-full border border-white/30 px-4 py-2 ${kick}`}
            linkClassName="block border-b border-white/15 py-4 font-bricolage text-4xl font-extrabold tracking-tight transition hover:text-[#ffb100]"
            currentClassName="text-[#ffb100]"
            bottom={<a href={tel} className="block rounded-full bg-[#ffb100] py-4 text-center font-bold text-[#102542]">Call {info.phone}</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#102542] text-white">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-6 max-w-sm font-bricolage text-3xl leading-tight font-bold">Your roof could be paying your <span className="text-[#ffb100]">electricity bill.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${kick} text-[#ffb100]`}>Office</p>
          <p className="mt-3 text-white/75">{info.address}</p>
          <a href={tel} className="mt-2 block text-white/75 hover:text-white">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-white/75 hover:text-white">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${kick} text-[#ffb100]`}>Explore</p>
          <ul className="mt-3 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 hover:text-[#ffb100]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/45`}>© 2026 {info.legalName}</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#ffb100] focus:px-4 focus:py-2 focus:text-[#102542]">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, side }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; side?: ReactNode }) {
  const aside = side ?? (photo && (
    <div className="relative">
      <span aria-hidden className="absolute -top-8 -right-6 size-32 rounded-full bg-[#ffb100] blur-2xl opacity-60" />
      <div className="relative overflow-hidden rounded-[32px] rounded-tr-[120px]">
        <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/3]" />
      </div>
    </div>
  ));
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-12 ${aside ? "lg:grid-cols-12" : ""}`}>
        <div className={aside ? "lg:col-span-7" : "mx-auto max-w-4xl text-center"}>
          <p className={`ld-fade inline-flex items-center gap-2 ${kick} text-[#e06c00]`}><Sun className="size-4" aria-hidden /> {kicker}</p>
          <h1 className="ld-blur mt-5 font-bricolage text-[clamp(3rem,7.5vw,6.6rem)] leading-[0.95] font-extrabold tracking-[-0.045em]" style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-7 text-lg leading-relaxed text-[#102542]/70 ${aside ? "max-w-xl" : "mx-auto max-w-2xl"}`} style={d(0.2)}>{intro}</p>
        </div>
        {aside && <div className="ld-scale lg:col-span-5" style={d(0.15)}>{aside}</div>}
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="Survey to sunshine" center>Thirty days, sunrise to savings.</Title>
        <div className="relative mt-16">
          <svg aria-hidden viewBox="0 0 1000 200" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-40 w-full md:block">
            <path className="bs-draw" d="M20 190 Q 500 -60 980 190" fill="none" stroke="#ffb100" strokeWidth="4" strokeDasharray="1400" />
          </svg>
          <ol className="relative grid gap-10 md:grid-cols-4 md:pt-10">
            {journey.map(([day, t, b], i) => (
              <li key={day} className="sv-up text-center" style={{ ...d(i * 0.12), marginTop: `${[6, 0, 0, 6][i]}rem` }}>
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#ffb100] font-bricolage font-extrabold text-[#102542] shadow-[0_0_0_10px_rgb(255_177_0/0.2)]">{day}</span>
                <h3 className="mt-5 font-bricolage text-2xl font-bold">{t}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-[#102542]/65">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Installs() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="Recent installs">Roofs already earning.</Title>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {installs.map(([kw, where, save, photo], i) => (
            <figure key={where} className={`sv-up overflow-hidden rounded-[28px] bg-white ${i % 2 ? "lg:mt-12" : ""}`} style={d(i * 0.08)}>
              <Photo photo={photo} sizes="(min-width:1024px) 23vw, 90vw" frameClassName="aspect-[3/4]" />
              <figcaption className="p-5">
                <p className="font-bricolage text-4xl font-extrabold text-[#e06c00]">{kw}</p>
                <p className="mt-1 font-semibold">{where}</p>
                <p className="text-sm text-[#102542]/60">{save}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Subsidy() {
  return (
    <section className="py-24">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <div>
          <Title kicker="Government subsidy">We file the paperwork. You get the subsidy.</Title>
          <p className="sv-fade mt-6 text-lg text-[#102542]/70">Eligible homes installing rooftop solar can claim a central government subsidy, paid to your bank account after commissioning. We handle the portal registration, DISCOM approval and net-meter application.</p>
          <div className="sv-fade mt-8 flex items-center gap-6"><NetMeter /><p className="max-w-[14rem] text-sm text-[#102542]/65">With a net meter, the units you export in the afternoon are set off against what you use at night.</p></div>
        </div>
        <div className="sv-up overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-40px_rgb(16_37_66/0.5)]">
          <table className="w-full text-left">
            <caption className="bg-[#ffb100] px-6 py-4 text-left font-bricolage text-xl font-bold text-[#102542]">Residential subsidy by system size</caption>
            <thead><tr className="border-b border-[#102542]/10">{["System size", "Subsidy"].map((h) => <th key={h} scope="col" className={`px-6 py-3 ${kick} !text-[10px] text-[#102542]/50`}>{h}</th>)}</tr></thead>
            <tbody>{subsidy.map(([k, v]) => <tr key={k} className="border-b border-[#102542]/10 last:border-0"><th scope="row" className="px-6 py-4 font-semibold">{k}</th><td className="px-6 py-4 font-bricolage text-2xl font-bold">{v}</td></tr>)}</tbody>
          </table>
          <p className="px-6 pb-5 text-xs text-[#102542]/55">Indicative figures for grid-connected homes, subject to eligibility. The final amount is set by the scheme at the time of approval.</p>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="The team">Engineers on your roof.</Title>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.n} className="sv-up" style={d(i * 0.08)}>
              <div className="overflow-hidden rounded-[28px] rounded-tl-[100px]">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5]" />
              </div>
              <figcaption className="mt-4"><p className="font-bricolage text-2xl font-bold">{m.n}</p><p className="text-[#102542]/60">{m.r}</p></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Survey({ preset }: { preset?: string }) {
  return (
    <section id="survey" className="py-24">
      <div className={wrap}>
        <div className="relative grid gap-10 overflow-hidden rounded-[40px] bg-[#ffb100] p-8 md:p-12 lg:grid-cols-2">
          <span aria-hidden className="bs-spin absolute -top-24 -left-24 size-72 rounded-full bg-[repeating-conic-gradient(#ffd25a_0_6deg,transparent_6deg_18deg)] opacity-60" />
          <div className="relative">
            <p className={`${kick} text-[#102542]/70`}>Free · within 48 hours</p>
            <h2 className="mt-4 font-bricolage text-5xl leading-[0.95] font-extrabold tracking-tight md:text-6xl">Book your free rooftop survey.</h2>
            <p className="mt-5 max-w-md text-[#102542]/80">A solar engineer visits with a drone, then sends a written proposal with generation, subsidy estimate and EMI options from 0%.</p>
            <a href={tel} className="mt-8 inline-flex items-center gap-2 font-bold"><Phone className="size-5" aria-hidden /> {info.phone}</a>
          </div>
          <div className="relative rounded-[28px] bg-white p-6 md:p-8">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "city", label: "City", type: "select", options: ["Ahmedabad", "Gandhinagar", "Vadodara", "Surat", "Rajkot"], required: true, half: true },
                { name: "property", label: "Property", type: "select", options: ["Bungalow / villa", "Row house", "Housing society", "Shop / office", "Factory", "School / hospital"], required: true, half: true },
                { name: "solution", label: "Interested in", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
                { name: "bill", label: "Monthly bill", type: "select", options: ["Under ₹2,000", "₹2,000–5,000", "₹5,000–15,000", "Over ₹15,000"], half: true },
              ]}
              submitLabel="Book free survey"
              successTitle="Survey booked."
              successMessage="An engineer will call to confirm a time within 48 hours."
              inputClassName="w-full rounded-2xl border border-[#102542]/15 bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ffb100] focus:ring-4 focus:ring-[#ffb100]/25"
              labelClassName={`${kick} !text-[10px] text-[#102542]/60`}
              buttonClassName="mt-2 w-full rounded-full bg-[#102542] py-4 font-bold text-white transition hover:bg-[#e06c00]"
              successClassName="py-12 text-center font-bricolage text-4xl font-extrabold"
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
      <section className="bg-[linear-gradient(180deg,#cfe6ff_0%,#fff8ec_70%)]">
        <div className={`${wrap} pt-12 md:pt-16`}>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="pb-10 lg:col-span-6 lg:pb-20">
              <p className={`ld-fade inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 ${kick} text-[#e06c00]`}><Sun className="size-4" aria-hidden /> Rooftop solar · Gujarat</p>
              <h1 className="mt-6 font-bricolage text-[clamp(3.2rem,7.8vw,7rem)] leading-[0.92] font-extrabold tracking-[-0.05em]">
                <span className="ld-blur block">Your roof is</span>
                <span className="ld-blur block" style={d(0.12)}>a <span className="text-[#e06c00]">power plant.</span></span>
              </h1>
              <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#102542]/75" style={d(0.25)}>Rooftop solar for homes, societies and factories across Gujarat. Drone survey, three-day install, subsidy and net-meter paperwork handled.</p>
              <div className="ld-up mt-8 flex flex-wrap gap-3" style={d(0.35)}>
                <Link href="#savings" className="rounded-full bg-[#102542] px-7 py-4 font-bold text-white transition hover:bg-[#e06c00]">See my savings</Link>
                <Link href="#survey" className="rounded-full bg-[#ffb100] px-7 py-4 font-bold text-[#102542] transition hover:bg-white">Free site survey</Link>
              </div>
            </div>
            <div className="ld-fade lg:col-span-6" style={d(0.15)}><SunPath /></div>
          </div>
        </div>
        <div className="bg-[#102542] text-white">
          <dl className={`${wrap} grid grid-cols-3 gap-4 py-8`}>
            {stats.map(([n, l]) => <div key={l}><dt className="sr-only">{l}</dt><dd><span className="block font-bricolage text-3xl font-extrabold text-[#ffb100] md:text-5xl">{n}</span><span className="text-xs text-white/60 md:text-sm">{l}</span></dd></div>)}
          </dl>
        </div>
      </section>

      <section id="savings" className="py-24">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Title kicker="Savings calculator">How much will you save?</Title>
            <p className="sv-fade mt-6 text-lg text-[#102542]/70">Pick a size. Most Ahmedabad homes with a ₹3,000 bill fit a 3 kW system on about 300 sq ft of roof.</p>
          </div>
          <div className="sv-up lg:col-span-7"><Calculator /></div>
        </div>
      </section>

      <section className="py-16">
        <div className={wrap}>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Title kicker="Solutions">Sized for every roof.</Title>
            <Link href={to.services} className={`sv-fade inline-flex items-center gap-2 ${kick} text-[#e06c00]`}>All solutions <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <SolutionCard key={s.slug} s={s} />)}
            <Link href="#survey" className="flex flex-col justify-between rounded-[28px] bg-[#102542] p-8 text-white transition hover:bg-[#e06c00]">
              <Sun className="bs-spin size-14 text-[#ffb100]" aria-hidden />
              <span className="mt-10 font-bricolage text-3xl font-bold">Not sure what size? We&apos;ll measure your roof for free.</span>
            </Link>
          </div>
        </div>
      </section>

      <Journey />
      <Installs />
      <Subsidy />
      <Survey />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="About BrightSpark" title={<>Gujarat has the sun. <span className="text-[#e06c00]">We bring the engineering.</span></>} intro="Hardik Patel installed his first rooftop system on his parents' bungalow in Bodakdev in 2014. More than 3,200 rooftops later, BrightSpark still designs every system around the roof in front of it, with a drone survey, a shadow study and an honest generation estimate." photo={p.about} />
      <section className="pb-8">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {stats.map(([n, l], i) => (
            <div key={l} className="sv-up rounded-[28px] bg-white p-8" style={d(i * 0.08)}>
              <p className="font-bricolage text-5xl font-extrabold text-[#e06c00]">{n}</p>
              <p className="mt-2 text-[#102542]/65">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <Title kicker="How we work">No inflated estimates. Ever.</Title>
          <ul className="sv-kids space-y-4">
            {["Generation estimates use local weather data and your actual shadows.", "Only Tier-1 panels and inverters with real warranties.", "Hot-dip galvanised structures designed for Gujarat's wind loads.", "Paperwork handled end to end: subsidy, DISCOM and net meter.", "Free cleaning for the first year, and a service line every day."].map((t) => (
              <li key={t} className="flex gap-4 rounded-2xl bg-white p-5"><Check className="mt-0.5 size-5 shrink-0 text-[#e06c00]" aria-hidden /><span>{t}</span></li>
            ))}
          </ul>
        </div>
      </section>
      <Team />
      <Journey />
      <Survey />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Solutions" title={<>From 1 kW to <span className="text-[#e06c00]">1 MW.</span></>} intro="Homes, societies, factories and campuses. Every system is designed around a drone survey of the actual roof." side={<SunPath />} />
      <section className="pb-12">
        <div className={`${wrap} sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s) => <SolutionCard key={s.slug} s={s} />)}
        </div>
      </section>
      <section className="py-16"><div className={wrap}><Calculator /></div></section>
      <Subsidy />
      <Survey />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`${s.size} · from ${s.from}`} title={s.name} intro={s.lead} photo={s.photo} />
      <section className="pb-16">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#102542]/60"><Link href={to.services} className="font-semibold hover:text-[#e06c00]">Solutions</Link> / {s.name}</nav>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.benefits.map(([k, v], i) => (
              <div key={k} className="sv-up rounded-[24px] bg-white p-6" style={d(i * 0.06)}>
                <p className={`${kick} !text-[10px] text-[#e06c00]`}>{k}</p>
                <p className="mt-3 font-bricolage text-xl leading-snug font-bold">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="sv-up rounded-[28px] bg-[#102542] p-8 text-white">
              <p className={`${kick} text-[#ffb100]`}>What&apos;s in the system</p>
              <ul className="mt-6 space-y-3">{s.kit.map((x) => <li key={x} className="flex gap-3"><Sun className="mt-0.5 size-5 shrink-0 text-[#ffb100]" aria-hidden />{x}</li>)}</ul>
            </div>
            <div className="sv-up rounded-[28px] bg-white p-8">
              <p className={`${kick} text-[#e06c00]`}>How it happens</p>
              <ol className="mt-6 space-y-5">
                {s.steps.map(([t, b], i) => (
                  <li key={t} className="flex gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#ffb100] font-bricolage font-extrabold">{i + 1}</span><span><span className="block font-bricolage text-lg font-bold">{t}</span><span className="text-[#102542]/65">{b}</span></span></li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="FAQ" className="lg:col-span-4">Good questions.</Title>
          <Faq name={`bs-${s.slug}`} items={s.faq} className="space-y-3 lg:col-span-8" itemClassName="rounded-[22px] bg-white px-6" summaryClassName="py-5 text-lg font-semibold" answerClassName="pb-5 text-[#102542]/70" icon={<Plus className="size-5 text-[#e06c00]" />} />
        </div>
      </section>
      <section className="py-16">
        <div className={wrap}>
          <p className={`sv-fade ${kick} text-[#e06c00]`}>Other solutions</p>
          <div className="sv-kids mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.filter((o) => o.slug !== slug).map((o) => <SolutionCard key={o.slug} s={o} />)}
          </div>
        </div>
      </section>
      <Survey preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Contact" title={<>Iscon Cross Road, <span className="text-[#e06c00]">Ahmedabad.</span></>} intro="Visit the office to see panels and inverters up close, or book a free roof survey anywhere in Gujarat." />
      <section className="pb-8">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[["Call", info.phone, tel], ["Email", info.email, `mailto:${info.email}`], ["Visit", "Shivalik Shilp, Iscon Cross Road", "https://maps.google.com/?q=Shivalik+Shilp+Iscon+Cross+Road+Ahmedabad"]].map(([k, v, href], i) => (
            <a key={k} href={href} className="group sv-up rounded-[28px] bg-white p-8 transition hover:bg-[#ffb100]" style={d(i * 0.08)}>
              <Sun className="size-8 text-[#e06c00] transition group-hover:rotate-90 group-hover:text-[#102542]" aria-hidden />
              <p className={`${kick} mt-6 text-[#102542]/50`}>{k}</p>
              <p className="mt-2 font-bricolage text-2xl font-bold break-words">{v}</p>
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-6 grid gap-6 md:grid-cols-2`}>
          {info.hours.map(([k, v]) => <div key={k} className="rounded-[24px] bg-[#102542] p-6 text-white"><p className={`${kick} text-[#ffb100]`}>{k}</p><p className="mt-2 font-bricolage text-2xl font-bold">{v}</p></div>)}
        </div>
      </section>
      <Survey />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Solar <span className="text-[#e06c00]">questions.</span></>} intro="Cloudy days, power cuts, subsidy and EMIs: answered plainly." />
      <section className="pb-12">
        <div className={`${wrap} mx-auto max-w-4xl space-y-12`}>
          {Object.entries(faq).map(([k, items]) => (
            <div key={k}>
              <h2 className="sv-up flex items-center gap-3 font-bricolage text-3xl font-extrabold"><Sun className="size-7 text-[#ffb100]" aria-hidden />{k}</h2>
              <Faq name="bs-faq" items={items} className="mt-5 space-y-3" itemClassName="rounded-[22px] bg-white px-6" summaryClassName="py-5 text-lg font-semibold" answerClassName="pb-5 text-[#102542]/70" icon={<Plus className="size-5 text-[#e06c00]" />} />
            </div>
          ))}
        </div>
      </section>
      <Survey />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your surveys, installations, subsidy paperwork and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[32px] bg-white p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[22px] bg-[#fff1d6] p-5",
              tocTitle: `${kick} text-[#e06c00]`,
              tocLink: "text-sm text-[#102542]/70 hover:text-[#e06c00] [&>span]:font-bricolage [&>span]:font-bold [&>span]:text-[#e06c00]",
              section: "border-t border-[#102542]/10 py-8 first:border-0 first:pt-0",
              h2: "font-bricolage text-3xl font-extrabold tracking-tight",
              num: "mr-3 text-[#e06c00]",
              p: "mt-4 leading-relaxed text-[#102542]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#102542]/75 before:mt-2 before:size-2.5 before:shrink-0 before:rounded-full before:bg-[#ffb100] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#e06c00]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#e06c00]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
