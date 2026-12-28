import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Phone, Plus, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, info, links, p, rates, reviews, services, stats, team, to, type Service } from "./data";

/*
 * Spark Electric, the website: "Tested & Tagged". The landing page's black-and-yellow voltage becomes the paperwork of
 * a safe installation: warning labels, equipment rating plates, red lockout tags for the process, licence ID cards,
 * and a test certificate whose readings tick to PASS.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const lab = "font-archivo text-[11px] font-bold tracking-[0.2em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const hazard = "bg-[repeating-linear-gradient(-45deg,#e3262b_0_14px,#fff_14px_28px)]";

/* ───────────────────────── Labels & tags ───────────────────────── */

function Triangle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 90" className={className} aria-hidden>
      <path d="M50 4 L96 86 H4 Z" fill="#ffd400" stroke="#0a0a0a" strokeWidth="6" strokeLinejoin="round" />
      <path className="se-bolt" d="M55 24 L36 56 H49 L44 76 L64 44 H51 Z" fill="#0a0a0a" />
    </svg>
  );
}

/** A black equipment rating plate with engraved fields. */
function Plate({ rows, className = "" }: { rows: [string, string][]; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-px rounded-md bg-white/20 p-px ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="bg-[#0a0a0a] px-3 py-2">
          <dt className="font-archivo text-[9px] font-bold tracking-[0.2em] text-white/50 uppercase">{k}</dt>
          <dd className="mt-0.5 font-archivo-black text-sm text-white">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A red lockout tag with an eyelet and a cable tie. */
function Tag({ n, title, text, rot = 0 }: { n: number; title: string; text: string; rot?: number }) {
  return (
    <li className="sv-up relative pt-10" style={{ rotate: `${rot}deg` }}>
      <span aria-hidden className="absolute top-0 left-1/2 h-12 w-0.5 -translate-x-1/2 bg-[#0a0a0a]/50" />
      <div className="relative rounded-b-xl rounded-t-[2.5rem] bg-[#e3262b] px-5 pt-12 pb-6 text-white shadow-[0_18px_30px_-18px_rgb(0_0_0/0.6)]">
        <span aria-hidden className="absolute top-4 left-1/2 size-5 -translate-x-1/2 rounded-full bg-[#f4f4f2] ring-4 ring-[#a9141a]" />
        <p className="font-archivo-black text-6xl leading-none text-white/25">0{n}</p>
        <div className="mt-2 border-y-2 border-white py-1 text-center font-archivo-black text-sm tracking-[0.2em] uppercase">Step {n}</div>
        <h3 className="mt-4 font-archivo-black text-2xl uppercase">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/85">{text}</p>
      </div>
    </li>
  );
}

/** The test certificate: readings tick to PASS one by one. */
function Certificate({ rows, title = "Electrical installation test certificate", no = "SE/26/2147" }: { rows: [string, string, string][]; title?: string; no?: string }) {
  return (
    <div className="relative border-2 border-[#0a0a0a] bg-white shadow-[12px_12px_0_#0a0a0a]">
      <div className={`h-3 ${hazard}`} />
      <div className="p-5 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={`${lab} text-[#e3262b]`}>Spark Electric · Certificate</p>
            <p className="mt-1 font-archivo-black text-xl leading-tight uppercase">{title}</p>
          </div>
          <p className="font-archivo text-xs whitespace-nowrap text-[#0a0a0a]/60">No. {no}</p>
        </div>
        <table className="mt-5 w-full text-left text-sm">
          <caption className="sr-only">Test results</caption>
          <thead>
            <tr className="border-b-2 border-[#0a0a0a]">
              {["Test", "Reading", "Scope", "Result"].map((h) => <th key={h} scope="col" className={`${lab} py-2 pr-2 !text-[9px]`}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(([t, r, s], i) => (
              <tr key={t} className="border-b border-[#0a0a0a]/15">
                <th scope="row" className="py-3 pr-2 font-bold">{t}</th>
                <td className="py-3 pr-2 font-archivo-black">{r}</td>
                <td className="py-3 pr-2 text-[#0a0a0a]/60">{s}</td>
                <td className="py-3">
                  <span className="se-pass inline-flex items-center gap-1 rounded bg-[#0a0a0a] px-2 py-1 font-archivo-black text-[10px] text-white" style={{ "--d": `${0.6 + i * 0.35}s` } as CSSProperties}>
                    <Check className="size-3 text-[#4ade80]" aria-hidden /> PASS
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-5 flex items-end justify-between gap-4">
          <p className="text-xs text-[#0a0a0a]/60">Tested and signed by a Class-A licensed supervisor.</p>
          <span className="se-stamp grid size-20 shrink-0 -rotate-12 place-items-center rounded-full border-4 border-double border-[#e3262b] text-center font-archivo-black text-[11px] leading-tight text-[#e3262b]">SAFE<br />TO USE</span>
        </div>
      </div>
    </div>
  );
}

function Title({ kicker, children, light, className = "" }: { kicker: string; children: ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade inline-flex items-center gap-2 ${lab} ${light ? "text-[#ffd400]" : "text-[#e3262b]"}`}><Zap className="size-3.5" aria-hidden /> {kicker}</p>
      <h2 className="sv-up mt-3 font-archivo-black text-5xl leading-[0.92] uppercase md:text-7xl">{children}</h2>
    </div>
  );
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group block bg-[#0a0a0a] p-2 text-white transition hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[16/10]" className="grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
        <span className="absolute top-2 left-2 bg-[#ffd400] px-2 py-1 font-archivo-black text-xs text-[#0a0a0a]">{s.code}</span>
        <span className="absolute right-2 bottom-2 grid size-10 place-items-center bg-[#e3262b] transition group-hover:rotate-45"><ArrowUpRight className="size-5" aria-hidden /></span>
      </div>
      <div className="p-4">
        <h3 className="font-archivo-black text-2xl uppercase">{s.name}</h3>
        <p className="mt-2 text-sm text-white/65">{s.line}</p>
        <Plate className="mt-4" rows={[["From", s.from], ["Duration", s.time]]} />
      </div>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Spark Electric, home">
      <Triangle className="h-9 w-10" />
      <span className={`font-archivo-black text-xl tracking-tight uppercase ${light ? "text-white" : ""}`}>Spark<span className="text-[#e3262b]">Electric</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-white/95 shadow-[0_8px_24px_-16px_rgb(0_0_0/calc(var(--sh)*0.5))] backdrop-blur">
      <div className={`h-1.5 ${hazard}`} />
      <div className={`${wrap} flex h-[70px] items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`px-4 py-2 ${lab} transition ${l.key === active ? "bg-[#0a0a0a] text-white" : "hover:bg-[#ffd400]"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={tel} className={`hidden items-center gap-2 bg-[#e3262b] px-4 py-3 ${lab} text-white transition hover:bg-[#0a0a0a] sm:inline-flex`}>
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-70 motion-reduce:hidden" /><span className="relative inline-flex size-2 rounded-full bg-white" /></span>
            24/7 · {info.phone}
          </a>
          <Menu
            id="se-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Zap className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-11 place-items-center bg-[#0a0a0a] text-[#ffd400]"
            panelClassName="bg-[#0a0a0a] p-6 text-white"
            top={<Logo light />}
            closeClassName={`border-2 border-white px-3 py-2 ${lab}`}
            linkClassName="block border-b border-white/20 py-4 font-archivo-black text-4xl uppercase transition hover:text-[#ffd400]"
            currentClassName="text-[#e3262b]"
            bottom={<a href={tel} className={`block bg-[#e3262b] py-4 text-center ${lab}`}>Emergency · {info.phone}</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className={`h-3 ${hazard}`} />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-6">
          <p className="font-archivo-black text-5xl leading-[0.9] uppercase md:text-7xl">Let&apos;s wire<br />it <span className="text-[#e3262b]">right.</span></p>
          <a href={tel} className="mt-8 inline-flex items-center gap-2 bg-[#ffd400] px-5 py-3 font-archivo-black text-[#0a0a0a] uppercase"><Phone className="size-4" aria-hidden /> {info.phone}</a>
        </div>
        <div className="md:col-span-3">
          <p className={`${lab} text-[#ffd400]`}>Workshop</p>
          <p className="mt-3 text-white/75">{info.address}</p>
          <a href={`mailto:${info.email}`} className="mt-2 block text-white/75 hover:text-white">{info.email}</a>
          <ul className="mt-4 space-y-1 text-sm text-white/60">{info.hours.map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${lab} text-[#ffd400]`}>Index</p>
          <ul className="mt-3 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 hover:text-[#ffd400]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-white/15 py-6 ${lab} !text-[10px] text-white/40`}>© 2026 {info.legalName} · Licensed electrical contractor · Mumbai</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#e3262b] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, side }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; side?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-12 ${photo || side ? "lg:grid-cols-12" : ""}`}>
        <div className={photo || side ? "lg:col-span-7" : "max-w-5xl"}>
          <p className={`ld-fade inline-flex items-center gap-2 ${lab} text-[#e3262b]`}><Triangle className="h-5 w-6" /> {kicker}</p>
          <h1 className="ld-blur mt-5 font-archivo-black text-[clamp(3rem,8vw,7.2rem)] leading-[0.88] uppercase" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#0a0a0a]/70" style={d(0.2)}>{intro}</p>
        </div>
        {(photo || side) && (
          <div className="ld-scale lg:col-span-5" style={d(0.15)}>
            {side ?? (
              <div className="bg-[#0a0a0a] p-2">
                <Photo photo={photo!} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/3]" className="grayscale" />
                <p className={`${lab} px-2 pt-2 pb-1 !text-[10px] text-white/60`}>Fig. 1 · On site</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-[#0a0a0a] text-white">
      <div className={`${wrap} grid grid-cols-2 gap-px bg-white/15 lg:grid-cols-4`}>
        {stats.map(([n, l], i) => (
          <div key={l} className="sv-up bg-[#0a0a0a] px-6 py-10" style={d(i * 0.06)}>
            <p className={`font-archivo-black text-5xl md:text-6xl ${i === 1 ? "text-[#e3262b]" : i === 3 ? "text-[#ffd400]" : ""}`}>{n}</p>
            <p className={`${lab} mt-3 !text-[10px] text-white/60`}>{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Process({ steps, title = "Isolate. Test. Then touch." }: { steps: [string, string][]; title?: string }) {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="Lockout / tagout, every job">{title}</Title>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, b], i) => <Tag key={t} n={i + 1} title={t} text={b} rot={[-2, 1.5, -1, 2][i]} />)}
        </ol>
      </div>
    </section>
  );
}

function Rates() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="No surprises">Straight rates.</Title>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rates.map(([t, v, n], i) => (
            <div key={t} className="sv-up relative border-2 border-[#0a0a0a] bg-white p-6 transition hover:bg-[#ffd400]" style={d(i * 0.06)}>
              <span aria-hidden className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full border-2 border-[#0a0a0a] bg-[#f4f4f2]" />
              <p className={`${lab} text-[#e3262b]`}>{t}</p>
              <p className="mt-4 font-archivo-black text-6xl">{v}</p>
              <p className="mt-2 text-sm text-[#0a0a0a]/60">{n}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Crew() {
  return (
    <section className="bg-[#0a0a0a] py-24 text-white">
      <div className={wrap}>
        <Title kicker="Ask for the licence number" light>The licensed crew.</Title>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.n} className="sv-up overflow-hidden rounded-2xl bg-white text-[#0a0a0a]" style={d(i * 0.08)}>
              <div className="flex items-center justify-between bg-[#e3262b] px-5 py-3 text-white">
                <span className={lab}>Spark Electric · ID</span>
                <Triangle className="h-6 w-7" />
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-4 p-5">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="120px" frameClassName="aspect-[3/4] rounded-md" className="grayscale" />
                <figcaption>
                  <p className="font-archivo-black text-xl leading-tight uppercase">{m.n}</p>
                  <p className="mt-1 text-sm">{m.r}</p>
                  <p className={`${lab} mt-4 !text-[9px] text-[#0a0a0a]/50`}>Licence</p>
                  <p className="text-sm font-bold">{m.l}</p>
                  <p className={`${lab} mt-2 !text-[9px] text-[#0a0a0a]/50`}>With us</p>
                  <p className="text-sm font-bold">{m.y}</p>
                </figcaption>
              </div>
              <div aria-hidden className="mx-5 mb-5 h-8 bg-[repeating-linear-gradient(90deg,#0a0a0a_0_2px,transparent_2px_5px,#0a0a0a_5px_6px,transparent_6px_9px)]" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkOrder({ preset }: { preset?: string }) {
  return (
    <section id="hire" className="py-24">
      <div className={`${wrap} grid gap-0 border-2 border-[#0a0a0a] bg-white lg:grid-cols-12`}>
        <div className="relative bg-[#0a0a0a] p-8 text-white lg:col-span-5 md:p-12">
          <p className={`${lab} text-[#ffd400]`}>Work order · Form SE-1</p>
          <h2 className="mt-4 font-archivo-black text-5xl leading-[0.9] uppercase md:text-6xl">Let&apos;s wire it.</h2>
          <p className="mt-6 text-white/70">We call within the hour (9 am – 8 pm) to lock in a visit. Emergencies: call the 24/7 line now.</p>
          <a href={tel} className="mt-8 inline-flex items-center gap-2 bg-[#e3262b] px-5 py-3 font-archivo-black uppercase"><Phone className="size-4" aria-hidden /> {info.phone}</a>
          <Triangle className="absolute right-6 bottom-6 hidden h-20 w-24 opacity-90 lg:block" />
        </div>
        <div className="p-8 lg:col-span-7 md:p-12">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
              { name: "property", label: "Property", type: "select", options: ["Flat", "Bungalow / row house", "Shop / studio", "Office", "Housing society"], required: true, half: true },
              { name: "brief", label: "Brief", type: "textarea", rows: 4 },
            ]}
            submitLabel="Submit work order"
            successTitle="Charged up."
            successMessage="We'll call within the hour (9 am – 8 pm) to lock in a visit."
            inputClassName="w-full border-2 border-[#0a0a0a] bg-[#f4f4f2] px-4 py-3 outline-none focus:border-[#e3262b] focus:bg-white"
            labelClassName={`${lab} !text-[10px] text-[#0a0a0a]/60`}
            buttonClassName="mt-2 w-full bg-[#e3262b] px-6 py-4 font-archivo-black text-lg text-white uppercase transition hover:bg-[#0a0a0a]"
            successClassName="py-12 text-center font-archivo-black text-5xl uppercase"
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-10 pb-20 md:pt-14`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade inline-flex items-center gap-2 border-2 border-[#0a0a0a] bg-[#ffd400] px-3 py-1.5 ${lab}`}><Zap className="size-3.5" aria-hidden /> Mumbai · Licensed Class-A</p>
            <h1 className="mt-6 font-archivo-black text-[clamp(2.7rem,7vw,6.4rem)] leading-[0.86] uppercase">
              <span className="ld-blur block">Live wires.</span>
              <span className="ld-blur block text-[#e3262b]" style={d(0.12)}>Zero</span>
              <span className="ld-blur block" style={d(0.22)}>shortcuts.</span>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#0a0a0a]/70" style={d(0.3)}>
              Electrical contracting for homes, studios and retail across Mumbai. Clean installs, every circuit tested, and a signed certificate on the date we promise.
            </p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.4)}>
              <Link href="#hire" className="bg-[#e3262b] px-7 py-4 font-archivo-black text-white uppercase transition hover:bg-[#0a0a0a]">Book an electrician</Link>
              <Link href={to.services} className="inline-flex items-center gap-2 border-2 border-[#0a0a0a] px-7 py-4 font-archivo-black uppercase transition hover:bg-[#0a0a0a] hover:text-white">Services <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
          </div>
          <div className="ld-up lg:col-span-5" style={d(0.2)}>
            <Certificate rows={[["Insulation resistance", "> 200 MΩ", "All circuits"], ["Earth loop impedance", "0.38 Ω", "Main earth"], ["RCD trip time", "18 ms", "30 mA RCCB"], ["Polarity", "Correct", "All sockets"]]} />
          </div>
        </div>
      </section>

      <Stats />

      <section className="py-24">
        <div className={wrap}>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Title kicker="Rated & specified">What we wire.</Title>
            <Link href={to.services} className={`sv-fade inline-flex items-center gap-2 ${lab} text-[#e3262b]`}>All services <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.slug} s={s} />)}
            <Link href="#hire" className="grid place-items-center bg-[#ffd400] p-8 text-center transition hover:bg-[#e3262b] hover:text-white">
              <span><Triangle className="mx-auto h-16 w-20" /><span className="mt-4 block font-archivo-black text-3xl uppercase">Not sure what you need?</span><span className={`${lab} mt-2 block`}>₹399 diagnosis visit →</span></span>
            </Link>
          </div>
        </div>
      </section>

      <Process steps={[["Isolate", "Supply switched off and locked at the board, with our tag on it."], ["Test dead", "A voltage tester proves the circuit is dead before anyone touches it."], ["Work", "Licensed hands only, with FRLS copper and branded switchgear."], ["Test & certify", "Insulation, continuity, polarity and RCD tests, signed off."]]} />
      <Rates />
      <Crew />

      <section className="py-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {reviews.map((r, i) => (
            <figure key={r.n} className="sv-up border-2 border-[#0a0a0a] bg-white" style={d(i * 0.08)}>
              <div className={`h-2 ${hazard}`} />
              <div className="p-6">
                <blockquote className="text-xl leading-snug font-semibold">“{r.q}”</blockquote>
                <figcaption className={`${lab} mt-5 !text-[10px] text-[#0a0a0a]/60`}>{r.n} · {r.a}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </section>

      <WorkOrder />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="About Spark Electric" title={<>Clean installs <span className="text-[#e3262b]">since 2012.</span></>} intro="Rakesh Pawar started Spark Electric in an Andheri workshop with one van and one rule: nothing gets handed over without test readings. Over 2,100 installations later, we still haven't failed an inspection." photo={p.tall} />
      <Stats />
      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <Title kicker="What we believe">Electricity forgives nothing.</Title>
          <ul className="sv-kids space-y-4">
            {["Every circuit is tested before handover, and you get the readings.", "Only FRLS copper cable and branded, ISI-marked switchgear.", "Licensed electricians only, supervised by a Class-A contractor.", "We fix the cause of a fault, not just the symptom.", "We finish on the date we promise, or tell you why in advance."].map((t, i) => (
              <li key={t} className="flex gap-4 border-b-2 border-[#0a0a0a] pb-4">
                <span className="font-archivo-black text-2xl text-[#e3262b]">0{i + 1}</span>
                <span className="text-lg">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Crew />
      <Process steps={[["Isolate", "Supply switched off and locked at the board, with our tag on it."], ["Test dead", "A voltage tester proves the circuit is dead before anyone touches it."], ["Work", "Licensed hands only, with FRLS copper and branded switchgear."], ["Test & certify", "Insulation, continuity, polarity and RCD tests, signed off."]]} />
      <WorkOrder />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Services" title={<>Five jobs. <span className="text-[#e3262b]">One standard.</span></>} intro="Whatever we wire, it's isolated before we touch it, built with licensed hands and tested before we hand it back." />
      <section className="pb-16">
        <div className={wrap}>
          {services.map((s, i) => (
            <Link key={s.slug} href={to.service(s.slug)} className="group sv-up grid items-center gap-6 border-t-2 border-[#0a0a0a] py-8 last:border-b-2 md:grid-cols-12">
              <span className="font-archivo-black text-5xl text-[#0a0a0a]/20 transition group-hover:text-[#e3262b] md:col-span-1">0{i + 1}</span>
              <div className="md:col-span-5">
                <p className={`${lab} text-[#e3262b]`}>{s.code}</p>
                <h2 className="font-archivo-black text-4xl uppercase md:text-5xl">{s.name}</h2>
                <p className="mt-2 text-[#0a0a0a]/65">{s.line}</p>
              </div>
              <Plate className="md:col-span-3" rows={[["From", s.from], ["Duration", s.time]]} />
              <div className="relative overflow-hidden md:col-span-3">
                <Photo photo={s.photo} sizes="(min-width:768px) 22vw, 90vw" frameClassName="aspect-[16/10]" className="grayscale transition duration-700 group-hover:grayscale-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Rates />
      <WorkOrder />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`${s.code} · from ${s.from}`} title={s.name} intro={s.lead} photo={s.photo} />
      <section className="pb-16">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className={`${lab} mb-8 text-[#0a0a0a]/50`}><Link href={to.services} className="hover:text-[#e3262b]">Services</Link> / <span className="text-[#0a0a0a]">{s.name}</span></nav>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="border-2 border-[#0a0a0a] bg-[#ffd400] p-6 md:p-8">
              <div className="flex items-center gap-4">
                <Triangle className="h-14 w-16 shrink-0" />
                <p className="font-archivo-black text-3xl leading-none uppercase">Warning signs</p>
              </div>
              <ul className="mt-6 space-y-3">
                {s.hazards.map((h) => <li key={h} className="flex gap-3 border-b-2 border-[#0a0a0a]/20 pb-3 font-bold"><span className="font-archivo-black">!</span>{h}</li>)}
              </ul>
              <p className="mt-6 text-sm">Seeing any of these? Switch off at the board and call <a href={tel} className="font-bold underline">{info.phone}</a>.</p>
            </div>
            <Certificate rows={s.tests} title={`${s.name}: tests on handover`} no={`${s.code}/26`} />
          </div>
        </div>
      </section>
      <Process steps={s.steps} title="How the job runs." />
      <section className="py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="FAQ" className="lg:col-span-4">Asked often.</Title>
          <Faq name={`se-${s.slug}`} items={s.faq} className="border-t-2 border-[#0a0a0a] lg:col-span-8" itemClassName="border-b-2 border-[#0a0a0a]" summaryClassName="py-5 font-archivo-black text-xl uppercase" answerClassName="pb-5 text-lg text-[#0a0a0a]/70" icon={<Plus className="size-6 text-[#e3262b]" />} />
        </div>
      </section>
      <section className="py-16">
        <div className={wrap}>
          <p className={`sv-fade ${lab} text-[#e3262b]`}>Other services</p>
          <div className="sv-kids mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.filter((o) => o.slug !== slug).map((o) => <ServiceCard key={o.slug} s={o} />)}
          </div>
        </div>
      </section>
      <WorkOrder preset={s.name} />
    </Page>
  );
}

function Contact() {
  const breakers: [string, string, string][] = [["Call 24/7", info.phone, tel], ["Email", info.email, `mailto:${info.email}`], ["Visit", "Sona Udyog, Andheri E", "https://maps.google.com/?q=Sona+Udyog+Andheri+East+Mumbai"]];
  return (
    <Page current="contact">
      <Cover kicker="Contact" title={<>Flip a <span className="text-[#e3262b]">breaker.</span></>} intro="Three ways to reach the workshop. The emergency line is answered by an electrician, 24 hours a day." />
      <section className="pb-16">
        <div className={wrap}>
          <div className="rounded-2xl border-4 border-[#0a0a0a] bg-[#d9d9d6] p-4 md:p-8">
            <p className={`${lab} mb-4 text-center`}>Main distribution board · Spark Electric</p>
            <div className="grid gap-4 md:grid-cols-3">
              {breakers.map(([k, v, href], i) => (
                <a key={k} href={href} className="group sv-up flex items-center gap-5 rounded-xl bg-white p-5 shadow-inner" style={d(i * 0.08)}>
                  <span className="relative h-24 w-12 shrink-0 rounded-md bg-[#0a0a0a] p-1.5">
                    <span className="block h-1/2 rounded-sm bg-[#e3262b] transition-transform duration-300 group-hover:translate-y-full" />
                  </span>
                  <span className="min-w-0">
                    <span className={`${lab} block text-[#e3262b]`}>{k}</span>
                    <span className="mt-1 block font-archivo-black text-lg leading-tight break-all uppercase">{v}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="border-2 border-[#0a0a0a] p-6">
              <p className={`${lab} text-[#e3262b]`}>Workshop</p>
              <p className="mt-2 text-xl font-bold">{info.address}</p>
            </div>
            <div className="border-2 border-[#0a0a0a] p-6">
              <p className={`${lab} text-[#e3262b]`}>Hours</p>
              <ul className="mt-2 space-y-1 text-lg">{info.hours.map(([k, v]) => <li key={k}><strong>{k}:</strong> {v}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <WorkOrder />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Before you <span className="text-[#e3262b]">switch on.</span></>} intro="Straight answers on licences, faults, prices and certificates." side={<Certificate rows={[["Questions answered", "6", "Below"], ["Jargon", "None", "Promise"]]} title="FAQ check" no="SE/FAQ" />} />
      <section className="pb-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-3`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="sv-up border-2 border-[#0a0a0a] bg-white" style={d(i * 0.08)}>
              <div className="flex items-center justify-between bg-[#0a0a0a] px-5 py-4 text-white">
                <h2 className="font-archivo-black text-xl uppercase">{k}</h2>
                <Triangle className="h-7 w-8" />
              </div>
              <Faq name="se-faq" items={items} className="px-5" itemClassName="border-b border-[#0a0a0a]/20 last:border-0" summaryClassName="py-4 font-bold" answerClassName="pb-4 text-[#0a0a0a]/70" icon={<Plus className="size-5 text-[#e3262b]" />} />
            </div>
          ))}
        </div>
      </section>
      <WorkOrder />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, site visits, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="border-2 border-[#0a0a0a] bg-white">
          <div className={`h-3 ${hazard}`} />
          <div className="p-6 md:p-12">
            <LegalArticle
              sections={sections}
              c={{
                toc: "bg-[#0a0a0a] p-5 text-white",
                tocTitle: `${lab} text-[#ffd400]`,
                tocLink: "text-sm text-white/75 hover:text-[#ffd400] [&>span]:font-archivo-black [&>span]:text-[#e3262b]",
                section: "border-t-2 border-[#0a0a0a] py-8 first:border-0 first:pt-0",
                h2: "font-archivo-black text-2xl uppercase md:text-3xl",
                num: "mr-3 text-[#e3262b]",
                p: "mt-4 leading-relaxed text-[#0a0a0a]/80",
                ul: "mt-4 space-y-2",
                li: "flex gap-3 leading-relaxed text-[#0a0a0a]/80 before:mt-2 before:size-2.5 before:shrink-0 before:bg-[#e3262b] before:content-['']",
              }}
            />
          </div>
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#e3262b]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#e3262b]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
