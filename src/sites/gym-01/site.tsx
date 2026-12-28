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
import { faq, info, links, loads, meets, p, plans, records, services, team, to, type Service } from "./data";

/*
 * Ironclad, the website: "The Platform". The landing page is black and blood red with plates crashing on; the website
 * is meet day in daylight: chalk-white walls, three judges' lights that turn white for a good lift, a bar you load
 * yourself plate by plate, programme sheets in %1RM, attempt cards for memberships and a meet entry form.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-archivo text-[11px] font-bold tracking-[0.24em] uppercase";
const display = "font-archivo-black uppercase tracking-[-0.02em]";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const knurl = "bg-[repeating-linear-gradient(45deg,#0b0b0b_0_2px,transparent_2px_6px),repeating-linear-gradient(-45deg,#0b0b0b_0_2px,transparent_2px_6px)] bg-[#3a3a3a]";

/* Competition plate colours: 25 red, 20 blue, 15 yellow, 10 green, 5 white, 2.5 black. */
const PLATES: [number, string, number][] = [[25, "#e10600", 100], [20, "#1f4fd8", 92], [15, "#f2c500", 80], [10, "#1c9a4b", 68], [5, "#f5f5f5", 50], [2.5, "#1a1a1a", 40]];

function platesFor(kg: number) {
  let side = (kg - 20) / 2;
  const out: [number, string, number][] = [];
  for (const pl of PLATES) while (side >= pl[0]) { out.push(pl); side -= pl[0]; }
  return out;
}

/* ───────────────────────── Platform pieces ───────────────────────── */

/** Three judges' lights. They turn white one by one: good lift. */
function Lights({ size = "size-16 md:size-20", label = true }: { size?: string; label?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-4 rounded-full bg-[#0b0b0b] p-4 shadow-[0_20px_40px_-20px_#000]" role="img" aria-label="Three white lights: good lift">
        {[0, 1, 2].map((i) => <span key={i} className={`ic-light ${size} rounded-full bg-[#2a2a2a]`} style={{ animationDelay: `${0.6 + i * 0.35}s` }} />)}
      </div>
      {label && <p className={`ic-good ${small} text-[#0b0b0b]`}>Good lift</p>}
    </div>
  );
}

/** A loaded barbell: one side of plates mirrored about the bar. */
function Bar({ kg, animate }: { kg: number; animate?: boolean }) {
  const pl = platesFor(kg);
  const side = (flip: boolean) => (
    <div className={`flex items-center gap-[3px] ${flip ? "flex-row-reverse" : ""}`}>
      <span className="h-6 w-2 rounded-[2px] bg-[#9a9a9a]" />
      {pl.map(([w, c, h], i) => (
        <span key={i} className={`${animate ? "ic-plate" : ""} block w-3.5 rounded-[3px] shadow-[inset_3px_0_4px_#fff5,inset_-3px_0_4px_#0005] ring-1 ring-black/30 md:w-5`} style={{ background: c, height: `${h * 1.5}px`, animationDelay: `${0.15 + i * 0.08}s`, ["--x" as string]: flip ? "-60px" : "60px" } as CSSProperties} title={`${w} kg`} />
      ))}
      <span className={`h-3 ${pl.length ? "w-5" : "w-10"} bg-[#b5b5b5]`} />
    </div>
  );
  return (
    <div className="flex h-[160px] items-center justify-center" aria-hidden>
      {side(true)}
      <span className={`h-2.5 w-[34%] max-w-[300px] ${knurl}`} />
      {side(false)}
    </div>
  );
}

/** Pick a weight; the bar loads itself. CSS radio buttons, no script. */
function Loader() {
  const show = ["group-has-[#ic-l0:checked]/l:flex", "group-has-[#ic-l1:checked]/l:flex", "group-has-[#ic-l2:checked]/l:flex", "group-has-[#ic-l3:checked]/l:flex", "group-has-[#ic-l4:checked]/l:flex"];
  const on = ["group-has-[#ic-l0:checked]/l:bg-[#0b0b0b] group-has-[#ic-l0:checked]/l:text-white", "group-has-[#ic-l1:checked]/l:bg-[#0b0b0b] group-has-[#ic-l1:checked]/l:text-white", "group-has-[#ic-l2:checked]/l:bg-[#0b0b0b] group-has-[#ic-l2:checked]/l:text-white", "group-has-[#ic-l3:checked]/l:bg-[#0b0b0b] group-has-[#ic-l3:checked]/l:text-white", "group-has-[#ic-l4:checked]/l:bg-[#0b0b0b] group-has-[#ic-l4:checked]/l:text-white"];
  return (
    <div className="group/l rounded-[4px] border-[3px] border-[#0b0b0b] bg-white p-5 md:p-8">
      <fieldset className="flex flex-wrap items-center justify-between gap-4">
        <legend className="sr-only">Pick a weight to load</legend>
        <p className={`${small} text-[#0b0b0b]/55`} aria-hidden>Load the bar</p>
        <div className="flex flex-wrap gap-2">
          {loads.map((kg, i) => (
            <label key={kg} className={`cursor-pointer rounded-full border-2 border-[#0b0b0b] px-4 py-2 font-archivo-black text-sm transition hover:bg-[#0b0b0b]/10 ${on[i]}`}>
              <input id={`ic-l${i}`} type="radio" name="ic-load" defaultChecked={i === 2} className="sr-only" />
              {kg} kg
            </label>
          ))}
        </div>
      </fieldset>
      {loads.map((kg, i) => {
        const pl = platesFor(kg);
        return (
          <div key={kg} className={`hidden flex-col ${show[i]}`}>
            <Bar kg={kg} animate />
            <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-dashed border-[#0b0b0b]/20 pt-4">
              <p className={`${display} text-6xl leading-none md:text-7xl`}>{kg}<span className="ml-1 text-2xl">kg</span></p>
              <p className="max-w-sm text-sm text-[#0b0b0b]/65">20 kg bar + per side: {pl.length ? pl.map(([w]) => w).join(" + ") : "nothing"} kg. Competition colours: red 25, blue 20, yellow 15, green 10.</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** A programme sheet: a training block in sets, reps and %1RM. */
function Sheet({ rows, title }: { rows: [string, string, string][]; title: string }) {
  return (
    <div className="sv-up overflow-clip rounded-[4px] border-[3px] border-[#0b0b0b] bg-white">
      <div className="flex items-center justify-between gap-4 bg-[#0b0b0b] px-5 py-3 text-white">
        <p className={`${display} text-lg`}>{title}</p>
        <p className={`${small} text-white/55`}>Sample block</p>
      </div>
      <ul>
        {rows.map(([a, b, c], i) => {
          const pct = Number.parseInt(c, 10);
          return (
            <li key={a} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-t-2 border-[#0b0b0b]/10 px-5 py-4 first:border-0">
              <span className="font-semibold">{a}</span>
              <span className={`${display} text-xl`}>{b}</span>
              <span className="relative w-24 overflow-clip rounded-full bg-[#0b0b0b]/8 px-2 py-1 text-right text-sm font-bold md:w-28">
                {c.endsWith("%") && <span aria-hidden className="sv-clip-x absolute inset-y-0 left-0 rounded-full bg-[#e10600]/20" style={{ width: `${pct}%`, animationDelay: `${i * 0.05}s` }} />}
                <span className="relative">{c}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Memberships as a lifter's three attempt cards. */
function Attempts() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((pl, i) => (
        <div key={pl.n} className={`sv-up relative flex flex-col rounded-[4px] border-[3px] border-[#0b0b0b] p-6 ${pl.hot ? "bg-[#0b0b0b] text-white" : "bg-white"}`}>
          <div className="flex items-center justify-between border-b-2 border-current/15 pb-3">
            <span className={small}>Attempt {i + 1}</span>
            <span className="flex gap-1.5" aria-hidden>{[0, 1, 2].map((k) => <span key={k} className={`size-3 rounded-full ${k <= i ? (pl.hot ? "bg-white" : "bg-[#0b0b0b]") : "border-2 border-current/30"}`} />)}</span>
          </div>
          <p className={`${display} mt-6 text-5xl`}>{pl.n}</p>
          <p className="mt-2"><span className={`${display} text-4xl ${pl.hot ? "text-[#ff3b30]" : "text-[#e10600]"}`}>{pl.pr}</span><span className="opacity-60"> /month</span></p>
          <ul className="mt-6 flex-1 space-y-3">
            {pl.f.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className={`mt-1.5 size-2.5 shrink-0 rounded-full ${pl.hot ? "bg-white" : "bg-[#e10600]"}`} />{x}</li>)}
          </ul>
          <Link href={`${to.contact}#entry`} className={`mt-8 flex items-center justify-between rounded-full px-5 py-3 font-archivo-black text-sm uppercase transition ${pl.hot ? "bg-white text-[#0b0b0b] hover:bg-[#e10600] hover:text-white" : "bg-[#0b0b0b] text-white hover:bg-[#e10600]"}`}>Start with a free session <ArrowRight className="size-4" aria-hidden /></Link>
          {pl.hot && <span className="absolute -top-3.5 left-6 rounded-full bg-[#e10600] px-3 py-1 font-archivo-black text-xs text-white uppercase">Most members</span>}
        </div>
      ))}
    </div>
  );
}

/** The record board. */
function Board() {
  return (
    <div className="sv-kids grid gap-4 md:grid-cols-2">
      {records.map(([lift, kg, who]) => (
        <div key={lift} className="flex items-center gap-5 rounded-[4px] bg-[#0b0b0b] p-5 text-white md:p-6">
          <div className="flex-1">
            <p className={`${small} text-white/55`}>{lift}</p>
            <p className={`${display} mt-1 text-6xl leading-none md:text-7xl`}>{kg}<span className="ml-1 text-2xl text-[#ff3b30]">kg</span></p>
            <p className="mt-2 text-sm text-white/65">{who}</p>
          </div>
          <div className="flex gap-2" aria-hidden>{[0, 1, 2].map((k) => <span key={k} className="size-5 rounded-full bg-white shadow-[0_0_14px_#fff]" />)}</div>
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Ironclad, home">
      <span aria-hidden className="flex items-center">
        <span className="h-7 w-2 rounded-[2px] bg-[#e10600]" /><span className="ml-[2px] h-5 w-1.5 rounded-[2px] bg-[#1f4fd8]" />
        <span className={`h-1.5 w-5 ${light ? "bg-white" : "bg-[#0b0b0b]"}`} />
        <span className="h-5 w-1.5 rounded-[2px] bg-[#1f4fd8]" /><span className="ml-[2px] h-7 w-2 rounded-[2px] bg-[#e10600]" />
      </span>
      <span className={`${display} text-2xl ${light ? "text-white" : "text-[#0b0b0b]"}`}>Ironclad</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <span aria-hidden className={`block h-1.5 ${knurl}`} />
      <div className="border-b-[3px] border-[#0b0b0b]/[calc(0.06+var(--sh)*0.94)] bg-[rgb(241_239_233/calc(0.75+var(--sh)*0.23))] backdrop-blur-lg">
        <div className={`${wrap} flex h-[74px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`flex items-center gap-2 rounded-full px-4 py-2.5 font-archivo-black text-[13px] uppercase transition ${l.key === active ? "bg-[#0b0b0b] text-white" : "hover:bg-[#0b0b0b]/8"}`}>
                {l.key === active && <span aria-hidden className="size-2 rounded-full bg-white shadow-[0_0_8px_#fff]" />}{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#entry`} className="hidden items-center gap-2 rounded-full bg-[#e10600] px-5 py-3 font-archivo-black text-[13px] text-white uppercase transition hover:bg-[#0b0b0b] sm:inline-flex">Book a free session <ArrowRight className="size-4" aria-hidden /></Link>
            <Menu
              id="ic-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex items-center gap-[2px]"><i className="block h-5 w-1.5 rounded-[2px] bg-[#e10600]" /><i className="block h-1 w-3 bg-white" /><i className="block h-5 w-1.5 rounded-[2px] bg-[#e10600]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#0b0b0b]"
              panelClassName="bg-[#f1efe9] p-6 text-[#0b0b0b]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#0b0b0b] px-5 py-3 text-sm font-bold text-white"
              linkClassName="block border-b-[3px] border-[#0b0b0b] py-4 font-archivo-black text-4xl uppercase tracking-tight transition hover:text-[#e10600]"
              currentClassName="text-[#e10600]"
              bottom={<a href={tel} className="block rounded-full bg-[#e10600] py-4 text-center font-archivo-black text-white uppercase">Call 99300 11220</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b0b0b] text-white">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-6 text-5xl leading-[0.95] md:text-6xl`}>Three white<br />lights. <span className="text-[#ff3b30]">Every rep.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-white/45`}>The floor</p>
          <p className="mt-4 text-white/80">{info.address}</p>
          <p className="mt-2 text-white/80">5 am – 11 pm · 7 days</p>
          <a href={tel} className="mt-3 block text-white/80 hover:text-[#ff3b30]">99300 11220</a>
          <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#ff3b30]">{info.email}</a>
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
      <span aria-hidden className={`block h-2 ${knurl}`} />
      <p className={`${wrap} py-6 text-xs text-white/45`}>© 2026 {info.legalName} · Andheri East, Mumbai</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#0b0b0b] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`flex items-center gap-3 ${small} ${light ? "text-white/60" : "text-[#e10600]"}`}><span className="h-[3px] w-8 bg-current" />{kicker}</p>
      <h2 className={`${display} mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[0.95] ${light ? "text-white" : "text-[#0b0b0b]"}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-5xl"}>
          <p className={`ld-fade flex items-center gap-3 ${small} text-[#0b0b0b]/60`}><span className="size-2.5 rounded-full bg-[#e10600]" />{kicker}</p>
          <h1 className={`ld-up ${display} mt-5 ${photo ? "text-[clamp(2.6rem,5.6vw,5.6rem)]" : "text-[clamp(3rem,8vw,7.2rem)]"} leading-[0.9] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#0b0b0b]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[4px] border-[3px] border-[#0b0b0b]" className="grayscale-[0.4]" />
            <div className="absolute -bottom-6 -left-4 md:-left-8"><Lights size="size-8 md:size-10" label={false} /></div>
          </div>
        )}
      </div>
    </section>
  );
}

/** Training as numbered platforms. */
function Platforms({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids border-t-[3px] border-[#0b0b0b]">
      {list.map((s) => (
        <Link key={s.slug} href={to.service(s.slug)} className="group grid items-center gap-4 border-b-[3px] border-[#0b0b0b] py-6 transition hover:bg-[#0b0b0b] hover:text-white md:grid-cols-12 md:px-4">
          <span className={`${display} text-5xl text-[#e10600] md:col-span-1`}>{s.no}</span>
          <span className="md:col-span-4"><span className={`${display} block text-3xl md:text-4xl`}>{s.name}</span><span className={`${small} opacity-55`}>{s.lifts}</span></span>
          <span className="opacity-70 md:col-span-4">{s.line}</span>
          <span className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end"><span className="font-bold">{s.price}</span><span className="grid size-11 shrink-0 place-items-center rounded-full border-[3px] border-current transition group-hover:bg-[#e10600] group-hover:border-[#e10600]"><ArrowUpRight className="size-5" aria-hidden /></span></span>
        </Link>
      ))}
    </div>
  );
}

/** The meet entry form: book a free session. */
function Entry({ preset }: { preset?: string }) {
  return (
    <section id="entry" className="scroll-mt-28 bg-[#0b0b0b] py-20 text-white md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Book a free session" light>Step on the platform.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-white/70">A coach takes you through a squat, a bench and a deadlift, works out your starting weights, and answers every question. Free, with no obligation.</p>
          <div className="sv-up mt-10"><Lights /></div>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[4px] bg-[#f1efe9] text-[#0b0b0b]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-[#0b0b0b] px-6 py-4">
              <p className={`${display} text-2xl`}>Entry form</p>
              <p className={`${small} text-[#0b0b0b]/55`}>Ironclad · Andheri East</p>
            </div>
            <div className="p-6 md:p-8">
              <ContactForm
                fields={[
                  { name: "name", label: "Lifter's name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone (WhatsApp)", type: "tel", required: true, half: true },
                  { name: "goal", label: "Goal", type: "select", options: ["Get strong", "Compete in powerlifting", "Strongman", "Olympic lifting"], defaultValue: preset ?? "Get strong", half: true },
                  { name: "exp", label: "Lifting experience", type: "select", options: ["Never lifted", "Under 1 year", "1–3 years", "3+ years"], half: true },
                  { name: "message", label: "Injuries or anything we should know", type: "textarea", rows: 3 },
                ]}
                submitLabel="Submit entry"
                successTitle="Entry accepted."
                successMessage="A coach will WhatsApp you to pick a time. See you on the platform."
                labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#0b0b0b]/60"
                inputClassName="mt-1.5 w-full rounded-[4px] border-[3px] border-[#0b0b0b]/15 bg-white px-3 py-3 text-[#0b0b0b] outline-none transition focus:border-[#0b0b0b]"
                buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#e10600] px-6 py-4 font-archivo-black text-white uppercase transition hover:bg-[#0b0b0b]"
                successClassName="rounded-[4px] border-[3px] border-[#0b0b0b] p-8 text-center [&_h3]:font-archivo-black [&_h3]:text-3xl [&_h3]:uppercase"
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
      className="border-t-[3px] border-[#0b0b0b]"
      itemClassName="border-b-[3px] border-[#0b0b0b]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-5 font-archivo-black text-lg uppercase"
      answerClassName="pb-5 leading-relaxed text-[#0b0b0b]/70"
      icon={<Plus className="size-6 shrink-0 text-[#e10600] transition group-open:rotate-45" aria-hidden />}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-10 pb-16 md:pt-14`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade flex items-center gap-3 ${small} text-[#0b0b0b]/60`}><span className="size-2.5 rounded-full bg-[#e10600]" />Strength club · Andheri East · 5 am – 11 pm</p>
            <h1 className={`ld-up ${display} mt-5 text-[clamp(3.6rem,10vw,9rem)] leading-[0.86]`} style={d(0.08)}>Strong is<br />a <span className="text-[#e10600]">skill.</span></h1>
            <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#0b0b0b]/70" style={d(0.2)}>Powerlifting, strongman and Olympic lifting on 24 platforms, with calibrated plates and coaches who&apos;ve competed. No mirrors-and-selfies culture.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#entry`} className="inline-flex items-center gap-2 rounded-full bg-[#e10600] px-7 py-4 font-archivo-black text-white uppercase transition hover:bg-[#0b0b0b]">Book a free session <ArrowRight className="size-5" aria-hidden /></Link>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-[3px] border-[#0b0b0b] px-7 py-4 font-archivo-black uppercase transition hover:bg-[#0b0b0b] hover:text-white">Training</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-5" style={d(0.15)}>
            <div className="relative">
              <Photo photo={p.hero} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[4px] border-[3px] border-[#0b0b0b]" className="grayscale-[0.4]" />
              <div className="absolute inset-x-0 -bottom-10 flex justify-center"><Lights size="size-12 md:size-14" label={false} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${wrap} pt-10 pb-20`}>
        <dl className="sv-kids grid grid-cols-2 border-y-[3px] border-[#0b0b0b] md:grid-cols-4">
          {[["24", "Lifting platforms"], ["9,000 kg", "Calibrated plates"], ["31", "Members on a podium"], ["5 am", "Doors open, 7 days"]].map(([v, k], i) => (
            <div key={k} className={`py-6 md:px-6 ${i ? "md:border-l-[3px] md:border-[#0b0b0b]" : ""}`}><dt className="sr-only">{k}</dt><dd className={`${display} text-5xl md:text-6xl`}>{v}</dd><dd className={`mt-2 ${small} text-[#0b0b0b]/55`}>{k}</dd></div>
          ))}
        </dl>
      </section>

      <section className={`${wrap} pb-20 md:pb-28`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading kicker="Training">Pick your platform.</Heading>
          <Link href={to.services} className="sv-up inline-flex items-center gap-2 font-archivo-black text-[#e10600] uppercase">All training <ArrowRight className="size-5" aria-hidden /></Link>
        </div>
        <div className="mt-12"><Platforms /></div>
      </section>

      <section className="bg-[#e4e1d8] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading kicker="Calibrated plates">Load the bar.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#0b0b0b]/70">Federation-spec bars and calibrated competition plates, accurate to within 10 grams. Pick a weight and see how it loads.</p>
          </div>
          <div className="sv-up lg:col-span-8"><Loader /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="The board">Club records.</Heading>
        <p className="sv-up mt-4 max-w-xl text-lg text-[#0b0b0b]/70">Set on our calibrated platforms, judged by two coaches. Updated every meet day.</p>
        <div className="mt-12"><Board /></div>
      </section>

      <section className="bg-[#e4e1d8] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Membership">Three attempts. Pick one.</Heading>
          <div className="mt-14"><Attempts /></div>
          <p className="sv-up mt-8 text-[#0b0b0b]/65">Every plan starts with three free coached sessions. Pause for up to 60 days a year, free.</p>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><Heading kicker="Meet calendar">Next on the platform.</Heading></div>
          <ol className="sv-kids lg:col-span-7">
            {meets.map(([date, t, x]) => (
              <li key={date} className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-[#0b0b0b] py-5 first:border-t-[3px]">
                <span><span className={`${small} text-[#e10600]`}>{date}</span><span className={`${display} mt-1 block text-2xl`}>{t}</span></span>
                <span className="text-[#0b0b0b]/65">{x}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Entry />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The club" title={<>Built for lifters, <span className="text-[#e10600]">by lifters.</span></>} intro="Ironclad is 8,500 square feet of rubber and steel in Andheri East. No mirrors-and-selfies culture, no loud sales pitch: just platforms, calibrated plates, chalk, and coaches who have competed and still do." photo={p.about} />

      <section className="bg-[#e4e1d8] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Club rules">Read the wall.</Heading>
          <ol className="sv-kids mt-14 grid gap-px overflow-clip rounded-[4px] border-[3px] border-[#0b0b0b] bg-[#0b0b0b] md:grid-cols-2 lg:grid-cols-4">
            {[["Load it, unload it", "Plates back on the tree after every set."], ["Chalk is welcome", "Use the bowl, not the floor."], ["Spot, don't coach", "Unless they asked. Then coach."], ["Everyone started at the bar", "Nobody judges the weight. Only the depth."]].map(([t, x], i) => (
              <li key={t} className="bg-[#f1efe9] p-6">
                <span className={`${display} text-5xl text-[#e10600]`}>{String(i + 1).padStart(2, "0")}</span>
                <p className={`${display} mt-3 text-2xl leading-tight`}>{t}</p>
                <p className="mt-3 text-[#0b0b0b]/70">{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Coaches">In your corner.</Heading>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {team.map((m, i) => (
            <div key={m.n} className={`sv-up ${i ? "md:mt-16" : ""}`}>
              <Photo photo={m.photo} sizes="(min-width:768px) 45vw, 90vw" frameClassName="aspect-[4/5] rounded-[4px] border-[3px] border-[#0b0b0b]" className="grayscale-[0.4]" />
              <div className="mt-5 flex items-end justify-between gap-4 border-b-[3px] border-[#0b0b0b] pb-4">
                <div><p className={`${display} text-3xl`}>{m.n}</p><p className="text-[#0b0b0b]/65">{m.r}</p></div>
                <span aria-hidden className="flex gap-1.5">{[0, 1, 2].map((k) => <span key={k} className="size-3.5 rounded-full bg-[#0b0b0b]" />)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0b0b0b] py-20 text-white md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The floor" light>8,500 sq ft of rubber and steel.</Heading>
            <ul className="sv-kids mt-10 space-y-3">
              {["24 lifting platforms", "9,000 kg of calibrated plates", "Combo racks and competition benches", "Atlas stones, yokes, logs and sleds", "Deadlift jacks, belts, wraps and chalk"].map((x) => <li key={x} className="flex items-center gap-4 border-b border-white/15 pb-3 text-lg"><span aria-hidden className="size-3 rounded-full bg-white shadow-[0_0_10px_#fff]" />{x}</li>)}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            {[p.gallery[0], p.gallery[5], p.gallery[3], p.s.boxing].map((ph, i) => (
              <div key={ph.src} className={`sv-up ${i % 2 ? "translate-y-8" : ""}`}><Photo photo={ph} sizes="(min-width:1024px) 28vw, 45vw" frameClassName="aspect-[4/5] rounded-[4px]" className="grayscale" /></div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-24 md:py-32`}>
        <Heading kicker="The board">Club records.</Heading>
        <div className="mt-12"><Board /></div>
      </section>

      <Entry />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Training" title={<>Five ways <span className="text-[#e10600]">to get strong.</span></>} intro="Every member starts with three free coached sessions on the squat, bench and deadlift. After that, pick a platform." />
      <section className={`${wrap} pb-20`}><Platforms /></section>
      <section className="bg-[#e4e1d8] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="On the platform">Load the bar.</Heading></div>
          <div className="sv-up lg:col-span-8"><Loader /></div>
        </div>
      </section>
      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="Membership">Three attempts. Pick one.</Heading>
        <div className="mt-14"><Attempts /></div>
      </section>
      <Entry />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.no} · ${s.lifts} · ${s.price}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#entry`} className="inline-flex items-center gap-2 rounded-full bg-[#e10600] px-7 py-4 font-archivo-black text-white uppercase transition hover:bg-[#0b0b0b]">Book a free session <ArrowRight className="size-5" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-[3px] border-[#0b0b0b] px-7 py-4 font-archivo-black uppercase transition hover:bg-[#0b0b0b] hover:text-white">All training</Link>
        </div>
      </Cover>

      <section className="bg-[#e4e1d8] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Programme sheet">What a block looks like.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#0b0b0b]/70">A sample of how your coach structures the work. Your own sheet is written from your numbers.</p>
          </div>
          <div className="lg:col-span-7"><Sheet rows={s.block} title={s.name} /></div>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <Heading kicker="What you get">On the platform.</Heading>
        <ul className="sv-kids mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.gets.map((x, i) => (
            <li key={x} className="flex items-start gap-4 rounded-[4px] border-[3px] border-[#0b0b0b] bg-white p-5">
              <span className={`${display} text-2xl text-[#e10600]`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="pt-1 font-semibold">{x}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#0b0b0b] py-20 text-white md:py-24">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <div className="sv-up flex justify-center"><Lights label={false} /></div>
          <div>
            <p className={`${small} text-white/55`}>Our standard</p>
            <p className={`${display} mt-3 text-4xl leading-tight md:text-5xl`}>Every rep judged like it&apos;s on a meet platform.</p>
            <p className="mt-4 text-white/70">Depth, lockout and control. Your coach calls it like a referee would, so meet day holds no surprises.</p>
          </div>
        </div>
      </section>

      <section className={`${wrap} grid gap-12 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-4"><Heading kicker="Questions">No fluff answers.</Heading></div>
        <div className="lg:col-span-8"><Questions name={`ic-${s.slug}`} items={s.faq} /></div>
      </section>

      <section className="bg-[#e4e1d8] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Other platforms">Keep training.</Heading>
          <div className="mt-12"><Platforms list={others} /></div>
        </div>
      </section>

      <Entry preset={["powerlifting", "strongman", "olympic-lifting"].includes(s.slug) ? { powerlifting: "Compete in powerlifting", strongman: "Strongman", "olympic-lifting": "Olympic lifting" }[s.slug] : undefined} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Free session" title={<>Marol, <span className="text-[#e10600]">Andheri East.</span></>} intro="Book a free coached session, drop in any day from 5 am to 11 pm, or WhatsApp us your questions." photo={p.gallery[3]} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-px overflow-clip rounded-[4px] border-[3px] border-[#0b0b0b] bg-[#0b0b0b] md:grid-cols-3">
          <div className="bg-[#f1efe9] p-6"><p className={`${small} text-[#0b0b0b]/55`}>Address</p><p className="mt-3 text-lg">{info.address}</p></div>
          <div className="bg-white p-6"><p className={`${small} text-[#0b0b0b]/55`}>Call or WhatsApp</p><a href={tel} className={`${display} mt-3 block text-4xl`}>99300 11220</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#0b0b0b]/70">{info.email}</a></div>
          <div className="bg-[#0b0b0b] p-6 text-white"><p className={`${small} text-white/55`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-white/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Entry />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>No fluff <span className="text-[#e10600]">answers.</span></>} intro="About starting out, memberships, and competing for the club." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="sv-up flex gap-2" aria-hidden>{[0, 1, 2].map((k) => <span key={k} className={`size-5 rounded-full ${k <= gi ? "bg-[#0b0b0b]" : "border-[3px] border-[#0b0b0b]/25"}`} />)}</span>
                <h2 className={`sv-up ${display} mt-4 text-4xl`}>{group}</h2>
              </div>
              <div className="lg:col-span-8"><Questions name={`ic-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Entry />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your membership, your health and training records, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[4px] border-[3px] border-[#0b0b0b] bg-white p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[4px] bg-[#f1efe9] p-5 border-[3px] border-[#0b0b0b]",
              tocTitle: `${small} text-[#0b0b0b]/55`,
              tocLink: "text-sm text-[#0b0b0b]/75 hover:text-[#e10600] [&>span]:font-archivo-black [&>span]:text-[#e10600]",
              section: "border-t-[3px] border-[#0b0b0b]/10 py-8 first:border-0 first:pt-0",
              h2: "font-archivo-black text-2xl uppercase md:text-3xl",
              num: "mr-3 text-[#e10600]",
              p: "mt-4 leading-relaxed text-[#0b0b0b]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#0b0b0b]/75 before:mt-1.5 before:size-3 before:shrink-0 before:rounded-full before:bg-[#e10600] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#e10600]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#e10600]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
