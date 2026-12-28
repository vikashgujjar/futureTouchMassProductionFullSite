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
import { faq, info, links, p, plans, punches, rules, schedule, services, team, to, type Service } from "./data";

/*
 * Knockout Boxing Club, the website: "The Ring". The landing page is a cream fight poster; the website steps through
 * the ropes: red, white and blue ropes with corner posts frame the pages, a round clock counts down three minutes,
 * combinations are called in punch numbers the way coaches shout them, a heavy bag swings when you hit it, and
 * memberships are scored on a judges' card.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-epilogue text-[11px] font-bold tracking-[0.24em] uppercase";
const display = "font-anton uppercase tracking-[0.01em]";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const red = "#d62828";
const blue = "#1d3f8f";
const wraps = "bg-[repeating-linear-gradient(-35deg,#f6f3ec_0_14px,#e3ddd0_14px_16px)]";

/* ───────────────────────── Ring pieces ───────────────────────── */

/** The ropes: red, white and blue, with corner posts. */
function Ring({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative p-5 md:p-8 ${className}`}>
      <span aria-hidden className="absolute inset-0 rounded-[6px] border-[5px] border-[#d62828]" />
      <span aria-hidden className="absolute inset-[11px] rounded-[6px] border-[5px] border-white shadow-[0_0_0_1px_rgb(0_0_0/0.06)]" />
      <span aria-hidden className="absolute inset-[22px] rounded-[6px] border-[5px] border-[#1d3f8f]" />
      {[["-top-2.5 -left-2.5", red], ["-top-2.5 -right-2.5", "#f6f3ec"], ["-bottom-2.5 -left-2.5", "#f6f3ec"], ["-right-2.5 -bottom-2.5", blue]].map(([pos, c]) => (
        <span key={pos} aria-hidden className={`absolute ${pos} z-10 h-12 w-6 rounded-[6px] shadow-[0_6px_10px_rgb(0_0_0/0.3)] ring-2 ring-[#111]/20`} style={{ background: c }} />
      ))}
      <div className="relative p-4 md:p-8">{children}</div>
    </div>
  );
}

/** The round clock: three minutes, counting down. */
function Clock({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-center rounded-[10px] bg-[#111] px-6 py-4 text-white shadow-[0_20px_40px_-20px_#000] ${className}`} role="img" aria-label="Round clock counting down three minutes">
      <span className="flex items-center gap-3">
        <span aria-hidden className="kb-bell grid size-8 place-items-center rounded-full bg-[#f2c94c] text-[#111]">
          <svg viewBox="0 0 24 24" className="size-4"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6Zm-2 16a2 2 0 0 0 4 0" fill="currentColor" /></svg>
        </span>
        <span className={`${small} text-white/60`}>Round 3 of 12</span>
      </span>
      <span aria-hidden className={`kb-clock ${display} mt-1 text-7xl leading-none tabular-nums text-[#ff4d4d] md:text-8xl`} />
    </div>
  );
}

/** A combination in punch numbers, with the names underneath. */
function Combo({ combo, light }: { combo: number[]; light?: boolean }) {
  return (
    <div className="flex flex-wrap items-end gap-2">
      {combo.map((n, i) => (
        <span key={i} className="flex flex-col items-center gap-1.5">
          <span className={`kb-hit grid size-14 place-items-center rounded-full ${display} text-3xl text-white md:size-16`} style={{ background: n % 2 ? red : blue, animationDelay: `${0.4 + i * 0.28}s` }}>{n}</span>
          <span className={`text-[11px] font-semibold ${light ? "text-white/60" : "text-[#111]/60"}`}>{punches[n - 1][1]}</span>
        </span>
      ))}
    </div>
  );
}

/** A heavy bag that swings when you point at it. */
function Bag({ className = "" }: { className?: string }) {
  return (
    <div className={`group flex flex-col items-center ${className}`} aria-hidden>
      <span className="h-3 w-24 rounded-full bg-[#2b2b2b]" />
      <span className="kb-swing flex origin-top flex-col items-center">
        <span className="h-16 w-1 bg-[repeating-linear-gradient(180deg,#888_0_6px,#555_6px_9px)]" />
        <span className="h-3 w-16 rounded-t-full bg-[#2b2b2b]" />
        <span className="relative h-72 w-36 rounded-[28px] bg-[linear-gradient(90deg,#8f1515,#d62828_35%,#e85050_50%,#b31d1d_75%,#7a1010)] shadow-[0_30px_40px_-20px_rgb(0_0_0/0.6)]">
          <span className="absolute inset-x-0 top-10 h-2 bg-black/25" />
          <span className="absolute inset-x-0 bottom-10 h-2 bg-black/25" />
          <span className={`absolute inset-x-0 top-1/2 -translate-y-1/2 text-center ${display} text-3xl text-white/90 [writing-mode:vertical-rl] rotate-180 mx-auto`}>KNOCKOUT</span>
        </span>
      </span>
    </div>
  );
}

/** Memberships on a judges' scorecard. */
function Scorecard() {
  const cats = ["Ring time", "Coaching", "Value"];
  return (
    <div className="sv-up overflow-x-auto rounded-[6px] border-[3px] border-[#111] bg-white">
      <table className="w-full min-w-[640px] text-left">
        <thead className="bg-[#111] text-white">
          <tr>
            <th className={`px-5 py-4 ${small}`}>Corner</th>
            {cats.map((c) => <th key={c} className={`px-3 py-4 text-center ${small}`}>{c}</th>)}
            <th className={`px-5 py-4 text-right ${small}`}>Price</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((pl, i) => (
            <tr key={pl.n} className={`border-t-[3px] border-[#111] ${pl.hot ? "bg-[#fbe9e9]" : ""}`}>
              <td className="px-5 py-5">
                <span className="flex items-center gap-3"><span aria-hidden className="h-8 w-2 rounded-full" style={{ background: [blue, red, "#111"][i] }} /><span><span className={`${display} block text-3xl`}>{pl.n}</span><span className="text-sm text-[#111]/60">{pl.f.join(" · ")}</span></span></span>
              </td>
              {pl.score.map((s, k) => <td key={k} className={`px-3 py-5 text-center ${display} text-4xl ${s === 10 ? "text-[#111]" : "text-[#111]/35"}`}>{s}</td>)}
              <td className="px-5 py-5 text-right"><span className={`${display} block text-3xl text-[#d62828]`}>{pl.pr}</span><span className="text-sm text-[#111]/60">{pl.per}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Knockout Boxing Club, home">
      <span aria-hidden className="relative grid size-11 place-items-center rounded-full bg-[#d62828] ring-4 ring-[#1d3f8f]">
        <span className={`${display} text-lg text-white`}>KO</span>
      </span>
      <span className="leading-none">
        <span className={`${display} block text-2xl ${light ? "text-white" : "text-[#111]"}`}>Knockout</span>
        <span className={`block text-[10px] font-bold tracking-[0.3em] uppercase ${light ? "text-white/55" : "text-[#111]/55"}`}>Boxing club · est. 1994</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <span aria-hidden className="flex h-1.5"><span className="flex-1 bg-[#d62828]" /><span className="flex-1 bg-white" /><span className="flex-1 bg-[#1d3f8f]" /></span>
      <div className="border-b-[3px] border-[#111]/[calc(0.06+var(--sh)*0.94)] bg-[rgb(235_231_223/calc(0.75+var(--sh)*0.23))] backdrop-blur-lg">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-[4px] px-4 py-2 ${display} text-lg transition ${l.key === active ? "bg-[#d62828] text-white" : "hover:bg-[#111]/8"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={tel} className={`hidden items-center gap-2 rounded-[4px] bg-[#111] px-5 py-3 ${display} text-lg text-white transition hover:bg-[#1d3f8f] sm:inline-flex`}>022 2640 1994</a>
            <Menu
              id="kb-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1"><i className="block h-1 w-6 rounded-full bg-[#d62828]" /><i className="block h-1 w-6 rounded-full bg-white" /><i className="block h-1 w-6 rounded-full bg-[#4d74d6]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-[4px] bg-[#111]"
              panelClassName="bg-[#ebe7df] p-6 text-[#111]"
              top={<Logo />}
              closeClassName="rounded-[4px] bg-[#111] px-5 py-3 text-sm font-bold text-white"
              linkClassName="block border-b-[3px] border-[#111] py-3 font-anton text-5xl uppercase transition hover:text-[#d62828]"
              currentClassName="text-[#d62828]"
              bottom={<a href={tel} className="block rounded-[4px] bg-[#d62828] py-4 text-center font-anton text-xl text-white uppercase">Call 022 2640 1994</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111] text-white">
      <span aria-hidden className="flex h-2"><span className="flex-1 bg-[#d62828]" /><span className="flex-1 bg-white" /><span className="flex-1 bg-[#1d3f8f]" /></span>
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-6 text-5xl leading-[0.95] md:text-6xl`}>Protect yourself<br /><span className="text-[#ff4d4d]">at all times.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/45`}>The club</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#ff4d4d]">022 2640 1994</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#ff4d4d]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-white/45`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/45`}>© 2026 {info.legalName} · Bandra West, Mumbai</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-[4px] focus:bg-[#111] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, light, corner = red }: { kicker: string; children: ReactNode; light?: boolean; corner?: string }) {
  return (
    <div className="sv-up max-w-3xl">
      <p className={`flex items-center gap-3 ${small} ${light ? "text-white/60" : "text-[#111]/60"}`}><span className="h-5 w-2.5 rounded-[3px]" style={{ background: corner }} />{kicker}</p>
      <h2 className={`${display} mt-4 text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[0.92] ${light ? "text-white" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-5xl"}>
          <p className={`ld-fade flex items-center gap-3 ${small} text-[#111]/60`}><span className="h-5 w-2.5 rounded-[3px] bg-[#d62828]" />{kicker}</p>
          <h1 className={`ld-up ${display} mt-5 text-[clamp(3.2rem,8.4vw,8rem)] leading-[0.88]`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#111]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale lg:col-span-5" style={d(0.12)}>
            <Ring><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5] rounded-[4px]" className="grayscale-[0.5] contrast-110" /></Ring>
          </div>
        )}
      </div>
    </section>
  );
}

/** Classes as numbered fight-card bouts. */
function Bouts({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-5 md:grid-cols-2">
      {list.map((s, i) => (
        <Link key={s.slug} href={to.service(s.slug)} className="group flex flex-col rounded-[6px] border-[3px] border-[#111] bg-white transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#111]">
          <div className="flex items-center justify-between gap-4 border-b-[3px] border-[#111] px-5 py-3">
            <span className={`${small}`}>Bout {String(i + 1).padStart(2, "0")}</span>
            <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: i % 2 ? blue : red }}>{s.contact}</span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-start justify-between gap-4">
              <p className={`${display} text-4xl leading-none md:text-5xl`}>{s.name}</p>
              <ArrowUpRight className="size-7 shrink-0 transition group-hover:rotate-45" aria-hidden />
            </div>
            <p className="mt-3 flex-1 text-[#111]/70">{s.line}</p>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
              <span className="flex gap-1.5" aria-label={`Signature combination ${s.combo.join("-")}`}>{s.combo.map((n, k) => <span key={k} className={`grid size-8 place-items-center rounded-full ${display} text-sm text-white`} style={{ background: n % 2 ? red : blue }}>{n}</span>)}</span>
              <span className={`${display} text-xl text-[#d62828]`}>{s.price}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** The weigh-in card: sign up for a free first round. */
function WeighIn({ preset }: { preset?: string }) {
  return (
    <section id="weigh-in" className="scroll-mt-28 bg-[#111] py-20 text-white md:py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="First round free" light>Step on the scale.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/70">Your first round is free. Gloves and wraps provided. Coach Rahul will call you before your first session.</p>
          <div className="sv-up mt-10"><Clock /></div>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className={`rounded-[6px] ${wraps} p-6 text-[#111] md:p-8`}>
            <div className="mb-6 flex items-end justify-between gap-4 border-b-[3px] border-[#111] pb-4">
              <div><p className={`${display} text-4xl`}>Weigh-in card</p><p className={`mt-1 ${small} text-[#111]/55`}>Knockout Boxing Club · Bandra</p></div>
              <span aria-hidden className="flex gap-1"><span className="h-10 w-3 rounded-[3px] bg-[#d62828]" /><span className="h-10 w-3 rounded-[3px] bg-[#1d3f8f]" /></span>
            </div>
            <ContactForm
              fields={[
                { name: "name", label: "Boxer's name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "class", label: "Class", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                { name: "weight", label: "Weight (kg)", type: "number", half: true },
                { name: "message", label: "Experience, injuries, goals", type: "textarea", rows: 3 },
              ]}
              submitLabel="Ding ding! Sign me up"
              successTitle="Welcome to the club."
              successMessage="Coach Rahul will call you before your first round."
              labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#111]/60"
              inputClassName="mt-1.5 w-full rounded-[4px] border-[3px] border-[#111] bg-white px-3 py-3 text-[#111] outline-none transition focus:border-[#d62828]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#d62828] px-6 py-4 font-anton text-xl text-white uppercase transition hover:bg-[#1d3f8f]"
              successClassName="rounded-[6px] border-[3px] border-[#111] bg-white p-8 text-center [&_h3]:font-anton [&_h3]:text-4xl [&_h3]:uppercase"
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
      className="border-t-[3px] border-[#111]"
      itemClassName="border-b-[3px] border-[#111]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-5 font-anton text-2xl uppercase"
      answerClassName="pb-5 leading-relaxed text-[#111]/70"
      icon={<Plus className="size-6 shrink-0 text-[#d62828] transition group-open:rotate-45" aria-hidden />}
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
            <p className={`ld-fade flex items-center gap-3 ${small} text-[#111]/60`}><span className="h-5 w-2.5 rounded-[3px] bg-[#d62828]" />Boxing in Bandra since 1994 · six days a week</p>
            <h1 className={`ld-up ${display} mt-5 text-[clamp(4rem,11vw,10rem)] leading-[0.84]`} style={d(0.08)}>Step<br />through<br /><span className="text-[#d62828]">the ropes.</span></h1>
            <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#111]/70" style={d(0.2)}>Beginners, amateurs and pros, in one old gym behind St. Andrew&apos;s Church. Your first round is free; gloves and wraps provided.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#weigh-in`} className={`inline-flex items-center gap-2 rounded-[4px] bg-[#d62828] px-7 py-4 ${display} text-xl text-white transition hover:bg-[#1d3f8f]`}>First round free <ArrowRight className="size-5" aria-hidden /></Link>
              <Link href={to.services} className={`inline-flex items-center gap-2 rounded-[4px] border-[3px] border-[#111] px-7 py-4 ${display} text-xl transition hover:bg-[#111] hover:text-white`}>Classes</Link>
            </div>
          </div>
          <div className="ld-scale relative lg:col-span-5" style={d(0.15)}>
            <Ring><Photo photo={p.hero} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5] rounded-[4px]" className="grayscale-[0.4] contrast-110" /></Ring>
            <Clock className="absolute -bottom-8 -left-4 md:-left-10" />
          </div>
        </div>
      </section>

      <section className={`${wraps} border-y-[3px] border-[#111] py-20 md:py-28`}>
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="Tonight's fight card">Pick your bout.</Heading>
            <Link href={to.services} className={`sv-up inline-flex items-center gap-2 ${display} text-xl text-[#d62828]`}>All classes <ArrowRight className="size-5" aria-hidden /></Link>
          </div>
          <div className="mt-12"><Bouts list={services.slice(0, 4)} /></div>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-7">
          <Heading kicker="Speak boxing" corner={blue}>One, two. Three, two.</Heading>
          <p className="sv-up mt-6 max-w-xl text-lg leading-relaxed text-[#111]/70">Coaches call combinations in numbers. Odd numbers are your lead hand, even numbers your rear. Learn these six and you can follow any class.</p>
          <div className="sv-up mt-10"><Combo combo={[1, 2, 3, 4, 5, 6]} /></div>
        </div>
        <div className="flex justify-center lg:col-span-5"><Bag /></div>
      </section>

      <section className="bg-[#111] py-20 text-white md:py-28">
        <div className={wrap}>
          <Heading kicker="Daily schedule" light>Who you&apos;re fighting.</Heading>
          <ul className="sv-kids mt-12 grid gap-4 md:grid-cols-2">
            {schedule.map(([t, c, vs], i) => (
              <li key={t} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[6px] border-2 border-white/15 p-5">
                <span className="h-12 w-2.5 rounded-[3px]" style={{ background: i % 2 ? blue : red }} />
                <span><span className={`${display} block text-3xl`}>{c}</span><span className="text-white/60">{t}</span></span>
                <span className="text-right"><span className={`${small} block text-white/45`}>vs.</span><span className={`${display} text-xl text-[#ff4d4d]`}>{vs}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="The judges' card">Score your membership.</Heading>
        <div className="mt-12"><Scorecard /></div>
      </section>

      <section className={`${wraps} border-y-[3px] border-[#111] py-20 md:py-28`}>
        <div className={wrap}>
          <Heading kicker="In your corner" corner={blue}>The coaches.</Heading>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {team.map((m, i) => (
              <div key={m.n} className="sv-up">
                <Photo photo={m.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName={`aspect-[4/5] rounded-[4px] border-[3px] border-[#111] ${i === 1 ? "md:translate-y-8" : ""}`} className="grayscale contrast-110" />
                <div className={i === 1 ? "md:mt-8" : ""}><p className={`${display} mt-4 text-3xl`}>{m.n}</p><p className="text-[#111]/65">{m.r}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WeighIn />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The club" title={<>Thirty years <span className="text-[#d62828]">of rounds.</span></>} intro="Joseph D'Souza opened Knockout in 1994 with one ring, four bags and a skipping rope he still won't throw away. The ring has been re-roped many times since; the idea hasn't changed: anyone can learn to box, and everyone is welcome." photo={p.gallery[4]} />

      <section className={`${wraps} border-y-[3px] border-[#111] py-20 md:py-28`}>
        <div className={wrap}>
          <Heading kicker="House rules">Rules of the club.</Heading>
          <ol className="sv-kids mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rules.map((r, i) => (
              <li key={r} className="flex items-center gap-4 rounded-[6px] border-[3px] border-[#111] bg-white p-5">
                <span className={`grid size-12 shrink-0 place-items-center rounded-full ${display} text-2xl text-white`} style={{ background: i % 2 ? blue : red }}>{i + 1}</span>
                <span className={`${display} text-2xl leading-tight`}>{r}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="In your corner">The coaches.</Heading>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {team.map((m) => (
            <div key={m.n} className="sv-up">
              <Photo photo={m.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5] rounded-[4px] border-[3px] border-[#111]" className="grayscale contrast-110" />
              <p className={`${display} mt-4 text-3xl`}>{m.n}</p><p className="text-[#111]/65">{m.r}</p>
            </div>
          ))}
        </div>
        <div className="sv-up mt-12 flex flex-col items-center gap-6 rounded-[6px] border-[3px] border-dashed border-[#111]/30 p-6 text-center sm:flex-row sm:text-left">
          <Photo photo={p.team[2]} sizes="160px" frameClassName="size-28 shrink-0 rounded-full border-[3px] border-[#111]" />
          <div><p className={`${display} text-3xl`}>And Bruno.</p><p className="text-[#111]/65">The club bulldog. Undefeated. Mostly asleep by the water cooler.</p></div>
        </div>
      </section>

      <section className="bg-[#111] py-20 text-white md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The gym" light>One ring. Twelve bags.</Heading>
            <ul className="sv-kids mt-10 space-y-3">
              {["A full-size competition ring", "Twelve heavy bags and two uppercut bags", "Speed bags and double-end bags", "Skipping area and conditioning corner", "Showers and lockers"].map((x, i) => <li key={x} className="flex items-center gap-4 border-b border-white/15 pb-3 text-lg"><span aria-hidden className="h-4 w-2 rounded-[2px]" style={{ background: i % 2 ? "#4d74d6" : red }} />{x}</li>)}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            {[p.gallery[3], p.gallery[2], p.hero, p.gallery[1]].map((ph, i) => (
              <div key={ph.src} className={`sv-up ${i % 2 ? "translate-y-8" : ""}`}><Photo photo={ph} sizes="(min-width:1024px) 28vw, 45vw" frameClassName="aspect-[4/5] rounded-[4px]" className="grayscale" /></div>
            ))}
          </div>
        </div>
      </section>

      <WeighIn />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Classes" title={<>Five ways <span className="text-[#d62828]">to box.</span></>} intro="From your first jab in Boxing 101 to fight night with the Amateur Squad. Every class is coached, and nobody spars unless they choose to." />
      <section className={`${wrap} pb-20`}><Bouts /></section>
      <section className={`${wraps} border-y-[3px] border-[#111] py-20 md:py-28`}>
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <Heading kicker="Speak boxing" corner={blue}>Six punches.</Heading>
            <div className="sv-up mt-10"><Combo combo={[1, 2, 3, 4, 5, 6]} /></div>
          </div>
          <div className="flex justify-center lg:col-span-5"><Bag /></div>
        </div>
      </section>
      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="The judges' card">Score your membership.</Heading>
        <div className="mt-12"><Scorecard /></div>
      </section>
      <WeighIn />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.price} · ${s.contact}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#weigh-in`} className={`inline-flex items-center gap-2 rounded-[4px] bg-[#d62828] px-7 py-4 ${display} text-xl text-white transition hover:bg-[#1d3f8f]`}>First round free <ArrowRight className="size-5" aria-hidden /></Link>
          <Link href={to.services} className={`inline-flex items-center gap-2 rounded-[4px] border-[3px] border-[#111] px-7 py-4 ${display} text-xl transition hover:bg-[#111] hover:text-white`}>All classes</Link>
        </div>
      </Cover>

      <section className="bg-[#111] py-20 text-white md:py-24">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5"><Heading kicker="Signature combination" light corner={blue}>{s.combo.join(" · ")}</Heading></div>
          <div className="sv-up lg:col-span-7"><Combo combo={s.combo} light /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="How a class runs">Round by round.</Heading>
        <ol className="sv-kids mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {s.rounds.map(([t, x], i) => (
            <li key={t} className="relative rounded-[6px] border-[3px] border-[#111] bg-white p-5 pt-10">
              <span className={`absolute -top-5 left-5 grid size-10 place-items-center rounded-full ${display} text-xl text-white`} style={{ background: i % 2 ? blue : red }}>{i + 1}</span>
              <p className={`${display} text-2xl`}>{t}</p>
              <p className="mt-2 text-[#111]/70">{x}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wraps} border-y-[3px] border-[#111] py-20 md:py-28`}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="You'll learn">In your corner.</Heading>
            <ul className="sv-kids mt-10 space-y-3">{s.learn.map((x, i) => <li key={x} className="flex items-center gap-4 rounded-[6px] bg-white p-4 font-semibold"><span aria-hidden className="h-6 w-2 rounded-[2px]" style={{ background: i % 2 ? blue : red }} />{x}</li>)}</ul>
          </div>
          <div className="lg:col-span-7">
            <Heading kicker="Questions" corner={blue}>Asked ringside.</Heading>
            <div className="mt-8"><Questions name={`kb-${s.slug}`} items={s.faq} /></div>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Next bout">Other classes.</Heading>
        <div className="mt-12"><Bouts list={others.slice(0, 2)} /></div>
      </section>

      <WeighIn preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="First round free" title={<>Hill Road, <span className="text-[#d62828]">Bandra West.</span></>} intro="Behind St. Andrew's Church. Walk in any day except Sunday, or book your free first round below." photo={p.about} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[6px] border-[3px] border-[#111] bg-white p-6"><p className={`${small} text-[#111]/55`}>The club</p><p className="mt-3 text-lg">{info.address}</p></div>
          <div className="rounded-[6px] bg-[#d62828] p-6 text-white"><p className={`${small} text-white/75`}>Call</p><a href={tel} className={`${display} mt-3 block text-4xl`}>022 2640 1994</a><a href={`mailto:${info.email}`} className="mt-2 block break-all">{info.email}</a></div>
          <div className="rounded-[6px] bg-[#1d3f8f] p-6 text-white"><p className={`${small} text-white/65`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-white/60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <WeighIn />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Before the <span className="text-[#d62828]">first bell.</span></>} intro="About your first round, memberships, junior classes and keeping sparring safe." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className={`sv-up grid size-14 place-items-center rounded-full ${display} text-2xl text-white`} style={{ background: gi % 2 ? blue : red }}>R{gi + 1}</span>
                <h2 className={`sv-up ${display} mt-4 text-4xl`}>{group}</h2>
              </div>
              <div className="lg:col-span-8"><Questions name={`kb-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <WeighIn />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your membership, health information, payments and personal details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[6px] border-[3px] border-[#111] bg-white p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: `rounded-[6px] ${wraps} p-5 border-[3px] border-[#111]`,
              tocTitle: `${small} text-[#111]/55`,
              tocLink: "text-sm text-[#111]/75 hover:text-[#d62828] [&>span]:font-anton [&>span]:text-[#d62828]",
              section: "border-t-[3px] border-[#111]/10 py-8 first:border-0 first:pt-0",
              h2: "font-anton text-3xl uppercase",
              num: "mr-3 text-[#d62828]",
              p: "mt-4 leading-relaxed text-[#111]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#111]/75 before:mt-1 before:h-4 before:w-2 before:shrink-0 before:rounded-[2px] before:bg-[#d62828] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#d62828]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#d62828]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
