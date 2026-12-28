import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { bowls, broth, faq, info, links, p, rules, services, to, toppings, type Service } from "./data";

/*
 * Kōji Ramen Bar, the website: "The Ticket Machine & the Broth Clock". The landing page is a black, neon late-night
 * counter; the website is the shop in daylight. The home page hero is a Tokyo-style meal-ticket machine: press one of
 * its four lit buttons (plain radio inputs, no script) and a ticket for that bowl drops out of the slot. An 18-hour
 * clock sweeps round as you scroll while the broth inside it turns milk-white; the counter rules are hanko-stamped
 * cards; each service is a meal ticket; a noren curtain hangs over the footer; and booking is a ticket stub.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const display = "font-archivo-black";
const mono = "font-mono";
const small = "text-[11px] font-semibold tracking-[0.26em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Shop pieces ───────────────────────── */

/** A hanko stamp: a red square seal with one or two kanji. */
function Hanko({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span lang="ja" aria-hidden className={`grid place-items-center rounded-[6px] border-[3px] border-[#d7261e] font-bold text-[#d7261e] [writing-mode:vertical-rl] ${className}`}>
      {children}
    </span>
  );
}

/* Literal Tailwind maps for the ticket machine (one per bowl, in the order of `bowls`). */
const lit = [
  "group-has-[#kj-tonkotsu:checked]:bg-[#d7261e] group-has-[#kj-tonkotsu:checked]:text-white group-has-[#kj-tonkotsu:checked]:shadow-[0_0_24px_rgb(215_38_30/0.7)] group-has-[#kj-tonkotsu:focus-visible]:ring-4",
  "group-has-[#kj-shoyu:checked]:bg-[#d7261e] group-has-[#kj-shoyu:checked]:text-white group-has-[#kj-shoyu:checked]:shadow-[0_0_24px_rgb(215_38_30/0.7)] group-has-[#kj-shoyu:focus-visible]:ring-4",
  "group-has-[#kj-miso:checked]:bg-[#d7261e] group-has-[#kj-miso:checked]:text-white group-has-[#kj-miso:checked]:shadow-[0_0_24px_rgb(215_38_30/0.7)] group-has-[#kj-miso:focus-visible]:ring-4",
  "group-has-[#kj-shio:checked]:bg-[#d7261e] group-has-[#kj-shio:checked]:text-white group-has-[#kj-shio:checked]:shadow-[0_0_24px_rgb(215_38_30/0.7)] group-has-[#kj-shio:focus-visible]:ring-4",
];
const shown = [
  "hidden group-has-[#kj-tonkotsu:checked]:block",
  "hidden group-has-[#kj-shoyu:checked]:block",
  "hidden group-has-[#kj-miso:checked]:block",
  "hidden group-has-[#kj-shio:checked]:block",
];

/** The meal-ticket machine: four lit buttons; the chosen bowl's ticket drops out of the slot. */
function Machine() {
  return (
    <div className="group relative mx-auto w-full max-w-[430px]">
      <fieldset className="relative rounded-[28px] bg-[#1b1b1b] p-5 pb-7 text-[#f4efe6] shadow-[0_50px_60px_-35px_rgb(20_20_20/0.8),inset_0_2px_0_rgb(255_255_255/0.08)] md:p-6">
        <legend className="sr-only">Choose your bowl</legend>
        <div className="flex items-center justify-between rounded-[14px] bg-[#0d0d0d] px-4 py-3">
          <p lang="ja" className="text-xl font-bold tracking-[0.3em] text-[#d7261e]">食券</p>
          <p className={`${small} text-[#f4efe6]/55`}>Tickets · press a bowl</p>
          <span aria-hidden className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="kj-blink size-2 rounded-full bg-[#d7261e]" style={d(i * 0.3)} />)}</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {bowls.map(([id, jp, name, , price], i) => (
            <div key={id}>
              <input type="radio" name="kj-bowl" id={`kj-${id}`} defaultChecked={i === 0} className="peer sr-only" />
              <label htmlFor={`kj-${id}`} className={`flex h-full cursor-pointer flex-col rounded-[12px] bg-[#f4efe6] px-3.5 py-3 text-[#141414] ring-[#e8d3a8] transition hover:-translate-y-0.5 ${lit[i]}`}>
                <span lang="ja" className="text-2xl font-bold">{jp}</span>
                <span className="mt-1 text-[13px] leading-tight font-semibold">{name}</span>
                <span className={`${mono} mt-auto pt-2 text-sm`}>{price}</span>
              </label>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-4">
          <span aria-hidden className="h-10 w-3 rounded-full bg-[#0d0d0d] shadow-[inset_0_2px_4px_rgb(0_0_0/0.8)]" />
          <p className={`${small} text-[#f4efe6]/45`}>Coins · notes · UPI</p>
          <span aria-hidden className="ml-auto h-3 w-40 rounded-full bg-[#0d0d0d] shadow-[inset_0_2px_4px_rgb(0_0_0/0.9)]" />
        </div>
      </fieldset>
      <div className="relative -mt-4 mr-5 ml-auto h-[218px] w-[78%] overflow-clip" aria-live="polite">
        {bowls.map(([id, jp, name, desc, price, colour], i) => (
          <div key={id} className={`${shown[i]} kj-ticket absolute inset-x-2 top-0 rounded-b-[6px] bg-[#fffdf8] px-5 pt-6 pb-5 text-[#141414] shadow-[0_18px_30px_-18px_rgb(20_20_20/0.6)]`}>
            <div className={`${mono} flex justify-between text-[11px] text-[#141414]/55`}><span>KŌJI RAMEN BAR</span><span>No. 00{47 + i}</span></div>
            <div className="mt-3 flex items-center gap-3">
              <span aria-hidden className="size-9 shrink-0 rounded-full border-4 border-[#141414]" style={{ background: colour }} />
              <p className="min-w-0"><span lang="ja" className="mr-2 font-bold text-[#d7261e]">{jp}</span><span className={`${display} text-lg`}>{name}</span></p>
            </div>
            <p className="mt-2 text-[13px] leading-snug text-[#141414]/65">{desc}</p>
            <div className={`${mono} mt-3 flex items-end justify-between border-t border-dashed border-[#141414]/30 pt-2 text-sm`}><span>Hand to the chef</span><span className="text-xl font-bold">{price}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The 18-hour broth clock: the hand sweeps a full turn as it scrolls through, and the broth turns milk-white. */
function BrothClock() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-[440px]" role="img" aria-label="A clock face marked in 18 hours; as the hand sweeps round, the broth in the middle turns from golden to milk-white">
        <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="100" cy="100" r="96" fill="#fffdf8" stroke="#141414" strokeWidth="4" />
          {Array.from({ length: 18 }, (_, h) => (
            <line key={h} x1="100" y1="10" x2="100" y2={h % 6 === 0 ? 24 : 18} stroke={h % 6 === 0 ? "#d7261e" : "#141414"} strokeWidth={h % 6 === 0 ? 3 : 1.5} transform={`rotate(${h * 20} 100 100)`} />
          ))}
          {broth.map(([h]) => {
            const a = ((parseInt(h) * 20 - 90) * Math.PI) / 180;
            return <text key={h} x={100 + 68 * Math.cos(a)} y={104 + 68 * Math.sin(a)} textAnchor="middle" className="fill-[#141414] font-mono text-[9px] font-bold">{h === "18 h" ? "18 h · 0 h" : h}</text>;
          })}
          <circle className="kj-broth" cx="100" cy="100" r="42" stroke="#141414" strokeWidth="3" />
          <path d="M84 96c4-5 8 5 12 0s8 5 12 0M84 108c4-5 8 5 12 0s8 5 12 0" fill="none" stroke="#141414" strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
          <g className="kj-hand">
            <line x1="100" y1="100" x2="100" y2="20" stroke="#d7261e" strokeWidth="4" strokeLinecap="round" />
            <circle cx="100" cy="100" r="7" fill="#141414" />
          </g>
        </svg>
        <span aria-hidden className="kj-steam absolute top-[-6%] left-[44%] h-16 w-3 rounded-full bg-[#141414]/10 blur-[3px]" />
        <span aria-hidden className="kj-steam absolute top-[-10%] left-[54%] h-20 w-3 rounded-full bg-[#141414]/10 blur-[3px]" style={d(1.1)} />
      </div>
      <ol className="sv-kids space-y-4">
        {broth.map(([h, x], i) => (
          <li key={h} className="flex items-start gap-5 rounded-[14px] bg-[#fffdf8] p-5 shadow-[0_14px_24px_-20px_rgb(20_20_20/0.5)]">
            <span className={`${display} w-24 shrink-0 text-3xl whitespace-nowrap md:text-4xl ${i === broth.length - 1 ? "text-[#d7261e]" : ""}`}>{h}</span>
            <p className="pt-1.5 text-lg leading-snug text-[#141414]/75">{x}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The four counter rules, each stamped with a hanko seal. */
function Rules() {
  return (
    <ul className="sv-kids grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {rules.map(([jp, en, x], i) => (
        <li key={en} className={`relative rounded-[16px] border-2 border-[#141414] bg-[#fffdf8] p-6 pt-7 shadow-[6px_6px_0_#141414] ${i % 2 ? "lg:translate-y-6" : ""}`}>
          <Hanko className="absolute top-4 right-4 h-16 w-9 text-sm">{jp}</Hanko>
          <p className={`${mono} text-sm text-[#d7261e]`}>Rule 0{i + 1}</p>
          <p className={`${display} mt-3 text-3xl`}>{en}</p>
          <p className="mt-3 leading-relaxed text-[#141414]/70">{x}</p>
        </li>
      ))}
    </ul>
  );
}

/** Twelve stools around the open kitchen. */
function Counter() {
  return (
    <div className="rounded-[24px] bg-[#2f3b2c] p-6 text-[#f4efe6] md:p-10" role="img" aria-label="A plan of the counter: twelve numbered stools in a row facing the open kitchen">
      <div className="flex items-center justify-between rounded-[12px] bg-[#141414] px-5 py-4">
        <p className={`${small} text-[#e8d3a8]`}>Open kitchen</p>
        <span aria-hidden className="flex gap-2">{[0, 1, 2, 3].map((i) => <span key={i} className="kj-flame block h-5 w-3 rounded-[50%_50%_45%_45%] bg-[#d7261e]" style={d(i * 0.2)} />)}</span>
      </div>
      <div className="mt-3 h-6 rounded-[6px] bg-[linear-gradient(90deg,#b98a55,#d9ad75_50%,#b98a55)]" />
      <ol className="mt-5 grid grid-cols-6 gap-3 md:grid-cols-12">
        {Array.from({ length: 12 }, (_, i) => (
          <li key={i} className="flex flex-col items-center">
            <span className="grid size-11 place-items-center rounded-full border-4 border-[#e8d3a8] font-mono text-sm font-bold">{String(i + 1).padStart(2, "0")}</span>
            <span aria-hidden className="h-5 w-1 bg-[#e8d3a8]/60" />
          </li>
        ))}
      </ol>
    </div>
  );
}

/** A meal ticket for one service. */
function Ticket({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="kj-stub group flex h-full flex-col bg-[#fffdf8] text-[#141414] shadow-[0_20px_30px_-22px_rgb(20_20_20/0.6)] transition hover:-translate-y-1">
      <div className="overflow-clip"><Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" /></div>
      <div className="flex flex-1 flex-col p-6">
        <div className={`${mono} flex justify-between text-xs text-[#141414]/55`}><span>No. {s.no}</span><span lang="ja">{s.jp}</span></div>
        <p className={`${display} mt-3 text-2xl leading-tight`}>{s.name}</p>
        <p className="mt-2 leading-relaxed text-[#141414]/70">{s.line}</p>
        <p className={`${mono} mt-auto flex items-center justify-between border-t border-dashed border-[#141414]/30 pt-4 text-sm font-bold text-[#d7261e]`}>Take this ticket <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
      </div>
    </Link>
  );
}

function Tickets({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <Ticket key={s.slug} s={s} />)}</div>;
}

/** The toppings board. */
function Toppings() {
  return (
    <ul className="sv-kids grid gap-x-10 gap-y-1 md:grid-cols-2">
      {toppings.map(([n, pr]) => (
        <li key={n} className="flex items-baseline gap-3 border-b-2 border-dotted border-[#141414]/25 py-4">
          <span className="text-lg font-semibold">{n}</span>
          <span className="flex-1" />
          <span className={`${mono} text-lg font-bold text-[#d7261e]`}>{pr}</span>
        </li>
      ))}
    </ul>
  );
}

/** A noren curtain: four panels that sway, hanging over the footer. */
function Noren() {
  return (
    <div aria-hidden className="relative bg-[#f4efe6]">
      <div className="mx-auto h-3 max-w-[760px] rounded-full bg-[#8a5a2e]" />
      <div className="mx-auto grid h-28 max-w-[720px] grid-cols-4 gap-1.5 md:h-36">
        {["ラ", "ー", "メ", "ン"].map((k, i) => (
          <span key={i} lang="ja" className="kj-noren grid place-items-center rounded-b-[4px] bg-[#141414] text-4xl font-bold text-[#f4efe6] md:text-5xl" style={d(i * 0.25)}>{k}</span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Kōji Ramen Bar, home">
      <span lang="ja" aria-hidden className="grid size-11 place-items-center rounded-[8px] bg-[#d7261e] text-2xl font-bold text-white">麹</span>
      <span className="leading-none">
        <span className={`${display} block text-[22px] tracking-wide ${light ? "text-[#f4efe6]" : ""}`}>KŌJI</span>
        <span className={`${small} ${light ? "text-[#e8d3a8]" : "text-[#141414]/55"}`}>Ramen bar</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b-2 border-[#141414] bg-[rgb(244_239_230/calc(0.86+var(--sh)*0.12))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-4 py-2 text-[15px] font-semibold transition ${l.key === active ? "bg-[#141414] text-[#f4efe6]" : "hover:bg-[#141414]/8"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#book`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#d7261e] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#141414] sm:inline-flex">Book a stool</Link>
            <Menu
              id="kj-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span aria-hidden className="grid grid-cols-2 gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className={`block size-2.5 rounded-[2px] ${i === 0 ? "bg-[#d7261e]" : "bg-[#141414]"}`} />)}</span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full border-2 border-[#141414] bg-[#fffdf8]"
              panelClassName="bg-[#f4efe6] p-6 text-[#141414]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#141414] px-5 py-3 text-sm font-semibold text-[#f4efe6]"
              linkClassName="block border-b-2 border-[#141414] py-4 font-archivo-black text-4xl transition hover:text-[#d7261e]"
              currentClassName="text-[#d7261e]"
              bottom={<a href={tel} className="block rounded-full bg-[#d7261e] py-4 text-center font-semibold text-white">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <Noren />
      <div className="bg-[#141414] text-[#f4efe6]">
        <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
          <div className="md:col-span-5">
            <Logo light />
            <p className={`${display} mt-8 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02]`}>Slurp loudly.<br /><span className="text-[#d7261e]">It&apos;s polite here.</span></p>
          </div>
          <div className="md:col-span-4">
            <p className={`${small} text-[#e8d3a8]`}>Find the counter</p>
            <p className="mt-4 text-[#f4efe6]/80">{info.address}</p>
            <a href={tel} className="mt-3 block text-[#f4efe6]/80 hover:text-[#e8d3a8]">{info.phone}</a>
            <a href={`mailto:${info.email}`} className="block text-[#f4efe6]/80 hover:text-[#e8d3a8]">{info.email}</a>
            <dl className="mt-4 space-y-1 text-sm">{info.hours.slice(0, 2).map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-24 text-[#f4efe6]/55">{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className={`${small} text-[#e8d3a8]`}>Pages</p>
            <ul className="mt-4 space-y-2">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
                <li key={l.href}><Link href={l.href} className="text-[#f4efe6]/75 transition hover:text-[#e8d3a8]">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className={`${wrap} border-t border-[#f4efe6]/12 py-6 text-xs text-[#f4efe6]/50`}>© 2026 {info.legalName} · Kamala Mills, Mumbai</p>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#d7261e] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, jp, children, center, light }: { kicker: string; jp?: string; children: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`${small} flex items-center gap-3 ${center ? "justify-center" : ""} ${light ? "text-[#e8d3a8]" : "text-[#d7261e]"}`}>{jp && <span lang="ja" className="text-base tracking-[0.2em]">{jp}</span>}{kicker}</p>
      <h2 className={`${display} mt-4 text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.02] ${light ? "text-[#f4efe6]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#d7261e]`}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-4 text-[clamp(2.7rem,7vw,5.8rem)] leading-[0.98] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#141414]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="overflow-clip rounded-t-[200px] rounded-b-[24px] border-2 border-[#141414] shadow-[10px_10px_0_#141414]">
              <Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" />
            </div>
            <Hanko className="absolute -bottom-5 -left-4 h-20 w-11 bg-[#f4efe6] text-lg">麹屋</Hanko>
          </div>
        )}
      </div>
    </section>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="book" className="scroll-mt-24 bg-[#d7261e] py-20 text-white md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Book a stool" jp="予約" light>Twelve stools. One is yours.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/85">Up to four stools per booking, held ten minutes past your slot. After 11 pm, it&apos;s walk-in only.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-white/25 pb-2"><dt className="text-white/75">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="kj-stub bg-[#fffdf8] p-6 text-[#141414] shadow-[0_40px_50px_-30px_rgb(0_0_0/0.5)] md:p-10">
            <div className={`${mono} flex justify-between border-b border-dashed border-[#141414]/30 pb-3 text-xs text-[#141414]/55`}><span>KŌJI RAMEN BAR · RESERVATION</span><span lang="ja">予約券</span></div>
            <div className="mt-6">
              <ContactForm
                fields={[
                  { name: "name", label: "Name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                  { name: "date", label: "Date", type: "date", required: true, half: true },
                  { name: "time", label: "Time", type: "select", options: ["7:00 pm", "7:45 pm", "8:30 pm", "9:15 pm", "10:00 pm", "10:45 pm"], half: true },
                  { name: "stools", label: "Stools", type: "select", options: ["1", "2", "3", "4"], defaultValue: "2", half: true },
                  { name: "for", label: "For", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[1].name, half: true },
                  { name: "notes", label: "Allergies or occasion", type: "textarea", rows: 2 },
                ]}
                submitLabel="Print my ticket"
                successTitle="Ticket printed."
                successMessage="Your stools are held. We'll text a confirmation shortly."
                labelClassName="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#141414]/55"
                inputClassName="mt-1 w-full rounded-[8px] border-2 border-[#141414] bg-[#f4efe6] px-3 py-2.5 outline-none transition focus:bg-white focus:shadow-[4px_4px_0_#d7261e]"
                buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-4 font-semibold text-[#f4efe6] transition hover:bg-[#d7261e]"
                successClassName="p-8 text-center [&_h3]:font-archivo-black [&_h3]:text-4xl [&_h3]:text-[#d7261e]"
              />
            </div>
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
      itemClassName="rounded-[14px] border-2 border-[#141414] bg-[#fffdf8]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-semibold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#141414]/75"
      icon={<span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#d7261e] text-lg font-bold text-white transition duration-300 group-open:rotate-45">+</span>}
    />
  );
}

/** The late-night band. */
function LateNight() {
  return (
    <section className="relative isolate overflow-clip bg-[#141414] py-24 text-[#f4efe6] md:py-32">
      <Photo photo={p.cta} alt="" sizes="100vw" frameClassName="absolute inset-0 -z-10" className="opacity-35" />
      <div className={`${wrap} grid items-end gap-10 md:grid-cols-12`}>
        <div className="md:col-span-7">
          <Heading kicker="Thursday to Saturday" jp="深夜" light>Open till 2 a.m.</Heading>
          <p className="sv-up mt-6 max-w-lg text-lg leading-relaxed text-[#f4efe6]/80">Late-night bowls, highballs and a vinyl set at the counter. The last bowl goes out at 1:30.</p>
        </div>
        <div className="sv-up md:col-span-5 md:text-right">
          <p className={`${display} kj-neon text-[clamp(4rem,12vw,9rem)] leading-none text-[#d7261e]`}>2:00</p>
          <Link href={to.service("late-night")} className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-[#f4efe6] px-6 py-3 font-semibold transition hover:bg-[#f4efe6] hover:text-[#141414]">Late night <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#d7261e]`}><span lang="ja" className="mr-3 text-base">ラーメン</span>Kamala Mills · Lower Parel</p>
            <h1 className={`ld-blur ${display} mt-5 text-[clamp(3rem,7.6vw,6.4rem)] leading-[0.95]`} style={d(0.08)}>Press a bowl.<br />Take a stool.<br /><span className="text-[#d7261e]">Slurp.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#141414]/75" style={d(0.2)}>Twelve stools around an open kitchen, an 18-hour tonkotsu and noodles pulled to order. Try the ticket machine: it&apos;s how every bowl starts.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#book`} className="inline-flex items-center gap-2 rounded-full bg-[#d7261e] px-7 py-4 font-semibold text-white transition hover:bg-[#141414]">Book a stool <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("four-bowls")} className="inline-flex items-center gap-2 rounded-full border-2 border-[#141414] px-7 py-4 font-semibold transition hover:bg-[#141414] hover:text-[#f4efe6]">The four bowls</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.1)}><Machine /></div>
        </div>
      </section>

      <section className="bg-[#e8d3a8]/45 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The broth clock" jp="豚骨">Eighteen hours, one full turn.</Heading>
          <div className="mt-14"><BrothClock /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Counter rules" jp="作法" center>Four rules. All of them easy.</Heading>
          <div className="mt-14 pb-6"><Rules /></div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Heading kicker="The counter" jp="カウンター">Twelve stools, front row.</Heading>
          <div className="sv-up mt-12"><Counter /></div>
        </div>
      </section>

      <LateNight />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Take a ticket" jp="食券">Five ways in.</Heading>
          <div className="mt-14"><Tickets /></div>
        </div>
      </section>

      <Book />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The broth" title={<>Eighteen hours <span className="text-[#d7261e]">in every bowl.</span></>} intro="Kōji is a twelve-stool counter at Kamala Mills built around one pot: a tonkotsu that rolls for eighteen hours until it turns milk-white. Noodles are pulled to order, the chefs cook right in front of you, and the bowls are meant to be eaten fast and loud." photo={p.about} />
      <section className="bg-[#e8d3a8]/45 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The broth clock" jp="豚骨">Never a simmer.</Heading>
          <div className="mt-14"><BrothClock /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="A day at the counter" jp="一日" center>How the day goes.</Heading>
          <ol className="sv-kids mt-14 grid gap-5 md:grid-cols-4">
            {[["1 am", "Yesterday's last bowl. Tomorrow's bones go into the pot."], ["2 pm", "Noodle dough rests; chashu is rolled and braised."], ["6 pm", "Eggs marinate; the broth turns milk-white."], ["7 pm", "The noren goes up. Itadakimasu."]].map(([t, x]) => (
              <li key={t} className="rounded-[16px] border-2 border-[#141414] bg-[#fffdf8] p-6 shadow-[6px_6px_0_#141414]"><p className={`${display} text-4xl text-[#d7261e]`}>{t}</p><p className="mt-3 leading-relaxed text-[#141414]/75">{x}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Heading kicker="Counter rules" jp="作法">Still the rules.</Heading>
          <div className="mt-14 pb-6"><Rules /></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Bowls & counter" title={<>Five tickets <span className="text-[#d7261e]">on the machine.</span></>} intro="Four bowls with noodles pulled to order, a stool at the counter, late nights from Thursday to Saturday, gyoza and toppings, and the whole counter for your own crowd." />
      <section className={`${wrap} pb-24`}><Tickets /></section>
      <section className="bg-[#e8d3a8]/45 py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The machine" jp="食券">Choose a bowl.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#141414]/75">Press a button to see what&apos;s in it. At the counter, you hand the ticket to the chef.</p>
          </div>
          <div className="lg:col-span-7"><Machine /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Toppings" jp="トッピング">Build your bowl.</Heading>
          <div className="mt-12"><Toppings /></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`Ticket No. ${s.no} · ${s.jp}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-8" style={d(0.3)}>
          <Link href={`${to.contact}#book`} className="inline-flex items-center gap-2 rounded-full bg-[#d7261e] px-7 py-4 font-semibold text-white transition hover:bg-[#141414]">Book a stool <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#e8d3a8]/45 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the ticket" jp="詳細" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="kj-stub bg-[#fffdf8] p-6 text-center"><dt className={`${mono} text-xs tracking-[0.14em] text-[#141414]/55 uppercase`}>{k}</dt><dd className={`${display} mt-3 text-3xl`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      {s.slug === "four-bowls" ? (
        <section className="py-20 md:py-28">
          <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
            <div className="lg:col-span-5"><Heading kicker="The machine" jp="食券">Choose a bowl.</Heading></div>
            <div className="lg:col-span-7"><Machine /></div>
          </div>
        </section>
      ) : s.slug === "counter-stools" || s.slug === "full-counter" ? (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="The counter" jp="カウンター">Twelve stools, front row.</Heading>
            <div className="sv-up mt-12"><Counter /></div>
          </div>
        </section>
      ) : s.slug === "gyoza-and-sides" ? (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="Toppings" jp="トッピング">Build your bowl.</Heading>
            <div className="mt-12"><Toppings /></div>
          </div>
        </section>
      ) : (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="Counter rules" jp="作法">Even at 1 a.m.</Heading>
            <div className="mt-14 pb-6"><Rules /></div>
          </div>
        </section>
      )}
      <section className="bg-[#e8d3a8]/45 py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="People ask" jp="質問">Questions.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`kj-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="More tickets" jp="食券">Also on the machine.</Heading>
          <div className="mt-14"><Tickets list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Book preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Find the counter" title={<>Kamala Mills, <span className="text-[#d7261e]">Lower Parel.</span></>} intro="Look for the black noren. Open every evening from 7 pm, till 2 am on Thursday, Friday and Saturday." photo={p.hero} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[16px] border-2 border-[#141414] bg-[#fffdf8] p-7 shadow-[6px_6px_0_#141414]"><p className={`${small} text-[#d7261e]`}>Address</p><p className={`${display} mt-3 text-2xl leading-tight`}>{info.address}</p></div>
          <div className="rounded-[16px] bg-[#d7261e] p-7 text-white"><p className={`${small} text-white/75`}>Phone & email</p><a href={tel} className={`${display} mt-3 block text-2xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-white/85">{info.email}</a></div>
          <div className="rounded-[16px] border-2 border-[#141414] bg-[#fffdf8] p-7 shadow-[6px_6px_0_#141414]"><p className={`${small} text-[#d7261e]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#141414]/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Before you <span className="text-[#d7261e]">sit down.</span></>} intro="About booking stools, allergies, vegetarian broth and slurping." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><p className={`${mono} text-sm text-[#d7261e]`}>0{gi + 1}</p><h2 className={`sv-up ${display} mt-2 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`kj-faq-${gi}`} items={items} /></div>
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
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles bookings, allergies and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[20px] border-2 border-[#141414] bg-[#fffdf8] p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[14px] bg-[#e8d3a8]/45 p-5",
              tocTitle: `${small} text-[#d7261e]`,
              tocLink: "text-sm text-[#141414]/75 hover:text-[#d7261e]",
              section: "border-t border-dashed border-[#141414]/25 py-8 first:border-0 first:pt-0",
              h2: "font-archivo-black text-2xl md:text-3xl",
              num: "mr-3 font-mono text-[#d7261e]",
              p: "mt-4 leading-relaxed text-[#141414]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#141414]/80 before:mt-2 before:size-2 before:shrink-0 before:rounded-[2px] before:bg-[#d7261e] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#d7261e]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms & <span className="text-[#d7261e]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
