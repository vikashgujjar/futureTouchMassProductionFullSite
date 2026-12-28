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
import { catchBoard, faq, info, links, p, services, styles, tide, to, type Service } from "./data";

/*
 * Coastal Catch, the website: "The Lighthouse & the Ice Counter". The landing page is a deep-blue wave scroll; the
 * website starts before dawn. The home page hero is the sea at first light: a lighthouse beam sweeps the sky while an
 * outrigger boat bobs home over three layers of waves. The day's catch lies on crushed ice with toothpick price tags;
 * a cooking-style picker (radio inputs, no script) recolours the plate and sets the chilli count; the day from boat to
 * plate is a tide line; the deck is a seating plan facing the sunset; and every service is a picture postcard.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const display = "font-abril";
const hand = "font-caveat";
const small = "text-[11px] font-extrabold tracking-[0.24em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Shore pieces ───────────────────────── */

/** A wave band that drifts sideways forever. */
function Wave({ fill, className = "", style }: { fill: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`absolute inset-x-0 flex w-[200%] ${className}`} style={style} aria-hidden>
      {[0, 1].map((k) => <svg key={k} viewBox="0 0 400 40" preserveAspectRatio="none" className="h-full w-1/2"><path d="M0 14C50 0 50 28 100 14S150 0 200 14 250 28 300 14 350 0 400 14V40H0Z" fill={fill} /></svg>)}
    </div>
  );
}

/** The sea at first light: a lighthouse beam sweeps while a boat bobs home. */
function Dawn() {
  return (
    <div className="relative aspect-[5/4] w-full overflow-clip rounded-[36px] bg-[linear-gradient(180deg,#14324d_0%,#3f5f86_30%,#d98a6a_62%,#f6c28b_78%)] shadow-[0_50px_70px_-40px_rgb(15_47_70/0.9)]" role="img" aria-label="Dawn over the Arabian Sea: a lighthouse on the rocks sweeps its beam across the sky while a fishing boat bobs home over the waves">
      {[[12, 14], [30, 8], [55, 18], [72, 6], [86, 20]].map(([x, y], i) => <span key={i} className="cc-star absolute size-1 rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, ...d(i * 0.4) }} />)}
      <span className="absolute bottom-[30%] left-[20%] size-[22%] rounded-full bg-[#ffd9a0] opacity-90 shadow-[0_0_80px_30px_rgb(255_200_140/0.5)]" />
      <div className="absolute right-[12%] bottom-[30%] h-[46%] w-[9%]">
        <span className="cc-beam absolute top-[6%] left-1/2 h-[24vmin] w-[80vmin] max-w-none origin-left -translate-y-1/2 bg-[linear-gradient(90deg,rgb(255_244_200/0.75),transparent)] [clip-path:polygon(0_45%,100%_0,100%_100%,0_55%)]" />
        <span className="absolute inset-x-[18%] top-0 h-[14%] rounded-t-full bg-[#2a2a2a]" />
        <span className="absolute inset-x-[10%] top-[12%] h-[10%] rounded-[2px] bg-[#fff1c2] shadow-[0_0_30px_10px_rgb(255_240_190/0.7)]" />
        <span className="absolute inset-x-0 top-[22%] bottom-0 bg-[repeating-linear-gradient(180deg,#f3e9d6_0_18%,#e8603c_18%_33%)] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]" />
      </div>
      <span className="absolute right-[4%] bottom-[24%] h-[10%] w-[30%] rounded-[50%_50%_0_0] bg-[#1b2a35]" />
      <Wave fill="#2f8f9d" className="cc-wave bottom-[16%] h-[16%]" style={{ animationDuration: "18s" }} />
      <div className="cc-bob absolute bottom-[22%] left-[34%] w-[30%]">
        <svg viewBox="0 0 120 60" className="w-full" aria-hidden>
          <path d="M58 6V40" stroke="#3a2a1e" strokeWidth="2.5" />
          <path d="M60 8L92 34H60Z" fill="#f3e9d6" />
          <path d="M8 40H112L100 54H22Z" fill="#e8603c" />
          <path d="M14 44H106" stroke="#f3e9d6" strokeWidth="3" />
          <path d="M20 36C40 30 80 30 104 36" stroke="#3a2a1e" strokeWidth="2" fill="none" />
        </svg>
      </div>
      <Wave fill="#1d6483" className="cc-wave bottom-[6%] h-[16%]" style={{ animationDuration: "12s", animationDirection: "reverse" }} />
      <Wave fill="#123a5a" className="cc-wave -bottom-[2%] h-[14%]" style={{ animationDuration: "8s" }} />
      {[[22, 30], [28, 26]].map(([x, y], i) => <svg key={i} viewBox="0 0 20 8" className="cc-gull absolute w-[5%]" style={{ left: `${x}%`, top: `${y}%`, ...d(i * 0.7) }} aria-hidden><path d="M0 6C4 0 8 0 10 5 12 0 16 0 20 6" stroke="#14324d" strokeWidth="1.6" fill="none" /></svg>)}
    </div>
  );
}

/** The day's catch on crushed ice with toothpick price tags. */
function IceCounter() {
  return (
    <div className="cc-ice rounded-[32px] p-5 md:p-8">
      <ul className="sv-kids grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {catchBoard.map(([fish, from, way, price, status], i) => (
          <li key={fish} className="relative rounded-[22px] bg-white/80 p-5 shadow-[0_14px_24px_-18px_rgb(15_47_70/0.6)] backdrop-blur-sm">
            <svg viewBox="0 0 90 40" className="w-24 text-[#2f8f9d]" aria-hidden style={{ rotate: `${i % 2 ? 6 : -4}deg` }}><path d="M88 20C70 2 36 2 20 18L2 4v32L20 22C36 38 70 38 88 20Z" fill="currentColor" /><circle cx="72" cy="17" r="2.5" fill="#fff" /></svg>
            <p className={`${display} mt-3 text-2xl leading-tight`}>{fish}</p>
            <p className="mt-1 text-sm text-[#0f2f46]/65">{from} · {way}</p>
            <span className="absolute top-4 right-4 flex flex-col items-center">
              <span className={`${hand} -rotate-6 rounded-[4px] bg-[#fffdf5] px-2.5 py-1 text-2xl leading-none text-[#e8603c] shadow`}>{price}</span>
              <span aria-hidden className="h-6 w-0.5 bg-[#c9a36a]" />
            </span>
            <p className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${status === "Plenty" ? "bg-[#2f8f9d]/15 text-[#1d6483]" : "bg-[#e8603c]/15 text-[#b8432b]"}`}>{status}</p>
          </li>
        ))}
      </ul>
      <p className={`${hand} mt-5 text-right text-2xl text-[#0f2f46]/70`}>Board updated 6:40 am · prices by weight, for two</p>
    </div>
  );
}

/* Literal Tailwind maps for the cooking-style picker. */
const styleOn = [
  "group-has-[#cc-tawa:checked]:bg-[#0f2f46] group-has-[#cc-tawa:checked]:text-white group-has-[#cc-tawa:focus-visible]:ring-4",
  "group-has-[#cc-recheado:checked]:bg-[#0f2f46] group-has-[#cc-recheado:checked]:text-white group-has-[#cc-recheado:focus-visible]:ring-4",
  "group-has-[#cc-curry:checked]:bg-[#0f2f46] group-has-[#cc-curry:checked]:text-white group-has-[#cc-curry:focus-visible]:ring-4",
  "group-has-[#cc-butter:checked]:bg-[#0f2f46] group-has-[#cc-butter:checked]:text-white group-has-[#cc-butter:focus-visible]:ring-4",
];
const styleShow = [
  "hidden group-has-[#cc-tawa:checked]:block",
  "hidden group-has-[#cc-recheado:checked]:block",
  "hidden group-has-[#cc-curry:checked]:block",
  "hidden group-has-[#cc-butter:checked]:block",
];
const sauce = "bg-[#d9a54a] group-has-[#cc-recheado:checked]:bg-[#b8321e] group-has-[#cc-curry:checked]:bg-[#e0892c] group-has-[#cc-butter:checked]:bg-[#f2dc8c]";

/** Cooking-style picker: the plate's colour and chilli count change. */
function Styles() {
  return (
    <div className="group grid items-center gap-10 rounded-[32px] bg-white p-6 shadow-[0_30px_50px_-35px_rgb(15_47_70/0.6)] md:grid-cols-2 md:p-10">
      <fieldset>
        <legend className={`${small} text-[#e8603c]`}>Pick a fish, then a way</legend>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {styles.map(([id, n], i) => (
            <div key={id}>
              <input type="radio" name="cc-style" id={`cc-${id}`} defaultChecked={i === 0} className="sr-only" />
              <label htmlFor={`cc-${id}`} className={`block cursor-pointer rounded-full border-2 border-[#0f2f46] px-4 py-3 text-center font-bold ring-[#2f8f9d] transition hover:-translate-y-0.5 ${styleOn[i]}`}>{n}</label>
            </div>
          ))}
        </div>
        <div className="mt-6 min-h-24" aria-live="polite">
          {styles.map(([id, n, x, heat], i) => (
            <div key={id} className={styleShow[i]}>
              <p className="leading-relaxed text-[#0f2f46]/75">{x}</p>
              <p className="mt-3 flex items-center gap-1 text-sm font-bold">Heat: {heat === 0 ? "mild" : Array.from({ length: heat }, (_, k) => <svg key={k} viewBox="0 0 20 20" className="size-5" aria-hidden><path d="M14 3c-1 2 0 3 1 4-2 7-8 10-13 10 6-3 8-7 9-11 1-1 2-2 3-3Z" fill="#d93a20" /><path d="M14 3c1-1 2-1 3 0" stroke="#2e7d32" strokeWidth="2" fill="none" /></svg>)}<span className="sr-only">{n}, heat {heat} of 3</span></p>
            </div>
          ))}
        </div>
      </fieldset>
      <div className="relative mx-auto aspect-square w-full max-w-[300px]" aria-hidden>
        <span className="absolute inset-0 rounded-full bg-[#f6f1e6] shadow-[0_30px_40px_-25px_rgb(15_47_70/0.6),inset_0_0_0_14px_#fff]" />
        <span className={`absolute inset-[22%] rounded-[46%_54%_50%_50%] transition-colors duration-700 ${sauce}`} />
        <svg viewBox="0 0 90 40" className="absolute top-1/2 left-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2 -rotate-12" aria-hidden><path d="M88 20C70 2 36 2 20 18L2 4v32L20 22C36 38 70 38 88 20Z" fill="#c7cfd4" /><path d="M40 12l-6 16M52 10l-6 20M64 12l-5 16" stroke="#8a969d" strokeWidth="2" /><circle cx="74" cy="17" r="2.5" fill="#0f2f46" /></svg>
        <span className="absolute right-[18%] bottom-[16%] size-[16%] rounded-full bg-[radial-gradient(circle,#d9ef7a,#7fb239)]" />
      </div>
    </div>
  );
}

/** Boat to plate along a tide line. */
function TideLine() {
  return (
    <div>
      <svg viewBox="0 0 1000 80" className="w-full" preserveAspectRatio="none" aria-hidden>
        <path className="cc-tide" pathLength={1} d="M0 50C80 20 160 20 250 50S420 80 500 50 660 20 750 50 920 80 1000 50" fill="none" stroke="#2f8f9d" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <ol className="sv-kids mt-4 grid gap-5 md:grid-cols-4">
        {tide.map(([t, h, x]) => (
          <li key={h} className="rounded-[24px] bg-white p-6 shadow-[0_20px_30px_-26px_rgb(15_47_70/0.6)]">
            <p className={`${hand} text-3xl text-[#e8603c]`}>{t}</p>
            <p className={`${display} mt-1 text-2xl`}>{h}</p>
            <p className="mt-2 leading-relaxed text-[#0f2f46]/70">{x}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The deck: forty seats facing the sunset. */
function Deck() {
  return (
    <div className="relative overflow-clip rounded-[32px] bg-[repeating-linear-gradient(90deg,#b07a48_0_38px,#9a6a3c_38px_40px)] p-6 md:p-10" role="img" aria-label="Seating plan of the deck: ten tables of four, forty seats, facing west towards the sunset over the sea">
      <div className="mb-6 flex items-center gap-3 rounded-full bg-[#0f2f46]/80 px-5 py-3 text-white">
        <span className="size-5 rounded-full bg-[#f6c28b] shadow-[0_0_18px_6px_rgb(246_194_139/0.6)]" /><span className={`${small}`}>West · sea · sunset</span>
      </div>
      <ul className="grid grid-cols-5 gap-4 md:gap-8">
        {Array.from({ length: 10 }, (_, i) => (
          <li key={i} className="relative mx-auto grid aspect-square w-full max-w-24 place-items-center">
            <span className="grid size-[56%] place-items-center rounded-full bg-[#f3e9d6] text-xs font-bold text-[#0f2f46] shadow">{i + 1}</span>
            {[0, 90, 180, 270].map((r) => <span key={r} className="absolute size-[18%] rounded-full bg-[#0f2f46]" style={{ transform: `rotate(${r}deg) translateY(-210%)` }} />)}
          </li>
        ))}
      </ul>
      <p className={`${hand} mt-6 text-2xl text-[#f3e9d6]`}>40 seats · twenty steps to the waterline</p>
    </div>
  );
}

/** A picture postcard for one service. */
function Postcard({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className={`group relative flex h-full flex-col bg-[#fffdf5] p-3 shadow-[0_24px_34px_-24px_rgb(15_47_70/0.7)] transition hover:-translate-y-1 hover:rotate-0 ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
      <div className="relative overflow-clip">
        <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" />
        <span className={`${display} absolute bottom-3 left-4 text-3xl text-white [text-shadow:0_2px_10px_rgb(0_0_0/0.5)]`}>Greetings from Candolim</span>
      </div>
      <div className="relative flex flex-1 flex-col p-4">
        <span aria-hidden className="absolute -top-8 right-3 grid size-16 place-items-center rounded-[4px] border-2 border-dashed border-[#e8603c] bg-[#fffdf5] text-center text-[9px] leading-tight font-bold text-[#e8603c]">GOA<br />403515</span>
        <p className={`${small} text-[#2f8f9d]`}>{s.tag}</p>
        <p className={`${display} mt-2 text-2xl leading-tight`}>{s.name}</p>
        <p className={`${hand} mt-2 text-2xl leading-snug text-[#0f2f46]/80`}>{s.line}</p>
        <p className="mt-auto flex items-center gap-2 pt-4 font-bold text-[#e8603c]">Read on <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
      </div>
    </Link>
  );
}

function Postcards({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <Postcard key={s.slug} s={s} i={services.indexOf(s)} />)}</div>;
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Coastal Catch, home">
      <svg viewBox="0 0 44 44" className="size-11" aria-hidden><circle cx="22" cy="22" r="21" fill="#e8603c" /><path d="M36 22C30 14 20 14 14 21L7 16v12l7-5c6 7 16 7 22-1Z" fill="#f3e9d6" /><path d="M4 31C10 28 14 34 22 31S34 28 40 31" stroke="#f3e9d6" strokeWidth="2" fill="none" /></svg>
      <span className={`${display} text-[26px] leading-none ${light ? "text-[#f3e9d6]" : ""}`}>Coastal Catch</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(243_233_214/calc(0.84+var(--sh)*0.14))] shadow-[0_10px_30px_-22px_rgb(15_47_70/calc(var(--sh)*0.6))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[15px] font-bold transition ${l.key === active ? "text-[#e8603c]" : "text-[#0f2f46]/70 hover:text-[#0f2f46]"}`}>
                {l.label}{l.key === active && <svg aria-hidden viewBox="0 0 60 8" className="absolute inset-x-0 -bottom-1 h-2 w-full" preserveAspectRatio="none"><path d="M0 4C10 0 10 8 20 4S30 0 40 4 50 8 60 4" stroke="#e8603c" strokeWidth="2" fill="none" /></svg>}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#table`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#e8603c] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[#0f2f46] sm:inline-flex">Book a table</Link>
            <Menu
              id="cc-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<svg viewBox="0 0 24 16" className="w-6" aria-hidden><path d="M0 3C3 0 6 6 9 3S15 0 18 3 21 6 24 3M0 9C3 6 6 12 9 9S15 6 18 9 21 12 24 9M0 15C3 12 6 18 9 15S15 12 18 15" stroke="#0f2f46" strokeWidth="2" fill="none" /></svg>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-white shadow"
              panelClassName="bg-[#0f2f46] p-6 text-[#f3e9d6]"
              top={<Logo light />}
              closeClassName="rounded-full bg-[#e8603c] px-5 py-3 text-sm font-bold text-white"
              linkClassName="block border-b border-[#f3e9d6]/15 py-4 font-abril text-4xl transition hover:text-[#f6c28b]"
              currentClassName="text-[#f6c28b]"
              bottom={<a href={tel} className="block rounded-full bg-[#e8603c] py-4 text-center font-bold text-white">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative bg-[#0f2f46] text-[#f3e9d6]">
      <div className="relative h-10 overflow-clip bg-[#f3e9d6]"><Wave fill="#0f2f46" className="cc-wave bottom-0 h-full" style={{ animationDuration: "14s" }} /></div>
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-8 text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.08]`}>Off the boats at six.<br /><span className="text-[#f6c28b]">On your plate by noon.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#f6c28b]`}>By the water</p>
          <p className="mt-4 text-[#f3e9d6]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f3e9d6]/80 hover:text-[#f6c28b]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f3e9d6]/80 hover:text-[#f6c28b]">{info.email}</a>
          <p className="mt-3 text-sm text-[#f3e9d6]/60">Open daily, 12 pm – 11 pm</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#f6c28b]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f3e9d6]/75 transition hover:text-[#f6c28b]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f3e9d6]/12 py-6 text-xs text-[#f3e9d6]/50`}>© 2026 {info.legalName} · Candolim, Goa · Small boats, no trawler fish</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#0f2f46] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, center, light }: { kicker: string; children: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`${hand} text-3xl ${light ? "text-[#f6c28b]" : "text-[#e8603c]"}`}>{kicker}</p>
      <h2 className={`${display} mt-2 text-[clamp(2.3rem,5vw,4.2rem)] leading-[1.04] ${light ? "text-[#f3e9d6]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${hand} text-3xl text-[#e8603c]`}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-2 text-[clamp(2.8rem,7vw,6rem)] leading-[1] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#0f2f46]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="relative overflow-clip rounded-[200px_200px_28px_28px] border-[10px] border-white shadow-[0_40px_60px_-35px_rgb(15_47_70/0.8)]">
              <Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" />
              <div className="absolute inset-x-0 bottom-0 h-10 overflow-clip"><Wave fill="#fff" className="cc-wave bottom-0 h-full" style={{ animationDuration: "10s" }} /></div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Table({ preset }: { preset?: string }) {
  return (
    <section id="table" className="scroll-mt-24 bg-[#0f2f46] py-20 text-[#f3e9d6] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Book a table by the sea" light>The deck faces west.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f3e9d6]/80">Book the sunset seating early. We&apos;ll WhatsApp you a confirmation.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[#f3e9d6]/20 pb-2"><dt className="text-[#f3e9d6]/70">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[32px] bg-[#f3e9d6] p-6 text-[#0f2f46] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, half: true },
                { name: "date", label: "Date", type: "date", required: true, half: true },
                { name: "time", label: "Time", type: "select", options: ["12:30 pm", "2:00 pm", "6:00 pm (sunset)", "7:30 pm", "9:00 pm"], half: true },
                { name: "guests", label: "Guests", type: "number", half: true },
                { name: "seating", label: "Seating", type: "select", options: ["Deck (sea view)", "Indoor", "No preference"], half: true },
                { name: "for", label: "Occasion", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[2].name },
                { name: "notes", label: "Allergies or requests", type: "textarea", rows: 2 },
              ]}
              submitLabel="Book my table"
              successTitle="See you by the water."
              successMessage="Your table is booked. We'll WhatsApp you a confirmation."
              labelClassName="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#0f2f46]/55"
              inputClassName="mt-1 w-full rounded-[14px] border-2 border-transparent bg-white px-4 py-3 outline-none transition focus:border-[#2f8f9d]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#e8603c] px-6 py-4 font-bold text-white transition hover:bg-[#0f2f46]"
              successClassName="p-8 text-center [&_h3]:font-abril [&_h3]:text-4xl [&_h3]:text-[#e8603c]"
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
      itemClassName="rounded-[22px] bg-white"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-bold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#0f2f46]/75"
      icon={<span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#2f8f9d]/15 text-[#1d6483] transition duration-500 group-open:rotate-180 group-open:bg-[#e8603c] group-open:text-white">⌄</span>}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className={`ld-fade ${hand} text-3xl text-[#e8603c]`}>Candolim, Goa · since the boats came in</p>
            <h1 className={`ld-blur ${display} mt-3 text-[clamp(3rem,7.4vw,6.2rem)] leading-[0.98]`} style={d(0.08)}>The boats are <span className="text-[#2f8f9d]">coming in.</span></h1>
            <p className="ld-up mt-7 max-w-md text-lg leading-relaxed text-[#0f2f46]/75" style={d(0.2)}>Seafood off small boats by 6 am, chalked on the board by 6:40, and on a teak deck facing the sunset by evening.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#table`} className="inline-flex items-center gap-2 rounded-full bg-[#e8603c] px-7 py-4 font-bold text-white transition hover:bg-[#0f2f46]">Book a table <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("daily-catch")} className="inline-flex items-center gap-2 rounded-full border-2 border-[#0f2f46]/20 px-7 py-4 font-bold transition hover:border-[#0f2f46]">Today&apos;s catch</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-7" style={d(0.1)}><Dawn /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On ice this morning">The daily catch.</Heading>
          <div className="sv-up mt-12"><IceCounter /></div>
        </div>
      </section>

      <section className="bg-[#e7dcc5] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading kicker="Your fish, your way">Four ways to cook it.</Heading>
          </div>
          <div className="sv-up lg:col-span-8"><Styles /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Boat to plate" center>From first light to lunch.</Heading>
          <div className="sv-up mt-12"><TideLine /></div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Heading kicker="Postcards from the shore">Five reasons to come.</Heading>
          <div className="mt-14"><Postcards /></div>
        </div>
      </section>

      <Table />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Our boats" title={<>Small boats, <span className="text-[#2f8f9d]">honest fish.</span></>} intro="Coastal Catch sits on Candolim Beach Road, near Fort Aguada. Every morning we buy at the jetty from small boats, fish by fish, and chalk the board by 6:40. No trawler fish, nothing frozen, and when a fish sells out it comes off the board." photo={p.s.chef} />
      <section className="bg-[#e7dcc5] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Boat to plate" center>From first light to lunch.</Heading>
          <div className="sv-up mt-12"><TideLine /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Where it comes from">Six harbours up and down the coast.</Heading>
          <div className="sv-up mt-12"><IceCounter /></div>
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Heading kicker="The deck">Forty seats, facing west.</Heading>
          <div className="sv-up mt-12"><Deck /></div>
        </div>
      </section>
      <Table />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Catch & deck" title={<>Five postcards <span className="text-[#2f8f9d]">from the shore.</span></>} intro="The daily catch on ice, the plates we're known for, sunset on the deck, a private deck for your crowd, and the feni bar." />
      <section className={`${wrap} pb-24`}><Postcards /></section>
      <section className="bg-[#e7dcc5] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Your fish, your way">Four ways to cook it.</Heading></div>
          <div className="sv-up lg:col-span-8"><Styles /></div>
        </div>
      </section>
      <Table />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.tag} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-8" style={d(0.3)}>
          <Link href={`${to.contact}#table`} className="inline-flex items-center gap-2 rounded-full bg-[#e8603c] px-7 py-4 font-bold text-white transition hover:bg-[#0f2f46]">Book a table <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#e7dcc5] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The details" center>At a glance.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="rounded-[24px] bg-white p-6"><dt className={`${small} text-[#2f8f9d]`}>{k}</dt><dd className={`${display} mt-3 text-2xl leading-tight`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          {s.slug === "daily-catch" ? (
            <><Heading kicker="On ice this morning">The daily catch.</Heading><div className="sv-up mt-12"><IceCounter /></div></>
          ) : s.slug === "sunset-deck" || s.slug === "private-deck" ? (
            <><Heading kicker="The deck">Forty seats, facing west.</Heading><div className="sv-up mt-12"><Deck /></div></>
          ) : s.slug === "signature-plates" ? (
            <><Heading kicker="Your fish, your way">Four ways to cook it.</Heading><div className="sv-up mt-12"><Styles /></div></>
          ) : (
            <><Heading kicker="Boat to plate">From first light to golden hour.</Heading><div className="sv-up mt-12"><TideLine /></div></>
          )}
        </div>
      </section>
      <section className="bg-[#e7dcc5] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="People ask">Questions.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`cc-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="More postcards">Also by the water.</Heading>
          <div className="mt-14"><Postcards list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Table preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Find us" title={<>Candolim Beach Road, <span className="text-[#2f8f9d]">near Fort Aguada.</span></>} intro="Twenty steps from the waterline. Open daily, 12 pm to 11 pm; the deck faces west." photo={p.s.interior} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[24px] bg-white p-7"><p className={`${small} text-[#2f8f9d]`}>Address</p><p className={`${display} mt-3 text-2xl leading-tight`}>{info.address}</p></div>
          <div className="rounded-[24px] bg-[#e8603c] p-7 text-white"><p className={`${small} text-white/80`}>Phone & email</p><a href={tel} className={`${display} mt-3 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-white/85">{info.email}</a></div>
          <div className="rounded-[24px] bg-white p-7"><p className={`${small} text-[#2f8f9d]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#0f2f46]/55">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Table />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Good questions" title={<>Before you <span className="text-[#2f8f9d]">sit down.</span></>} intro="About booking the deck, the catch, prices by weight and allergies." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><p className={`${hand} text-3xl text-[#e8603c]`}>0{gi + 1}</p><h2 className={`sv-up ${display} mt-1 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`cc-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Table />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles bookings, allergies, private events and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[32px] bg-white p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[22px] bg-[#e7dcc5] p-5",
              tocTitle: `${small} text-[#2f8f9d]`,
              tocLink: "text-sm text-[#0f2f46]/75 hover:text-[#e8603c]",
              section: "border-t border-[#0f2f46]/10 py-8 first:border-0 first:pt-0",
              h2: "font-abril text-3xl",
              num: "mr-3 font-caveat text-3xl text-[#e8603c]",
              p: "mt-4 leading-relaxed text-[#0f2f46]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#0f2f46]/80 before:mt-2 before:size-2.5 before:shrink-0 before:rounded-full before:bg-[#2f8f9d] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#2f8f9d]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms & <span className="text-[#2f8f9d]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
