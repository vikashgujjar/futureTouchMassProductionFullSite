import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Phone, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { branches, faq, info, links, offers, p, services, sidewall, team, to, type Service } from "./data";

/*
 * Highway Tyres, the website: "Read the Sidewall". The landing page is a blue-and-yellow highway with road signs; the
 * website is about the tyre itself: a giant sidewall whose embossed size code is decoded part by part, tread strips that
 * roll as you scroll, a tread-depth gauge that wears down to the legal limit, and the six branches along NH-32.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-dm-sans text-xs font-bold tracking-[0.18em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Rubber ───────────────────────── */

/** A strip of tyre tread that rolls along as the page scrolls. */
function Tread({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`ht-tread block h-7 bg-[#151515] bg-[repeating-linear-gradient(115deg,transparent_0_14px,#2c2c2c_14px_26px,transparent_26px_40px),repeating-linear-gradient(65deg,transparent_0_14px,#262626_14px_22px,transparent_22px_40px)] ${className}`} />;
}

/** The sidewall of a tyre with its size code embossed along the curve. */
function Sidewall({ code = "205/55 R16 91V" }: { code?: string }) {
  return (
    <svg viewBox="0 0 800 420" className="w-full" role="img" aria-label={`Tyre sidewall marked ${code}`}>
      <defs>
        <radialGradient id="ht-rubber" cx="50%" cy="100%" r="100%"><stop offset=".55" stopColor="#2a2a2a" /><stop offset=".8" stopColor="#1a1a1a" /><stop offset="1" stopColor="#0d0d0d" /></radialGradient>
        <path id="ht-arc" d="M110 400 A290 290 0 0 1 690 400" />
        <path id="ht-arc2" d="M170 400 A230 230 0 0 1 630 400" />
      </defs>
      <circle cx="400" cy="400" r="390" fill="#0d0d0d" />
      {Array.from({ length: 46 }, (_, i) => {
        const a = (-90 + (i * 180) / 45) * (Math.PI / 180);
        return <rect key={i} x="-9" y="-22" width="18" height="30" rx="3" fill="#202020" transform={`translate(${400 + 372 * Math.cos(a)} ${400 + 372 * Math.sin(a)}) rotate(${(a * 180) / Math.PI + 90})`} />;
      })}
      <circle cx="400" cy="400" r="345" fill="url(#ht-rubber)" />
      <circle cx="400" cy="400" r="200" fill="#c9c9c4" />
      <circle cx="400" cy="400" r="186" fill="#9fa09b" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (180 + i * 36) * (Math.PI / 180);
        return <path key={i} d={`M${400 + 60 * Math.cos(a)} ${400 + 60 * Math.sin(a)} L${400 + 180 * Math.cos(a - 0.12)} ${400 + 180 * Math.sin(a - 0.12)} L${400 + 180 * Math.cos(a + 0.12)} ${400 + 180 * Math.sin(a + 0.12)} Z`} fill="#d8d8d3" />;
      })}
      <circle cx="400" cy="400" r="58" fill="#6d6e6a" />
      <text fontFamily="var(--font-barlow-condensed)" fontWeight="800" fontSize="64" letterSpacing="6" fill="#262626" stroke="#7a7a7a" strokeWidth="1.4">
        <textPath href="#ht-arc" startOffset="50%" textAnchor="middle">{code}</textPath>
      </text>
      <text fontFamily="var(--font-dm-sans)" fontWeight="700" fontSize="15" letterSpacing="5" fill="#7a7a7a">
        <textPath href="#ht-arc2" startOffset="50%" textAnchor="middle">TUBELESS · RADIAL · DOT 2423 · MAX PRESS 350 KPA</textPath>
      </text>
    </svg>
  );
}

/** A tread-depth gauge that wears down from new to the legal minimum. */
function Depth() {
  return (
    <div className="rounded-[20px] bg-[#151515] p-6 text-white">
      <div className="flex items-center justify-between"><span className={`${small} text-white/50`}>Tread depth</span><span className={`${small} text-[#4fe0d6]`}>Free check</span></div>
      <div className="mt-6 flex items-end gap-6">
        <div className="relative h-56 w-16 overflow-clip rounded-[10px] bg-white/10">
          <span className="ht-wear absolute inset-x-0 bottom-0 rounded-[10px] bg-[repeating-linear-gradient(0deg,#3a3a3a_0_6px,#2a2a2a_6px_12px)]" />
          <span aria-hidden className="absolute inset-x-0 bottom-[20%] h-0.5 bg-[#ff4d3d]" />
        </div>
        <ul className="space-y-6 font-barlow-condensed text-xl font-semibold uppercase">
          <li><span className="text-3xl">8 mm</span><span className="block font-dm-sans text-xs font-medium tracking-normal normal-case text-white/50">A new tyre</span></li>
          <li><span className="text-3xl">3 mm</span><span className="block font-dm-sans text-xs font-medium tracking-normal normal-case text-white/50">Start planning; wet grip falls</span></li>
          <li className="text-[#ff4d3d]"><span className="text-3xl">1.6 mm</span><span className="block font-dm-sans text-xs font-medium tracking-normal normal-case text-white/60">Legal minimum: replace</span></li>
        </ul>
      </div>
    </div>
  );
}

function Title({ kicker, children, className = "", light }: { kicker: string; children: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      <p className={`sv-fade flex items-center gap-3 ${small} ${light ? "text-[#4fe0d6]" : "text-[#00a19a]"}`}><span className="h-0.5 w-8 bg-current" />{kicker}</p>
      <h2 className="sv-up mt-3 font-barlow-condensed text-6xl leading-[0.88] font-extrabold uppercase md:text-8xl">{children}</h2>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Highway Tyres, home">
      <span aria-hidden className="relative grid size-11 place-items-center rounded-full bg-[#151515] shadow-[inset_0_0_0_5px_#2c2c2c]"><span className="size-4 rounded-full border-[3px] border-[#00a19a]" /></span>
      <span className={`font-barlow-condensed text-[1.7rem] leading-[0.85] font-extrabold uppercase ${light ? "text-white" : ""}`}>Highway<br /><span className="text-[#00a19a]">Tyres</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[#151515] py-1.5 text-center text-xs text-white/80">Free nitrogen for life on every tyre we fit · <a href={tel} className="font-semibold text-[#4fe0d6]">Toll-free 1800 419 9900</a></div>
      <div className="border-b border-[#151515]/10 bg-[rgb(233_231_225/calc(0.75+var(--sh)*0.23))] backdrop-blur">
        <div className={`${wrap} flex h-[72px] items-center justify-between gap-6`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 font-barlow-condensed text-xl font-bold tracking-wide uppercase transition ${l.key === active ? "text-[#00a19a]" : "hover:text-[#00a19a]"}`}>
                {l.label}{l.key === active && <span aria-hidden className="absolute right-0 -bottom-0.5 left-0 h-1.5 bg-[repeating-linear-gradient(115deg,#00a19a_0_5px,transparent_5px_9px)]" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#fit`} className="hidden items-center gap-2 rounded-full bg-[#151515] px-6 py-3 font-barlow-condensed text-lg font-bold tracking-wide text-white uppercase transition hover:bg-[#00a19a] sm:inline-flex">Book a fitting <ArrowRight className="size-4" aria-hidden /></Link>
            <Menu
              id="ht-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5"><i className="block h-0.5 w-6 bg-current" /><i className="block h-0.5 w-6 bg-current" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#151515] text-white"
              panelClassName="bg-[#e9e7e1] p-6 text-[#151515]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#151515] px-5 py-3 text-sm font-semibold text-white"
              linkClassName="block border-b border-[#151515]/15 py-4 font-barlow-condensed text-5xl font-extrabold uppercase transition hover:text-[#00a19a]"
              currentClassName="text-[#00a19a]"
              bottom={<a href={tel} className="block rounded-full bg-[#00a19a] py-4 text-center font-semibold text-white">Toll-free 1800 419 9900</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#151515] text-white">
      <Tread />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-6 font-barlow-condensed text-5xl leading-[0.9] font-extrabold uppercase">Right tyre.<br />Right price.<br /><span className="text-[#4fe0d6]">Right now.</span></p>
        </div>
        <div className="md:col-span-5">
          <p className={`${small} text-[#4fe0d6]`}>Six branches · NH-32 &amp; NH-38</p>
          <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">{branches.map((b) => <li key={b.n}><span className="text-white/85">{b.n}</span><span className="block text-white/45">{b.ph}</span></li>)}</ul>
          <p className="mt-5 text-sm text-white/60">{info.address} · <a href={`mailto:${info.email}`} className="hover:text-[#4fe0d6]">{info.email}</a></p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#4fe0d6]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#4fe0d6]">{l.label}</Link></li>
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
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#00a19a] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-10 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade flex items-center gap-3 ${small} text-[#00a19a]`}><span className="h-0.5 w-8 bg-current" />{kicker}</p>
          <h1 className="ld-blur mt-4 font-barlow-condensed text-[clamp(3.6rem,9vw,8.4rem)] leading-[0.86] font-extrabold uppercase" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-6 max-w-xl text-lg leading-relaxed text-[#151515]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <div className="overflow-hidden rounded-full border-[14px] border-[#151515] shadow-[0_0_0_6px_#2c2c2c,0_40px_60px_-30px_#000]"><Photo photo={photo} priority sizes="(min-width:1024px) 36vw, 90vw" frameClassName="aspect-square" /></div>
          </div>
        )}
      </div>
    </section>
  );
}

function Decoder() {
  return (
    <section className="bg-[#151515] pt-20 text-white md:pt-28">
      <div className={wrap}>
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <Title kicker="Tyre finder" light>Read your<br />sidewall.</Title>
          <p className="sv-fade max-w-md text-lg text-white/65 md:justify-self-end">Your tyre size is moulded into the rubber. Read it to us over the phone, or bring the car, and we&apos;ll show you what fits at three prices.</p>
        </div>
        <ol className="sv-kids mt-12 grid gap-3 sm:grid-cols-5">
          {sidewall.map((s) => (
            <li key={s.code} className="rounded-[18px] border border-white/10 bg-white/[0.04] p-5">
              <p className="font-barlow-condensed text-5xl font-extrabold text-[#4fe0d6]">{s.code}</p>
              <p className={`mt-2 ${small} text-white/80`}>{s.label}</p>
              <p className="mt-2 text-sm text-white/55">{s.meaning}</p>
            </li>
          ))}
        </ol>
        <div className="sv-up mx-auto mt-10 max-w-4xl"><Sidewall /></div>
      </div>
    </section>
  );
}

function Track({ list = services }: { list?: Service[] }) {
  return (
    <ul className="border-t-2 border-[#151515]">
      {list.map((s, i) => (
        <li key={s.slug} className="sv-up">
          <Link href={to.service(s.slug)} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-[#151515]/15 py-5 md:grid-cols-[6rem_auto_1fr_14rem_3rem] md:gap-8">
            <span className="font-barlow-condensed text-4xl font-extrabold text-[#151515]/20 transition group-hover:text-[#00a19a]">{String(i + 1).padStart(2, "0")}</span>
            <span className="hidden size-20 overflow-hidden rounded-full border-4 border-[#151515] md:block"><Photo photo={s.photo} sizes="80px" frameClassName="aspect-square" className="transition duration-700 group-hover:rotate-45 group-hover:scale-110" /></span>
            <span><span className="block font-barlow-condensed text-3xl leading-none font-extrabold uppercase md:text-4xl">{s.name}</span><span className="mt-1 block text-sm text-[#151515]/60">{s.line}</span></span>
            <span className="hidden text-right md:block"><span className="block font-barlow-condensed text-2xl font-bold">{s.price}</span><span className="text-sm text-[#151515]/55">{s.time}</span></span>
            <span className="grid size-11 place-items-center rounded-full bg-[#151515] text-white transition group-hover:bg-[#00a19a]"><ArrowUpRight className="size-5" aria-hidden /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Route() {
  return (
    <section className="py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Title kicker="Branches">Six stops.<br />One highway.</Title>
          <p className="sv-fade mt-6 text-lg text-[#151515]/65">From Chennai down NH-32 and NH-38 to Madurai. Every branch is open 7 am – 10 pm, 365 days a year.</p>
        </div>
        <ol className="relative lg:col-span-8">
          <span aria-hidden className="absolute top-2 bottom-2 left-[4.5rem] w-3 rounded-full bg-[#151515] md:left-24"><span className="absolute inset-x-[5px] inset-y-0 bg-[repeating-linear-gradient(180deg,#fff_0_14px,transparent_14px_28px)]" /></span>
          {branches.map((b) => (
            <li key={b.n} className="sv-up relative grid grid-cols-[4.5rem_1fr] items-center gap-8 py-4 md:grid-cols-[6rem_1fr]">
              <span className="pr-4 text-right font-barlow-condensed text-xl font-bold text-[#151515]/50">{b.km} km</span>
              <a href={`tel:${b.ph.replace(/\s/g, "")}`} className="group relative flex flex-wrap items-center justify-between gap-3 rounded-[18px] bg-white p-5 transition hover:shadow-[0_20px_40px_-24px_#000]">
                <span aria-hidden className="absolute top-1/2 -left-[2.55rem] size-5 -translate-y-1/2 rounded-full border-4 border-[#e9e7e1] bg-[#00a19a]" />
                <span><span className="block font-barlow-condensed text-2xl font-extrabold uppercase">{b.n}</span><span className="text-sm text-[#151515]/60">{b.a}</span></span>
                <span className="flex items-center gap-2 font-semibold text-[#00a19a]"><Phone className="size-4" aria-hidden />{b.ph}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Offers() {
  return (
    <section className="pb-20 md:pb-28">
      <div className={wrap}>
        <Title kicker="Offers">On the road<br />this month.</Title>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {offers.map(([t, x, c], i) => (
            <div key={t} className="sv-up overflow-hidden rounded-[20px] bg-white">
              <div className={`flex items-center justify-between px-6 py-3 ${i === 1 ? "bg-[#00a19a] text-white" : "bg-[#151515] text-white"}`}><span className={small}>Offer 0{i + 1}</span><span className="font-barlow-condensed text-lg font-bold tracking-widest uppercase">{c}</span></div>
              <div className="p-6"><p className="font-barlow-condensed text-4xl leading-none font-extrabold uppercase">{t}</p><p className="mt-3 text-[#151515]/65">{x}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fit({ preset }: { preset?: string }) {
  return (
    <section id="fit" className="bg-[#151515] py-20 text-white md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title kicker="Book" light>Book a<br />fitting.</Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-white/65">Reserve tyres in stock and a bay at your nearest branch. Your tyres are held for 48 hours; the branch will call to confirm.</p>
          <p className="sv-fade mt-8 inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-3"><Phone className="size-4 text-[#4fe0d6]" aria-hidden />Toll-free <a href={tel} className="font-semibold text-[#4fe0d6]">1800 419 9900</a></p>
        </div>
        <div className="sv-up rounded-[24px] bg-[#e9e7e1] p-6 text-[#151515] md:p-10 lg:col-span-7">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
              { name: "size", label: "Tyre size (e.g. 205/55 R16)", type: "text", half: true },
              { name: "qty", label: "Quantity", type: "select", options: ["1", "2", "4", "5 (incl. spare)"], half: true },
              { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
              { name: "branch", label: "Branch", type: "select", options: branches.map((b) => b.n), required: true, half: true },
            ]}
            submitLabel="Reserve fitting"
            successTitle="Reserved!"
            successMessage="Your tyres are held for 48 hours. The branch will call to confirm a bay."
            labelClassName={`${small} !text-[10px] text-[#151515]/55`}
            inputClassName="rounded-xl border-2 border-[#151515]/10 bg-white px-4 py-3.5 focus:border-[#00a19a]"
            buttonClassName="mt-2 w-full rounded-full bg-[#151515] py-4 font-barlow-condensed text-xl font-bold tracking-widest text-white uppercase transition hover:bg-[#00a19a]"
            successClassName="font-barlow-condensed uppercase"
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
      <section className={`${wrap} grid items-center gap-10 pt-10 pb-14 lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <p className={`ld-fade flex items-center gap-3 ${small} text-[#00a19a]`}><span className="h-0.5 w-8 bg-current" />40+ brands · 6 branches · Tamil Nadu</p>
          <h1 className="mt-5 font-barlow-condensed text-[clamp(4rem,10vw,9.6rem)] leading-[0.82] font-extrabold uppercase">
            <span className="ld-up block" style={d(0.05)}>Where the</span>
            <span className="ld-up block" style={d(0.15)}>rubber</span>
            <span className="ld-up block text-[#00a19a]" style={d(0.25)}>meets you.</span>
          </h1>
          <p className="ld-up mt-7 max-w-lg text-lg text-[#151515]/70" style={d(0.35)}>Tyres from every major brand, 3D wheel alignment and balancing in 45 minutes, at six branches on Tamil Nadu&apos;s busiest highways.</p>
          <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.45)}>
            <Link href={`${to.contact}#fit`} className="inline-flex items-center gap-2 rounded-full bg-[#151515] px-7 py-4 font-barlow-condensed text-xl font-bold tracking-wide text-white uppercase transition hover:bg-[#00a19a]">Book a fitting <ArrowRight className="size-5" aria-hidden /></Link>
            <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#151515] px-7 py-4 font-barlow-condensed text-xl font-bold tracking-wide uppercase transition hover:bg-white">Services</Link>
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <div className="ht-roll ld-scale overflow-hidden rounded-full border-[18px] border-[#151515] shadow-[0_0_0_8px_#2c2c2c,0_50px_80px_-40px_#000]" style={d(0.1)}><Photo photo={p.hero} priority sizes="(min-width:1024px) 46vw, 90vw" frameClassName="aspect-square" /></div>
          <span className="ld-up absolute right-2 bottom-6 rounded-full bg-[#00a19a] px-5 py-3 font-barlow-condensed text-xl font-bold text-white uppercase shadow-lg" style={d(0.5)}>45-min alignment</span>
        </div>
      </section>
      <Tread />
      <Decoder />
      <Tread className="rotate-180" />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <Title kicker="Workshop services">Round<br />and true.</Title>
            <p className="sv-fade max-w-md text-lg text-[#151515]/65 md:justify-self-end">Everything that keeps a tyre wearing evenly, done while you wait.</p>
          </div>
          <div className="mt-12"><Track /></div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
          <Depth />
          <div>
            <Title kicker="When to replace">1.6 mm<br />or 6 years.</Title>
            <p className="sv-fade mt-6 max-w-md text-lg text-[#151515]/65">Replace at 1.6 mm of tread, the legal minimum, or at about 5–6 years old, whichever comes first. The age is in the DOT code: 2423 means week 24 of 2023. We check both for free at any branch.</p>
          </div>
        </div>
      </section>

      <Route />
      <Offers />
      <Fit />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="About" title={<>Forty years <span className="text-[#00a19a]">on the road.</span></>} intro="Highway Tyres began as a single tyre shop near the Tambaram toll plaza, fitting tyres for lorries on the GST Road. Today it's six branches along NH-32 and NH-38, still family-run, still open every day of the year." photo={p.tall} />
      <Tread />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {[["Every brand, honestly", "We stock 40+ brands and show you three options at three prices, so the choice is yours."], ["Highway hours", "7 am to 10 pm, 365 days, because tyres don't wait for weekdays."], ["Measured, not guessed", "3D cameras for alignment, computerised balancing, and a printout for every job."]].map(([t, x], i) => (
            <div key={t} className="sv-up rounded-[22px] bg-white p-8">
              <p className="font-barlow-condensed text-6xl font-extrabold text-[#00a19a]">0{i + 1}</p>
              <p className="mt-6 font-barlow-condensed text-3xl leading-none font-extrabold uppercase">{t}</p>
              <p className="mt-3 text-[#151515]/65">{x}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
          {team.map((m) => (
            <figure key={m.n} className="sv-up relative">
              <Photo photo={m.photo} sizes="(min-width:1024px) 44vw, 90vw" frameClassName="aspect-[4/3] rounded-[24px]" />
              <figcaption className="absolute bottom-4 left-4 rounded-[14px] bg-[#151515] px-5 py-3 text-white"><p className="font-barlow-condensed text-2xl font-extrabold uppercase">{m.n}</p><p className="text-sm text-white/60">{m.r}</p></figcaption>
            </figure>
          ))}
          <div>
            <Title kicker="The founder">Still reads<br />every sidewall.</Title>
            <p className="sv-fade mt-6 max-w-md text-lg text-[#151515]/65">Our founder still visits a branch most mornings. His rule hasn&apos;t changed in forty years: never sell a tyre the customer doesn&apos;t need.</p>
          </div>
        </div>
      </section>
      <Route />
      <Fit />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Services" title={<>Tyres, wheels <span className="text-[#00a19a]">&amp; the rest.</span></>} intro="Free fitting on a set of four, 3D alignment in half an hour, and honest advice on what your tyres and suspension actually need." />
      <section className="pb-20"><div className={wrap}><Track /></div></section>
      <Decoder />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s) => (
            <Link key={s.slug} href={to.service(s.slug)} className="group sv-up overflow-hidden rounded-[22px] bg-white">
              <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" />
              <div className="p-6"><p className="font-barlow-condensed text-3xl font-extrabold uppercase">{s.name}</p><p className="mt-2 flex justify-between text-[#151515]/60"><span>{s.price}</span><span>{s.time}</span></p></div>
            </Link>
          ))}
        </div>
      </section>
      <Offers />
      <Fit />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`${s.price} · ${s.time}`} title={s.name} intro={s.lead} photo={s.photo}>
        <Link href="#fit" className="ld-up mt-8 inline-flex items-center gap-2 rounded-full bg-[#151515] px-7 py-4 font-barlow-condensed text-xl font-bold tracking-wide text-white uppercase transition hover:bg-[#00a19a]" style={d(0.3)}>Book this service <ArrowRight className="size-5" aria-hidden /></Link>
      </Cover>
      <Tread />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div>
            <Title kicker="Spec">The details.</Title>
            <dl className="sv-kids mt-10 grid gap-3 sm:grid-cols-2">
              {s.specs.map(([k, v]) => <div key={k} className="rounded-[18px] bg-white p-5"><dt className={`${small} text-[#00a19a]`}>{k}</dt><dd className="mt-2 font-barlow-condensed text-2xl font-bold uppercase">{v}</dd></div>)}
            </dl>
          </div>
          <div className="sv-up rounded-[22px] bg-[#151515] p-8 text-white">
            <p className="font-barlow-condensed text-3xl font-extrabold uppercase">Every time</p>
            <ul className="mt-6 space-y-4">{s.checks.map((c) => <li key={c} className="flex items-center gap-4 border-b border-white/10 pb-4 text-lg"><span className="size-3 shrink-0 rounded-full border-[3px] border-[#4fe0d6]" />{c}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Title kicker="How it's done">Four steps.</Title>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {s.steps.map(([t, x], i) => (
              <li key={t} className="sv-up relative overflow-hidden rounded-[22px] bg-white p-6 pt-14">
                <span aria-hidden className="absolute top-0 right-0 left-0 h-6 bg-[#151515] bg-[repeating-linear-gradient(115deg,transparent_0_10px,#2c2c2c_10px_18px)]" />
                <span className="font-barlow-condensed text-5xl font-extrabold text-[#00a19a]">{i + 1}</span>
                <p className="mt-2 font-barlow-condensed text-3xl font-extrabold uppercase">{t}</p>
                <p className="mt-2 text-[#151515]/65">{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="pb-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="Tyre FAQ" className="lg:col-span-4">Asked at<br />the bay.</Title>
          <Faq name={`ht-${s.slug}`} items={s.faq} className="space-y-3 lg:col-span-8" itemClassName="rounded-[18px] bg-white px-6" summaryClassName="py-5 font-barlow-condensed text-2xl font-bold uppercase" answerClassName="pb-5 text-lg text-[#151515]/65" icon={<Plus className="size-5 text-[#00a19a]" />} />
        </div>
      </section>
      <section className="pb-8">
        <div className={wrap}>
          <p className={`sv-fade ${small} text-[#00a19a]`}>Other services</p>
          <div className="mt-6"><Track list={services.filter((o) => o.slug !== s.slug)} /></div>
        </div>
      </section>
      <Fit preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Branches" title={<>Six branches. <span className="text-[#00a19a]">Open every day.</span></>} intro="Call any branch directly, or the toll-free helpline for the nearest one with your tyre in stock." />
      <section className="pb-8">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          <a href={tel} className="sv-up rounded-[22px] bg-[#151515] p-7 text-white"><p className={`${small} text-[#4fe0d6]`}>Toll-free · 24 h</p><p className="mt-3 font-barlow-condensed text-5xl font-extrabold">1800 419 9900</p></a>
          <a href={`mailto:${info.email}`} className="sv-up rounded-[22px] bg-white p-7"><p className={`${small} text-[#00a19a]`}>Email</p><p className="mt-3 font-barlow-condensed text-3xl font-extrabold break-all">{info.email}</p></a>
          <div className="sv-up rounded-[22px] bg-white p-7"><p className={`${small} text-[#00a19a]`}>Head office</p><p className="mt-3 text-lg">88 Anna Salai, Guindy, Chennai 600032</p><p className="mt-2 text-sm text-[#151515]/55">Branches: 7 am – 10 pm, 365 days</p></div>
        </div>
      </section>
      <Route />
      <Fit />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Tyre FAQ" title={<>Straight <span className="text-[#00a19a]">answers.</span></>} intro="About tyres, alignment and balancing, and our branches." />
      <section className="pb-20">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><div className="sticky top-36"><Depth /></div></div>
          <div className="space-y-12 lg:col-span-8">
            {Object.entries(faq).map(([k, items]) => (
              <div key={k}>
                <h2 className="sv-up font-barlow-condensed text-5xl font-extrabold uppercase">{k}</h2>
                <Faq name="ht-faq" items={items} className="mt-5 space-y-3" itemClassName="rounded-[18px] bg-white px-6" summaryClassName="py-5 font-barlow-condensed text-2xl font-bold uppercase" answerClassName="pb-5 text-lg text-[#151515]/65" icon={<Plus className="size-5 text-[#00a19a]" />} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Fit />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, vehicles, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[24px] bg-white p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[18px] bg-[#151515] p-5 text-white",
              tocTitle: `${small} text-[#4fe0d6]`,
              tocLink: "text-sm text-white/70 hover:text-[#4fe0d6] [&>span]:font-barlow-condensed [&>span]:text-lg [&>span]:font-bold [&>span]:text-[#4fe0d6]",
              section: "border-t border-[#151515]/10 py-8 first:border-0 first:pt-0",
              h2: "font-barlow-condensed text-4xl font-extrabold uppercase",
              num: "mr-3 text-[#00a19a]",
              p: "mt-4 leading-relaxed text-[#151515]/70",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#151515]/70 before:mt-1.5 before:size-3 before:shrink-0 before:rounded-full before:border-[3px] before:border-[#00a19a] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#00a19a]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#00a19a]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
