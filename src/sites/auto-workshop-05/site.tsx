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
import { exhibits, faq, info, links, p, services, team, to, volumes, type Service } from "./data";

/*
 * Heritage Restorations, the website: "The Museum". The landing page is a cream ledger with a racing-green crest; the
 * website is a private motor museum after hours: oxblood walls, gilt frames under spotlights that warm up as you
 * arrive, brass placards, odometers that roll up each car's restoration hours, velvet ropes and an admission ticket.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const small = "font-marcellus text-xs tracking-[0.32em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const brass = "bg-[linear-gradient(135deg,#e8cf8f,#b48a3e_45%,#e3c47d_70%,#9c7431)]";

/* ───────────────────────── Gallery ───────────────────────── */

/** A pool of warm light from a picture lamp above. */
function Spot({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`hr-spot pointer-events-none absolute -top-24 left-1/2 h-[130%] w-[150%] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgb(255_222_160/0.28),transparent_70%)] ${className}`} />;
}

/** A gilt frame. */
function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative p-3 shadow-[0_40px_60px_-30px_#000] md:p-4 ${brass} ${className}`}>
      <div className="bg-[#120d0e] p-1.5 shadow-[inset_0_0_0_1px_#0008]">{children}</div>
    </div>
  );
}

/** A brass placard beside an exhibit. */
function Placard({ no, title, children, className = "" }: { no: string; title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[2px] p-4 text-[#2a1d0e] shadow-[0_10px_20px_-10px_#000,inset_0_1px_0_#fff8] ${brass} ${className}`}>
      {["top-1.5 left-1.5", "top-1.5 right-1.5", "bottom-1.5 left-1.5", "bottom-1.5 right-1.5"].map((k) => <i key={k} aria-hidden className={`absolute size-1.5 rounded-full bg-[#7a5a24] ${k}`} />)}
      <p className="font-marcellus text-[10px] tracking-[0.3em] uppercase opacity-70">Exhibit {no}</p>
      <p className="mt-1 font-marcellus text-lg leading-tight">{title}</p>
      {children && <div className="mt-1 font-garamond text-sm italic opacity-80">{children}</div>}
    </div>
  );
}

/** An odometer that rolls up to a number as it comes into view. */
function Odometer({ value, label }: { value: number; label: string }) {
  const digits = String(value).padStart(4, "0").split("");
  return (
    <div className="inline-flex flex-col items-start">
      <span className="inline-flex rounded-[4px] bg-[#0c0909] p-1 shadow-[inset_0_2px_6px_#000,0_0_0_2px_#b48a3e]" role="img" aria-label={`${value.toLocaleString("en-IN")} ${label}`}>
        {digits.map((n, i) => (
          <span key={i} aria-hidden className={`relative h-[1.2em] w-[0.8em] overflow-clip font-marcellus text-3xl leading-[1.2em] md:text-4xl ${i === digits.length - 1 ? "bg-[#efe6d2] text-[#1a1416]" : "bg-[#1f1819] text-[#efe6d2]"} not-last:mr-px`}>
            <span className="hr-odo absolute inset-x-0 top-0 flex flex-col items-center" style={{ "--n": n } as CSSProperties}>{Array.from({ length: 10 }, (_, k) => <span key={k}>{k}</span>)}</span>
          </span>
        ))}
      </span>
      <span className={`mt-2 ${small} !text-[10px] text-[#efe6d2]/55`}>{label}</span>
    </div>
  );
}

/** A velvet rope between two brass posts. */
function Rope({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className={`h-12 w-full ${className}`} aria-hidden>
      <defs><linearGradient id="hr-rope" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a3122b" /><stop offset="1" stopColor="#5a0716" /></linearGradient></defs>
      <path d="M30 18 Q 600 80 1170 18" fill="none" stroke="url(#hr-rope)" strokeWidth="9" strokeLinecap="round" />
      {[30, 1170].map((x) => <g key={x}><rect x={x - 5} y="10" width="10" height="60" fill="#b48a3e" /><circle cx={x} cy="10" r="10" fill="#e3c47d" /></g>)}
    </svg>
  );
}

function Title({ kicker, children, className = "", center }: { kicker: string; children: ReactNode; className?: string; center?: boolean }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <p className={`sv-fade ${small} text-[#c9a45c]`}>{kicker}</p>
      <h2 className="sv-up mt-4 font-marcellus text-4xl leading-[1.05] md:text-6xl">{children}</h2>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Heritage Restorations, home">
      <span aria-hidden className={`grid size-11 place-items-center rounded-full font-marcellus text-sm text-[#2a1d0e] ${brass}`}>H&amp;R</span>
      <span className="leading-none">
        <span className="block font-marcellus text-xl tracking-[0.08em]">Heritage</span>
        <span className="block font-garamond text-sm text-[#c9a45c] italic">Restorations · since 1988</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#c9a45c]/[calc(0.15+var(--sh)*0.15)] bg-[rgb(26_20_22/calc(0.6+var(--sh)*0.36))] backdrop-blur">
        <div className={`${wrap} flex h-[80px] items-center justify-between gap-6`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${small} !text-[11px] transition ${l.key === active ? "text-[#e3c47d]" : "text-[#efe6d2]/75 hover:text-[#e3c47d]"}`}>
                {l.key === active && <span aria-hidden className="mr-2">◆</span>}{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href={`${to.contact}#enquire`} className={`hidden px-5 py-3 ${small} !text-[11px] text-[#2a1d0e] shadow-[inset_0_1px_0_#fff8] transition hover:brightness-110 sm:block ${brass}`}>Begin a restoration</Link>
            <Menu
              id="hr-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className={`${small} !text-[11px]`}>Menu</span>}
              buttonClassName="lg:hidden border border-[#c9a45c]/60 px-4 py-2.5 text-[#e3c47d]"
              panelClassName="bg-[#1a1416] p-6 text-[#efe6d2]"
              top={<Logo />}
              closeClassName={`border border-[#c9a45c]/60 px-4 py-2.5 ${small} !text-[11px] text-[#e3c47d]`}
              linkClassName="block border-b border-[#c9a45c]/20 py-4 font-marcellus text-4xl transition hover:text-[#e3c47d]"
              currentClassName="text-[#e3c47d]"
              bottom={<a href={`mailto:${info.email}`} className={`block py-4 text-center ${small} text-[#2a1d0e] ${brass}`}>Write to Mr. Basu</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#c9a45c]/25 bg-[#120d0e]">
      <div className={`${wrap} py-16 text-center`}>
        <p className={`${small} text-[#c9a45c]`}>— Est. MCMLXXXVIII —</p>
        <p className="mx-auto mt-6 max-w-3xl font-marcellus text-4xl leading-tight md:text-5xl">Bringing the great machines <span className="font-garamond text-[#e3c47d] italic">home again.</span></p>
        <div className="mx-auto mt-12 grid max-w-4xl gap-10 border-t border-[#c9a45c]/20 pt-10 text-left md:grid-cols-3">
          <div>
            <p className={`${small} !text-[10px] text-[#c9a45c]`}>The house</p>
            <p className="mt-3 font-garamond text-lg text-[#efe6d2]/80">{info.address}</p>
            <p className="font-garamond text-[#efe6d2]/55 italic">By appointment</p>
          </div>
          <div>
            <p className={`${small} !text-[10px] text-[#c9a45c]`}>Correspondence</p>
            <a href={tel} className="mt-3 block font-garamond text-lg text-[#efe6d2]/80 hover:text-[#e3c47d]">033 4006 1988</a>
            <a href={`mailto:${info.email}`} className="block font-garamond text-lg break-all text-[#efe6d2]/80 hover:text-[#e3c47d]">{info.email}</a>
          </div>
          <nav aria-label="Footer">
            <p className={`${small} !text-[10px] text-[#c9a45c]`}>Galleries</p>
            <ul className="mt-3 space-y-1.5 font-garamond text-lg">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
                <li key={l.href}><Link href={l.href} className="text-[#efe6d2]/75 transition hover:text-[#e3c47d]">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <p className={`${wrap} border-t border-[#c9a45c]/15 py-6 text-center font-garamond text-sm text-[#efe6d2]/40 italic`}>© MMXXVI · {info.legalName} · Topsia, Kolkata</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#e3c47d] focus:px-4 focus:py-2 focus:text-[#1a1416]">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip bg-[radial-gradient(#ffffff06_1px,transparent_1px)] bg-[length:4px_4px]">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, placard, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; placard?: [string, string]; children?: ReactNode }) {
  return (
    <section className="relative overflow-clip">
      <div className={`${wrap} grid items-center gap-14 pt-16 pb-20 md:pt-24 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-6" : "mx-auto max-w-4xl text-center"}>
          <p className={`ld-fade ${small} text-[#c9a45c]`}>{kicker}</p>
          <h1 className="ld-blur mt-6 font-marcellus text-[clamp(2.8rem,6.6vw,6rem)] leading-[1.02]" style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-7 font-garamond text-xl leading-relaxed text-[#efe6d2]/75 ${photo ? "max-w-xl" : "mx-auto max-w-2xl"}`} style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="relative lg:col-span-6">
            <Spot />
            <div className="ld-scale relative" style={d(0.15)}><Frame><Photo photo={photo} priority sizes="(min-width:1024px) 44vw, 90vw" frameClassName="aspect-[4/3]" /></Frame></div>
            {placard && <Placard no={placard[0]} title={placard[1]} className="ld-up absolute -bottom-8 left-6 w-56" />}
          </div>
        )}
      </div>
    </section>
  );
}

function Hall() {
  return (
    <section className="relative py-20 md:py-28">
      <div className={wrap}>
        <Title kicker="Recent restorations" center>The east gallery.</Title>
        <div className="mt-20 grid gap-16 md:grid-cols-3 md:gap-10">
          {exhibits.map((e, i) => (
            <figure key={e.name} className="sv-up relative" style={d(i * 0.1)}>
              <Spot className="h-[150%]" />
              <Frame className={i === 1 ? "md:-mt-8" : ""}><Photo photo={e.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5]" /></Frame>
              <figcaption className="relative mt-8 flex flex-col items-center gap-5 text-center">
                <Placard no={["IV", "VII", "XI"][i]} title={e.name} className="w-full max-w-64">{e.note}</Placard>
                <Odometer value={e.hours} label="Hours in our workshop" />
              </figcaption>
            </figure>
          ))}
        </div>
        <Rope className="mt-16" />
      </div>
    </section>
  );
}

function Rooms({ stages, title = "Five rooms, one method." }: { stages: [string, string][]; title?: string }) {
  return (
    <section className="border-y border-[#c9a45c]/20 bg-[#120d0e] py-20 md:py-28">
      <div className={wrap}>
        <Title kicker="Our method">{title}</Title>
        <ol className="mt-14 grid gap-px bg-[#c9a45c]/20 md:grid-cols-5">
          {stages.map(([t, x], i) => (
            <li key={t} className="sv-up relative overflow-hidden bg-[#1a1416] p-6 md:min-h-80">
              <span aria-hidden className="absolute -top-2 right-3 font-marcellus text-8xl text-[#c9a45c]/10">{["I", "II", "III", "IV", "V", "VI"][i]}</span>
              <p className={`${small} !text-[10px] text-[#c9a45c]`}>Room {["I", "II", "III", "IV", "V", "VI"][i]}</p>
              <p className="mt-6 font-marcellus text-2xl leading-tight">{t}</p>
              <p className="mt-4 font-garamond text-lg leading-snug text-[#efe6d2]/65">{x}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Volumes() {
  const spines = ["bg-[linear-gradient(90deg,#4a0f1a,#7a1a2c_20%,#5e1322_80%,#3a0b14)]", "bg-[linear-gradient(90deg,#14301f,#24503a_20%,#1c4030_80%,#0f2418)]", "bg-[linear-gradient(90deg,#2b1d10,#5a3e22_20%,#46301a_80%,#22170c)]"];
  return (
    <section className="py-20 md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
        <div>
          <Title kicker="What you take home">Three volumes,<br /><span className="font-garamond text-[#e3c47d] italic">one car.</span></Title>
          <p className="sv-fade mt-6 max-w-md font-garamond text-xl text-[#efe6d2]/70">A restoration is only as valuable as its records. Every car leaves us with three bound volumes and their digital copies.</p>
        </div>
        <div className="sv-up">
          <div className="flex items-end justify-center gap-2">
            {volumes.map(([t], i) => (
              <div key={t} className={`relative flex h-80 w-24 flex-col items-center justify-between rounded-[3px] py-6 shadow-[0_20px_30px_-14px_#000] md:w-28 ${spines[i]} ${i === 1 ? "h-[22rem]" : ""}`} style={{ rotate: i === 2 ? "4deg" : "0deg", transformOrigin: "bottom" }}>
                <span aria-hidden className="h-px w-3/4 bg-[#e3c47d]/60" />
                <span className="font-marcellus text-sm tracking-[0.2em] whitespace-nowrap text-[#e3c47d] uppercase [writing-mode:vertical-rl]">{t}</span>
                <span className="font-marcellus text-xs text-[#e3c47d]/80">Vol. {["I", "II", "III"][i]}</span>
              </div>
            ))}
          </div>
          <div className="mx-auto h-3 max-w-md bg-[linear-gradient(#5a3e22,#2b1d10)] shadow-[0_14px_20px_-10px_#000]" />
          <dl className="mt-10 grid gap-6 md:grid-cols-3">
            {volumes.map(([t, x], i) => <div key={t}><dt className="font-marcellus text-lg"><span className="text-[#c9a45c]">{["I", "II", "III"][i]}.</span> {t}</dt><dd className="mt-1 font-garamond text-[#efe6d2]/60">{x}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Ticket({ preset }: { preset?: string }) {
  return (
    <section id="enquire" className="py-20 md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title kicker="Admission by appointment">Tell us about<br /><span className="font-garamond text-[#e3c47d] italic">your motorcar.</span></Title>
          <p className="sv-fade mt-6 max-w-md font-garamond text-xl text-[#efe6d2]/70">Mr. Basu reads every enquiry and will write to you personally within the week.</p>
        </div>
        <div className="sv-up relative lg:col-span-7">
          <div className="relative flex bg-[#efe6d2] text-[#2a1d0e] shadow-[0_40px_70px_-30px_#000]">
            <div className="hidden w-28 shrink-0 flex-col items-center justify-between border-r-2 border-dashed border-[#2a1d0e]/30 py-8 sm:flex">
              <span className="font-marcellus text-xs tracking-[0.3em] uppercase [writing-mode:vertical-rl]">Admit one motorcar</span>
              <span className="font-marcellus text-2xl text-[#8a1a2c]">Nº 0412</span>
            </div>
            <div className="flex-1 p-6 md:p-9">
              <div className="flex items-baseline justify-between border-b border-[#2a1d0e]/25 pb-4">
                <p className="font-marcellus text-2xl">Heritage Restorations</p>
                <p className="font-garamond text-sm italic opacity-70">Topsia · Kolkata</p>
              </div>
              <ContactForm
                className="mt-6"
                fields={[
                  { name: "name", label: "Your name", type: "text", required: true, half: true },
                  { name: "email", label: "Email", type: "email", required: true, half: true },
                  { name: "car", label: "Make, model & year", type: "text", required: true, half: true },
                  { name: "interest", label: "Interested in", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
                  { name: "story", label: "Its story & current condition", type: "textarea", rows: 4 },
                ]}
                submitLabel="Send enquiry"
                successTitle="Thank you."
                successMessage="Mr. Basu will write to you personally within the week."
                labelClassName={`${small} !text-[10px] text-[#2a1d0e]/60`}
                inputClassName="border-b border-[#2a1d0e]/30 py-2 font-garamond text-lg focus:border-[#8a1a2c]"
                buttonClassName={`mt-2 w-full py-4 ${small} text-[#2a1d0e] shadow-[inset_0_1px_0_#fff8] transition hover:brightness-110 ${brass}`}
                successClassName="font-marcellus"
              />
            </div>
          </div>
          <span aria-hidden className="absolute top-1/2 -left-3 hidden size-6 -translate-y-1/2 rounded-full bg-[#1a1416] sm:block" />
          <span aria-hidden className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-[#1a1416]" />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative overflow-clip">
        <div className={`${wrap} pt-16 pb-10 text-center md:pt-24`}>
          <p className={`ld-fade ${small} text-[#c9a45c]`}>Classic & vintage motorcars · Kolkata · since 1988</p>
          <h1 className="mx-auto mt-6 max-w-5xl font-marcellus text-[clamp(3rem,8vw,7.4rem)] leading-[0.98]">
            <span className="ld-up block" style={d(0.05)}>Every great car</span>
            <span className="ld-up block font-garamond text-[#e3c47d] italic" style={d(0.18)}>deserves a museum.</span>
          </h1>
          <p className="ld-up mx-auto mt-8 max-w-2xl font-garamond text-xl text-[#efe6d2]/75" style={d(0.3)}>For thirty-eight years, three generations of Basus have taken tired classics down to their last bolt and brought them back exactly as they left the factory. Then they go home, which is better than any museum.</p>
        </div>
        <div className={`${wrap} relative pb-20`}>
          <div className="grid items-end gap-6 md:grid-cols-[1fr_1.6fr_1fr]">
            {[p.gallery[1], p.hero, p.s.oil].map((ph, i) => (
              <div key={i} className={`relative ${i !== 1 ? "hidden md:block" : ""}`}>
                <Spot />
                <div className="ld-scale relative" style={d(0.2 + i * 0.12)}><Frame><Photo photo={ph} priority={i === 1} sizes={i === 1 ? "(min-width:768px) 45vw, 90vw" : "25vw"} frameClassName={i === 1 ? "aspect-[4/3]" : "aspect-[3/4]"} /></Frame></div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center gap-6 md:flex-row md:justify-center">
            <Placard no="I" title="Coupé in blue, grey & yellow" className="ld-up w-64" >Restored and photographed the morning it went home.</Placard>
            <Link href={`${to.contact}#enquire`} className={`ld-up inline-flex items-center gap-3 px-7 py-4 ${small} text-[#2a1d0e] shadow-[inset_0_1px_0_#fff8] transition hover:brightness-110 ${brass}`} style={d(0.5)}>Begin a restoration <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <Rope className="mt-14" />
        </div>
      </section>

      <Hall />
      <Rooms stages={services[0].stages} />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Title kicker="The galleries">What we restore.</Title>
          <ul className="mt-12 border-t border-[#c9a45c]/30">
            {services.map((s) => (
              <li key={s.slug} className="sv-up">
                <Link href={to.service(s.slug)} className="group grid grid-cols-[3rem_1fr_auto] items-center gap-6 border-b border-[#c9a45c]/30 py-7 md:grid-cols-[5rem_1fr_1.3fr_10rem]">
                  <span className="font-marcellus text-2xl text-[#c9a45c]">{s.room}</span>
                  <span className="font-marcellus text-2xl transition group-hover:text-[#e3c47d] md:text-4xl">{s.name}</span>
                  <span className="hidden font-garamond text-lg text-[#efe6d2]/60 italic md:block">{s.line}</span>
                  <span className={`text-right ${small} !text-[10px] text-[#efe6d2]/55`}>{s.span}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Volumes />

      <section className="border-y border-[#c9a45c]/20 bg-[#120d0e] py-20 md:py-28">
        <figure className={`${wrap} mx-auto max-w-4xl text-center`}>
          <span aria-hidden className="font-marcellus text-7xl text-[#c9a45c]">❝</span>
          <blockquote className="sv-up mt-4 font-garamond text-3xl leading-snug italic md:text-4xl">My grandfather&apos;s Fiat came back better than the day he bought it in 1966. My father wept. So did I.</blockquote>
          <figcaption className={`mt-8 ${small} text-[#c9a45c]`}>— Rohan Mukherjee, Alipore</figcaption>
        </figure>
      </section>

      <Ticket />
    </Page>
  );
}

function About() {
  const years: [string, string][] = [["1988", "Prabir Basu opens a two-bay workshop on Topsia Road, restoring the city's old Austins and Fiats."], ["2001", "The metal shop is built around a second-hand English wheel that is still in use."], ["2012", "Amitabha Basu joins; the ledger system and photographic logs begin."], ["2026", "A third generation in the workshop, and more than eighty cars sent home."]];
  return (
    <Page current="about">
      <Cover kicker="The house of Basu" title={<>Three generations, <span className="font-garamond text-[#e3c47d] italic">one workshop.</span></>} intro="Heritage Restorations has been on Topsia Road since 1988. It is still a family firm, still small on purpose, and still answers every letter by hand." photo={p.about} placard={["II", "The forecourt, Topsia Road"]} />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Title kicker="The chronology" center>Our own provenance.</Title>
          <ol className="relative mt-14 space-y-10 before:absolute before:top-0 before:bottom-0 before:left-[4.5rem] before:w-px before:bg-[#c9a45c]/40 md:before:left-1/2">
            {years.map(([y, t], i) => (
              <li key={y} className={`sv-up relative grid grid-cols-[9rem_1fr] items-start gap-6 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:order-last md:[&>*:first-child]:text-left md:[&>*:last-child]:text-right" : ""}`}>
                <p className="text-center font-marcellus text-4xl text-[#e3c47d] md:text-right md:text-6xl">{y}</p>
                <p className="font-garamond text-xl leading-relaxed text-[#efe6d2]/75">{t}</p>
                <span aria-hidden className={`absolute top-3 left-[4.5rem] size-3 -translate-x-1/2 rotate-45 md:left-1/2 ${brass}`} />
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-y border-[#c9a45c]/20 bg-[#120d0e] py-20 md:py-28">
        <div className={wrap}>
          <Title kicker="Portraits">The hands.</Title>
          <div className="mt-14 grid gap-12 md:grid-cols-2">
            {team.map((m, i) => (
              <figure key={m.n} className="sv-up relative">
                <Spot />
                <Frame><Photo photo={m.photo} sizes="(min-width:768px) 44vw, 90vw" frameClassName="aspect-[4/5]" className="sepia-[0.25]" /></Frame>
                <Placard no={["XIV", "XV"][i]} title={m.n} className="relative mx-auto -mt-6 w-64">{m.r}</Placard>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Volumes />
      <Ticket />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The galleries" title={<>Five rooms of <span className="font-garamond text-[#e3c47d] italic">patient work.</span></>} intro="A full restoration passes through every room. Each can also be commissioned on its own: metalwork, mechanicals, paint and trim, or the research that tells a car's story." />
      <section className="pb-20">
        <div className={`${wrap} space-y-24`}>
          {services.map((s, i) => (
            <Link key={s.slug} href={to.service(s.slug)} className={`group grid items-center gap-12 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-last" : ""}`}>
              <div className="sv-up relative"><Spot /><Frame><Photo photo={s.photo} sizes="(min-width:768px) 44vw, 90vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-[1.03]" /></Frame></div>
              <div className="sv-up">
                <p className={`${small} text-[#c9a45c]`}>Room {s.room} · {s.span}</p>
                <p className="mt-4 font-marcellus text-4xl transition group-hover:text-[#e3c47d] md:text-5xl">{s.name}</p>
                <p className="mt-5 font-garamond text-xl text-[#efe6d2]/70">{s.line}</p>
                <span className={`mt-8 inline-flex items-center gap-3 ${small} !text-[11px] text-[#e3c47d]`}>Enter the room <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Hall />
      <Ticket />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`Room ${s.room} · ${s.span}`} title={s.name} intro={s.lead} photo={s.photo} placard={[s.room, s.name]}>
        <Link href="#enquire" className={`ld-up mt-10 inline-flex items-center gap-3 px-7 py-4 ${small} !text-[11px] text-[#2a1d0e] shadow-[inset_0_1px_0_#fff8] ${brass}`} style={d(0.3)}>Enquire <ArrowRight className="size-4" aria-hidden /></Link>
      </Cover>
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
          <div>
            <Title kicker="The placard">In brief.</Title>
            <dl className="sv-kids mt-10 border-t border-[#c9a45c]/30">
              {s.placard.map(([k, v]) => <div key={k} className="grid grid-cols-2 gap-6 border-b border-[#c9a45c]/30 py-5"><dt className={`${small} !text-[10px] text-[#c9a45c]`}>{k}</dt><dd className="font-garamond text-xl">{v}</dd></div>)}
            </dl>
          </div>
          <div>
            <Title kicker="Our practice">How we work.</Title>
            <ul className="sv-kids mt-10 space-y-5">{s.practice.map((x) => <li key={x} className="flex gap-4 font-garamond text-xl"><span aria-hidden className={`mt-2.5 size-2.5 shrink-0 rotate-45 ${brass}`} />{x}</li>)}</ul>
          </div>
        </div>
      </section>
      <Rooms stages={s.stages} title="The order of work." />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="Questions" className="lg:col-span-4">Often asked.</Title>
          <Faq name={`hr-${s.slug}`} items={s.faq} className="border-t border-[#c9a45c]/30 lg:col-span-8" itemClassName="border-b border-[#c9a45c]/30" summaryClassName="py-6 font-marcellus text-xl md:text-2xl" answerClassName="pb-6 font-garamond text-xl text-[#efe6d2]/70" icon={<Plus className="size-5 text-[#e3c47d]" />} />
        </div>
      </section>
      <section className="pb-8">
        <div className={wrap}>
          <p className={`sv-fade ${small} text-[#c9a45c]`}>The other rooms</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.filter((o) => o.slug !== s.slug).map((o) => (
              <Link key={o.slug} href={to.service(o.slug)} className="group sv-up block">
                <Frame><Photo photo={o.photo} sizes="(min-width:1024px) 22vw, 90vw" frameClassName="aspect-square" className="transition duration-700 group-hover:scale-105" /></Frame>
                <p className="mt-4 font-marcellus text-xl transition group-hover:text-[#e3c47d]"><span className="text-[#c9a45c]">{o.room}.</span> {o.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Ticket preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit" title={<>17/2 Topsia Road <span className="font-garamond text-[#e3c47d] italic">South.</span></>} intro="Visits are by appointment, so that a member of the family can walk you through the workshop and the cars on the floor." photo={p.cta} placard={["III", "The workshop floor"]} />
      <section className="pb-12">
        <div className={`${wrap} grid gap-px bg-[#c9a45c]/25 md:grid-cols-3`}>
          {[["The house", info.address, "https://maps.google.com/?q=Topsia+Road+South+Kolkata"], ["Telephone", "033 4006 1988", tel], ["Correspondence", info.email, `mailto:${info.email}`]].map(([k, v, h]) => (
            <a key={k} href={h} className="group sv-up bg-[#1a1416] p-8 text-center transition hover:bg-[#211a1c]">
              <p className={`${small} !text-[10px] text-[#c9a45c]`}>{k}</p>
              <p className="mt-4 font-garamond text-2xl break-words transition group-hover:text-[#e3c47d]">{v}</p>
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-8 text-center`}>{info.hours.map(([k, v]) => <p key={k} className="font-garamond text-lg text-[#efe6d2]/70"><span className="font-marcellus text-[#e3c47d]">{k}:</span> {v}</p>)}</div>
      </section>
      <Ticket />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Before you <span className="font-garamond text-[#e3c47d] italic">write.</span></>} intro="What owners usually ask about beginning a restoration, its time and cost, and keeping a car original." />
      <section className="pb-20">
        <div className={`${wrap} mx-auto max-w-4xl space-y-14`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k}>
              <h2 className="sv-up text-center font-marcellus text-3xl md:text-4xl"><span className="text-[#c9a45c]">{["I", "II", "III"][i]}.</span> {k}</h2>
              <Faq name="hr-faq" items={items} className="mt-6 border-t border-[#c9a45c]/30" itemClassName="border-b border-[#c9a45c]/30" summaryClassName="py-6 font-marcellus text-xl" answerClassName="pb-6 font-garamond text-xl text-[#efe6d2]/70" icon={<Plus className="size-5 text-[#e3c47d]" />} />
            </div>
          ))}
        </div>
      </section>
      <Ticket />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your letters, motorcars, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="bg-[#efe6d2] p-6 text-[#2a1d0e] shadow-[0_40px_70px_-30px_#000] md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "border-t-2 border-[#8a1a2c] bg-[#e6dbc2] p-5",
              tocTitle: `${small} !text-[10px] text-[#8a1a2c]`,
              tocLink: "font-garamond text-[#2a1d0e]/75 hover:text-[#8a1a2c] [&>span]:font-marcellus [&>span]:text-[#8a1a2c]",
              section: "border-t border-[#2a1d0e]/15 py-8 first:border-0 first:pt-0",
              h2: "font-marcellus text-3xl",
              num: "mr-3 text-[#8a1a2c]",
              p: "mt-4 font-garamond text-lg leading-relaxed text-[#2a1d0e]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 font-garamond text-lg leading-relaxed text-[#2a1d0e]/80 before:text-[#8a1a2c] before:content-['◆']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="font-garamond text-[#e3c47d] italic">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="font-garamond text-[#e3c47d] italic">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
