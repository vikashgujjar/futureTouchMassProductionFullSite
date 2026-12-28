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
import { faq, info, links, marques, p, protocol, reviews, services, team, to, type Service } from "./data";

/*
 * Precision Motorworks, the website: "Tolerances". The landing page is a dark, red-lit performance poster; the website
 * is a light engineering dossier: photographs annotated with dimension callouts that draw themselves in, a marque
 * selector, an inspection ticket punched checkpoint by checkpoint, and a concierge route traced across Delhi NCR.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-hanken text-[11px] font-semibold tracking-[0.32em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Drawing ───────────────────────── */

/** A dimension callout over a photo: a dot, a line that draws out, and a label. */
function Callout({ x, y, w, label, value, left, delay = 0 }: { x: string; y: string; w: string; label: string; value: string; left?: boolean; delay?: number }) {
  return (
    <span aria-hidden className={`absolute flex items-center ${left ? "flex-row-reverse" : ""}`} style={{ left: x, top: y, "--d": `${delay}s` } as CSSProperties}>
      <i className="pw-dot block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#c8102e] shadow-[0_0_0_4px_rgb(200_16_46/0.3)]" />
      <i className={`pw-line block h-px -translate-y-1/2 bg-white ${left ? "origin-right" : "origin-left"}`} style={{ width: w }} />
      <span className={`pw-tag -translate-y-1/2 bg-[#121212]/85 px-3 py-2 whitespace-nowrap text-white backdrop-blur ${left ? "mr-1 text-right" : "ml-1"}`}>
        <span className="block font-hanken text-[9px] tracking-[0.3em] text-white/60 uppercase">{label}</span>
        <span className="block font-bodoni text-lg leading-tight italic">{value}</span>
      </span>
    </span>
  );
}

/** Registration marks at the corners, like a sheet from a drawing office. */
function Marks({ light }: { light?: boolean }) {
  const c = light ? "border-white/50" : "border-[#121212]/40";
  return (
    <>
      {["top-3 left-3 border-t border-l", "top-3 right-3 border-t border-r", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map((k) => <span key={k} aria-hidden className={`absolute size-5 ${c} ${k}`} />)}
    </>
  );
}

function Title({ no, kicker, children, light, className = "" }: { no?: string; kicker: string; children: ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade flex items-center gap-3 ${small} ${light ? "text-white/60" : "text-[#121212]/55"}`}>{no && <span className="text-[#c8102e]">§ {no}</span>}<span className="h-px w-10 bg-current" />{kicker}</p>
      <h2 className="sv-up mt-5 font-bodoni text-5xl leading-[0.98] tracking-[-0.02em] md:text-7xl">{children}</h2>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="group flex items-center gap-3" aria-label="Precision Motorworks, home">
      <span aria-hidden className="relative grid size-9 place-items-center rounded-full border border-current">
        <span className="absolute h-px w-full bg-current" /><span className="absolute h-full w-px bg-current" />
        <span className="size-2 rounded-full bg-[#c8102e]" />
      </span>
      <span className={`leading-none ${light ? "text-white" : ""}`}>
        <span className="block font-bodoni text-2xl italic">Precision</span>
        <span className="block font-hanken text-[9px] font-semibold tracking-[0.45em] uppercase">Motorworks</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#121212]/[calc(0.06+var(--sh)*0.08)] bg-[rgb(236_234_229/calc(0.55+var(--sh)*0.4))] backdrop-blur-md">
        <div className={`${wrap} flex h-[calc(88px-var(--sh)*16px)] items-center justify-between gap-6`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            {links.map((l, i) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`group relative py-2 ${small} transition ${l.key === active ? "text-[#c8102e]" : "hover:text-[#c8102e]"}`}>
                <span className="mr-2 font-bodoni text-sm tracking-normal text-[#121212]/40 normal-case italic">0{i + 1}</span>{l.label}
                <span aria-hidden className={`absolute -bottom-0.5 left-0 h-px bg-[#c8102e] transition-all duration-500 ${l.key === active ? "w-full" : "w-0 group-hover:w-full"}`} />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link href={`${to.contact}#request`} className={`hidden items-center gap-3 bg-[#121212] py-3 pr-3 pl-5 ${small} text-white transition hover:bg-[#c8102e] sm:inline-flex`}>Request collection <span className="grid size-6 place-items-center bg-white/15"><ArrowRight className="size-3.5" aria-hidden /></span></Link>
            <Menu
              id="pw-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className={`${small} !tracking-[0.25em]`}>Menu</span>}
              buttonClassName="lg:hidden border border-[#121212] px-4 py-2.5"
              panelClassName="bg-[#121212] p-6 text-white"
              top={<Logo light />}
              closeClassName={`border border-white/40 px-4 py-2.5 ${small}`}
              linkClassName="block border-b border-white/10 py-4 font-bodoni text-5xl italic transition hover:text-[#ff4a5e]"
              currentClassName="text-[#ff4a5e]"
              bottom={<a href={tel} className={`block bg-[#c8102e] py-4 text-center ${small} text-white`}>Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative bg-[#121212] text-white">
      <div className={`${wrap} py-16`}>
        <p className="font-bodoni text-[clamp(2.6rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em]">German engineering deserves <span className="text-[#ff4a5e] italic">German precision.</span></p>
        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-12">
          <div className="md:col-span-4"><Logo light /><p className="mt-5 max-w-xs text-sm text-white/55">Independent specialists for BMW, Mercedes-Benz, Audi, Porsche, MINI and Volkswagen. Not affiliated with any manufacturer.</p></div>
          <div className="md:col-span-4">
            <p className={`${small} text-white/45`}>Atelier</p>
            <p className="mt-4 text-white/80">{info.address}</p>
            <a href={tel} className="mt-3 block text-white/80 hover:text-[#ff4a5e]">{info.phone}</a>
            <a href={`mailto:${info.email}`} className="block break-all text-white/80 hover:text-[#ff4a5e]">{info.email}</a>
          </div>
          <nav aria-label="Footer" className="md:col-span-4">
            <p className={`${small} text-white/45`}>Index</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
                <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#ff4a5e]">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <p className={`${wrap} border-t border-white/10 py-6 text-xs text-white/40`}>© 2026 {info.legalName} · Udyog Vihar, Gurugram</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#c8102e] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ sheet, kicker, title, intro, photo, callouts, children }: { sheet: string; kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; callouts?: ReactNode; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16 md:pb-24`}>
      <div className="flex items-center justify-between border-b border-[#121212]/15 pb-4">
        <p className={`ld-fade ${small} text-[#121212]/55`}>{kicker}</p>
        <p className={`ld-fade ${small} text-[#121212]/40`}>Sheet {sheet}</p>
      </div>
      <div className={`mt-10 grid items-end gap-10 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-6" : "max-w-5xl"}>
          <h1 className="ld-blur font-bodoni text-[clamp(3.2rem,8vw,7.6rem)] leading-[0.92] tracking-[-0.03em]" style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-8 max-w-xl text-lg leading-relaxed text-[#121212]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-6" style={d(0.12)}>
            <Photo photo={photo} priority sizes="(min-width:1024px) 46vw, 92vw" frameClassName="aspect-[5/4]" />
            <Marks light />
            {callouts}
          </div>
        )}
      </div>
    </section>
  );
}

function Index({ list = services }: { list?: Service[] }) {
  return (
    <ol className="border-t border-[#121212]">
      {list.map((s) => (
        <li key={s.slug} className="sv-up">
          <Link href={to.service(s.slug)} className="group relative grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-[#121212]/20 py-7 md:grid-cols-[5rem_1fr_14rem_10rem_3rem] md:gap-8">
            <span className="font-bodoni text-2xl text-[#121212]/35 italic transition group-hover:text-[#c8102e]">{s.no}</span>
            <span className="font-bodoni text-3xl leading-tight transition duration-500 group-hover:translate-x-3 md:text-5xl">{s.name}</span>
            <span className="hidden text-sm leading-relaxed text-[#121212]/60 md:block">{s.line}</span>
            <span className={`hidden ${small} text-[#121212]/55 md:block`}>from {s.from}</span>
            <span className="grid size-10 place-items-center rounded-full border border-[#121212]/25 transition group-hover:border-[#c8102e] group-hover:bg-[#c8102e] group-hover:text-white"><ArrowUpRight className="size-4" aria-hidden /></span>
            <span aria-hidden className="pointer-events-none absolute top-1/2 right-[18%] z-10 hidden w-64 -translate-y-1/2 rotate-3 opacity-0 shadow-[0_30px_60px_-20px_#0008] transition duration-500 group-hover:rotate-0 group-hover:opacity-100 lg:block">
              <Photo photo={s.photo} sizes="256px" frameClassName="aspect-[4/3]" />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

function Marques() {
  const show = ["group-has-[#pw-m0:checked]/m:grid", "group-has-[#pw-m1:checked]/m:grid", "group-has-[#pw-m2:checked]/m:grid", "group-has-[#pw-m3:checked]/m:grid"];
  const on = ["group-has-[#pw-m0:checked]/m:bg-[#121212] group-has-[#pw-m0:checked]/m:text-white", "group-has-[#pw-m1:checked]/m:bg-[#121212] group-has-[#pw-m1:checked]/m:text-white", "group-has-[#pw-m2:checked]/m:bg-[#121212] group-has-[#pw-m2:checked]/m:text-white", "group-has-[#pw-m3:checked]/m:bg-[#121212] group-has-[#pw-m3:checked]/m:text-white"];
  return (
    <section className="py-20 md:py-28">
      <div className={wrap}>
        <Title no="2" kicker="Marques">Choose your<br /><span className="italic text-[#c8102e]">marque.</span></Title>
        <div className="group/m mt-12">
          <fieldset className="grid grid-cols-2 border border-[#121212] md:grid-cols-4">
            <legend className="sr-only">Marque</legend>
            {marques.map((m, i) => (
              <label key={m.name} className={`cursor-pointer border-[#121212] px-5 py-6 text-center transition not-last:border-r max-md:[&:nth-child(-n+3)]:border-b max-md:[&:nth-child(3)]:border-r-0 ${on[i]} hover:bg-[#121212]/5`}>
                <input id={`pw-m${i}`} type="radio" name="pw-marque" defaultChecked={i === 0} className="sr-only" />
                <span className="block font-bodoni text-2xl md:text-3xl">{m.name}</span>
              </label>
            ))}
          </fieldset>
          {marques.map((m, i) => (
            <div key={m.name} className={`hidden gap-10 border-x border-b border-[#121212] bg-[#f6f5f1] p-6 md:grid-cols-12 md:p-10 ${show[i]}`}>
              <div className="md:col-span-5">
                <p className={`${small} text-[#c8102e]`}>{m.note}</p>
                <p className="mt-4 font-bodoni text-6xl italic md:text-8xl">{m.name}</p>
              </div>
              <ul className="grid gap-px self-center bg-[#121212]/15 sm:grid-cols-2 md:col-span-7">
                {m.jobs.map((j, k) => <li key={j} className="flex items-baseline gap-3 bg-[#f6f5f1] p-5"><span className="font-bodoni text-sm text-[#c8102e] italic">{String.fromCharCode(97 + k)}.</span><span className="text-lg">{j}</span></li>)}
              </ul>
            </div>
          ))}
          <p className="mt-4 text-xs text-[#121212]/50">Marque names are used to describe the cars we service. We are an independent workshop, not affiliated with any manufacturer.</p>
        </div>
      </div>
    </section>
  );
}

function Ticket({ steps = protocol, title = "Four checkpoints." }: { steps?: [string, string][]; title?: string }) {
  return (
    <section className="bg-[#121212] py-20 text-white md:py-28">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title no="3" kicker="Workshop protocol" light>{title}</Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-white/60">Every car carries an inspection ticket through the atelier. It isn&apos;t handed back until every checkpoint is punched and signed.</p>
        </div>
        <div className="sv-up relative lg:col-span-7">
          <div className="relative bg-[#f6f5f1] p-6 text-[#121212] md:p-10">
            <span aria-hidden className="absolute top-0 bottom-0 -left-3 w-6 bg-[radial-gradient(circle,#121212_6px,transparent_6.5px)] bg-[length:24px_24px] bg-center" />
            <div className="flex items-end justify-between border-b border-[#121212] pb-4">
              <p className="font-bodoni text-3xl italic">Inspection ticket</p>
              <p className={`${small} text-[#121212]/50`}>PM · Nº 2611</p>
            </div>
            <ol>
              {steps.map(([t, x], i) => (
                <li key={t} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-5 border-b border-dashed border-[#121212]/25 py-6">
                  <span className="font-bodoni text-4xl text-[#c8102e] italic">{i + 1}</span>
                  <div><p className="font-bodoni text-2xl">{t}</p><p className="mt-1 text-sm text-[#121212]/60">{x}</p></div>
                  <span aria-hidden className="relative grid size-12 place-items-center rounded-full border-2 border-dashed border-[#121212]/40">
                    <span className="pw-punch size-9 rounded-full bg-[#121212]" style={{ animationRangeStart: `entry ${20 + i * 10}%` }} />
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex items-end justify-between">
              <p className="font-bodoni text-2xl italic text-[#121212]/70">A. Khanna</p>
              <p className={`${small} text-[#121212]/45`}>Signed off · ready for delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Route() {
  return (
    <section className="py-20 md:py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title no="4" kicker="Concierge">We come<br /><span className="italic text-[#c8102e]">to you.</span></Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-[#121212]/65">Collection and delivery anywhere in Delhi NCR. Photos at check-in, updates as the work goes, and the car back in your drive when it&apos;s signed off.</p>
        </div>
        <div className="sv-up relative border border-[#121212]/20 bg-[#f6f5f1] p-4 lg:col-span-7">
          <Marks />
          <svg viewBox="0 0 640 380" className="w-full" role="img" aria-label="Concierge route from South Delhi to the atelier in Udyog Vihar, Gurugram">
            <defs><pattern id="pw-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#121212" strokeOpacity=".07" /></pattern></defs>
            <rect width="640" height="380" fill="url(#pw-grid)" />
            <path d="M40 300 C 160 280 180 150 300 160 S 470 90 600 60" fill="none" stroke="#121212" strokeOpacity=".15" strokeWidth="18" strokeLinecap="round" />
            <path d="M80 70 L 200 120 L 330 110 L 560 220" fill="none" stroke="#121212" strokeOpacity=".1" strokeWidth="10" strokeLinecap="round" />
            <path className="pw-route" pathLength="1" d="M560 90 C 480 110 440 160 380 170 S 250 200 200 250 S 120 300 100 300" fill="none" stroke="#c8102e" strokeWidth="3" strokeDasharray="1" />
            <circle cx="560" cy="90" r="8" fill="#121212" /><circle cx="100" cy="300" r="10" fill="#c8102e" /><circle cx="100" cy="300" r="20" fill="none" stroke="#c8102e" strokeOpacity=".4" />
            <text x="548" y="70" textAnchor="end" fontSize="15" fontStyle="italic" fontFamily="var(--font-bodoni)" fill="#121212">Your home · South Delhi</text>
            <text x="126" y="306" fontSize="15" fontStyle="italic" fontFamily="var(--font-bodoni)" fill="#121212">The atelier · Udyog Vihar IV</text>
            <text x="320" y="352" textAnchor="middle" fontSize="10" letterSpacing="4" fontFamily="var(--font-hanken)" fill="#121212" fillOpacity=".5">COLLECTION · PHOTOS AT CHECK-IN · DELIVERY</text>
          </svg>
        </div>
      </div>
    </section>
  );
}

function Owners() {
  return (
    <section className="border-y border-[#121212]/15 py-20 md:py-28">
      <div className={`${wrap} grid gap-14 md:grid-cols-2`}>
        {reviews.map(([q, n, c], i) => (
          <figure key={n} className="sv-up" style={d(i * 0.1)}>
            <span aria-hidden className="font-bodoni text-8xl leading-none text-[#c8102e]">“</span>
            <blockquote className="-mt-8 font-bodoni text-3xl leading-snug italic md:text-4xl">{q}</blockquote>
            <figcaption className={`mt-6 flex items-center gap-4 ${small} text-[#121212]/55`}><span className="h-px w-12 bg-[#c8102e]" />{n} · {c}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Request({ preset }: { preset?: string }) {
  return (
    <section id="request" className="py-20 md:py-28">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title no="5" kicker="Appointment">Request<br /><span className="italic text-[#c8102e]">collection.</span></Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-[#121212]/65">Your service advisor will call within two working hours to arrange collection.</p>
          <dl className="sv-fade mt-10 space-y-4 border-t border-[#121212]/20 pt-6">
            {info.hours.map(([k, v]) => <div key={k} className="flex justify-between gap-6"><dt className={`${small} text-[#121212]/50`}>{k}</dt><dd className="text-right">{v}</dd></div>)}
          </dl>
        </div>
        <div className="sv-up relative border border-[#121212] bg-[#f6f5f1] p-6 md:p-10 lg:col-span-7">
          <Marks />
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "marque", label: "Marque", type: "select", options: ["BMW", "Mercedes-Benz", "Audi", "Porsche", "MINI", "Volkswagen"], required: true, half: true },
              { name: "model", label: "Model & year", type: "text", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true },
              { name: "concern", label: "Concern or notes", type: "textarea", rows: 3 },
            ]}
            submitLabel="Submit request"
            successTitle="Request received"
            successMessage="Your service advisor will call within two working hours to arrange collection."
            labelClassName={`${small} !text-[10px] text-[#121212]/55`}
            inputClassName="border-b border-[#121212]/30 py-2.5 text-lg focus:border-[#c8102e]"
            buttonClassName={`mt-2 w-full bg-[#121212] py-5 ${small} text-white transition hover:bg-[#c8102e]`}
            successClassName="font-bodoni"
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
      <section className="relative">
        <div className={`${wrap} pt-10 md:pt-14`}>
          <div className="flex items-center justify-between border-b border-[#121212]/15 pb-4">
            <p className={`ld-fade ${small} text-[#121212]/55`}>Independent German-car specialists · Gurugram</p>
            <p className={`ld-fade hidden ${small} text-[#121212]/40 sm:block`}>Sheet 01 of 08</p>
          </div>
          <h1 className="mt-8 font-bodoni text-[clamp(3.6rem,11vw,11rem)] leading-[0.86] tracking-[-0.04em]">
            <span className="ld-up block" style={d(0.05)}>Measured,</span>
            <span className="ld-up block pl-[8vw] text-[#c8102e] italic" style={d(0.15)}>not guessed.</span>
          </h1>
        </div>
        <div className={`${wrap} mt-10 grid gap-8 lg:grid-cols-12`}>
          <div className="ld-scale relative lg:col-span-9" style={d(0.2)}>
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 72vw, 92vw" frameClassName="aspect-[16/9]" />
            <Marks light />
            <div className="hidden md:block">
              <Callout x="34%" y="38%" w="90px" label="Cylinder head bolts" value="Torqued to spec, in sequence" delay={1.1} />
              <Callout x="62%" y="70%" w="70px" label="Tolerance" value="± 0.01 mm" delay={1.4} />
              <Callout x="20%" y="76%" w="60px" label="Parts" value="OEM, part nº logged" left delay={1.7} />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8 lg:col-span-3">
            <p className="ld-up text-lg leading-relaxed text-[#121212]/70" style={d(0.3)}>Independent specialists for BMW, Mercedes-Benz, Audi and Porsche. Factory tooling, OEM parts and master technicians, without the dealership queue.</p>
            <dl className="ld-up grid grid-cols-3 gap-4 border-t border-[#121212] pt-5 lg:grid-cols-1" style={d(0.4)}>
              {[["18", "Cars a week"], ["2 yr", "Parts warranty"], ["98%", "Return clients"]].map(([n, l]) => (
                <div key={l}><dd className="font-bodoni text-5xl">{n}</dd><dt className={`mt-1 ${small} !text-[9px] text-[#121212]/50`}>{l}</dt></div>
              ))}
            </dl>
            <Link href={`${to.contact}#request`} className={`ld-up inline-flex items-center justify-between gap-3 bg-[#c8102e] px-6 py-5 ${small} text-white transition hover:bg-[#121212]`} style={d(0.5)}>Request an appointment <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <div className="grid gap-8 md:grid-cols-2 md:items-end">
            <Title no="1" kicker="Services">Dealer standard.<br /><span className="italic text-[#c8102e]">Specialist care.</span></Title>
            <p className="sv-fade max-w-md text-lg text-[#121212]/65 md:justify-self-end">Five disciplines under one roof, each with a fixed price once the car has been diagnosed.</p>
          </div>
          <div className="mt-14"><Index /></div>
        </div>
      </section>

      <Marques />
      <Ticket />
      <Route />

      <section className="py-4">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 md:px-10">
          {[p.tall, p.gallery[0], p.gallery[1], p.gallery[5], p.gallery[3]].map((ph, i) => (
            <figure key={i} className="relative w-[78vw] shrink-0 snap-start md:w-[34vw]">
              <Photo photo={ph} sizes="(min-width:768px) 34vw, 78vw" frameClassName="aspect-[4/5]" />
              <figcaption className={`mt-3 flex justify-between ${small} !text-[10px] text-[#121212]/55`}><span>Fig. {i + 1}</span><span>{["The bay", "Engine bay", "Factory tooling", "After dark", "Finishing"][i]}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Owners />
      <Request />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover sheet="02" kicker="The atelier" title={<>Six bays. Four masters. <span className="italic text-[#c8102e]">One standard.</span></>} intro="Precision Motorworks opened in Udyog Vihar in 2011, founded by technicians who had spent their careers in German dealerships and wanted to do the work properly, without the queue." photo={p.about} callouts={<div className="hidden md:block"><Callout x="30%" y="40%" w="70px" label="Bays" value="Six, two with lifts" delay={1} /><Callout x="70%" y="72%" w="60px" label="Since" value="2011" left delay={1.3} /></div>} />
      <section className="border-y border-[#121212]/15 bg-[#f6f5f1] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-3`}>
          {[["Dealer tooling", "The same manufacturer-level diagnostic systems your dealer uses, for every marque we service."], ["OEM parts", "Genuine parts with their part numbers written on your work order, and a two-year warranty."], ["Signed work", "Every job ends with a second road test and a report signed by the technician who did it."]].map(([t, x], i) => (
            <div key={t} className="sv-up border-t border-[#121212] pt-6">
              <p className="font-bodoni text-sm text-[#c8102e] italic">Principle {["i", "ii", "iii"][i]}</p>
              <p className="mt-3 font-bodoni text-4xl">{t}</p>
              <p className="mt-4 text-[#121212]/65">{x}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Title no="2" kicker="The technicians">Masters of<br /><span className="italic text-[#c8102e]">their marques.</span></Title>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {team.map((m, i) => (
              <figure key={m.n} className="sv-up" style={d(i * 0.08)}>
                <div className="relative overflow-hidden">
                  <Photo photo={m.photo} sizes="(min-width:768px) 30vw, 92vw" frameClassName="aspect-[3/4]" className="grayscale transition duration-700 hover:grayscale-0" />
                  <Marks light />
                </div>
                <figcaption className="mt-5 flex items-baseline justify-between border-t border-[#121212] pt-4">
                  <span className="font-bodoni text-3xl">{m.n}</span>
                  <span className="font-bodoni text-lg text-[#c8102e] italic">Fig. {i + 1}</span>
                </figcaption>
                <p className={`mt-2 ${small} text-[#121212]/55`}>{m.r}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Ticket />
      <Owners />
      <Request />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover sheet="03" kicker="Services" title={<>Five disciplines, <span className="italic text-[#c8102e]">one roof.</span></>} intro="Diagnostics, servicing, performance, body and paint, and inspections before you buy. Each priced as a fixed figure once the car has been diagnosed." />
      <section className="pb-20">
        <div className={wrap}><Index /></div>
      </section>
      <section className="bg-[#121212] py-20 text-white md:py-28">
        <div className={`${wrap} grid gap-px bg-white/15 md:grid-cols-5`}>
          {services.map((s) => (
            <Link key={s.slug} href={to.service(s.slug)} className="group sv-up bg-[#121212] p-6 transition hover:bg-[#1c1d20]">
              <div className="overflow-hidden"><Photo photo={s.photo} sizes="(min-width:768px) 18vw, 92vw" frameClassName="aspect-square" className="grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" /></div>
              <p className="mt-5 font-bodoni text-sm text-[#ff4a5e] italic">§ {s.no}</p>
              <p className="mt-1 font-bodoni text-2xl">{s.short}</p>
              <p className={`mt-3 ${small} !text-[10px] text-white/50`}>From {s.from}</p>
            </Link>
          ))}
        </div>
      </section>
      <Marques />
      <Request />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover
        sheet={`S-${s.no}`}
        kicker={`Service § ${s.no} · from ${s.from}`}
        title={s.name}
        intro={s.lead}
        photo={s.photo}
        callouts={<div className="hidden md:block"><Callout x="28%" y="34%" w="70px" label={s.tolerances[0][0]} value={s.tolerances[0][1]} delay={1} /><Callout x="72%" y="74%" w="60px" label={s.tolerances[1][0]} value={s.tolerances[1][1]} left delay={1.3} /></div>}
      >
        <Link href="#request" className={`ld-up mt-8 inline-flex items-center gap-3 bg-[#c8102e] px-6 py-4 ${small} text-white transition hover:bg-[#121212]`} style={d(0.3)}>Request this service <ArrowRight className="size-4" aria-hidden /></Link>
      </Cover>
      <section className="border-y border-[#121212]/15 bg-[#f6f5f1] py-20 md:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
          <div>
            <Title no="1" kicker="Tolerances">The specification.</Title>
            <dl className="sv-kids mt-10 border-t border-[#121212]">
              {s.tolerances.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[1fr_1.3fr] gap-6 border-b border-[#121212]/20 py-5">
                  <dt className={`${small} text-[#121212]/55`}>{k}</dt>
                  <dd className="font-bodoni text-2xl italic">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <Title no="2" kicker="Included">On the work order.</Title>
            <ol className="sv-kids mt-10 space-y-5">
              {s.includes.map((x, i) => <li key={x} className="flex gap-5 text-lg"><span className="font-bodoni text-2xl text-[#c8102e] italic">{String.fromCharCode(97 + i)}.</span>{x}</li>)}
            </ol>
          </div>
        </div>
      </section>
      <Ticket steps={s.steps} title="How the work runs." />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title no="4" kicker="Questions" className="lg:col-span-4">Asked by<br /><span className="italic text-[#c8102e]">owners.</span></Title>
          <Faq name={`pw-${s.slug}`} items={s.faq} className="border-t border-[#121212] lg:col-span-8" itemClassName="border-b border-[#121212]/20" summaryClassName="py-6 font-bodoni text-2xl md:text-3xl" answerClassName="pb-6 text-lg text-[#121212]/65" icon={<Plus className="size-5 text-[#c8102e]" />} />
        </div>
      </section>
      <section className="pb-8">
        <div className={wrap}>
          <p className={`sv-fade ${small} text-[#121212]/55`}>Other disciplines</p>
          <div className="mt-6"><Index list={services.filter((o) => o.slug !== s.slug)} /></div>
        </div>
      </section>
      <Request preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover sheet="05" kicker="Appointment" title={<>Udyog Vihar, <span className="italic text-[#c8102e]">Phase IV.</span></>} intro="Visit the atelier by appointment, or let our concierge collect the car from anywhere in Delhi NCR." />
      <section className="pb-16">
        <div className={wrap}><div className="grid gap-px border border-[#121212] bg-[#121212] md:grid-cols-3">
          {[["Atelier", info.address, "https://maps.google.com/?q=Udyog+Vihar+Phase+IV+Gurugram"], ["Telephone", info.phone, tel], ["Email", info.email, `mailto:${info.email}`]].map(([k, v, h]) => (
            <a key={k} href={h} className="group sv-up bg-[#eceae5] p-7 transition hover:bg-[#f6f5f1]">
              <p className={`${small} text-[#121212]/50`}>{k}</p>
              <p className={`mt-4 font-bodoni break-words transition group-hover:text-[#c8102e] ${k === "Email" ? "text-xl lg:text-[1.35rem]" : "text-2xl"}`}>{v}</p>
            </a>
          ))}
        </div></div>
      </section>
      <Route />
      <Request />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover sheet="06" kicker="FAQ" title={<>Before you <span className="italic text-[#c8102e]">book.</span></>} intro="What owners ask us most about appointments, warranties, parts and pricing." />
      <section className="pb-20">
        <div className={`${wrap} space-y-16`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="grid gap-8 lg:grid-cols-12">
              <h2 className="sv-up font-bodoni text-4xl lg:col-span-4"><span className="mr-3 text-[#c8102e] italic">§ {i + 1}</span>{k}</h2>
              <Faq name="pw-faq" items={items} className="border-t border-[#121212] lg:col-span-8" itemClassName="border-b border-[#121212]/20" summaryClassName="py-6 font-bodoni text-2xl" answerClassName="pb-6 text-lg text-[#121212]/65" icon={<Plus className="size-5 text-[#c8102e]" />} />
            </div>
          ))}
        </div>
      </section>
      <Request />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover sheet={current === "privacy" ? "07" : "08"} kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your appointments, vehicles, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="relative border border-[#121212] bg-[#f6f5f1] p-6 md:p-14">
          <Marks />
          <LegalArticle
            sections={sections}
            c={{
              toc: "border-t-2 border-[#c8102e] bg-[#eceae5] p-5",
              tocTitle: `${small} text-[#121212]/55`,
              tocLink: "text-sm text-[#121212]/70 hover:text-[#c8102e] [&>span]:font-bodoni [&>span]:italic [&>span]:text-[#c8102e]",
              section: "border-t border-[#121212]/15 py-8 first:border-0 first:pt-0",
              h2: "font-bodoni text-3xl",
              num: "mr-3 italic text-[#c8102e]",
              p: "mt-4 leading-relaxed text-[#121212]/70",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#121212]/70 before:mt-2.5 before:h-px before:w-4 before:shrink-0 before:bg-[#c8102e] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#c8102e]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#c8102e]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
