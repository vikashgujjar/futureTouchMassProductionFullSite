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
import { faq, info, links, origins, p, roast, services, to, type Service } from "./data";

/*
 * Brew Theory Coffee, the website: "The Roast Curve". The landing page is a dark chemistry lab; the website is the
 * roastery on a Tuesday morning. The home page hero is the roaster's screen: the bean-temperature curve draws itself
 * over eleven minutes of roast while the readout climbs to 208 °C and a strip of beans turns from green to brown.
 * A brew-ratio picker (radio inputs, no script) fills a carafe and changes the scale's readout; the three origins sit
 * on a mountain profile at their real altitudes; beans by post is a kraft bag with a valve and a stamped roast date;
 * and the workshops are a cupping table of six cups.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-gloock";
const mono = "font-jetbrains";
const small = "font-jetbrains text-[11px] font-medium tracking-[0.2em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Roastery pieces ───────────────────────── */

const X = (m: number) => 40 + m * 48;
const Y = (t: number) => 270 - (t - 25) * 1.3;

/** The roaster's screen: the roast curve draws itself and the beans brown. */
function RoastScreen() {
  return (
    <div className="relative rounded-[22px] bg-[#1d130d] p-5 text-[#f6efe3] shadow-[0_50px_70px_-40px_rgb(42_26_18/0.9)] md:p-7" role="img" aria-label="A roasting chart: bean temperature rises from 25 to 208 °C over eleven minutes, with first crack at nine and a half minutes, while the beans turn from green to brown">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={`${small} text-[#d9a273]`}>Roast #047 · Baba Budangiri</p>
          <p className={`${mono} mt-1 text-sm text-[#f6efe3]/55`}>Tuesday · 7:12 am</p>
        </div>
        <p className={`${mono} text-right`}><span className="bt-temp block text-5xl font-semibold tabular-nums md:text-6xl" /><span className="text-xs text-[#f6efe3]/55">bean temp °C</span></p>
      </div>
      <svg viewBox="0 0 600 300" className="mt-4 w-full" aria-hidden>
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1="40" x2="580" y1={30 + i * 48} y2={30 + i * 48} stroke="#f6efe3" strokeOpacity=".08" />)}
        {[0, 2, 4, 6, 8, 10].map((m) => <text key={m} x={X(m)} y="296" textAnchor="middle" className="fill-[#f6efe3]/40 font-jetbrains text-[11px]">{m}:00</text>)}
        <line x1={X(9.5)} x2={X(9.5)} y1="20" y2="270" stroke="#d9a273" strokeDasharray="4 5" strokeOpacity=".6" />
        <text x={X(9.5) - 6} y="22" textAnchor="end" className="fill-[#d9a273] font-jetbrains text-[11px]">first crack</text>
        <path className="bt-draw" pathLength={1} d="M40 270 C120 150 180 120 232 108 S330 82 376 76 S460 54 496 49 S550 36 568 32" fill="none" stroke="#e46a2c" strokeWidth="4" strokeLinecap="round" />
        {roast.map(([m, t, , c], i) => <circle key={m} className="bt-pop" cx={X(m)} cy={Y(t)} r="7" fill={c} stroke="#1d130d" strokeWidth="3" style={d(0.5 + i * 0.55)} />)}
      </svg>
      <div className="bt-beans bt-strip mt-4 h-9" />
      <ol className="mt-3 grid grid-cols-5 gap-1 text-center">
        {roast.map(([m, , stage]) => <li key={m} className={`${mono} text-[10px] leading-tight text-[#f6efe3]/60 md:text-[11px]`}>{stage}</li>)}
      </ol>
    </div>
  );
}

/* Literal Tailwind maps for the brew-ratio picker. */
const ratios: [string, string, string, string][] = [
  ["15", "270 ml", "Bold and syrupy", "group-has-[#bt-15:checked]:bg-[#2a1a12] group-has-[#bt-15:checked]:text-[#f6efe3] group-has-[#bt-15:focus-visible]:ring-4"],
  ["16", "288 ml", "Balanced: the house ratio", "group-has-[#bt-16:checked]:bg-[#2a1a12] group-has-[#bt-16:checked]:text-[#f6efe3] group-has-[#bt-16:focus-visible]:ring-4"],
  ["17", "306 ml", "Light and tea-like", "group-has-[#bt-17:checked]:bg-[#2a1a12] group-has-[#bt-17:checked]:text-[#f6efe3] group-has-[#bt-17:focus-visible]:ring-4"],
];
const readout = ["hidden group-has-[#bt-15:checked]:inline", "hidden group-has-[#bt-16:checked]:inline", "hidden group-has-[#bt-17:checked]:inline"];
const fill = "h-[64%] group-has-[#bt-15:checked]:h-[58%] group-has-[#bt-17:checked]:h-[72%]";

/** Brew-ratio picker: a scale and a carafe that fills. */
function Ratio() {
  return (
    <div className="group grid items-center gap-10 rounded-[28px] bg-[#fffaf2] p-6 shadow-[0_30px_50px_-35px_rgb(42_26_18/0.6)] md:grid-cols-2 md:p-10">
      <fieldset>
        <legend className={`${small} text-[#b0652f]`}>18 g of coffee, to…</legend>
        <div className="mt-5 space-y-3">
          {ratios.map(([r, ml, taste, on], i) => (
            <div key={r}>
              <input type="radio" name="bt-ratio" id={`bt-${r}`} defaultChecked={i === 1} className="sr-only" />
              <label htmlFor={`bt-${r}`} className={`flex cursor-pointer items-center justify-between gap-4 rounded-[14px] border-2 border-[#2a1a12] px-5 py-4 ring-[#d9a273] transition hover:-translate-y-0.5 ${on}`}>
                <span className={`${serif} text-3xl`}>1 : {r}</span>
                <span className="text-right text-sm"><span className={`${mono} block font-semibold`}>{ml}</span>{taste}</span>
              </label>
            </div>
          ))}
        </div>
      </fieldset>
      <div className="flex items-end justify-center gap-8" aria-hidden>
        <div className="relative h-56 w-36">
          <div className="absolute inset-x-3 top-0 h-[42%] rounded-t-[10px] border-4 border-b-0 border-[#2a1a12]/70" style={{ clipPath: "polygon(0 0,100% 0,72% 100%,28% 100%)" }} />
          <div className="absolute inset-x-0 bottom-0 h-[62%] overflow-clip rounded-b-[40px] rounded-t-[14px] border-4 border-[#2a1a12]/70">
            <div className={`absolute inset-x-0 bottom-0 bg-[linear-gradient(#8a4a20,#4a2817)] transition-[height] duration-700 ${fill}`} />
          </div>
        </div>
        <div className="rounded-[12px] bg-[#2a1a12] px-4 py-3 text-[#9be28f]">
          <p className={`${mono} text-3xl tabular-nums`}>{ratios.map(([r, ml], i) => <span key={r} className={readout[i]}>{ml.replace(" ml", "")}</span>)}<span className="ml-1 text-sm">g</span></p>
          <p className={`${mono} text-[10px] text-[#9be28f]/70`}>water · 93 °C</p>
        </div>
      </div>
    </div>
  );
}

/** The three origins on a mountain profile at their altitudes. */
function Mountain() {
  const yAlt = (a: number) => 230 - (a - 900) * 0.3;
  const xs = [150, 330, 470];
  return (
    <div>
      <div className="relative" role="img" aria-label="A mountain profile with the three origins marked by altitude: Araku Valley at 1,100 m, Baba Budangiri at 1,450 m and Hillside Estate at 1,500 m">
        <svg viewBox="0 0 600 240" className="w-full" aria-hidden>
          <path d="M0 240 L0 200 C60 190 100 175 150 170 C210 160 250 90 330 65 C380 55 420 50 470 50 C520 52 560 110 600 150 L600 240Z" fill="#9bb26b" fillOpacity=".35" />
          <path className="bt-ridge" pathLength={1} d="M0 200 C60 190 100 175 150 170 C210 160 250 90 330 65 C380 55 420 50 470 50 C520 52 560 110 600 150" fill="none" stroke="#2a1a12" strokeWidth="2.5" />
          {[1000, 1200, 1400].map((a) => <g key={a}><line x1="0" x2="600" y1={yAlt(a)} y2={yAlt(a)} stroke="#2a1a12" strokeOpacity=".12" strokeDasharray="3 6" /><text x="4" y={yAlt(a) - 4} className="fill-[#2a1a12]/45 font-jetbrains text-[10px]">{a.toLocaleString("en-IN")} m</text></g>)}
          {origins.map(([n, , alt], i) => (
            <g key={n}>
              <line x1={xs[i]} x2={xs[i]} y1={yAlt(alt)} y2={yAlt(alt) - 26} stroke="#b0652f" strokeWidth="2" />
              <circle cx={xs[i]} cy={yAlt(alt)} r="6" fill="#b0652f" stroke="#f6efe3" strokeWidth="2" />
              <text x={xs[i]} y={yAlt(alt) - 32} textAnchor="middle" className="fill-[#2a1a12] font-jetbrains text-[11px] font-semibold">{alt.toLocaleString("en-IN")} m</text>
            </g>
          ))}
        </svg>
      </div>
      <ul className="sv-kids mt-8 grid gap-5 md:grid-cols-3">
        {origins.map(([n, r, alt, proc, notes, score]) => (
          <li key={n} className="rounded-[20px] bg-[#fffaf2] p-6 shadow-[0_20px_30px_-24px_rgb(42_26_18/0.6)]">
            <div className={`${mono} flex justify-between text-xs text-[#2a1a12]/55`}><span>{alt.toLocaleString("en-IN")} m · {proc}</span><span>Cup score {score}</span></div>
            <p className={`${serif} mt-3 text-3xl leading-tight`}>{n}</p>
            <p className="text-[#2a1a12]/60">{r}</p>
            <ul className="mt-4 flex flex-wrap gap-2">{notes.map((x) => <li key={x} className="rounded-full border border-[#2a1a12]/25 px-3 py-1 text-sm">{x}</li>)}</ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A kraft coffee bag with a valve and a stamped roast date. */
function Bag() {
  return (
    <div className="relative mx-auto w-full max-w-[300px]" role="img" aria-label="A kraft paper coffee bag with a one-way valve, stamped with Tuesday's roast date">
      <div className="bt-kraft relative aspect-[3/4] rounded-b-[16px] shadow-[0_40px_50px_-30px_rgb(42_26_18/0.8)]" style={{ clipPath: "polygon(4% 6%,96% 6%,100% 100%,0 100%)" }}>
        <div className="absolute inset-x-[4%] top-[6%] h-[9%] bg-[repeating-linear-gradient(90deg,#b49a74_0_3px,#c9b08a_3px_6px)]" />
        <span className="absolute top-[22%] left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-[#2a1a12]/85"><span className="size-3 rounded-full bg-[#c9b08a]" /></span>
        <div className="absolute inset-x-[14%] top-[38%] rounded-[6px] bg-[#fffaf2] p-4 text-center">
          <p className={`${small} text-[#b0652f]`}>Brew Theory</p>
          <p className={`${serif} mt-1 text-2xl leading-tight`}>Baba Budangiri</p>
          <p className={`${mono} mt-1 text-[11px] text-[#2a1a12]/60`}>Natural · 250 g · whole bean</p>
        </div>
        <div className="bt-stamp absolute right-[10%] bottom-[8%] -rotate-12 rounded-[6px] border-[3px] border-[#c0392b]/80 px-3 py-1.5 text-center text-[#c0392b]/85">
          <p className={`${mono} text-[10px] font-bold tracking-[0.16em] uppercase`}>Roasted</p>
          <p className={`${mono} text-lg leading-none font-bold`}>TUE</p>
        </div>
      </div>
    </div>
  );
}

/** A cupping table: six cups, top view. */
function Cupping() {
  return (
    <div className="rounded-[28px] bg-[#e8dcc8] p-6 md:p-10" role="img" aria-label="Six cupping bowls in a row, each a slightly different roast colour, with a spoon">
      <ul className="grid grid-cols-3 gap-5 md:grid-cols-6">
        {["#6b3618", "#8a4a20", "#4a2817", "#b0652f", "#5a2f17", "#7a4220"].map((c, i) => (
          <li key={c} className="relative aspect-square rounded-full bg-white p-[12%] shadow-[0_14px_20px_-12px_rgb(42_26_18/0.6)]">
            <span className="bt-crema block size-full rounded-full" style={{ background: `radial-gradient(circle at 40% 35%, #d9a273 0 12%, ${c} 40%)`, ...d(i * 0.3) }} />
            <span className={`${mono} absolute -bottom-6 left-1/2 -translate-x-1/2 text-[11px] text-[#2a1a12]/60`}>{String.fromCharCode(65 + i)}</span>
          </li>
        ))}
      </ul>
      <div aria-hidden className="mx-auto mt-12 h-3 w-40 rounded-full bg-[linear-gradient(90deg,#cfcfcf,#f2f2f2,#bdbdbd)] shadow" />
    </div>
  );
}

/** A service card: a roast-colour chip and a photo. */
function Card({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group flex h-full flex-col overflow-clip rounded-[24px] bg-[#fffaf2] shadow-[0_20px_30px_-24px_rgb(42_26_18/0.6)] transition hover:-translate-y-1">
      <div className="relative overflow-clip">
        <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" />
        <span aria-hidden className="absolute bottom-3 left-3 size-10 rounded-full border-4 border-[#fffaf2]" style={{ background: s.roast }} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className={`${small} text-[#b0652f]`}>{s.tag}</p>
        <p className={`${serif} mt-2 text-3xl leading-tight`}>{s.name}</p>
        <p className="mt-2 leading-relaxed text-[#2a1a12]/70">{s.line}</p>
        <p className="mt-auto flex items-center gap-2 pt-5 font-semibold text-[#b0652f]">Read more <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
      </div>
    </Link>
  );
}

function Cards({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <Card key={s.slug} s={s} />)}</div>;
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Brew Theory Coffee, home">
      <svg viewBox="0 0 40 40" className="size-10" aria-hidden><ellipse cx="20" cy="20" rx="13" ry="18" transform="rotate(30 20 20)" fill={light ? "#d9a273" : "#2a1a12"} /><path d="M12 33C22 25 18 15 28 7" stroke={light ? "#1d130d" : "#f6efe3"} strokeWidth="2.5" fill="none" strokeLinecap="round" /></svg>
      <span className={`${serif} text-[26px] leading-none ${light ? "text-[#f6efe3]" : ""}`}>brew theory</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(246_239_227/calc(0.82+var(--sh)*0.16))] shadow-[0_10px_30px_-22px_rgb(42_26_18/calc(var(--sh)*0.6))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[15px] font-medium transition ${l.key === active ? "text-[#b0652f]" : "text-[#2a1a12]/65 hover:text-[#2a1a12]"}`}>
                {l.label}{l.key === active && <span aria-hidden className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-[#b0652f]" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#visit`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#2a1a12] px-5 py-3 text-[15px] font-medium text-[#f6efe3] transition hover:bg-[#b0652f] sm:inline-flex">Visit or subscribe</Link>
            <Menu
              id="bt-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span aria-hidden className="flex gap-1">{["#9bb26b", "#c98755", "#4a2817"].map((c) => <span key={c} className="block h-4 w-2.5 rounded-full" style={{ background: c }} />)}</span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#fffaf2] shadow ring-1 ring-[#2a1a12]/10"
              panelClassName="bg-[#f6efe3] p-6 text-[#2a1a12]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#2a1a12] px-5 py-3 text-sm font-medium text-[#f6efe3]"
              linkClassName="block border-b border-[#2a1a12]/15 py-4 font-gloock text-4xl transition hover:text-[#b0652f]"
              currentClassName="text-[#b0652f]"
              bottom={<a href={tel} className="block rounded-full bg-[#b0652f] py-4 text-center font-medium text-white">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1d130d] text-[#f6efe3]">
      <div aria-hidden className="bt-beans h-2" />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05]`}>Green on Monday.<br /><span className="text-[#d9a273]">In your cup by Friday.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#d9a273]`}>The roastery</p>
          <p className="mt-4 text-[#f6efe3]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f6efe3]/80 hover:text-[#d9a273]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f6efe3]/80 hover:text-[#d9a273]">{info.email}</a>
          <p className="mt-3 text-sm text-[#f6efe3]/60">Every day, 7 am – 9 pm</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#d9a273]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f6efe3]/75 transition hover:text-[#d9a273]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f6efe3]/12 py-6 text-xs text-[#f6efe3]/50`}>© 2026 {info.legalName} · Roasted in Koramangala</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#2a1a12] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} ${light ? "text-[#d9a273]" : "text-[#b0652f]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.02] ${light ? "text-[#f6efe3]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#b0652f]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-4 text-[clamp(2.9rem,7vw,6rem)] leading-[0.98] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#2a1a12]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="overflow-clip rounded-[50%_50%_24px_24px/38%_38%_24px_24px] shadow-[0_40px_60px_-35px_rgb(42_26_18/0.8)]">
              <Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" />
            </div>
            <span className={`${mono} absolute -bottom-4 left-6 rounded-full bg-[#2a1a12] px-4 py-2 text-xs text-[#f6efe3]`}>roasted tuesday · koramangala</span>
          </div>
        )}
      </div>
    </section>
  );
}

function Visit({ preset }: { preset?: string }) {
  return (
    <section id="visit" className="scroll-mt-24 bg-[#2a1a12] py-20 text-[#f6efe3] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Subscribe · book a class · say hello" light>Tell us how you brew.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f6efe3]/80">Start beans by post, book a workshop or ask about groups. We reply within a day.</p>
          <div className="sv-up mt-10"><Bag /></div>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[28px] bg-[#fffaf2] p-6 text-[#2a1a12] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", half: true },
                { name: "for", label: "I'm interested in", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[2].name, half: true },
                { name: "brew", label: "How do you brew?", type: "select", options: ["Espresso machine", "Pour-over", "AeroPress", "French press", "Moka pot", "I don't yet"], half: true },
                { name: "grind", label: "Beans", type: "select", options: ["Whole bean", "Ground for my method"], half: true },
                { name: "notes", label: "Anything else", type: "textarea", rows: 3 },
              ]}
              submitLabel="Send"
              successTitle="Noted."
              successMessage="We'll email you within a day with the next roast date or class details."
              labelClassName="font-jetbrains text-[11px] font-medium tracking-[0.16em] uppercase text-[#2a1a12]/55"
              inputClassName="mt-1 w-full rounded-[12px] border border-[#2a1a12]/20 bg-[#f6efe3] px-4 py-3 outline-none transition focus:border-[#b0652f] focus:bg-white"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#b0652f] px-6 py-4 font-medium text-white transition hover:bg-[#2a1a12]"
              successClassName="p-8 text-center [&_h3]:font-gloock [&_h3]:text-4xl [&_h3]:text-[#b0652f]"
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
      className="divide-y divide-[#2a1a12]/15 border-y border-[#2a1a12]/15"
      itemClassName=""
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-5 font-gloock text-2xl"
      answerClassName="pb-6 leading-relaxed text-[#2a1a12]/75"
      icon={<span aria-hidden className="block h-5 w-3.5 shrink-0 rounded-full bg-[#9bb26b] transition duration-500 group-open:rotate-90 group-open:bg-[#4a2817]" />}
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
            <p className={`ld-fade ${small} text-[#b0652f]`}>Roastery & brew bar · Koramangala</p>
            <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3rem,7.4vw,6.2rem)] leading-[0.96]`} style={d(0.08)}>Green to <span className="text-[#b0652f]">glass</span> in eleven minutes.</h1>
            <p className="ld-up mt-7 max-w-md text-lg leading-relaxed text-[#2a1a12]/75" style={d(0.2)}>We roast Indian single origins every Tuesday, brew them by the gram at our bar, and post them fresh anywhere in India.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={to.service("subscription")} className="inline-flex items-center gap-2 rounded-full bg-[#2a1a12] px-7 py-4 font-medium text-[#f6efe3] transition hover:bg-[#b0652f]">Beans by post <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("brew-bar")} className="inline-flex items-center gap-2 rounded-full border-2 border-[#2a1a12]/20 px-7 py-4 font-medium transition hover:border-[#2a1a12]">The brew bar</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-7" style={d(0.1)}><RoastScreen /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="This month's origins">Three hills, three cups.</Heading>
          <div className="sv-up mt-12"><Mountain /></div>
        </div>
      </section>

      <section className="bg-[#e8dcc8]/60 py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading kicker="The brew bar">Every dose weighed.</Heading>
            <p className="sv-up mt-6 max-w-sm text-lg leading-relaxed text-[#2a1a12]/75">Try the ratio. Same 18 g of coffee, three very different cups.</p>
          </div>
          <div className="sv-up lg:col-span-8"><Ratio /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Coffee & classes">Five ways to drink it.</Heading>
          <div className="mt-14"><Cards /></div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="First Friday · 6 pm">Taste six, blind.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#2a1a12]/75">Our monthly cupping: six origins, no labels, a score sheet each. ₹900.</p>
            <Link href={to.service("workshops")} className="sv-up mt-7 inline-flex items-center gap-2 font-medium text-[#b0652f]">All workshops <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-up lg:col-span-7"><Cupping /></div>
        </div>
      </section>

      <Visit />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The roastery" title={<>A Tuesday <span className="text-[#b0652f]">habit.</span></>} intro="Brew Theory is a small roastery and brew bar on 80 Feet Road. Every Tuesday we roast Indian single origins in small batches, cup them, and set the week's recipes; the rest of the week we brew them by the gram and post them fresh." photo={p.team[0]} />
      <section className="bg-[#e8dcc8]/60 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Roast #047">Eleven minutes, start to drop.</Heading>
          <div className="sv-up mt-12"><RoastScreen /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Roast to cup" center>How a week goes.</Heading>
          <ol className="sv-kids mt-14 grid gap-5 md:grid-cols-4">
            {[["Mon", "Green coffee arrives and is weighed in."], ["Tue", "Roasting from 7 am; cupping at noon."], ["Wed", "Subscriptions packed and posted."], ["Thu – Sun", "Brewed by the gram at the bar."]].map(([t, x], i) => (
              <li key={t} className="rounded-[20px] bg-[#fffaf2] p-6 shadow-[0_20px_30px_-24px_rgb(42_26_18/0.6)]">
                <span aria-hidden className="block h-6 w-4 rounded-full" style={{ background: roast[i + 1][3] }} />
                <p className={`${serif} mt-4 text-4xl`}>{t}</p><p className="mt-2 leading-relaxed text-[#2a1a12]/75">{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Heading kicker="Where it grows">Three hills, three cups.</Heading>
          <div className="sv-up mt-12"><Mountain /></div>
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Coffee & classes" title={<>Five ways <span className="text-[#b0652f]">to drink it.</span></>} intro="The brew bar, single-origin beans roasted on Tuesdays, beans by post every fortnight, weekend workshops, and a long room with bakes from the oven." />
      <section className={`${wrap} pb-24`}><Cards /></section>
      <section className="bg-[#e8dcc8]/60 py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Try the ratio">Same coffee, three cups.</Heading></div>
          <div className="sv-up lg:col-span-8"><Ratio /></div>
        </div>
      </section>
      <Visit />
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
          <Link href={`${to.contact}#visit`} className="inline-flex items-center gap-2 rounded-full bg-[#2a1a12] px-7 py-4 font-medium text-[#f6efe3] transition hover:bg-[#b0652f]">{s.slug === "subscription" ? "Start my subscription" : s.slug === "workshops" ? "Book a class" : "Get in touch"} <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#e8dcc8]/60 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="By the numbers" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="rounded-[20px] bg-[#fffaf2] p-6"><dt className={`${small} text-[#b0652f]`}>{k}</dt><dd className={`${serif} mt-3 text-2xl leading-tight`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          {s.slug === "single-origins" || s.slug === "subscription" ? (
            <><Heading kicker="This month's origins">Three hills, three cups.</Heading><div className="sv-up mt-12"><Mountain /></div></>
          ) : s.slug === "workshops" ? (
            <><Heading kicker="First Friday · cupping">Taste six, blind.</Heading><div className="sv-up mt-12"><Cupping /></div></>
          ) : (
            <><Heading kicker="Try the ratio">Same coffee, three cups.</Heading><div className="sv-up mt-12"><Ratio /></div></>
          )}
        </div>
      </section>
      <section className="bg-[#e8dcc8]/60 py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="People ask">Questions.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`bt-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Also at Brew Theory">Keep exploring.</Heading>
          <div className="mt-14"><Cards list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Visit preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit" title={<>80 Feet Road, <span className="text-[#b0652f]">Koramangala.</span></>} intro="Follow the smell of roasting on Tuesdays. Open every day from 7 am to 9 pm; laptops welcome till 5." photo={p.s.interior} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[20px] bg-[#fffaf2] p-7"><p className={`${small} text-[#b0652f]`}>Address</p><p className={`${serif} mt-3 text-2xl leading-tight`}>{info.address}</p></div>
          <div className="rounded-[20px] bg-[#b0652f] p-7 text-white"><p className={`${small} text-white/75`}>Phone & email</p><a href={tel} className={`${serif} mt-3 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-white/85">{info.email}</a></div>
          <div className="rounded-[20px] bg-[#fffaf2] p-7"><p className={`${small} text-[#b0652f]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#2a1a12]/55">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Before your <span className="text-[#b0652f]">first cup.</span></>} intro="About laptops, roast dates, pausing a subscription and allergies." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><span aria-hidden className="block h-8 w-5 rounded-full" style={{ background: roast[gi + 1][3] }} /><h2 className={`sv-up ${serif} mt-3 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`bt-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles orders, subscriptions, workshop bookings and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[28px] bg-[#fffaf2] p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[20px] bg-[#e8dcc8]/60 p-5",
              tocTitle: `${small} text-[#b0652f]`,
              tocLink: "text-sm text-[#2a1a12]/75 hover:text-[#b0652f]",
              section: "border-t border-[#2a1a12]/12 py-8 first:border-0 first:pt-0",
              h2: "font-gloock text-3xl",
              num: "mr-3 font-jetbrains text-base text-[#b0652f]",
              p: "mt-4 leading-relaxed text-[#2a1a12]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#2a1a12]/80 before:mt-1.5 before:h-3.5 before:w-2.5 before:shrink-0 before:rounded-full before:bg-[#8a4a20] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#b0652f]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms & <span className="text-[#b0652f]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
