import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Plus, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { brands, faq, info, links, p, pack, plans, services, team, to, type Service } from "./data";

/*
 * EV Care Hub, the website: "Charge State". The landing page is bright mint with a road line; the website is the
 * battery lab at night: a pack whose sixteen modules light up one by one, a charge readout that climbs to its state of
 * health, current flowing along circuit traces between sections, and plans drawn as charge levels.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const mono = "font-plex-mono text-[11px] tracking-[0.14em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const L = "#b6ff3b";

/* ───────────────────────── Electrics ───────────────────────── */

/** A battery pack of sixteen modules that light up in turn; the weakest one glows amber. */
function Pack({ label = "Nexon EV · 40.5 kWh" }: { label?: string }) {
  const low = Math.min(...pack);
  return (
    <div className="relative">
      <div className="relative rounded-[28px] border border-white/10 bg-[#0b1a14] p-4 shadow-[0_0_80px_-20px_rgb(182_255_59/0.35)] md:p-6">
        <span aria-hidden className="absolute top-1/2 -right-3 h-16 w-3 -translate-y-1/2 rounded-r-lg bg-[#1a2e25]" />
        <div className="flex items-center justify-between">
          <span className={`${mono} text-white/50`}>{label}</span>
          <span className={`flex items-center gap-1.5 ${mono} text-[#b6ff3b]`}><Zap className="size-3.5" aria-hidden />Module voltages</span>
        </div>
        <ol className="mt-5 grid grid-cols-4 gap-2">
          {pack.map((v, i) => (
            <li key={i} className="relative overflow-hidden rounded-[10px] border border-white/10 bg-[#07110d] p-2.5" title={`Module ${i + 1}: ${v.toFixed(2)} V`}>
              <span aria-hidden className={`ev-cell absolute inset-0 origin-bottom ${v === low ? "bg-[linear-gradient(0deg,rgb(255_190_60/0.45),rgb(255_190_60/0.08))]" : "bg-[linear-gradient(0deg,rgb(182_255_59/0.4),rgb(182_255_59/0.05))]"}`} style={{ animationDelay: `${0.3 + i * 0.08}s` }} />
              <span className="relative block font-plex-mono text-[10px] text-white/45">M{String(i + 1).padStart(2, "0")}</span>
              <span className={`relative mt-3 block font-plex-mono text-sm font-medium md:text-base ${v === low ? "text-[#ffbe3c]" : "text-white"}`}>{v.toFixed(2)}</span>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <span className={`${mono} text-white/50`}>Spread {Math.round((Math.max(...pack) - low) * 1000)} mV · M14 watch</span>
          <span className="rounded-full bg-[#b6ff3b] px-3 py-1 font-plex-mono text-[11px] font-medium text-[#07110d]">HEALTHY · SoH 96%</span>
        </div>
      </div>
    </div>
  );
}

/** A charge readout that climbs to a percentage. */
function Charge({ to: end = 96, label = "State of health" }: { to?: number; label?: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-14 w-32 rounded-[10px] border-2 border-white/70 p-1 md:w-40">
        <span aria-hidden className="absolute top-1/2 -right-2 h-5 w-1.5 -translate-y-1/2 rounded-r bg-white/70" />
        <span className="ev-fill block h-full rounded-[6px] bg-[linear-gradient(90deg,#3be8ff,#b6ff3b)]" style={{ "--w": `${end}%` } as CSSProperties} />
      </div>
      <div>
        <p className="font-jakarta text-4xl leading-none font-extrabold tabular-nums"><span className="ev-pct" style={{ "--to": end } as CSSProperties} aria-hidden /><span className="sr-only">{end}</span>%</p>
        <p className={`mt-1 ${mono} text-white/50`}>{label}</p>
      </div>
    </div>
  );
}

/** A circuit trace with current running along it. */
function Trace({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className={`h-10 w-full ${className}`} aria-hidden>
      <path d="M0 30 H300 L330 8 H620 L650 52 H900 L930 30 H1200" fill="none" stroke="#ffffff" strokeOpacity=".1" strokeWidth="2" />
      <path className="ev-flow" d="M0 30 H300 L330 8 H620 L650 52 H900 L930 30 H1200" fill="none" stroke={L} strokeWidth="2.5" strokeDasharray="60 340" strokeLinecap="round" />
    </svg>
  );
}

/** Charge level bars, used for plans. */
function Level({ n }: { n: number }) {
  return (
    <span aria-hidden className="relative flex h-9 w-16 gap-1 rounded-md border-2 border-current p-1">
      <span className="absolute top-1/2 -right-1.5 h-3 w-1 -translate-y-1/2 rounded-r bg-current" />
      {[0, 1, 2].map((i) => <i key={i} className={`flex-1 rounded-sm ${i < n ? "bg-[#b6ff3b]" : "bg-white/10"}`} />)}
    </span>
  );
}

function Title({ kicker, children, className = "" }: { kicker: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade flex items-center gap-2 ${mono} text-[#b6ff3b]`}><i className="ev-blink size-1.5 rounded-full bg-[#b6ff3b]" />{kicker}</p>
      <h2 className="sv-up mt-4 font-jakarta text-4xl leading-[1] font-extrabold tracking-[-0.04em] md:text-6xl">{children}</h2>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="EV Care Hub, home">
      <span aria-hidden className="grid size-10 place-items-center rounded-xl bg-[#b6ff3b] text-[#07110d]"><Zap className="size-5" fill="currentColor" /></span>
      <span className="font-jakarta text-xl font-extrabold tracking-[-0.03em]">EV Care<span className="text-[#b6ff3b]">Hub</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-white/[calc(0.04+var(--sh)*0.06)] bg-[rgb(7_17_13/calc(0.5+var(--sh)*0.45))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[74px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative rounded-lg px-4 py-2.5 text-sm font-semibold transition ${l.key === active ? "text-[#b6ff3b]" : "text-white/75 hover:text-white"}`}>
                {l.label}
                {l.key === active && <span aria-hidden className="absolute right-4 bottom-1 left-4 h-0.5 rounded-full bg-[#b6ff3b] shadow-[0_0_10px_#b6ff3b]" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#check`} className="hidden items-center gap-2 rounded-xl bg-[#b6ff3b] px-5 py-3 text-sm font-bold text-[#07110d] shadow-[0_0_30px_-6px_#b6ff3b] transition hover:bg-white sm:inline-flex"><Zap className="size-4" aria-hidden />Book a health check</Link>
            <Menu
              id="ev-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5"><i className="block h-0.5 w-5 bg-current" /><i className="block h-0.5 w-5 bg-[#b6ff3b]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-xl border border-white/15"
              panelClassName="bg-[#07110d] p-6 text-[#e8f3ee]"
              top={<Logo />}
              closeClassName={`rounded-xl border border-white/20 px-4 py-2.5 ${mono}`}
              linkClassName="block border-b border-white/10 py-4 font-jakarta text-4xl font-extrabold tracking-[-0.04em] transition hover:text-[#b6ff3b]"
              currentClassName="text-[#b6ff3b]"
              bottom={<a href={tel} className="block rounded-xl bg-[#b6ff3b] py-4 text-center font-bold text-[#07110d]">Call 020 6711 2200</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050c09]">
      <Trace />
      <div className={`${wrap} grid gap-12 py-14 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 font-jakarta text-3xl leading-tight font-extrabold tracking-[-0.03em]">Fewer moving parts.<br /><span className="text-[#b6ff3b]">More expertise.</span></p>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/55"><Zap className="size-4 text-[#b6ff3b]" aria-hidden />A 100% solar-powered workshop in Baner.</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${mono} text-white/45`}>Workshop</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#b6ff3b]">020 6711 2200</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#b6ff3b]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${mono} text-white/45`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#b6ff3b]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 font-plex-mono text-[11px] text-white/40`}>© 2026 {info.legalName} · Baner, Pune · Independent workshop, not affiliated with any manufacturer</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-lg focus:bg-[#b6ff3b] focus:px-4 focus:py-2 focus:text-[#07110d]">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, side, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; side?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-clip">
      <span aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_0%,rgb(59_232_255/0.12),transparent),radial-gradient(50%_50%_at_10%_100%,rgb(182_255_59/0.08),transparent)]" />
      <div className={`${wrap} relative grid items-center gap-12 pt-14 pb-16 md:pt-20 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade flex items-center gap-2 ${mono} text-[#b6ff3b]`}><i className="ev-blink size-1.5 rounded-full bg-[#b6ff3b]" />{kicker}</p>
          <h1 className="ld-blur mt-5 font-jakarta text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.96] font-extrabold tracking-[-0.05em]" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-white/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[28px]" />
            <span aria-hidden className="absolute inset-0 rounded-[28px] ring-1 ring-white/15 ring-inset" />
            {side && <div className="absolute -bottom-6 -left-4 rounded-[20px] border border-white/10 bg-[#0b1a14]/90 p-4 backdrop-blur md:-left-10">{side}</div>}
          </div>
        )}
      </div>
      <Trace />
    </section>
  );
}

function Modules({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {list.map((s) => (
        <Link key={s.slug} href={to.service(s.slug)} className="group relative flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#0b1a14] p-5 transition hover:border-[#b6ff3b]/60 hover:shadow-[0_0_40px_-10px_rgb(182_255_59/0.4)]">
          <span className="flex items-center justify-between"><span className="rounded-md bg-white/5 px-2 py-1 font-plex-mono text-[10px] text-[#b6ff3b]">{s.code}</span><ArrowUpRight className="size-4 text-white/40 transition group-hover:rotate-45 group-hover:text-[#b6ff3b]" aria-hidden /></span>
          <div className="mt-6 overflow-hidden rounded-[14px]"><Photo photo={s.photo} sizes="(min-width:1024px) 18vw, 90vw" frameClassName="aspect-[4/3]" className="saturate-50 transition duration-700 group-hover:scale-105 group-hover:saturate-100" /></div>
          <p className="mt-5 font-jakarta text-xl leading-tight font-extrabold tracking-[-0.02em]">{s.name}</p>
          <p className="mt-2 flex-1 text-sm text-white/55">{s.line}</p>
          <p className={`mt-5 flex justify-between ${mono} text-white/60`}><span>{s.price}</span><span>{s.time}</span></p>
        </Link>
      ))}
    </div>
  );
}

function Plans() {
  return (
    <section className="py-20 md:py-28">
      <div className={wrap}>
        <Title kicker="Care plans">Pick your charge.</Title>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {plans.map((pl, i) => (
            <div key={pl.n} className={`sv-up rounded-[26px] border p-7 ${i === 1 ? "border-[#b6ff3b]/60 bg-[#b6ff3b]/[0.06] shadow-[0_0_60px_-20px_rgb(182_255_59/0.5)]" : "border-white/10 bg-[#0b1a14]"}`}>
              <div className="flex items-center justify-between"><p className="font-jakarta text-2xl font-extrabold">{pl.n}</p><Level n={i + 1} /></div>
              <p className="mt-6 font-jakarta text-4xl font-extrabold tracking-[-0.03em] text-[#b6ff3b]">{pl.price}</p>
              <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">{pl.f.map((x) => <li key={x} className="flex items-center gap-3 text-white/75"><Zap className="size-4 shrink-0 text-[#b6ff3b]" aria-hidden />{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Flow({ steps, title = "From plug-in to report." }: { steps: [string, string][]; title?: string }) {
  return (
    <section className="border-y border-white/10 bg-[#050c09] py-20 md:py-28">
      <div className={wrap}>
        <Title kicker="The process">{title}</Title>
        <ol className="relative mt-14 grid gap-4 md:grid-cols-4">
          <span aria-hidden className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 overflow-clip bg-white/10 md:block"><span className="ev-current block h-full w-1/4 bg-[linear-gradient(90deg,transparent,#b6ff3b,transparent)]" /></span>
          {steps.map(([t, x], i) => (
            <li key={t} className="sv-up relative text-center">
              <span className="relative mx-auto grid size-14 place-items-center rounded-full border-2 border-[#b6ff3b] bg-[#07110d] font-plex-mono text-sm text-[#b6ff3b] shadow-[0_0_20px_-4px_#b6ff3b]">0{i + 1}</span>
              <p className="mt-5 font-jakarta text-xl font-extrabold">{t}</p>
              <p className="mx-auto mt-2 max-w-60 text-white/60">{x}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="check" className="py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title kicker="Book">Plug in with us.</Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-white/65">An EV health check is ₹1,499, takes 90 minutes and includes the full battery report. We&apos;ll send a confirmation and a pre-visit checklist by SMS.</p>
          <div className="sv-up mt-10"><Charge /></div>
        </div>
        <div className="sv-up rounded-[28px] border border-white/10 bg-[#0b1a14] p-6 md:p-10 lg:col-span-7">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "model", label: "EV model", type: "select", options: ["Tata Nexon EV", "Tata Punch EV", "MG ZS EV", "MG Windsor", "Hyundai Ioniq 5", "Kia EV6", "BYD Atto 3", "Mahindra XUV400", "Other"], required: true, half: true },
              { name: "date", label: "Date", type: "date", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true },
              { name: "notes", label: "Range, warnings or anything odd?", type: "textarea", rows: 3 },
            ]}
            submitLabel="Book now"
            successTitle="Booked."
            successMessage="We'll send a confirmation and pre-visit checklist by SMS."
            labelClassName={`${mono} !text-[10px] text-white/50`}
            inputClassName="rounded-xl border border-white/10 bg-[#07110d] px-4 py-3.5 text-white focus:border-[#b6ff3b]"
            buttonClassName="mt-2 w-full rounded-xl bg-[#b6ff3b] py-4 font-bold text-[#07110d] shadow-[0_0_30px_-8px_#b6ff3b] transition hover:bg-white"
            successClassName="text-[#b6ff3b]"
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
      <section className="relative overflow-clip">
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_75%_30%,rgb(182_255_59/0.14),transparent),radial-gradient(40%_50%_at_10%_90%,rgb(59_232_255/0.1),transparent)]" />
        <div className={`${wrap} relative grid items-center gap-12 pt-12 pb-16 lg:min-h-[calc(100svh-74px)] lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <p className={`ld-fade flex items-center gap-2 ${mono} text-[#b6ff3b]`}><i className="ev-blink size-1.5 rounded-full bg-[#b6ff3b]" />Pune&apos;s multi-brand EV-only workshop</p>
            <h1 className="mt-6 font-jakarta text-[clamp(3rem,8vw,7.4rem)] leading-[0.92] font-extrabold tracking-[-0.06em]">
              <span className="ld-up block" style={d(0.05)}>Know your</span>
              <span className="ld-up block bg-[linear-gradient(90deg,#3be8ff,#b6ff3b)] bg-clip-text text-transparent" style={d(0.15)}>battery.</span>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg text-white/70" style={d(0.3)}>High-voltage certified technicians, cell-level battery diagnostics and software updates for every major EV on Indian roads, at up to 40% less than dealer rates.</p>
            <div className="ld-up mt-10 flex flex-wrap gap-3" style={d(0.4)}>
              <Link href={`${to.contact}#check`} className="inline-flex items-center gap-2 rounded-xl bg-[#b6ff3b] px-7 py-4 font-bold text-[#07110d] shadow-[0_0_40px_-8px_#b6ff3b] transition hover:bg-white">Book a health check <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("battery-health-check")} className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 font-semibold transition hover:border-[#b6ff3b] hover:text-[#b6ff3b]">See a sample report</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.15)}><Pack /></div>
        </div>
        <Trace />
      </section>

      <section className="py-14">
        <div className={`${wrap} grid grid-cols-3 gap-4`}>
          {[["2,840+", "EVs serviced"], ["38%", "Average saving vs dealer"], ["12", "HV-certified technicians"]].map(([n, l]) => (
            <div key={l} className="sv-up rounded-[22px] border border-white/10 bg-[#0b1a14] p-5 md:p-7">
              <p className="font-jakarta text-3xl font-extrabold tracking-[-0.04em] text-[#b6ff3b] md:text-5xl">{n}</p>
              <p className="mt-2 text-sm text-white/55">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className={wrap}>
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <Title kicker="Services">Fewer moving parts.<br /><span className="text-[#b6ff3b]">More expertise.</span></Title>
            <p className="sv-fade max-w-md text-lg text-white/65 md:justify-self-end">An EV needs less servicing than a petrol car, but what it does need takes high-voltage training, the right tools and a lot of data.</p>
          </div>
          <div className="mt-12"><Modules /></div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
          <div className="sv-up relative">
            <Photo photo={p.hero} sizes="(min-width:1024px) 44vw, 90vw" frameClassName="aspect-[4/3] rounded-[28px]" />
            <div className="absolute -right-3 -bottom-6 rounded-[20px] border border-white/10 bg-[#0b1a14]/90 p-5 backdrop-blur md:-right-8"><Charge to={96} label="Nexon EV · 38,200 km" /></div>
          </div>
          <div>
            <Title kicker="Battery health report">Know what&apos;s<br />inside your pack.</Title>
            <p className="sv-fade mt-6 max-w-md text-lg text-white/65">Every service includes a module-level report you can share with an insurer or a future buyer: state of health, cell balance, insulation and cycle count.</p>
            <dl className="sv-kids mt-8 grid grid-cols-2 gap-3">
              {[["96%", "State of health"], ["38,200 km", "Odometer"], ["412", "Charge cycles"], ["40 mV", "Module spread"]].map(([n, l]) => <div key={l} className="rounded-[16px] border border-white/10 p-4"><dd className="font-plex-mono text-xl text-white">{n}</dd><dt className={`mt-1 ${mono} !text-[10px] text-white/45`}>{l}</dt></div>)}
            </dl>
          </div>
        </div>
      </section>

      <Flow steps={services[0].steps} />

      <section className="py-14">
        <div className={wrap}>
          <p className={`sv-fade text-center ${mono} text-white/45`}>Every major EV on Indian roads</p>
          <ul className="sv-kids mt-6 flex flex-wrap justify-center gap-3">{brands.map((b) => <li key={b} className="rounded-full border border-white/15 px-6 py-3 font-jakarta text-lg font-bold text-white/80">{b}</li>)}</ul>
          <p className="mt-4 text-center text-xs text-white/40">Brand names describe the vehicles we service; we are an independent workshop.</p>
        </div>
      </section>

      <Plans />
      <Book />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The hub" title={<>Built for <span className="text-[#b6ff3b]">electric</span>, from day one.</>} intro="EV Care Hub opened in Baner with a simple idea: electric cars deserve a workshop that understands them, not a petrol garage with a charger in the corner. Every bay is built for high voltage, and the roof powers the lot." photo={p.about} side={<Charge to={100} label="Solar share of our power" />} />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {[["HV-isolated bays", "Insulated floors, isolation tools and a dedicated battery lab for opening packs safely."], ["Data first", "Every visit starts by reading the car's own data. We fix what the numbers show, not what we guess."], ["Solar-powered", "Rooftop solar runs the workshop and charges cars while their owners wait."]].map(([t, x], i) => (
            <div key={t} className="sv-up rounded-[26px] border border-white/10 bg-[#0b1a14] p-8">
              <Level n={i + 1} />
              <p className="mt-8 font-jakarta text-2xl font-extrabold">{t}</p>
              <p className="mt-3 text-white/60">{x}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Title kicker="The team">Certified for<br />high voltage.</Title>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {team.map((m) => (
              <figure key={m.n} className="sv-up overflow-hidden rounded-[26px] border border-white/10 bg-[#0b1a14]">
                <Photo photo={m.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5]" />
                <figcaption className="p-6"><p className="font-jakarta text-xl font-extrabold">{m.n}</p><p className="mt-1 text-white/55">{m.r}</p></figcaption>
              </figure>
            ))}
            <figure className="sv-up overflow-hidden rounded-[26px] border border-white/10 bg-[#0b1a14]">
              <Photo photo={p.team[1]} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5]" />
              <figcaption className="p-6"><p className="font-jakarta text-xl font-extrabold">The bay crew</p><p className="mt-1 text-white/55">Twelve HV-certified technicians</p></figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="pb-8"><div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}><Pack /><div><Title kicker="What we measure">Sixteen modules.<br />One report.</Title><p className="sv-fade mt-6 max-w-md text-lg text-white/65">A pack is only as strong as its weakest module. We find it before it finds you.</p></div></div></section>
      <Book />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Services" title={<>Everything an EV <span className="text-[#b6ff3b]">actually needs.</span></>} intro="No oil changes, no spark plugs. Just the battery, the software, the brakes and suspension that carry the weight, and the cooling that keeps it all healthy." />
      <section className="py-16 md:py-24"><div className={wrap}><Modules /></div></section>
      <section className="pb-8">
        <div className={`${wrap} overflow-x-auto`}>
          <table className="w-full min-w-[640px] text-left">
            <thead><tr className="border-b border-white/15">{["Code", "Service", "Time", "Price"].map((h) => <th key={h} className={`py-4 ${mono} text-white/45`}>{h}</th>)}</tr></thead>
            <tbody>{services.map((s) => <tr key={s.slug} className="border-b border-white/10"><td className="py-5 font-plex-mono text-sm text-[#b6ff3b]">{s.code}</td><td className="py-5"><Link href={to.service(s.slug)} className="font-jakarta text-lg font-bold hover:text-[#b6ff3b]">{s.name}</Link></td><td className="py-5 font-plex-mono text-sm text-white/60">{s.time}</td><td className="py-5 font-plex-mono text-sm">{s.price}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <Plans />
      <Book />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`${s.code} · ${s.price} · ${s.time}`} title={s.name} intro={s.lead} photo={s.photo} side={s.slug === "battery-health-check" ? <Charge /> : undefined}>
        <Link href="#check" className="ld-up mt-8 inline-flex items-center gap-2 rounded-xl bg-[#b6ff3b] px-7 py-4 font-bold text-[#07110d] shadow-[0_0_40px_-8px_#b6ff3b]" style={d(0.3)}>Book this service <ArrowRight className="size-4" aria-hidden /></Link>
      </Cover>
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div>
            <Title kicker="What we read">The readings.</Title>
            <dl className="sv-kids mt-10 grid gap-3 sm:grid-cols-2">
              {s.readings.map(([k, v]) => <div key={k} className="rounded-[18px] border border-white/10 bg-[#0b1a14] p-5"><dt className={`${mono} text-[#b6ff3b]`}>{k}</dt><dd className="mt-2 text-lg text-white/80">{v}</dd></div>)}
            </dl>
          </div>
          <div>
            <Title kicker="Included">On every visit.</Title>
            <ul className="sv-kids mt-10 space-y-3">{s.includes.map((x) => <li key={x} className="flex items-center gap-4 rounded-[18px] border border-white/10 p-4 text-lg"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#b6ff3b] text-[#07110d]"><Zap className="size-4" aria-hidden /></span>{x}</li>)}</ul>
          </div>
        </div>
      </section>
      {s.slug.startsWith("battery") && <section className="pb-20"><div className={`${wrap} mx-auto max-w-3xl`}><Pack label="Sample pack · module view" /></div></section>}
      <Flow steps={s.steps} title="How it runs." />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="EV owners ask" className="lg:col-span-4">Good to know.</Title>
          <Faq name={`ev-${s.slug}`} items={s.faq} className="space-y-3 lg:col-span-8" itemClassName="rounded-[18px] border border-white/10 bg-[#0b1a14] px-6" summaryClassName="py-5 font-jakarta text-lg font-bold" answerClassName="pb-5 text-white/65" icon={<Plus className="size-5 text-[#b6ff3b]" />} />
        </div>
      </section>
      <section className="pb-8">
        <div className={wrap}>
          <p className={`sv-fade ${mono} text-white/45`}>Other services</p>
          <div className="mt-6"><Modules list={services.filter((o) => o.slug !== s.slug)} /></div>
        </div>
      </section>
      <Book preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Book & visit" title={<>Baner–Balewadi <span className="text-[#b6ff3b]">Road.</span></>} intro="Drop in for a health check, or book any service below. You can charge your car while you wait." photo={p.tall} />
      <section className="py-16">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {[["Workshop", info.address, "https://maps.google.com/?q=Baner+Balewadi+Road+Pune"], ["Phone", "020 6711 2200", tel], ["Email", info.email, `mailto:${info.email}`]].map(([k, v, h]) => (
            <a key={k} href={h} className="group sv-up rounded-[22px] border border-white/10 bg-[#0b1a14] p-7 transition hover:border-[#b6ff3b]/60">
              <p className={`${mono} text-[#b6ff3b]`}>{k}</p>
              <p className="mt-4 font-jakarta text-xl font-bold break-words">{v}</p>
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-4 grid gap-4 md:grid-cols-3`}>
          {info.hours.map(([k, v]) => <div key={k} className="sv-up rounded-[22px] border border-white/10 p-6"><p className={`${mono} !text-[10px] text-white/45`}>{k}</p><p className="mt-2 font-plex-mono text-white/85">{v}</p></div>)}
        </div>
      </section>
      <Book />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="EV owners ask" title={<>Questions, <span className="text-[#b6ff3b]">charged.</span></>} intro="About warranties, batteries and visiting the hub." />
      <section className="py-16 md:py-24">
        <div className={`${wrap} space-y-14`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="grid gap-6 lg:grid-cols-12">
              <h2 className="sv-up flex items-center gap-3 font-jakarta text-3xl font-extrabold lg:col-span-4"><Level n={i + 1} />{k}</h2>
              <Faq name="ev-faq" items={items} className="space-y-3 lg:col-span-8" itemClassName="rounded-[18px] border border-white/10 bg-[#0b1a14] px-6" summaryClassName="py-5 font-jakarta text-lg font-bold" answerClassName="pb-5 text-white/65" icon={<Plus className="size-5 text-[#b6ff3b]" />} />
            </div>
          ))}
        </div>
      </section>
      <Book />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, vehicles, battery data, payments and personal information.`} />
      <section className={`${wrap} py-16 md:py-24`}>
        <div className="rounded-[28px] border border-white/10 bg-[#0b1a14] p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[18px] border border-[#b6ff3b]/30 bg-[#07110d] p-5",
              tocTitle: `${mono} text-[#b6ff3b]`,
              tocLink: "text-sm text-white/65 hover:text-[#b6ff3b] [&>span]:font-plex-mono [&>span]:text-[#b6ff3b]",
              section: "border-t border-white/10 py-8 first:border-0 first:pt-0",
              h2: "font-jakarta text-2xl font-extrabold tracking-[-0.02em]",
              num: "mr-3 font-plex-mono text-[#b6ff3b]",
              p: "mt-4 leading-relaxed text-white/70",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-white/70 before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-[#b6ff3b] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#b6ff3b]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#b6ff3b]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
