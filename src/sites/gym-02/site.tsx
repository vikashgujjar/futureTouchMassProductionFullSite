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
import { faq, info, links, notes, p, packs, services, team, to, week, type Service } from "./data";

/*
 * Flow Yoga Loft, the website: "The Breath". The landing page is sand and olive with a single drawn line; the website
 * is the hour before dawn: misty blue, indigo ink and saffron light. A breathing orb paces the page, the timetable is
 * a sun's arc from 6 am to 9 pm, the practices are stones stacked in a cairn, and teachers stand in arched windows.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const small = "font-mulish text-[11px] font-bold tracking-[0.3em] uppercase";
const serif = "font-young-serif";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const days = Object.keys(week);
const stoneTones = ["#9fb3a0", "#c9c3e0", "#e8c39e", "#b7c4cf", "#d9b8b0"];

/* ───────────────────────── Breath ───────────────────────── */

/** A breathing orb: in for 4, hold for 4, out for 6. */
function Orb({ className = "" }: { className?: string }) {
  return (
    <div className={`relative grid aspect-square place-items-center ${className}`} role="img" aria-label="A circle that grows and shrinks at the pace of a slow breath">
      <span aria-hidden className="absolute inset-0 rounded-full border border-[#232a40]/10" />
      <span aria-hidden className="absolute inset-[12%] rounded-full border border-[#232a40]/10" />
      <span aria-hidden className="fy-breathe absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe2bf,#e8913a_55%,#c46a2a)] shadow-[0_0_80px_rgb(232_145_58/0.45)]" />
      <span aria-hidden className="relative grid place-items-center text-center">
        <span className={`fy-in col-start-1 row-start-1 ${serif} text-2xl text-white md:text-3xl`}>Breathe in</span>
        <span className={`fy-hold col-start-1 row-start-1 ${serif} text-2xl text-white md:text-3xl`}>Hold</span>
        <span className={`fy-out col-start-1 row-start-1 ${serif} text-2xl text-white md:text-3xl`}>Breathe out</span>
      </span>
    </div>
  );
}

/** Time "18:30" as minutes. */
const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

/** The week's timetable as a sun's arc from 6 am to 9 pm. Pick a day; CSS radios, no script. */
function DayArc() {
  /* Written out in full so Tailwind finds every class. */
  const pane = ["group-has-[#fy-Mon:checked]/w:block", "group-has-[#fy-Tue:checked]/w:block", "group-has-[#fy-Wed:checked]/w:block", "group-has-[#fy-Thu:checked]/w:block", "group-has-[#fy-Fri:checked]/w:block", "group-has-[#fy-Sat:checked]/w:block", "group-has-[#fy-Sun:checked]/w:block"];
  const tab = ["group-has-[#fy-Mon:checked]/w:bg-[#232a40] group-has-[#fy-Mon:checked]/w:text-white", "group-has-[#fy-Tue:checked]/w:bg-[#232a40] group-has-[#fy-Tue:checked]/w:text-white", "group-has-[#fy-Wed:checked]/w:bg-[#232a40] group-has-[#fy-Wed:checked]/w:text-white", "group-has-[#fy-Thu:checked]/w:bg-[#232a40] group-has-[#fy-Thu:checked]/w:text-white", "group-has-[#fy-Fri:checked]/w:bg-[#232a40] group-has-[#fy-Fri:checked]/w:text-white", "group-has-[#fy-Sat:checked]/w:bg-[#232a40] group-has-[#fy-Sat:checked]/w:text-white", "group-has-[#fy-Sun:checked]/w:bg-[#232a40] group-has-[#fy-Sun:checked]/w:text-white"];
  const point = (t: string) => {
    const f = (mins(t) - 360) / (21 * 60 - 360);
    const a = Math.PI * (1 - f);
    return [300 + 250 * Math.cos(a), 280 - 250 * Math.sin(a)];
  };
  return (
    <div className="group/w">
      <fieldset className="flex flex-wrap justify-center gap-2">
        <legend className="sr-only">Pick a day</legend>
        {days.map((dd, i) => (
          <label key={dd} className={`cursor-pointer rounded-full border border-[#232a40]/20 px-4 py-2 text-sm font-bold transition hover:border-[#232a40] ${tab[i]}`}>
            <input id={`fy-${dd}`} type="radio" name="fy-day" defaultChecked={i === 0} className="sr-only" />{dd}
          </label>
        ))}
      </fieldset>
      {days.map((dd, i) => (
        <div key={dd} className={`hidden ${pane[i]}`}>
          <svg viewBox="0 0 600 310" className="mx-auto mt-6 h-auto w-full max-w-[640px]" aria-hidden>
            <defs>
              <linearGradient id={`fy-sky-${dd}`} x1="0" x2="1"><stop offset="0" stopColor="#e8913a" /><stop offset=".5" stopColor="#f6d27a" /><stop offset="1" stopColor="#8a7fc0" /></linearGradient>
            </defs>
            <path d="M50 280A250 250 0 0 1 550 280" fill="none" stroke={`url(#fy-sky-${dd})`} strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
            <line x1="20" y1="280" x2="580" y2="280" stroke="#232a40" strokeOpacity=".2" />
            {[["6 am", 50], ["noon", 300], ["9 pm", 550]].map(([t, x]) => <text key={t} x={x} y="302" textAnchor="middle" className="fill-[#232a40]/50 font-mulish text-[12px] font-bold">{t}</text>)}
            {week[dd].map(([t, n]) => {
              const [x, y] = point(t);
              return (
                <g key={t} className="fy-rise">
                  <circle cx={x} cy={y} r="16" fill="#e8913a" opacity=".2" />
                  <circle cx={x} cy={y} r="8" fill="#e8913a" />
                  <text x={x} y={y - 26} textAnchor="middle" className="fill-[#232a40] font-mulish text-[13px] font-bold">{t}</text>
                  <title>{n}</title>
                </g>
              );
            })}
          </svg>
          <ul className="mx-auto mt-4 max-w-2xl divide-y divide-[#232a40]/10 rounded-[28px] bg-white/70 px-6">
            {week[dd].map(([t, n, who, len]) => (
              <li key={t} className="grid grid-cols-[64px_1fr_auto] items-center gap-4 py-4">
                <span className="font-bold tabular-nums">{t}</span>
                <span><span className={`${serif} block text-xl`}>{n}</span><span className="text-sm text-[#232a40]/60">with {who}</span></span>
                <span className="text-sm text-[#232a40]/60">{len}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-6 text-center text-sm text-[#232a40]/60">Every class is capped at 14 mats.</p>
    </div>
  );
}

/** The practices, stacked as a cairn of stones: widest and slowest at the bottom. */
function Cairn({ list = services }: { list?: Service[] }) {
  const stack = [...list].sort((a, b) => b.pace - a.pace);
  return (
    <div className="flex flex-col items-center gap-2">
      {stack.map((s, i) => {
        const w = 56 + ((i + 1) / stack.length) * 44;
        return (
          <Link key={s.slug} href={to.service(s.slug)} className="fy-stone group relative flex min-h-[86px] items-center justify-between gap-4 px-8 py-4 transition duration-500 hover:-translate-y-1 md:px-12" style={{ width: `${w}%`, background: stoneTones[services.indexOf(s) % stoneTones.length], borderRadius: ["48% 52% 46% 54% / 60% 58% 42% 40%", "52% 48% 55% 45% / 55% 62% 38% 45%", "46% 54% 50% 50% / 62% 55% 45% 38%"][i % 3], animationDelay: `${0.15 * (stack.length - i)}s` } as CSSProperties}>
            <span>
              <span className={`${serif} block text-xl leading-tight md:text-2xl`}>{s.name}</span>
              <span className="hidden text-sm text-[#232a40]/65 sm:block">{s.length} · {s.teacher}</span>
            </span>
            <span className="flex shrink-0 gap-1" aria-label={`Pace ${s.pace} of 4`}>{[1, 2, 3, 4].map((k) => <span key={k} className={`size-2 rounded-full ${k <= s.pace ? "bg-[#232a40]" : "bg-[#232a40]/20"}`} />)}</span>
          </Link>
        );
      })}
      <span aria-hidden className="mt-1 h-3 w-full max-w-[110%] rounded-[50%] bg-[#232a40]/10 blur-sm" />
    </div>
  );
}

/** A photo inside an arched window. */
function Arch({ photo, className = "", priority, sizes }: { photo: Service["photo"]; className?: string; priority?: boolean; sizes: string }) {
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden className="absolute -inset-3 rounded-t-full border border-[#232a40]/15" />
      <Photo photo={photo} priority={priority} sizes={sizes} frameClassName="aspect-[3/4] rounded-t-full" />
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Flow Yoga Loft, home">
      <span aria-hidden className="relative grid size-10 place-items-center">
        <span className="absolute inset-0 rounded-full border border-current opacity-30" />
        <span className="size-5 rounded-full bg-[#e8913a]" />
      </span>
      <span className="leading-none">
        <span className={`${serif} block text-2xl ${light ? "text-white" : "text-[#232a40]"}`}>flow</span>
        <span className={`block text-[10px] font-bold tracking-[0.34em] uppercase ${light ? "text-white/55" : "text-[#232a40]/55"}`}>Yoga loft</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#232a40]/[calc(var(--sh)*0.1)] bg-[rgb(238_240_238/calc(0.6+var(--sh)*0.35))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative rounded-full px-4 py-2.5 text-[15px] font-semibold transition hover:text-[#c46a2a] ${l.key === active ? "text-[#c46a2a]" : ""}`}>
                {l.label}{l.key === active && <span aria-hidden className="absolute bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-[#e8913a]" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#mat`} className="hidden items-center gap-2 rounded-full bg-[#232a40] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#e8913a] sm:inline-flex">Reserve a mat</Link>
            <Menu
              id="fy-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col items-center gap-1.5"><i className="block h-px w-5 bg-white" /><i className="block size-1.5 rounded-full bg-[#e8913a]" /><i className="block h-px w-5 bg-white" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#232a40]"
              panelClassName="bg-[#eef0ee] p-6 text-[#232a40]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#232a40] px-5 py-3 text-sm font-semibold text-white"
              linkClassName="block border-b border-[#232a40]/10 py-4 font-young-serif text-4xl transition hover:text-[#c46a2a]"
              currentClassName="text-[#c46a2a]"
              bottom={<a href={tel} className="block rounded-full bg-[#232a40] py-4 text-center font-semibold text-white">Call 080 4112 7788</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#232a40] text-white">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-6 text-4xl leading-tight md:text-5xl`}>Breathe in.<br /><span className="text-[#f6c98e]">Slow down. Arrive.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/45`}>The loft</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#f6c98e]">080 4112 7788</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#f6c98e]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-white/45`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#f6c98e]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/45`}>© 2026 {info.legalName} · Indiranagar, Bengaluru</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#232a40] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} ${light ? "text-[#f6c98e]" : "text-[#c46a2a]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] ${light ? "text-white" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "mx-auto max-w-3xl text-center"}>
          <p className={`ld-fade ${small} text-[#c46a2a]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-5 text-[clamp(2.8rem,7vw,6rem)] leading-[1.02]`} style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#232a40]/70 ${photo ? "" : "mx-auto"}`} style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && <div className="ld-scale lg:col-span-5" style={d(0.12)}><Arch photo={photo} priority className="mx-auto max-w-[420px]" sizes="(min-width:1024px) 34vw, 90vw" /></div>}
      </div>
    </section>
  );
}

/** Reserve a mat. */
function Reserve({ preset }: { preset?: string }) {
  return (
    <section id="mat" className="scroll-mt-28 bg-[#232a40] py-20 text-white md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Reserve a mat" light>Your mat will be waiting.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/70">Mats, blocks and bolsters provided. Arrive ten minutes early; we&apos;ll have tea ready.</p>
          <div aria-hidden className="sv-up mt-10 flex h-14 max-w-sm items-center">
            <span className="size-14 shrink-0 rounded-full bg-[#9fb3a0] shadow-[inset_-6px_-6px_0_#7f9581]" />
            <span className="fy-unroll -ml-7 h-10 flex-1 rounded-r-[6px] bg-[repeating-linear-gradient(90deg,#9fb3a0_0_22px,#94a995_22px_24px)]" />
          </div>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[36px] bg-[#eef0ee] p-6 text-[#232a40] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "class", label: "Class", type: "select", options: ["Not sure yet", "Beginners' Foundations", ...services.map((s) => s.name)], defaultValue: preset ?? "Not sure yet", half: true },
                { name: "day", label: "Preferred day", type: "select", options: ["Any day", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], half: true },
                { name: "message", label: "Injuries, pregnancy or anything we should know", type: "textarea", rows: 3 },
              ]}
              submitLabel="Reserve my mat"
              successTitle="Namaste."
              successMessage="Your mat is reserved. We'll send a gentle reminder the evening before."
              labelClassName="text-[11px] font-bold tracking-[0.24em] uppercase text-[#232a40]/55"
              inputClassName="mt-1.5 w-full rounded-[16px] border border-[#232a40]/15 bg-white px-4 py-3 text-[#232a40] outline-none transition focus:border-[#e8913a]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#e8913a] px-6 py-4 font-semibold text-white transition hover:bg-[#232a40]"
              successClassName="rounded-[24px] bg-white p-8 text-center [&_h3]:font-young-serif [&_h3]:text-3xl"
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
      itemClassName="rounded-[24px] bg-white/80"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-young-serif text-lg md:px-7"
      answerClassName="px-5 pb-5 leading-relaxed text-[#232a40]/70 md:px-7"
      icon={<Plus className="size-5 shrink-0 text-[#e8913a] transition group-open:rotate-45" aria-hidden />}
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
            <p className={`ld-fade ${small} text-[#c46a2a]`}>Yoga loft · Indiranagar, Bengaluru</p>
            <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3.2rem,8vw,7rem)] leading-[1]`} style={d(0.08)}>Breathe in.<br /><span className="text-[#c46a2a]">Slow down.</span><br />Arrive.</h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#232a40]/70" style={d(0.2)}>Hatha, Ashtanga, Yin and breathwork in a quiet loft above 12th Main. Fourteen mats a class, tea after.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#mat`} className="inline-flex items-center gap-2 rounded-full bg-[#232a40] px-7 py-4 font-semibold text-white transition hover:bg-[#e8913a]">Reserve a mat <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href="#week" className="inline-flex items-center gap-2 rounded-full border border-[#232a40]/25 px-7 py-4 font-semibold transition hover:border-[#232a40]">This week</Link>
            </div>
          </div>
          <div className="ld-scale relative lg:col-span-6" style={d(0.15)}>
            <Arch photo={p.hero} priority className="ml-auto w-[78%] max-w-[440px]" sizes="(min-width:1024px) 34vw, 75vw" />
            <Orb className="absolute -bottom-10 left-0 w-[46%] max-w-[260px]" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The practices" center>Stacked from slow to strong.</Heading>
          <div className="mx-auto mt-14 max-w-3xl"><Cairn /></div>
          <p className="sv-up mt-8 text-center text-[#232a40]/65">Dots show the pace. New to yoga? Start with Saturday&apos;s Beginners&apos; Foundations.</p>
        </div>
      </section>

      <section id="week" className="scroll-mt-24 bg-white/50 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="This week" center>Follow the sun.</Heading>
          <div className="sv-up mt-12"><DayArc /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Teachers">Three teachers, one loft.</Heading>
        <div className="mt-14 grid gap-12 sm:grid-cols-3">
          {team.map((m, i) => (
            <div key={m.n} className={`sv-up ${i === 1 ? "sm:mt-16" : ""}`}>
              <Arch photo={m.photo} sizes="(min-width:640px) 30vw, 90vw" />
              <p className={`${serif} mt-6 text-2xl`}>{m.n}</p>
              <p className="text-sm text-[#232a40]/60">{m.r}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#dfe5e0] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
          <Orb className="sv-scale mx-auto w-full max-w-[420px]" />
          <blockquote className="sv-up">
            <p className={`${serif} text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.2]`}>&ldquo;Yoga is not about touching your toes. It is what you learn on the way down.&rdquo;</p>
            <footer className="mt-6 text-[#232a40]/60">A note on the loft&apos;s wall · try the orb: in for four, hold for four, out for six</footer>
          </blockquote>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Class packs" center>Come once, or come every day.</Heading>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {packs.map(([n, pr, x], i) => (
            <div key={n} className={`sv-up rounded-t-full p-8 pt-16 text-center ${i === 2 ? "bg-[#232a40] text-white" : "bg-white/80"}`}>
              <p className={small}>{n}</p>
              <p className={`${serif} mt-4 text-5xl ${i === 2 ? "text-[#f6c98e]" : "text-[#c46a2a]"}`}>{pr}</p>
              <p className="mt-3 opacity-70">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/50 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Before you come">A few gentle notes.</Heading>
          <ol className="sv-kids mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {notes.map(([t, x], i) => (
              <li key={t} className="rounded-[28px] bg-[#eef0ee] p-6">
                <span className="grid size-10 place-items-center rounded-full bg-[#e8913a] font-bold text-white">{i + 1}</span>
                <p className={`${serif} mt-4 text-xl`}>{t}</p>
                <p className="mt-2 text-[#232a40]/65">{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Reserve />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The loft" title={<>A quiet room <span className="text-[#c46a2a]">above a busy street.</span></>} intro="Flow Yoga Loft sits on the third floor of a building on 12th Main, with round windows, wooden floors and room for fourteen mats. We keep classes small so every teacher can see every student, and we always have tea ready." photo={p.about} />

      <section className="bg-white/50 py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
          <div>
            <Heading kicker="How we teach">Slowly, and by name.</Heading>
            <ul className="sv-kids mt-10 space-y-4">
              {[["Fourteen mats, never more", "So your teacher can see you and help."], ["Options for every pose", "Soften or deepen, always your choice."], ["Tell us about injuries", "We'll adapt the class around you."], ["Tea after every class", "Stay a while. Nobody rushes out."]].map(([t, x]) => (
                <li key={t} className="flex gap-4"><span aria-hidden className="mt-2 size-3 shrink-0 rounded-full bg-[#e8913a]" /><span><span className={`${serif} block text-xl`}>{t}</span><span className="text-[#232a40]/65">{x}</span></span></li>
              ))}
            </ul>
          </div>
          <Orb className="sv-scale mx-auto w-full max-w-[400px]" />
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Teachers" center>Meet the three of us.</Heading>
        <div className="mt-14 grid gap-12 sm:grid-cols-3">
          {team.map((m, i) => (
            <div key={m.n} className={`sv-up text-center ${i === 1 ? "sm:mt-16" : ""}`}>
              <Arch photo={m.photo} sizes="(min-width:640px) 30vw, 90vw" />
              <p className={`${serif} mt-6 text-2xl`}>{m.n}</p>
              <p className="text-sm text-[#232a40]/60">{m.r}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#dfe5e0] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Around the loft">Light through round windows.</Heading>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[p.gallery[0], p.gallery[5], p.gallery[4], p.s.hiit].map((ph, i) => (
              <div key={ph.src} className={`sv-up ${i % 2 ? "md:translate-y-10" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" frameClassName={`aspect-[3/4] ${i % 2 ? "rounded-b-full" : "rounded-t-full"}`} /></div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-24 md:py-32`}>
        <Heading kicker="Practices" center>Stacked from slow to strong.</Heading>
        <div className="mx-auto mt-14 max-w-3xl"><Cairn /></div>
      </section>

      <Reserve />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Practices" title={<>Five ways <span className="text-[#c46a2a]">to practise.</span></>} intro="From the stillness of breathwork to the rhythm of Ashtanga. Every class has options to soften or deepen, so you can practise at your own pace." />
      <section className={`${wrap} pb-20`}><div className="mx-auto max-w-3xl"><Cairn /></div></section>
      <section className="bg-white/50 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="This week" center>Follow the sun.</Heading>
          <div className="sv-up mt-12"><DayArc /></div>
        </div>
      </section>
      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Class packs" center>Pay as you go, or come every day.</Heading>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {packs.map(([n, pr, x], i) => (
            <div key={n} className={`sv-up rounded-t-full p-8 pt-16 text-center ${i === 2 ? "bg-[#232a40] text-white" : "bg-white/80"}`}>
              <p className={small}>{n}</p>
              <p className={`${serif} mt-4 text-5xl ${i === 2 ? "text-[#f6c98e]" : "text-[#c46a2a]"}`}>{pr}</p>
              <p className="mt-3 opacity-70">{x}</p>
            </div>
          ))}
        </div>
      </section>
      <Reserve />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  const classes = Object.entries(week).flatMap(([dd, list]) => list.filter(([, n]) => s.name.split(/[ &]+/).some((w) => w.length > 3 && n.includes(w)) || (s.slug === "yin-sound" && /Yin|Restorative/.test(n))).map((c) => [dd, ...c] as const));
  return (
    <Page current="service">
      <Cover kicker={`${s.length} · with ${s.teacher}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#mat`} className="inline-flex items-center gap-2 rounded-full bg-[#232a40] px-7 py-4 font-semibold text-white transition hover:bg-[#e8913a]">Reserve a mat <ArrowRight className="size-4" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border border-[#232a40]/25 px-7 py-4 font-semibold transition hover:border-[#232a40]">All practices</Link>
        </div>
      </Cover>

      <section className={`${wrap} pb-16`}>
        <dl className="sv-kids grid gap-4 sm:grid-cols-3">
          {s.feel.map(([k, v]) => <div key={k} className="rounded-[28px] bg-white/80 p-6 text-center"><dt className={`${small} text-[#232a40]/50`}>{k}</dt><dd className={`${serif} mt-2 text-2xl`}>{v}</dd></div>)}
        </dl>
      </section>

      <section className="bg-[#dfe5e0] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The shape of a class" center>From arrival to rest.</Heading>
          <ol className="relative mx-auto mt-16 grid max-w-5xl gap-10 md:grid-cols-4">
            <svg aria-hidden viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute top-0 left-0 hidden h-[120px] w-full md:block">
              <path className="fy-draw" d="M60 100 C 200 100, 220 20, 375 20 S 560 20, 625 20 S 800 100, 940 100" fill="none" stroke="#e8913a" strokeWidth="2" strokeDasharray="4 8" />
            </svg>
            {s.arc.map(([t, x], i) => (
              <li key={t} className={`sv-up relative text-center ${i === 0 || i === 3 ? "md:pt-20" : ""}`}>
                <span className="mx-auto grid size-10 place-items-center rounded-full bg-[#e8913a] font-bold text-white shadow-[0_0_0_8px_#dfe5e0]">{i + 1}</span>
                <p className={`${serif} mt-4 text-2xl`}>{t}</p>
                <p className="mt-2 text-[#232a40]/65">{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} grid gap-12 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="When">On the timetable.</Heading>
          <ul className="sv-kids mt-8 space-y-3">
            {classes.length ? classes.map(([dd, t, n, who, len]) => (
              <li key={dd + t} className="flex items-center justify-between gap-4 rounded-[20px] bg-white/80 px-5 py-4"><span><span className="font-bold">{dd} · {t}</span><span className="block text-sm text-[#232a40]/60">{n} with {who}</span></span><span className="text-sm text-[#232a40]/60">{len}</span></li>
            )) : <li className="rounded-[20px] bg-white/80 px-5 py-4">Ask us for the current timetable.</li>}
          </ul>
          <p className={`sv-up mt-10 ${small} text-[#232a40]/50`}>Bring</p>
          <ul className="sv-kids mt-3 flex flex-wrap gap-2">{s.bring.map((x) => <li key={x} className="rounded-full border border-[#232a40]/20 px-4 py-2 text-sm">{x}</li>)}</ul>
        </div>
        <div className="lg:col-span-7">
          <Heading kicker="Questions">Gently answered.</Heading>
          <div className="mt-8"><Questions name={`fy-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>

      <section className="bg-white/50 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Other practices" center>Try another stone.</Heading>
          <div className="mx-auto mt-12 max-w-3xl"><Cairn list={others} /></div>
        </div>
      </section>

      <Reserve preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Reserve a mat" title={<>Third floor, <span className="text-[#c46a2a]">12th Main.</span></>} intro="Reserve a mat for any class, or just come up the stairs and say hello. Mats, blocks and bolsters are provided." photo={p.gallery[0]} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-6 md:grid-cols-3">
          <div className="rounded-[28px] bg-white/80 p-7"><p className={`${small} text-[#232a40]/50`}>The loft</p><p className="mt-3 text-lg">{info.address}</p></div>
          <div className="rounded-[28px] bg-[#e8913a] p-7 text-white"><p className={`${small} text-white/75`}>Call or write</p><a href={tel} className={`${serif} mt-3 block text-3xl`}>080 4112 7788</a><a href={`mailto:${info.email}`} className="mt-2 block break-all">{info.email}</a></div>
          <div className="rounded-[28px] bg-[#232a40] p-7 text-white"><p className={`${small} text-white/55`}>Classes run</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-white/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <section className="bg-white/50 py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="This week" center>Pick a class.</Heading>
          <div className="sv-up mt-12"><DayArc /></div>
        </div>
      </section>
      <Reserve />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Questions, <span className="text-[#c46a2a]">gently answered.</span></>} intro="About your first class, packs and bookings, and practising safely." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span aria-hidden className="sv-up block size-12 rounded-full" style={{ background: stoneTones[gi] }} />
                <h2 className={`sv-up ${serif} mt-4 text-3xl`}>{group}</h2>
              </div>
              <div className="lg:col-span-8"><Questions name={`fy-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Reserve />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, health notes, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[36px] bg-white/80 p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[24px] bg-[#eef0ee] p-5",
              tocTitle: `${small} text-[#232a40]/50`,
              tocLink: "text-sm text-[#232a40]/75 hover:text-[#c46a2a] [&>span]:text-[#c46a2a]",
              section: "border-t border-[#232a40]/10 py-8 first:border-0 first:pt-0",
              h2: "font-young-serif text-3xl",
              num: "mr-3 text-[#e8913a]",
              p: "mt-4 leading-relaxed text-[#232a40]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#232a40]/75 before:mt-2 before:size-2.5 before:shrink-0 before:rounded-full before:bg-[#e8913a] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#c46a2a]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#c46a2a]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
