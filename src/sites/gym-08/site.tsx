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
import { faq, info, links, p, prices, services, team, to, type Service } from "./data";

/*
 * Velocity Spin, the website: "The Console". The landing page is an ultraviolet gradient with beat bars; the website
 * is the room with the lights off: black, with lime, coral, cyan and pink LEDs. A bike console reads live cadence and
 * watts, every ride is a record spinning on a turntable with its setlist as a waveform, and you can pick your own bike
 * on a map of the room's 52 bikes (no script, just radios).
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const display = "font-unbounded font-bold tracking-[-0.04em]";
const small = "font-figtree text-[11px] font-bold tracking-[0.28em] uppercase";
const lime = "#c6ff3d";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Studio pieces ───────────────────────── */

/** A bike console: cadence, watts and resistance, all moving. */
function Console({ s = services[0], className = "" }: { s?: Service; className?: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className={`relative rounded-[32px] border border-white/10 bg-[#141419] p-6 shadow-[0_40px_80px_-40px_rgb(198_255_61/0.35)] ${className}`} role="img" aria-label={`Bike console: about ${s.rpm} RPM at ${s.load}% resistance`}>
      <div className="flex items-center justify-between">
        <span className={`${small} text-white/45`}>{s.name}</span>
        <span className="flex items-center gap-2 text-xs font-bold text-white/60"><span className="vs-live size-2 rounded-full" style={{ background: s.color }} />LIVE</span>
      </div>
      <div className="mt-5 grid grid-cols-2 items-center gap-6">
        <div className="relative mx-auto size-36">
          <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden>
            <circle cx="60" cy="60" r={r} fill="none" stroke="#ffffff14" strokeWidth="10" />
            <circle cx="60" cy="60" r={r} fill="none" stroke={s.color} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} className="vs-load" style={{ "--off": c * (1 - s.load / 100), "--full": c } as CSSProperties} />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-center"><span><span className={`${display} block text-3xl`}>{s.load}%</span><span className="text-[10px] font-bold tracking-[0.2em] text-white/45">RESISTANCE</span></span></span>
        </div>
        <dl className="space-y-4">
          <div><dt className="text-[10px] font-bold tracking-[0.2em] text-white/45">CADENCE</dt><dd className={`${display} text-4xl`}><span className="vs-rpm" style={{ "--lo": s.rpm - 6, "--hi": s.rpm + 6 } as CSSProperties} /> <span className="text-sm text-white/45">rpm</span></dd></div>
          <div><dt className="text-[10px] font-bold tracking-[0.2em] text-white/45">POWER</dt><dd className={`${display} text-4xl`} style={{ color: s.color === "#ffffff" ? lime : s.color }}><span className="vs-watt" style={{ "--lo": 140 + s.load, "--hi": 190 + s.load * 2 } as CSSProperties} /> <span className="text-sm text-white/45">W</span></dd></div>
        </dl>
      </div>
      <div aria-hidden className="mt-6 flex h-10 items-end gap-[3px]">
        {Array.from({ length: 36 }, (_, i) => <span key={i} className="vs-eq flex-1 rounded-full" style={{ background: s.color, height: `${30 + ((i * 41) % 70)}%`, animationDelay: `${-((i * 7) % 10) / 10}s` }} />)}
      </div>
    </div>
  );
}

/** A record on a turntable, in a ride's colour. */
function Record({ s, size = "w-full" }: { s: Service; size?: string }) {
  return (
    <div className={`relative aspect-square ${size}`} aria-hidden>
      <div className="vs-spin absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle,#0b0b0f_0_2px,#1b1b22_2px_4px)] shadow-[0_30px_60px_-30px_#000]">
        <span className="absolute inset-[32%] grid place-items-center rounded-full text-center" style={{ background: s.color }}>
          <span className="font-unbounded text-[9px] leading-tight font-bold text-black uppercase">{s.name}<br /><span className="font-figtree font-semibold opacity-70">{s.side}</span></span>
        </span>
        <span className="absolute inset-[48.5%] rounded-full bg-[#0b0b0f]" />
      </div>
      <span className="absolute -top-2 -right-2 h-[58%] w-3 origin-top rotate-[24deg] rounded-full bg-gradient-to-b from-[#d9d9de] to-[#7d7d86]" />
    </div>
  );
}

/** A setlist as a waveform: width is the track, height is the BPM. */
function Setlist({ s }: { s: Service }) {
  return (
    <ol className="grid gap-3">
      {s.tracks.map(([part, genre, bpm], i) => (
        <li key={part} className="sv-up grid grid-cols-[2rem_1fr_auto] items-center gap-4 rounded-[18px] bg-white/[0.04] p-4 ring-1 ring-white/10">
          <span className={`${display} text-white/35`}>{String(i + 1).padStart(2, "0")}</span>
          <span><span className="block font-semibold">{part}</span><span className="text-sm text-white/55">{genre}</span></span>
          <span className="flex items-end gap-[3px]" aria-label={bpm ? `${bpm} beats per minute` : "No music"}>
            {Array.from({ length: 10 }, (_, k) => <span key={k} className="vs-eq w-1.5 rounded-full" style={{ height: `${bpm ? 6 + (((k * 37) % 10) + 2) * (bpm / 60) : 4}px`, background: s.color, animationDelay: `${-k * 0.13}s`, animationDuration: bpm ? `${60 / bpm * 2}s` : "0s" }} />)}
            <span className="ml-3 w-14 text-right text-sm font-bold text-white/70">{bpm ? `${bpm}` : "—"}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** The room: pick a bike. Radios only. Some bikes are already booked. */
function BikeMap() {
  const rows = [8, 9, 10, 11, 14];
  let n = 0;
  const taken = new Set([3, 6, 11, 12, 15, 20, 21, 27, 30, 33, 38, 41, 44, 47, 50]);
  return (
    <fieldset className="min-w-0 rounded-[32px] border border-white/10 bg-[#141419] px-3 py-5 sm:p-5 md:p-8">
      <legend className="sr-only">Pick a bike</legend>
      <div className="mx-auto mb-6 w-max rounded-full bg-[#c6ff3d] px-6 py-2 text-xs font-bold tracking-[0.2em] text-black">INSTRUCTOR</div>
      <div className="space-y-2.5">
        {rows.map((count, r) => (
          <div key={r} className="flex justify-center gap-1 sm:gap-1.5 md:gap-2.5">
            {Array.from({ length: count }, () => {
              n += 1;
              const id = n;
              const off = taken.has(id);
              return (
                <label key={id} className={`grid size-[17px] place-items-center rounded-[5px] text-[7px] font-bold transition sm:size-7 sm:rounded-[8px] sm:text-[10px] md:size-10 md:text-xs ${off ? "cursor-not-allowed bg-white/5 text-white/20" : "cursor-pointer bg-white/10 text-white/75 hover:bg-white/20 has-[:checked]:bg-[#c6ff3d] has-[:checked]:text-black has-[:checked]:shadow-[0_0_20px_#c6ff3d] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white"}`}>
                  <input type="radio" name="vs-bike" value={id} disabled={off} className="sr-only" aria-label={`Bike ${id}${off ? ", booked" : ""}`} />
                  {id}
                </label>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-5 text-xs text-white/55">
        <span className="flex items-center gap-2"><i className="size-3 rounded bg-white/10" />Free</span>
        <span className="flex items-center gap-2"><i className="size-3 rounded bg-white/5 ring-1 ring-white/10" />Booked</span>
        <span className="flex items-center gap-2"><i className="size-3 rounded bg-[#c6ff3d]" />Yours</span>
      </div>
    </fieldset>
  );
}

/** The Power leaderboard, racing. */
function Leaderboard() {
  const riders: [string, number][] = [["NEON_N", 96], ["Rhea S", 88], ["ketan.k", 81], ["You", 74], ["MOMO", 66]];
  return (
    <ol className="space-y-3">
      {riders.map(([n, w], i) => (
        <li key={n} className="grid grid-cols-[1.5rem_6rem_1fr] items-center gap-3">
          <span className={`${display} text-white/40`}>{i + 1}</span>
          <span className={`truncate font-semibold ${n === "You" ? "text-[#c6ff3d]" : ""}`}>{n}</span>
          <span className="h-4 overflow-clip rounded-full bg-white/10"><span className="vs-race block h-full rounded-full" style={{ width: `${w}%`, background: n === "You" ? lime : "#5cd6ff", animationDelay: `${i * 0.12}s` }} /></span>
        </li>
      ))}
    </ol>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Velocity Spin, home">
      <span aria-hidden className="vs-spin relative grid size-10 place-items-center rounded-full border-[3px] border-[#c6ff3d]">
        <span className="h-full w-[3px] bg-[#c6ff3d]" /><span className="absolute h-[3px] w-full bg-[#c6ff3d]" />
      </span>
      <span className={`${display} text-xl lowercase`}>velocity<span className="text-[#c6ff3d]">.</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-white/[calc(var(--sh)*0.08)] bg-[rgb(11_11_15/calc(0.6+var(--sh)*0.35))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition ${l.key === active ? "bg-[#c6ff3d] text-black" : "text-white/75 hover:text-white"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#bike`} className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-bold text-black transition hover:bg-[#c6ff3d] sm:inline-flex">First ride free <ArrowRight className="size-4" aria-hidden /></Link>
            <Menu
              id="vs-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex items-end gap-[3px]"><i className="vs-eq block h-4 w-[3px] rounded-full bg-black" /><i className="vs-eq block h-5 w-[3px] rounded-full bg-black [animation-delay:-.3s]" /><i className="vs-eq block h-3 w-[3px] rounded-full bg-black [animation-delay:-.6s]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#c6ff3d]"
              panelClassName="bg-[#0b0b0f] p-6 text-white"
              top={<Logo />}
              closeClassName="rounded-full bg-white px-5 py-3 text-sm font-bold text-black"
              linkClassName="block border-b border-white/10 py-4 font-unbounded text-3xl font-bold tracking-tight transition hover:text-[#c6ff3d]"
              currentClassName="text-[#c6ff3d]"
              bottom={<a href={tel} className="block rounded-full bg-[#c6ff3d] py-4 text-center font-bold text-black">Call the studio</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-clip border-t border-white/10 bg-[#07070a]">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo />
          <p className={`${display} mt-8 text-[clamp(2.4rem,5vw,4rem)] leading-[1]`}>Lights off.<br /><span className="text-[#c6ff3d]">Volume up.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/40`}>The studio</p>
          <p className="mt-4 text-white/75">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/75 hover:text-[#c6ff3d]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-white/75 hover:text-[#c6ff3d]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-white/40`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/70 transition hover:text-[#c6ff3d]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div aria-hidden className="flex h-2">{services.map((s) => <span key={s.slug} className="flex-1" style={{ background: s.color }} />)}</div>
      <p className={`${wrap} py-6 text-xs text-white/40`}>© 2026 {info.legalName} · Lower Parel, Mumbai</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#c6ff3d] focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, center, color = lime }: { kicker: string; children: ReactNode; center?: boolean; color?: string }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`${small} flex items-center gap-3 ${center ? "justify-center" : ""}`} style={{ color }}><span className="h-px w-8" style={{ background: color }} />{kicker}</p>
      <h2 className={`${display} mt-5 text-[clamp(2.2rem,5vw,4.4rem)] leading-[1]`}>{children}</h2>
    </div>
  );
}

function Glow({ color = lime, className = "" }: { color?: string; className?: string }) {
  return <span aria-hidden className={`pointer-events-none absolute -z-10 size-[520px] rounded-full opacity-25 blur-[120px] ${className}`} style={{ background: color }} />;
}

function Cover({ kicker, title, intro, color = lime, side, children }: { kicker: string; title: ReactNode; intro: string; color?: string; side?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate">
      <Glow color={color} className="-top-40 -left-40" />
      <div className={`${wrap} grid items-center gap-12 pt-14 pb-16 md:pt-20 ${side ? "lg:grid-cols-12" : ""}`}>
        <div className={side ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small}`} style={{ color }}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-5 text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.95] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-white/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {side && <div className="ld-scale lg:col-span-5" style={d(0.15)}>{side}</div>}
      </div>
    </section>
  );
}

function Rides({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <Link key={s.slug} href={to.service(s.slug)} className="group relative isolate flex flex-col overflow-clip rounded-[28px] bg-[#141419] p-6 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-white/30">
          <span aria-hidden className="absolute -top-24 -right-24 -z-10 size-56 rounded-full opacity-0 blur-3xl transition group-hover:opacity-40" style={{ background: s.color }} />
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full px-3 py-1 text-xs font-bold text-black" style={{ background: s.color }}>{s.bpm}</span>
            <div className="w-24 transition group-hover:rotate-12"><Record s={s} /></div>
          </div>
          <p className={`${display} mt-4 text-3xl`}>{s.name}</p>
          <p className="mt-1 text-sm font-semibold text-white/45">{s.side} · {s.mins} min</p>
          <p className="mt-3 flex-1 text-white/70">{s.line}</p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: s.color }}>See the setlist <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
        </Link>
      ))}
    </div>
  );
}

function Prices() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {prices.map(([n, pr, note], i) => (
        <div key={n} className={`sv-up relative flex flex-col overflow-clip rounded-[24px] p-6 ${i === 2 ? "bg-[#c6ff3d] text-black" : "bg-[#141419] ring-1 ring-white/10"}`}>
          <span aria-hidden className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-[#0b0b0f]" />
          <span aria-hidden className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-[#0b0b0f]" />
          <p className={`${small} ${i === 2 ? "text-black/60" : "text-white/45"}`}>{n}</p>
          <p className={`${display} mt-4 text-5xl`}>{pr}</p>
          <p className={`mt-auto border-t border-dashed pt-4 text-sm ${i === 2 ? "border-black/25 text-black/70" : "border-white/15 text-white/60"}`}>{note}</p>
        </div>
      ))}
    </div>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="bike" className="relative isolate scroll-mt-28 overflow-clip py-20 md:py-28">
      <Glow className="-right-40 bottom-0" color="#ff5ce1" />
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <Heading kicker="Claim your bike">Front row, or hide at the back.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg text-white/70">Tap a free bike to see how the room works, then tell us your ride. No judgement either way.</p>
          <div className="sv-up mt-10"><BikeMap /></div>
        </div>
        <div className="sv-up lg:col-span-6">
          <div className="rounded-[32px] bg-white p-6 text-black md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "ride", label: "Ride", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? "First Ride", half: true },
                { name: "date", label: "Date", type: "date", required: true, half: true },
                { name: "bike", label: "Bike number (optional)", type: "number", half: true },
                { name: "shoe", label: "Shoe size (UK)", type: "number", half: true },
              ]}
              submitLabel="Lock in my bike"
              successTitle="Bike locked in."
              successMessage="Arrive 15 minutes early so we can set up your saddle and shoes."
              labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-black/55"
              inputClassName="mt-1.5 w-full rounded-[14px] border border-black/15 bg-[#f3f3f0] px-4 py-3 outline-none transition focus:border-black"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-black px-6 py-4 font-bold text-[#c6ff3d] transition hover:bg-[#222]"
              successClassName="rounded-[24px] bg-[#c6ff3d] p-8 text-center [&_h3]:font-unbounded [&_h3]:text-2xl [&_h3]:font-bold"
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
      itemClassName="rounded-[22px] bg-[#141419] ring-1 ring-white/10 open:ring-[#c6ff3d]/50"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-semibold"
      answerClassName="px-5 pb-5 leading-relaxed text-white/65"
      icon={<Plus className="size-5 shrink-0 text-[#c6ff3d] transition group-open:rotate-45" aria-hidden />}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative isolate">
        <Glow className="-top-40 -left-40" />
        <Glow color="#ff5ce1" className="top-40 -right-60" />
        <div className={`${wrap} grid items-center gap-12 pt-14 pb-20 md:pt-20 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <p className={`ld-fade ${small} text-[#c6ff3d]`}>52 bikes · Lower Parel</p>
            <h1 className={`ld-blur ${display} mt-5 text-[clamp(3.2rem,9vw,8rem)] leading-[0.92]`} style={d(0.08)}>Ride the<br /><span className="bg-gradient-to-r from-[#c6ff3d] via-[#5cd6ff] to-[#ff5ce1] bg-clip-text text-transparent">beat.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-white/70" style={d(0.2)}>Forty-five minutes. Fifty-two bikes. One playlist. Indoor cycling in the dark, lit only by the music.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#bike`} className="inline-flex items-center gap-2 rounded-full bg-[#c6ff3d] px-7 py-4 font-bold text-black transition hover:bg-white">Your first ride is free <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold ring-1 ring-white/25 transition hover:bg-white/10">The rides</Link>
            </div>
          </div>
          <div className="ld-scale relative lg:col-span-5" style={d(0.15)}>
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[32px]" className="contrast-110 saturate-[1.2]" />
            <Console className="absolute -bottom-10 -left-6 w-[300px] max-md:hidden md:-left-16" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The rides">Five records on rotation.</Heading>
          <div className="mt-14"><Rides /></div>
        </div>
      </section>

      <section className="relative isolate overflow-clip bg-[#101015] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="mx-auto w-full max-w-sm lg:col-span-5"><Record s={services[0]} /></div>
          <div className="lg:col-span-7">
            <Heading kicker="Tonight's setlist">Rhythm 45, track by track.</Heading>
            <div className="mt-10"><Setlist s={services[0]} /></div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Power Intervals" color="#5cd6ff">Watts on the big screen.</Heading>
            <p className="sv-up mt-6 text-lg text-white/70">Ride with a nickname, chase your own numbers, or switch the leaderboard off. It&apos;s your bike.</p>
            <div className="sv-up mt-10"><Leaderboard /></div>
          </div>
          <div className="sv-up lg:col-span-7"><Console s={services[2]} /></div>
        </div>
      </section>

      <section className="bg-[#101015] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Instructors" center>Your DJs on wheels.</Heading>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {team.map((m) => (
              <div key={m.n} className="sv-up rounded-[28px] bg-[#141419] p-4 ring-1 ring-white/10">
                {m.photo ? <Photo photo={m.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-square rounded-[20px]" /> : <div className="grid aspect-square place-items-center rounded-[20px] bg-[repeating-radial-gradient(circle,#0b0b0f_0_3px,#1b1b22_3px_6px)]"><span className={`${display} grid size-28 place-items-center rounded-full text-3xl text-black`} style={{ background: m.c }}>{m.n.split(" ").map((x) => x[0]).join("")}</span></div>}
                <div className="flex items-center justify-between p-3 pt-5"><span><span className={`${display} block text-xl`}>{m.n}</span><span className="text-sm text-white/55">{m.s}</span></span><span className="size-4 rounded-full" style={{ background: m.c, boxShadow: `0 0 18px ${m.c}` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Pick your pace" center>Shoes, towels and water included.</Heading>
          <div className="mt-14"><Prices /></div>
        </div>
      </section>

      <Book />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The studio" title={<>A dark room <span className="text-[#c6ff3d]">with a great sound system.</span></>} intro="Velocity is one big studio in Lower Parel: 52 bikes in tiered rows, a sound system tuned for the room, and LEDs that follow the music. Plus showers, lockers and very good towels." side={<Photo photo={p.about} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[32px]" />} />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How we ride">Four rules on the wall.</Heading>
          <ol className="sv-kids mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[["Your bike, your ride", "Resistance is yours to set."], ["The beat leads", "Every move is on the music."], ["Nobody watches", "It's dark for a reason."], ["Leave it on the bike", "Then shower, and go home happy."]].map(([t, x], i) => (
              <li key={t} className="rounded-[24px] bg-[#141419] p-6 ring-1 ring-white/10"><span className="block h-1.5 w-12 rounded-full" style={{ background: services[i].color }} /><p className={`${display} mt-5 text-2xl`}>{t}</p><p className="mt-2 text-white/65">{x}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#101015] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The room">Lights low.</Heading>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[p.gallery[1], p.gallery[3], p.gallery[4], p.gallery[5]].map((ph, i) => (
              <div key={ph.src} className={`sv-up ${i % 2 ? "md:mt-10" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" frameClassName="aspect-[3/4] rounded-[24px]" /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The bikes">Every bike has a screen.</Heading>
            <ul className="sv-kids mt-8 space-y-3">{["Belt drive, near-silent", "Magnetic resistance, 1–100%", "Cadence and watts on screen", "Clip-in pedals with cages", "Saddle and bars adjust four ways"].map((x, i) => <li key={x} className="flex items-center gap-3 text-lg"><span aria-hidden className="size-2.5 rounded-full" style={{ background: services[i].color }} />{x}</li>)}</ul>
          </div>
          <div className="sv-up lg:col-span-7"><Console s={services[1]} /></div>
        </div>
      </section>

      <Book />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The rides" title={<>Five records. <span className="text-[#c6ff3d]">Pick a side.</span></>} intro="From the free First Ride to Friday's Theme Night. Every ride is 45 minutes unless it says otherwise, with shoes, towels and water included." />
      <section className={`${wrap} pb-24`}><Rides /></section>
      <section className="bg-[#101015] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Pick your pace" center>One price list.</Heading>
          <div className="mt-14"><Prices /></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  const accent = s.color === "#ffffff" ? lime : s.color;
  return (
    <Page current="service">
      <Cover kicker={`${s.side} · ${s.mins} min`} title={s.name} intro={s.lead} color={accent} side={<div className="relative"><Photo photo={s.photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[32px]" /><div className="absolute -bottom-8 -left-8 w-36 md:w-44"><Record s={s} /></div></div>}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#bike`} className="inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold text-black transition hover:bg-white" style={{ background: accent }}>Book this ride <ArrowRight className="size-4" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold ring-1 ring-white/25 transition hover:bg-white/10">All rides</Link>
        </div>
      </Cover>

      <section className="bg-[#101015] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="On your console" color={accent}>What it feels like.</Heading>
            <Console s={s} className="sv-up mt-10" />
          </div>
          <div className="lg:col-span-7">
            <Heading kicker="The setlist" color={accent}>Track by track.</Heading>
            <div className="mt-10"><Setlist s={s} /></div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Good for" color={accent}>Who rides it.</Heading>
            <ul className="sv-kids mt-8 flex flex-wrap gap-2">{s.for.map((x) => <li key={x} className="rounded-full bg-white/[0.06] px-4 py-2 ring-1 ring-white/10">{x}</li>)}</ul>
          </div>
          <div className="lg:col-span-7">
            <Heading kicker="Questions" color={accent}>Before you clip in.</Heading>
            <div className="mt-8"><Questions name={`vs-${s.slug}`} items={s.faq} /></div>
          </div>
        </div>
      </section>

      <section className="bg-[#101015] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Flip the record">Other rides.</Heading>
          <div className="mt-14"><Rides list={others.slice(0, 3)} /></div>
        </div>
      </section>

      <Book preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Book a bike" title={<>Lower Parel, <span className="text-[#c6ff3d]">lights off.</span></>} intro="Book your free first ride, ask about private Theme Nights, or call the front desk." side={<Photo photo={p.gallery[3]} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[32px]" />} />
      <section className={`${wrap} pb-12`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[24px] bg-[#141419] p-7 ring-1 ring-white/10"><p className={`${small} text-white/45`}>Studio</p><p className="mt-3 text-lg">{info.address}</p></div>
          <div className="rounded-[24px] bg-[#c6ff3d] p-7 text-black"><p className={`${small} text-black/60`}>Front desk</p><a href={tel} className={`${display} mt-3 block text-2xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block font-semibold break-all">{info.email}</a></div>
          <div className="rounded-[24px] bg-[#141419] p-7 ring-1 ring-white/10"><p className={`${small} text-white/45`}>Rides run</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-white/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Before you <span className="text-[#c6ff3d]">clip in.</span></>} intro="About your first ride, booking a bike and what to expect in the studio." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><div className="sv-up w-24"><Record s={services[gi]} /></div><h2 className={`sv-up ${display} mt-6 text-3xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`vs-faq-${gi}`} items={items} /></div>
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
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles bookings, ride data, payments and your personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[32px] bg-[#141419] p-6 ring-1 ring-white/10 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[20px] bg-white/[0.04] p-5 ring-1 ring-white/10",
              tocTitle: `${small} text-white/45`,
              tocLink: "text-sm text-white/70 hover:text-[#c6ff3d]",
              section: "border-t border-white/10 py-8 first:border-0 first:pt-0",
              h2: "font-unbounded text-2xl font-bold tracking-tight",
              num: "mr-3 text-[#c6ff3d]",
              p: "mt-4 leading-relaxed text-white/70",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-white/70 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#c6ff3d] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#c6ff3d]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#c6ff3d]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
