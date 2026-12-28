import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Plus, Timer } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { branches, faq, info, links, p, services, team, to, type Service } from "./data";

/*
 * Pit Stop Express, the website: "The Stopwatch". The landing page is a yellow-and-black racing poster with a car
 * lapping a track; the website is a clean timing screen: a stopwatch counting down from 30:00, a menu board where every
 * service is a bar of minutes, a pit sequence timeline, and a live wait board for the three pit lanes.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-inter-tight text-xs font-semibold tracking-[0.2em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Timing ───────────────────────── */

/** A digital clock counting down from 30:00. */
function Countdown({ className = "" }: { className?: string }) {
  return (
    <span className={`ps-count font-unbounded tabular-nums ${className}`} role="timer" aria-label="30 minutes">
      <span aria-hidden className="ps-mm" />:<span aria-hidden className="ps-ss" />
    </span>
  );
}

/** A stopwatch face: half the dial is the 30-minute promise, and the seconds hand sweeps round. */
function Stopwatch() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <svg viewBox="0 0 400 420" className="size-full" aria-hidden>
        <rect x="178" y="0" width="44" height="30" rx="6" fill="#0b0b0b" />
        <rect x="170" y="24" width="60" height="16" rx="4" fill="#0b0b0b" />
        <rect x="292" y="40" width="34" height="22" rx="5" fill="#0b0b0b" transform="rotate(40 309 51)" />
        <circle cx="200" cy="228" r="182" fill="#0b0b0b" />
        <circle cx="200" cy="228" r="166" fill="#f4f3ee" />
        <path d="M200 228 L200 72 A156 156 0 0 1 200 384 Z" fill="#ffd400" />
        {Array.from({ length: 60 }, (_, i) => {
          const a = (i * 6 * Math.PI) / 180;
          const major = i % 5 === 0;
          return <line key={i} x1={200 + (major ? 134 : 144) * Math.sin(a)} y1={228 - (major ? 134 : 144) * Math.cos(a)} x2={200 + 156 * Math.sin(a)} y2={228 - 156 * Math.cos(a)} stroke="#0b0b0b" strokeWidth={major ? 4 : 1.5} />;
        })}
        {[0, 10, 20, 30, 40, 50].map((n) => {
          const a = (n * 6 * Math.PI) / 180;
          return <text key={n} x={200 + 112 * Math.sin(a)} y={236 - 112 * Math.cos(a)} textAnchor="middle" fontSize="20" fontWeight="700" fontFamily="var(--font-unbounded)" fill="#0b0b0b">{n}</text>;
        })}
        <text x="252" y="300" fontSize="11" fontWeight="700" letterSpacing="2" fontFamily="var(--font-inter-tight)" fill="#0b0b0b">THE PROMISE</text>
        <g className="ps-hand"><path d="M200 248 L196 228 L200 84 L204 228 Z" fill="#e5242a" /></g>
        <circle cx="200" cy="228" r="12" fill="#0b0b0b" /><circle cx="200" cy="228" r="4" fill="#e5242a" />
      </svg>
      <div className="absolute top-[63%] left-1/2 -translate-x-1/2 rounded-lg bg-[#0b0b0b] px-4 py-2 text-[#ffd400] shadow-[0_10px_30px_-10px_#000]"><Countdown className="text-3xl font-bold md:text-4xl" /></div>
    </div>
  );
}

/** A dashed lane line that runs along like road markings. */
function Lane({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`ps-lane block h-1.5 bg-[repeating-linear-gradient(90deg,#ffd400_0_56px,transparent_56px_96px)] bg-[length:96px_100%] ${className}`} />;
}

/** The menu board: every service is a bar of minutes out of thirty. */
function Board({ list = services, compact }: { list?: Service[]; compact?: boolean }) {
  return (
    <div className="overflow-clip rounded-[22px] bg-[#0b0b0b] text-white">
      <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-white/10 px-5 py-4 md:grid-cols-[1.3fr_2fr_auto] md:px-8">
        <span className={`${small} text-white/45`}>Service</span>
        <span className={`hidden ${small} text-white/45 md:flex md:justify-between`}><span>0</span><span>10</span><span>20</span><span>30 min</span></span>
        <span className={`${small} text-white/45`}>Price</span>
      </div>
      <ul>
        {list.map((s) => (
          <li key={s.slug} className="sv-up">
            <Link href={to.service(s.slug)} className={`group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 border-b border-white/10 px-5 transition last:border-0 hover:bg-white/5 md:grid-cols-[1.3fr_2fr_auto] md:px-8 ${compact ? "py-4" : "py-6"}`}>
              <span className="font-unbounded text-lg font-semibold transition group-hover:text-[#ffd400] md:text-xl">{s.name}</span>
              <span className="col-span-2 row-start-2 flex items-center gap-3 md:col-span-1 md:row-start-auto">
                <span className="relative h-3 flex-1 rounded-full bg-white/10">
                  <span className="sv-clip-x absolute inset-y-0 left-0 rounded-full bg-[#ffd400]" style={{ width: `${(s.min / 30) * 100}%` }} />
                  <span aria-hidden className="absolute inset-y-[-3px] left-1/3 w-px bg-white/20" /><span aria-hidden className="absolute inset-y-[-3px] left-2/3 w-px bg-white/20" />
                </span>
                <span className="w-16 text-right font-unbounded text-sm text-[#ffd400]">{s.min} min</span>
              </span>
              <span className="flex items-center gap-3 font-unbounded text-lg font-semibold">{s.price}<ArrowUpRight className="hidden size-4 text-white/40 transition group-hover:text-[#ffd400] md:block" aria-hidden /></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A pit sequence along a 0–30 minute track. */
function Sequence({ laps, total = 30 }: { laps: [string, string][]; total?: number }) {
  const at = (t: string) => { const [m, s] = t.split(":").map(Number); return ((m + s / 60) / total) * 100; };
  return (
    <div>
      <div className="relative mx-3 hidden h-24 md:block">
        <span aria-hidden className="absolute top-1/2 right-0 left-0 h-2 -translate-y-1/2 rounded-full bg-[#0b0b0b]/10" />
        <span aria-hidden className="sv-clip-x absolute top-1/2 left-0 h-2 -translate-y-1/2 rounded-full bg-[#0b0b0b]" style={{ width: `${at(laps[laps.length - 1][0])}%` }} />
        {laps.map(([t], i) => (
          <span key={t} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${at(t)}%` }}>
            <span className={`grid size-9 place-items-center rounded-full border-4 border-[#f4f3ee] font-unbounded text-xs font-bold ${i === laps.length - 1 ? "bg-[#18c964] text-white" : "bg-[#ffd400]"}`}>{i + 1}</span>
          </span>
        ))}
      </div>
      <ol className="sv-kids grid gap-3 md:grid-cols-5">
        {laps.map(([t, x], i) => (
          <li key={t} className="rounded-[18px] bg-white p-5">
            <p className="flex items-center gap-2 font-unbounded text-2xl font-bold tabular-nums"><span className={`size-2.5 rounded-full ${i === laps.length - 1 ? "bg-[#18c964]" : "bg-[#ffd400]"}`} />{t}</p>
            <p className="mt-2 text-[#0b0b0b]/65">{x}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The live wait board for the three pit lanes. */
function WaitBoard() {
  return (
    <div className="overflow-hidden rounded-[22px] bg-[#0b0b0b] font-unbounded text-[#ffd400]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 md:px-8">
        <span className="text-xs tracking-[0.2em] text-white/50 uppercase">Pit lanes · wait now</span>
        <span className="flex items-center gap-2 text-xs text-[#18c964]"><i className="ps-blink size-2 rounded-full bg-[#18c964]" />Live</span>
      </div>
      {branches.map((b) => (
        <a key={b.n} href={b.map} className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-white/10 px-5 py-5 last:border-0 hover:bg-white/5 md:grid-cols-[1.4fr_1.6fr_auto_auto] md:px-8">
          <span className="text-lg font-semibold text-white md:text-2xl">{b.n}</span>
          <span className="hidden font-inter-tight text-sm text-white/55 md:block">{b.a} · {b.h}</span>
          <span className="hidden gap-1 md:flex" aria-label={`${b.lanes} lanes`}>{Array.from({ length: b.lanes }, (_, i) => <i key={i} className={`h-6 w-2 rounded-sm ${i === 0 ? "bg-[#ffd400]" : "bg-white/25"}`} />)}</span>
          <span className="rounded-md bg-white/5 px-3 py-2 text-right text-xl font-bold tabular-nums md:text-3xl">{String(b.wait).padStart(2, "0")}<span className="ml-1 text-xs text-white/50">min</span></span>
        </a>
      ))}
      <p className="px-5 py-3 font-inter-tight text-xs text-white/40 md:px-8">A typical weekday evening. Booked bays skip the wait.</p>
    </div>
  );
}

function Title({ kicker, children, className = "", light }: { kicker: string; children: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      <p className={`sv-fade inline-flex items-center gap-2 rounded-full ${light ? "bg-white/10 text-[#ffd400]" : "bg-[#0b0b0b] text-[#ffd400]"} px-3 py-1.5 ${small} !text-[10px]`}><Timer className="size-3.5" aria-hidden />{kicker}</p>
      <h2 className="sv-up mt-5 font-unbounded text-4xl leading-[1] font-bold tracking-[-0.04em] md:text-6xl">{children}</h2>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Pit Stop Express, home">
      <span aria-hidden className="relative grid size-10 place-items-center rounded-full bg-[#ffd400]">
        <span className="absolute top-1.5 h-2 w-0.5 bg-[#0b0b0b]" />
        <span className="size-6 rounded-full border-[3px] border-[#0b0b0b]" />
        <span className="ps-hand-sm absolute h-2.5 w-0.5 origin-bottom -translate-y-1 bg-[#e5242a]" />
      </span>
      <span className={`font-unbounded text-lg leading-[0.95] font-bold tracking-[-0.03em] ${light ? "text-white" : ""}`}>Pit Stop<br /><span className="text-[#c9a600]">Express</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(244_243_238/calc(0.7+var(--sh)*0.28))] shadow-[0_1px_0_rgb(11_11_11/calc(var(--sh)*0.1))] backdrop-blur-lg">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-[#0b0b0b]/5 p-1 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${l.key === active ? "bg-[#0b0b0b] text-[#ffd400]" : "hover:bg-white"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#bay`} className="hidden items-center gap-3 rounded-full bg-[#ffd400] py-2 pr-2 pl-5 text-sm font-bold transition hover:bg-[#0b0b0b] hover:text-[#ffd400] sm:inline-flex">Book a bay <span className="rounded-full bg-[#0b0b0b] px-2.5 py-1.5 font-unbounded text-[11px] text-[#ffd400]">30:00</span></Link>
            <Menu
              id="ps-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5"><i className="block h-0.5 w-5 bg-current" /><i className="block h-0.5 w-3 bg-current" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#0b0b0b] text-[#ffd400]"
              panelClassName="bg-[#ffd400] p-6 text-[#0b0b0b]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#0b0b0b] px-5 py-3 text-sm font-semibold text-[#ffd400]"
              linkClassName="block border-b border-[#0b0b0b]/15 py-4 font-unbounded text-4xl font-bold tracking-[-0.04em]"
              currentClassName="underline decoration-4 underline-offset-8"
              bottom={<a href={tel} className="block rounded-full bg-[#0b0b0b] py-4 text-center font-semibold text-[#ffd400]">Helpline 86550 30030</a>}
            />
          </div>
        </div>
      </div>
      <Lane className="opacity-[var(--sh)]" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b0b0b] text-white">
      <Lane />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-8 font-unbounded text-4xl leading-[1] font-bold tracking-[-0.04em]">In. Out.<br /><span className="text-[#ffd400]">Back on the road.</span></p>
          <p className="mt-5 text-sm text-white/50">Over 30 minutes on any menu service? That service is on us.</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#ffd400]`}>Pit lanes</p>
          <ul className="mt-4 space-y-3">{branches.map((b) => <li key={b.n}><p className="font-semibold">{b.n}</p><p className="text-sm text-white/55">{b.a} · {b.h}</p></li>)}</ul>
          <p className="mt-5 text-sm text-white/70">Helpline <a href={tel} className="text-white hover:text-[#ffd400]">86550 30030</a> · <a href={`mailto:${info.email}`} className="hover:text-[#ffd400]">{info.email}</a></p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#ffd400]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#ffd400]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/40`}>© 2026 {info.legalName} · Mumbai, Thane & Navi Mumbai</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#ffd400] focus:px-4 focus:py-2">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, stamp, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; stamp?: string; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-10 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3 py-1.5 ${small} !text-[10px] text-[#ffd400]`}><Timer className="size-3.5" aria-hidden />{kicker}</p>
          <h1 className="ld-blur mt-6 font-unbounded text-[clamp(2.6rem,7vw,6.2rem)] leading-[0.98] font-bold tracking-[-0.05em]" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#0b0b0b]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/3] rounded-[28px]" />
            {stamp && <span className="absolute -top-5 -right-3 grid size-28 rotate-12 place-items-center rounded-full bg-[#ffd400] text-center font-unbounded text-2xl leading-none font-bold shadow-[0_14px_30px_-12px_#0008] md:-right-6">{stamp}</span>}
          </div>
        )}
      </div>
    </section>
  );
}

function Promise() {
  return (
    <section className="bg-[#0b0b0b] py-20 text-white md:py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <div>
          <Title kicker="The promise" light>Over 30 minutes?<br /><span className="text-[#ffd400]">It&apos;s on us.</span></Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-white/65">If a menu service runs past 30 minutes from when your car reaches the bay, that service is free. We&apos;ve paid out 41 times in 18,000 visits, and we&apos;re still proud of that number.</p>
        </div>
        <div className="sv-up grid grid-cols-2 gap-3">
          {[["18,000", "Visits on the clock"], ["41", "Times we paid out"], ["99.8%", "Under 30 minutes"], ["3", "Pit lanes, 7 days"]].map(([n, l], i) => (
            <div key={l} className={`rounded-[22px] p-6 ${i === 1 ? "bg-[#ffd400] text-[#0b0b0b]" : "bg-white/[0.06]"}`}>
              <p className="font-unbounded text-4xl font-bold tracking-[-0.04em] md:text-5xl">{n}</p>
              <p className={`mt-2 text-sm ${i === 1 ? "text-[#0b0b0b]/70" : "text-white/55"}`}>{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookBay({ preset }: { preset?: string }) {
  return (
    <section id="bay" className="py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title kicker="Skip the queue">Book a bay.</Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-[#0b0b0b]/65">Walk-ins are always welcome, but booked bays go first. Show the SMS at the pit lane entrance and roll straight in.</p>
          <div className="sv-up mt-10 inline-flex items-center gap-4 rounded-[22px] bg-[#0b0b0b] px-6 py-5 text-[#ffd400]"><Countdown className="text-5xl font-bold" /><span className="font-inter-tight text-sm text-white/60">starts when<br />you reach the bay</span></div>
        </div>
        <div className="sv-up relative overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_40px_80px_-50px_#0008] md:p-10 lg:col-span-7">
          <span aria-hidden className="absolute top-0 right-0 left-0 h-3 bg-[conic-gradient(#0b0b0b_25%,#fff_0_50%,#0b0b0b_0_75%,#fff_0)] bg-[length:24px_24px]" />
          <ContactForm
            className="mt-4"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
              { name: "branch", label: "Pit lane", type: "select", options: branches.map((b) => b.n), required: true, half: true },
              { name: "time", label: "Arrival time", type: "time", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
              { name: "car", label: "Car model", type: "text", required: true, half: true },
            ]}
            submitLabel="Reserve my bay"
            successTitle="Bay reserved."
            successMessage="Show this SMS at the pit lane entry and roll straight in."
            labelClassName={`${small} !text-[10px] text-[#0b0b0b]/55`}
            inputClassName="rounded-xl border-2 border-[#0b0b0b]/10 bg-[#f4f3ee] px-4 py-3.5 font-semibold focus:border-[#0b0b0b]"
            buttonClassName="mt-2 w-full rounded-full bg-[#ffd400] py-4 font-unbounded font-bold transition hover:bg-[#0b0b0b] hover:text-[#ffd400]"
            successClassName="font-unbounded"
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
      <section className={`${wrap} grid items-center gap-10 pt-10 pb-16 lg:min-h-[calc(100svh-82px)] lg:grid-cols-12`}>
        <div className="lg:col-span-7">
          <p className={`ld-fade inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3 py-1.5 ${small} !text-[10px] text-[#ffd400]`}><i className="ps-blink size-2 rounded-full bg-[#18c964]" />3 pit lanes open now · no appointment needed</p>
          <h1 className="mt-6 font-unbounded text-[clamp(3rem,8.6vw,8rem)] leading-[0.92] font-bold tracking-[-0.06em]">
            <span className="ld-up block" style={d(0.05)}>Half an hour.</span>
            <span className="ld-up block" style={d(0.15)}><span className="bg-[#ffd400] px-2 [box-decoration-break:clone]">Flat.</span></span>
          </h1>
          <p className="ld-up mt-8 max-w-xl text-lg text-[#0b0b0b]/70" style={d(0.3)}>Oil change, battery, tyres, wipers and AC gas. Drive in without an appointment, drive out in thirty minutes, or the service is on us.</p>
          <div className="ld-up mt-10 flex flex-wrap gap-3" style={d(0.4)}>
            <Link href={`${to.contact}#bay`} className="inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-7 py-4 font-semibold text-[#ffd400] transition hover:bg-[#ffd400] hover:text-[#0b0b0b]">Book a bay <ArrowRight className="size-4" aria-hidden /></Link>
            <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#0b0b0b] px-7 py-4 font-semibold transition hover:bg-white">See the menu</Link>
          </div>
        </div>
        <div className="ld-scale lg:col-span-5" style={d(0.1)}><Stopwatch /></div>
      </section>
      <Lane />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <Title kicker="The menu">Every job,<br />on the clock.</Title>
            <p className="sv-fade max-w-md text-lg text-[#0b0b0b]/65 md:justify-self-end">Each bar is the time the job takes, out of the thirty we promise. Add a wash to anything; it runs alongside.</p>
          </div>
          <div className="mt-12"><Board /></div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Title kicker="Pit sequence">Your thirty minutes,<br />split by split.</Title>
          <div className="mt-12"><Sequence laps={[["0:00", "Drive in; crew greets you at the window"], ["2:00", "Free 21-point check starts"], ["5:00", "Service starts, oil from a sealed can"], ["24:00", "Quality check and road-ready"], ["28:00", "Keys back, report on WhatsApp"]]} /></div>
        </div>
      </section>

      <Promise />

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Title kicker="Pit lanes">Three lanes.<br />Seven days.</Title>
            <p className="sv-fade mt-6 text-lg text-[#0b0b0b]/65">Andheri, Thane and Navi Mumbai. Each lane shows its wait at the entrance before you join the queue.</p>
          </div>
          <div className="sv-up lg:col-span-8"><WaitBoard /></div>
        </div>
      </section>

      <section className="pb-8">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {[p.tall, p.about, p.gallery[4]].map((ph, i) => (
            <div key={i} className="sv-up relative overflow-hidden rounded-[28px]">
              <Photo photo={ph} sizes="(min-width:768px) 32vw, 92vw" frameClassName="aspect-[4/5]" className="transition duration-700 hover:scale-105" />
              <span className="absolute top-4 left-4 rounded-full bg-[#0b0b0b] px-3 py-2 font-unbounded text-sm text-[#ffd400] tabular-nums">{["02:00", "12:00", "25:00"][i]}</span>
            </div>
          ))}
        </div>
      </section>

      <BookBay />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="How we're fast" title={<>Fast is a <span className="bg-[#ffd400] px-2">system.</span></>} intro="Pit Stop Express was built around one question: why does a 20-minute job take a whole morning at most workshops? The answer was never the spanners. It was the waiting, so we designed it out." photo={p.about} stamp="30:00" />
      <section className="py-16 md:py-24">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {[["No queue for parts", "Every lane stocks the oils, filters, batteries and bulbs for the 40 most common cars in Mumbai."], ["Two-person crews", "One under the bonnet, one on the check, so the 21 points happen while the oil drains."], ["The clock on the wall", "Every bay has a timer you can see. We're accountable to it, and so are you."]].map(([t, x], i) => (
            <div key={t} className={`sv-up rounded-[28px] p-8 ${i === 1 ? "bg-[#ffd400]" : "bg-white"}`}>
              <p className="font-unbounded text-5xl font-bold text-[#0b0b0b]/15">0{i + 1}</p>
              <p className="mt-8 font-unbounded text-2xl font-bold tracking-[-0.03em]">{t}</p>
              <p className="mt-3 text-[#0b0b0b]/70">{x}</p>
            </div>
          ))}
        </div>
      </section>
      <Promise />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Title kicker="Crew chiefs">On the clock<br />with you.</Title></div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {team.map((m, i) => (
              <figure key={m.n} className="sv-up overflow-hidden rounded-[28px] bg-white">
                <div className="relative"><Photo photo={m.photo} sizes="(min-width:1024px) 30vw, 92vw" frameClassName="aspect-[4/5]" /><span className="absolute top-4 left-4 rounded-full bg-[#ffd400] px-3 py-1.5 font-unbounded text-xs font-bold">Crew {String(i + 7).padStart(2, "0")}</span></div>
                <figcaption className="p-6"><p className="font-unbounded text-xl font-bold">{m.n}</p><p className="mt-1 text-[#0b0b0b]/60">{m.r}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-8"><div className={wrap}><WaitBoard /></div></section>
      <BookBay />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The menu" title={<>Six jobs. <span className="bg-[#ffd400] px-2">All under 30.</span></>} intro="Prices include labour and parts for most hatchbacks and sedans. Anything else the 21-point check finds is quoted, never done without your yes." />
      <section className="pb-16"><div className={wrap}><Board /></div></section>
      <section className="pb-20 md:pb-28">
        <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s) => (
            <Link key={s.slug} href={to.service(s.slug)} className="group sv-up overflow-hidden rounded-[28px] bg-white">
              <div className="relative overflow-hidden"><Photo photo={s.photo} sizes="(min-width:1024px) 30vw, 92vw" frameClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" /><span className="absolute top-4 right-4 rounded-full bg-[#0b0b0b] px-3 py-2 font-unbounded text-sm text-[#ffd400]">{s.min} min</span></div>
              <div className="p-6">
                <p className="font-unbounded text-xl font-bold">{s.name}</p>
                <p className="mt-2 text-[#0b0b0b]/60">{s.line}</p>
                <p className="mt-5 flex items-center justify-between font-unbounded font-bold">{s.price}<ArrowUpRight className="size-5 transition group-hover:rotate-45" aria-hidden /></p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Promise />
      <BookBay />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`${s.min} minutes · ${s.price}`} title={s.name} intro={s.lead} photo={s.photo} stamp={`${s.min}:00`}>
        <Link href="#bay" className="ld-up mt-8 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-7 py-4 font-semibold text-[#ffd400] transition hover:bg-[#ffd400] hover:text-[#0b0b0b]" style={d(0.3)}>Book this service <ArrowRight className="size-4" aria-hidden /></Link>
      </Cover>
      <Lane />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Title kicker="Split times">{s.min} minutes, split by split.</Title>
          <div className="mt-12"><Sequence laps={s.laps} total={Math.max(s.min, 10)} /></div>
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div className="sv-up rounded-[28px] bg-[#ffd400] p-8 md:p-10">
            <p className="font-unbounded text-2xl font-bold">Included</p>
            <ul className="mt-6 space-y-3">{s.includes.map((x) => <li key={x} className="flex items-center gap-3 border-b border-[#0b0b0b]/15 pb-3 text-lg font-medium"><span className="size-2.5 rounded-full bg-[#0b0b0b]" />{x}</li>)}</ul>
          </div>
          <div>
            <Title kicker="Quick Qs">Good to know.</Title>
            <Faq name={`ps-${s.slug}`} items={s.faq} className="mt-8 space-y-3" itemClassName="rounded-[20px] bg-white px-6" summaryClassName="py-5 font-unbounded text-base font-bold" answerClassName="pb-5 text-[#0b0b0b]/65" icon={<Plus className="size-5" />} />
          </div>
        </div>
      </section>
      <section className="pb-8">
        <div className={wrap}>
          <p className={`sv-fade ${small} text-[#0b0b0b]/55`}>Also on the menu</p>
          <div className="mt-6"><Board list={services.filter((o) => o.slug !== s.slug)} compact /></div>
        </div>
      </section>
      <BookBay preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Pit lanes" title={<>Pick a lane. <span className="bg-[#ffd400] px-2">Pull in.</span></>} intro="Three branches across Mumbai, Thane and Navi Mumbai, open seven days a week. No appointment needed; booked bays go first." />
      <section className="pb-16"><div className={wrap}><WaitBoard /></div></section>
      <section className="pb-8">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {branches.map((b, i) => (
            <a key={b.n} href={b.map} className="group sv-up overflow-hidden rounded-[28px] bg-white">
              <Photo photo={[p.about, p.cta, p.gallery[2]][i]} sizes="(min-width:768px) 30vw, 92vw" frameClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" />
              <div className="p-6">
                <p className="font-unbounded text-xl font-bold">{b.n}</p>
                <p className="mt-2 text-[#0b0b0b]/60">{b.a}</p>
                <p className="mt-4 flex items-center justify-between text-sm font-semibold">{b.h}<span className="inline-flex items-center gap-1 text-[#0b0b0b]/60 group-hover:text-[#0b0b0b]">Directions <ArrowUpRight className="size-4" aria-hidden /></span></p>
              </div>
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-4 grid gap-4 md:grid-cols-2`}>
          <a href={tel} className="sv-up rounded-[28px] bg-[#0b0b0b] p-7 text-white transition hover:bg-[#1c1c1c]"><p className={`${small} text-white/50`}>Helpline</p><p className="mt-3 font-unbounded text-3xl font-bold text-[#ffd400]">86550 30030</p></a>
          <a href={`mailto:${info.email}`} className="sv-up rounded-[28px] bg-[#ffd400] p-7 transition hover:bg-[#ffdf3d]"><p className={`${small} text-[#0b0b0b]/55`}>Email</p><p className="mt-3 font-unbounded text-2xl font-bold break-all">{info.email}</p></a>
        </div>
      </section>
      <BookBay />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Quick Qs" title={<>Quick answers, <span className="bg-[#ffd400] px-2">obviously.</span></>} intro="About the 30-minute promise, walk-ins and bookings, parts and payment." />
      <section className="pb-20">
        <div className={`${wrap} space-y-12`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="grid gap-6 lg:grid-cols-12">
              <h2 className="sv-up font-unbounded text-3xl font-bold tracking-[-0.03em] lg:col-span-4"><span className="mr-3 rounded-full bg-[#ffd400] px-3 py-1 text-base tabular-nums">0{i + 1}:00</span><br className="hidden lg:block" />{k}</h2>
              <Faq name="ps-faq" items={items} className="space-y-3 lg:col-span-8" itemClassName="rounded-[20px] bg-white px-6" summaryClassName="py-5 font-unbounded text-base font-bold md:text-lg" answerClassName="pb-5 text-lg text-[#0b0b0b]/65" icon={<Plus className="size-5" />} />
            </div>
          ))}
        </div>
      </section>
      <BookBay />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, vehicles, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[28px] bg-white p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[20px] bg-[#0b0b0b] p-5 text-white",
              tocTitle: `${small} text-[#ffd400]`,
              tocLink: "text-sm text-white/70 hover:text-[#ffd400] [&>span]:font-unbounded [&>span]:text-[#ffd400]",
              section: "border-t border-[#0b0b0b]/10 py-8 first:border-0 first:pt-0",
              h2: "font-unbounded text-2xl font-bold tracking-[-0.03em]",
              num: "mr-3 rounded-full bg-[#ffd400] px-2 py-0.5",
              p: "mt-4 leading-relaxed text-[#0b0b0b]/70",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#0b0b0b]/70 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#ffd400] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="bg-[#ffd400] px-2">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="bg-[#ffd400] px-2">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
