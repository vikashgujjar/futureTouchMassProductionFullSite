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
import { changes, faq, info, links, p, packs, services, team, to, words, type Service } from "./data";

/*
 * Core Pilates Studio, the website: "Springs & Spine". The landing page is blush and cream with a carriage gliding
 * on loop; the website is eucalyptus and forest green, built from the two things every Pilates class comes back to:
 * a spine that rolls down and up one vertebra at a time, and the colour-coded springs of the reformer, which you can
 * choose yourself. Each class wears its spring colour.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const small = "font-outfit text-[11px] font-semibold tracking-[0.26em] uppercase";
const serif = "font-dm-serif";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const springs: [string, string, string, number][] = [["light", "Yellow · light", "#f2c84b", 10], ["medium", "Blue · medium", "#5b8def", 7], ["heavy", "Red · heavy", "#e0564a", 4]];

/* ───────────────────────── Spine & springs ───────────────────────── */

/** A spine that rolls down and back up, one vertebra at a time. */
function Spine({ className = "" }: { className?: string }) {
  const n = 14;
  return (
    <div className={`flex flex-col items-center gap-[5px] ${className}`} role="img" aria-label="A spine rolling down and back up, one vertebra at a time">
      <span className="pc-v mb-1 size-14 rounded-full bg-[#24372f]" style={{ "--x": "70px", "--r": "60deg", animationDelay: "0s" } as CSSProperties} />
      {Array.from({ length: n }, (_, i) => {
        const f = 1 - i / (n - 1);
        return <span key={i} className="pc-v block h-4 rounded-full bg-[#24372f]" style={{ width: `${44 + i * 3}px`, opacity: 0.55 + (i / n) * 0.45, "--x": `${Math.round(70 * Math.sin(f * 1.4) * f)}px`, "--r": `${Math.round(60 * f * f)}deg`, animationDelay: `${(i + 1) * 0.09}s` } as CSSProperties} />;
      })}
      <span className="mt-1 h-6 w-28 rounded-full bg-[#24372f]/80" />
    </div>
  );
}

/** A zig-zag spring from x0 to x1. */
function coil(x0: number, x1: number, y: number, turns: number) {
  const step = (x1 - x0) / (turns * 2);
  let dd = `M${x0} ${y}`;
  for (let i = 1; i <= turns * 2; i++) dd += `L${x0 + step * i} ${y + (i % 2 ? -10 : 10)}`;
  return `${dd}L${x1} ${y}`;
}

/** Pick a spring, watch the carriage move. CSS radios, no script. */
function Reformer() {
  const show = ["group-has-[#pc-light:checked]/r:block", "group-has-[#pc-medium:checked]/r:block", "group-has-[#pc-heavy:checked]/r:block"];
  const on = ["group-has-[#pc-light:checked]/r:ring-4", "group-has-[#pc-medium:checked]/r:ring-4", "group-has-[#pc-heavy:checked]/r:ring-4"];
  return (
    <div className="group/r rounded-[40px] bg-white p-6 shadow-[0_30px_60px_-40px_rgb(36_55_47/0.6)] md:p-10">
      <fieldset className="flex flex-wrap gap-3">
        <legend className={`mb-4 ${small} text-[#24372f]/55`}>Choose a spring</legend>
        {springs.map(([id, n, c], i) => (
          <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-full bg-[#e8eee8] py-2 pr-5 pl-2 font-medium ring-[#24372f] transition hover:bg-[#dbe4dc] ${on[i]}`}>
            <input id={`pc-${id}`} type="radio" name="pc-spring" defaultChecked={i === 1} className="sr-only" />
            <span className="size-7 rounded-full" style={{ background: c }} />{n}
          </label>
        ))}
      </fieldset>
      {springs.map(([id, n, c, turns], i) => {
        const carriage = [380, 300, 230][i];
        return (
          <div key={id} className={`hidden ${show[i]}`}>
            <svg viewBox="0 0 600 170" className="mt-8 h-auto w-full" aria-hidden>
              <rect x="20" y="96" width="560" height="14" rx="7" fill="#24372f" opacity=".85" />
              <rect x="30" y="110" width="10" height="40" rx="3" fill="#24372f" opacity=".5" />
              <rect x="560" y="110" width="10" height="40" rx="3" fill="#24372f" opacity=".5" />
              <rect x="44" y="40" width="12" height="56" rx="6" fill="#b9a58c" />
              <path className="pc-spring" style={{ "--k": 1 + 70 / (carriage - 56) } as CSSProperties} d={coil(56, carriage, 76, turns)} fill="none" stroke={c} strokeWidth="5" strokeLinejoin="round" />
              <g className="pc-carriage">
                <rect x={carriage} y="58" width="170" height="38" rx="12" fill="#d8c3a5" />
                <rect x={carriage + 120} y="40" width="44" height="22" rx="10" fill="#c9b190" />
              </g>
              <rect x="540" y="20" width="8" height="76" rx="4" fill="#9aa59d" />
              <text x="300" y="160" textAnchor="middle" className="fill-[#24372f]/60 font-outfit text-[13px] font-semibold">{n} spring · {["more travel, more control needed", "steady support, all-round work", "most resistance, most support"][i]}</text>
            </svg>
          </div>
        );
      })}
    </div>
  );
}

/** A spring tag in a class's colour. */
function Tag({ s }: { s: Service }) {
  return <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold"><span className="size-3 rounded-full" style={{ background: s.spring }} />{s.springName}</span>;
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Core Pilates Studio, home">
      <span aria-hidden className="flex flex-col items-center gap-[2px]">
        {[10, 14, 18, 14].map((w, i) => <span key={i} className={`block h-[5px] rounded-full ${light ? "bg-white" : "bg-[#24372f]"}`} style={{ width: w }} />)}
      </span>
      <span className="leading-none">
        <span className={`${serif} block text-[26px] ${light ? "text-white" : "text-[#24372f]"}`}>core</span>
        <span className={`block text-[10px] font-semibold tracking-[0.32em] uppercase ${light ? "text-white/55" : "text-[#24372f]/55"}`}>Pilates · Khar</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#24372f]/[calc(var(--sh)*0.1)] bg-[rgb(232_238_232/calc(0.7+var(--sh)*0.27))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l, i) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-medium transition ${l.key === active ? "bg-white shadow-[0_6px_18px_-10px_rgb(36_55_47/0.5)]" : "hover:bg-white/60"}`}>
                <span aria-hidden className="size-2 rounded-full" style={{ background: ["#5b8def", "#4fae7b", "#f2c84b", "#e0564a"][i] }} />{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#intro`} className="hidden items-center gap-2 rounded-full bg-[#24372f] px-5 py-3 text-[15px] font-medium text-white transition hover:bg-[#3e5a4d] sm:inline-flex">Intro trio · ₹2,999</Link>
            <Menu
              id="pc-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col items-center gap-[3px]"><i className="block h-[3px] w-3 rounded-full bg-white" /><i className="block h-[3px] w-4 rounded-full bg-white" /><i className="block h-[3px] w-5 rounded-full bg-white" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#24372f]"
              panelClassName="bg-[#e8eee8] p-6 text-[#24372f]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#24372f] px-5 py-3 text-sm font-medium text-white"
              linkClassName="block border-b border-[#24372f]/10 py-4 font-dm-serif text-4xl transition hover:italic"
              currentClassName="italic text-[#3e7a5e]"
              bottom={<a href={tel} className="block rounded-full bg-[#24372f] py-4 text-center font-medium text-white">Call 98209 98877</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#24372f] text-white">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-6 text-4xl leading-tight md:text-5xl`}>Strength that<br /><span className="italic text-[#bfe0c8]">feels soft.</span></p>
          <span aria-hidden className="mt-6 flex gap-2">{springs.map(([id, , c]) => <span key={id} className="h-2 w-10 rounded-full" style={{ background: c }} />)}</span>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/45`}>The studio</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#bfe0c8]">98209 98877</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#bfe0c8]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-white/45`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#bfe0c8]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/45`}>© 2026 {info.legalName} · Khar West, Mumbai</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#24372f] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, center, light }: { kicker: string; children: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p className={`${small} ${light ? "text-[#bfe0c8]" : "text-[#3e7a5e]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] ${light ? "text-white" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, accent = "#5b8def", children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; accent?: string; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "mx-auto max-w-3xl text-center"}>
          <p className={`ld-fade inline-flex items-center gap-3 ${small} text-[#3e7a5e]`}><span className="h-2 w-8 rounded-full" style={{ background: accent }} />{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3rem,7.4vw,6.4rem)] leading-[1]`} style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#24372f]/75 ${photo ? "" : "mx-auto"}`} style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[48px_48px_48px_200px]" />
            <span aria-hidden className="absolute -bottom-4 -left-4 h-3 w-40 rounded-full" style={{ background: accent }} />
          </div>
        )}
      </div>
    </section>
  );
}

/** Classes, each with its spring colour. */
function ClassList({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <Link key={s.slug} href={to.service(s.slug)} className="group relative flex flex-col overflow-clip rounded-[32px] bg-white transition hover:-translate-y-1">
          <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 90vw" frameClassName="aspect-[16/10]" />
          <span aria-hidden className="h-2 w-full" style={{ background: s.spring }} />
          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center justify-between gap-3"><Tag s={s} /><span className="text-sm text-[#24372f]/55">{s.size}</span></div>
            <p className={`${serif} mt-4 text-3xl`}>{s.name}</p>
            <p className="mt-2 flex-1 text-[#24372f]/70">{s.line}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-medium text-[#3e7a5e]">About the class <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function Packs() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {packs.map((pk) => (
        <div key={pk.n} className={`sv-up relative flex flex-col rounded-[32px] p-7 ${pk.hot ? "bg-[#24372f] text-white" : "bg-white"}`}>
          <span aria-hidden className="absolute top-7 right-7 h-10 w-3 rounded-full" style={{ background: pk.spring }} />
          <p className={`${small} ${pk.hot ? "text-white/60" : "text-[#24372f]/55"}`}>{pk.d}</p>
          <p className={`${serif} mt-3 text-4xl`}>{pk.n}</p>
          <p className={`${serif} mt-1 text-5xl ${pk.hot ? "text-[#bfe0c8]" : "text-[#3e7a5e]"}`}>{pk.pr}</p>
          <ul className="mt-6 flex-1 space-y-2">{pk.f.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="mt-2 size-2 shrink-0 rounded-full" style={{ background: pk.spring }} />{x}</li>)}</ul>
          <Link href={`${to.contact}#intro`} className={`mt-7 inline-flex items-center justify-between rounded-full px-5 py-3 font-medium transition ${pk.hot ? "bg-white text-[#24372f] hover:bg-[#bfe0c8]" : "bg-[#24372f] text-white hover:bg-[#3e5a4d]"}`}>Choose <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      ))}
    </div>
  );
}

/** Book the intro trio. */
function Intro({ preset }: { preset?: string }) {
  return (
    <section id="intro" className="scroll-mt-28 bg-[#24372f] py-20 text-white md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Book your intro" light>Three classes to learn the springs.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/70">The Intro Trio is ₹2,999 for three reformer classes in 21 days, with a posture assessment and grip socks included.</p>
          <span aria-hidden className="sv-up mt-10 flex gap-2">{springs.map(([id, , c]) => <span key={id} className="pc-bounce h-16 w-4 rounded-full" style={{ background: c, animationDelay: `${springs.findIndex((s) => s[0] === id) * 0.2}s` }} />)}</span>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[40px] bg-[#e8eee8] p-6 text-[#24372f] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "class", label: "Interested in", type: "select", options: ["Intro trio", ...services.map((s) => s.name)], defaultValue: preset ?? "Intro trio", half: true },
                { name: "time", label: "Preferred time", type: "select", options: ["Early morning (7–9 am)", "Mid-morning (9–11 am)", "Evening (5–8 pm)", "Weekends"], half: true },
                { name: "message", label: "Injuries, pregnancy or anything we should know", type: "textarea", rows: 3 },
              ]}
              submitLabel="Reserve my intro"
              successTitle="So happy you're here."
              successMessage="We'll message you within a day to pick your three class times."
              labelClassName="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#24372f]/55"
              inputClassName="mt-1.5 w-full rounded-[18px] border border-[#24372f]/15 bg-white px-4 py-3 text-[#24372f] outline-none transition focus:border-[#3e7a5e]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#24372f] px-6 py-4 font-medium text-white transition hover:bg-[#3e5a4d]"
              successClassName="rounded-[28px] bg-white p-8 text-center [&_h3]:font-dm-serif [&_h3]:text-3xl"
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
      itemClassName="rounded-[24px] bg-white"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-dm-serif text-xl md:px-7"
      answerClassName="px-5 pb-5 leading-relaxed text-[#24372f]/70 md:px-7"
      icon={<Plus className="size-5 shrink-0 text-[#3e7a5e] transition group-open:rotate-45" aria-hidden />}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#3e7a5e]`}>Reformer · mat · tower · Khar West</p>
            <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3.4rem,8.6vw,7.4rem)] leading-[0.98]`} style={d(0.08)}>Roll down.<br /><span className="italic text-[#3e7a5e]">Roll up.</span><br />Stand taller.</h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#24372f]/75" style={d(0.2)}>Reformer, mat and tower Pilates in a sunlit Khar studio. Classes of six, so every spring gets a correction.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#intro`} className="inline-flex items-center gap-2 rounded-full bg-[#24372f] px-7 py-4 font-medium text-white transition hover:bg-[#3e5a4d]">Intro trio · ₹2,999 <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border border-[#24372f]/25 px-7 py-4 font-medium transition hover:bg-white">The classes</Link>
            </div>
          </div>
          <div className="ld-scale relative grid grid-cols-5 items-center gap-6 lg:col-span-6" style={d(0.15)}>
            <div className="col-span-3"><Photo photo={p.hero} priority sizes="(min-width:1024px) 28vw, 55vw" frameClassName="aspect-[3/4] rounded-[200px_200px_40px_40px]" /></div>
            <div className="col-span-2 flex justify-center"><Spine /></div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading kicker="The reformer">Pick your spring.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#24372f]/75">Springs are colour-coded by strength. Heavier springs give more resistance and more support; lighter ones ask more of your control.</p>
          </div>
          <div className="sv-up lg:col-span-8"><Reformer /></div>
        </div>
      </section>

      <section className="bg-white/50 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Classes" center>Every class has a spring colour.</Heading>
          <div className="mt-14"><ClassList /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-4"><Spine /></div>
          <div className="lg:col-span-8">
            <Heading kicker="What changes">In six weeks or so.</Heading>
            <dl className="sv-kids mt-10 grid gap-4 sm:grid-cols-2">
              {changes.map(([k, v], i) => (
                <div key={k} className="rounded-[28px] bg-white p-6"><dt className="flex items-center gap-3"><span aria-hidden className="h-6 w-2 rounded-full" style={{ background: ["#f2c84b", "#5b8def", "#4fae7b", "#e0564a"][i] }} /><span className={`${serif} text-2xl`}>{k}</span></dt><dd className="mt-3 text-[#24372f]/70">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-[#dfe7e0] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Kind words" center>From the reformers.</Heading>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {words.map(([q, who], i) => (
              <blockquote key={who} className={`sv-up rounded-[40px] bg-white p-8 md:p-10 ${i ? "md:mt-12" : ""}`}>
                <p className={`${serif} text-2xl leading-snug md:text-3xl`}>&ldquo;{q}&rdquo;</p>
                <footer className="mt-6 text-[#24372f]/60">{who}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Class packs" center>Start with three.</Heading>
        <div className="mt-14"><Packs /></div>
      </section>

      <Intro />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The studio" title={<>Six reformers <span className="italic text-[#3e7a5e]">and a lot of light.</span></>} intro="Core is a small Pilates studio on 14th Road, Khar, with six reformers, a tower wall and big windows. We keep classes small because Pilates is about precision, and precision needs someone watching." photo={p.about} />

      <section className="bg-white/50 py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <Heading kicker="How we teach">Slow is the point.</Heading>
            <ul className="sv-kids mt-10 space-y-4">
              {[["Six people, maximum", "On the reformer and tower, so every set-up is checked."], ["Breath first", "Every movement starts with a breath."], ["Springs that fit you", "Your instructor adjusts them as you get stronger."], ["Injuries welcome", "Tell us; we'll adapt, or start you with a private."]].map(([t, x], i) => (
                <li key={t} className="flex gap-4 rounded-[24px] bg-white p-5"><span aria-hidden className="mt-1 h-8 w-2 shrink-0 rounded-full" style={{ background: ["#f2c84b", "#5b8def", "#e0564a", "#4fae7b"][i] }} /><span><span className={`${serif} block text-xl`}>{t}</span><span className="text-[#24372f]/70">{x}</span></span></li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center lg:col-span-5"><Spine /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Instructors" center>The hands on your springs.</Heading>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {team.map((m, i) => (
            <div key={m.n} className={`sv-up ${i ? "md:mt-16" : ""}`}>
              <Photo photo={m.photo} sizes="(min-width:768px) 45vw, 90vw" frameClassName={`aspect-[4/5] ${i ? "rounded-[40px_200px_40px_40px]" : "rounded-[200px_40px_40px_40px]"}`} />
              <p className={`${serif} mt-6 text-3xl`}>{m.n}</p>
              <p className="text-[#24372f]/65">{m.r}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#dfe7e0] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Around the studio">Sunlight and springs.</Heading>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[p.gallery[3], p.gallery[1], p.gallery[4], p.s.strength].map((ph, i) => (
              <div key={ph.src} className={`sv-up ${i % 2 ? "md:translate-y-10" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" frameClassName={`aspect-[3/4] ${["rounded-[120px_120px_24px_24px]", "rounded-[24px]", "rounded-[24px_24px_120px_120px]", "rounded-[24px]"][i]}`} /></div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><Heading kicker="The reformer">Pick your spring.</Heading></div>
          <div className="sv-up lg:col-span-8"><Reformer /></div>
        </div>
      </section>

      <Intro />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Classes" title={<>Five classes, <span className="italic text-[#3e7a5e]">five springs.</span></>} intro="Reformer, mat and tower in small groups, dedicated pre- and post-natal sessions, and private sessions for injuries and goals. New? Start with the Intro Trio." />
      <section className={`${wrap} pb-20`}><ClassList /></section>
      <section className="bg-white/50 py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="The reformer">How springs work.</Heading></div>
          <div className="sv-up lg:col-span-8"><Reformer /></div>
        </div>
      </section>
      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Class packs" center>Start with three.</Heading>
        <div className="mt-14"><Packs /></div>
      </section>
      <Intro />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.springName} · ${s.size}`} title={s.name} intro={s.lead} photo={s.photo} accent={s.spring}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#intro`} className="inline-flex items-center gap-2 rounded-full bg-[#24372f] px-7 py-4 font-medium text-white transition hover:bg-[#3e5a4d]">Book a class <ArrowRight className="size-4" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border border-[#24372f]/25 px-7 py-4 font-medium transition hover:bg-white">All classes</Link>
        </div>
      </Cover>

      <section className="bg-white/50 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Where it works" center>The focus.</Heading>
          <dl className="sv-kids mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.focus.map(([k, v]) => <div key={k} className="rounded-[28px] bg-white p-6"><span aria-hidden className="block h-2 w-10 rounded-full" style={{ background: s.spring }} /><dt className={`${serif} mt-4 text-2xl`}>{k}</dt><dd className="mt-2 text-[#24372f]/70">{v}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Heading kicker="The flow of a class">Breath to stretch.</Heading>
            <ol className="sv-kids mt-10 space-y-3">
              {s.flow.map(([t, x], i) => (
                <li key={t} className="flex items-center gap-5 rounded-[24px] bg-white p-5"><span className={`grid size-12 shrink-0 place-items-center rounded-full ${serif} text-xl text-white`} style={{ background: s.spring }}>{i + 1}</span><span><span className={`${serif} block text-xl`}>{t}</span><span className="text-[#24372f]/70">{x}</span></span></li>
              ))}
            </ol>
          </div>
          <div className="flex justify-center lg:col-span-5"><Spine /></div>
        </div>
      </section>

      <section className="bg-[#dfe7e0] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Good for">Who loves it.</Heading>
            <ul className="sv-kids mt-8 flex flex-wrap gap-2">{s.for.map((x) => <li key={x} className="rounded-full bg-white px-4 py-2">{x}</li>)}</ul>
          </div>
          <div className="lg:col-span-7">
            <Heading kicker="Questions">Good questions.</Heading>
            <div className="mt-8"><Questions name={`pc-${s.slug}`} items={s.faq} /></div>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Other classes" center>Try another spring.</Heading>
        <div className="mt-14"><ClassList list={others.slice(0, 3)} /></div>
      </section>

      <Intro preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Book intro" title={<>14th Road, <span className="italic text-[#3e7a5e]">Khar West.</span></>} intro="Book your Intro Trio, ask about privates, or come by and see the reformers. Grip socks are on sale at the desk." photo={p.gallery[0]} accent="#4fae7b" />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[28px] bg-white p-7"><p className={`${small} text-[#24372f]/55`}>Studio</p><p className="mt-3 text-lg">{info.address}</p></div>
          <div className="rounded-[28px] bg-[#5b8def] p-7 text-white"><p className={`${small} text-white/75`}>Call or WhatsApp</p><a href={tel} className={`${serif} mt-3 block text-3xl`}>98209 98877</a><a href={`mailto:${info.email}`} className="mt-2 block break-all">{info.email}</a></div>
          <div className="rounded-[28px] bg-[#24372f] p-7 text-white"><p className={`${small} text-white/55`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-white/55">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Intro />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Good <span className="italic text-[#3e7a5e]">questions.</span></>} intro="About getting started, bookings and cancellations, and practising with an injury or during pregnancy." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span aria-hidden className="sv-up block h-3 w-16 rounded-full" style={{ background: springs[gi][2] }} />
                <h2 className={`sv-up ${serif} mt-4 text-4xl`}>{group}</h2>
              </div>
              <div className="lg:col-span-8"><Questions name={`pc-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Intro />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, health notes, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[40px] bg-white p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[28px] bg-[#e8eee8] p-5",
              tocTitle: `${small} text-[#24372f]/55`,
              tocLink: "text-sm text-[#24372f]/75 hover:text-[#3e7a5e] [&>span]:text-[#3e7a5e]",
              section: "border-t border-[#24372f]/10 py-8 first:border-0 first:pt-0",
              h2: "font-dm-serif text-3xl",
              num: "mr-3 italic text-[#3e7a5e]",
              p: "mt-4 leading-relaxed text-[#24372f]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#24372f]/75 before:mt-1.5 before:h-4 before:w-1.5 before:shrink-0 before:rounded-full before:bg-[#5b8def] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#3e7a5e]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#3e7a5e]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
