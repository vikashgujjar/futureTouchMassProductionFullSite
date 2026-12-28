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
import { faq, info, links, menu, p, people, services, to, woods, words, type Service } from "./data";

/*
 * Ember & Oak, the website: "The Woodpile & the Ticket Rail". The landing page is a dark, smoky room with flames;
 * the website is the kitchen in daylight, ash-pale and busy: the home page is a stacked woodpile with a firebox
 * glowing at its heart while a thermometer climbs to 800°C; tonight's menu and every service hang as kitchen order
 * tickets on a steel rail; the three woods are cut log rounds; and booking a table is writing a ticket.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const cond = "font-barlow-condensed uppercase";
const small = "text-[11px] font-bold tracking-[0.26em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Kitchen pieces ───────────────────────── */

/** The end of a cut log, with growth rings. */
function Log({ size, tone = 0 }: { size: string; tone?: number }) {
  return <span aria-hidden className={`eo-log block shrink-0 rounded-full ${size}`} style={{ "--t": ["#b98552", "#a26f42", "#c9975f", "#8f5f37"][tone % 4] } as CSSProperties} />;
}

/** The home page's hero: a woodpile with a glowing firebox and a climbing thermometer. */
function Woodpile() {
  const rows = [7, 6, 7, 6, 7];
  return (
    <div className="relative mx-auto w-full max-w-lg" role="img" aria-label="A stacked woodpile with a fire glowing in the firebox at its centre; a thermometer reads 800 degrees">
      <div className="relative overflow-clip rounded-[10px] bg-[#2a211b] p-3 pb-4 shadow-[0_40px_60px_-30px_rgb(28_23_19/0.8)]">
        {rows.map((n, r) => (
          <div key={r} className={`flex justify-center gap-1 ${r ? "-mt-1.5" : ""}`}>
            {Array.from({ length: n }, (_, i) => <Log key={i} size="size-[clamp(2.6rem,9vw,4.2rem)]" tone={i + r} />)}
          </div>
        ))}
        <div className="absolute top-1/2 left-1/2 grid h-[38%] w-[44%] -translate-x-1/2 -translate-y-1/2 place-items-end overflow-clip rounded-t-[999px] border-4 border-[#14100d] bg-[#14100d]">
          <span className="eo-flame absolute inset-x-[8%] bottom-0 h-[92%] rounded-t-[50%] bg-[radial-gradient(ellipse_at_50%_100%,#fff3c4_0%,#ffb347_25%,#e2582b_55%,transparent_75%)]" />
          <span className="eo-flame absolute inset-x-[24%] bottom-0 h-[70%] rounded-t-[50%] bg-[radial-gradient(ellipse_at_50%_100%,#fffbe6_0%,#ffd27a_35%,transparent_70%)] [animation-delay:-.6s]" />
          <span className="relative mb-1 flex w-full justify-center gap-1">{[0, 1, 2].map((k) => <span key={k} className="h-2.5 w-[28%] rounded-full bg-[#3b2414] shadow-[0_-2px_8px_#e2582b]" />)}</span>
        </div>
      </div>
      <div className="absolute -right-3 -bottom-6 flex items-end gap-3 rounded-[8px] bg-[#f1ece4] p-3 shadow-[0_20px_30px_-16px_rgb(0_0_0/0.5)] md:-right-8">
        <div className="relative h-24 w-3 overflow-clip rounded-full bg-[#1c1713]/10"><span className="eo-mercury absolute inset-x-0 bottom-0 rounded-full bg-[#e2582b]" /></div>
        <div>
          <p className={`${small} text-[9px] text-[#1c1713]/55`}>Hearth, full service</p>
          <p className={`${cond} text-5xl leading-none font-extrabold text-[#e2582b]`}><span className="eo-temp" />°C</p>
        </div>
      </div>
    </div>
  );
}

/** A kitchen order ticket. */
function Ticket({ no, title, children, className = "", style }: { no: string; title: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`relative bg-[#fffdf8] px-5 pt-7 pb-6 font-mono text-[13px] text-[#1c1713] shadow-[0_18px_24px_-18px_rgb(28_23_19/0.6)] ${className}`} style={style}>
      <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-10 -translate-x-1/2 rounded-b-[4px] bg-[linear-gradient(180deg,#c8ccd0,#8d9399)] shadow" />
      <div className="flex items-baseline justify-between border-b border-dashed border-[#1c1713]/30 pb-2"><span className="font-bold">{no}</span><span className="text-[#1c1713]/55">KOT</span></div>
      <p className={`${cond} mt-3 text-[1.7rem] leading-none font-extrabold tracking-tight`}>{title}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

/** The steel rail the tickets hang from. */
function Rail({ children }: { children: ReactNode }) {
  return (
    <div className="relative pt-3">
      <span aria-hidden className="absolute inset-x-0 top-3 hidden h-3 rounded-full bg-[linear-gradient(180deg,#e3e6e9,#8d9399)] shadow-[0_4px_6px_rgb(0_0_0/0.2)] md:block" />
      <div className="sv-kids relative grid gap-8 pt-2 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </div>
  );
}

const tilt = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]", "rotate-[1.5deg]", "-rotate-[1.5deg]"];

/** Tonight's menu, as three tickets on the rail. */
function MenuRail() {
  return (
    <Rail>
      {menu.map(([course, dishes], i) => (
        <Ticket key={course} no={`0${i + 1}`} title={course} className={tilt[i]}>
          <ul className="space-y-3">
            {dishes.map(([n, x, pr]) => (
              <li key={n}><div className="flex justify-between gap-3 font-bold"><span>{n}</span><span>{pr}</span></div>{x && <div className="text-[#1c1713]/60">{x}</div>}</li>
            ))}
          </ul>
          <p className="mt-4 border-t border-dashed border-[#1c1713]/30 pt-2 text-[#e2582b]">** FIRE ON CALL **</p>
        </Ticket>
      ))}
    </Rail>
  );
}

/** Every service as a ticket with its photo clipped on. */
function ServiceRail({ list = services }: { list?: Service[] }) {
  return (
    <Rail>
      {list.map((s, i) => (
        <Link key={s.slug} href={to.service(s.slug)} className={`group block transition hover:-translate-y-1 hover:rotate-0 ${tilt[i % 5]}`}>
          <Ticket no={s.ticket} title={s.name}>
            <div className="overflow-clip"><Photo photo={s.photo} sizes="(min-width:1024px) 28vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" /></div>
            <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#1c1713]/75">{s.line}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[#e2582b]">Fire it <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
          </Ticket>
        </Link>
      ))}
    </Rail>
  );
}

/** The three woods, as cut rounds. */
function Woods() {
  return (
    <ul className="sv-kids grid gap-10 md:grid-cols-3">
      {woods.map(([n, x, heat], i) => (
        <li key={n} className="text-center">
          <div className="mx-auto w-40"><Log size="size-40" tone={i * 2} /></div>
          <p className={`${cond} mt-5 text-4xl font-extrabold`}>{n}</p>
          <p className={`${small} mt-1 text-[#e2582b]`}>{heat} heat</p>
          <p className="mx-auto mt-3 max-w-xs text-[#1c1713]/70">{x}</p>
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Ember & Oak, home">
      <span aria-hidden className="relative grid size-10 place-items-center rounded-full bg-[#1c1713]"><span className="eo-flame block h-5 w-3.5 rounded-t-full bg-[radial-gradient(ellipse_at_50%_100%,#fff3c4,#e2582b_70%)]" /></span>
      <span className={`${cond} text-[30px] leading-none font-extrabold tracking-tight ${light ? "text-[#f1ece4]" : ""}`}>Ember <span className="text-[#e2582b]">&amp;</span> Oak</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#1c1713]/[calc(0.06+var(--sh)*0.1)] bg-[rgb(241_236_228/calc(0.84+var(--sh)*0.14))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${cond} py-2 text-xl font-bold tracking-wide transition ${l.key === active ? "text-[#e2582b]" : "text-[#1c1713]/65 hover:text-[#1c1713]"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#book`} aria-current={active === "contact" ? "page" : undefined} className={`${cond} hidden items-center gap-2 rounded-[4px] bg-[#e2582b] px-5 py-2.5 text-xl font-bold text-white transition hover:bg-[#1c1713] sm:inline-flex`}>Book a table</Link>
            <Menu
              id="eo-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="eo-flame block h-6 w-4 rounded-t-full bg-[radial-gradient(ellipse_at_50%_100%,#fff3c4,#e2582b_70%)]" aria-hidden />}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#1c1713]"
              panelClassName="bg-[#f1ece4] p-6 text-[#1c1713]"
              top={<Logo />}
              closeClassName="rounded-[4px] bg-[#1c1713] px-5 py-3 text-sm font-bold text-[#f1ece4]"
              linkClassName="block border-b border-[#1c1713]/15 py-3 font-barlow-condensed text-5xl font-extrabold uppercase transition hover:text-[#e2582b]"
              currentClassName="text-[#e2582b]"
              bottom={<a href={tel} className="block rounded-[4px] bg-[#e2582b] py-4 text-center font-bold text-white">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1c1713] text-[#f1ece4]">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${cond} mt-8 text-[clamp(2.8rem,6vw,5rem)] leading-[0.9] font-extrabold`}>48 seats.<br /><span className="text-[#e2582b]">One fire.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#e2582b]`}>Find the smoke</p>
          <p className="mt-4 text-[#f1ece4]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f1ece4]/80 hover:text-[#e2582b]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f1ece4]/80 hover:text-[#e2582b]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#e2582b]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f1ece4]/75 transition hover:text-[#e2582b]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f1ece4]/12 py-6 text-xs text-[#f1ece4]/50`}>© 2026 {info.legalName} · Bandra West, Mumbai · Cooked on wood and charcoal.</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-[4px] focus:bg-[#e2582b] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} text-[#e2582b]`}>{kicker}</p>
      <h2 className={`${cond} mt-3 text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[0.9] font-extrabold tracking-tight ${light ? "text-[#f1ece4]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#e2582b]`}>{kicker}</p>
          <h1 className={`ld-blur ${cond} mt-4 text-[clamp(3.4rem,9vw,8rem)] leading-[0.86] font-extrabold tracking-tight break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#1c1713]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <Ticket no="PASS" title="On the pass" className="rotate-2"><div className="overflow-clip"><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" /></div></Ticket>
          </div>
        )}
      </div>
    </section>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="book" className="scroll-mt-28 bg-[#1c1713] py-20 text-[#f1ece4] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Reservations" light>Pull up a chair by the fire.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f1ece4]/75">Tables for up to six book here. Hearth-counter stools are released at 4 pm daily; the bar is walk-in. We confirm by SMS within the hour.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[#f1ece4]/12 pb-2"><dt className="text-[#f1ece4]/65">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <Ticket no="NEW" title="Table for…" className="-rotate-1 md:px-10 md:pb-10">
            <div className="mt-4 font-sans">
              <ContactForm
                fields={[
                  { name: "name", label: "Name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                  { name: "date", label: "Date", type: "date", required: true, half: true },
                  { name: "time", label: "Time", type: "select", options: ["7:00 pm", "7:30 pm", "8:00 pm", "8:30 pm", "9:00 pm", "9:30 pm", "10:00 pm", "10:30 pm"], half: true },
                  { name: "guests", label: "Guests", type: "select", options: ["2", "3", "4", "5", "6", "7–10 (call us)"], half: true },
                  { name: "for", label: "Booking for", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                  { name: "notes", label: "Allergies or occasion", type: "textarea", rows: 2 },
                ]}
                submitLabel="Send the ticket"
                successTitle="Ticket's on the rail."
                successMessage="We'll confirm by SMS within the hour."
                labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1c1713]/55"
                inputClassName="mt-1.5 w-full border-0 border-b-2 border-dashed border-[#1c1713]/25 bg-transparent px-0 py-2.5 font-mono outline-none transition focus:border-solid focus:border-[#e2582b]"
                buttonClassName="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#e2582b] px-6 py-4 font-barlow-condensed text-2xl font-extrabold text-white uppercase transition hover:bg-[#1c1713]"
                successClassName="p-8 text-center [&_h3]:font-barlow-condensed [&_h3]:text-5xl [&_h3]:font-extrabold [&_h3]:uppercase"
              />
            </div>
          </Ticket>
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
      itemClassName="rounded-[6px] bg-[#fffdf8] shadow-[0_10px_20px_-16px_rgb(28_23_19/0.5)]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-barlow-condensed text-2xl font-bold uppercase"
      answerClassName="px-5 pb-5 leading-relaxed text-[#1c1713]/75"
      icon={<span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e2582b] text-lg font-bold text-white transition group-open:rotate-45">+</span>}
    />
  );
}

function People() {
  return (
    <div className="grid gap-10 sm:grid-cols-2">
      {people.map(([n, r, ph], i) => (
        <figure key={n} className={`sv-up ${i ? "sm:mt-16" : ""}`}>
          <div className="overflow-clip rounded-[6px]"><Photo photo={ph} sizes="(min-width:640px) 40vw, 90vw" frameClassName="aspect-[4/5]" /></div>
          <figcaption className="mt-4"><span className={`${cond} block text-4xl font-extrabold`}>{n}</span><span className={`${small} text-[#e2582b]`}>{r}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-24 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#e2582b]`}>Live fire · Bandra West, Mumbai</p>
            <h1 className={`ld-blur ${cond} mt-4 text-[clamp(4rem,11vw,9.5rem)] leading-[0.84] font-extrabold tracking-tight`} style={d(0.08)}>No gas.<br />No shortcuts.<br /><span className="text-[#e2582b]">Just fire.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#1c1713]/75" style={d(0.2)}>Everything at Ember &amp; Oak is cooked on wood and charcoal: oak for the 14-hour lamb, mango wood for the fish, coconut husk for the flatbreads. Dinner Tuesday to Sunday, from 7 pm.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#book`} className={`${cond} inline-flex items-center gap-2 rounded-[4px] bg-[#e2582b] px-7 py-3.5 text-2xl font-bold text-white transition hover:bg-[#1c1713]`}>Book a table <ArrowRight className="size-5" aria-hidden /></Link>
              <Link href={to.services} className={`${cond} inline-flex items-center gap-2 rounded-[4px] border-2 border-[#1c1713] px-7 py-3.5 text-2xl font-bold transition hover:bg-[#1c1713] hover:text-[#f1ece4]`}>Tonight&apos;s menu</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.1)}><Woodpile /></div>
        </div>
      </section>

      <section className="bg-[#e6ded2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the rail tonight">The menu.</Heading>
          <div className="mt-14"><MenuRail /></div>
          <p className="sv-up mt-8 text-[#1c1713]/60">It changes with the market. Tell us about allergies when you book.</p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="What we burn" center>Three woods, one fire.</Heading>
          <div className="mt-16"><Woods /></div>
        </div>
      </section>

      <section className="bg-[#e6ded2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Ways to eat">Five tickets.</Heading>
          <div className="mt-14"><ServiceRail /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Off the pass">What guests say.</Heading>
            <div className="mt-10 space-y-8">
              {words.map(([q, who]) => <figure key={who} className="sv-up border-l-4 border-[#e2582b] pl-5"><blockquote className={`${cond} text-3xl leading-tight font-bold`}>&ldquo;{q}&rdquo;</blockquote><figcaption className={`${small} mt-3 text-[#1c1713]/55`}>{who}</figcaption></figure>)}
            </div>
          </div>
          <div className="lg:col-span-7"><People /></div>
        </div>
      </section>

      <Book />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The fire" title={<>The hearth is <span className="text-[#e2582b]">the whole kitchen.</span></>} intro="There's no gas line at Ember & Oak. One hearth, fed with oak, mango wood and coconut husk, cooks every plate, from the sourdough at 5 pm to the last marshmallow tart at midnight. At full service its heart runs at about 800°C." photo={p.tall} />
      <section className="bg-[#e6ded2] py-20 md:py-28">
        <div className={wrap}>
          <ul className="sv-kids grid gap-5 md:grid-cols-3">
            {[["14 hrs", "our lamb shoulder spends over smouldering oak"], ["800°C", "the heart of the hearth at full service"], ["0", "gas burners in the kitchen"]].map(([b, t]) => (
              <li key={t} className="rounded-[6px] bg-[#fffdf8] p-8"><p className={`${cond} text-7xl font-extrabold text-[#e2582b]`}>{b}</p><p className="mt-2 text-[#1c1713]/70">{t}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="What we burn" center>Three woods, one fire.</Heading>
          <div className="mt-16"><Woods /></div>
        </div>
      </section>
      <section className="bg-[#e6ded2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The team">Who keeps the fire.</Heading>
          <div className="mt-14"><People /></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Tonight" title={<>Five ways <span className="text-[#e2582b]">to eat.</span></>} intro="Dinner at a table, eight stools at the hearth, big cuts for sharing, the smoke bar, or the whole room to yourselves." />
      <section className={`${wrap} pb-24`}><ServiceRail /></section>
      <section className="bg-[#e6ded2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the rail tonight">The menu.</Heading>
          <div className="mt-14"><MenuRail /></div>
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
      <Cover kicker={`Ticket ${s.ticket}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9" style={d(0.3)}>
          <Link href={`${to.contact}#book`} className={`${cond} inline-flex items-center gap-2 rounded-[4px] bg-[#e2582b] px-7 py-3.5 text-2xl font-bold text-white transition hover:bg-[#1c1713]`}>Book it <ArrowRight className="size-5" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#e6ded2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the ticket">The details.</Heading>
          <dl className="sv-kids mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="rounded-[6px] bg-[#fffdf8] p-6"><dt className={`${small} text-[#e2582b]`}>{k}</dt><dd className={`${cond} mt-2 text-4xl leading-none font-extrabold`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      {s.slug === "dinner" || s.slug === "large-format" ? (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="On the rail tonight">The menu.</Heading>
            <div className="mt-14"><MenuRail /></div>
          </div>
        </section>
      ) : (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="What we burn" center>Three woods, one fire.</Heading>
            <div className="mt-16"><Woods /></div>
          </div>
        </section>
      )}
      <section className="bg-[#e6ded2] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">Good to know.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`eo-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Ways to eat">More tickets.</Heading>
          <div className="mt-14"><ServiceRail list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Book preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Find the smoke" title={<>22 Chapel Road, <span className="text-[#e2582b]">Bandra.</span></>} intro="Follow the woodsmoke. Book a table below, call for groups of seven or more, or try your luck for the hearth counter after 4 pm." photo={p.s.interior} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[6px] bg-[#fffdf8] p-7"><p className={`${small} text-[#e2582b]`}>Address</p><p className={`${cond} mt-3 text-3xl font-extrabold`}>{info.address}</p></div>
          <div className="rounded-[6px] bg-[#e2582b] p-7 text-white"><p className={`${small} text-white/75`}>Call or write</p><a href={tel} className={`${cond} mt-3 block text-4xl font-extrabold`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-white/85">{info.email}</a></div>
          <div className="rounded-[6px] bg-[#fffdf8] p-7"><p className={`${small} text-[#e2582b]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#1c1713]/55">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Before you <span className="text-[#e2582b]">come.</span></>} intro="About booking, food and allergies, and what to expect on the night." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><Log size="size-14" tone={gi} /><h2 className={`sv-up ${cond} mt-4 text-5xl font-extrabold`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`eo-faq-${gi}`} items={items} /></div>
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
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles reservations, allergies, orders and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[6px] bg-[#fffdf8] p-6 shadow-[0_20px_40px_-30px_rgb(28_23_19/0.5)] md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[6px] bg-[#e6ded2] p-5",
              tocTitle: `${small} text-[#e2582b]`,
              tocLink: "text-sm text-[#1c1713]/75 hover:text-[#e2582b]",
              section: "border-t border-dashed border-[#1c1713]/20 py-8 first:border-0 first:pt-0",
              h2: "font-barlow-condensed text-4xl font-extrabold uppercase",
              num: "mr-3 text-[#e2582b]",
              p: "mt-4 leading-relaxed text-[#1c1713]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#1c1713]/80 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#e2582b] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#e2582b]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#e2582b]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
