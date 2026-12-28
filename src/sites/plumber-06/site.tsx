import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check, ChevronRight, Phone, Plus, Power, Wifi } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, info, links, packages, p, reviews, scenes, services, steps, team, to, type Service } from "./data";

/*
 * Circuit House, the website: "The Home App". The landing page shows a home; the website *is* the app that runs it:
 * a night-mode dashboard with a floor plan you can light room by room (pure CSS switches, no script), modules with
 * live status chips, scenes as automations, packages as plans and a setup wizard for the process.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const chip = "font-inter-tight text-[11px] font-semibold tracking-[0.16em] uppercase";
const card = "rounded-[28px] bg-[#17162e] ring-1 ring-white/8";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── App pieces ───────────────────────── */

function Toggle({ on }: { on?: boolean }) {
  return (
    <span aria-hidden className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${on ? "bg-[#8b7bff]" : "bg-white/15"}`}>
      <span className={`absolute size-5 rounded-full bg-white shadow transition ${on ? "left-[22px]" : "left-0.5"}`} />
    </span>
  );
}

function Status({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "amber" | "violet" }) {
  const c = { green: "bg-[#3fdc9a]", amber: "bg-[#ffcf70]", violet: "bg-[#8b7bff]" }[tone];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1 ${chip} !text-[10px] text-white/80`}>
      <span className="relative flex size-2"><span className={`absolute inline-flex size-full rounded-full ${c} opacity-60 motion-safe:animate-ping`} /><span className={`relative inline-flex size-2 rounded-full ${c}`} /></span>
      {children}
    </span>
  );
}

const rooms = [
  { id: "ch-living", name: "Living", x: 20, y: 20, w: 210, h: 140, on: true },
  { id: "ch-kitchen", name: "Kitchen", x: 230, y: 20, w: 150, h: 100, on: false },
  { id: "ch-bed", name: "Bedroom", x: 20, y: 160, w: 160, h: 100, on: false },
  { id: "ch-study", name: "Study", x: 180, y: 120, w: 200, h: 140, on: true },
];
const glow: Record<string, string> = {
  "ch-living": "group-has-[#ch-living:checked]/h:opacity-100",
  "ch-kitchen": "group-has-[#ch-kitchen:checked]/h:opacity-100",
  "ch-bed": "group-has-[#ch-bed:checked]/h:opacity-100",
  "ch-study": "group-has-[#ch-study:checked]/h:opacity-100",
};

/** The floor plan; each room lights when its switch is on. Pure CSS (:has), no client script. */
function FloorPlan() {
  return (
    <div className={`group/h ${card} p-5 md:p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`${chip} text-white/50`}>Home · 3BHK</p>
          <p className="mt-1 font-sora text-xl font-semibold">Good evening, Ananya</p>
        </div>
        <Status>Online</Status>
      </div>
      <svg viewBox="0 0 400 280" className="mt-5 w-full" role="img" aria-label="Floor plan of a home; rooms light up when their switches are on">
        <defs>
          <radialGradient id="ch-glow"><stop offset="0" stopColor="#ffcf70" stopOpacity="0.85" /><stop offset="1" stopColor="#ffcf70" stopOpacity="0.08" /></radialGradient>
        </defs>
        <rect x="20" y="20" width="360" height="240" rx="8" fill="#0d0c1d" />
        {rooms.map((r) => (
          <g key={r.id}>
            <rect x={r.x + 3} y={r.y + 3} width={r.w - 6} height={r.h - 6} rx="6" fill="url(#ch-glow)" className={`opacity-0 transition-opacity duration-700 ${glow[r.id]}`} />
            <text x={r.x + 14} y={r.y + 24} fontSize="11" fill="#fff" opacity="0.75" className="font-inter-tight" fontWeight="600" letterSpacing="1.5">{r.name.toUpperCase()}</text>
          </g>
        ))}
        <g fill="none" stroke="#8b7bff" strokeWidth="3" strokeLinecap="round">
          <rect x="20" y="20" width="360" height="240" rx="8" />
          <path d="M230 20 V95 M230 135 V120 H300 M340 120 H380 M20 160 H120 M150 160 H180 V180 M180 220 V260 M180 120 V160" />
        </g>
      </svg>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {rooms.map((r) => (
          <label key={r.id} className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3 transition hover:bg-white/10">
            <span className="text-sm font-medium">{r.name}</span>
            <input id={r.id} type="checkbox" defaultChecked={r.on} className="peer sr-only" role="switch" aria-label={`${r.name} lights`} />
            <span aria-hidden className="relative inline-flex h-6 w-11 shrink-0 rounded-full bg-white/15 transition peer-checked:bg-[#ffcf70] peer-focus-visible:ring-2 peer-focus-visible:ring-white after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:after:left-[22px]" />
          </label>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-white/45">Go on, flick the switches. That&apos;s the whole idea.</p>
    </div>
  );
}

function Title({ kicker, children, className = "", center }: { kicker: string; children: ReactNode; className?: string; center?: boolean }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <p className={`sv-fade ${chip} text-[#a99dff]`}>{kicker}</p>
      <h2 className="sv-up mt-3 font-sora text-4xl leading-[1.02] font-semibold tracking-[-0.03em] md:text-6xl">{children}</h2>
    </div>
  );
}

function ModuleCard({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className={`group ${card} flex flex-col overflow-hidden transition hover:-translate-y-1 hover:ring-[#8b7bff]/60`}>
      <div className="flex items-center justify-between p-5">
        <span className={`${chip} text-[#a99dff]`}>{s.module}</span>
        <Toggle on={i % 2 === 0} />
      </div>
      <div className="relative mx-5 overflow-hidden rounded-2xl">
        <Photo photo={s.photo} sizes="(min-width:1024px) 28vw, 90vw" frameClassName="aspect-[16/10]" className="opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-sora text-2xl font-semibold">{s.name}</h3>
        <p className="mt-2 flex-1 text-sm text-white/60">{s.line}</p>
        <div className="mt-5 flex items-center justify-between">
          <Status tone={i % 3 === 1 ? "amber" : i % 3 === 2 ? "violet" : "green"}>{s.status}</Status>
          <ChevronRight className="size-5 text-white/40 transition group-hover:translate-x-1 group-hover:text-white" aria-hidden />
        </div>
      </div>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Circuit House, home">
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-[#8b7bff] to-[#5b4bd6] shadow-[0_0_24px_-4px_#8b7bff]">
        <Power className="size-4.5 text-white" aria-hidden />
      </span>
      <span className="font-sora text-lg font-semibold tracking-tight">circuit<span className="text-[#a99dff]">house</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh border-b border-white/[calc(var(--sh)*0.08)] bg-[rgb(13_12_29/calc(0.6+var(--sh)*0.35))] backdrop-blur-xl">
      <div className={`${wrap} flex h-[72px] items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main" className="hidden rounded-full bg-white/5 p-1 ring-1 ring-white/10 md:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-medium transition ${l.key === active ? "bg-white text-[#0d0c1d]" : "text-white/70 hover:text-white"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden lg:inline-flex"><Status>System online</Status></span>
          <Link href={`${to.contact}#audit`} className="hidden rounded-full bg-[#8b7bff] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_30px_-8px_#8b7bff] transition hover:bg-white hover:text-[#0d0c1d] sm:inline-block">Free audit</Link>
          <Menu
            id="ch-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Wifi className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-10 place-items-center rounded-xl bg-white/10 text-white"
            panelClassName="bg-[#0d0c1d] p-6 text-white"
            top={<Logo />}
            closeClassName={`rounded-full bg-white/10 px-4 py-2 ${chip}`}
            linkClassName="flex items-center justify-between rounded-2xl px-4 py-4 font-sora text-3xl font-semibold transition hover:bg-white/5"
            currentClassName="bg-white/10 text-[#a99dff]"
            bottom={<a href={tel} className="block rounded-full bg-[#8b7bff] py-4 text-center font-semibold">Call {info.phone}</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm font-sora text-2xl leading-snug font-semibold">Smart homes, <span className="text-[#a99dff]">wired right.</span></p>
          <p className="mt-3 text-white/55">Experience centre open Tue–Sun in Jubilee Hills.</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${chip} text-white/40`}>Experience centre</p>
          <p className="mt-3 text-white/80">{info.address}</p>
          <a href={tel} className="mt-2 block text-white/80 hover:text-white">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-white">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${chip} text-white/40`}>Menu</p>
          <ul className="mt-3 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/70 hover:text-white">{l.label}</Link></li>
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
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#8b7bff] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="relative overflow-x-clip">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[700px] bg-[radial-gradient(ellipse_at_70%_0%,rgb(139_123_255/0.22),transparent_60%)]" />
        <div className="relative">{children}</div>
      </main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, side }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; side?: ReactNode }) {
  const aside = side ?? (photo && (
    <div className={`${card} p-3`}>
      <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/3] rounded-[20px]" />
    </div>
  ));
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-12 ${aside ? "lg:grid-cols-12" : ""}`}>
        <div className={aside ? "lg:col-span-7" : "mx-auto max-w-4xl text-center"}>
          <p className="ld-fade"><Status tone="violet">{kicker}</Status></p>
          <h1 className="ld-blur mt-6 font-sora text-[clamp(2.8rem,7vw,6rem)] leading-[1] font-semibold tracking-[-0.04em]" style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-6 text-lg leading-relaxed text-white/65 ${aside ? "max-w-xl" : "mx-auto max-w-2xl"}`} style={d(0.2)}>{intro}</p>
        </div>
        {aside && <div className="ld-scale lg:col-span-5" style={d(0.15)}>{aside}</div>}
      </div>
    </section>
  );
}

function Scenes() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="Automations">Scenes that run your day.</Title>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {scenes.map(([time, name, photo, acts], i) => (
            <article key={name} className={`sv-up ${card} overflow-hidden`} style={d(i * 0.08)}>
              <div className="relative">
                <Photo photo={photo} sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[16/9]" className="opacity-70" />
                <span className="absolute top-4 left-4 rounded-full bg-[#0d0c1d]/80 px-3 py-1 font-sora text-sm font-semibold backdrop-blur">{time}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between"><h3 className="font-sora text-2xl font-semibold">{name}</h3><Toggle on /></div>
                <ol className="mt-5 space-y-3">
                  {acts.map((a, j) => (
                    <li key={a} className="flex gap-3 text-sm text-white/75">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#8b7bff]/20 text-[11px] font-bold text-[#a99dff]">{j + 1}</span>{a}
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="Plans" center>Pick your package.</Title>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {packages.map((pk, i) => (
            <div key={pk.n} className={`sv-up relative rounded-[28px] p-8 ${pk.hot ? "bg-gradient-to-b from-[#8b7bff] to-[#5b4bd6] text-white shadow-[0_30px_80px_-30px_#8b7bff]" : `${card}`}`} style={d(i * 0.08)}>
              {pk.hot && <span className={`absolute top-6 right-6 rounded-full bg-white px-3 py-1 ${chip} !text-[10px] text-[#5b4bd6]`}>Most chosen</span>}
              <p className="font-sora text-2xl font-semibold">{pk.n}</p>
              <p className="mt-1 text-sm opacity-70">{pk.d}</p>
              <p className="mt-6 font-sora text-5xl font-semibold tracking-tight">{pk.pr}</p>
              <ul className="mt-8 space-y-3">{pk.f.map((f) => <li key={f} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-[#3fdc9a]" aria-hidden />{f}</li>)}</ul>
              <Link href={`${to.contact}#audit`} className={`mt-8 block rounded-full py-3.5 text-center font-semibold transition ${pk.hot ? "bg-white text-[#0d0c1d] hover:bg-[#0d0c1d] hover:text-white" : "bg-white/10 hover:bg-white hover:text-[#0d0c1d]"}`}>Start with {pk.n}</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Wizard({ items = steps, title = "From walkthrough to “lights off” in a week." }: { items?: [string, string][]; title?: string }) {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="Setup wizard">{title}</Title>
        <div className={`sv-up mt-12 ${card} p-6 md:p-10`}>
          <div aria-hidden className="relative mb-10 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="ch-progress absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#8b7bff] to-[#3fdc9a]" />
          </div>
          <ol className="grid gap-8 md:grid-cols-4">
            {items.map(([t, b], i) => (
              <li key={t}>
                <p className={`${chip} text-[#a99dff]`}>Step {i + 1} of {items.length}</p>
                <h3 className="mt-2 font-sora text-2xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Members() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="Household members">The team in your app.</Title>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <div key={m.n} className={`sv-up ${card} flex items-center gap-4 p-5`} style={d(i * 0.06)}>
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl font-sora text-lg font-semibold" style={{ background: ["#8b7bff", "#3fdc9a", "#ffcf70", "#ff7a9c"][i], color: "#0d0c1d" }}>{m.i}</span>
              <span>
                <span className="block font-sora text-lg font-semibold">{m.n}</span>
                <span className="block text-sm text-white/55">{m.r}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Audit({ preset }: { preset?: string }) {
  return (
    <section id="audit" className="py-24">
      <div className={wrap}>
        <div className="grid gap-10 overflow-hidden rounded-[36px] bg-gradient-to-br from-[#1f1c48] to-[#17162e] p-8 ring-1 ring-white/10 md:p-12 lg:grid-cols-2">
          <div>
            <Status tone="amber">Free · 45 minutes</Status>
            <h2 className="mt-6 font-sora text-5xl leading-[1] font-semibold tracking-tight">Book a free home audit.</h2>
            <p className="mt-5 max-w-md text-white/65">An engineer walks your home, checks your wiring readiness and leaves you with a written plan and fixed quote.</p>
            <a href={tel} className="mt-8 inline-flex items-center gap-2 font-semibold text-[#a99dff]"><Phone className="size-5" aria-hidden /> {info.phone}</a>
          </div>
          <div className="rounded-[24px] bg-[#0d0c1d]/60 p-6 ring-1 ring-white/10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "WhatsApp number", type: "tel", required: true, half: true },
                { name: "home", label: "Home", type: "select", options: ["2BHK apartment", "3BHK apartment", "4BHK+ / penthouse", "Independent villa", "Office"], required: true, half: true },
                { name: "stage", label: "Stage", type: "select", options: ["Interiors in progress", "Already living in", "Under construction"], required: true, half: true },
                { name: "interest", label: "Most interested in", type: "select", options: services.map((s) => s.name), defaultValue: preset },
              ]}
              submitLabel="Book my audit"
              successTitle="Audit requested."
              successMessage="Our team will message you on WhatsApp to pick a slot."
              inputClassName="w-full rounded-2xl border-0 bg-white/8 px-4 py-3 text-white ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-[#8b7bff] [&>option]:bg-[#17162e]"
              labelClassName={`${chip} !text-[10px] text-white/50`}
              buttonClassName="mt-2 w-full rounded-full bg-[#8b7bff] py-4 font-semibold text-white transition hover:bg-white hover:text-[#0d0c1d]"
              successClassName="py-12 text-center font-sora text-3xl font-semibold"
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
      <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="ld-fade"><Status tone="violet">Home automation · Hyderabad</Status></p>
            <h1 className="mt-6 font-sora text-[clamp(3rem,7.5vw,6.6rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
              <span className="ld-blur block">Your home,</span>
              <span className="ld-blur block bg-gradient-to-r from-[#a99dff] to-[#ffcf70] bg-clip-text text-transparent" style={d(0.12)}>on one screen.</span>
            </h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-white/65" style={d(0.25)}>
              Lighting, climate, security and networks, retrofitted into the switches you already have and run from one app. Designed, installed and handed over by Circuit House.
            </p>
            <div className="ld-up mt-8 flex flex-wrap gap-3" style={d(0.35)}>
              <Link href="#audit" className="rounded-full bg-[#8b7bff] px-7 py-4 font-semibold shadow-[0_0_40px_-10px_#8b7bff] transition hover:bg-white hover:text-[#0d0c1d]">Book a free audit</Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full bg-white/8 px-7 py-4 font-semibold ring-1 ring-white/15 transition hover:bg-white/15">Explore modules <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
          </div>
          <div className="ld-up lg:col-span-6" style={d(0.2)}><FloorPlan /></div>
        </div>
      </section>

      <section className="py-20">
        <div className={wrap}>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Title kicker="Modules">One system. Every room.</Title>
            <Link href={to.services} className={`sv-fade inline-flex items-center gap-2 ${chip} text-[#a99dff]`}>All solutions <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <ModuleCard key={s.slug} s={s} i={i} />)}
            <Link href={to.about} className={`${card} flex flex-col justify-between bg-gradient-to-br from-[#8b7bff]/30 to-transparent p-6 transition hover:ring-[#8b7bff]/60`}>
              <span className={`${chip} text-[#a99dff]`}>Experience centre</span>
              <span className="mt-10 font-sora text-3xl font-semibold">Try every switch in Jubilee Hills.</span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm text-white/70">Open Tue–Sun <ArrowRight className="size-4" aria-hidden /></span>
            </Link>
          </div>
        </div>
      </section>

      <Scenes />
      <Packages />
      <Wizard />

      <section className="py-16">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {reviews.map((r, i) => (
            <figure key={r.n} className={`sv-up ${card} p-7`} style={d(i * 0.08)}>
              <p className={`${chip} text-[#3fdc9a]`}>● Notification</p>
              <blockquote className="mt-4 text-lg leading-relaxed">{r.q}</blockquote>
              <figcaption className="mt-5 text-sm text-white/50">{r.n} · {r.a}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Audit />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="About Circuit House" title={<>Engineers first. <span className="text-[#a99dff]">Gadgets second.</span></>} intro="Karthik Reddy spent a decade wiring offices before he wired his own flat. Everything worked, but nothing worked together. Circuit House started in 2016 to fix that: proper electrical engineering underneath, one simple app on top." photo={p.about} />
      <section className="pb-8">
        <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {[["650+", "Homes automated"], ["2016", "Founded in Hyderabad"], ["1 week", "Typical 3BHK install"], ["8–10", "Support line, every day"]].map(([n, l], i) => (
            <div key={l} className={`sv-up ${card} p-6`} style={d(i * 0.06)}>
              <p className="font-sora text-4xl font-semibold">{n}</p>
              <p className="mt-2 text-sm text-white/55">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <Title kicker="Principles">Smart should feel simple.</Title>
          <ul className="sv-kids space-y-4">
            {["A switch on the wall always works, with or without the internet.", "Grandparents should be able to use it on day one.", "Retrofit first: we avoid breaking walls wherever we can.", "Your data stays at home unless you choose otherwise.", "Every system is documented so anyone can maintain it."].map((t) => (
              <li key={t} className={`${card} flex items-center justify-between gap-4 p-5`}><span>{t}</span><Toggle on /></li>
            ))}
          </ul>
        </div>
      </section>
      <Members />
      <Wizard />
      <Audit />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Solutions" title={<>Five modules. <span className="text-[#a99dff]">One app.</span></>} intro="Start with one room or automate the whole home. Every module joins the same app, so you can add more later." side={<FloorPlan />} />
      <section className="pb-12">
        <div className={`${wrap} sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s, i) => <ModuleCard key={s.slug} s={s} i={i} />)}
        </div>
      </section>
      <Packages />
      <Audit />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const [sceneName, acts] = s.scene;
  return (
    <Page current="service">
      <Cover kicker={`${s.module} · from ${s.from}`} title={s.name} intro={s.lead} photo={s.photo} />
      <section className="pb-16">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/50"><Link href={to.services} className="hover:text-white">Solutions</Link> / <span className="text-white">{s.name}</span></nav>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              {s.features.map(([t, b], i) => (
                <div key={t} className={`sv-up ${card} p-6`} style={d(i * 0.06)}>
                  <div className="flex items-center justify-between"><span className={`${chip} text-[#a99dff]`}>{s.module}</span><Toggle on={i !== 3} /></div>
                  <h3 className="mt-6 font-sora text-xl font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-white/60">{b}</p>
                </div>
              ))}
            </div>
            <div className={`sv-up ${card} p-6`}>
              <Status tone="amber">Example scene</Status>
              <p className="mt-5 font-sora text-3xl font-semibold">“{sceneName}”</p>
              <ol className="mt-6 space-y-3">
                {acts.map((a, j) => <li key={a} className="flex gap-3 text-sm text-white/75"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#ffcf70]/20 text-[11px] font-bold text-[#ffcf70]">{j + 1}</span>{a}</li>)}
              </ol>
              <p className="mt-6 border-t border-white/10 pt-4 text-sm text-white/55">From <strong className="text-white">{s.from}</strong>, installed</p>
            </div>
          </div>
        </div>
      </section>
      <Wizard items={s.steps} title="How we set it up." />
      <section className="py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="Help" className="lg:col-span-4">Common questions.</Title>
          <Faq name={`ch-${s.slug}`} items={s.faq} className="space-y-3 lg:col-span-8" itemClassName={`${card} px-6`} summaryClassName="py-5 font-sora text-lg font-semibold" answerClassName="pb-5 text-white/65" icon={<Plus className="size-5 text-[#a99dff]" />} />
        </div>
      </section>
      <section className="py-16">
        <div className={wrap}>
          <p className={`sv-fade ${chip} text-[#a99dff]`}>Add another module</p>
          <div className="sv-kids mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.filter((o) => o.slug !== slug).map((o) => <ModuleCard key={o.slug} s={o} i={services.indexOf(o)} />)}
          </div>
        </div>
      </section>
      <Audit preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Contact" title={<>Come and <span className="text-[#a99dff]">flick a switch.</span></>} intro="Our experience centre in Jubilee Hills is a working smart apartment. Try every scene before you decide, or book a free audit at home." photo={p.cta} />
      <section className="pb-8">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {[["Call", info.phone, tel], ["Email", info.email, `mailto:${info.email}`], ["Directions", "Road No. 36, Jubilee Hills", "https://maps.google.com/?q=Road+No.+36+Jubilee+Hills+Hyderabad"]].map(([k, v, href], i) => (
            <a key={k} href={href} className={`group sv-up ${card} flex items-center justify-between gap-4 p-6 transition hover:ring-[#8b7bff]/60`} style={d(i * 0.06)}>
              <span className="min-w-0"><span className={`${chip} block text-[#a99dff]`}>{k}</span><span className="mt-2 block font-sora text-xl font-semibold break-words">{v}</span></span>
              <ChevronRight className="size-5 shrink-0 text-white/40 transition group-hover:translate-x-1" aria-hidden />
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-4 grid gap-4 md:grid-cols-2`}>
          {info.hours.map(([k, v]) => (
            <div key={k} className={`${card} flex items-center justify-between gap-4 p-6`}>
              <span><span className="block font-sora text-lg font-semibold">{k}</span><span className="text-white/60">{v}</span></span>
              <Status>Open</Status>
            </div>
          ))}
        </div>
        <p className={`${wrap} mt-4 text-sm text-white/50`}>{info.address}</p>
      </section>
      <Audit />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Help centre" title={<>Ask the <span className="text-[#a99dff]">house.</span></>} intro="The questions families ask us before, during and after an install, answered like a chat." />
      <section className="pb-12">
        <div className={`${wrap} mx-auto max-w-3xl space-y-14`}>
          {Object.entries(faq).map(([k, items]) => (
            <div key={k}>
              <h2 className={`${chip} text-center text-white/45`}>{k}</h2>
              <div className="mt-6 space-y-4">
                {items.map(([q, a]) => (
                  <div key={q} className="sv-up space-y-3">
                    <p className="ml-auto w-fit max-w-[85%] rounded-[22px] rounded-br-md bg-[#8b7bff] px-5 py-3 font-medium">{q}</p>
                    <div className="flex items-end gap-3">
                      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-white/10"><Power className="size-4 text-[#a99dff]" aria-hidden /></span>
                      <p className="max-w-[85%] rounded-[22px] rounded-bl-md bg-[#17162e] px-5 py-3 text-white/80 ring-1 ring-white/8">{a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Audit />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your audits, installations, app data and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className={`${card} p-6 md:p-12`}>
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[20px] bg-white/5 p-5",
              tocTitle: `${chip} text-[#a99dff]`,
              tocLink: "text-sm text-white/65 hover:text-white [&>span]:text-[#a99dff]",
              section: "border-t border-white/10 py-8 first:border-0 first:pt-0",
              h2: "font-sora text-2xl font-semibold md:text-3xl",
              num: "mr-3 text-[#a99dff]",
              p: "mt-4 leading-relaxed text-white/70",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-white/70 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#8b7bff] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#a99dff]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#a99dff]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
