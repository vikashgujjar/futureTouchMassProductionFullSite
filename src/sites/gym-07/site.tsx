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
import { board, faq, info, links, p, plans, services, team, times, to, type Service } from "./data";

/*
 * Ascend Box, the website: "The Rig". The landing page is a dark concrete wall with a chalk WOD board; the website is
 * the bright box floor around it: a steel pull-up rig frames every photo, a red LED gym clock counts up "for time",
 * programs hang as kettlebells stamped with their weight, and personal records go up on the PR bell wall, which rings.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const display = "font-teko uppercase leading-[0.85]";
const small = "font-hanken text-[11px] font-bold tracking-[0.24em] uppercase";
const yellow = "#ffd21f";
const steel = "#1f2328";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const hazard = "bg-[repeating-linear-gradient(135deg,#ffd21f_0_14px,#1f2328_14px_28px)]";

/* ───────────────────────── Box pieces ───────────────────────── */

/** A red LED gym clock counting up, "for time". */
function Clock({ label = "For time", className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`inline-flex items-center gap-4 rounded-[14px] border-4 border-[#2c3138] bg-[#0d0f12] px-5 py-3 shadow-[0_24px_40px_-24px_#000] ${className}`} role="img" aria-label="Gym clock counting up">
      <span className="flex flex-col gap-1">
        <span className="ab-dot size-2.5 rounded-full bg-[#ff3b30]" />
        <span className="size-2.5 rounded-full bg-[#ff3b30]/25" />
      </span>
      <span>
        <span className={`${small} block text-[10px] text-[#ff3b30]/70`}>{label}</span>
        <span aria-hidden className={`ab-clock ${display} block text-6xl tabular-nums text-[#ff3b30] [text-shadow:0_0_14px_rgb(255_59_48/0.7)] md:text-7xl`} />
      </span>
    </div>
  );
}

/** A kettlebell with its weight cast into it. */
function Bell({ kg, color = steel, className = "" }: { kg: number; color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden>
      <path d="M34 52 C30 18 90 18 86 52" fill="none" stroke={color} strokeWidth="13" strokeLinecap="round" />
      <ellipse cx="60" cy="84" rx="44" ry="42" fill={color} />
      <ellipse cx="60" cy="122" rx="26" ry="5" fill="#000" opacity=".15" />
      <text x="60" y="98" textAnchor="middle" className="font-teko text-[38px] font-semibold" fill={color === yellow ? steel : yellow}>{kg}</text>
      <text x="60" y="66" textAnchor="middle" className="font-hanken text-[10px] font-bold" fill={color === yellow ? steel : "#fff"} opacity=".7">KG</text>
    </svg>
  );
}

/** A steel rig: two uprights and a bar, around whatever is inside. */
function Rig({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative isolate px-5 pt-6 ${className}`}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-5 rounded-full bg-[#2c3138] shadow-[inset_0_-4px_0_rgb(0_0_0/0.3)]" />
      <span aria-hidden className="absolute top-0 bottom-0 left-0 w-5 rounded-t-full bg-[#2c3138]" />
      <span aria-hidden className="absolute top-0 right-0 bottom-0 w-5 rounded-t-full bg-[#2c3138]" />
      <span aria-hidden className="absolute top-8 left-1.5 flex flex-col gap-5">{Array.from({ length: 8 }, (_, i) => <i key={i} className="block size-2 rounded-full bg-[#0d0f12]" />)}</span>
      <span aria-hidden className="absolute top-8 right-1.5 flex flex-col gap-5">{Array.from({ length: 8 }, (_, i) => <i key={i} className="block size-2 rounded-full bg-[#0d0f12]" />)}</span>
      {children}
    </div>
  );
}

/** The PR bell wall: ring the bell when you set a record. */
function PrWall() {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="flex flex-col items-center lg:col-span-4">
        <svg viewBox="0 0 160 190" className="ab-ring w-44 origin-top md:w-56" role="img" aria-label="The PR bell, ringing">
          <rect x="20" y="0" width="120" height="12" rx="6" fill="#2c3138" />
          <rect x="74" y="12" width="12" height="20" fill="#2c3138" />
          <path d="M80 30 C40 30 36 70 34 110 L24 140 H136 L126 110 C124 70 120 30 80 30Z" fill={yellow} stroke={steel} strokeWidth="4" />
          <circle cx="80" cy="152" r="12" fill={steel} />
          <path d="M18 150 c-8 -10 -8 -24 0 -34M142 150 c8 -10 8 -24 0 -34" fill="none" stroke="#ff3b30" strokeWidth="4" strokeLinecap="round" className="ab-wave" />
        </svg>
        <p className={`${display} mt-6 text-center text-5xl`}>Ring it when<br />you PR.</p>
      </div>
      <ul className="sv-kids grid gap-3 sm:grid-cols-2 lg:col-span-8">
        {board.map(([who, lift, v], i) => (
          <li key={who} className={`flex items-center justify-between gap-4 rounded-[18px] border-2 border-[#1f2328] bg-white p-5 ${i % 3 === 1 ? "sm:-rotate-1" : i % 3 === 2 ? "sm:rotate-1" : ""}`}>
            <span><span className={`${small} block text-[#1f2328]/50`}>{lift}</span><span className="mt-1 block text-lg font-bold">{who}</span></span>
            <span className={`${display} rounded-[10px] bg-[#ffd21f] px-3 pt-2 pb-1 text-4xl`}>{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Ascend Box, home">
      <span aria-hidden className={`grid size-11 place-items-center rounded-[10px] ${light ? "bg-[#ffd21f]" : "bg-[#1f2328]"}`}>
        <svg viewBox="0 0 24 24" className="size-6"><path d="M3 20 L12 5 L21 20" fill="none" stroke={light ? steel : yellow} strokeWidth="3.2" strokeLinejoin="round" /><path d="M8 14h8" stroke={light ? steel : yellow} strokeWidth="2.6" /></svg>
      </span>
      <span className="leading-none">
        <span className={`${display} block text-[34px] ${light ? "text-white" : ""}`}>Ascend</span>
        <span className={`block text-[10px] font-bold tracking-[0.34em] uppercase ${light ? "text-[#ffd21f]" : "text-[#1f2328]/55"}`}>Box · Koramangala</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(244_243_239/calc(0.85+var(--sh)*0.13))] shadow-[0_10px_30px_-20px_rgb(0_0_0/calc(var(--sh)*0.6))] backdrop-blur-lg">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-[10px] px-4 pt-2.5 pb-1.5 font-teko text-2xl uppercase transition ${l.key === active ? "bg-[#1f2328] text-[#ffd21f]" : "hover:bg-[#1f2328]/10"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#free`} className="hidden items-center gap-2 rounded-[10px] bg-[#ffd21f] px-5 py-3 font-bold transition hover:bg-[#ffe066] sm:inline-flex">Book a free class <ArrowRight className="size-4" aria-hidden /></Link>
            <Menu
              id="ab-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-[4px]"><i className="block h-[3px] w-5 bg-[#ffd21f]" /><i className="block h-[3px] w-5 bg-[#ffd21f]" /><i className="block h-[3px] w-5 bg-[#ffd21f]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-[10px] bg-[#1f2328]"
              panelClassName="bg-[#1f2328] p-6 text-white"
              top={<Logo light />}
              closeClassName="rounded-[10px] bg-[#ffd21f] px-5 py-3 text-sm font-bold text-[#1f2328]"
              linkClassName="block border-b border-white/10 pt-4 pb-2 font-teko text-6xl uppercase transition hover:text-[#ffd21f]"
              currentClassName="text-[#ffd21f]"
              bottom={<a href={tel} className="block rounded-[10px] bg-[#ffd21f] py-4 text-center font-bold text-[#1f2328]">Call the box</a>}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className={`h-1.5 ${hazard}`} />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f2328] text-white">
      <div aria-hidden className={`h-3 ${hazard}`} />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-8 text-[clamp(3.5rem,7vw,6rem)]`}>See you at<br /><span className="text-[#ffd21f]">6 am.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/45`}>The box</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#ffd21f]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#ffd21f]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-white/45`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#ffd21f]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/45`}>© 2026 {info.legalName} · Koramangala, Bengaluru</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded focus:bg-[#ffd21f] focus:px-4 focus:py-2">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, light, center }: { kicker: string; children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`${small} inline-block ${light ? "bg-[#ffd21f] text-[#1f2328]" : "bg-[#1f2328] text-[#ffd21f]"} px-2.5 py-1`}>{kicker}</p>
      <h2 className={`${display} mt-5 text-[clamp(3.2rem,7vw,6.2rem)] ${light ? "text-white" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-end gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} inline-block bg-[#1f2328] px-2.5 py-1 text-[#ffd21f]`}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-5 text-[clamp(4rem,10vw,9rem)] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-6 max-w-xl text-lg leading-relaxed text-[#1f2328]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <Rig className="ld-scale lg:col-span-5">
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-b-[14px]" className="contrast-110" />
          </Rig>
        )}
      </div>
    </section>
  );
}

/** Programs, hanging as kettlebells. */
function Programs({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <Link key={s.slug} href={to.service(s.slug)} className="group relative flex flex-col overflow-clip rounded-[22px] border-2 border-[#1f2328] bg-white transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#1f2328]">
          <div className="relative">
            <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[16/10]" className="grayscale transition group-hover:grayscale-0" />
            <Bell kg={s.kg} color={i % 2 ? yellow : steel} className="ab-swing absolute -bottom-10 right-5 w-24 origin-top drop-shadow-[0_10px_10px_rgb(0_0_0/0.25)]" />
          </div>
          <div className="flex flex-1 flex-col p-6 pt-5">
            <p className={`${small} text-[#1f2328]/50`}>{s.tag}</p>
            <p className={`${display} mt-3 text-5xl`}>{s.name}</p>
            <p className="mt-2 flex-1 text-[#1f2328]/70">{s.line}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-bold">See the program <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** The whiteboard for one workout. */
function Wod({ s }: { s: Service }) {
  return (
    <div className="rounded-[22px] border-[10px] border-[#c9cdd2] bg-white p-6 shadow-[0_30px_50px_-30px_rgb(0_0_0/0.5)] md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={`${display} text-5xl`}>&ldquo;{s.wod.name}&rdquo;</p>
        <span className="rounded-full bg-[#ff3b30] px-3 py-1 text-sm font-bold text-white">{s.wod.type}</span>
      </div>
      <ol className="mt-6 space-y-3">
        {s.wod.parts.map((x, i) => (
          <li key={x} className="ab-tick flex items-center gap-4 border-b-2 border-dashed border-[#1f2328]/15 pb-3 text-xl font-semibold" style={{ animationDelay: `${0.3 + i * 0.25}s` }}>
            <span className={`${display} grid size-10 shrink-0 place-items-center rounded-full bg-[#1f2328] pt-1 text-2xl text-[#ffd21f]`}>{i + 1}</span>{x}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Times() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {times.map(([k, v]) => (
        <div key={k} className="sv-up rounded-[18px] bg-white/[0.06] p-6 ring-1 ring-white/15">
          <p className={`${display} text-4xl text-[#ffd21f]`}>{k}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{v.split(" · ").map((t) => <li key={t} className="rounded-[8px] bg-white/10 px-3 py-1.5 font-semibold text-white">{t}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

function Plans() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((pl) => (
        <div key={pl.n} className={`sv-up flex flex-col rounded-[22px] border-2 border-[#1f2328] p-7 ${pl.hot ? "bg-[#1f2328] text-white shadow-[10px_10px_0_#ffd21f]" : "bg-white"}`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className={`${display} text-5xl`}>{pl.n}</p>
              <p className={`${display} mt-2 text-7xl ${pl.hot ? "text-[#ffd21f]" : ""}`}>{pl.pr}</p>
              <p className={pl.hot ? "text-white/60" : "text-[#1f2328]/60"}>{pl.per}</p>
            </div>
            <Bell kg={pl.kg} color={pl.hot ? yellow : steel} className="w-16 shrink-0" />
          </div>
          <ul className="mt-6 flex-1 space-y-2">{pl.f.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="mt-2 size-2 shrink-0 bg-[#ff3b30]" />{x}</li>)}</ul>
          <Link href={`${to.contact}#free`} className={`mt-7 inline-flex items-center justify-between rounded-[10px] px-5 py-3 font-bold transition ${pl.hot ? "bg-[#ffd21f] text-[#1f2328] hover:bg-[#ffe066]" : "bg-[#1f2328] text-white hover:bg-[#3a4049]"}`}>Start with a free class <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      ))}
    </div>
  );
}

function Free({ preset }: { preset?: string }) {
  return (
    <section id="free" className="relative scroll-mt-28 bg-[#ffd21f] py-20 md:py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="First class free">3… 2… 1… go.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#1f2328]/80">Come to any class for free. A coach will scale the workout for you, show you around and answer every question.</p>
          <Clock label="Starts in" className="sv-up mt-10" />
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[22px] border-2 border-[#1f2328] bg-white p-6 shadow-[12px_12px_0_#1f2328] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "who", label: "I'm a…", type: "select", options: ["Complete beginner", "Gym-goer, new to functional fitness", "Visiting from another box"], half: true },
                { name: "program", label: "Interested in", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? "On-ramp", half: true },
                { name: "message", label: "Injuries or anything we should know", type: "textarea", rows: 3 },
              ]}
              submitLabel="Count me in"
              successTitle="See you at the box."
              successMessage="A coach will message you today to pick your class. Bring water and flat trainers."
              labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1f2328]/55"
              inputClassName="mt-1.5 w-full rounded-[10px] border-2 border-[#1f2328]/20 bg-[#f4f3ef] px-4 py-3 outline-none transition focus:border-[#1f2328]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#1f2328] px-6 py-4 font-bold text-[#ffd21f] transition hover:bg-[#3a4049]"
              successClassName="rounded-[18px] bg-[#f4f3ef] p-8 text-center [&_h3]:font-teko [&_h3]:text-5xl [&_h3]:uppercase"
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
      itemClassName="rounded-[16px] border-2 border-[#1f2328] bg-white"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-bold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#1f2328]/70"
      icon={<span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#ffd21f]"><Plus className="size-4 transition group-open:rotate-45" aria-hidden /></span>}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-10 pb-20 md:pt-14`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Clock className="ld-fade" />
            <h1 className={`ld-blur ${display} mt-8 text-[clamp(5rem,13vw,11.5rem)]`} style={d(0.08)}>Climb<br /><span className="relative isolate inline-block">together<span aria-hidden className="absolute inset-x-0 bottom-[0.12em] -z-10 h-[0.28em] bg-[#ffd21f]" /></span>.</h1>
            <p className="ld-up mt-6 max-w-xl text-lg leading-relaxed text-[#1f2328]/75" style={d(0.2)}>Coached, scaled, constantly varied workouts in Koramangala, with 312 members who&apos;ll know your name by Friday.</p>
            <div className="ld-up mt-8 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#free`} className="inline-flex items-center gap-2 rounded-[10px] bg-[#1f2328] px-7 py-4 font-bold text-[#ffd21f] transition hover:bg-[#3a4049]">Book a free class <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-[10px] border-2 border-[#1f2328] px-7 py-4 font-bold transition hover:bg-white">Programs</Link>
            </div>
          </div>
          <Rig className="ld-scale isolate lg:col-span-5">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-b-[14px]" className="contrast-110" />
          </Rig>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6"><Heading kicker="Programs">Pick your weight.</Heading><Link href={to.services} className="sv-up font-bold underline decoration-[#ffd21f] decoration-4 underline-offset-4">All programs</Link></div>
          <div className="mt-14"><Programs /></div>
        </div>
      </section>

      <section className="bg-[#1f2328] py-20 text-white md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Today's WOD" light>On the board.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg text-white/70">Programmed by Head Coach Nikhil. Every movement scales, and the clock starts for everyone at once.</p>
          </div>
          <div className="sv-up text-[#1f2328] lg:col-span-7"><Wod s={services[0]} /></div>
        </div>
        <div className={`${wrap} mt-20`}>
          <p className={`${small} text-white/45`}>Class times</p>
          <div className="mt-6"><Times /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="The PR wall">Ding, ding.</Heading>
        <div className="mt-14"><PrWall /></div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="sv-up grid grid-cols-2 gap-4 lg:col-span-6">
            <Photo photo={p.gallery[0]} sizes="(min-width:1024px) 24vw, 45vw" frameClassName="aspect-[3/4] rounded-[18px]" />
            <Photo photo={p.tall} sizes="(min-width:1024px) 24vw, 45vw" frameClassName="mt-12 aspect-[3/4] rounded-[18px]" />
          </div>
          <div className="lg:col-span-6">
            <Heading kicker="The community">312 members.</Heading>
            <blockquote className={`sv-up ${display} mt-8 text-[clamp(2.4rem,4vw,3.6rem)]`}>&ldquo;I came for the fitness. I stayed because 6 am class became my family.&rdquo;<footer className="mt-4 font-hanken text-base font-semibold tracking-normal normal-case text-[#1f2328]/60">Divya, member since 2019</footer></blockquote>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Memberships" center>No contracts.</Heading>
        <div className="mt-14"><Plans /></div>
      </section>

      <Free />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The box" title={<>A garage <span className="text-[#ffd21f] [-webkit-text-stroke:2px_#1f2328]">with a rig.</span></>} intro="Ascend started in 2019 on 80 Feet Road with one rig, ten rowers and twelve members. It's still one big room, but the 6 am class is full now." photo={p.about} />

      <section className="bg-white py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How we coach">Four rules.</Heading>
          <ol className="sv-kids mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[["Scale everything", "Every workout has a version for you, today."], ["Coach every rep", "One coach for every eight people on the floor."], ["Show up", "Consistency beats intensity, every time."], ["Cheer the last one in", "Nobody finishes alone."]].map(([t, x], i) => (
              <li key={t} className="rounded-[22px] border-2 border-[#1f2328] p-6"><span className={`${display} text-7xl text-[#ffd21f] [-webkit-text-stroke:2px_#1f2328]`}>{i + 1}</span><p className={`${display} mt-4 text-4xl`}>{t}</p><p className="mt-2 text-[#1f2328]/70">{x}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Coaches" center>On the floor.</Heading>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {team.map((m, i) => (
            <div key={m.n} className={`sv-up ${i === 1 ? "md:mt-12" : ""}`}>
              <Rig><Photo photo={m.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5] rounded-b-[14px]" className="grayscale" /></Rig>
              <p className={`${display} mt-5 text-5xl`}>{m.n}</p>
              <p className="text-[#1f2328]/65">{m.r}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#1f2328] py-20 text-white md:py-28">
        <div className={wrap}>
          <Heading kicker="The kit" light>Everything&apos;s here.</Heading>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[p.gallery[2], p.gallery[5], p.gallery[3], p.s.boxing].map((ph, i) => (
              <div key={ph.src} className={`sv-up ${i % 2 ? "md:mt-10" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" frameClassName="aspect-[3/4] rounded-[18px]" className="grayscale" /></div>
            ))}
          </div>
          <ul className="sv-kids mt-12 flex flex-wrap gap-3">{["2 rigs, 14 pull-up stations", "12 rowers", "8 air bikes", "20 barbells", "Bumper plates to 25 kg", "Kettlebells 8–32 kg", "Climbing ropes", "Showers & lockers"].map((x) => <li key={x} className="rounded-[10px] bg-white/10 px-4 py-2 font-semibold">{x}</li>)}</ul>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="The PR wall">Ding, ding.</Heading>
        <div className="mt-14"><PrWall /></div>
      </section>

      <Free />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Programs" title={<>Five ways <span className="text-[#ffd21f] [-webkit-text-stroke:2px_#1f2328]">up.</span></>} intro="Start with the On-ramp, then join Group WODs. Add Olympic lifting or Engine, and bring your teenager on Mondays and Wednesdays." />
      <section className={`${wrap} pb-24`}><Programs /></section>
      <section className="bg-[#1f2328] py-20 text-white md:py-28">
        <div className={wrap}>
          <Heading kicker="Class times" light>When we train.</Heading>
          <div className="mt-12"><Times /></div>
        </div>
      </section>
      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Memberships" center>No contracts.</Heading>
        <div className="mt-14"><Plans /></div>
      </section>
      <Free />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.tag} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-8 flex flex-wrap items-center gap-4" style={d(0.3)}>
          <Link href={`${to.contact}#free`} className="inline-flex items-center gap-2 rounded-[10px] bg-[#1f2328] px-7 py-4 font-bold text-[#ffd21f] transition hover:bg-[#3a4049]">Try it free <ArrowRight className="size-4" aria-hidden /></Link>
          <Bell kg={s.kg} color={yellow} className="ab-swing w-16 origin-top" />
        </div>
      </Cover>

      <section className="bg-[#1f2328] py-20 text-white md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="A sample session" light>On the board.</Heading>
            <Clock className="sv-up mt-10" label={s.wod.type} />
          </div>
          <div className="sv-up text-[#1f2328] lg:col-span-7"><Wod s={s} /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="How it runs">The week.</Heading>
        <ol className="sv-kids mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.week.map(([k, v]) => (
            <li key={k} className="rounded-[22px] border-2 border-[#1f2328] bg-white p-6"><p className={`${display} inline-block bg-[#ffd21f] px-2 pt-1.5 text-4xl`}>{k}</p><p className="mt-4 text-lg font-semibold">{v}</p></li>
          ))}
        </ol>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Good for">Who it&apos;s for.</Heading>
            <ul className="sv-kids mt-8 space-y-3">{s.for.map((x) => <li key={x} className="flex items-center gap-3 text-lg font-semibold"><span aria-hidden className={`size-5 shrink-0 ${hazard}`} />{x}</li>)}</ul>
          </div>
          <div className="lg:col-span-7">
            <Heading kicker="Questions">Asked at the rig.</Heading>
            <div className="mt-8"><Questions name={`ab-${s.slug}`} items={s.faq} /></div>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="More programs">Add another.</Heading>
        <div className="mt-14"><Programs list={others.slice(0, 3)} /></div>
      </section>

      <Free preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Free class" title={<>80 Feet <span className="text-[#ffd21f] [-webkit-text-stroke:2px_#1f2328]">Road.</span></>} intro="Book your free class, ask about the On-ramp, or just walk in during class times and say hello." photo={p.cta} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[22px] border-2 border-[#1f2328] bg-white p-7"><p className={`${small} text-[#1f2328]/55`}>The box</p><p className="mt-3 text-lg font-semibold">{info.address}</p></div>
          <div className="rounded-[22px] border-2 border-[#1f2328] bg-[#ffd21f] p-7"><p className={`${small} text-[#1f2328]/60`}>Call or email</p><a href={tel} className={`${display} mt-3 block text-5xl`}>{info.phone.replace("+91 ", "")}</a><a href={`mailto:${info.email}`} className="mt-1 block font-semibold break-all">{info.email}</a></div>
          <div className="rounded-[22px] bg-[#1f2328] p-7 text-white"><p className={`${small} text-white/55`}>Open</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-white/60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <section className="bg-[#1f2328] py-20 text-white">
        <div className={wrap}><p className={`${small} text-white/45`}>Class times</p><div className="mt-6"><Times /></div></div>
      </section>
      <Free />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Asked at <span className="text-[#ffd21f] [-webkit-text-stroke:2px_#1f2328]">the rig.</span></>} intro="About starting out, memberships and what happens in class." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><p className={`sv-up ${display} text-8xl text-[#ffd21f] [-webkit-text-stroke:2px_#1f2328]`}>0{gi + 1}</p><h2 className={`sv-up ${display} text-5xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`ab-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Free />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles memberships, bookings, your health information and payments.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[22px] border-2 border-[#1f2328] bg-white p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[16px] bg-[#f4f3ef] p-5",
              tocTitle: `${small} text-[#1f2328]/55`,
              tocLink: "text-sm font-medium text-[#1f2328]/75 hover:underline hover:decoration-[#ffd21f] hover:decoration-4",
              section: "border-t-2 border-dashed border-[#1f2328]/15 py-8 first:border-0 first:pt-0",
              h2: "font-teko text-4xl uppercase",
              num: "mr-3 bg-[#ffd21f] px-1.5",
              p: "mt-4 leading-relaxed text-[#1f2328]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#1f2328]/75 before:mt-2 before:size-2 before:shrink-0 before:bg-[#ff3b30] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#ffd21f] [-webkit-text-stroke:2px_#1f2328]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>The <span className="text-[#ffd21f] [-webkit-text-stroke:2px_#1f2328]">terms.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
