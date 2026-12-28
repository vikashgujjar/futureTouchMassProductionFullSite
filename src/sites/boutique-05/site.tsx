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
import { faq, footprint, info, journal, links, p, pieces, services, to, type Service } from "./data";

/*
 * Linen Loom, the website: "The Dye Yard". The landing page is a plain-weave diagram and a provenance list; the website
 * is the yard behind the workshop: on the home page a length of khadi dips into the indigo vat and comes out green,
 * turning blue in the air as indigo does; each service is a dyed swatch pinned in a swatch book; pieces hang on a line
 * with their handwritten hang tags; the provenance route is a running thread that stitches itself as you scroll; the
 * mending section darns a patch, stitch by stitch; and the footprint is told on woven care labels.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const slab = "font-zilla";
const small = "text-[11px] font-bold tracking-[0.24em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const iv = (i: number) => ({ "--i": i }) as CSSProperties;

/* ───────────────────────── Yard pieces ───────────────────────── */

/** A woven selvedge stripe. */
function Selvedge({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`ll-selv h-2.5 ${className}`} />;
}

/** The home page's vat: a length of khadi dips, comes out green and oxidises to indigo. */
function Vat() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md" role="img" aria-label="A length of handwoven cloth lifted out of an indigo vat, turning from green to blue in the air">
      <span aria-hidden className="absolute inset-x-[6%] top-[4%] h-1 rounded-full bg-[#8a6a3e]" />
      {[18, 82].map((x) => <span key={x} aria-hidden className="absolute top-[4%] h-3 w-2 -translate-x-1/2 rounded-b-sm bg-[#5c4326]" style={{ left: `${x}%` }} />)}
      <div className="ll-cloth absolute top-[5%] left-1/2 z-10 h-[64%] w-[46%] -translate-x-1/2">
        <div className="ll-dye relative h-full w-full overflow-clip rounded-b-[3px] bg-[#26365c] shadow-[0_30px_40px_-24px_rgb(20_28_50/0.7)]">
          <span className="ll-weave absolute inset-0 opacity-50" />
          <span className="absolute inset-x-0 top-0 h-3 bg-[#e9e2d0]/90" />
          <span className="absolute inset-x-[12%] top-[38%] h-px bg-[#f7f5ef]/25" />
          <span className="absolute inset-x-[12%] top-[40%] h-px bg-[#f7f5ef]/25" />
        </div>
        {[22, 50, 74].map((x, i) => <span key={x} aria-hidden className="ll-drip absolute -bottom-2 h-2.5 w-1.5 rounded-full bg-[#26365c]" style={{ left: `${x}%`, animationDelay: `${3 + i * 0.7}s` }} />)}
      </div>
      <div className="absolute inset-x-[8%] bottom-0 h-[34%]">
        <div className="absolute inset-x-0 top-0 z-20 h-[22%] rounded-[50%] bg-[#1a2440]">
          <span className="ll-ripple absolute inset-[18%] rounded-[50%] border border-[#8fa3b8]/50" />
          <span className="ll-ripple absolute inset-[18%] rounded-[50%] border border-[#8fa3b8]/40 [animation-delay:1.4s]" />
        </div>
        <div className="absolute inset-x-0 top-[11%] bottom-0 z-30 rounded-b-[40%] bg-[linear-gradient(90deg,#6b4a2a,#8a6a3e_40%,#5c4326)]">
          <span className="absolute inset-x-0 top-[30%] h-1.5 bg-[#3e2c18]/60" />
          <span className="absolute inset-x-0 top-[62%] h-1.5 bg-[#3e2c18]/60" />
        </div>
      </div>
      <p className="absolute right-0 bottom-[38%] z-40 rotate-6 rounded-[2px] bg-[#f7f5ef] px-3 py-2 text-center shadow-md">
        <span className={`${slab} block text-lg italic leading-none`}>green out of the vat,</span>
        <span className={`${slab} block text-lg italic leading-none text-[#26365c]`}>blue in the air.</span>
      </p>
    </div>
  );
}

/** A hang tag on a string. */
function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`ll-swing relative inline-block origin-top ${className}`}>
      <span aria-hidden className="absolute -top-6 left-1/2 h-6 w-px bg-[#8a6a3e]" />
      <span className="relative block rounded-[3px] bg-[#e9dcc0] px-4 pt-5 pb-3 text-center [clip-path:polygon(18%_0,82%_0,100%_14%,100%_100%,0_100%,0_14%)] shadow-sm">
        <span aria-hidden className="absolute top-1.5 left-1/2 size-2 -translate-x-1/2 rounded-full bg-[#f7f5ef] ring-1 ring-[#8a6a3e]/40" />
        {children}
      </span>
    </span>
  );
}

/** The run, pegged on a washing line. */
function Line() {
  return (
    <div className="relative">
      <svg aria-hidden viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-10 w-full md:block"><path d="M0 4 Q500 44 1000 4" fill="none" stroke="#8a6a3e" strokeWidth="2" /></svg>
      <ul className="sv-kids grid gap-10 pt-2 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
        {pieces.map(([n, c, price, dye, ph], i) => (
          <li key={n} className={`relative ${["md:mt-4", "md:mt-9", "md:mt-9", "md:mt-4"][i]}`}>
            <span aria-hidden className="absolute -top-2 left-1/2 z-10 h-6 w-2.5 -translate-x-1/2 rounded-[2px] bg-[#c9a227] shadow-sm" />
            <div className="overflow-clip rounded-[2px] bg-[#e9e2d0] p-2 shadow-[0_24px_30px_-24px_rgb(38_54_92/0.6)]">
              <Photo photo={ph} sizes="(min-width:768px) 22vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[3/4]" className="transition duration-700 hover:scale-105" />
            </div>
            <div className="mt-6 flex items-start justify-between gap-3">
              <div>
                <p className={`${slab} text-2xl font-semibold leading-tight`}>{n}</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-[#26365c]/65"><span aria-hidden className="size-3 rounded-full" style={{ background: dye }} />{c}</p>
              </div>
              <Tag className="-mt-1 shrink-0"><span className={`${slab} text-lg font-bold`}>{price}</span><span className="block text-[9px] font-bold tracking-[0.2em] text-[#26365c]/60">NO. {String(i * 7 + 3).padStart(2, "0")}/40</span></Tag>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A dyed swatch pinned in the swatch book. */
function Swatch({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className="group relative block rounded-[3px] bg-[#fdfcf8] p-4 shadow-[0_20px_30px_-24px_rgb(38_54_92/0.5)] transition hover:-translate-y-1">
      <span aria-hidden className="absolute -top-2 left-6 z-10 size-4 rounded-full bg-[#a4452c] shadow-[inset_-2px_-2px_0_rgb(0_0_0/0.2)]" />
      <div className="ll-pink relative aspect-[5/4] overflow-clip" style={{ background: s.dye }}>
        <span className="ll-weave absolute inset-0 opacity-40" />
        <span className={`${slab} absolute bottom-3 left-4 text-6xl font-bold text-[#f7f5ef]/85`}>{String(i + 1).padStart(2, "0")}</span>
      </div>
      <p className={`${small} mt-4 text-[#26365c]/55`}>Dye · {s.dyeName}</p>
      <p className={`${slab} mt-1 text-[1.7rem] font-semibold leading-tight`}>{s.name}</p>
      <p className="mt-2 text-[15px] leading-relaxed text-[#26365c]/70">{s.line}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#a4452c]">Read the swatch <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
    </Link>
  );
}

function Book({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => <Swatch key={s.slug} s={s} i={services.indexOf(s)} />)}
    </div>
  );
}

/** The provenance route, as a running stitch that sews itself along as you scroll. */
function Route({ steps }: { steps: [string, string][] }) {
  return (
    <div className="relative">
      <svg aria-hidden viewBox="0 0 1000 60" preserveAspectRatio="none" className="absolute inset-x-0 top-6 hidden h-14 w-full lg:block">
        <path className="ll-thread" pathLength={1} d="M10 30 C150 -10 250 70 400 30 S650 -10 800 30 S950 60 990 30" fill="none" stroke="#a4452c" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <ol className="sv-kids relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([t, x], i) => (
          <li key={t} className="relative lg:pt-16">
            <span className={`${slab} absolute top-2 left-0 hidden size-12 place-items-center rounded-full bg-[#26365c] text-xl font-bold text-[#f7f5ef] ring-4 ring-[#f7f5ef] lg:grid`}>{i + 1}</span>
            <div className="rounded-[3px] border border-dashed border-[#26365c]/30 p-5 lg:mt-4">
              <p className={`${small} text-[#a4452c] lg:hidden`}>Step {i + 1}</p>
              <p className={`${slab} text-2xl font-semibold`}>{t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#26365c]/70">{x}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** A visible mend: a patch, darned stitch by stitch as it scrolls into view. */
function Patch() {
  const rows = Array.from({ length: 7 }, (_, r) => r);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm" role="img" aria-label="An indigo patch sewn onto linen with white running stitches">
      <div className="ll-weave absolute inset-0 rounded-[4px] bg-[#e9e2d0]" />
      <div className="absolute inset-[16%] rotate-3 rounded-[2px] bg-[#26365c] shadow-[0_10px_20px_-12px_rgb(0_0_0/0.5)]">
        <span className="ll-weave absolute inset-0 opacity-40" />
      </div>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <g className="rotate-3 [transform-origin:50%_50%]">
          {rows.map((r) => Array.from({ length: 8 }, (_, c) => (
            <line key={`${r}-${c}`} className="ll-st" style={iv(r * 2 + (c % 3))} x1={20 + c * 8} y1={24 + r * 8.5} x2={24.5 + c * 8} y2={24 + r * 8.5} stroke="#f7f5ef" strokeWidth="1.3" strokeLinecap="round" />
          )))}
        </g>
      </svg>
      <span className={`${slab} absolute -bottom-4 -left-3 -rotate-6 rounded-[2px] bg-[#c9a227] px-3 py-1.5 text-lg font-semibold italic text-[#26365c] shadow`}>mended, not replaced</span>
    </div>
  );
}

/** A woven care label. */
function Label({ big, text, i }: { big: string; text: string; i: number }) {
  return (
    <li className="relative">
      <div className={`relative px-6 py-7 text-center ${["bg-[#fdfcf8]", "bg-[#e9e2d0]", "bg-[#fdfcf8]", "bg-[#e9e2d0]"][i]} [clip-path:polygon(0_0,100%_0,94%_50%,100%_100%,0_100%,6%_50%)]`}>
        <span className="ll-weave pointer-events-none absolute inset-0 opacity-30" />
        <p className={`${slab} relative text-5xl font-bold text-[#26365c]`}>{big}</p>
        <p className="relative mx-auto mt-2 max-w-[14rem] text-[13px] font-bold tracking-[0.08em] text-[#26365c]/70 uppercase">{text}</p>
      </div>
    </li>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Linen Loom, home">
      <span aria-hidden className={`ll-weave grid size-10 place-items-center rounded-[3px] ${light ? "bg-[#f7f5ef] text-[#26365c]" : "bg-[#26365c] text-[#f7f5ef]"}`}><span className={`${slab} text-xl font-bold`}>LL</span></span>
      <span className="leading-none">
        <span className={`${slab} block text-[26px] font-bold ${light ? "text-[#f7f5ef]" : ""}`}>Linen Loom</span>
        <span className={`block text-[9.5px] font-bold tracking-[0.3em] ${light ? "text-[#c9a227]" : "text-[#26365c]/55"}`}>HANDWOVEN · NATURALLY DYED</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(247_245_239/calc(0.84+var(--sh)*0.14))] shadow-[0_10px_30px_-20px_rgb(38_54_92/calc(var(--sh)*0.5))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[15px] font-semibold transition ${l.key === active ? "text-[#a4452c]" : "text-[#26365c]/70 hover:text-[#26365c]"}`}>
                {l.label}{l.key === active && <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-0 border-b-2 border-dashed border-[#a4452c]" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#visit`} className="hidden items-center gap-2 rounded-[3px] bg-[#26365c] px-5 py-3 text-[15px] font-semibold text-[#f7f5ef] transition hover:bg-[#1a2440] sm:inline-flex">Book a mend or visit</Link>
            <Menu
              id="ll-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5" aria-hidden>{[0, 1, 2].map((k) => <span key={k} className="h-0.5 w-6 border-t-2 border-dashed border-[#f7f5ef]" />)}</span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-[3px] bg-[#26365c]"
              panelClassName="bg-[#f7f5ef] p-6 text-[#26365c]"
              top={<Logo />}
              closeClassName="rounded-[3px] bg-[#26365c] px-5 py-3 text-sm font-semibold text-[#f7f5ef]"
              linkClassName="block border-b border-dashed border-[#26365c]/25 py-4 font-zilla text-4xl font-semibold transition hover:text-[#a4452c]"
              currentClassName="text-[#a4452c]"
              bottom={<a href={tel} className="block rounded-[3px] bg-[#a4452c] py-4 text-center font-semibold text-[#f7f5ef]">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
      <Selvedge />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#26365c] text-[#f7f5ef]">
      <Selvedge />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${slab} mt-8 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] font-semibold`}>Woven slowly.<br /><span className="italic text-[#c9a227]">Worn for years.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#c9a227]`}>Studio &amp; store</p>
          <p className="mt-4 text-[#f7f5ef]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f7f5ef]/80 hover:text-[#c9a227]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f7f5ef]/80 hover:text-[#c9a227]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#c9a227]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f7f5ef]/75 transition hover:text-[#c9a227]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-dashed border-[#f7f5ef]/20 py-6 text-xs text-[#f7f5ef]/55`}>© 2026 {info.legalName} · Assagao, Goa · No synthetic fibres, no plastic.</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-[3px] focus:bg-[#26365c] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} inline-flex items-center gap-3 ${light ? "text-[#c9a227]" : "text-[#a4452c]"}`}><span aria-hidden className="w-8 border-t-2 border-dashed border-current" />{kicker}</p>
      <h2 className={`${slab} mt-3 text-[clamp(2.3rem,4.8vw,4.2rem)] leading-[1.02] font-semibold ${light ? "text-[#f7f5ef]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#a4452c]`}>{kicker}</p>
          <h1 className={`ld-blur ${slab} mt-4 text-[clamp(2.9rem,7vw,6rem)] leading-[0.98] font-semibold break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#26365c]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="rotate-2 bg-[#e9e2d0] p-2.5 shadow-[0_30px_40px_-30px_rgb(38_54_92/0.6)]"><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" /></div>
            <span aria-hidden className="absolute -top-3 left-1/2 h-7 w-3 -translate-x-1/2 rounded-[2px] bg-[#c9a227] shadow" />
          </div>
        )}
      </div>
    </section>
  );
}

function Visit({ preset }: { preset?: string }) {
  return (
    <section id="visit" className="scroll-mt-28 bg-[#26365c] text-[#f7f5ef]">
      <Selvedge />
      <div className={`${wrap} grid items-center gap-14 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Mending desk & studio" light>Send a mend, or come by.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f7f5ef]/80">Book a free mend, ask for take-back credit, plan a Saturday at the Assagao studio, or ask about a size. A person on the mending desk replies within two working days.</p>
          <ul className="sv-up mt-8 space-y-2 text-[#f7f5ef]/80">
            {info.hours.map(([k, v]) => <li key={k} className="flex flex-wrap justify-between gap-2 border-b border-dashed border-[#f7f5ef]/20 pb-2"><span>{k}</span><span className="font-semibold text-[#f7f5ef]">{v}</span></li>)}
          </ul>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="relative -rotate-1 bg-[#f7f5ef] p-6 text-[#26365c] shadow-[0_40px_60px_-30px_rgb(0_0_0/0.5)] md:p-10">
            <span aria-hidden className="absolute -top-3 left-10 h-7 w-3 rounded-[2px] bg-[#c9a227] shadow" />
            <span aria-hidden className="absolute -top-3 right-10 h-7 w-3 rounded-[2px] bg-[#c9a227] shadow" />
            <p className={`${small} text-[#a4452c]`}>Docket</p>
            <p className={`${slab} mt-1 text-4xl font-semibold`}>Mend &amp; visit slip</p>
            <div className="mt-8">
              <ContactForm
                fields={[
                  { name: "name", label: "Your name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", half: true },
                  { name: "email", label: "Email", type: "email", required: true },
                  { name: "about", label: "This is about", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[1].name, half: true },
                  { name: "order", label: "Order number (if any)", type: "text", half: true },
                  { name: "note", label: "What needs doing?", type: "textarea", rows: 3 },
                ]}
                submitLabel="Pin it to the desk"
                successTitle="Pinned. Thank you 🌿"
                successMessage="Someone from the mending desk will write back within two working days."
                labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#26365c]/55"
                inputClassName="mt-1.5 w-full rounded-[2px] border border-dashed border-[#26365c]/35 bg-[#fdfcf8] px-3 py-3 outline-none transition focus:border-solid focus:border-[#a4452c]"
                buttonClassName="flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#a4452c] px-6 py-4 font-semibold text-[#f7f5ef] transition hover:bg-[#87361f]"
                successClassName="p-8 text-center [&_h3]:font-zilla [&_h3]:text-4xl [&_h3]:font-semibold"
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
      className="space-y-3"
      itemClassName="rounded-[3px] border border-dashed border-[#26365c]/30 bg-[#fdfcf8]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-zilla text-xl font-semibold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#26365c]/75"
      icon={<span aria-hidden className="relative block size-4 shrink-0 transition group-open:rotate-45"><span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-[#a4452c]" /><span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-[#a4452c]" /></span>}
    />
  );
}

function Mending() {
  return (
    <section className="bg-[#e9e2d0] py-20 md:py-28">
      <div className={`${wrap} grid items-center gap-16 lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <Heading kicker="Free, for life">Mended, not replaced.</Heading>
          <p className="sv-up mt-6 max-w-lg text-lg leading-relaxed text-[#26365c]/75">Loose seam, worn elbow, missing button? Post it back or drop it at the Bengaluru store and we&apos;ll repair it by hand, free, for as long as you own it.</p>
          <ol className="sv-kids mt-10 grid gap-4 sm:grid-cols-3">
            {services[1].steps.slice(0, 3).map(([t, x], i) => <li key={t} className="rounded-[3px] bg-[#fdfcf8] p-5"><p className={`${slab} text-3xl font-bold text-[#a4452c]`}>{i + 1}</p><p className="mt-2 font-semibold">{t}</p><p className="mt-1 text-sm text-[#26365c]/70">{x}</p></li>)}
          </ol>
        </div>
        <div className="lg:col-span-6"><Patch /></div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade ${small} text-[#a4452c]`}>Issue 09 · The Monsoon Weave</p>
            <h1 className={`ld-blur ${slab} mt-4 text-[clamp(3.2rem,8vw,7rem)] leading-[0.95] font-semibold`} style={d(0.08)}>Dipped, dried,<br /><span className="italic text-[#a4452c]">worn for years.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#26365c]/75" style={d(0.2)}>Handwoven linen and khadi from Bhagalpur, Phulia and Ponduru, dyed with indigo, harda and madder, cut and finished by hand in Assagao. Every piece is traceable to its loom, and mended free for life.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={to.service("monsoon-edit")} className="inline-flex items-center gap-2 rounded-[3px] bg-[#26365c] px-7 py-4 font-semibold text-[#f7f5ef] transition hover:bg-[#1a2440]">Shop the monsoon edit <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.about} className="inline-flex items-center gap-2 rounded-[3px] border-2 border-dashed border-[#26365c]/40 px-7 py-4 font-semibold transition hover:border-solid">Field to fold</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-5" style={d(0.1)}><Vat /></div>
        </div>
      </section>

      <section className="bg-[#fdfcf8] py-20 md:py-28">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="On the line">The monsoon run.</Heading>
            <p className="sv-up max-w-xs text-[#26365c]/65">Forty of each, then the looms move on to the next cloth.</p>
          </div>
          <div className="mt-16"><Line /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The swatch book">Five swatches, five promises.</Heading>
          <div className="mt-14"><Book /></div>
        </div>
      </section>

      <section className="bg-[#fdfcf8] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Provenance" center>Field to fold, one thread.</Heading>
          <div className="mt-16"><Route steps={services[0].steps} /></div>
        </div>
      </section>

      <Mending />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Care label" center>Our footprint, honestly.</Heading>
          <ul className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{footprint.map(([b, t], i) => <Label key={t} big={b} text={t} i={i} />)}</ul>
        </div>
      </section>

      <section className="bg-[#fdfcf8] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Letters from the loom">From the journal.</Heading>
          <div className="sv-kids mt-14 grid gap-8 md:grid-cols-3">
            {journal.map(([t, m, ph]) => (
              <article key={t}>
                <div className="overflow-clip rounded-[2px] bg-[#e9e2d0] p-2"><Photo photo={ph} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/3]" /></div>
                <p className={`${small} mt-5 text-[#a4452c]`}>{m}</p>
                <h3 className={`${slab} mt-2 text-2xl font-semibold leading-snug`}>{t}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Visit />
    </Page>
  );
}

const makers: [string, string, Service["photo"]][] = [
  ["Ira Menon", "Founder · Assagao", p.team[1]],
  ["Ana Fernandes", "Head cutter · Assagao", p.team[0]],
  ["Ramesh Das", "Master weaver · Phulia", p.team[2]],
];

function About() {
  return (
    <Page current="about">
      <Cover kicker="Provenance" title={<>Every thread <span className="italic text-[#a4452c]">has an address.</span></>} intro="Linen Loom began with one question: who made this cloth? Today we buy directly from 42 weaving families in Phulia, Ponduru and Bhagalpur, dye with plants, and cut every piece by hand in a small workshop in Assagao, North Goa." photo={p.about} />
      <section className="bg-[#fdfcf8] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The route">Field to fold.</Heading>
          <div className="mt-16"><Route steps={[["Field", "Rain-fed flax and desi cotton, West Bengal & Gujarat."], ["Loom", "Handlooms in Phulia, Ponduru and Bhagalpur."], ["Vat", "Indigo, harda, madder and pomegranate rind."], ["Returned", "Send back worn pieces for repair or 20% credit."]]} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Meet the makers" center>Hands on the cloth.</Heading>
          <div className="sv-kids mt-14 grid gap-10 sm:grid-cols-3">
            {makers.map(([n, r, ph], i) => (
              <figure key={n} className={i === 1 ? "sm:mt-12" : ""}>
                <div className="bg-[#e9e2d0] p-2.5 shadow-[0_24px_30px_-24px_rgb(38_54_92/0.6)]"><Photo photo={ph} sizes="(min-width:640px) 30vw, 90vw" frameClassName="aspect-[4/5]" /></div>
                <figcaption className="mt-5 flex justify-center"><Tag><span className={`${slab} block text-xl font-bold`}>{n}</span><span className="block text-[10px] font-bold tracking-[0.16em] text-[#26365c]/60 uppercase">{r}</span></Tag></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#e9e2d0] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Care label" center>What we promise.</Heading>
          <ul className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{footprint.map(([b, t], i) => <Label key={t} big={b} text={t} i={i} />)}</ul>
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Shop & services" title={<>The swatch <span className="italic text-[#a4452c]">book.</span></>} intro="The current run, and everything that comes after you buy it: free mending for life, take-back credit, a tag that introduces your weaver, and Saturdays at the studio." />
      <section className={`${wrap} pb-24`}><Book /></section>
      <section className="bg-[#fdfcf8] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the line">In the current run.</Heading>
          <div className="mt-16"><Line /></div>
        </div>
      </section>
      <Mending />
      <Visit />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`Swatch ${String(services.indexOf(s) + 1).padStart(2, "0")} · ${s.dyeName}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap items-center gap-3" style={d(0.3)}>
          <span aria-hidden className="ll-weave size-12 rounded-[3px]" style={{ background: s.dye }} />
          <Link href={`${to.contact}#visit`} className="inline-flex items-center gap-2 rounded-[3px] bg-[#26365c] px-7 py-4 font-semibold text-[#f7f5ef] transition hover:bg-[#1a2440]">Ask about this <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#fdfcf8] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Care label" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v], i) => (
              <div key={k} className={`relative px-6 py-7 text-center ${i % 2 ? "bg-[#e9e2d0]" : "bg-[#f7f5ef]"} [clip-path:polygon(0_0,100%_0,94%_50%,100%_100%,0_100%,6%_50%)]`}>
                <dt className={`${small} text-[#a4452c]`}>{k}</dt><dd className={`${slab} mt-2 text-2xl font-semibold`}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How it works">One thread, four stitches.</Heading>
          <div className="mt-16"><Route steps={s.steps} /></div>
        </div>
      </section>
      <section className="bg-[#fdfcf8] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">People ask.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`ll-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The swatch book">More swatches.</Heading>
          <div className="mt-14"><Book list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Visit preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit" title={<>Assagao &amp; <span className="italic text-[#a4452c]">Indiranagar.</span></>} intro="Watch the cutting tables on a Saturday in Goa, or try the current run at our Bengaluru store. Or post a mend; it comes back within 14 days." photo={p.tall} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[3px] border border-dashed border-[#26365c]/35 bg-[#fdfcf8] p-7"><p className={`${small} text-[#a4452c]`}>The workshop</p><p className={`${slab} mt-3 text-2xl font-semibold`}>Assagao, North Goa 403507</p><p className="mt-2 text-sm text-[#26365c]/70">Open Saturdays. Natural-dye demo on the first Saturday, 11 am.</p></div>
          <div className="rounded-[3px] border border-dashed border-[#26365c]/35 bg-[#fdfcf8] p-7"><p className={`${small} text-[#a4452c]`}>The store</p><p className={`${slab} mt-3 text-2xl font-semibold`}>12th Main, Indiranagar, Bengaluru 560038</p><p className="mt-2 text-sm text-[#26365c]/70">Tuesday to Sunday. Drop off mends here too.</p></div>
          <div className="rounded-[3px] bg-[#a4452c] p-7 text-[#f7f5ef]"><p className={`${small} text-[#f7f5ef]/75`}>Call or write</p><a href={tel} className={`${slab} mt-3 block text-3xl font-semibold`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#f7f5ef]/85">{info.email}</a></div>
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Before you <span className="italic text-[#a4452c]">ask.</span></>} intro="About caring for handloom, sizes and runs, returns and delivery, and how mending and take-back work." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><span aria-hidden className="ll-weave block size-12 rounded-[3px]" style={{ background: services[gi].dye }} /><h2 className={`sv-up ${slab} mt-4 text-4xl font-semibold`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`ll-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Visit />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles orders, mending, returns and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[3px] border border-dashed border-[#26365c]/30 bg-[#fdfcf8] p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[3px] bg-[#e9e2d0] p-5",
              tocTitle: `${small} text-[#a4452c]`,
              tocLink: "text-sm text-[#26365c]/75 hover:text-[#a4452c]",
              section: "border-t border-dashed border-[#26365c]/25 py-8 first:border-0 first:pt-0",
              h2: "font-zilla text-3xl font-semibold",
              num: "mr-3 text-[#a4452c]",
              p: "mt-4 leading-relaxed text-[#26365c]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#26365c]/80 before:mt-2.5 before:h-0.5 before:w-3 before:shrink-0 before:bg-[#a4452c] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#a4452c]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#a4452c]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
