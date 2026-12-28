import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, info, links, p, packs, services, team, to, week, zones, type Service } from "./data";

/*
 * Pulse HIIT Studio, the website: "The Interval Timer". The landing page is neon pink on black with a heartbeat line;
 * the website is the bright studio wall in between rounds: a live 20/10 interval timer, the five heart-rate zones
 * from blue to red, each class drawn as its own strip of work and rest, and class packs as silicone wristbands.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-rubik text-[11px] font-semibold tracking-[0.22em] uppercase";
const display = "font-kanit font-extrabold italic uppercase tracking-[-0.01em]";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const zoneColor = (z: number) => zones[z - 1][2];
const spectrum = "bg-[linear-gradient(90deg,#4aa3ff,#2fcf7a,#ffd21f,#ff8a1f,#ff2f6d)]";

/* ───────────────────────── Timer & zones ───────────────────────── */

/** A live interval timer: 20 seconds' work, 10 seconds' rest, on a loop. */
function Timer({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`} role="img" aria-label="An interval timer counting 20 seconds of work and 10 seconds of rest">
      <svg viewBox="0 0 300 300" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="150" cy="150" r="128" fill="none" stroke="#111114" strokeOpacity=".08" strokeWidth="22" />
        <circle className="pt-work" cx="150" cy="150" r="128" fill="none" stroke="#ff2f6d" strokeWidth="22" strokeLinecap="round" pathLength="100" strokeDasharray="100" />
        <circle className="pt-rest" cx="150" cy="150" r="128" fill="none" stroke="#4aa3ff" strokeWidth="22" strokeLinecap="round" pathLength="100" strokeDasharray="100" />
      </svg>
      <div aria-hidden className="absolute inset-[16%] grid place-items-center rounded-full bg-[#111114] text-white shadow-[0_30px_60px_-20px_rgb(17_17_20/0.6)]">
        <div className="text-center">
          <span className="relative block h-6">
            <span className={`pt-lw absolute inset-0 ${small} text-[#ff2f6d]`}>Work</span>
            <span className={`pt-lr absolute inset-0 ${small} text-[#4aa3ff]`}>Rest</span>
          </span>
          <span className={`pt-count block ${display} text-[clamp(4rem,9vw,7rem)] leading-none tabular-nums not-italic`} />
          <span className={`${small} text-white/50`}>Round 3 of 8</span>
        </div>
      </div>
    </div>
  );
}

/** The five heart-rate zones as a rising ladder, with classes placed on their peak zone. */
function Ladder({ list = services }: { list?: Service[] }) {
  return (
    <div className="grid grid-cols-5 items-end gap-2 md:gap-4">
      {zones.map(([z, n, c], i) => (
        <div key={z} className="flex flex-col items-center gap-3">
          <div className="flex min-h-[120px] w-full flex-col-reverse items-center gap-2">
            {list.filter((s) => s.zone === i + 1).map((s) => (
              <Link key={s.slug} href={to.service(s.slug)} className="w-full truncate rounded-full bg-white px-2 py-1.5 text-center text-[11px] font-bold shadow-[0_6px_14px_-8px_rgb(17_17_20/0.5)] ring-2 transition hover:-translate-y-0.5 md:text-sm" style={{ ["--tw-ring-color" as string]: c } as CSSProperties}>{s.name}</Link>
            ))}
          </div>
          <span className="sv-clip block w-full rounded-t-[14px]" style={{ background: c, height: `${60 + i * 46}px` }} />
          <span className="text-center"><span className={`${display} block text-lg md:text-2xl`}>{z}</span><span className="hidden text-xs text-[#111114]/60 sm:block">{n}</span></span>
        </div>
      ))}
    </div>
  );
}

/** One class drawn as its intervals: work in zone colour, rest in grey. */
function Strip({ s, tall }: { s: Service; tall?: boolean }) {
  return (
    <div className={`flex items-end gap-[3px] ${tall ? "h-28" : "h-10"}`} aria-label={`${s.rounds} rounds of ${s.work} seconds' work and ${s.rest} seconds' rest`} role="img">
      {Array.from({ length: s.rounds }, (_, i) => (
        <span key={i} className="flex h-full items-end gap-[3px]" style={{ flex: s.work + s.rest }}>
          <span className="pt-bar block h-full rounded-[4px]" style={{ flex: s.work, background: zoneColor(s.zone), animationDelay: `${i * 0.05}s` }} />
          <span className="block h-[38%] rounded-[4px] bg-[#111114]/15" style={{ flex: s.rest }} />
        </span>
      ))}
    </div>
  );
}

/** Class packs as silicone wristbands. */
function Bands() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {packs.map((pk, i) => (
        <div key={pk.n} className="sv-up flex flex-col items-center text-center">
          <div className={`pt-band relative grid h-28 w-full max-w-[300px] place-items-center rounded-full shadow-[inset_0_-10px_20px_rgb(0_0_0/0.18),inset_0_8px_14px_rgb(255_255_255/0.45),0_24px_40px_-24px_rgb(17_17_20/0.7)] ${i === 1 ? "md:-translate-y-4" : ""}`} style={{ background: pk.color, rotate: `${[-4, 2, -2][i]}deg` }}>
            <span className={`${display} text-4xl text-[#111114]/80 [text-shadow:0_1px_0_rgb(255_255_255/0.5)]`}>{pk.n}</span>
            {pk.hot && <span className="absolute -top-3 right-8 rounded-full bg-[#111114] px-3 py-1 text-xs font-bold text-white">Best value</span>}
          </div>
          <p className={`${display} mt-6 text-5xl`}>{pk.pr}</p>
          <p className="mt-1 font-semibold">{pk.c}</p>
          <p className="text-sm text-[#111114]/60">{pk.per}</p>
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Pulse HIIT Studio, home">
      <svg viewBox="0 0 40 40" className="size-10" aria-hidden>
        <circle cx="20" cy="20" r="17" fill="none" stroke={light ? "#fff" : "#111114"} strokeOpacity=".15" strokeWidth="5" />
        <circle cx="20" cy="20" r="17" fill="none" stroke="#ff2f6d" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray="66 100" transform="rotate(-90 20 20)" />
      </svg>
      <span className={`${display} text-2xl leading-none ${light ? "text-white" : "text-[#111114]"}`}>Pulse<span className="text-[#ff2f6d]">.</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <span aria-hidden className={`block h-1 ${spectrum}`} />
      <div className="border-b border-[#111114]/[calc(var(--sh)*0.1)] bg-[rgb(244_244_240/calc(0.7+var(--sh)*0.28))] backdrop-blur-lg">
        <div className={`${wrap} flex h-[74px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-white p-1.5 shadow-[0_6px_20px_-12px_rgb(17_17_20/0.4)] lg:flex">
            {links.map((l, i) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold transition ${l.key === active ? "bg-[#111114] text-white" : "hover:bg-[#111114]/5"}`}>
                <span aria-hidden className="size-2 rounded-full" style={{ background: zones[i + 1][2] }} />{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#book`} className={`hidden items-center gap-2 rounded-full bg-[#ff2f6d] px-5 py-3 ${display} text-[15px] text-white transition hover:bg-[#111114] sm:inline-flex`}>First class free <ArrowRight className="size-4" aria-hidden /></Link>
            <Menu
              id="pt-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex items-end gap-[3px]"><i className="block h-2 w-1 rounded-full bg-[#2fcf7a]" /><i className="block h-3.5 w-1 rounded-full bg-[#ffd21f]" /><i className="block h-5 w-1 rounded-full bg-[#ff2f6d]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#111114]"
              panelClassName="bg-[#f4f4f0] p-6 text-[#111114]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#111114] px-5 py-3 text-sm font-semibold text-white"
              linkClassName="block border-b border-[#111114]/10 py-4 font-kanit text-5xl font-extrabold italic uppercase transition hover:text-[#ff2f6d]"
              currentClassName="text-[#ff2f6d]"
              bottom={<a href={tel} className="block rounded-full bg-[#ff2f6d] py-4 text-center font-semibold text-white">Call 97112 23344</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111114] text-white">
      <span aria-hidden className={`block h-2 ${spectrum}`} />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-6 text-5xl leading-[0.95] md:text-6xl`}>20 on.<br />10 off.<br /><span className="text-[#ff2f6d]">Repeat.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/45`}>Studio</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#ff2f6d]">97112 23344</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#ff2f6d]">{info.email}</a>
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
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/45`}>© 2026 {info.legalName} · DLF CyberHub, Gurugram</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#111114] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, light, color = "#ff2f6d" }: { kicker: string; children: ReactNode; light?: boolean; color?: string }) {
  return (
    <div className="sv-up max-w-3xl">
      <p className={`flex items-center gap-3 ${small} ${light ? "text-white/60" : "text-[#111114]/60"}`}><span className="h-2 w-8 rounded-full" style={{ background: color }} />{kicker}</p>
      <h2 className={`${display} mt-4 text-[clamp(2.4rem,5.6vw,4.8rem)] leading-[0.92] ${light ? "text-white" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, zone = 5, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; zone?: number; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade flex items-center gap-3 ${small} text-[#111114]/60`}><span className="h-2 w-8 rounded-full" style={{ background: zoneColor(zone) }} />{kicker}</p>
          <h1 className={`ld-up ${display} mt-5 text-[clamp(3rem,7.6vw,7rem)] leading-[0.9]`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#111114]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative isolate lg:col-span-5" style={d(0.12)}>
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[36px]" />
            <span aria-hidden className="absolute -right-3 -bottom-3 -z-10 h-full w-full rounded-[36px]" style={{ background: zoneColor(zone) }} />
          </div>
        )}
      </div>
    </section>
  );
}

/** Classes as interval cards. */
function Classes({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <Link key={s.slug} href={to.service(s.slug)} className="group flex flex-col rounded-[28px] bg-white p-6 shadow-[0_14px_40px_-26px_rgb(17_17_20/0.5)] transition hover:-translate-y-1">
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full px-3 py-1 text-xs font-bold text-[#111114]" style={{ background: zoneColor(s.zone) }}>Zone {s.zone}</span>
            <span className="text-sm font-semibold text-[#111114]/60">{s.dur}</span>
          </div>
          <p className={`${display} mt-5 text-4xl leading-none`}>{s.name}</p>
          <p className="mt-3 flex-1 text-[#111114]/65">{s.line}</p>
          <div className="mt-6"><Strip s={s} /></div>
          <div className="mt-4 flex items-center justify-between text-sm font-semibold">
            <span>{s.work}s on · {s.rest}s off</span>
            <ArrowUpRight className="size-5 transition group-hover:rotate-45" aria-hidden />
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Book a free class. */
function Book({ preset }: { preset?: string }) {
  return (
    <section id="book" className="scroll-mt-28 bg-[#111114] py-20 text-white md:py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Try free" light>Your first class is on us.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/70">Book any class as your free trial. Bring water and a towel; we&apos;ll lend you a heart-rate strap.</p>
          <div className="sv-up mt-10 flex h-16 items-end gap-1.5" aria-hidden>
            {[30, 60, 40, 90, 55, 100, 45, 80, 35, 70].map((h, i) => <span key={i} className="pt-beat w-full rounded-t-[4px]" style={{ height: `${h}%`, background: zones[Math.min(4, Math.floor(h / 21))][2], animationDelay: `${i * 0.09}s` }} />)}
          </div>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[32px] bg-white p-6 text-[#111114] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "class", label: "Class", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[1].name, half: true },
                { name: "time", label: "Morning or evening?", type: "select", options: ["Morning", "Evening", "Saturday"], half: true },
                { name: "message", label: "Injuries or anything we should know", type: "textarea", rows: 3 },
              ]}
              submitLabel="Let's go"
              successTitle="You're in!"
              successMessage="Bring water, a towel and a bad attitude towards excuses. We'll message you to confirm."
              labelClassName="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#111114]/55"
              inputClassName="mt-1.5 w-full rounded-[14px] border-2 border-[#111114]/10 bg-[#f4f4f0] px-4 py-3 text-[#111114] outline-none transition focus:border-[#ff2f6d]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#ff2f6d] px-6 py-4 font-kanit text-lg font-extrabold italic uppercase text-white transition hover:bg-[#111114]"
              successClassName="rounded-[24px] bg-[#f4f4f0] p-8 text-center [&_h3]:font-kanit [&_h3]:text-4xl [&_h3]:font-extrabold [&_h3]:italic [&_h3]:uppercase"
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
      itemClassName="rounded-[22px] bg-white shadow-[0_10px_30px_-24px_rgb(17_17_20/0.6)]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-semibold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#111114]/70"
      icon={<Plus className="size-5 shrink-0 text-[#ff2f6d] transition group-open:rotate-45" aria-hidden />}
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
            <p className={`ld-fade flex items-center gap-3 ${small} text-[#111114]/60`}><span className={`h-2 w-10 rounded-full ${spectrum}`} />HIIT studio · DLF CyberHub · Gurugram</p>
            <h1 className={`ld-up ${display} mt-5 text-[clamp(3.6rem,10vw,9rem)] leading-[0.86]`} style={d(0.08)}>20 on.<br />10 off.<br /><span className="text-[#ff2f6d]">Feel it.</span></h1>
            <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#111114]/70" style={d(0.2)}>High-intensity intervals in 30 to 50 minutes, with your heart rate live on the wall and a coach calling the easier option for every move.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#book`} className={`inline-flex items-center gap-2 rounded-full bg-[#ff2f6d] px-7 py-4 ${display} text-lg text-white transition hover:bg-[#111114]`}>First class free <ArrowRight className="size-5" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#111114] px-7 py-4 font-semibold transition hover:bg-[#111114] hover:text-white">See the classes</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-5" style={d(0.15)}><Timer className="mx-auto w-full max-w-[440px]" /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Heart-rate zones" color="#ffd21f">Pick your zone.</Heading>
          <p className="sv-up mt-4 max-w-xl text-lg text-[#111114]/70">Every class peaks in a different zone. Wear a strap and watch yours live on the screen.</p>
          <div className="sv-up mt-14 rounded-[32px] bg-white p-5 pt-8 shadow-[0_20px_50px_-30px_rgb(17_17_20/0.5)] md:p-10"><Ladder /></div>
        </div>
      </section>

      <section className="bg-[#e9e9e3] py-20 md:py-28">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="Classes">Every class, drawn as intervals.</Heading>
            <Link href={to.services} className="sv-up inline-flex items-center gap-2 font-semibold text-[#ff2f6d]">All classes <ArrowRight className="size-5" aria-hidden /></Link>
          </div>
          <div className="mt-12"><Classes /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><Heading kicker="The week" color="#2fcf7a">Mornings and evenings.</Heading></div>
          <ul className="sv-kids grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {week.map(([dd, c, t], i) => (
              <li key={dd} className="flex items-center gap-4 rounded-[22px] bg-white p-5 shadow-[0_10px_30px_-24px_rgb(17_17_20/0.6)]">
                <span className={`grid size-14 shrink-0 place-items-center rounded-[16px] ${display} text-lg text-[#111114]`} style={{ background: zones[i % 5][2] }}>{dd}</span>
                <span><span className="block font-semibold">{c}</span><span className="text-sm text-[#111114]/60 tabular-nums">{t}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#e9e9e3] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Class packs" color="#4aa3ff">Strap one on.</Heading>
          <div className="mt-16"><Bands /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Coaches">Calling every round.</Heading>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {team.map((m, i) => (
            <div key={m.n} className="sv-up">
              <div className="relative">
                <Photo photo={m.photo} sizes="(min-width:640px) 30vw, 90vw" frameClassName="aspect-[4/5] rounded-[28px]" />
                <span className="absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold" style={{ background: zones[[4, 3, 1][i]][2] }}>{["Zone 5", "Zone 4", "Zone 2"][i]}</span>
              </div>
              <p className={`${display} mt-4 text-2xl`}>{m.n}</p>
              <p className="text-sm text-[#111114]/60">{m.r}</p>
            </div>
          ))}
        </div>
      </section>

      <Book />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Studio" title={<>Twenty stations. <span className="text-[#ff2f6d]">One playlist.</span></>} intro="Pulse is a HIIT studio on Level 2 of DLF CyberHub: twenty stations, treadmills, a sled track and a heart-rate screen on every wall. Classes are short, coached and built so beginners and athletes can share a room." photo={p.about} />

      <section className="bg-[#e9e9e3] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="How it works" color="#ffd21f">Intervals, not exhaustion.</Heading>
            <ul className="sv-kids mt-10 space-y-4">
              {[["Short work, real rest", "Hard bursts with planned recovery: that's what makes HIIT work."], ["An easier option for every move", "Coaches call them out live. You choose."], ["Your heart rate, on the wall", "Train in the right zone, not just harder."], ["Done in 30 to 50 minutes", "Fits before work or after it."]].map(([t, x], i) => (
                <li key={t} className="flex gap-4 rounded-[22px] bg-white p-5"><span className="mt-1 size-4 shrink-0 rounded-full" style={{ background: zones[i + 1][2] }} /><span><span className="block font-semibold">{t}</span><span className="text-[#111114]/65">{x}</span></span></li>
              ))}
            </ul>
          </div>
          <div className="sv-scale lg:col-span-6"><Timer className="mx-auto w-full max-w-[420px]" /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Coaches">Calling every round.</Heading>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {team.map((m) => (
            <div key={m.n} className="sv-up">
              <Photo photo={m.photo} sizes="(min-width:640px) 30vw, 90vw" frameClassName="aspect-[4/5] rounded-[28px]" />
              <p className={`${display} mt-4 text-2xl`}>{m.n}</p>
              <p className="text-sm text-[#111114]/60">{m.r}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#111114] py-20 text-white md:py-28">
        <div className={wrap}>
          <Heading kicker="The floor" light color="#2fcf7a">Built for intervals.</Heading>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[p.gallery[2], p.gallery[3], p.tall, p.s.boxing].map((ph, i) => (
              <div key={ph.src} className={`sv-up ${i % 2 ? "md:translate-y-10" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" frameClassName="aspect-[3/4] rounded-[24px]" /></div>
            ))}
          </div>
          <dl className="sv-kids mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[["20", "stations"], ["8", "treadmills"], ["1", "sled track"], ["5", "heart-rate zones on screen"]].map(([v, k], i) => (
              <div key={k} className="border-t-4 pt-4" style={{ borderColor: zones[i + 1][2] }}><dt className="sr-only">{k}</dt><dd className={`${display} text-5xl`}>{v}</dd><dd className="text-white/60">{k}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <Book />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Classes" title={<>Five classes. <span className="text-[#ff2f6d]">Five zones.</span></>} intro="From joint-friendly Low-Impact Burn to all-out Inferno. Every class is coached, with an easier option for every move. Mobility Reset, a 30-minute stretch and foam-roll class, is free with any pack." />
      <section className={`${wrap} pb-20`}><Classes /></section>
      <section className="bg-[#e9e9e3] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Heart-rate zones" color="#ffd21f">Where each class peaks.</Heading>
          <div className="sv-up mt-12 rounded-[32px] bg-white p-5 pt-8 md:p-10"><Ladder /></div>
        </div>
      </section>
      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Class packs" color="#4aa3ff">Strap one on.</Heading>
        <div className="mt-16"><Bands /></div>
      </section>
      <Book />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  const total = s.blocks.reduce((a, [, , n]) => a + n, 0);
  return (
    <Page current="service">
      <Cover kicker={`Zone ${s.zone} · ${zones[s.zone - 1][1]} · ${s.dur}`} title={s.name} intro={s.lead} photo={s.photo} zone={s.zone}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#book`} className={`inline-flex items-center gap-2 rounded-full bg-[#ff2f6d] px-7 py-4 ${display} text-lg text-white transition hover:bg-[#111114]`}>Try it free <ArrowRight className="size-5" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#111114] px-7 py-4 font-semibold transition hover:bg-[#111114] hover:text-white">All classes</Link>
        </div>
      </Cover>

      <section className="bg-[#e9e9e3] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The intervals" color={zoneColor(s.zone)}>{s.work} seconds on. {s.rest} off.</Heading>
          <div className="sv-up mt-12 rounded-[32px] bg-white p-6 md:p-10">
            <Strip s={s} tall />
            <div className="mt-4 flex flex-wrap justify-between gap-4 text-sm font-semibold text-[#111114]/65"><span>{s.rounds} rounds per block</span><span className="flex items-center gap-4"><span className="flex items-center gap-2"><span className="size-3 rounded-[3px]" style={{ background: zoneColor(s.zone) }} />Work</span><span className="flex items-center gap-2"><span className="size-3 rounded-[3px] bg-[#111114]/15" />Rest</span></span></div>
          </div>
        </div>
      </section>

      <section className={`${wrap} grid gap-12 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="The class" color={zoneColor(s.zone)}>Block by block.</Heading>
          <p className={`sv-up mt-10 ${small} text-[#111114]/55`}>On the floor</p>
          <ul className="sv-kids mt-3 flex flex-wrap gap-2">{s.kit.map((x) => <li key={x} className="rounded-full bg-white px-4 py-2 text-sm font-semibold">{x}</li>)}</ul>
        </div>
        <ol className="sv-kids space-y-3 lg:col-span-7">
          {s.blocks.map(([t, x, n], i) => (
            <li key={t} className="relative overflow-clip rounded-[22px] bg-white p-5">
              <span aria-hidden className="absolute inset-y-0 left-0 opacity-15" style={{ width: `${(n / total) * 100}%`, background: zones[Math.min(4, Math.max(0, i === 0 || i === s.blocks.length - 1 ? 0 : s.zone - 1))][2] }} />
              <span className="relative flex items-center justify-between gap-4"><span><span className={`${display} block text-2xl`}>{t}</span><span className="text-[#111114]/65">{x}</span></span><span className="text-sm font-semibold text-[#111114]/55">{Math.round((n / total) * Number.parseInt(s.dur, 10))} min</span></span>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#111114] py-20 text-white md:py-24">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <Timer className="sv-scale mx-auto w-full max-w-[340px]" />
          <div>
            <Heading kicker="Questions" light color={zoneColor(s.zone)}>Before you sweat.</Heading>
            <div className="mt-8 text-[#111114]"><Questions name={`pt-${s.slug}`} items={s.faq} /></div>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Other classes">Change zones.</Heading>
        <div className="mt-12"><Classes list={others.slice(0, 3)} /></div>
      </section>

      <Book preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Try free" title={<>Level 2, <span className="text-[#ff2f6d]">CyberHub.</span></>} intro="Book your free first class, or drop by before or after work. Lockers, showers and towels are all on site." photo={p.cta} zone={3} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[28px] bg-white p-7"><p className={`${small} text-[#111114]/55`}>Studio</p><p className="mt-3 text-lg">{info.address}</p></div>
          <div className="rounded-[28px] bg-[#ff2f6d] p-7 text-white"><p className={`${small} text-white/75`}>Call or WhatsApp</p><a href={tel} className={`${display} mt-3 block text-4xl`}>97112 23344</a><a href={`mailto:${info.email}`} className="mt-2 block break-all">{info.email}</a></div>
          <div className="rounded-[28px] bg-[#111114] p-7 text-white"><p className={`${small} text-white/55`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-white/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Before <span className="text-[#ff2f6d]">you sweat.</span></>} intro="About your first class, bookings, and training by heart rate." zone={4} />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className={`sv-up inline-block rounded-full px-3 py-1 text-xs font-bold`} style={{ background: zones[[1, 3, 4][gi]][2] }}>{zones[[1, 3, 4][gi]][0]}</span>
                <h2 className={`sv-up ${display} mt-4 text-4xl`}>{group}</h2>
              </div>
              <div className="lg:col-span-8"><Questions name={`pt-faq-${gi}`} items={items} /></div>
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
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, heart-rate and health information, payments and personal details.`} zone={1} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[32px] bg-white p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[22px] bg-[#f4f4f0] p-5",
              tocTitle: `${small} text-[#111114]/55`,
              tocLink: "text-sm text-[#111114]/75 hover:text-[#ff2f6d] [&>span]:font-bold [&>span]:text-[#ff2f6d]",
              section: "border-t border-[#111114]/10 py-8 first:border-0 first:pt-0",
              h2: "font-kanit text-3xl font-extrabold italic uppercase",
              num: "mr-3 text-[#ff2f6d]",
              p: "mt-4 leading-relaxed text-[#111114]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#111114]/75 before:mt-1.5 before:size-3 before:shrink-0 before:rounded-full before:bg-[linear-gradient(90deg,#ffd21f,#ff2f6d)] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#ff2f6d]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#ff2f6d]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
