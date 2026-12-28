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
import { courses, faq, info, links, p, producers, services, to, type Service } from "./data";

/*
 * The Saffron Table, the website: "The Night Train". Chef Meera Iyer cooks "the India I remember from train
 * windows", so the website is an overnight journey. The home page hero is a carriage window at dusk with hills,
 * palms and telegraph poles sliding past; the six courses are a printed railway timetable with arrival times; the
 * route is a line of six stations drawn as you scroll; each part of the evening is a card railway ticket; three
 * saffron threads bloom into a bowl of consommé; and booking happens beside the reservation chart of twenty seats.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-marcellus";
const mono = "font-plex-mono";
const small = "font-plex-mono text-[11px] tracking-[0.22em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Journey pieces ───────────────────────── */

/** A carriage window at dusk with the landscape sliding past. */
function Window() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] rounded-[34px] bg-[#6b2a22] p-4 shadow-[0_50px_70px_-40px_rgb(27_26_36/0.9),inset_0_2px_0_rgb(255_255_255/0.15)] md:p-6" role="img" aria-label="The view from a train window at dusk: hills, palm trees and telegraph poles slide past under a saffron sky">
      <div className="relative aspect-[4/3] overflow-clip rounded-[26px] bg-[linear-gradient(180deg,#2a2440_0%,#7a4a6a_38%,#e5992a_72%,#f3c46b_100%)]">
        <span className="absolute top-[18%] right-[18%] size-[14%] rounded-full bg-[#fff1c9] shadow-[0_0_60px_20px_rgb(255_210_120/0.55)]" />
        <div className="st-far absolute inset-x-0 bottom-[22%] flex w-[200%]">
          {[0, 1].map((k) => (
            <svg key={k} viewBox="0 0 400 80" preserveAspectRatio="none" className="h-24 w-1/2 md:h-32" aria-hidden><path d="M0 80V50C40 20 70 30 100 40S170 10 210 30 290 50 320 25 380 30 400 50V80Z" fill="#5b3a5a" /></svg>
          ))}
        </div>
        <div className="st-mid absolute inset-x-0 bottom-[12%] flex w-[200%]">
          {[0, 1].map((k) => (
            <svg key={k} viewBox="0 0 400 80" preserveAspectRatio="none" className="h-24 w-1/2 md:h-28" aria-hidden>
              <path d="M0 80V60C60 50 120 64 200 56S330 48 400 60V80Z" fill="#3a2a3e" />
              {[40, 150, 260, 350].map((x) => <g key={x} fill="#2a1e2e"><rect x={x} y="22" width="3" height="40" /><path d={`M${x + 1} 22c-14-2-22 4-26 10 10-6 18-6 26-8 6 2 16 2 26 8-4-6-12-12-26-10Z`} /></g>)}
            </svg>
          ))}
        </div>
        <div className="st-near absolute inset-x-0 bottom-0 flex h-[16%] w-[200%] bg-[#1b1a24]">
          {Array.from({ length: 8 }, (_, i) => <span key={i} className="relative h-full flex-1"><span className="absolute bottom-0 left-1/2 h-[340%] w-1.5 bg-[#1b1a24]"><span className="absolute -top-0 -left-3 h-1 w-7 bg-[#1b1a24]" /></span></span>)}
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.16)_0_18%,transparent_18%_30%,rgb(255_255_255/0.08)_30%_34%,transparent_34%)]" />
        {[30, 55, 80].map((y) => <span key={y} aria-hidden className="absolute inset-x-0 h-1.5 bg-[#2a1a14]/70 shadow-[0_2px_0_rgb(255_255_255/0.15)]" style={{ top: `${y}%` }} />)}
      </div>
      <div className="mt-4 flex items-center justify-between px-2">
        <span className={`${small} rounded-[4px] bg-[#d8b26a] px-3 py-1 text-[#3a1a12]`}>Coach ST · Seats 1 – 20</span>
        <span className={`${small} text-[#f5efe4]/70`}>Dep. 8:00 pm</span>
      </div>
    </div>
  );
}

/** The six courses as a printed railway timetable. */
function Timetable() {
  return (
    <div className="overflow-clip rounded-[6px] border-2 border-[#1b1a24] bg-[#fbf6ea] shadow-[10px_10px_0_#1b1a24]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1b1a24] bg-[#1b1a24] px-5 py-3 text-[#f5efe4]">
        <p className={`${small}`}>The Saffron Table · Winter service</p>
        <p className={`${small} text-[#e5992a]`}>Wed – Sun · ₹7,500</p>
      </div>
      <div className={`${mono} hidden grid-cols-[4.5rem_3rem_1fr_11rem] gap-4 border-b border-[#1b1a24]/30 px-5 py-2 text-[11px] tracking-[0.18em] text-[#1b1a24]/55 uppercase md:grid`}><span>Arr.</span><span>No.</span><span>Course</span><span>Station</span></div>
      <ol className="sv-kids">
        {courses.map(([n, ch, dish, region, t, c]) => (
          <li key={n} className="grid grid-cols-[4rem_1fr] gap-x-4 gap-y-1 border-b border-dashed border-[#1b1a24]/25 px-5 py-4 last:border-0 md:grid-cols-[4.5rem_3rem_1fr_11rem] md:items-center">
            <span className={`${mono} text-lg font-semibold`}>{t}</span>
            <span className={`${serif} hidden text-2xl md:block`} style={{ color: c }}>{n}</span>
            <span><span className={`${serif} text-2xl`}><span className="mr-2 md:hidden" style={{ color: c }}>{n}</span>{ch}</span><span className="block text-[#1b1a24]/65">{dish}</span></span>
            <span className={`${mono} col-start-2 text-sm text-[#1b1a24]/60 md:col-start-auto`}>{region}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The route: six stations along a railway line that draws as you scroll. */
function Route() {
  return (
    <div className="relative">
      <svg viewBox="0 0 1000 60" className="hidden w-full md:block" aria-hidden>
        <line x1="20" x2="980" y1="30" y2="30" stroke="#1b1a24" strokeOpacity=".15" strokeWidth="14" strokeDasharray="3 9" />
        <line className="st-line" pathLength={1} x1="20" x2="980" y1="30" y2="30" stroke="#e5992a" strokeWidth="5" />
        {courses.map(([n, , , , , c], i) => <circle key={n} cx={20 + i * 192} cy="30" r="12" fill="#f5efe4" stroke={c} strokeWidth="5" />)}
      </svg>
      <ol className="sv-kids grid gap-6 md:mt-6 md:grid-cols-6 md:gap-3">
        {courses.map(([n, ch, , region, t, c]) => (
          <li key={n} className="flex gap-4 md:block md:text-center">
            <span className={`${serif} text-4xl md:hidden`} style={{ color: c }}>{n}</span>
            <span><span className={`${serif} block text-xl leading-tight`}>{ch}</span><span className={`${mono} mt-1 block text-xs text-[#1b1a24]/55`}>{t} · {region}</span></span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Three saffron threads bloom into a bowl of consommé. */
function Infusion() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[380px]" role="img" aria-label="Three saffron threads drop into a white bowl of clear consommé and their colour blooms through it">
      <div className="absolute inset-[8%] rounded-full bg-white shadow-[0_40px_50px_-30px_rgb(27_26_36/0.7),inset_0_-10px_30px_rgb(0_0_0/0.06)]" />
      <div className="absolute inset-[20%] overflow-clip rounded-full bg-[#f4ecd6]">
        <span className="st-bloom absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,#e5992a_0_25%,rgb(229_153_42/0.5)_55%,transparent_75%)]" />
      </div>
      {[[-14, 44], [8, 50], [26, 42]].map(([r, l], i) => (
        <span key={i} className="st-thread absolute top-[40%] block h-[12%] w-[1.6%] rounded-full bg-[linear-gradient(#b8432b,#e5992a)]" style={{ left: `${l}%`, rotate: `${r}deg`, ...d(0.4 + i * 0.35) }} />
      ))}
    </div>
  );
}

/** A card railway ticket for one part of the evening. */
function Ticket({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group flex h-full flex-col overflow-clip rounded-[14px] bg-[#f0dcae] text-[#3a1a12] shadow-[0_20px_30px_-22px_rgb(27_26_36/0.7)] transition hover:-translate-y-1 hover:rotate-[-1deg]">
      <div className="relative overflow-clip"><Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[16/10]" className="sepia-[.25] transition duration-700 group-hover:scale-105 group-hover:sepia-0" /></div>
      <div className="flex flex-1 flex-col border-t-4 border-dotted border-[#3a1a12]/30 p-6">
        <div className={`${small} flex justify-between text-[#3a1a12]/65`}><span>{s.platform}</span><span>Coach ST</span></div>
        <p className={`${serif} mt-3 text-3xl leading-tight`}>{s.name}</p>
        <p className="mt-2 leading-relaxed text-[#3a1a12]/75">{s.line}</p>
        <p className={`${small} mt-auto flex items-center justify-between pt-5 text-[#b8432b]`}>Board here <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
      </div>
    </Link>
  );
}

function Tickets({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <Ticket key={s.slug} s={s} />)}</div>;
}

/** The producers, as luggage tags. */
function Producers() {
  return (
    <ul className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {producers.map(([what, where, x], i) => (
        <li key={what} className={`relative rounded-[10px_40px_40px_10px] bg-[#fbf6ea] p-6 pl-10 shadow-[0_16px_24px_-18px_rgb(27_26_36/0.6)] ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
          <span aria-hidden className="absolute top-1/2 left-3 size-4 -translate-y-1/2 rounded-full border-2 border-[#1b1a24]/40 bg-[#f5efe4]" />
          <p className={`${small} text-[#b8432b]`}>{where}</p>
          <p className={`${serif} mt-2 text-2xl`}>{what}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#1b1a24]/70">{x}</p>
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="The Saffron Table, home">
      <svg viewBox="0 0 40 40" className="size-10" aria-hidden>
        <circle cx="20" cy="20" r="18" fill="none" stroke={light ? "#e5992a" : "#b8432b"} strokeWidth="1.5" />
        {[0, 1, 2].map((i) => <path key={i} d="M20 8C22 16 22 24 20 32" stroke="#e5992a" strokeWidth="2.4" strokeLinecap="round" fill="none" transform={`rotate(${(i - 1) * 24} 20 20)`} />)}
      </svg>
      <span className={`${serif} text-[22px] leading-none tracking-[0.04em] ${light ? "text-[#f5efe4]" : ""}`}>The Saffron Table</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(245_239_228/calc(0.84+var(--sh)*0.14))] shadow-[0_10px_30px_-24px_rgb(27_26_36/calc(var(--sh)*0.6))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${small} py-2 transition ${l.key === active ? "text-[#b8432b] underline decoration-2 underline-offset-8" : "text-[#1b1a24]/65 hover:text-[#1b1a24]"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#seat`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#1b1a24] px-5 py-3 text-[15px] text-[#f5efe4] transition hover:bg-[#b8432b] sm:inline-flex">Request a seat</Link>
            <Menu
              id="st-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span aria-hidden className="grid h-4 w-6 grid-rows-3 gap-0.5">{[0, 1, 2].map((i) => <span key={i} className="block rounded-full bg-[#1b1a24]" />)}</span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full border border-[#1b1a24]/20 bg-[#fbf6ea]"
              panelClassName="bg-[#1b1a24] p-6 text-[#f5efe4]"
              top={<Logo light />}
              closeClassName="rounded-full bg-[#e5992a] px-5 py-3 text-sm text-[#1b1a24]"
              linkClassName="block border-b border-[#f5efe4]/15 py-4 font-marcellus text-4xl transition hover:text-[#e5992a]"
              currentClassName="text-[#e5992a]"
              bottom={<a href={`mailto:${info.email}`} className="block rounded-full bg-[#b8432b] py-4 text-center text-white">{info.email}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1b1a24] text-[#f5efe4]">
      <div aria-hidden className="h-3 bg-[repeating-linear-gradient(90deg,#3a2a3e_0_14px,transparent_14px_26px)]" />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.08]`}>An evening,<br /><span className="text-[#e5992a]">told in six stations.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#e5992a]`}>The table</p>
          <p className="mt-4 text-[#f5efe4]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f5efe4]/80 hover:text-[#e5992a]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f5efe4]/80 hover:text-[#e5992a]">{info.email}</a>
          <p className="mt-3 text-sm text-[#f5efe4]/60">Wednesday – Sunday · one sitting, 8 pm</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#e5992a]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f5efe4]/75 transition hover:text-[#e5992a]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f5efe4]/12 py-6 text-xs text-[#f5efe4]/50`}>© 2026 {info.legalName} · Est. 2021, Mumbai</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#1b1a24] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} ${light ? "text-[#e5992a]" : "text-[#b8432b]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.3rem,5vw,4.2rem)] leading-[1.04] ${light ? "text-[#f5efe4]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#b8432b]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-4 text-[clamp(2.9rem,7vw,6rem)] leading-[1] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#1b1a24]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="rounded-[30px] bg-[#6b2a22] p-3 shadow-[0_40px_60px_-35px_rgb(27_26_36/0.8)]">
              <div className="relative overflow-clip rounded-[22px]">
                <Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" />
                {[33, 66].map((y) => <span key={y} aria-hidden className="absolute inset-x-0 h-1.5 bg-[#2a1a14]/60" style={{ top: `${y}%` }} />)}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Seat({ preset }: { preset?: string }) {
  return (
    <section id="seat" className="scroll-mt-24 bg-[#1b1a24] py-20 text-[#f5efe4] md:py-28">
      <div className={`${wrap} grid items-start gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Request a seat" light>Twenty seats. One sitting.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f5efe4]/80">Bookings open on the 1st for the following month, Wednesday to Sunday. We&apos;ll email to confirm your seat and send a payment link.</p>
          <div className="sv-up mt-10 rounded-[10px] border border-[#f5efe4]/20 p-5" role="img" aria-label="The reservation chart: twenty seats around one long table">
            <p className={`${small} text-[#e5992a]`}>Reservation chart · Coach ST</p>
            <div className="mt-4 grid grid-cols-10 gap-2">
              {Array.from({ length: 20 }, (_, i) => <span key={i} className={`${mono} grid aspect-square place-items-center rounded-[6px] border border-[#f5efe4]/25 text-[11px]`}>{i + 1}</span>)}
            </div>
            <div className="mt-3 h-3 rounded-full bg-[#6b2a22]" />
          </div>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[14px] bg-[#f0dcae] p-6 text-[#3a1a12] md:p-10">
            <div className={`${small} flex justify-between border-b-2 border-dotted border-[#3a1a12]/30 pb-3 text-[#3a1a12]/65`}><span>Reservation slip</span><span>Dep. 8:00 pm</span></div>
            <div className="mt-6">
              <ContactForm
                fields={[
                  { name: "name", label: "Name", type: "text", required: true, half: true },
                  { name: "email", label: "Email", type: "email", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", half: true },
                  { name: "date", label: "Preferred date", type: "date", required: true, half: true },
                  { name: "guests", label: "Guests", type: "select", options: ["1", "2", "3", "4", "5", "6"], defaultValue: "2", half: true },
                  { name: "for", label: "For", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                  { name: "pairing", label: "Pairing", type: "select", options: ["Wine pairing", "Temperance pairing", "Decide on the night"], half: true },
                  { name: "notes", label: "Dietary needs or occasion", type: "textarea", rows: 2 },
                ]}
                submitLabel="Request"
                successTitle="Thank you."
                successMessage="We'll email to confirm your seat and send a payment link."
                labelClassName="font-plex-mono text-[11px] tracking-[0.18em] uppercase text-[#3a1a12]/60"
                inputClassName="mt-1 w-full border-0 border-b-2 border-[#3a1a12]/30 bg-transparent px-0 py-2.5 outline-none transition focus:border-[#b8432b]"
                buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#b8432b] px-6 py-4 text-white transition hover:bg-[#1b1a24]"
                successClassName="p-8 text-center [&_h3]:font-marcellus [&_h3]:text-4xl [&_h3]:text-[#b8432b]"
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
      className="divide-y divide-dashed divide-[#1b1a24]/25 border-y border-[#1b1a24]/25"
      itemClassName=""
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-5 font-marcellus text-2xl"
      answerClassName="pb-6 leading-relaxed text-[#1b1a24]/75"
      icon={<span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-[#1b1a24]/30 text-[#b8432b] transition duration-300 group-open:rotate-90"><ArrowRight className="size-4" /></span>}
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
            <p className={`ld-fade ${small} text-[#b8432b]`}>Est. 2021 · Khotachiwadi, Mumbai</p>
            <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3rem,7.2vw,6rem)] leading-[0.98]`} style={d(0.08)}>India, seen from <span className="text-[#b8432b]">a train window.</span></h1>
            <p className="ld-up mt-7 max-w-md text-lg leading-relaxed text-[#1b1a24]/75" style={d(0.2)}>Six courses, one region each. Twenty guests, one sitting at 8 pm, Wednesday to Sunday.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#seat`} className="inline-flex items-center gap-2 rounded-full bg-[#1b1a24] px-7 py-4 text-[#f5efe4] transition hover:bg-[#b8432b]">Request a seat <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("tasting-menu")} className="inline-flex items-center gap-2 rounded-full border border-[#1b1a24]/25 px-7 py-4 transition hover:border-[#1b1a24]">The winter menu</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-7" style={d(0.1)}><Window /></div>
        </div>
      </section>

      <section className="bg-[#ece3d2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The winter timetable">Six stations, 8 pm to 10:15.</Heading>
          <div className="sv-up mt-12"><Timetable /></div>
          <p className="sv-up mt-6 text-[#1b1a24]/65">Vegetarian menu available with 48 hours&apos; notice.</p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The route" center>One region per course.</Heading>
          <div className="mt-14"><Route /></div>
        </div>
      </section>

      <section className="relative isolate overflow-clip bg-[#6b2a22] py-24 text-[#f5efe4] md:py-32">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="sv-up lg:col-span-7">
            <p className={`${small} text-[#e5992a]`}>The kitchen</p>
            <blockquote className={`${serif} mt-5 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.12]`}>&ldquo;I cook the India I remember from train windows: one region per course, nothing wasted.&rdquo;</blockquote>
            <p className="mt-6 text-[#f5efe4]/75">Chef Meera Iyer, formerly of kitchens in Bangkok and Delhi</p>
          </div>
          <div className="sv-up lg:col-span-5"><Infusion /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Your tickets">Five ways to board.</Heading>
          <div className="mt-14"><Tickets /></div>
        </div>
      </section>

      <Seat />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The kitchen" title={<>One region <span className="text-[#b8432b]">per course.</span></>} intro="The Saffron Table opened in 2021 in a Khotachiwadi house with one long table. Chef Meera Iyer, formerly of kitchens in Bangkok and Delhi, cooks the India she remembers from train windows, one region per course and nothing wasted, for twenty guests a night." photo={p.s.chef} />
      <section className="bg-[#6b2a22] py-20 text-[#f5efe4] md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="Course I · Kashmiri saffron" light>Three threads, one bowl.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f5efe4]/80">Saffron from Pampore, picked by hand in a three-week autumn window, steeped into a clear consommé with morel and toasted walnut. It opens every evening.</p>
          </div>
          <div className="sv-up lg:col-span-6"><Infusion /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Our producers">Where each course begins.</Heading>
          <div className="mt-14"><Producers /></div>
        </div>
      </section>
      <section className="bg-[#ece3d2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The route" center>One region per course.</Heading>
          <div className="mt-14"><Route /></div>
        </div>
      </section>
      <Seat />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The menu" title={<>Five tickets <span className="text-[#b8432b]">for the evening.</span></>} intro="The winter menu and its vegetarian twin, a wine or temperance pairing, and a seat at the table as a gift." />
      <section className={`${wrap} pb-24`}><Tickets /></section>
      <section className="bg-[#ece3d2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The winter timetable">Six stations, 8 pm to 10:15.</Heading>
          <div className="sv-up mt-12"><Timetable /></div>
        </div>
      </section>
      <Seat />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.platform} · Coach ST`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-8" style={d(0.3)}>
          <Link href={`${to.contact}#seat`} className="inline-flex items-center gap-2 rounded-full bg-[#1b1a24] px-7 py-4 text-[#f5efe4] transition hover:bg-[#b8432b]">Request a seat <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#ece3d2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the ticket" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="rounded-[12px] bg-[#f0dcae] p-6 text-[#3a1a12]"><dt className={`${small} text-[#3a1a12]/60`}>{k}</dt><dd className={`${serif} mt-3 text-2xl leading-tight`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          {s.slug === "tasting-menu" || s.slug === "vegetarian-menu" || s.slug === "gift-a-seat" ? (
            <><Heading kicker="The winter timetable">Six stations, 8 pm to 10:15.</Heading><div className="sv-up mt-12"><Timetable /></div></>
          ) : (
            <><Heading kicker="Poured along the route">One drink per station.</Heading><div className="mt-14"><Route /></div></>
          )}
        </div>
      </section>
      <section className="bg-[#ece3d2] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="People ask">Questions.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`st-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Other tickets">Also for the evening.</Heading>
          <div className="mt-14"><Tickets list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Seat preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Request a seat" title={<>Khotachiwadi, <span className="text-[#b8432b]">Girgaon.</span></>} intro="A heritage lane of old wooden houses off Girgaon Road. Arrive by 7:50 pm; the sitting begins at 8 sharp." photo={p.about} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[12px] bg-[#fbf6ea] p-7"><p className={`${small} text-[#b8432b]`}>Address</p><p className={`${serif} mt-3 text-2xl leading-tight`}>{info.address}</p></div>
          <div className="rounded-[12px] bg-[#1b1a24] p-7 text-[#f5efe4]"><p className={`${small} text-[#e5992a]`}>Phone & email</p><a href={tel} className={`${serif} mt-3 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#f5efe4]/80">{info.email}</a></div>
          <div className="rounded-[12px] bg-[#fbf6ea] p-7"><p className={`${small} text-[#b8432b]`}>Times</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#1b1a24]/55">{k}</dt><dd>{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Seat />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Before you dine" title={<>Before you <span className="text-[#b8432b]">board.</span></>} intro="About booking on the 1st, arriving on time, dress, children and dietary needs." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><p className={`${serif} text-5xl`} style={{ color: courses[gi * 2][5] }}>{courses[gi][0]}</p><h2 className={`sv-up ${serif} mt-2 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`st-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Seat />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles reservations, payments, dietary needs and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[14px] bg-[#fbf6ea] p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[10px] bg-[#ece3d2] p-5",
              tocTitle: `${small} text-[#b8432b]`,
              tocLink: "text-sm text-[#1b1a24]/75 hover:text-[#b8432b]",
              section: "border-t border-dashed border-[#1b1a24]/25 py-8 first:border-0 first:pt-0",
              h2: "font-marcellus text-3xl",
              num: "mr-3 font-plex-mono text-base text-[#b8432b]",
              p: "mt-4 leading-relaxed text-[#1b1a24]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#1b1a24]/80 before:mt-2.5 before:h-0.5 before:w-4 before:shrink-0 before:bg-[#e5992a] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#b8432b]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms & <span className="text-[#b8432b]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
