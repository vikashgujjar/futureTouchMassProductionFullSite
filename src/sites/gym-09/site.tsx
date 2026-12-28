import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { coach, faq, info, links, p, services, steps, stories, to, type Service } from "./data";

/*
 * Coach Arjun Rao, the website: "The Habit Tracker". The landing page is an off-white magazine with handwritten notes;
 * the website is the coaching itself: a progress curve that draws itself with milestone pins, a twelve-week habit grid
 * that fills one day at a time, and a "which plan fits?" picker made of radios. Ink, cream, tangerine and mint.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-gloock";
const small = "font-jakarta text-[11px] font-bold tracking-[0.24em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Coaching pieces ───────────────────────── */

/** Twelve weeks of progress as a line that draws itself, with pins at the milestones. */
function Curve({ s = services[0], dark, className = "" }: { s?: Service; dark?: boolean; className?: string }) {
  const W = 600, H = 300, pad = 30;
  const pts = s.curve.map((v, i) => [pad + (i * (W - pad * 2)) / 11, H - pad - (v / 100) * (H - pad * 2)] as const);
  const path = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const ink = dark ? "#f7f3ea" : "#101828";
  return (
    <figure className={className}>
      <svg viewBox={`0 0 ${W} ${H + 24}`} className="h-auto w-full overflow-visible" role="img" aria-label={`Typical twelve-week progress for ${s.name}: ${s.marks.map(([w, t]) => `week ${w}, ${t}`).join("; ")}`}>
        {Array.from({ length: 5 }, (_, i) => <line key={i} x1={pad} x2={W - pad} y1={pad + (i * (H - pad * 2)) / 4} y2={pad + (i * (H - pad * 2)) / 4} stroke={ink} strokeOpacity=".08" />)}
        <path d={`${path} L${pts[11][0]} ${H - pad} L${pad} ${H - pad}Z`} fill="#ff7a1a" opacity=".1" />
        <path className="ar-draw" d={path} pathLength={1} fill="none" stroke="#ff7a1a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        {s.marks.map(([w, t], i) => {
          const [x, y] = pts[w - 1];
          const flip = x > W - 150;
          return (
            <g key={t} className="ar-pin" style={{ animationDelay: `${0.6 + i * 0.35}s` }}>
              <line x1={x} x2={x} y1={y} y2={y - 46} stroke={ink} strokeOpacity=".4" strokeDasharray="3 4" />
              <circle cx={x} cy={y} r="8" fill="#7ee0b5" stroke={ink} strokeWidth="2.5" />
              <rect x={flip ? x - 128 : x - 10} y={y - 74} width="138" height="28" rx="14" fill={ink} />
              <text x={flip ? x - 59 : x + 59} y={y - 55} textAnchor="middle" className="font-jakarta text-[12px] font-bold" fill={dark ? "#101828" : "#f7f3ea"}>Wk {w} · {t}</text>
            </g>
          );
        })}
        {[1, 4, 8, 12].map((w) => <text key={w} x={pts[w - 1][0]} y={H + 14} textAnchor="middle" className="font-jakarta text-[11px] font-semibold" fill={ink} fillOpacity=".5">Week {w}</text>)}
      </svg>
    </figure>
  );
}

/** Twelve weeks × seven days of ticks, filling up one day at a time. */
function Habits({ dark }: { dark?: boolean }) {
  const miss = new Set([5, 13, 20, 27, 33, 41, 48, 61, 69, 76]);
  return (
    <div className={`rounded-[28px] p-5 md:p-7 ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-white shadow-[0_30px_60px_-40px_rgb(16_24_40/0.4)]"}`}>
      <div className="flex items-center justify-between">
        <p className={`${small} ${dark ? "text-white/50" : "text-[#101828]/50"}`}>Habit tracker · 12 weeks</p>
        <p className="text-sm font-bold text-[#ff7a1a]">74 / 84 days</p>
      </div>
      <div className="mt-5 grid w-max max-w-full auto-cols-max grid-flow-col grid-rows-7 gap-1 sm:gap-1.5" aria-hidden>
        {Array.from({ length: 84 }, (_, i) => (
          <span key={i} className={`ar-tick block size-[18px] rounded-[4px] sm:size-6 ${miss.has(i) ? (dark ? "bg-white/10" : "bg-[#101828]/8") : i % 9 === 0 ? "bg-[#7ee0b5]" : "bg-[#ff7a1a]"}`} style={{ animationDelay: `${i * 0.018}s` }} />
        ))}
      </div>
      <div className={`mt-4 flex gap-5 text-xs ${dark ? "text-white/55" : "text-[#101828]/55"}`}>
        <span className="flex items-center gap-2"><i className="size-3 rounded bg-[#ff7a1a]" />Done</span>
        <span className="flex items-center gap-2"><i className="size-3 rounded bg-[#7ee0b5]" />Personal best</span>
        <span className="flex items-center gap-2"><i className={`size-3 rounded ${dark ? "bg-white/10" : "bg-[#101828]/10"}`} />Life happened</span>
      </div>
    </div>
  );
}

/** Which plan fits? Three radios, one answer. No script. */
function Picker() {
  const opts: [string, string, Service][] = [
    ["ar-home", "I train at home or a gym, anywhere", services[0]],
    ["ar-chennai", "I live in Chennai and want hands-on help", services[1]],
    ["ar-travel", "I'm on a plane every other week", services[4]],
  ];
  const show = ["group-has-[#ar-home:checked]/pk:flex", "group-has-[#ar-chennai:checked]/pk:flex", "group-has-[#ar-travel:checked]/pk:flex"];
  return (
    <div className="group/pk grid gap-6 lg:grid-cols-2">
      <fieldset className="space-y-3">
        <legend className={`${small} mb-4 text-[#101828]/55`}>Which sounds like you?</legend>
        {opts.map(([id, label], i) => (
          <label key={id} className="flex cursor-pointer items-center gap-4 rounded-[20px] bg-white p-5 text-lg font-semibold ring-2 ring-transparent transition hover:ring-[#101828]/15 has-[:checked]:ring-[#ff7a1a] has-[:focus-visible]:ring-[#101828]">
            <input id={id} type="radio" name="ar-pick" defaultChecked={i === 0} className="peer sr-only" />
            <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-[#101828]/25 peer-checked:border-[#ff7a1a] peer-checked:bg-[#ff7a1a]"><Check className="size-4 text-white" aria-hidden /></span>
            {label}
          </label>
        ))}
      </fieldset>
      <div>
        {opts.map(([id, , s], i) => (
          <Link key={id} href={to.service(s.slug)} className={`hidden h-full flex-col justify-between rounded-[28px] bg-[#101828] p-7 text-white ${show[i]}`}>
            <span>
              <span className={`${small} text-[#7ee0b5]`}>Start with</span>
              <span className={`${serif} mt-3 block text-5xl`}>{s.name}</span>
              <span className="mt-3 block text-white/70">{s.line}</span>
            </span>
            <span className="mt-8 flex items-end justify-between gap-4"><span className={`${serif} text-3xl text-[#ff7a1a]`}>{s.price}</span><span className="inline-flex items-center gap-2 font-semibold">Details <ArrowRight className="size-4" aria-hidden /></span></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Coach Arjun Rao, home">
      <span aria-hidden className="relative grid size-11 place-items-center rounded-full bg-[#ff7a1a] font-gloock text-xl text-white">A<span className="absolute -right-0.5 -bottom-0.5 size-3.5 rounded-full border-2 border-[#f7f3ea] bg-[#7ee0b5]" /></span>
      <span className="leading-none">
        <span className={`${serif} block text-2xl ${light ? "text-white" : ""}`}>Arjun Rao</span>
        <span className={`block text-[10px] font-bold tracking-[0.3em] uppercase ${light ? "text-white/50" : "text-[#101828]/50"}`}>Coaching</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#101828]/[calc(var(--sh)*0.08)] bg-[rgb(247_243_234/calc(0.75+var(--sh)*0.23))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[15px] font-semibold transition ${l.key === active ? "" : "text-[#101828]/65 hover:text-[#101828]"}`}>
                {l.label}{l.key === active && <span aria-hidden className="absolute -bottom-0.5 left-0 h-[3px] w-full rounded-full bg-[#ff7a1a]" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 text-sm font-semibold text-[#101828]/60 xl:flex"><span className="ar-pulse size-2 rounded-full bg-[#2fb57c]" />6 new clients a month</span>
            <Link href={`${to.contact}#apply`} className="hidden items-center gap-2 rounded-full bg-[#101828] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#ff7a1a] sm:inline-flex">Apply <ArrowRight className="size-4" aria-hidden /></Link>
            <Menu
              id="ar-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-[4px]"><i className="block h-[2px] w-5 bg-white" /><i className="block h-[2px] w-3.5 bg-white" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#101828]"
              panelClassName="bg-[#f7f3ea] p-6 text-[#101828]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#101828] px-5 py-3 text-sm font-semibold text-white"
              linkClassName="block border-b border-[#101828]/10 py-4 font-gloock text-4xl transition hover:text-[#ff7a1a]"
              currentClassName="text-[#ff7a1a]"
              bottom={<Link href={`${to.contact}#apply`} className="block rounded-full bg-[#ff7a1a] py-4 text-center font-semibold text-white">Apply for coaching</Link>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#101828] text-white">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.4rem,5vw,4rem)] leading-[1.02]`}>The last time you<br /><span className="text-[#ff7a1a]">start over.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/45`}>Get in touch</p>
          <a href={`mailto:${info.email}`} className="mt-4 block text-white/80 hover:text-[#ff7a1a]">{info.email}</a>
          <a href={tel} className="block text-white/80 hover:text-[#ff7a1a]">{info.phone}</a>
          <p className="mt-3 text-white/60">Online everywhere · in person in Anna Nagar, Chennai</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-white/45`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#ff7a1a]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/45`}>© 2026 {info.legalName} · Results vary from person to person.</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#101828] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Heading({ kicker, children, light, center }: { kicker: string; children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={`sv-up ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`${small} ${light ? "text-[#7ee0b5]" : "text-[#ff7a1a]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02] ${light ? "text-white" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#ff7a1a]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3rem,7.4vw,6.4rem)] leading-[1] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#101828]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[32px]" />
            <span aria-hidden className="absolute -top-4 -right-4 grid size-20 place-items-center rounded-full bg-[#7ee0b5] text-center text-[10px] leading-tight font-bold tracking-wider uppercase">12<br />weeks</span>
          </div>
        )}
      </div>
    </section>
  );
}

function Programmes({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => {
        const pts = s.curve.map((v, i) => `${(i * 100) / 11},${40 - (v / 100) * 36}`).join(" ");
        return (
          <Link key={s.slug} href={to.service(s.slug)} className="group flex flex-col rounded-[28px] bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_30px_50px_-30px_rgb(16_24_40/0.35)]">
            <div className="flex items-center justify-between gap-3"><span className={`${small} text-[#101828]/50`}>{s.format}</span><span className="rounded-full bg-[#7ee0b5]/40 px-3 py-1 text-xs font-bold">{s.short}</span></div>
            <p className={`${serif} mt-5 text-3xl`}>{s.name}</p>
            <p className="mt-2 flex-1 text-[#101828]/70">{s.line}</p>
            <svg viewBox="0 0 100 44" className="mt-5 h-14 w-full" preserveAspectRatio="none" aria-hidden><polyline points={pts} fill="none" stroke="#ff7a1a" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="mt-4 flex items-center justify-between border-t border-[#101828]/10 pt-4"><span className="font-semibold">{s.price}</span><ArrowRight className="size-5 text-[#ff7a1a] transition group-hover:translate-x-1" aria-hidden /></span>
          </Link>
        );
      })}
    </div>
  );
}

function Stories() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {stories.map((s, i) => (
        <figure key={s.n} className={`sv-up overflow-clip rounded-[28px] bg-white ${i === 1 ? "md:mt-12" : ""}`}>
          <Photo photo={s.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/3]" />
          <div className="p-6">
            <p className={`${serif} text-3xl text-[#ff7a1a]`}>{s.r}</p>
            <blockquote className="mt-3 text-lg leading-snug">&ldquo;{s.q}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-[#101828]/55">{s.n}</figcaption>
          </div>
        </figure>
      ))}
    </div>
  );
}

function Steps() {
  return (
    <ol className="relative grid gap-5 md:grid-cols-4">
      <span aria-hidden className="absolute top-7 right-[12%] left-[12%] hidden h-[3px] origin-left rounded-full bg-[#ff7a1a]/30 md:block" />
      {steps.map(([t, x], i) => (
        <li key={t} className="sv-up relative">
          <span className={`relative grid size-14 place-items-center rounded-full ${i === 3 ? "bg-[#7ee0b5]" : "bg-[#ff7a1a] text-white"} ${serif} text-2xl`}>{i + 1}</span>
          <p className={`${serif} mt-5 text-2xl`}>{t}</p>
          <p className="mt-2 text-[#101828]/70">{x}</p>
        </li>
      ))}
    </ol>
  );
}

function Apply({ preset }: { preset?: string }) {
  return (
    <section id="apply" className="scroll-mt-28 bg-[#101828] py-20 text-white md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Apply for coaching" light>Tell me where you&apos;re starting.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/70">I take on six new clients a month and read every application myself. If we&apos;re a fit, we&apos;ll book a free 30-minute discovery call.</p>
          <div className="sv-up mt-10"><Habits dark /></div>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[32px] bg-[#f7f3ea] p-6 text-[#101828] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true, half: true },
                { name: "phone", label: "Phone / WhatsApp", type: "tel", half: true },
                { name: "goal", label: "Main goal", type: "select", options: ["Lose fat", "Build muscle", "Get stronger", "Improve health markers", "Sport performance"], half: true },
                { name: "programme", label: "Programme", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? "Online coaching", half: true },
                { name: "time", label: "Training days a week", type: "select", options: ["2", "3", "4", "5+"], defaultValue: "3", half: true },
                { name: "message", label: "What's stopped you before?", type: "textarea", rows: 4, required: true },
              ]}
              submitLabel="Send application"
              successTitle="Application received."
              successMessage="I personally read every one. Expect a reply within 48 hours. — Arjun"
              labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#101828]/55"
              inputClassName="mt-1.5 w-full rounded-[16px] border border-[#101828]/15 bg-white px-4 py-3 outline-none transition focus:border-[#ff7a1a]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#ff7a1a] px-6 py-4 font-semibold text-white transition hover:bg-[#101828]"
              successClassName="rounded-[24px] bg-white p-8 text-center [&_h3]:font-gloock [&_h3]:text-3xl"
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
      className="divide-y divide-[#101828]/10 rounded-[28px] bg-white px-6"
      itemClassName=""
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-5 text-lg font-semibold"
      answerClassName="pb-5 leading-relaxed text-[#101828]/70"
      icon={<span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f7f3ea] transition group-open:rotate-45 group-open:bg-[#ff7a1a] group-open:text-white"><Plus className="size-4" aria-hidden /></span>}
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
            <p className={`ld-fade ${small} text-[#ff7a1a]`}>Online &amp; in-person coaching · Chennai</p>
            <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3.2rem,7.6vw,6.6rem)] leading-[0.98]`} style={d(0.08)}>Stop restarting<br />every <span className="relative inline-block isolate text-[#ff7a1a]">January<svg aria-hidden viewBox="0 0 300 20" className="absolute -bottom-2 left-0 -z-10 h-4 w-full"><path className="ar-draw" pathLength={1} d="M4 14 C80 2 220 2 296 12" fill="none" stroke="#7ee0b5" strokeWidth="8" strokeLinecap="round" /></svg></span>.</h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#101828]/70" style={d(0.2)}>I help busy professionals lose fat, build strength and keep it, with training and nutrition built around real schedules. 640+ clients coached.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#apply`} className="inline-flex items-center gap-2 rounded-full bg-[#101828] px-7 py-4 font-semibold text-white transition hover:bg-[#ff7a1a]">Apply for coaching <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border border-[#101828]/20 px-7 py-4 font-semibold transition hover:bg-white">How it works</Link>
            </div>
          </div>
          <div className="ld-scale relative lg:col-span-6" style={d(0.15)}>
            <Photo photo={coach.photo} priority sizes="(min-width:1024px) 40vw, 90vw" frameClassName="aspect-[5/4] rounded-[32px]" />
            <div className="absolute -bottom-10 -left-4 w-[78%] rounded-[24px] bg-white p-4 shadow-[0_30px_60px_-30px_rgb(16_24_40/0.45)] md:-left-10"><Curve /></div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className={wrap}>
          <Heading kicker="Find your fit">Which plan fits your life?</Heading>
          <div className="mt-12"><Picker /></div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The real secret">Consistency, not perfection.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#101828]/70">Nobody hits every day. My clients hit most of them, week after week, because the plan bends when life does.</p>
            <ul className="sv-kids mt-8 space-y-3">{["No shakes to sell", "No six-week miracles", "No meal plans you'll quit"].map((x) => <li key={x} className="flex items-center gap-3 text-lg font-semibold"><span className="grid size-7 place-items-center rounded-full bg-[#7ee0b5]"><Check className="size-4" aria-hidden /></span>{x}</li>)}</ul>
          </div>
          <div className="sv-up lg:col-span-7"><Habits /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Programmes">Five ways in.</Heading>
          <div className="mt-12"><Programmes /></div>
        </div>
      </section>

      <section className="bg-[#efe8da] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Client stories" center>Real people, real calendars.</Heading>
          <div className="mt-14"><Stories /></div>
          <p className="mt-10 text-center text-sm text-[#101828]/55">Shared with permission. Everyone&apos;s results are different.</p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How coaching works">Four steps, three months minimum.</Heading>
          <div className="mt-14"><Steps /></div>
        </div>
      </section>

      <Apply />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="About Arjun" title={<>I was the guy who <span className="text-[#ff7a1a]">quit by February.</span></>} intro="Twelve years ago I was a 96 kg software engineer who got winded climbing to the third floor. I tried every crash diet going. What finally worked wasn't a programme. It was a coach who made the plan fit my life." photo={coach.photo} />

      <section className="bg-white py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Then and now">The curve that started it.</Heading>
            <dl className="sv-kids mt-10 grid grid-cols-3 gap-4">
              {[["8 yrs", "coaching"], ["640+", "clients"], ["4.9★", "client rating"]].map(([v, l]) => <div key={l} className="border-t-4 border-[#101828] pt-3"><dd className={`${serif} text-4xl`}>{v}</dd><dt className="text-sm text-[#101828]/60">{l}</dt></div>)}
            </dl>
          </div>
          <div className="sv-up lg:col-span-7"><Curve s={services[2]} /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="What I believe">Five things I&apos;ll tell you on day one.</Heading>
          <ol className="sv-kids mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {[["Strength first", "Muscle makes everything easier."], ["Eat your food", "No meal plans; a framework that fits your kitchen."], ["Walk more", "Steps beat cardio sessions you hate."], ["Sleep counts", "It's training too."], ["Aim to leave", "Good coaching makes itself unnecessary."]].map(([t, x], i) => (
              <li key={t} className="rounded-[24px] bg-white p-6"><span className={`${serif} text-4xl text-[#ff7a1a]`}>{i + 1}</span><p className={`${serif} mt-3 text-2xl`}>{t}</p><p className="mt-2 text-[#101828]/70">{x}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#efe8da] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Where we train">Online, and in Anna Nagar.</Heading>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[p.about, p.gallery[2], p.hero, p.gallery[1]].map((ph, i) => (
              <div key={ph.src} className={`sv-up ${i % 2 ? "md:mt-12" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" frameClassName="aspect-[3/4] rounded-[24px]" /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Client stories" center>In their words.</Heading>
          <div className="mt-14"><Stories /></div>
        </div>
      </section>

      <Apply />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Coaching" title={<>Two formats. <span className="text-[#ff7a1a]">Five focuses.</span></>} intro="Online coaching is ₹9,000 a month; hybrid, with two in-person sessions a week in Chennai, is ₹18,000. Both have a three-month minimum. Pick the focus that fits you." />
      <section className={`${wrap} pb-20`}><Programmes /></section>
      <section className="bg-white py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Find your fit">Not sure? Start here.</Heading>
          <div className="mt-12"><Picker /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How coaching works">Four steps.</Heading>
          <div className="mt-14"><Steps /></div>
        </div>
      </section>
      <Apply />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.format} · ${s.price}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#apply`} className="inline-flex items-center gap-2 rounded-full bg-[#101828] px-7 py-4 font-semibold text-white transition hover:bg-[#ff7a1a]">Apply <ArrowRight className="size-4" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border border-[#101828]/20 px-7 py-4 font-semibold transition hover:bg-white">All programmes</Link>
        </div>
      </Cover>

      <section className="bg-white py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading kicker="Twelve weeks">What to expect.</Heading>
            <p className="sv-up mt-6 text-lg text-[#101828]/70">A typical client&apos;s first three months. Yours will look different, and that&apos;s fine.</p>
          </div>
          <div className="sv-up lg:col-span-8"><Curve s={s} /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="A typical week">In your app.</Heading>
          <ol className="sv-kids mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {s.week.map(([k, v], i) => (
              <li key={`${k}-${i}`} className="rounded-[24px] bg-white p-6"><span className={`inline-block rounded-full px-3 py-1 text-sm font-bold ${i === s.week.length - 1 ? "bg-[#7ee0b5]" : "bg-[#ff7a1a] text-white"}`}>{k}</span><p className="mt-4 text-lg font-semibold">{v}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#efe8da] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Good for">Who it&apos;s for.</Heading>
            <ul className="sv-kids mt-8 space-y-3">{s.for.map((x) => <li key={x} className="flex items-center gap-3 text-lg font-semibold"><span className="grid size-7 place-items-center rounded-full bg-[#7ee0b5]"><Check className="size-4" aria-hidden /></span>{x}</li>)}</ul>
          </div>
          <div className="lg:col-span-7">
            <Heading kicker="Questions">Asked on discovery calls.</Heading>
            <div className="mt-8"><Questions name={`ar-${s.slug}`} items={s.faq} /></div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Other focuses">Or try these.</Heading>
          <div className="mt-12"><Programmes list={others.slice(0, 3)} /></div>
        </div>
      </section>

      <Apply preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Apply" title={<>Let&apos;s make this <span className="text-[#ff7a1a]">the last restart.</span></>} intro="Send an application below, email me, or message on WhatsApp. I reply to everything within 48 hours." photo={p.cta} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[24px] bg-white p-7"><p className={`${small} text-[#101828]/55`}>Email</p><a href={`mailto:${info.email}`} className={`${serif} mt-3 block text-2xl break-all`}>{info.email}</a></div>
          <div className="rounded-[24px] bg-[#ff7a1a] p-7 text-white"><p className={`${small} text-white/75`}>WhatsApp</p><a href={tel} className={`${serif} mt-3 block text-3xl`}>{info.phone}</a></div>
          <div className="rounded-[24px] bg-[#101828] p-7 text-white"><p className={`${small} text-white/55`}>When I&apos;m around</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-white/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Apply />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Straight <span className="text-[#ff7a1a]">answers.</span></>} intro="About applying, what results to expect and how coaching works day to day." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-14">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><span className={`sv-up ${serif} block text-6xl text-[#ff7a1a]`}>0{gi + 1}</span><h2 className={`sv-up ${serif} mt-2 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`ar-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Apply />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your coaching data, health information, progress photos and payments.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[32px] bg-white p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[24px] bg-[#f7f3ea] p-5",
              tocTitle: `${small} text-[#101828]/55`,
              tocLink: "text-sm text-[#101828]/75 hover:text-[#ff7a1a]",
              section: "border-t border-[#101828]/10 py-8 first:border-0 first:pt-0",
              h2: "font-gloock text-3xl",
              num: "mr-3 text-[#ff7a1a]",
              p: "mt-4 leading-relaxed text-[#101828]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#101828]/75 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#7ee0b5] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#ff7a1a]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#ff7a1a]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
