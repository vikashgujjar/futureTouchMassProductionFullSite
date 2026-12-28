import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { extras, info, issues, letters, links, p, reviews, rules, services, team, to, type Service } from "./data";

/*
 * Maison Velour, the website: "The Couture House". Ivory paper, ink and antique gold, Bodoni set very large, and the
 * rhythm of a fashion house's lookbook: contact sheets, a menu that opens photographs, cards that pile up.
 * (Its landing page is the black "Editorial Noir" magazine; the website deliberately reads as daylight.)
 */

const ink = "#141210";
const kicker = "text-[11px] font-semibold tracking-[0.32em] uppercase";
const gold = "text-[#8a6a3c]";
const wrap = "mx-auto max-w-[1440px] px-6 md:px-12";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Frame ───────────────────────── */

function TopBar() {
  return (
    <div className="bg-[#141210] text-[#f6f1e9]/80">
      <div className={`${wrap} flex h-9 items-center justify-between gap-6 text-[10px] tracking-[0.28em] uppercase`}>
        <span>Khan Market · New Delhi</span>
        <span className="max-sm:hidden">Tuesday – Sunday · 10:00 – 20:00</span>
        <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="transition hover:text-[#d9b97f]">
          {info.phone}
        </a>
      </div>
    </div>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh border-b border-[rgb(20_18_16/calc(var(--sh)*0.12))] bg-[rgb(246_241_233/calc(var(--sh)*0.9))] backdrop-blur-[calc(var(--sh)*14px)]">
      <div className={`${wrap} grid h-20 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]`}>
        <nav aria-label="Main" className="hidden gap-9 lg:flex">
          {links.slice(0, 2).map((l) => (
            <NavLink key={l.key} l={l} active={active} />
          ))}
        </nav>
        <Link href={to.home} className="flex flex-col items-start leading-none lg:col-start-2 lg:items-center" aria-label="Maison Velour, home">
          <span className="origin-left scale-[calc(1.12-var(--sh)*0.12)] font-bodoni text-[20px] tracking-[0.14em] whitespace-nowrap uppercase md:text-[30px] md:tracking-[0.2em] lg:origin-center">
            Maison <em className="font-normal">Velour</em>
          </span>
          <span className={`mt-1.5 text-[9px] tracking-[0.5em] uppercase opacity-[calc(1-var(--sh))] ${gold}`}>Hair · Colour · Bridal</span>
        </Link>
        <div className="flex items-center justify-end gap-9">
          <nav aria-label="More" className="hidden gap-9 lg:flex">
            {links.slice(2).map((l) => (
              <NavLink key={l.key} l={l} active={active} />
            ))}
          </nav>
          <Link href={to.contact} className="hidden rounded-full bg-[#141210] px-6 py-3 text-[11px] font-semibold tracking-[0.25em] text-[#f6f1e9] uppercase transition hover:bg-[#8a6a3c] lg:inline-block">
            Reserve
          </Link>
          <Menu
            id="mv-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<span className="text-[11px] font-semibold tracking-[0.3em] uppercase">Menu</span>}
            buttonClassName="lg:hidden rounded-full border border-[#141210]/25 px-4 py-2.5"
            panelClassName="bg-[#141210] text-[#f6f1e9] p-6"
            top={<span className="font-bodoni text-xl tracking-[0.2em] uppercase">Maison Velour</span>}
            closeClassName="rounded-full border border-[#f6f1e9]/30 px-4 py-2.5 text-[11px] tracking-[0.3em] uppercase"
            linkClassName="block border-b border-[#f6f1e9]/10 py-4 font-bodoni text-5xl italic transition hover:text-[#d9b97f]"
            currentClassName="text-[#d9b97f]"
            bottom={
              <div className="space-y-1 text-sm text-[#f6f1e9]/70">
                <p>{info.address}</p>
                <p>{info.phone}</p>
              </div>
            }
          />
        </div>
      </div>
    </header>
  );
}

function NavLink({ l, active }: { l: (typeof links)[number]; active: string }) {
  const on = l.key === active;
  return (
    <Link
      href={l.href}
      aria-current={on ? "page" : undefined}
      className={`group relative text-[11px] font-semibold tracking-[0.28em] uppercase ${on ? gold : ""}`}
    >
      {l.label}
      <span className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
    </Link>
  );
}

function Footer() {
  return (
    <footer className="bg-[#141210] text-[#f6f1e9]">
      <div className={`${wrap} pt-24`}>
        <div className="grid gap-14 border-b border-[#f6f1e9]/15 pb-16 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className={`${kicker} text-[#d9b97f]`}>Visit</p>
            <p className="mt-5 max-w-56 leading-relaxed text-[#f6f1e9]/75">{info.address}</p>
          </div>
          <div>
            <p className={`${kicker} text-[#d9b97f]`}>Hours</p>
            <dl className="mt-5 space-y-2 text-[#f6f1e9]/75">
              {info.hours.map(([day, time]) => (
                <div key={day}>
                  <dt>{day}</dt>
                  <dd className="text-[#f6f1e9]">{time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className={`${kicker} text-[#d9b97f]`}>Concierge</p>
            <p className="mt-5 space-y-2 text-[#f6f1e9]/75">
              <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="block hover:text-[#d9b97f]">{info.phone}</a>
              <a href={`mailto:${info.email}`} className="block hover:text-[#d9b97f]">{info.email}</a>
            </p>
          </div>
          <nav aria-label="Footer">
            <p className={`${kicker} text-[#d9b97f]`}>The house</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-[#f6f1e9]/75">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#d9b97f]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p aria-hidden className="sv-up -mb-[0.18em] pt-10 text-center font-bodoni text-[14.2vw] leading-none tracking-[-0.02em] whitespace-nowrap">
          Maison <em>Velour</em>
        </p>
      </div>
      <div className="border-t border-[#f6f1e9]/15">
        <div className={`${wrap} flex flex-wrap justify-between gap-4 py-6 text-xs text-[#f6f1e9]/55`}>
          <p>© 2026 {info.legalName}. All rights reserved.</p>
          <p>Photography via Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#141210] focus:px-4 focus:py-2 focus:text-[#f6f1e9]">
        Skip to content
      </a>
      <TopBar />
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

/** Title block of an inner page: folio number, huge title with an italic second line, and an optional wide photo. */
function Cover({ folio, title, italic, intro, photo }: { folio: string; title: string; italic: string; intro: string; photo?: PhotoData }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className="flex items-center gap-4">
        <span className={`ld-fade ${kicker} ${gold}`}>{folio}</span>
        <span className="ld-clip-x h-px flex-1 bg-[#141210]/20" />
      </div>
      <h1 className="mt-10 font-bodoni text-[clamp(3rem,10vw,10rem)] leading-[0.86] tracking-[-0.025em]">
        <span className="block overflow-hidden pb-[0.05em]"><span className="ld-word">{title}</span></span>
        <span className="block overflow-hidden pb-[0.08em] md:pl-[12vw]"><em className="ld-word" style={d(0.12)}>{italic}</em></span>
      </h1>
      <p className="ld-up mt-10 max-w-xl text-lg leading-relaxed text-[#141210]/70 md:ml-auto md:text-xl" style={d(0.3)}>
        {intro}
      </p>
      {photo && (
        <div className="ld-clip mt-14 overflow-hidden" style={d(0.35)}>
          <Photo photo={photo} sizes="(min-width:1440px) 1344px, 100vw" priority frameClassName="aspect-[16/9] md:aspect-[21/9]" className="sv-zoom" />
        </div>
      )}
    </section>
  );
}

/** A quiet section title: small gold label above a large serif line. */
function Heading({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${kicker} ${gold}`}>{label}</p>
      <h2 className="sv-up mt-5 font-bodoni text-5xl leading-[0.95] tracking-[-0.02em] md:text-7xl">{children}</h2>
    </div>
  );
}

function Booking({ preset, title = "Request your chair.", note = "Our concierge confirms every request personally within two working hours." }: { preset?: string; title?: string; note?: string }) {
  return (
    <section id="reserve" className="relative overflow-hidden bg-[#141210] py-24 text-[#f6f1e9] md:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[38rem] rounded-full border border-[#d9b97f]/20" />
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-[30rem] rounded-full border border-[#d9b97f]/10" />
      <div className={`${wrap} relative grid gap-16 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <p className={`${kicker} text-[#d9b97f]`}>Reservations</p>
          <h2 className="sv-up mt-6 font-bodoni text-5xl leading-[0.95] md:text-7xl">
            {title.split(" ").slice(0, -1).join(" ")} <em>{title.split(" ").at(-1)}</em>
          </h2>
          <p className="mt-8 max-w-sm leading-relaxed text-[#f6f1e9]/70">{note}</p>
          <ul className="mt-10 space-y-4 text-sm text-[#f6f1e9]/80">
            <li className="flex gap-3"><Phone className="size-4 text-[#d9b97f]" aria-hidden /> {info.phone}</li>
            <li className="flex gap-3"><Mail className="size-4 text-[#d9b97f]" aria-hidden /> {info.email}</li>
            <li className="flex gap-3"><Clock className="size-4 text-[#d9b97f]" aria-hidden /> Tuesday – Sunday, 10:00 – 20:00</li>
          </ul>
        </div>
        <div className="sv-up lg:col-span-6 lg:col-start-7">
          <ContactForm
            fields={[
              { name: "name", label: "Your name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: [...services.map((s) => s.name), "Not sure yet"], defaultValue: preset, required: true, half: true },
              { name: "date", label: "Preferred date", type: "date", half: true },
              { name: "notes", label: "Anything we should know", type: "textarea", rows: 3 },
            ]}
            submitLabel="Request appointment"
            successTitle="Your request is with our concierge."
            successMessage="We'll call you within two working hours to confirm your artist and time."
            inputClassName="w-full border-0 border-b border-[#f6f1e9]/25 bg-transparent px-0 py-3 text-[#f6f1e9] outline-none transition placeholder:text-[#f6f1e9]/30 focus:border-[#d9b97f] [&>option]:text-[#141210]"
            labelClassName="text-[10px] font-semibold tracking-[0.28em] text-[#d9b97f] uppercase"
            buttonClassName="mt-4 rounded-full bg-[#d9b97f] px-9 py-4 text-[11px] font-semibold tracking-[0.3em] text-[#141210] uppercase transition hover:bg-[#f6f1e9]"
            successClassName="border border-[#d9b97f]/40 p-10 font-bodoni text-2xl"
          />
        </div>
      </div>
    </section>
  );
}

function Rules() {
  return (
    <section className="border-t border-[#141210]/12 py-24 md:py-36">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Heading label="House rules">
              Four <em>promises.</em>
            </Heading>
            <p className="sv-fade mt-6 max-w-sm leading-relaxed text-[#141210]/65">
              Written on the wall of the first salon in 2011, and still how every appointment runs.
            </p>
          </div>
        </div>
        <ol className="lg:col-span-7 lg:col-start-6">
          {rules.map(([n, title, body]) => (
            <li key={n} className="sv-up grid grid-cols-[5rem_1fr] gap-6 border-t border-[#141210]/15 py-10 md:grid-cols-[8rem_1fr]">
              <span className={`font-bodoni text-6xl leading-none italic md:text-8xl ${gold}`}>{n}</span>
              <div>
                <h3 className="font-bodoni text-3xl md:text-4xl">{title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-[#141210]/65">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Artists({ full = false }: { full?: boolean }) {
  const bios = [
    "Founded the house in 2011 after a decade cutting for runway and magazine shoots. Still takes new clients on Tuesdays.",
    "Our colour lead. Trained in London, paints balayage freehand and runs every strand test herself.",
    "Leads bridal from the first trial to the last pin; has dressed more than 400 brides across India.",
  ];
  return (
    <section className="bg-[#efe7da] py-24 md:py-36">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Heading label="The masthead">
            Hands you&apos;ll <em>trust.</em>
          </Heading>
          <p className="sv-fade max-w-sm leading-relaxed text-[#141210]/65">Nine artists, three of them leading the house. You choose yours; we never pass you between chairs.</p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {team.map((m, i) => (
            <figure key={m.name} className={`sv-up group ${i === 1 ? "md:mt-20" : i === 2 ? "md:mt-40" : ""}`}>
              <div className="relative overflow-hidden">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.name}, ${m.role}`} sizes="(min-width:768px) 30vw, 100vw" frameClassName="aspect-[3/4]" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                <span className="absolute top-4 left-4 rounded-full bg-[#f6f1e9]/90 px-3 py-1 font-bodoni text-sm italic">No. {String(i + 1).padStart(2, "0")}</span>
              </div>
              <figcaption className="mt-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#141210]/20 pb-3">
                  <span className="font-bodoni text-3xl italic">{m.name}</span>
                  <span className={`text-[10px] font-semibold tracking-[0.25em] uppercase ${gold}`}>{m.role}</span>
                </div>
                {full && <p className="mt-4 leading-relaxed text-[#141210]/65">{bios[i]}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  const stats = [
    ["2011", "First chair on Middle Lane"],
    ["9", "Artists in the house"],
    ["4.9", "Average from 1,240 reviews"],
    ["400+", "Brides dressed"],
  ];
  return (
    <section className="border-y border-[#141210]/12">
      <dl className={`${wrap} sv-kids grid grid-cols-2 lg:grid-cols-4`}>
        {stats.map(([n, l], i) => (
          <div key={l} className={`py-12 pr-6 md:py-16 ${i > 0 ? "lg:border-l lg:border-[#141210]/12 lg:pl-10" : ""} ${i % 2 ? "max-lg:border-l max-lg:border-[#141210]/12 max-lg:pl-6" : ""}`}>
            <dt className="sr-only">{l}</dt>
            <dd className="font-bodoni text-6xl leading-none md:text-7xl">{n}</dd>
            <dd className="mt-4 text-sm text-[#141210]/60">{l}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ───────────────────────── Home ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      {/* Cover */}
      <section className={`${wrap} relative pt-10 pb-20 md:pt-16`}>
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className={`ld-fade ${kicker} ${gold}`}>Vol. XII · The Winter Issue</span>
              <span className="ld-clip-x h-px w-24 bg-[#141210]/25" />
            </div>
            <h1 className="mt-10 font-bodoni text-[clamp(3.5rem,9.6vw,10rem)] leading-[0.84] tracking-[-0.03em]">
              {["Hair, cut", "for the life", "you lead."].map((w, i) => (
                <span key={w} className={`block overflow-hidden pb-[0.12em] -mb-[0.06em] ${i === 1 ? "md:pl-[8vw]" : ""}`}>
                  <span className="ld-word" style={d(0.08 + i * 0.1)}>
                    {i === 1 ? (
                      <>
                        for <em className={gold}>the life</em>
                      </>
                    ) : (
                      w
                    )}
                  </span>
                </span>
              ))}
            </h1>
            <div className="ld-up mt-12 flex flex-wrap items-center gap-8" style={d(0.45)}>
              <p className="max-w-sm leading-relaxed text-[#141210]/70">
                A couture hair house in Khan Market. Cuts, colour, bridal and skin, one artist and one guest at a time.
              </p>
              <Link href={to.services} className="group inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] uppercase">
                <span className="grid size-14 place-items-center rounded-full border border-[#141210] transition group-hover:bg-[#141210] group-hover:text-[#f6f1e9]">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
                See the menu
              </Link>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="ld-clip overflow-hidden" style={d(0.2)}>
              <Photo photo={p.tall} priority sizes="(min-width:1024px) 38vw, 100vw" frameClassName="aspect-[4/5]" className="ld-scale" />
            </div>
            <Link
              href={to.contact}
              aria-label="Reserve a chair"
              className="ld-fade absolute -bottom-10 -left-8 grid size-32 place-items-center rounded-full bg-[#141210] text-[#f6f1e9] md:-left-14 md:size-40"
              style={d(0.8)}
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_22s_linear_infinite]" aria-hidden>
                <defs>
                  <path id="mv-ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                </defs>
                <text className="fill-current text-[8px] uppercase">
                  <textPath href="#mv-ring" textLength="236" lengthAdjust="spacing">Reserve your chair · Maison Velour · </textPath>
                </text>
              </svg>
              <span className="font-bodoni text-3xl italic text-[#d9b97f]">MV</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact sheet */}
      <section aria-label="Contact sheet" className="bg-[#141210] py-5">
        <div className="h-3 bg-[repeating-linear-gradient(90deg,transparent_0_14px,#f6f1e9_14px_26px)] opacity-25" aria-hidden />
        <div className="scrollbar-none overflow-x-auto">
          <ul className="flex w-max gap-3 px-3 py-4 md:w-full md:px-6">
            {p.gallery.slice(0, 5).map((g, i) => (
              <li key={g.id || i} className="sv-fade w-[62vw] shrink-0 md:w-auto md:flex-1">
                <Photo photo={g} sizes="(min-width:768px) 20vw, 62vw" frameClassName="aspect-[4/3]" className="grayscale-[0.35] transition duration-700 hover:grayscale-0" />
                <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-[#d9b97f]">MV-{String(i + 12).padStart(3, "0")} ▸</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="h-3 bg-[repeating-linear-gradient(90deg,transparent_0_14px,#f6f1e9_14px_26px)] opacity-25" aria-hidden />
      </section>

      {/* Manifesto with inline photographs */}
      <section className={`${wrap} py-24 md:py-40`}>
        <p className={`sv-fade ${kicker} ${gold}`}>The house, in one sentence</p>
        <p className="sv-up mt-10 font-bodoni text-[clamp(2rem,4.6vw,4.6rem)] leading-[1.08] tracking-[-0.015em] text-balance">
          A small house on Middle Lane where hair is <Pill photo={p.s.hair} /> cut for the way it falls on its own, coloured for the
          light <Pill photo={p.s.color} /> you live in, and finished with the patience of a <em className={gold}>couture fitting</em>{" "}
          <Pill photo={p.s.bridal} />.
        </p>
      </section>

      {/* The menu */}
      <section className="border-t border-[#141210]/12 py-24 md:py-32">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <Heading label="The menu">
              Four <em>services,</em> done properly.
            </Heading>
            <Link href={to.services} className="sv-fade text-[11px] font-semibold tracking-[0.3em] uppercase underline decoration-[#8a6a3c] underline-offset-8 hover:text-[#8a6a3c]">
              Full menu &amp; prices
            </Link>
          </div>
          <ul className="mt-16 border-b border-[#141210]/15">
            {services.map((s) => (
              <li key={s.slug} className="sv-up border-t border-[#141210]/15">
                <Link href={to.service(s.slug)} className="mv-row group grid items-center gap-0 py-8 lg:gap-10">
                  <div className="overflow-hidden max-lg:hidden">
                    <Photo photo={s.photo} sizes="30vw" frameClassName="aspect-[16/10] w-full min-w-0" />
                  </div>
                  <div className="grid items-baseline gap-4 md:grid-cols-[4rem_1fr_auto]">
                    <span className={`font-bodoni text-2xl italic ${gold}`}>{s.no}</span>
                    <div>
                      <h3 className="font-bodoni text-4xl tracking-[-0.01em] transition-transform duration-700 group-hover:translate-x-3 md:text-6xl">{s.name}</h3>
                      <p className="mt-3 text-[#141210]/60">{s.note}</p>
                    </div>
                    <div className="flex items-center gap-6 md:flex-col md:items-end md:gap-2">
                      <span className="font-bodoni text-2xl">{s.price}</span>
                      <span className="text-xs tracking-[0.2em] text-[#141210]/55 uppercase">{s.duration}</span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lookbook rail */}
      <section className="bg-[#efe7da] py-24 md:py-32">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-6`}>
          <Heading label="Lookbook · Winter 2026">
            From the <em>chair.</em>
          </Heading>
          <p className="sv-fade text-sm text-[#141210]/55">Scroll sideways →</p>
        </div>
        <div className="scrollbar-none mt-14 snap-x snap-mandatory overflow-x-auto">
          <ul className="flex w-max gap-6 px-6 md:px-12">
            {p.gallery.map((g, i) => (
              <li key={g.id || i} className={`w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-[28vw] ${i % 2 ? "lg:mt-16" : ""}`}>
                <div className="overflow-hidden">
                  <Photo photo={g} sizes="(min-width:1024px) 28vw, 72vw" frameClassName="aspect-[3/4]" className="transition-transform duration-[1.2s] hover:scale-105" />
                </div>
                <p className="mt-4 flex gap-4 text-sm text-[#141210]/65">
                  <span className={`font-bodoni italic ${gold}`}>Look {String(i + 1).padStart(2, "0")}</span>
                  <span className="line-clamp-1">{g.alt}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Rules />

      {/* Founder's statement */}
      <section className="relative h-[90vh] min-h-[560px] overflow-hidden">
        <Photo photo={p.about} sizes="100vw" frameClassName="absolute inset-0" className="sv-zoom" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/35 to-transparent" />
        <blockquote className={`${wrap} relative flex h-full flex-col justify-end pb-16 text-[#f6f1e9] md:pb-24`}>
          <p className="sv-up max-w-4xl font-bodoni text-4xl leading-[1.05] md:text-7xl">
            “The most beautiful thing a stylist can do is make you look <em className="text-[#d9b97f]">more like yourself.</em>”
          </p>
          <footer className={`sv-fade mt-8 ${kicker} text-[#d9b97f]`}>Ira Malhotra — Founder &amp; Creative Director</footer>
        </blockquote>
      </section>

      <Artists />
      <Numbers />
      <Reviews />
      <Booking />
    </Page>
  );
}

/** A photograph set into a line of text, the height of a capital letter. */
function Pill({ photo }: { photo: PhotoData }) {
  return (
    <span className="relative inline-block h-[0.78em] w-[1.9em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline">
      {photo.src && <Image src={photo.src} alt="" fill sizes="120px" className="object-cover" />}
    </span>
  );
}

function Reviews() {
  return (
    <section className="py-24 md:py-36">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Heading label="In their words">
              4.9, from <em>1,240</em> guests.
            </Heading>
          </div>
        </div>
        <div className="mv-stack space-y-8 lg:col-span-7 lg:col-start-6">
          {reviews.map((r, i) => (
            <figure
              key={r.n}
              style={{ "--n": i } as CSSProperties}
              className={`border border-[#141210]/12 p-8 shadow-[0_30px_60px_-30px_rgb(20_18_16/0.35)] md:p-12 ${i % 2 ? "bg-[#141210] text-[#f6f1e9]" : "bg-[#fbf8f3]"}`}
            >
              <span aria-hidden className={`font-bodoni text-7xl leading-none ${i % 2 ? "text-[#d9b97f]" : gold}`}>“</span>
              <blockquote className="font-bodoni text-2xl leading-snug md:text-4xl">{r.q}</blockquote>
              <figcaption className="mt-8 flex justify-between gap-4 text-[11px] font-semibold tracking-[0.25em] uppercase">
                <span>{r.n}</span>
                <span className="opacity-60">{r.r}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <Page current="about">
      <Cover
        folio="The house · Since 2011"
        title="Fifteen years"
        italic="on Middle Lane."
        intro="Maison Velour began as two chairs above a bookshop in Khan Market. It is still small on purpose: nine artists, one guest each, and a house that is quiet enough to talk in."
        photo={p.about}
      />

      {/* Timeline of issues */}
      <section className="border-t border-[#141210]/12 py-24 md:py-32">
        <div className={wrap}>
          <Heading label="Back issues">
            The house, <em>volume by volume.</em>
          </Heading>
          <ol className="mt-16 grid gap-px bg-[#141210]/12 sm:grid-cols-2 lg:grid-cols-5">
            {issues.map((x, i) => (
              <li key={x.year} className="sv-up group bg-[#f6f1e9] p-5" style={d(i * 0.05)}>
                <div className="overflow-hidden">
                  <Photo photo={x.photo} sizes="(min-width:1024px) 18vw, 50vw" frameClassName="aspect-[3/4]" className="grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                </div>
                <p className={`mt-6 font-bodoni text-5xl italic ${gold}`}>{x.year}</p>
                <p className="mt-2 text-sm text-[#141210]/70">{x.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Founder's letter */}
      <section className="bg-[#efe7da] py-24 md:py-36">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="sv-clip lg:col-span-5">
            <Photo photo={p.team[0]} alt={`Portrait of ${team[0].name}`} sizes="(min-width:1024px) 38vw, 100vw" frameClassName="aspect-[4/5]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className={`sv-fade ${kicker} ${gold}`}>A letter from the founder</p>
            <div className="sv-up mt-8 space-y-6 text-lg leading-relaxed text-[#141210]/80 first-letter:float-left first-letter:mr-3 first-letter:font-bodoni first-letter:text-8xl first-letter:leading-[0.8]">
              <p>
                I opened the house because I was tired of salons that felt like waiting rooms. I wanted somewhere you could sit for two hours and not once hear a
                hairdryer from the next chair, where the person who cut your hair also washed it and walked you to the door.
              </p>
              <p>
                Fifteen years later we have nine artists, a colour bar, a bridal studio upstairs and a skin room at the back. We have kept the rule that matters:
                one artist, one guest, and the time to do it properly.
              </p>
            </div>
            <p className="mt-10 font-bodoni text-4xl italic">Ira Malhotra</p>
            <p className={`mt-2 text-[11px] font-semibold tracking-[0.25em] uppercase ${gold}`}>Founder &amp; Creative Director</p>
          </div>
        </div>
      </section>

      <Rules />
      <Artists full />
      <Numbers />
      <Booking title="Come and meet us." note="New guests begin with a fifteen-minute consultation, free of charge, with the artist you choose." />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  return (
    <Page current="services">
      <Cover
        folio="The menu · Four services"
        title="The menu,"
        italic="in full."
        intro="Every appointment includes a consultation with your artist, a wash and a finish. Prices are for a first visit and include taxes."
      />

      <section className={`${wrap} space-y-28 pb-28 md:space-y-40 md:pb-40`}>
        {services.map((s, i) => (
          <article key={s.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Link href={to.service(s.slug)} className={`sv-clip group relative block overflow-hidden lg:col-span-6 ${i % 2 ? "lg:order-2 lg:col-start-7" : ""}`}>
              <Photo photo={s.photo} sizes="(min-width:1024px) 46vw, 100vw" frameClassName="aspect-[4/5] md:aspect-[5/4]" className="transition-transform duration-[1.2s] group-hover:scale-105" />
              <span className="absolute top-5 left-5 font-bodoni text-6xl text-[#f6f1e9] italic drop-shadow">{s.no}</span>
            </Link>
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
              <p className={`sv-fade ${kicker} ${gold}`}>{s.duration}</p>
              <h2 className="sv-up mt-5 font-bodoni text-5xl leading-[0.95] md:text-6xl">{s.name}</h2>
              <p className="sv-up mt-6 text-lg leading-relaxed text-[#141210]/70">{s.standfirst}</p>
              <ul className="sv-fade mt-8 space-y-3 border-t border-[#141210]/15 pt-6 text-sm text-[#141210]/75">
                {s.includes.slice(0, 4).map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className={gold} aria-hidden>—</span> {x}
                  </li>
                ))}
              </ul>
              <div className="sv-up mt-10 flex flex-wrap items-center gap-6">
                <span className="font-bodoni text-3xl">{s.price}</span>
                <Link href={to.service(s.slug)} className="rounded-full bg-[#141210] px-7 py-3.5 text-[11px] font-semibold tracking-[0.28em] text-[#f6f1e9] uppercase transition hover:bg-[#8a6a3c]">
                  The full ritual
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Extras ledger */}
      <section className="bg-[#efe7da] py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading label="À la carte">
              Small <em>extras.</em>
            </Heading>
            <p className="sv-fade mt-6 max-w-sm leading-relaxed text-[#141210]/65">Add any of these to a booking, or book them on their own between appointments.</p>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {extras.map(([name, time, price]) => (
              <li key={name} className="sv-up flex items-baseline gap-4 border-b border-[#141210]/15 py-6">
                <span className="font-bodoni text-2xl md:text-3xl">{name}</span>
                <span className="mb-1.5 flex-1 border-b border-dotted border-[#141210]/30" aria-hidden />
                <span className="text-xs tracking-[0.2em] text-[#141210]/55 uppercase">{time}</span>
                <span className="w-20 text-right font-bodoni text-2xl">{price}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} grid gap-px bg-[#141210]/12 py-px md:grid-cols-3`}>
        {[
          ["Patch tests", "Colour needs a five-minute skin test at least 48 hours before your appointment. We'll book it with you."],
          ["Deposits", "Colour, bridal and appointments over two hours hold a refundable deposit, returned in full with 24 hours' notice."],
          ["Gift vouchers", "For any amount or service, valid for twelve months, posted or emailed by the concierge."],
        ].map(([t, b]) => (
          <div key={t} className="sv-up bg-[#f6f1e9] px-2 py-12 md:px-10">
            <p className="font-bodoni text-2xl italic">{t}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#141210]/65">{b}</p>
          </div>
        ))}
      </section>

      <Booking />
    </Page>
  );
}

/* ───────────────────────── Service detail ───────────────────────── */

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <section className={`${wrap} pt-10 pb-16 md:pt-14`}>
        <nav aria-label="Breadcrumb" className="ld-fade text-[11px] font-semibold tracking-[0.25em] uppercase">
          <Link href={to.services} className="text-[#141210]/55 hover:text-[#141210]">The menu</Link>
          <span className="mx-3 text-[#141210]/30">/</span>
          <span className={gold}>{s.name}</span>
        </nav>
        <div className="mt-10 grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade font-bodoni text-7xl italic md:text-9xl ${gold}`}>{s.no}.</p>
            <h1 className="mt-4 overflow-hidden pb-2 font-bodoni text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-[-0.02em]">
              <span className="ld-word">{s.name}</span>
            </h1>
            <p className="ld-up mt-8 max-w-xl text-xl leading-relaxed text-[#141210]/75" style={d(0.2)}>{s.standfirst}</p>
            <dl className="ld-up mt-10 flex flex-wrap gap-x-12 gap-y-4 border-t border-[#141210]/15 pt-6" style={d(0.3)}>
              {[["Time", s.duration], ["From", s.price], ["Artist", "Your choice"]].map(([k, v]) => (
                <div key={k}>
                  <dt className={`text-[10px] font-semibold tracking-[0.28em] uppercase ${gold}`}>{k}</dt>
                  <dd className="mt-1 font-bodoni text-2xl">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="ld-clip overflow-hidden lg:col-span-5" style={d(0.15)}>
            <Photo photo={s.photo} priority sizes="(min-width:1024px) 38vw, 100vw" frameClassName="aspect-[4/5]" className="ld-scale" />
          </div>
        </div>
      </section>

      {/* The story of the service */}
      <section className="border-t border-[#141210]/12 py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="space-y-6 text-lg leading-relaxed text-[#141210]/80 lg:col-span-6">
            {s.body.map((b, i) => (
              <p key={i} className={`sv-up ${i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-bodoni first-letter:text-8xl first-letter:leading-[0.8]" : ""}`}>
                {b}
              </p>
            ))}
          </div>
          <blockquote className="sv-up self-center border-l border-[#8a6a3c] pl-8 lg:col-span-5 lg:col-start-8">
            <p className="font-bodoni text-3xl leading-snug italic md:text-4xl">“{s.quote}”</p>
          </blockquote>
        </div>
      </section>

      {/* Who it suits + what's included */}
      <section className="bg-[#efe7da] py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
          <div>
            <Heading label="It suits">
              Who it&apos;s <em>for.</em>
            </Heading>
            <p className="sv-up mt-8 max-w-md text-xl leading-relaxed text-[#141210]/75">{s.suits}</p>
          </div>
          <div className="sv-up bg-[#f6f1e9] p-8 md:p-12">
            <p className={`${kicker} ${gold}`}>Included</p>
            <ol className="mt-6">
              {s.includes.map((x, i) => (
                <li key={x} className="flex gap-6 border-b border-[#141210]/12 py-4 last:border-0">
                  <span className={`font-bodoni italic ${gold}`}>{String(i + 1).padStart(2, "0")}</span>
                  {x}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Steps on a timeline */}
      <section className="py-24 md:py-32">
        <div className={wrap}>
          <Heading label="In the chair">
            How the hour <em>unfolds.</em>
          </Heading>
          <ol className="relative mt-16 grid gap-12 md:grid-cols-4 md:gap-8">
            <span aria-hidden className="sv-clip-x absolute top-[1.4rem] right-0 left-0 h-px bg-[#141210]/25 max-md:hidden" />
            {s.steps.map(([t, title, body]) => (
              <li key={title} className="sv-up relative">
                <span className="relative inline-grid h-11 min-w-11 place-items-center rounded-full bg-[#141210] px-3 font-bodoni text-lg text-[#f6f1e9] italic">{t}</span>
                <h3 className="mt-6 font-bodoni text-3xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-[#141210]/65">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Aftercare */}
      <section className="border-t border-[#141210]/12 py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <Heading label="Afterwards" className="lg:col-span-4">
            Keeping it <em>right.</em>
          </Heading>
          <div className="sv-kids grid gap-6 sm:grid-cols-3 lg:col-span-8">
            {s.aftercare.map(([t, b], i) => (
              <div key={t} className="border-t-2 border-[#141210] pt-6">
                <span className={`font-bodoni text-5xl italic ${gold}`}>{i + 1}</span>
                <h3 className="mt-4 font-bodoni text-2xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#141210]/65">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="bg-[#efe7da] py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <Heading label="Asked often" className="lg:col-span-4">
            Before you <em>book.</em>
          </Heading>
          <Faq
            name={`mv-${s.slug}`}
            items={s.faq as [string, string][]}
            className="lg:col-span-7 lg:col-start-6"
            itemClassName="border-b border-[#141210]/20"
            summaryClassName="py-7 font-bodoni text-2xl md:text-3xl"
            answerClassName="max-w-xl pb-8 leading-relaxed text-[#141210]/70"
            icon={<Plus className="size-6" />}
          />
        </div>
      </section>

      {/* Other services */}
      <section className="py-24">
        <div className={wrap}>
          <p className={`sv-fade ${kicker} ${gold}`}>Also on the menu</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} className="sv-up">
                <Link href={to.service(o.slug)} className="group block">
                  <div className="overflow-hidden">
                    <Photo photo={o.photo} sizes="(min-width:768px) 30vw, 100vw" frameClassName="aspect-[16/11]" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-bodoni text-3xl">
                      <span className={`mr-3 italic ${gold}`}>{o.no}</span>
                      {o.name}
                    </h3>
                    <ArrowUpRight className="size-5 shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Booking preset={s.name} title={`Reserve your ${s.name.split(" ")[0].toLowerCase()} chair.`} />
    </Page>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover folio="Visit · Khan Market" title="Come by" italic="Middle Lane." intro="We're on the first floor, above the bookshop, two minutes from Khan Market metro. Walk-ins are welcome for consultations; appointments for everything else." />

      <section className={`${wrap} grid gap-px bg-[#141210]/12 md:grid-cols-2 lg:grid-cols-4`}>
        {[
          { icon: MapPin, k: "Address", v: info.address, href: "https://maps.google.com/?q=Khan+Market+New+Delhi", cta: "Open in maps" },
          { icon: Phone, k: "Concierge", v: info.phone, href: `tel:${info.phone.replace(/\s/g, "")}`, cta: "Call us" },
          { icon: Mail, k: "Write", v: info.email, href: `mailto:${info.email}`, cta: "Send an email" },
          { icon: Clock, k: "Hours", v: info.hours.map(([a, b]) => `${a}: ${b}`).join(" · "), href: "#reserve", cta: "Request a time" },
        ].map(({ icon: Icon, k, v, href, cta }) => (
          <div key={k} className="sv-up flex flex-col bg-[#f6f1e9] p-8">
            <Icon className={`size-5 ${gold}`} aria-hidden />
            <p className={`mt-8 ${kicker} ${gold}`}>{k}</p>
            <p className="mt-3 flex-1 font-bodoni text-2xl leading-snug break-words">{v}</p>
            <a href={href} className="mt-8 text-[11px] font-semibold tracking-[0.25em] uppercase underline decoration-[#8a6a3c] underline-offset-8">
              {cta}
            </a>
          </div>
        ))}
      </section>

      {/* Street plan */}
      <section className="py-24 md:py-32">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading label="Finding us">
              Five minutes, <em>door to chair.</em>
            </Heading>
            <ol className="mt-10 space-y-6">
              {[
                ["By metro", "Khan Market station (Violet Line), Gate 1. Walk through the market to Middle Lane, about four minutes."],
                ["By car", "Park in the Khan Market multi-level parking; we'll validate your ticket for two hours."],
                ["At the door", "The entrance is beside the bookshop. Take the stairs to the first floor; the concierge will meet you."],
              ].map(([t, b], i) => (
                <li key={t} className="sv-up flex gap-5">
                  <span className={`font-bodoni text-3xl italic ${gold}`}>{i + 1}</span>
                  <div>
                    <p className="font-bodoni text-2xl">{t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#141210]/65">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="sv-scale lg:col-span-7 lg:col-start-6">
            <svg viewBox="0 0 600 420" className="w-full bg-[#efe7da]" role="img" aria-label="Street plan: Maison Velour on Middle Lane, between the market's inner lane and the metro gate">
              <defs>
                <pattern id="mv-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke={ink} strokeOpacity="0.12" strokeWidth="2" />
                </pattern>
              </defs>
              {[
                [40, 40, 200, 110], [260, 40, 140, 110], [430, 40, 130, 110],
                [40, 230, 120, 150], [190, 230, 210, 150], [430, 230, 130, 150],
              ].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} fill="url(#mv-hatch)" stroke={ink} strokeOpacity="0.25" />
              ))}
              <path d="M0 190 H600" stroke={ink} strokeWidth="44" strokeOpacity="0.06" />
              <path d="M230 0 V420" stroke={ink} strokeWidth="30" strokeOpacity="0.06" />
              <path d="M415 0 V420" stroke={ink} strokeWidth="30" strokeOpacity="0.06" />
              <path d="M590 405 L590 190 L330 190 L330 160" fill="none" stroke="#8a6a3c" strokeWidth="2.5" strokeDasharray="6 7" />
              <text x="60" y="195" className="fill-[#141210] text-[11px] tracking-[0.3em] uppercase">Middle Lane</text>
              <text x="438" y="410" className="fill-[#141210]/60 text-[10px] tracking-[0.25em] uppercase">Metro · Gate 1 →</text>
              <circle cx="330" cy="120" r="34" fill={ink} />
              <text x="330" y="128" textAnchor="middle" className="fill-[#d9b97f] font-bodoni text-[22px] italic">MV</text>
              <circle cx="330" cy="120" r="44" fill="none" stroke="#8a6a3c" className="origin-[330px_120px] animate-ping" />
            </svg>
            <figcaption className="mt-3 text-xs text-[#141210]/55">Not to scale. First floor, above the bookshop.</figcaption>
          </figure>
        </div>
      </section>

      <Booking title="Or write to the concierge." />
    </Page>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqPage() {
  const groups = Object.entries(letters);
  const id = (k: string) => k.toLowerCase().replace(/\s+/g, "-");
  return (
    <Page current="faq">
      <Cover folio="Letters to the house" title="Your letters," italic="answered." intro="The questions our concierge hears most, signed by the guests who asked them first. Can't find yours? Call or write; a person answers." />
      <section className={`${wrap} grid gap-14 pb-28 lg:grid-cols-12`}>
        <nav aria-label="Topics" className="lg:col-span-3">
          <ul className="flex flex-wrap gap-3 lg:sticky lg:top-32 lg:flex-col lg:gap-1">
            {groups.map(([k, qs], i) => (
              <li key={k}>
                <a href={`#${id(k)}`} className="group flex items-baseline gap-3 rounded-full border border-[#141210]/20 px-4 py-2 transition hover:bg-[#141210] hover:text-[#f6f1e9] lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-4 lg:hover:bg-transparent lg:hover:text-[#8a6a3c]">
                  <span className={`font-bodoni italic ${gold} max-lg:hidden`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-bodoni text-xl lg:text-2xl">{k}</span>
                  <span className="ml-auto text-xs text-[#141210]/45 max-lg:hidden">{qs.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-20 lg:col-span-8 lg:col-start-5">
          {groups.map(([k, qs]) => (
            <section key={k} id={id(k)} aria-labelledby={`${id(k)}-h`}>
              <h2 id={`${id(k)}-h`} className="sv-up font-bodoni text-5xl italic md:text-6xl">{k}</h2>
              <div className="mt-8 border-t border-[#141210]/20">
                {qs.map(([q, a, from]) => (
                  <details key={q} name="mv-letters" className="faq sv-up border-b border-[#141210]/20">
                    <summary className="flex items-start justify-between gap-6 py-7">
                      <span>
                        <span className="block font-bodoni text-2xl leading-snug md:text-3xl">{q}</span>
                        <span className={`mt-2 block text-[10px] font-semibold tracking-[0.25em] uppercase ${gold}`}>Asked by {from}</span>
                      </span>
                      <Plus className="faq-icon mt-1 size-6 shrink-0" aria-hidden />
                    </summary>
                    <p className="max-w-2xl pb-8 text-lg leading-relaxed text-[#141210]/75">
                      {a}
                      <span className="mt-4 block font-bodoni italic text-[#141210]/55">— The house</span>
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
      <Booking title="Still curious? Ask us." note="Leave a number and a question; the concierge calls back within two working hours." />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

const roman = (i: number) => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"][i];

function Legal({ current, title, italic, sections }: { current: PageKey; title: string; italic: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover folio={`The small print · Updated ${info.updated}`} title={title} italic={italic} intro={`How ${info.legalName}, trading as ${info.business}, handles bookings, payments and your personal information.`} />
      <section className={`${wrap} pb-28`}>
        <LegalArticle
          sections={sections}
          number={roman}
          c={{
            tocTitle: `${kicker} ${gold}`,
            tocLink: "text-sm text-[#141210]/65 hover:text-[#141210] [&>span]:w-8 [&>span]:font-bodoni [&>span]:italic [&>span]:text-[#8a6a3c]",
            section: "border-t border-[#141210]/15 py-10 first:border-0 first:pt-0",
            h2: "font-bodoni text-3xl md:text-4xl",
            num: "mr-3 italic text-[#8a6a3c]",
            p: "mt-5 leading-relaxed text-[#141210]/75",
            ul: "mt-5 space-y-2",
            li: "relative pl-6 leading-relaxed text-[#141210]/75 before:absolute before:left-0 before:text-[#8a6a3c] before:content-['—']",
          }}
        />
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
    privacy: () => <Legal current="privacy" title="Privacy" italic="policy." sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title="Terms &" italic="conditions." sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
