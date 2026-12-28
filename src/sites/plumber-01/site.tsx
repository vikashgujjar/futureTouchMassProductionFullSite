import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { AlertTriangle, ArrowRight, Check, Clock, MapPin, Phone, Plus, ShieldCheck, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { areas, faq, info, links, p, reviews, services, team, to, type Service } from "./data";

/*
 * FlowRight Plumbing, the website: "Pressure & Valve Tags". The landing page's yellow emergency poster becomes the
 * plant room: galvanised grey, a pressure gauge that reads today's arrival time, every service hung on a brass valve
 * tag, and a pipe that runs between sections with water flowing through it.
 */

const display = "font-barlow-condensed font-bold uppercase tracking-[-0.01em]";
const tag = "text-[11px] font-bold tracking-[0.22em] uppercase";
const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Plant room ───────────────────────── */

/** A pressure gauge reading minutes. */
function Gauge({ value, max = 120, label, className = "" }: { value: number; max?: number; label: string; className?: string }) {
  const angle = -120 + (value / max) * 240;
  return (
    <div className={`relative aspect-square ${className}`} role="img" aria-label={`${label}: ${value} minutes`}>
      <div className="absolute inset-0 rounded-full bg-[linear-gradient(145deg,#f7f9fb,#c9d1da)] p-[5%] shadow-[0_30px_60px_-30px_rgb(11_26_44/0.6),inset_0_2px_0_#fff]">
        <div className="relative size-full rounded-full bg-white shadow-[inset_0_4px_16px_rgb(11_26_44/0.18)]">
          <svg viewBox="0 0 200 200" className="absolute inset-0 size-full">
            <path d="M38 152 A80 80 0 1 1 162 152" fill="none" stroke="#e8edf2" strokeWidth="14" />
            <path d="M38 152 A80 80 0 0 1 60 46" fill="none" stroke="#1fb36b" strokeWidth="14" />
            <path d="M140 46 A80 80 0 0 1 162 152" fill="none" stroke="#ff5a1f" strokeWidth="14" />
            {Array.from({ length: 25 }, (_, i) => {
              const a = ((-120 + i * 10) * Math.PI) / 180;
              const r1 = i % 4 ? 64 : 58;
              return <line key={i} x1={100 + Math.sin(a) * r1} y1={100 - Math.cos(a) * r1} x2={100 + Math.sin(a) * 70} y2={100 - Math.cos(a) * 70} stroke="#0b1a2c" strokeWidth={i % 4 ? 1 : 2} />;
            })}
            {[0, 30, 60, 90, 120].map((m, i) => {
              const a = ((-120 + i * 60) * Math.PI) / 180;
              return <text key={m} x={100 + Math.sin(a) * 46} y={104 - Math.cos(a) * 46} textAnchor="middle" className="fill-[#0b1a2c] text-[11px] font-bold">{m}</text>;
            })}
          </svg>
          <div className="fr-needle absolute inset-0" style={{ "--a": `${angle}deg` } as CSSProperties}>
            <span className="absolute bottom-1/2 left-1/2 h-[38%] w-1.5 -translate-x-1/2 rounded-full bg-[#ff5a1f] shadow" />
          </div>
          <span className="absolute top-1/2 left-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0b1a2c] ring-4 ring-[#c99a3b]" />
          <div className="absolute inset-x-0 bottom-[16%] text-center">
            <p className={`${display} text-4xl leading-none`}>{value} min</p>
            <p className="mt-1 text-[10px] font-bold tracking-[0.2em] text-[#0b1a2c]/55 uppercase">{label}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A horizontal pipe run with flanges and a valve wheel, water flowing through it. */
function PipeRun({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden>
      <div className="relative h-5 overflow-hidden rounded-full bg-[linear-gradient(180deg,#d9e0e7,#9aa7b4_55%,#c7d0d9)]">
        <span className="fr-flow absolute inset-y-[35%] left-0 w-[200%] bg-[repeating-linear-gradient(90deg,#1663ff_0_28px,transparent_28px_56px)] opacity-60" />
      </div>
      {[12, 38, 62, 88].map((x) => (
        <span key={x} className="absolute top-1/2 h-9 w-3 -translate-y-1/2 rounded-sm bg-[linear-gradient(90deg,#8794a1,#d5dce3,#8794a1)]" style={{ left: `${x}%` }} />
      ))}
      <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[5px] border-[#ff5a1f] bg-[#eef1f4]">
        <span className="size-3 rounded-full bg-[#ff5a1f]" />
      </span>
    </div>
  );
}

/** A brass valve tag on a string: every service hangs on one. */
function ValveTag({ s, i = 0 }: { s: Service; i?: number }) {
  return (
    <Link href={to.service(s.slug)} className="group relative block pt-8" style={{ rotate: `${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg` }}>
      <span aria-hidden className="absolute top-0 left-1/2 h-10 w-px -translate-x-1/2 bg-[#0b1a2c]/40" />
      <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(145deg,#e6c27a,#c99a3b_45%,#e3bd6f_70%,#a87c2c)] p-[3px] shadow-[0_24px_40px_-24px_rgb(11_26_44/0.7)] transition duration-500 group-hover:-translate-y-1 group-hover:rotate-0">
        <div className="rounded-[14px] bg-[linear-gradient(145deg,#dcb466,#c4953a)] p-5 text-[#2a1e08]">
          <span aria-hidden className="mx-auto mb-4 block size-4 rounded-full bg-[#eef1f4] shadow-[inset_0_2px_3px_rgb(0_0_0/0.4)]" />
          <div className="flex items-baseline justify-between">
            <span className={`${display} text-3xl`}>{s.tag}</span>
            <span className="text-sm font-bold">from {s.from}</span>
          </div>
          <h3 className={`mt-3 ${display} text-2xl leading-none`}>{s.name}</h3>
          <p className="mt-2 text-sm leading-snug text-[#2a1e08]/75">{s.line}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.15em] uppercase">
            Open valve <ArrowRight className="size-3.5 transition group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="FlowRight Plumbing, home">
      <span className="grid size-10 place-items-center rounded-full border-[3px] border-[#0b1a2c] bg-[#1663ff]">
        <span className="h-1 w-5 rounded-full bg-white" />
      </span>
      <span className={`${display} text-2xl leading-none`}>
        FlowRight
        <span className="block text-[10px] tracking-[0.3em] text-[#0b1a2c]/55">plumbing · pune</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(238_241_244/calc(0.75+var(--sh)*0.23))] shadow-[0_1px_0_rgb(11_26_44/calc(var(--sh)*0.12))] backdrop-blur-lg">
      <div className={`${wrap} flex h-[74px] items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${tag} border-b-2 py-1 transition ${l.key === active ? "border-[#1663ff] text-[#1663ff]" : "border-transparent hover:text-[#1663ff]"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold xl:inline-flex">
            <span className="size-2 animate-pulse rounded-full bg-[#1fb36b]" /> 6 vans on the road
          </span>
          <a href={tel} className="hidden items-center gap-2 rounded-full bg-[#ff5a1f] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0b1a2c] sm:inline-flex">
            <Phone className="size-4" aria-hidden /> {info.phone}
          </a>
          <Menu
            id="fr-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Wrench className="size-5" aria-hidden />}
            buttonClassName="lg:hidden grid size-11 place-items-center rounded-full bg-[#0b1a2c] text-white"
            panelClassName="bg-[#0b1a2c] p-6 text-white"
            top={<span className={`${display} text-2xl`}>FlowRight</span>}
            closeClassName="rounded-full border border-white/30 px-4 py-2 text-sm font-bold"
            linkClassName={`block border-b border-white/10 py-4 text-5xl ${display} transition hover:text-[#ff5a1f]`}
            currentClassName="text-[#ff5a1f]"
            bottom={<a href={tel} className="block rounded-full bg-[#ff5a1f] px-5 py-4 text-center font-bold">24/7 · Call {info.phone}</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b1a2c] text-white">
      <div className={`${wrap} py-16`}>
        <PipeRun className="mb-16 opacity-80" />
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className={`${display} text-5xl leading-[0.9]`}>Burst pipe?<br /><span className="text-[#ff5a1f]">Call now.</span></p>
            <a href={tel} className={`mt-6 inline-flex items-center gap-2 ${display} text-3xl text-[#ffc24a]`}><Phone className="size-6" aria-hidden /> {info.phone}</a>
          </div>
          <div>
            <p className={`${tag} text-[#7fa6ff]`}>Office</p>
            <p className="mt-3 text-sm text-white/70">{info.address}</p>
            <a href={`mailto:${info.email}`} className="mt-2 block text-sm text-white/70 hover:text-white">{info.email}</a>
          </div>
          <div>
            <p className={`${tag} text-[#7fa6ff]`}>Hours</p>
            {info.hours.map(([a, b]) => (
              <p key={a} className="mt-3 text-sm text-white/70"><span className="text-white">{a}</span><br />{b}</p>
            ))}
          </div>
          <nav aria-label="Footer">
            <p className={`${tag} text-[#7fa6ff]`}>Pages</p>
            <ul className="mt-3 grid grid-cols-2 gap-1 text-sm text-white/70">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
                <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-14 border-t border-white/10 pt-6 text-xs text-white/40">© 2026 {info.legalName}. Every technician is a verified FlowRight employee.</p>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#ff5a1f] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

function Cover({ kicker, title, accent, intro, photo }: { kicker: string; title: string; accent: string; intro: string; photo?: Service["photo"] }) {
  return (
    <section className="relative">
      <div className={`${wrap} grid items-center gap-12 pt-14 pb-16 md:pt-20 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-up ${tag} text-[#1663ff]`}>{kicker}</p>
          <h1 className={`mt-5 ${display} text-[clamp(3.4rem,9vw,8.4rem)] leading-[0.84]`}>
            <span className="ld-blur block">{title}</span>
            <span className="ld-blur block text-[#1663ff]" style={d(0.12)}>{accent}</span>
          </h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#0b1a2c]/70" style={d(0.25)}>{intro}</p>
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.15)}>
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/3] rounded-[2rem] border-[6px] border-white shadow-[0_40px_80px_-40px_rgb(11_26_44/0.6)]" />
            <span className="absolute -bottom-5 left-6 rounded-full bg-[#0b1a2c] px-4 py-2 text-xs font-bold text-white">12-month workmanship guarantee</span>
          </div>
        )}
      </div>
    </section>
  );
}

function Heading({ kicker, children, className = "" }: { kicker: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${tag} text-[#1663ff]`}>{kicker}</p>
      <h2 className={`sv-up mt-3 ${display} text-5xl leading-[0.88] md:text-7xl`}>{children}</h2>
    </div>
  );
}

function Tags({ exclude }: { exclude?: string }) {
  return (
    <div className="sv-kids grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.filter((s) => s.slug !== exclude).map((s, i) => (
        <ValveTag key={s.slug} s={s} i={i} />
      ))}
    </div>
  );
}

function Quote({ preset }: { preset?: string }) {
  return (
    <section id="quote" className="relative overflow-hidden bg-[#1663ff] py-24 text-white md:py-28">
      <div aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_79px,rgb(255_255_255/0.07)_79px_80px),repeating-linear-gradient(0deg,transparent_0_79px,rgb(255_255_255/0.07)_79px_80px)]" />
      <div className={`${wrap} relative grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <p className={`sv-fade ${tag} text-white/75`}>Free quote · reply in 15 minutes</p>
          <h2 className={`sv-up mt-3 ${display} text-6xl leading-[0.86] md:text-8xl`}>Tell us what&apos;s leaking.</h2>
          <p className="sv-fade mt-6 max-w-sm text-white/80">Send a photo on WhatsApp after you submit. For anything flooding right now, call instead: it&apos;s faster.</p>
          <a href={tel} className={`sv-fade mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 ${display} text-2xl text-[#0b1a2c]`}><Phone className="size-5 text-[#ff5a1f]" aria-hidden /> {info.phone}</a>
        </div>
        <div className="sv-up rounded-[2rem] bg-white p-6 text-[#0b1a2c] md:p-10 lg:col-span-6 lg:col-start-7">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
              { name: "issue", label: "What's the problem?", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
              { name: "pincode", label: "Pincode", type: "text", required: true, half: true },
              { name: "urgency", label: "How urgent?", type: "select", options: ["Water is leaking now", "Today", "This week", "Just a quote"], required: true },
              { name: "details", label: "Anything else?", type: "textarea", rows: 3 },
            ]}
            submitLabel="Get my free quote"
            successTitle="Got it."
            successMessage="A FlowRight technician will call you within 15 minutes."
            inputClassName="w-full rounded-xl border-2 border-[#0b1a2c]/10 bg-[#eef1f4] px-4 py-3 outline-none transition focus:border-[#1663ff]"
            labelClassName="text-xs font-bold text-[#0b1a2c]/70"
            buttonClassName={`mt-2 w-full rounded-full bg-[#ff5a1f] px-6 py-4 ${display} text-xl text-white transition hover:bg-[#0b1a2c]`}
            successClassName={`py-10 text-center ${display} text-4xl`}
          />
        </div>
      </div>
    </section>
  );
}

function Crew() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Heading kicker="The crew">Uniformed. Verified. <span className="text-[#1663ff]">Ours.</span></Heading>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.n} className="sv-up overflow-hidden rounded-[2rem] bg-white">
              <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/3]" />
              <figcaption className="flex items-end justify-between gap-4 p-6">
                <span>
                  <span className={`block ${display} text-3xl leading-none`}>{m.n}</span>
                  <span className="mt-1 block text-sm text-[#0b1a2c]/60">{m.r}</span>
                </span>
                <span className="rounded-full bg-[#eef1f4] px-3 py-1 text-xs font-bold">{m.y}</span>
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
      <section className="relative">
        <div className={`${wrap} grid items-center gap-12 pt-12 pb-16 lg:grid-cols-12 lg:pt-16`}>
          <div className="lg:col-span-7">
            <p className={`ld-up inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 ${tag}`}>
              <span className="size-2 animate-pulse rounded-full bg-[#ff5a1f]" /> 24/7 across Pune & PCMC
            </p>
            <h1 className={`mt-6 ${display} text-[clamp(3.8rem,10.4vw,10rem)] leading-[0.82]`}>
              <span className="ld-blur block">Water where</span>
              <span className="ld-blur block" style={d(0.1)}>it belongs.</span>
              <span className="ld-blur block text-[#1663ff]" style={d(0.2)}>Nowhere else.</span>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#0b1a2c]/70" style={d(0.3)}>
              Licensed plumbers at your door in under an hour, day or night. Fixed call-out fee, a written quote before we touch a spanner, and a 12-month guarantee on the repair.
            </p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.4)}>
              <a href={tel} className="inline-flex items-center gap-2 rounded-full bg-[#ff5a1f] px-7 py-4 font-bold text-white transition hover:bg-[#0b1a2c]"><Phone className="size-4" aria-hidden /> Call {info.phone}</a>
              <Link href="#quote" className="rounded-full border-2 border-[#0b1a2c] px-7 py-4 font-bold transition hover:bg-[#0b1a2c] hover:text-white">Free quote</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-5" style={d(0.15)}>
            <Gauge value={38} label="Avg. arrival today" className="mx-auto max-w-sm" />
            <div className="mx-auto mt-6 grid max-w-sm grid-cols-3 gap-2 text-center">
              {[["₹299", "call-out fee"], ["12 mo", "guarantee"], ["4.8★", "2,900+ reviews"]].map(([v, k]) => (
                <div key={k} className="rounded-2xl bg-white px-2 py-3">
                  <p className={`${display} text-2xl`}>{v}</p>
                  <p className="text-[10px] font-bold text-[#0b1a2c]/55 uppercase">{k}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PipeRun className={`${wrap} my-4`} />

      <section className="py-24">
        <div className={wrap}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="Pick your valve">What needs fixing?</Heading>
            <Link href={to.services} className="sv-fade inline-flex items-center gap-2 font-bold text-[#1663ff]">All services & prices <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <Tags />
        </div>
      </section>

      <section className="bg-[#0b1a2c] py-24 text-white md:py-28">
        <div className={wrap}>
          <p className={`sv-fade ${tag} text-[#7fa6ff]`}>How a visit works</p>
          <h2 className={`sv-up mt-3 ${display} text-5xl md:text-7xl`}>Call to fixed, in four junctions.</h2>
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4">
            <span aria-hidden className="absolute top-6 right-0 left-0 hidden h-3 overflow-hidden rounded-full bg-white/10 md:block">
              <span className="fr-flow absolute inset-y-0 left-0 w-[200%] bg-[repeating-linear-gradient(90deg,#1663ff_0_28px,transparent_28px_56px)]" />
            </span>
            {[["Call or book", "A real dispatcher answers, 24/7. You get the technician's name and live ETA."], ["Diagnose", "Pressure test, thermal scan or camera, so we fix the cause, not the symptom."], ["Written quote", "The price on WhatsApp before work starts. Approve it, or pay just the call-out."], ["Fix & guarantee", "Work tested, area cleaned, and a 12-month guarantee on your invoice."]].map(([t, b], i) => (
              <li key={t} className="sv-up relative">
                <span className={`relative grid size-14 place-items-center rounded-full border-4 border-[#0b1a2c] bg-[#ff5a1f] ${display} text-2xl`}>{i + 1}</span>
                <p className={`mt-6 ${display} text-3xl`}>{t}</p>
                <p className="mt-2 text-white/65">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Coverage">Every corner of Pune & PCMC.</Heading>
            <p className="sv-fade mt-6 max-w-sm text-[#0b1a2c]/70">Six vans parked across the city through the night, so the nearest one is rarely more than 40 minutes away.</p>
          </div>
          <ul className="sv-kids flex flex-wrap content-start gap-2 lg:col-span-7">
            {areas.map((a) => (
              <li key={a} className="inline-flex items-center gap-2 rounded-full border-2 border-[#0b1a2c]/10 bg-white px-4 py-2 font-semibold">
                <MapPin className="size-3.5 text-[#1663ff]" aria-hidden /> {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Crew />

      <section className="pb-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {reviews.map((r) => (
            <figure key={r.n} className="sv-up rounded-[2rem] border-2 border-[#0b1a2c]/10 bg-white p-7">
              <p className="text-[#ffb400]" aria-label="5 stars">★★★★★</p>
              <blockquote className={`mt-4 ${display} text-3xl leading-[0.95] normal-case`}>“{r.q}”</blockquote>
              <figcaption className="mt-5 text-sm text-[#0b1a2c]/60">{r.n} · {r.a}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Quote />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="About FlowRight" title="One van." accent="Now six." intro="Sanjay Patil started FlowRight in 2011 with a single van and a promise he still makes on every call: the price before the work, and the same fault fixed free if it comes back." photo={p.about} />
      <section className="py-16">
        <div className={`${wrap} grid gap-5 sm:grid-cols-2 lg:grid-cols-4`}>
          {[["2011", "first van on the road"], ["38", "technicians, all employees"], ["61,000+", "jobs completed"], ["< 60 min", "average arrival"]].map(([n, l]) => (
            <div key={l} className="sv-up rounded-[2rem] bg-white p-7">
              <p className={`${display} text-6xl text-[#1663ff]`}>{n}</p>
              <p className="mt-1 font-semibold text-[#0b1a2c]/70">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-16">
        <div className={`${wrap} grid gap-5 md:grid-cols-3`}>
          {[[ShieldCheck, "Price before work", "You see the written quote before anything is opened. If you say no, you pay only the call-out fee."], [Clock, "On time, or ₹200 off", "We give you a 30-minute window. If we're late beyond it, ₹200 comes off the bill."], [Wrench, "Fixed for 12 months", "If the same fault returns within a year, we come back and fix it free."]].map(([Icon, t, b]) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <div key={t as string} className="sv-up rounded-[2rem] bg-[#0b1a2c] p-8 text-white">
                <I className="size-8 text-[#ff5a1f]" aria-hidden />
                <h3 className={`mt-6 ${display} text-4xl`}>{t as string}</h3>
                <p className="mt-3 text-white/70">{b as string}</p>
              </div>
            );
          })}
        </div>
      </section>
      <Crew />
      <Quote />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Services & prices" title="Six valves." accent="Fixed prices." intro="Starting prices for every job we do. The technician confirms the final price in writing before work starts; nothing is added afterwards." />
      <section className="pb-20"><div className={wrap}><Tags /></div></section>
      <section className="pb-24">
        <div className={wrap}>
          <div className="sv-up overflow-hidden rounded-[2rem] bg-white">
            <p className={`border-b border-[#0b1a2c]/10 px-6 py-4 ${tag} text-[#1663ff]`}>Fees, before anything else</p>
            {[["Call-out & diagnosis, 7 am – 10 pm", "₹299"], ["Call-out & diagnosis, 10 pm – 7 am", "₹499"], ["Call-out waived when you approve the repair", "₹0"], ["Overhead tank cleaning, up to 1,000 L", "₹1,499"], ["Camera inspection of a drain line", "₹999"]].map(([k, v]) => (
              <div key={k} className="flex items-baseline gap-4 border-b border-[#0b1a2c]/10 px-6 py-4 last:border-0">
                <span className="font-semibold">{k}</span>
                <span aria-hidden className="mb-1 flex-1 border-b-2 border-dotted border-[#0b1a2c]/15" />
                <span className={`${display} text-2xl`}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Quote />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`${s.tag} · from ${s.from} · ${s.time}`} title={s.name.split(" ")[0]} accent={s.name.split(" ").slice(1).join(" ") || "."} intro={s.lead} photo={s.photo} />
      <section className="pb-20">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-[#0b1a2c]/55">
            <Link href={to.services} className="hover:text-[#1663ff]">Services</Link> / <span className="text-[#0b1a2c]">{s.name}</span>
          </nav>
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="sv-up rounded-[2rem] border-2 border-[#ff5a1f]/30 bg-[#fff4ee] p-8 lg:col-span-5">
              <p className={`flex items-center gap-2 ${tag} text-[#ff5a1f]`}><AlertTriangle className="size-4" aria-hidden /> Call us if you notice</p>
              <ul className="mt-6 space-y-3">
                {s.signs.map((x) => (
                  <li key={x} className="flex gap-3 font-semibold"><span className="mt-2 size-2 shrink-0 rounded-full bg-[#ff5a1f]" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="sv-up rounded-[2rem] bg-white p-8 lg:col-span-7">
              <p className={`${tag} text-[#1663ff]`}>Included</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {s.includes.map((x) => (
                  <li key={x} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 rounded-full bg-[#1fb36b] p-1 text-white" aria-hidden />{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#0b1a2c] py-24 text-white">
        <div className={wrap}>
          <p className={`sv-fade ${tag} text-[#7fa6ff]`}>On the job</p>
          <h2 className={`sv-up mt-3 ${display} text-5xl md:text-7xl`}>Step by step.</h2>
          <ol className="mt-14 space-y-4">
            {s.steps.map(([t, b], i) => (
              <li key={t} className="sv-up grid items-center gap-4 rounded-2xl bg-white/5 p-5 md:grid-cols-[5rem_16rem_1fr]">
                <span className={`${display} text-5xl text-[#ff5a1f]`}>0{i + 1}</span>
                <span className={`${display} text-3xl`}>{t}</span>
                <span className="text-white/70">{b}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <Heading kicker="Asked on site" className="lg:col-span-4">Fair questions.</Heading>
          <Faq name={`fr-${s.slug}`} items={s.faq} className="space-y-3 lg:col-span-7 lg:col-start-6" itemClassName="rounded-2xl bg-white px-6" summaryClassName="py-5 text-lg font-bold" answerClassName="pb-6 leading-relaxed text-[#0b1a2c]/70" icon={<Plus className="size-5 text-[#1663ff]" />} />
        </div>
      </section>
      <section className="pb-24">
        <div className={wrap}>
          <p className={`sv-fade mb-6 ${tag} text-[#1663ff]`}>Other valves</p>
          <Tags exclude={s.slug} />
        </div>
      </section>
      <Quote preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Contact" title="Flooding?" accent="Call, don't type." intro="The phone is answered by a dispatcher, not a menu, 24 hours a day. For quotes and anything that can wait, the form below reaches us within 15 minutes." />
      <section className="pb-20">
        <div className={`${wrap} grid gap-6 lg:grid-cols-12`}>
          <a href={tel} className="sv-up group flex flex-col justify-between rounded-[2rem] bg-[#ff5a1f] p-8 text-white lg:col-span-5">
            <Phone className="size-10" aria-hidden />
            <span>
              <span className={`block ${tag} text-white/80`}>24/7 emergency line</span>
              <span className={`mt-2 block ${display} text-6xl leading-none md:text-7xl`}>{info.phone}</span>
              <span className="mt-3 inline-flex items-center gap-2 font-bold">Tap to call <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
            </span>
          </a>
          <div className="sv-up rounded-[2rem] bg-white p-8 lg:col-span-7">
            <p className={`${tag} text-[#1663ff]`}>While you wait for us</p>
            <ol className="mt-6 space-y-4">
              {[["Shut the main valve", "Usually beside the water meter, or on the outlet pipe of the overhead tank. Turn clockwise."], ["Switch off the geyser and nearby sockets", "At the MCB if water is near any electrical point."], ["Move valuables and rugs", "And put a bucket under the drip; the less water spreads, the less we have to dry."], ["Take a photo", "Send it on WhatsApp to the same number. The technician arrives with the right part."]].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full bg-[#0b1a2c] ${display} text-lg text-white`}>{i + 1}</span>
                  <span><span className="block font-bold">{t}</span><span className="text-sm text-[#0b1a2c]/65">{b}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div className="sv-up rounded-[2rem] bg-white p-8 lg:col-span-12">
            <div className="grid gap-6 md:grid-cols-3">
              <p><span className={`block ${tag} text-[#1663ff]`}>Office</span><span className="mt-2 block font-semibold">{info.address}</span></p>
              <p><span className={`block ${tag} text-[#1663ff]`}>Email</span><a href={`mailto:${info.email}`} className="mt-2 block font-semibold hover:text-[#1663ff]">{info.email}</a></p>
              <p><span className={`block ${tag} text-[#1663ff]`}>Hours</span>{info.hours.map(([a, b]) => <span key={a} className="mt-2 block font-semibold">{a}: {b}</span>)}</p>
            </div>
          </div>
        </div>
      </section>
      <Quote />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title="Straight" accent="answers." intro="Arrival times, prices, payment and our guarantee. Anything else, call us; we pick up." />
      <section className="pb-24">
        <div className={`${wrap} grid gap-6 lg:grid-cols-3`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="sv-up rounded-[2rem] bg-white p-7">
              <p className={`${display} text-5xl text-[#1663ff]`}>V-0{i + 1}</p>
              <h2 className={`mt-1 ${display} text-3xl`}>{k}</h2>
              <Faq name="fr-faq" items={items} className="mt-4" itemClassName="border-b-2 border-[#0b1a2c]/10 last:border-0" summaryClassName="py-4 font-bold" answerClassName="pb-4 text-sm leading-relaxed text-[#0b1a2c]/70" icon={<Plus className="size-4 text-[#1663ff]" />} />
            </div>
          ))}
        </div>
      </section>
      <Quote />
    </Page>
  );
}

function Legal({ current, title, accent, sections }: { current: PageKey; title: string; accent: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} accent={accent} intro={`How ${info.legalName} handles your visits, quotes, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-[1.5rem] bg-white p-6",
            tocTitle: `${tag} text-[#1663ff]`,
            tocLink: "text-sm text-[#0b1a2c]/65 hover:text-[#1663ff] [&>span]:font-bold [&>span]:text-[#1663ff]",
            section: "border-t-2 border-[#0b1a2c]/10 py-10 first:border-0 first:pt-0",
            h2: `${display} text-4xl`,
            num: "mr-3 text-[#ff5a1f]",
            p: "mt-4 leading-relaxed text-[#0b1a2c]/75",
            ul: "mt-4 space-y-2",
            li: "flex gap-3 leading-relaxed text-[#0b1a2c]/75 before:mt-2.5 before:size-2 before:shrink-0 before:rounded-full before:bg-[#1663ff] before:content-['']",
          }}
        />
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
    privacy: () => <Legal current="privacy" title="Privacy" accent="policy" sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title="Terms &" accent="conditions" sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
