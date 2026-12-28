import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check, Droplet, Phone, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, info, links, p, plans, promises, reviews, services, team, to, type Service } from "./data";

/*
 * AquaFix Pro, the website: "The Water Report". Chennai counts every litre, so the site reads like a water report:
 * a tank cross-section whose level breathes, services ranked by litres saved, care plans as glasses filled to
 * different levels, and a pipe that carries the process from step to step.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const kick = "font-outfit text-xs font-semibold tracking-[0.24em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Water ───────────────────────── */

const wave = "M0 10 C 40 0, 80 0, 120 10 S 200 20, 240 10 S 320 0, 360 10 S 440 20, 480 10 V 400 H 0 Z";

/** A tank cross-section; the water surface rolls and the level is marked on the wall. */
function Tank({ level, uid, label }: { level: number; uid: string; label?: string }) {
  const top = 30 + (1 - level / 100) * 230;
  return (
    <svg viewBox="0 0 240 300" className="w-full" role="img" aria-label={`Water tank cross-section, ${level}% full`}>
      <defs>
        <clipPath id={`${uid}-c`}><rect x="22" y="30" width="196" height="240" rx="18" /></clipPath>
        <linearGradient id={`${uid}-g`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3cc0c5" /><stop offset="1" stopColor="#0c4a52" /></linearGradient>
      </defs>
      <rect x="22" y="30" width="196" height="240" rx="18" fill="#fff" />
      <g clipPath={`url(#${uid}-c)`}>
        <g transform={`translate(0 ${top})`}>
          <path className="af-wave" d={wave} fill={`url(#${uid}-g)`} opacity="0.55" />
          <path className="af-wave af-wave-2" d={wave} fill={`url(#${uid}-g)`} transform="translate(0 6)" />
        </g>
      </g>
      <rect x="22" y="30" width="196" height="240" rx="18" fill="none" stroke="#0c4a52" strokeWidth="4" />
      {[0, 25, 50, 75, 100].map((t) => {
        const y = 30 + (1 - t / 100) * 230 + 5;
        return (
          <g key={t}>
            <line x1="218" x2="232" y1={y} y2={y} stroke="#0c4a52" strokeWidth="2" />
            <text x="236" y={y + 4} fontSize="10" fill="#0c4a52" className="font-outfit">{t}</text>
          </g>
        );
      })}
      <rect x="100" y="14" width="40" height="16" rx="4" fill="#0c4a52" />
      {label && <text x="120" y="290" textAnchor="middle" fontSize="12" fill="#0c4a52" className="font-outfit" fontWeight="600">{label}</text>}
    </svg>
  );
}

function Wave({ fill, flip }: { fill: string; flip?: boolean }) {
  return (
    <div aria-hidden className={`h-12 overflow-hidden ${flip ? "rotate-180" : ""}`}>
      <svg viewBox="0 0 2880 60" preserveAspectRatio="none" className="af-drift h-full w-[200%]">
        <path d="M0 30 C 240 0 480 0 720 30 S 1200 60 1440 30 S 1920 0 2160 30 S 2640 60 2880 30 V60 H0 Z" fill={fill} />
      </svg>
    </div>
  );
}

function Drop({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <span className={`grid place-items-center rounded-[0_50%_50%_50%] bg-[#3cc0c5] ${className}`} style={{ rotate: "45deg" }}>
      <span style={{ rotate: "-45deg" }}>{children}</span>
    </span>
  );
}

function Title({ kicker, children, center, light, className = "" }: { kicker: string; children: ReactNode; center?: boolean; light?: boolean; className?: string }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <p className={`sv-fade ${kick} ${light ? "text-[#3cc0c5]" : "text-[#ff6b4a]"}`}>{kicker}</p>
      <h2 className="sv-up mt-3 font-fraunces text-5xl leading-[1] font-light tracking-tight md:text-6xl">{children}</h2>
    </div>
  );
}

function ReportRow({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className="group grid items-center gap-5 border-b border-[#0c4a52]/15 py-6 transition hover:bg-white/60 sm:grid-cols-[4rem_1fr_auto] md:grid-cols-[4rem_6rem_1fr_14rem_8rem] md:px-4">
      <Drop className="size-12"><span className="font-fraunces text-lg text-white">{i + 1}</span></Drop>
      <span className="hidden size-24 overflow-hidden rounded-full md:block">
        <Photo photo={s.photo} sizes="96px" frameClassName="aspect-square h-full" className="transition duration-700 group-hover:scale-110" />
      </span>
      <span>
        <span className="block font-fraunces text-2xl md:text-3xl">{s.name}</span>
        <span className="mt-1 block text-sm text-[#0c4a52]/65">{s.line}</span>
      </span>
      <span className="hidden md:block">
        <span className={`${kick} block !text-[10px] text-[#0c4a52]/50`}>Water saved</span>
        <span className="font-fraunces text-xl text-[#0f8a8f]">{s.saved}</span>
      </span>
      <span className="flex items-center gap-3 sm:justify-end">
        <span className="font-outfit text-lg font-semibold">{s.from}</span>
        <ArrowRight className="size-5 text-[#ff6b4a] transition group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="AquaFix Pro, home">
      <Drop className="size-8"><Droplet className="size-4 text-white" aria-hidden /></Drop>
      <span className={`font-fraunces text-2xl ${light ? "text-white" : ""}`}>AquaFix<span className="italic text-[#ff6b4a]"> Pro</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh px-3 pt-3">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 rounded-full bg-[rgb(255_255_255/calc(0.7+var(--sh)*0.25))] px-4 shadow-[0_10px_30px_-18px_rgb(12_74_82/0.6)] ring-1 ring-[#0c4a52]/10 backdrop-blur-md md:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-4 py-2 font-outfit text-sm font-medium transition ${l.key === active ? "bg-[#0c4a52] text-white" : "hover:bg-[#3cc0c5]/20"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#book`} className="hidden rounded-full bg-[#ff6b4a] px-5 py-2.5 font-outfit text-sm font-semibold text-white transition hover:bg-[#0c4a52] sm:inline-block">Book a visit</Link>
          <Menu
            id="af-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Droplet className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-10 place-items-center rounded-full bg-[#0c4a52] text-white"
            panelClassName="bg-[#0c4a52] p-6 text-white"
            top={<Logo light />}
            closeClassName={`rounded-full border border-white/40 px-4 py-2 ${kick}`}
            linkClassName="block border-b border-white/15 py-4 font-fraunces text-4xl font-light transition hover:text-[#3cc0c5]"
            currentClassName="italic text-[#3cc0c5]"
            bottom={<a href={tel} className="block rounded-full bg-[#ff6b4a] py-4 text-center font-outfit font-semibold">Call {info.phone}</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0c4a52] text-white">
      <Wave fill="#f6efe4" flip />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-6 max-w-sm font-fraunces text-3xl leading-snug font-light">Saving water, <span className="italic text-[#3cc0c5]">one fix at a time.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${kick} text-[#3cc0c5]`}>Visit</p>
          <p className="mt-3 text-white/80">{info.address}</p>
          <a href={tel} className="mt-2 block hover:text-[#3cc0c5]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block hover:text-[#3cc0c5]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${kick} text-[#3cc0c5]`}>Explore</p>
          <ul className="mt-3 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/80 hover:text-[#3cc0c5]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/15 py-6 text-xs text-white/50`}>© 2026 {info.legalName}</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#ff6b4a] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, aside }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; aside?: ReactNode }) {
  const side = aside ?? (photo && (
    <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[45%_55%_50%_50%/55%_45%_55%_45%] ring-8 ring-white">
      <Photo photo={photo} priority sizes="(min-width:1024px) 36vw, 90vw" frameClassName="h-full" />
    </div>
  ));
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-12 ${side ? "lg:grid-cols-12" : ""}`}>
        <div className={side ? "lg:col-span-7" : "mx-auto max-w-4xl text-center"}>
          <p className={`ld-fade ${kick} text-[#ff6b4a]`}>{kicker}</p>
          <h1 className="ld-blur mt-5 font-fraunces text-[clamp(3rem,7.5vw,6.6rem)] leading-[0.98] font-light tracking-tight" style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-7 text-lg leading-relaxed text-[#0c4a52]/75 ${side ? "max-w-xl" : "mx-auto max-w-2xl"}`} style={d(0.2)}>{intro}</p>
        </div>
        {side && <div className="ld-scale lg:col-span-5" style={d(0.15)}>{side}</div>}
      </div>
    </section>
  );
}

function PipeProcess({ steps, title }: { steps: [string, string][]; title: string }) {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="How it flows">{title}</Title>
        <div className="relative mt-14">
          <svg aria-hidden viewBox="0 0 1000 20" preserveAspectRatio="none" className="absolute top-7 left-0 hidden h-5 w-full md:block">
            <rect x="0" y="4" width="1000" height="12" rx="6" fill="#0c4a52" opacity="0.12" />
            <line className="af-flow" x1="0" x2="1000" y1="10" y2="10" stroke="#3cc0c5" strokeWidth="4" strokeDasharray="14 18" strokeLinecap="round" />
          </svg>
          <ol className="grid gap-10 md:grid-cols-4">
            {steps.map(([t, b], i) => (
              <li key={t} className="sv-up relative" style={d(i * 0.1)}>
                <span className="relative z-10 grid size-16 place-items-center rounded-full border-4 border-[#3cc0c5] bg-white font-fraunces text-2xl">{i + 1}</span>
                <h3 className="mt-5 font-fraunces text-2xl">{t}</h3>
                <p className="mt-2 text-[#0c4a52]/70">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section className="bg-[#0c4a52] text-white">
      <Wave fill="#f6efe4" />
      <div className={`${wrap} py-20`}>
        <Title kicker="Home water care plans" center light>Choose how full.</Title>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {plans.map((pl, i) => (
            <div key={pl.n} className={`sv-up relative rounded-[2rem] p-8 ${pl.hot ? "bg-white text-[#0c4a52]" : "bg-white/5 ring-1 ring-white/20"}`} style={d(i * 0.1)}>
              {pl.hot && <span className={`absolute -top-3 left-8 rounded-full bg-[#ff6b4a] px-3 py-1 ${kick} !text-[10px] text-white`}>Most popular</span>}
              <div className="flex items-end justify-between gap-6">
                <div>
                  <p className="font-fraunces text-4xl italic">{pl.n}</p>
                  <p className="mt-2 font-outfit text-3xl font-semibold">{pl.pr}<span className="text-base font-normal opacity-60"> /year</span></p>
                </div>
                <div aria-hidden className="relative h-28 w-16 overflow-hidden rounded-b-2xl border-4 border-t-0 border-current">
                  <div className="af-fill absolute inset-x-0 bottom-0 bg-[#3cc0c5]" style={{ "--lvl": `${pl.level}%` } as CSSProperties} />
                </div>
              </div>
              <ul className="mt-8 space-y-3">
                {pl.f.map((f) => <li key={f} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-[#3cc0c5]" aria-hidden />{f}</li>)}
              </ul>
              <Link href={`${to.contact}#book`} className={`mt-8 block rounded-full py-3.5 text-center font-outfit font-semibold transition ${pl.hot ? "bg-[#ff6b4a] text-white hover:bg-[#0c4a52]" : "bg-white/10 hover:bg-white hover:text-[#0c4a52]"}`}>Choose {pl.n}</Link>
            </div>
          ))}
        </div>
      </div>
      <Wave fill="#f6efe4" flip />
    </section>
  );
}

function Promises() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="Our promise" center>Four drops of trust.</Title>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(([t, b], i) => (
            <div key={t} className="sv-up text-center" style={{ ...d(i * 0.08), marginTop: `${[0, 2.5, 1, 3.5][i]}rem` }}>
              <Drop className="mx-auto size-20"><Droplet className="size-7 text-white" aria-hidden /></Drop>
              <h3 className="mt-6 font-fraunces text-2xl">{t}</h3>
              <p className="mt-2 text-[#0c4a52]/70">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function People() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="The people">Who comes to your door.</Title>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.n} className="sv-up" style={d(i * 0.08)}>
              <div className="overflow-hidden rounded-[45%_55%_50%_50%/55%_45%_55%_45%]">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-square" />
              </div>
              <figcaption className="mt-5 text-center">
                <p className="font-fraunces text-2xl">{m.n}</p>
                <p className={`${kick} mt-1 !text-[10px] text-[#ff6b4a]`}>{m.r}</p>
                <p className="mt-2 text-[#0c4a52]/70">{m.d}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="book" className="pb-24">
      <div className={wrap}>
        <div className="grid overflow-hidden rounded-[2.5rem] bg-white shadow-[0_30px_60px_-40px_rgb(12_74_82/0.6)] lg:grid-cols-12">
          <div className="relative bg-[#3cc0c5]/15 p-8 md:p-12 lg:col-span-5">
            <p className={`${kick} text-[#ff6b4a]`}>Slots available today</p>
            <h2 className="mt-4 font-fraunces text-5xl leading-none font-light">Book a <span className="italic">visit.</span></h2>
            <p className="mt-5 text-[#0c4a52]/70">We confirm on WhatsApp with your technician&apos;s name and arrival window.</p>
            <a href={tel} className="mt-6 inline-flex items-center gap-2 font-outfit text-lg font-semibold"><Phone className="size-5 text-[#ff6b4a]" aria-hidden /> {info.phone}</a>
            <div className="mx-auto mt-8 hidden w-40 lg:block"><Tank level={64} uid="bk" /></div>
          </div>
          <div className="p-8 md:p-12 lg:col-span-7">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "service", label: "Service", type: "select", options: [...services.map((s) => s.name), "Care plan enquiry"], defaultValue: preset, required: true, half: true },
                { name: "area", label: "Area", type: "text", required: true, half: true },
                { name: "notes", label: "What's happening?", type: "textarea", rows: 4 },
              ]}
              submitLabel="Confirm booking"
              successTitle="You're booked in."
              successMessage="We'll send a WhatsApp confirmation with your technician's name and arrival window."
              inputClassName="w-full rounded-2xl border border-[#0c4a52]/20 bg-[#f6efe4]/60 px-4 py-3 font-outfit outline-none focus:border-[#3cc0c5] focus:ring-4 focus:ring-[#3cc0c5]/20"
              labelClassName={`${kick} !text-[10px] text-[#0c4a52]/60`}
              buttonClassName="mt-2 w-full rounded-full bg-[#ff6b4a] py-4 font-outfit text-lg font-semibold text-white transition hover:bg-[#0c4a52]"
              successClassName="py-12 text-center font-fraunces text-4xl italic"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 ${kick} text-[#0f8a8f] shadow-sm`}><Droplet className="size-3.5" aria-hidden /> Chennai water report · 2026</p>
            <h1 className="mt-6 font-fraunces text-[clamp(3.4rem,8.5vw,7.8rem)] leading-[0.92] font-light tracking-tight">
              <span className="ld-blur block">Every drop,</span>
              <span className="ld-blur block italic text-[#0f8a8f]" style={d(0.12)}>accounted for.</span>
            </h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#0c4a52]/75" style={d(0.25)}>
              Non-invasive leak detection, tap repairs, waterproofing and tank cleaning across Chennai. We listen for the leak before we lift a tile.
            </p>
            <div className="ld-up mt-8 flex flex-wrap gap-3" style={d(0.35)}>
              <Link href={`${to.service("leak-detection")}#book`} className="rounded-full bg-[#ff6b4a] px-7 py-4 font-outfit font-semibold text-white transition hover:bg-[#0c4a52]">Book leak detection</Link>
              <Link href="#plans" className="rounded-full bg-white px-7 py-4 font-outfit font-semibold ring-1 ring-[#0c4a52]/15 transition hover:ring-[#0c4a52]">See care plans</Link>
            </div>
            <dl className="ld-up mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#0c4a52]/15 pt-6" style={d(0.45)}>
              {[["1.2M L", "saved for customers in 2025"], ["4.8 ★", "from 1,900 bookings"], ["40+", "RWA contracts"]].map(([n, l]) => (
                <div key={l}><dt className="sr-only">{l}</dt><dd><span className="block font-fraunces text-3xl md:text-4xl">{n}</span><span className="text-sm text-[#0c4a52]/60">{l}</span></dd></div>
              ))}
            </dl>
          </div>
          <div className="ld-scale relative mx-auto w-full max-w-sm lg:col-span-5" style={d(0.2)}>
            <Tank level={72} uid="hero" label="Overhead tank · 1,500 L" />
            <div className="af-bob absolute top-1/3 -left-4 rounded-2xl bg-white px-4 py-3 shadow-lg md:-left-12">
              <p className={`${kick} !text-[9px] text-[#ff6b4a]`}>Leak found</p>
              <p className="font-fraunces text-xl">within 10 cm</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className={wrap}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <Title kicker="The report">Gentle fixes, lasting results.</Title>
            <Link href={to.services} className={`sv-fade inline-flex items-center gap-2 ${kick} text-[#ff6b4a]`}>All services <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids border-t border-[#0c4a52]/15">
            {services.map((s, i) => <ReportRow key={s.slug} s={s} i={i} />)}
          </div>
        </div>
      </section>

      <div id="plans"><Plans /></div>
      <Promises />
      <PipeProcess title="Diagnose first. Open only what needs opening." steps={[["Listen", "Acoustic and thermal survey before anything is touched."], ["Quote", "A fixed price you approve on your phone."], ["Fix", "Small, clean repairs with branded parts."], ["Prove", "Pressure test and before-and-after photos."]]} />

      <section className="py-16">
        <div className={wrap}>
          <Title kicker="4.8 ★ from 1,900 verified bookings">Happy taps, happy homes.</Title>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
              <figure key={r.n} className="sv-up rounded-[2rem] bg-white p-7" style={d(i * 0.08)}>
                <p className="text-[#ff6b4a]" aria-label="5 out of 5 stars">★★★★★</p>
                <blockquote className="mt-4 font-fraunces text-xl leading-snug">“{r.q}”</blockquote>
                <figcaption className={`${kick} mt-5 !text-[10px] text-[#0c4a52]/60`}>{r.n} · {r.a}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Book />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="About AquaFix Pro" title={<>Plumbers who <span className="italic text-[#0f8a8f]">listen first.</span></>} intro="Senthil Kumar started AquaFix Pro in Besant Nagar after years of watching plumbers break whole floors to find one leak. We bought listening kits and thermal cameras instead, and we've been finding leaks with one tile ever since." photo={p.about} />
      <section className="pb-8">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[["1.2M L", "Water saved for customers in 2025"], ["40+", "Chennai RWAs on annual contracts"], ["1,900", "Verified bookings, 4.8 ★ average"]].map(([n, l], i) => (
            <div key={l} className="sv-up rounded-[2rem] bg-white p-8 text-center" style={d(i * 0.08)}>
              <p className="font-fraunces text-6xl font-light text-[#0f8a8f]">{n}</p>
              <p className="mt-2 text-[#0c4a52]/70">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <People />
      <Promises />
      <PipeProcess title="The AquaFix way." steps={[["Listen", "Acoustic and thermal survey before anything is touched."], ["Quote", "A fixed price you approve on your phone."], ["Fix", "Small, clean repairs with branded parts."], ["Prove", "Pressure test and before-and-after photos."]]} />
      <Book />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Services" title={<>Five ways to <span className="italic text-[#0f8a8f]">waste less.</span></>} intro="Every service starts with measurement, and every quote shows the price before we begin." aside={<Tank level={48} uid="svc" label="Sump · 6,000 L" />} />
      <section className="pb-8">
        <div className={`${wrap} sv-kids grid gap-8 md:grid-cols-2`}>
          {services.map((s, i) => (
            <Link key={s.slug} href={to.service(s.slug)} className="group overflow-hidden rounded-[2rem] bg-white transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative">
                <Photo photo={s.photo} sizes="(min-width:768px) 45vw, 90vw" frameClassName="aspect-[16/9]" className="transition duration-700 group-hover:scale-105" />
                <Drop className="absolute top-4 left-4 size-12"><span className="font-fraunces text-lg text-white">{i + 1}</span></Drop>
              </div>
              <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-fraunces text-3xl">{s.name}</h2>
                  <span className="shrink-0 font-outfit text-lg font-semibold">{s.from}</span>
                </div>
                <p className="mt-2 text-[#0c4a52]/70">{s.line}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#3cc0c5]/15 px-3 py-1 text-sm text-[#0f8a8f]"><Droplet className="size-4" aria-hidden /> {s.saved}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Plans />
      <Book />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`${s.short} · from ${s.from}`} title={s.name} intro={s.lead} photo={s.photo} />
      <section className="pb-16">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#0c4a52]/60"><Link href={to.services} className="font-semibold hover:text-[#ff6b4a]">Services</Link> / {s.short}</nav>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="sv-up rounded-[2rem] bg-[#0c4a52] p-8 text-white">
              <p className={`${kick} text-[#3cc0c5]`}>Water saved</p>
              <p className="mt-3 font-fraunces text-4xl font-light">{s.saved}</p>
              <div className="mx-auto mt-6 w-36"><Tank level={80} uid={`d-${s.slug}`} /></div>
            </div>
            <div className="sv-up rounded-[2rem] bg-white p-8">
              <p className={`${kick} text-[#ff6b4a]`}>Signs you need this</p>
              <ul className="mt-5 space-y-4">{s.signs.map((x) => <li key={x} className="flex gap-3"><Droplet className="mt-0.5 size-5 shrink-0 text-[#3cc0c5]" aria-hidden />{x}</li>)}</ul>
            </div>
            <div className="sv-up rounded-[2rem] bg-white p-8">
              <p className={`${kick} text-[#ff6b4a]`}>What&apos;s included</p>
              <ul className="mt-5 space-y-4">{s.includes.map((x) => <li key={x} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-[#0f8a8f]" aria-hidden />{x}</li>)}</ul>
              <p className="mt-6 border-t border-[#0c4a52]/10 pt-4 font-outfit text-lg">From <strong>{s.from}</strong></p>
            </div>
          </div>
        </div>
      </section>
      <PipeProcess title="Step by step." steps={s.steps} />
      <section className="py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="Questions" className="lg:col-span-4">Before you book.</Title>
          <Faq name={`af-${s.slug}`} items={s.faq} className="lg:col-span-8" itemClassName="border-b border-[#0c4a52]/15" summaryClassName="py-5 font-fraunces text-2xl" answerClassName="pb-5 text-lg text-[#0c4a52]/70" icon={<Plus className="size-6 text-[#ff6b4a]" />} />
        </div>
      </section>
      <section className="py-12">
        <div className={wrap}>
          <p className={`sv-fade ${kick} text-[#ff6b4a]`}>More from the report</p>
          <div className="sv-kids mt-4 border-t border-[#0c4a52]/15">
            {services.filter((o) => o.slug !== slug).map((o) => <ReportRow key={o.slug} s={o} i={services.indexOf(o)} />)}
          </div>
        </div>
      </section>
      <Book preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Contact" title={<>Besant Nagar, <span className="italic text-[#0f8a8f]">by the sea.</span></>} intro="Our team covers all of Chennai, from Anna Nagar to Sholinganallur. Call, write, or book a slot below." />
      <section className="pb-16">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[["Call", info.phone, tel], ["Write", info.email, `mailto:${info.email}`], ["Visit", info.address, "https://maps.google.com/?q=3rd+Main+Road+Besant+Nagar+Chennai"]].map(([k, v, href], i) => (
            <a key={k} href={href} className="group sv-up rounded-[2rem] bg-white p-8 transition hover:bg-[#0c4a52] hover:text-white" style={d(i * 0.08)}>
              <Drop className="size-12"><Droplet className="size-5 text-white" aria-hidden /></Drop>
              <p className={`${kick} mt-6 text-[#ff6b4a]`}>{k}</p>
              <p className="mt-2 font-fraunces text-2xl break-words">{v}</p>
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-6`}>
          <div className="sv-up rounded-[2rem] bg-[#0c4a52] p-8 text-white md:p-10">
            <p className={`${kick} text-[#3cc0c5]`}>Tide table (our hours)</p>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {info.hours.map(([k, v]) => <li key={k}><p className="font-fraunces text-2xl italic">{k}</p><p className="mt-1 text-white/75">{v}</p></li>)}
            </ul>
          </div>
        </div>
      </section>
      <Book />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Questions, <span className="italic text-[#0f8a8f]">answered.</span></>} intro="About leaks, tanks, plans and buildings. Can't find yours? Call and ask a technician." />
      <section className="pb-12">
        <div className={`${wrap} mx-auto max-w-4xl space-y-12`}>
          {Object.entries(faq).map(([k, items]) => (
            <div key={k} className="sv-up rounded-[2rem] bg-white p-7 md:p-10">
              <h2 className="flex items-center gap-3 font-fraunces text-3xl"><Drop className="size-9"><Droplet className="size-4 text-white" aria-hidden /></Drop>{k}</h2>
              <Faq name="af-faq" items={items} className="mt-4" itemClassName="border-b border-[#0c4a52]/15 last:border-0" summaryClassName="py-5 text-lg font-medium" answerClassName="pb-5 text-[#0c4a52]/70" icon={<Plus className="size-5 text-[#ff6b4a]" />} />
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
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, visits, care plans and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[2.5rem] bg-white p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[1.5rem] bg-[#3cc0c5]/10 p-5",
              tocTitle: `${kick} text-[#ff6b4a]`,
              tocLink: "text-sm text-[#0c4a52]/75 hover:text-[#ff6b4a] [&>span]:font-fraunces [&>span]:text-[#0f8a8f]",
              section: "border-t border-[#0c4a52]/15 py-8 first:border-0 first:pt-0",
              h2: "font-fraunces text-3xl",
              num: "mr-3 italic text-[#0f8a8f]",
              p: "mt-4 leading-relaxed text-[#0c4a52]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#0c4a52]/80 before:mt-2 before:size-2.5 before:shrink-0 before:rounded-[0_50%_50%_50%] before:rotate-45 before:bg-[#3cc0c5] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#0f8a8f]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#0f8a8f]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
