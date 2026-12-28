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
import { board, events, faq, info, links, p, plans, services, team, to, type Service, type Tool } from "./data";

/*
 * Gearhead Collective, the website: "The Shadow Board". The landing page is a photocopied garage zine; the website is
 * the garage wall itself: a pegboard where every service hangs as a tool over its painted outline, a time-clock punch
 * card for each membership, the bay booking whiteboard with magnets, flyers with tear-off tabs, and a membership card.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-dm-sans text-[11px] font-bold tracking-[0.22em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const peg = "bg-[#2f5d4a] bg-[radial-gradient(circle,#1d3d30_0_3px,transparent_3.5px)] bg-[length:26px_26px]";
const hours = ["10 am", "11", "12 pm", "1", "2", "3", "4", "5"];

/* ───────────────────────── The wall ───────────────────────── */

/** A tool drawn from simple shapes, as a silhouette or in steel. */
function ToolShape({ tool, fill, hole }: { tool: Tool; fill: string; hole: string }) {
  switch (tool) {
    case "wrench":
      return (<><circle cx="50" cy="46" r="27" fill={fill} /><rect x="39" y="60" width="22" height="190" rx="10" fill={fill} /><circle cx="50" cy="262" r="21" fill={fill} /><rect x="40" y="12" width="20" height="34" rx="3" fill={hole} /><circle cx="50" cy="262" r="9" fill={hole} /></>);
    case "socket":
      return (<><circle cx="50" cy="60" r="34" fill={fill} /><rect x="40" y="88" width="20" height="190" rx="10" fill={fill} /><circle cx="50" cy="60" r="15" fill={hole} /><rect x="44" y="54" width="12" height="12" fill={fill} /></>);
    case "screwdriver":
      return (<><rect x="28" y="18" width="44" height="112" rx="20" fill={fill} /><rect x="45" y="128" width="10" height="140" fill={fill} /><path d="M43 266h14l-4 14h-6z" fill={fill} /><rect x="38" y="34" width="4" height="80" rx="2" fill={hole} opacity=".5" /><rect x="58" y="34" width="4" height="80" rx="2" fill={hole} opacity=".5" /></>);
    case "torch":
      return (<><path d="M42 16h16l4 54H38z" fill={fill} /><rect x="32" y="70" width="36" height="150" rx="14" fill={fill} /><rect x="38" y="120" width="24" height="10" rx="3" fill={hole} /><path d="M50 220c0 30-26 30-26 60" stroke={fill} strokeWidth="10" fill="none" strokeLinecap="round" /></>);
    case "hammer":
      return (<><rect x="8" y="20" width="84" height="42" rx="8" fill={fill} /><rect x="42" y="60" width="16" height="220" rx="8" fill={fill} /><rect x="8" y="20" width="16" height="42" rx="4" fill={hole} opacity=".35" /></>);
  }
}

/** A tool hanging over its painted outline. Lift it to see the shadow. */
function Hanging({ tool, id }: { tool: Tool; id: string }) {
  return (
    <svg viewBox="0 0 100 300" className="h-full w-auto overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={`gh-steel-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#8d979c" /><stop offset=".45" stopColor="#eef2f3" /><stop offset=".6" stopColor="#c3cbce" /><stop offset="1" stopColor="#6f7a80" />
        </linearGradient>
      </defs>
      <g><ToolShape tool={tool} fill="#14201b" hole="#2f5d4a" /></g>
      <g className="gh-tool"><ToolShape tool={tool} fill={`url(#gh-steel-${id})`} hole="#2f5d4a" /></g>
    </svg>
  );
}

/** The pegboard: every service hangs as a tool. */
function ShadowBoard({ list = services, compact }: { list?: Service[]; compact?: boolean }) {
  return (
    <div className={`relative rounded-[18px] border-[10px] border-[#c9a46a] ${peg} p-5 shadow-[inset_0_0_40px_rgb(0_0_0/0.35),0_30px_60px_-30px_rgb(20_32_27/0.8)] md:p-8`}>
      <div className={`grid gap-x-4 gap-y-8 ${compact ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
        {list.map((s, i) => (
          <Link key={s.slug} href={to.service(s.slug)} className="group flex flex-col items-center text-center">
            <span className="gh-swing relative flex h-48 items-start justify-center md:h-56" style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
              <span aria-hidden className="absolute -top-1 left-1/2 z-10 size-3 -translate-x-1/2 rounded-full bg-[#c3cbce] shadow-[0_2px_2px_#000]" />
              <Hanging tool={s.tool} id={`${s.slug}${compact ? "-c" : ""}`} />
            </span>
            <span className="mt-4 rounded-[4px] bg-[#ffcc00] px-3 py-1.5 font-bricolage text-[15px] leading-tight font-extrabold text-[#14201b] shadow-[0_3px_0_#14201b] transition group-hover:-translate-y-0.5 group-hover:bg-white">{s.name}</span>
            <span className="mt-2 text-xs font-semibold text-[#ece8de]/75">{s.price} <span className="text-[#ece8de]/50">{s.unit.split(" · ")[0]}</span></span>
          </Link>
        ))}
      </div>
      <p className="mt-6 text-center text-xs font-semibold tracking-[0.2em] text-[#ece8de]/50 uppercase">Lift a tool · tools back on the board before you leave</p>
    </div>
  );
}

/** A time-clock punch card for one membership. */
function PunchCard({ plan, i }: { plan: (typeof plans)[number]; i: number }) {
  return (
    <div className={`sv-up relative rounded-[6px] bg-[#f8f4e8] p-5 shadow-[0_24px_40px_-26px_rgb(20_32_27/0.7)] ${i === 1 ? "md:-translate-y-6" : ""}`}>
      <div className="flex items-center justify-between border-b-2 border-[#14201b] pb-3">
        <span className={`${small} text-[#14201b]/60`}>Gearhead · time card</span>
        <span className="rounded-[3px] px-2 py-0.5 font-bricolage text-xs font-extrabold" style={{ background: plan.color, color: plan.color === "#d7261e" ? "#fff" : "#14201b" }}>No. {String(i + 1).padStart(3, "0")}</span>
      </div>
      <p className="mt-5 font-bricolage text-5xl font-extrabold tracking-tight">{plan.n}</p>
      <p className="mt-1 font-bricolage text-3xl font-bold">{plan.price}<span className="text-base font-semibold text-[#14201b]/55">{plan.per}</span></p>
      <div className="mt-5 grid grid-cols-6 gap-1.5" aria-hidden>
        {Array.from({ length: 12 }, (_, h) => (
          <span key={h} className="relative grid aspect-square place-items-center border border-[#14201b]/20 text-[9px] font-bold text-[#14201b]/40">
            {h + 1}
            {h < plan.holes && <span className="gh-punch absolute inset-1.5 rounded-full bg-[#14201b]" style={{ animationDelay: `${h * 0.05}s` }} />}
          </span>
        ))}
      </div>
      <ul className="mt-5 space-y-2 border-t-2 border-dashed border-[#14201b]/20 pt-4">
        {plan.f.map((x) => <li key={x} className="flex gap-3 text-[15px]"><span aria-hidden className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: plan.color }} />{x}</li>)}
      </ul>
      <Link href={`${to.contact}#card`} className={`mt-6 flex items-center justify-between rounded-[6px] px-5 py-3 font-bricolage font-extrabold transition ${plan.hot ? "bg-[#ffcc00] text-[#14201b] hover:bg-[#14201b] hover:text-[#ffcc00]" : "bg-[#14201b] text-[#ece8de] hover:bg-[#d7261e]"}`}>Punch in <ArrowRight className="size-5" aria-hidden /></Link>
      {plan.hot && <span className="absolute -top-3 right-5 -rotate-3 rounded-[4px] bg-[#d7261e] px-3 py-1 font-bricolage text-sm font-extrabold text-white">Most members</span>}
    </div>
  );
}

/** This Saturday's bay booking whiteboard (sample). */
function BayBoard() {
  const tones = ["bg-[#ffcc00]", "bg-[#d7261e] text-white", "bg-[#8aa29a]", "bg-[#4a90d9] text-white"];
  return (
    <div className="sv-up rounded-[14px] border-[8px] border-[#b9bfc2] bg-white p-4 shadow-[0_30px_50px_-30px_rgb(20_32_27/0.7)] md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-bricolage text-2xl font-extrabold">Bay board · this Saturday</p>
        <p className={`${small} text-[#14201b]/50`}>Sample week</p>
      </div>
      <div className="mt-5 overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-[110px_repeat(8,1fr)] text-xs font-bold text-[#14201b]/50">
            <span />
            {hours.map((h) => <span key={h} className="border-l border-dashed border-[#14201b]/15 pl-1">{h}</span>)}
          </div>
          {board.map((b, bi) => (
            <div key={b.bay} className="grid grid-cols-[110px_repeat(8,1fr)] items-center border-t border-[#14201b]/10 py-2">
              <span className="text-sm font-bold">{b.bay}</span>
              {b.slots.map(([from, upto, what], si) => (
                <span key={si} className={`gh-magnet relative mx-0.5 truncate rounded-[6px] px-2 py-1.5 text-xs font-bold shadow-[0_3px_0_rgb(20_32_27/0.25)] ${what === "Open" ? "border-2 border-dashed border-[#14201b]/30 text-[#14201b]/50" : tones[(bi + si) % tones.length]}`} style={{ gridColumn: `${from + 2} / ${upto + 2}`, gridRow: 1, animationDelay: `${(bi * 2 + si) * 0.04}s` }}>
                  {what}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Meetup flyers pinned to the wall, with tear-off tabs. */
function Flyers() {
  return (
    <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {events.map(([day, date, t, x], i) => (
        <div key={date} className={`relative bg-[#f8f4e8] shadow-[0_20px_30px_-20px_rgb(20_32_27/0.7)] ${["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"][i]}`}>
          <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-[#ffcc00]/70" />
          <div className="p-5">
            <p className={`${small} text-[#d7261e]`}>{day}</p>
            <p className="font-bricolage text-5xl leading-none font-extrabold">{date}</p>
            <p className="mt-4 font-bricolage text-xl leading-tight font-bold">{t}</p>
            <p className="mt-2 text-sm text-[#14201b]/65">{x}</p>
          </div>
          <div aria-hidden className="flex border-t-2 border-dashed border-[#14201b]/25">
            {Array.from({ length: 6 }, (_, k) => (
              <span key={k} className={`flex h-20 flex-1 items-center justify-center border-r border-dashed border-[#14201b]/20 last:border-0 ${k === 2 ? "translate-y-3 -rotate-6 opacity-0" : ""}`}>
                <span className="rotate-90 text-[9px] font-bold whitespace-nowrap text-[#14201b]/60">98220 41017</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Gearhead Collective, home">
      <svg viewBox="0 0 40 40" className="size-11" aria-hidden>
        <circle cx="20" cy="20" r="18" fill="#ffcc00" stroke="#14201b" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="20" cy="20" r="8" fill="#14201b" />
        <circle cx="20" cy="20" r="3" fill="#ffcc00" />
      </svg>
      <span className="leading-none">
        <span className={`block font-bricolage text-[22px] font-extrabold tracking-tight ${light ? "text-[#ece8de]" : "text-[#14201b]"}`}>Gearhead</span>
        <span className={`block text-[10px] font-bold tracking-[0.3em] uppercase ${light ? "text-[#ece8de]/60" : "text-[#14201b]/60"}`}>Collective · Pune</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b-2 border-[#14201b]/[calc(0.08+var(--sh)*0.92)] bg-[rgb(236_232_222/calc(0.72+var(--sh)*0.26))] backdrop-blur-lg">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-[#14201b]/6 p-1.5 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-5 py-2.5 font-bricolage text-[15px] font-bold transition ${l.key === active ? "bg-[#14201b] text-[#ffcc00]" : "hover:bg-white"}`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#card`} className="hidden items-center gap-2 rounded-full bg-[#ffcc00] px-5 py-3 font-bricolage text-[15px] font-extrabold text-[#14201b] shadow-[0_3px_0_#14201b] transition hover:-translate-y-0.5 sm:inline-flex">First hour free <ArrowRight className="size-4" aria-hidden /></Link>
            <Menu
              id="gh-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5"><i className="block h-0.5 w-5 bg-[#ffcc00]" /><i className="block h-0.5 w-5 bg-[#ece8de]" /><i className="block h-0.5 w-5 bg-[#ffcc00]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#14201b]"
              panelClassName={`${peg} p-6 text-[#ece8de]`}
              top={<Logo light />}
              closeClassName="rounded-full bg-[#ffcc00] px-5 py-3 text-sm font-bold text-[#14201b]"
              linkClassName="block border-b border-[#ece8de]/20 py-4 font-bricolage text-5xl font-extrabold tracking-tight transition hover:text-[#ffcc00]"
              currentClassName="text-[#ffcc00]"
              bottom={<a href={tel} className="block rounded-full bg-[#ffcc00] py-4 text-center font-bricolage font-extrabold text-[#14201b]">Call 98220 41017</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className={`${peg} border-t-[6px] border-[#c9a46a] text-[#ece8de]`}>
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-6 font-bricolage text-4xl leading-[1.02] font-extrabold tracking-tight md:text-5xl">Fix it yourself.<br /><span className="text-[#ffcc00]">Not by yourself.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#ece8de]/55`}>The garage</p>
          <p className="mt-4 text-[#ece8de]/85">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#ece8de]/85 hover:text-[#ffcc00]">98220 41017</a>
          <a href={`mailto:${info.email}`} className="block text-[#ece8de]/85 hover:text-[#ffcc00]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#ece8de]/55`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#ece8de]/80 transition hover:text-[#ffcc00]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#ece8de]/15 py-6 text-xs text-[#ece8de]/55`}>© 2026 {info.legalName} · Baner, Pune · Est. 2017</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#14201b] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, light }: { kicker: string; children: ReactNode; light?: boolean }) {
  return (
    <div className="sv-up max-w-3xl">
      <p className={`inline-block -rotate-1 rounded-[4px] px-2.5 py-1 ${small} ${light ? "bg-[#ffcc00] text-[#14201b]" : "bg-[#14201b] text-[#ffcc00]"}`}>{kicker}</p>
      <h2 className={`mt-5 font-bricolage text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[0.98] font-extrabold tracking-tight ${light ? "text-[#ece8de]" : "text-[#14201b]"}`}>{children}</h2>
    </div>
  );
}

/** A photo held to the wall by a bulldog clip. */
function Clipped({ photo, caption, className = "", priority, sizes }: { photo: Service["photo"]; caption?: string; className?: string; priority?: boolean; sizes: string }) {
  return (
    <figure className={`relative bg-[#f8f4e8] p-3 pb-4 shadow-[0_30px_50px_-28px_rgb(20_32_27/0.75)] ${className}`}>
      <span aria-hidden className="absolute -top-5 left-1/2 z-10 h-9 w-20 -translate-x-1/2 rounded-t-[10px] rounded-b-[4px] bg-[linear-gradient(180deg,#3b4448,#14201b)] shadow-[0_4px_6px_rgb(0_0_0/0.3)]"><span className="absolute -top-3 left-1/2 h-4 w-12 -translate-x-1/2 rounded-t-full border-[3px] border-b-0 border-[#9aa3a6]" /></span>
      <Photo photo={photo} priority={priority} sizes={sizes} frameClassName="aspect-[4/5]" />
      {caption && <figcaption className="mt-3 text-center text-sm font-semibold text-[#14201b]/70">{caption}</figcaption>}
    </figure>
  );
}

function Cover({ kicker, title, intro, photo, caption, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; caption?: string; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade inline-block -rotate-1 rounded-[4px] bg-[#14201b] px-2.5 py-1 ${small} text-[#ffcc00]`}>{kicker}</p>
          <h1 className="ld-up mt-5 font-bricolage text-[clamp(3.2rem,8.4vw,7.6rem)] leading-[0.92] font-extrabold tracking-[-0.03em]" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#14201b]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && <div className="ld-scale lg:col-span-5" style={d(0.12)}><Clipped photo={photo} caption={caption} priority className="mx-auto max-w-[440px] rotate-2" sizes="(min-width:1024px) 36vw, 90vw" /></div>}
      </div>
    </section>
  );
}

/** The membership card: sign up and get a free first hour. */
function MemberCard({ preset }: { preset?: string }) {
  return (
    <section id="card" className={`scroll-mt-28 ${peg} py-20 md:py-28`}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Join" light>First hour&apos;s on us.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#ece8de]/80">Fill in the card and come by for a free bay hour. Closed-toe shoes required. Opinions about carburettors optional.</p>
          <p className="sv-up mt-8 text-[#ece8de]/70">Or call <a href={tel} className="font-bold text-[#ffcc00]">98220 41017</a></p>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="relative -rotate-1 rounded-[14px] bg-[#f8f4e8] p-6 text-[#14201b] shadow-[0_40px_60px_-30px_#000] md:p-8">
            <div className="mb-6 flex items-center justify-between gap-4 border-b-2 border-[#14201b] pb-4">
              <div><p className="font-bricolage text-3xl font-extrabold tracking-tight">Membership card</p><p className={`mt-1 ${small} text-[#14201b]/55`}>Gearhead Collective · Baner</p></div>
              <span aria-hidden className="grid size-14 place-items-center rounded-full border-[3px] border-dashed border-[#d7261e] font-bricolage text-xs font-extrabold text-[#d7261e] -rotate-12">FREE<br />1 HR</span>
            </div>
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true, half: true },
                { name: "ride", label: "What do you drive or ride?", type: "text", half: true },
                { name: "interest", label: "Interested in", type: "select", options: ["Just curious", "Day pass", "Wrench membership", "Lifer membership", ...services.map((s) => s.name)], defaultValue: preset ?? "Just curious" },
                { name: "message", label: "The project you're dreaming about", type: "textarea", rows: 3 },
              ]}
              submitLabel="Punch my card"
              successTitle="You're on the board."
              successMessage="See you in the bay. Your first hour's on us."
              labelClassName="text-[11px] font-bold tracking-[0.18em] uppercase text-[#14201b]/60"
              inputClassName="mt-1.5 w-full rounded-[6px] border-2 border-[#14201b]/20 bg-white px-3 py-3 text-[#14201b] outline-none transition focus:border-[#14201b]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#ffcc00] px-6 py-4 font-bricolage text-lg font-extrabold text-[#14201b] shadow-[0_4px_0_#14201b] transition hover:-translate-y-0.5"
              successClassName="rounded-[10px] border-2 border-dashed border-[#14201b] p-8 text-center [&_h3]:font-bricolage [&_h3]:text-3xl [&_h3]:font-extrabold"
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
      itemClassName="rounded-[10px] border-2 border-[#14201b] bg-[#f8f4e8] shadow-[0_4px_0_#14201b]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-bricolage text-xl font-bold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#14201b]/75"
      icon={<Plus className="size-5 shrink-0 text-[#d7261e] transition group-open:rotate-45" aria-hidden />}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-10 pb-20 md:pt-14`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade inline-block -rotate-1 rounded-[4px] bg-[#14201b] px-2.5 py-1 ${small} text-[#ffcc00]`}>Members&apos; garage · Baner, Pune · since 2017</p>
            <h1 className="ld-up mt-5 font-bricolage text-[clamp(3.6rem,9.4vw,8.4rem)] leading-[0.9] font-extrabold tracking-[-0.035em]" style={d(0.08)}>
              Fix it yourself.<br /><span className="relative isolate inline-block text-[#2f5d4a]">Not by yourself.<span aria-hidden className="gh-under absolute -bottom-1 left-0 h-3 w-full rounded-full bg-[#ffcc00] -z-10" /></span>
            </h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#14201b]/75" style={d(0.2)}>Rent a bay by the hour, borrow from 2,000+ tools, and get help from mechanics who actually like explaining things.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#card`} className="inline-flex items-center gap-2 rounded-full bg-[#ffcc00] px-6 py-4 font-bricolage text-lg font-extrabold shadow-[0_4px_0_#14201b] transition hover:-translate-y-0.5">Get a free first hour <ArrowRight className="size-5" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#14201b] px-6 py-4 font-bricolage text-lg font-extrabold transition hover:bg-[#14201b] hover:text-[#ece8de]">Bays & classes</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.12)}><ShadowBoard compact list={services.slice(0, 3)} /></div>
        </div>
      </section>

      <section className="border-y-2 border-[#14201b] bg-[#14201b] py-5 text-[#ece8de]">
        <div className="gh-ticker flex w-max gap-10 font-bricolage text-2xl font-extrabold whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-10" aria-hidden={k === 1 || undefined}>
              {["Bay hire ₹300/hr", "2,000+ tools", "6 bays · 2 lifts", "Welding nights", "Swap meets", "Coffee's always on"].map((t) => <span key={t} className="flex items-center gap-10">{t}<span className="text-[#ffcc00]">✱</span></span>)}
            </div>
          ))}
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading kicker="The wall">Everything hangs on the board.</Heading>
          <Link href={to.services} className="sv-up inline-flex items-center gap-2 font-bricolage text-lg font-extrabold text-[#2f5d4a]">All bays & classes <ArrowRight className="size-5" aria-hidden /></Link>
        </div>
        <div className="sv-scale mt-14"><ShadowBoard /></div>
      </section>

      <section className="border-y-2 border-[#14201b] bg-[#e0dacb] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading kicker="The bays">Six bays. Two lifts.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#14201b]/75">A MIG welder, a lathe, a parts washer and a wall of sockets. Mechanics on the floor from 4 pm to 11 pm to help (or judge).</p>
            <dl className="sv-kids mt-8 grid grid-cols-2 gap-4">
              {[["6", "bays"], ["2", "hydraulic lifts"], ["2,000+", "tools to borrow"], ["7", "nights a week, but Monday"]].map(([v, k]) => (
                <div key={k} className="rounded-[10px] border-2 border-[#14201b] bg-[#f8f4e8] p-4 shadow-[0_4px_0_#14201b]"><dt className="sr-only">{k}</dt><dd className="font-bricolage text-4xl font-extrabold">{v}</dd><dd className="text-sm text-[#14201b]/65">{k}</dd></div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-8"><BayBoard /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Memberships">Pick a time card.</Heading>
        <div className="mt-16 grid gap-8 md:grid-cols-3">{plans.map((pl, i) => <PunchCard key={pl.n} plan={pl} i={i} />)}</div>
        <p className="sv-up mt-10 text-center text-[#14201b]/65">Not a member? A day pass is ₹300 an hour with a 2-hour minimum.</p>
      </section>

      <section className="border-t-2 border-[#14201b] bg-[#e0dacb] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Meetups">On the noticeboard.</Heading>
          <div className="mt-16"><Flyers /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-5"><Clipped photo={p.cta} caption="Bay 2, the lift, on a Sunday morning" className="mx-auto max-w-[420px] -rotate-2" sizes="(min-width:768px) 36vw, 90vw" /></div>
          <blockquote className="sv-up md:col-span-7">
            <p className="font-bricolage text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] font-extrabold tracking-tight">&ldquo;I came in to change my own oil. Two years later I&apos;ve rebuilt a whole engine on Bay 4.&rdquo;</p>
            <footer className="mt-6 text-[#14201b]/65">A Lifer member, on the wall of quotes by the coffee machine</footer>
          </blockquote>
        </div>
      </section>

      <MemberCard />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The garage" title={<>A garage you <span className="text-[#2f5d4a]">share.</span></>} intro="Gearhead Collective started in 2017 with two bays, one borrowed welder and a simple idea: most people would love to fix their own vehicles if they had the space, the tools and someone to ask. Today we have six bays, two lifts and a tool library of more than 2,000 tools." photo={p.tall} caption="fig. 1 — the engine bay of a member's project" />

      <section className="border-y-2 border-[#14201b] bg-[#e0dacb] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="House rules">Painted on the wall by the door.</Heading>
          <ol className="sv-kids mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["No grease, no judgement", "Everyone was a beginner once. Ask anything."],
              ["Tools back on the board", "Every tool has an outline. Put it back where its shadow is."],
              ["Safety first, always", "Axle stands, closed-toe shoes, and inductions for lifts and welding."],
              ["Leave the bay better", "Swept, wiped and ready for the next person."],
            ].map(([t, x], i) => (
              <li key={t} className="rounded-[10px] border-2 border-[#14201b] bg-[#f8f4e8] p-6 shadow-[0_4px_0_#14201b]">
                <span className="font-bricolage text-6xl font-extrabold text-[#d7261e]">{i + 1}</span>
                <p className="mt-3 font-bricolage text-2xl leading-tight font-extrabold">{t}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#14201b]/70">{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="People">Who you&apos;ll meet.</Heading>
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {team.map((m, i) => (
            <div key={m.n} className={i ? "md:mt-16" : ""}>
              <Clipped photo={m.photo} className={`mx-auto max-w-[440px] ${i ? "rotate-2" : "-rotate-2"}`} sizes="(min-width:768px) 40vw, 90vw" />
              <div className="mt-6 text-center"><p className="font-bricolage text-3xl font-extrabold">{m.n}</p><p className="text-[#14201b]/65">{m.r}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y-2 border-[#14201b] bg-[#e0dacb] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The kit">What&apos;s on the floor.</Heading>
          <div className="sv-kids mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[["6 bays", "each with a bench, vice and tool trolley"], ["2 hydraulic lifts", "booked by the hour, after induction"], ["MIG welder & lathe", "on welding nights and by booking"], ["Parts washer", "and proper waste-oil disposal"], ["2,000+ tools", "in the library, from pullers to an engine hoist"], ["1 coffee machine", "never switched off"]].map(([t, x]) => (
              <div key={t} className="flex items-baseline gap-4 border-b-2 border-dashed border-[#14201b]/25 py-4"><span className="font-bricolage text-2xl font-extrabold">{t}</span><span className="text-[#14201b]/65">{x}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Around the garage">Snapshots.</Heading>
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {[p.gallery[0], p.gallery[2], p.gallery[4], p.s.detailing].map((ph, i) => (
            <Clipped key={ph.src} photo={ph} className={["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"][i]} sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" />
          ))}
        </div>
      </section>

      <MemberCard />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Bays & classes" title={<>Space, tools <span className="text-[#2f5d4a]">and help.</span></>} intro="Hire a bay, borrow from the tool library, book a mechanic to guide you, weld it yourself, or learn in a class. Pay as you go, or save with a membership." />
      <section className={`${wrap} pb-20`}><ShadowBoard /></section>

      <section className="border-y-2 border-[#14201b] bg-[#e0dacb] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Price list">Taped inside the counter.</Heading>
          <div className="sv-up mt-14 overflow-clip rounded-[10px] border-2 border-[#14201b] bg-[#f8f4e8] shadow-[0_6px_0_#14201b]">
            {services.map((s) => (
              <Link key={s.slug} href={to.service(s.slug)} className="group grid items-center gap-2 border-b-2 border-dashed border-[#14201b]/20 p-5 last:border-0 hover:bg-[#ffcc00] md:grid-cols-12 md:gap-6">
                <span className="font-bricolage text-2xl font-extrabold md:col-span-4">{s.name}</span>
                <span className="text-[#14201b]/70 md:col-span-5">{s.line}</span>
                <span className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="text-right"><span className="block font-bricolage text-2xl font-extrabold">{s.price}</span><span className="text-xs text-[#14201b]/60">{s.unit}</span></span>
                  <ArrowUpRight className="size-6 shrink-0 transition group-hover:rotate-45" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Memberships">Or punch a card.</Heading>
        <div className="mt-16 grid gap-8 md:grid-cols-3">{plans.map((pl, i) => <PunchCard key={pl.n} plan={pl} i={i} />)}</div>
      </section>

      <MemberCard />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.price} · ${s.unit}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#card`} className="inline-flex items-center gap-2 rounded-full bg-[#ffcc00] px-6 py-4 font-bricolage text-lg font-extrabold shadow-[0_4px_0_#14201b] transition hover:-translate-y-0.5">Book it <ArrowRight className="size-5" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#14201b] px-6 py-4 font-bricolage text-lg font-extrabold transition hover:bg-[#14201b] hover:text-[#ece8de]">All bays & classes</Link>
        </div>
      </Cover>

      <section className={`${peg} py-20 md:py-28`}>
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="flex justify-center lg:col-span-4">
            <span className="gh-swing relative flex h-[340px] items-start" style={{ animationDelay: "0.2s" }}>
              <span aria-hidden className="absolute -top-1 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full bg-[#c3cbce] shadow-[0_2px_2px_#000]" />
              <Hanging tool={s.tool} id={`${s.slug}-big`} />
            </span>
          </div>
          <div className="lg:col-span-8">
            <Heading kicker="What's included" light>On the trolley.</Heading>
            <ul className="sv-kids mt-10 grid gap-3 sm:grid-cols-2">
              {s.kit.map((x) => (
                <li key={x} className="flex items-center gap-3 rounded-[8px] bg-[#ece8de] p-4 font-semibold text-[#14201b] shadow-[0_4px_0_#14201b]"><span aria-hidden className="size-3 shrink-0 rounded-full bg-[#ffcc00] ring-2 ring-[#14201b]" />{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="How it works">Four steps on the whiteboard.</Heading>
        <ol className="sv-up mt-14 grid gap-6 rounded-[14px] border-[8px] border-[#b9bfc2] bg-white p-6 md:grid-cols-4 md:p-8">
          {s.steps.map(([t, x], i) => (
            <li key={t} className="relative">
              <span className={`gh-magnet grid size-12 place-items-center rounded-full font-bricolage text-xl font-extrabold shadow-[0_4px_0_rgb(20_32_27/0.3)] ${["bg-[#ffcc00]", "bg-[#d7261e] text-white", "bg-[#8aa29a]", "bg-[#4a90d9] text-white"][i]}`}>{i + 1}</span>
              <p className="mt-4 font-bricolage text-2xl font-extrabold">{t}</p>
              <p className="mt-2 leading-relaxed text-[#14201b]/70">{x}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y-2 border-[#14201b] bg-[#e0dacb] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Rules">Before you start.</Heading>
            <ul className="sv-kids mt-10 space-y-3">
              {s.rules.map((x) => <li key={x} className="flex items-center gap-4 rounded-[8px] border-2 border-[#d7261e] bg-[#f8f4e8] p-4 font-bricolage text-lg font-bold"><span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#d7261e] text-white">!</span>{x}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Heading kicker="Questions">Asked at the counter.</Heading>
            <div className="mt-10"><Questions name={`gh-${s.slug}`} items={s.faq} /></div>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Also on the wall">More from the board.</Heading>
        <div className="sv-scale mt-14"><ShadowBoard list={others} /></div>
      </section>

      <MemberCard preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Join · visit · call" title={<>Unit 9, <span className="text-[#2f5d4a]">Baner Road.</span></>} intro="Drop in any evening from Tuesday to Sunday, call us, or fill in the membership card for a free first hour." photo={p.s.repair} caption="Bays 3 and 4 on a weeknight" />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-6 md:grid-cols-3">
          <div className="rounded-[10px] border-2 border-[#14201b] bg-[#f8f4e8] p-6 shadow-[0_4px_0_#14201b]">
            <p className={`${small} text-[#14201b]/55`}>Find us</p>
            <p className="mt-3 text-lg">{info.address}</p>
          </div>
          <div className="rounded-[10px] border-2 border-[#14201b] bg-[#ffcc00] p-6 shadow-[0_4px_0_#14201b]">
            <p className={`${small} text-[#14201b]/65`}>Call or write</p>
            <a href={tel} className="mt-3 block font-bricolage text-4xl font-extrabold">98220 41017</a>
            <a href={`mailto:${info.email}`} className="mt-2 block break-all font-semibold">{info.email}</a>
          </div>
          <div className="rounded-[10px] border-2 border-[#14201b] bg-[#14201b] p-6 text-[#ece8de] shadow-[0_4px_0_#2f5d4a]">
            <p className={`${small} text-[#ffcc00]`}>Hours</p>
            <dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#ece8de]/60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
          </div>
        </div>
      </section>
      <section className="border-t-2 border-[#14201b] bg-[#e0dacb] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Coming up">Next on the noticeboard.</Heading>
          <div className="mt-16"><Flyers /></div>
        </div>
      </section>
      <MemberCard />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Read before <span className="text-[#2f5d4a]">you show up.</span></>} intro="About your first visit, staying safe in the garage, and how memberships work." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="sv-up inline-grid size-16 place-items-center rounded-full font-bricolage text-3xl font-extrabold shadow-[0_4px_0_#14201b]" style={{ background: ["#ffcc00", "#d7261e", "#8aa29a"][gi], color: gi === 1 ? "#fff" : "#14201b" }}>{gi + 1}</span>
                <h2 className="sv-up mt-4 font-bricolage text-4xl font-extrabold tracking-tight">{group}</h2>
              </div>
              <div className="lg:col-span-8"><Questions name={`gh-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <MemberCard />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles bookings, memberships, the vehicles you bring in and your personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[14px] border-2 border-[#14201b] bg-[#f8f4e8] p-6 shadow-[0_6px_0_#14201b] md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[10px] bg-[#ece8de] p-5 border-2 border-[#14201b]",
              tocTitle: `${small} text-[#14201b]/55`,
              tocLink: "text-sm text-[#14201b]/75 hover:text-[#d7261e] [&>span]:font-bricolage [&>span]:font-extrabold [&>span]:text-[#2f5d4a]",
              section: "border-t-2 border-dashed border-[#14201b]/20 py-8 first:border-0 first:pt-0",
              h2: "font-bricolage text-3xl font-extrabold tracking-tight",
              num: "mr-3 text-[#d7261e]",
              p: "mt-4 leading-relaxed text-[#14201b]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#14201b]/75 before:mt-1.5 before:size-3 before:shrink-0 before:rounded-full before:bg-[#ffcc00] before:ring-2 before:ring-[#14201b] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#2f5d4a]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#2f5d4a]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
