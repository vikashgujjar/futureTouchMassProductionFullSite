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
import { compare, faq, info, links, p, services, team, to, type Service } from "./data";

/*
 * Shine Lab, the website: "The Gloss Lab". The landing page is mirror-black with a chrome-blue glow; the website is a
 * bright, pearl-white laboratory: lacquered paint swatches with a light streak gliding over them, a gloss meter that
 * counts up, a cross-section of the paint layers in microns, and water beading on a coated panel.
 */

const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const small = "font-urbanist text-xs font-bold tracking-[0.24em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const swatch = ["#0d2a6b", "#121418", "#8e0f1d", "#9aa3ad", "#e9ecef"];

/* ───────────────────────── Lacquer ───────────────────────── */

/** A lacquered paint panel: deep colour, a clear-coat highlight, and a streak of light that glides across. */
function Lacquer({ color = "#0d2a6b", className = "", children, slow }: { color?: string; className?: string; children?: ReactNode; slow?: boolean }) {
  const light = color === "#e9ecef" || color === "#9aa3ad";
  return (
    <div className={`relative isolate overflow-hidden ${light ? "text-[#0a0d14]" : "text-white"} ${className}`} style={{ background: `radial-gradient(120% 90% at 20% 0%, color-mix(in oklab, ${color} 70%, white) 0%, ${color} 45%, color-mix(in oklab, ${color} 60%, black) 100%)` }}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgb(255_255_255/0.22),transparent)]" />
      <span aria-hidden className={`sl-sheen absolute inset-y-[-40%] left-0 w-1/3 bg-[linear-gradient(100deg,transparent,rgb(255_255_255/0.45),transparent)] ${slow ? "[animation-duration:9s]" : ""}`} />
      <div className="relative">{children}</div>
    </div>
  );
}

/** A gloss meter reading that counts up from the dull value to the corrected one. */
function GlossMeter({ from, to: end, className = "" }: { from: number; to: number; className?: string }) {
  return (
    <div className={`rounded-[22px] bg-[#0a0d14] p-5 text-white shadow-[0_30px_60px_-30px_rgb(10_13_20/0.8)] ${className}`}>
      <div className="flex items-center justify-between">
        <span className={`${small} !text-[10px] text-white/50`}>Gloss meter · 60°</span>
        <span className="flex items-center gap-1.5 text-[10px] text-[#7fe0a8]"><i className="sl-pulse size-1.5 rounded-full bg-[#7fe0a8]" />Reading</span>
      </div>
      <p className="mt-3 font-syne text-6xl leading-none font-bold tabular-nums">
        <span className="sl-gu" style={{ "--from": from, "--to": end } as CSSProperties} aria-hidden />
        <span className="sr-only">{end}</span>
        <span className="ml-2 align-top font-urbanist text-base font-semibold text-white/50">GU</span>
      </p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><span className="sl-bar block h-full rounded-full bg-[linear-gradient(90deg,#5b8cff,#9fe7ff)]" style={{ "--w": `${end}%`, "--w0": `${from}%` } as CSSProperties} /></div>
      <p className="mt-3 flex justify-between text-xs text-white/45"><span>Before {from} GU</span><span>After {end} GU</span></p>
    </div>
  );
}

/** A cross-section of the paint, layer by layer, with what the treatment does to each. */
function Layers({ layers, title = "Cross-section" }: { layers: [string, string][]; title?: string }) {
  const looks = ["bg-[linear-gradient(90deg,#c9e6ff,#eaf6ff,#c9e6ff)] h-14", "bg-[linear-gradient(90deg,#1c3d8f,#2b59ff,#1c3d8f)] h-20", "bg-[#a9adb4] h-12", "bg-[repeating-linear-gradient(90deg,#5d6168_0_2px,#6d7178_2px_5px)] h-16"];
  return (
    <div className="rounded-[28px] border border-[#0a0d14]/10 bg-white p-6 md:p-8">
      <div className="flex items-center justify-between"><p className={`${small} text-[#2b59ff]`}>{title}</p><p className={`${small} !text-[10px] text-[#0a0d14]/40`}>Not to scale</p></div>
      <div className="mt-6 space-y-1.5">
        {layers.map(([k, v], i) => (
          <div key={k} className="sv-left grid grid-cols-[1fr_auto] items-center gap-4" style={{ animationRangeStart: `entry ${i * 8}%` } as CSSProperties}>
            <div className={`relative overflow-hidden rounded-[10px] ${looks[i] ?? looks[3]}`}>
              {i === 0 && <span aria-hidden className="sl-sheen absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(100deg,transparent,rgb(255_255_255/0.9),transparent)]" />}
              <span className={`absolute inset-y-0 left-4 flex items-center font-syne text-lg font-bold ${i === 1 || i === 3 ? "text-white" : "text-[#0a0d14]"}`}>{k}</span>
            </div>
            <span className="w-40 text-right text-sm text-[#0a0d14]/65 md:w-52">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Water beading on a coated panel. */
function Beading({ className = "" }: { className?: string }) {
  const drops = [[12, 22, 34], [30, 58, 22], [48, 30, 28], [66, 68, 40], [82, 26, 20], [20, 76, 18], [58, 84, 26], [90, 62, 30], [40, 10, 16], [74, 46, 14]];
  return (
    <Lacquer color="#121418" slow className={`rounded-[28px] ${className}`}>
      <div className="relative aspect-[4/3]">
        {drops.map(([x, y, s], i) => (
          <span key={i} aria-hidden className="sl-drop absolute rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(255_255_255/0.95)_0_8%,rgb(255_255_255/0.18)_22%,rgb(255_255_255/0.04)_60%,rgb(255_255_255/0.3)_100%)] shadow-[0_4px_8px_rgb(0_0_0/0.5)]" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s * 0.86, animationDelay: `${i * 0.7}s` }} />
        ))}
        <p className={`absolute bottom-5 left-5 ${small} !text-[10px] text-white/60`}>Contact angle &gt; 110° · ceramic, day 30</p>
      </div>
    </Lacquer>
  );
}

function Title({ kicker, children, className = "", light }: { kicker: string; children: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${small} ${light ? "text-[#9fc0ff]" : "text-[#2b59ff]"}`}>{kicker}</p>
      <h2 className="sv-up mt-4 font-syne text-5xl leading-[0.95] font-bold tracking-[-0.03em] md:text-7xl">{children}</h2>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Shine Lab, home">
      <span aria-hidden className="relative size-9 overflow-hidden rounded-full bg-[radial-gradient(circle_at_30%_25%,#fff,#9fc0ff_30%,#2b59ff_60%,#0a0d14)]"><span className="sl-sheen absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(100deg,transparent,#fff,transparent)]" /></span>
      <span className={`font-syne text-2xl font-extrabold tracking-[-0.04em] ${light ? "text-white" : ""}`}>shine<span className="text-[#2b59ff]">lab</span></span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh px-3 pt-3">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 rounded-full border border-white/60 bg-[rgb(255_255_255/calc(0.55+var(--sh)*0.35))] pr-2 pl-5 shadow-[0_12px_40px_-20px_rgb(10_13_20/calc(0.2+var(--sh)*0.4))] backdrop-blur-xl">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition ${l.key === active ? "bg-[#0a0d14] text-white" : "hover:bg-[#0a0d14]/5"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#reserve`} className="hidden items-center gap-2 rounded-full bg-[#2b59ff] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#0a0d14] sm:inline-flex">Reserve a bay <ArrowRight className="size-4" aria-hidden /></Link>
          <Menu
            id="sl-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<span className="flex flex-col gap-1.5"><i className="block h-0.5 w-5 rounded bg-current" /><i className="block h-0.5 w-5 rounded bg-current" /></span>}
            buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#0a0d14] text-white"
            panelClassName="bg-[#f3f4f6] p-6 text-[#0a0d14]"
            top={<Logo />}
            closeClassName="rounded-full bg-[#0a0d14] px-5 py-3 text-sm font-semibold text-white"
            linkClassName="block border-b border-[#0a0d14]/10 py-4 font-syne text-5xl font-bold tracking-[-0.03em] transition hover:text-[#2b59ff]"
            currentClassName="text-[#2b59ff]"
            bottom={<a href={tel} className="block rounded-full bg-[#2b59ff] py-4 text-center font-semibold text-white">Call 90001 11222</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="px-3 pb-3">
      <Lacquer color="#0a0d14" slow className="mx-auto max-w-[1320px] rounded-[32px]">
        <div className="grid gap-12 p-8 md:grid-cols-12 md:p-14">
          <div className="md:col-span-6">
            <Logo light />
            <p className="mt-8 font-syne text-4xl leading-[1] font-bold tracking-[-0.03em] md:text-6xl">Better than<br />the showroom.</p>
          </div>
          <div className="md:col-span-3">
            <p className={`${small} text-white/45`}>Studio</p>
            <p className="mt-4 text-white/80">{info.address}</p>
            <a href={tel} className="mt-3 block text-white/80 hover:text-[#9fc0ff]">{info.phone}</a>
            <a href={`mailto:${info.email}`} className="block text-white/80 hover:text-[#9fc0ff]">{info.email}</a>
            <ul className="mt-4 space-y-1 text-sm text-white/50">{info.hours.map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className={`${small} text-white/45`}>Pages</p>
            <ul className="mt-4 space-y-2">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
                <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-[#9fc0ff]">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="border-t border-white/10 px-8 py-6 text-xs text-white/40 md:px-14">© 2026 {info.legalName} · Banjara Hills, Hyderabad</p>
      </Lacquer>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#2b59ff] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, color = "#0d2a6b", photo, aside, children }: { kicker: string; title: ReactNode; intro: string; color?: string; photo?: Service["photo"]; aside?: ReactNode; children?: ReactNode }) {
  return (
    <section className="px-3 pt-6">
      <Lacquer color={color} className="mx-auto max-w-[1320px] rounded-[32px]">
        <div className={`grid items-end gap-10 p-7 md:p-14 ${photo ? "lg:grid-cols-12" : ""}`}>
          <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
            <p className={`ld-fade ${small} opacity-70`}>{kicker}</p>
            <h1 className="ld-blur mt-5 font-syne text-[clamp(3rem,8vw,7rem)] leading-[0.92] font-bold tracking-[-0.04em]" style={d(0.08)}>{title}</h1>
            <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed opacity-80" style={d(0.2)}>{intro}</p>
            {children}
          </div>
          {photo && (
            <div className="ld-scale relative lg:col-span-5" style={d(0.14)}>
              <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[24px]" />
              {aside && <div className="absolute -bottom-6 -left-4 w-60 md:-left-10">{aside}</div>}
            </div>
          )}
        </div>
      </Lacquer>
    </section>
  );
}

function Swatches({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {list.map((s) => {
        const i = services.indexOf(s);
        return (
          <Link key={s.slug} href={to.service(s.slug)} className="group block">
            <Lacquer color={swatch[i]} className="flex aspect-[3/4] flex-col justify-between rounded-[24px] p-5 shadow-[0_24px_40px_-24px_rgb(10_13_20/0.6)] transition duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_40px_60px_-24px_rgb(10_13_20/0.7)]">
              <div className="flex items-start justify-between"><span className="font-syne text-sm font-bold opacity-60">{s.no}</span><ArrowUpRight className="size-5 opacity-60 transition group-hover:rotate-45 group-hover:opacity-100" aria-hidden /></div>
              <div>
                <p className="font-syne text-2xl leading-[1.05] font-bold tracking-[-0.02em]">{s.name}</p>
                <p className="mt-3 text-sm opacity-70">{s.price} · {s.days}</p>
              </div>
            </Lacquer>
            <p className="mt-3 px-1 text-sm leading-snug text-[#0a0d14]/60">{s.line}</p>
          </Link>
        );
      })}
    </div>
  );
}

function Compare() {
  const level = (v: string) => (/(Extreme|9H|2–5)/.test(v) ? 100 : /(Very good|Light|4–6 months)/.test(v) ? 62 : /(Good|Fair)/.test(v) ? 40 : v === "None" ? 4 : 28);
  return (
    <section className="py-20 md:py-28">
      <div className={wrap}>
        <Title kicker="Know the difference">Wax, sealant<br />or <span className="text-[#2b59ff]">ceramic?</span></Title>
        <div className="sv-up mt-12 overflow-x-auto rounded-[28px] border border-[#0a0d14]/10 bg-white">
          <table className="w-full min-w-[640px] text-left">
            <thead><tr className="border-b border-[#0a0d14]/10">{["", "Wax", "Sealant", "Ceramic"].map((h, i) => <th key={h || "k"} className={`p-5 font-syne text-xl font-bold ${i === 3 ? "text-[#2b59ff]" : ""}`}>{h}</th>)}</tr></thead>
            <tbody>
              {compare.map(([k, ...v]) => (
                <tr key={k} className="border-b border-[#0a0d14]/5 last:border-0">
                  <th className={`p-5 ${small} !text-[10px] text-[#0a0d14]/55`}>{k}</th>
                  {v.map((x, i) => (
                    <td key={i} className="p-5">
                      <p className={`font-semibold ${i === 2 ? "text-[#2b59ff]" : ""}`}>{x}</p>
                      {k !== "Price from" && <span className="mt-2 block h-1 w-full max-w-36 rounded-full bg-[#0a0d14]/10"><span className={`block h-full rounded-full ${i === 2 ? "bg-[#2b59ff]" : "bg-[#0a0d14]/40"}`} style={{ width: `${level(x)}%` }} /></span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Tunnel({ steps, title = "Four passes to glass." }: { steps: [string, string][]; title?: string }) {
  return (
    <section className="px-3">
      <div className="relative mx-auto max-w-[1320px] overflow-clip rounded-[32px] bg-[#0a0d14] py-20 text-white md:py-28">
        <span aria-hidden className="absolute inset-x-0 top-10 flex justify-between px-[6%]">{Array.from({ length: 9 }, (_, i) => <i key={i} className="sl-tube block h-1.5 w-[8%] rounded-full bg-white" style={{ animationDelay: `${i * 0.18}s` }} />)}</span>
        <div className={wrap}>
          <Title kicker="The light tunnel" light>{title}</Title>
          <ol className="mt-14 grid gap-4 md:grid-cols-4">
            {steps.map(([t, x], i) => (
              <li key={t} className="sv-up relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-6">
                <span className="font-syne text-6xl font-bold text-white/15">0{i + 1}</span>
                <p className="mt-6 font-syne text-2xl font-bold">{t}</p>
                <p className="mt-2 text-white/60">{x}</p>
                <span aria-hidden className="sl-sheen absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(100deg,transparent,rgb(159_192_255/0.18),transparent)]" style={{ animationDelay: `${i * 0.6}s` }} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Reserve({ preset }: { preset?: string }) {
  return (
    <section id="reserve" className="py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Title kicker="Reserve">Book your<br /><span className="text-[#2b59ff]">bay.</span></Title>
          <p className="sv-fade mt-6 max-w-md text-lg text-[#0a0d14]/65">Tell us the car and the treatment. We&apos;ll confirm the bay and your drop-off time on WhatsApp.</p>
          <div className="sv-up mt-10"><Beading /></div>
        </div>
        <div className="sv-up rounded-[32px] bg-white p-6 shadow-[0_40px_80px_-40px_rgb(10_13_20/0.35)] md:p-10 lg:col-span-7">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "WhatsApp number", type: "tel", required: true, half: true },
              { name: "car", label: "Car make & model", type: "text", required: true, half: true },
              { name: "colour", label: "Colour", type: "text", half: true },
              { name: "treatment", label: "Treatment", type: "select", options: [...services.map((s) => s.name), "Not sure, advise me"], defaultValue: preset, required: true },
              { name: "date", label: "Preferred drop-off", type: "date", required: true },
              { name: "notes", label: "Anything we should know?", type: "textarea", rows: 3 },
            ]}
            submitLabel="Request slot"
            successTitle="You're on the list."
            successMessage="We'll confirm your bay and drop-off time on WhatsApp."
            labelClassName={`${small} !text-[10px] text-[#0a0d14]/55`}
            inputClassName="rounded-2xl border border-[#0a0d14]/10 bg-[#f3f4f6] px-4 py-3.5 focus:border-[#2b59ff] focus:bg-white"
            buttonClassName="mt-2 w-full rounded-full bg-[#0a0d14] py-4 font-semibold text-white transition hover:bg-[#2b59ff]"
            successClassName="font-syne"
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
      <section className="px-3 pt-6">
        <Lacquer color="#0d2a6b" className="mx-auto max-w-[1320px] rounded-[36px]">
          <div className="grid gap-10 p-7 md:p-14 lg:min-h-[calc(100svh-120px)] lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className={`ld-fade ${small} text-white/70`}>Paint correction · Ceramic · PPF · Banjara Hills</p>
              <h1 className="mt-6 font-syne text-[clamp(3.4rem,9.5vw,9rem)] leading-[0.88] font-extrabold tracking-[-0.05em]">
                <span className="ld-up block" style={d(0.05)}>Depth you</span>
                <span className="ld-up block" style={d(0.15)}>can <span className="bg-[linear-gradient(100deg,#fff,#9fc0ff_40%,#fff_60%,#9fc0ff)] bg-clip-text text-transparent">see into.</span></span>
              </h1>
              <p className="ld-up mt-8 max-w-lg text-lg text-white/80" style={d(0.3)}>Multi-stage machine polishing, 9H ceramic coatings and self-healing paint protection film, measured in gloss units and microns, not adjectives.</p>
              <div className="ld-up mt-10 flex flex-wrap gap-3" style={d(0.4)}>
                <Link href={`${to.contact}#reserve`} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-[#0a0d14] transition hover:bg-[#9fc0ff]">Reserve a bay <ArrowRight className="size-4" aria-hidden /></Link>
                <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 font-semibold transition hover:bg-white/10">See treatments</Link>
              </div>
            </div>
            <div className="relative lg:col-span-5">
              <div className="ld-scale" style={d(0.1)}><Photo photo={p.hero} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-[28px]" /></div>
              <div className="ld-up absolute -bottom-6 -left-3 w-56 md:-left-10 md:w-64" style={d(0.5)}><GlossMeter from={58} to={94} /></div>
            </div>
          </div>
        </Lacquer>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <Title kicker="Treatments">Five finishes,<br />one <span className="text-[#2b59ff]">obsession.</span></Title>
            <p className="sv-fade max-w-md text-lg text-[#0a0d14]/65 md:justify-self-end">Each swatch is a treatment. Pick one to see the layers it works on, what&apos;s included and how long your car stays with us.</p>
          </div>
          <div className="mt-14"><Swatches /></div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
          <div>
            <Title kicker="Why it works">Only microns<br />come off.</Title>
            <p className="sv-fade mt-6 max-w-md text-lg text-[#0a0d14]/65">A clear coat is 35–50 µm thick, about half a human hair. Correction levels just its top few microns, which is why we measure every panel before a polisher touches it.</p>
            <dl className="sv-kids mt-10 grid grid-cols-3 gap-4">
              {[["85–95%", "Swirls removed"], ["2–6 µm", "Clear coat levelled"], ["94 GU", "Typical after"]].map(([n, l]) => <div key={l} className="rounded-[20px] bg-white p-4"><dd className="font-syne text-2xl font-bold text-[#2b59ff] md:text-3xl">{n}</dd><dt className="mt-1 text-xs text-[#0a0d14]/55">{l}</dt></div>)}
            </dl>
          </div>
          <div className="sv-up"><Layers layers={services[0].layers} title="Paint correction, in section" /></div>
        </div>
      </section>

      <Tunnel steps={[["Inspect", "Paint gauge and lighting inspection."], ["Decontaminate", "Snow foam, iron fallout, clay bar."], ["Correct", "Rotary and DA machine polishing."], ["Protect", "Ceramic or PPF in a dust-free bay."]]} />
      <Compare />

      <section className="pb-20">
        <div className={`${wrap} grid gap-4 md:grid-cols-4`}>
          {[p.gallery[5], p.cta, p.gallery[4], p.gallery[2]].map((ph, i) => (
            <div key={i} className={`sv-up overflow-hidden rounded-[24px] ${i === 1 ? "md:col-span-2 md:row-span-2" : ""}`}><Photo photo={ph} sizes={i === 1 ? "(min-width:768px) 50vw, 92vw" : "(min-width:768px) 25vw, 92vw"} frameClassName={i === 1 ? "aspect-square md:h-full md:aspect-auto" : "aspect-square"} className="transition duration-700 hover:scale-105" /></div>
          ))}
          <div className="sv-up flex flex-col justify-end rounded-[24px] bg-[#2b59ff] p-6 text-white"><p className="font-syne text-3xl leading-tight font-bold">Two to five years of beading.</p><p className="mt-2 text-white/75">From one ceramic coating.</p></div>
        </div>
      </section>

      <Reserve />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The lab" title={<>A studio, not a <span className="text-[#9fc0ff]">car wash.</span></>} intro="Shine Lab opened on Road No. 12 in 2016 with two bays, a paint-depth gauge and a rule: measure before you polish. Every car still gets the same inspection under the same lights." color="#121418" photo={p.about} aside={<GlossMeter from={61} to={92} />} />
      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {[["Measured", "Paint depth on every panel, gloss readings before and after, logged on your car's record."], ["Lit", "Correction under colour-matched inspection lights that show every swirl the sun will."], ["Dust-free", "Coatings and film go on in a sealed, filtered bay and cure under infrared lamps."]].map(([t, x], i) => (
            <Lacquer key={t} color={swatch[i]} className="sv-up rounded-[28px] p-8">
              <p className="font-syne text-sm font-bold opacity-60">0{i + 1}</p>
              <p className="mt-10 font-syne text-4xl font-bold tracking-[-0.03em]">{t}</p>
              <p className="mt-3 opacity-75">{x}</p>
            </Lacquer>
          ))}
        </div>
      </section>
      <section className="pb-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Title kicker="The detailers">Steady hands.</Title><p className="sv-fade mt-6 text-lg text-[#0a0d14]/65">A small team on purpose: the person who inspects your car is the person who polishes it.</p></div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {team.map((m) => (
              <figure key={m.n} className="sv-up overflow-hidden rounded-[28px] bg-white">
                <Photo photo={m.photo} sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[4/5]" />
                <figcaption className="p-6"><p className="font-syne text-2xl font-bold">{m.n}</p><p className="mt-1 text-[#0a0d14]/60">{m.r}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Tunnel steps={[["Inspect", "Paint gauge and lighting inspection."], ["Decontaminate", "Snow foam, iron fallout, clay bar."], ["Correct", "Rotary and DA machine polishing."], ["Protect", "Ceramic or PPF in a dust-free bay."]]} title="Same lights, every car." />
      <Reserve />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Treatments" title={<>Choose your <span className="text-[#9fc0ff]">finish.</span></>} intro="From a one-day gloss enhancement to full-body film. Prices are for a sedan in good condition; we confirm yours after the inspection." />
      <section className="py-20 md:py-28"><div className={wrap}><Swatches /></div></section>
      <section className="pb-8">
        <div className={`${wrap} space-y-4`}>
          {services.map((s, i) => (
            <Link key={s.slug} href={to.service(s.slug)} className="group sv-up grid items-center gap-6 rounded-[28px] bg-white p-4 transition hover:shadow-[0_30px_60px_-30px_rgb(10_13_20/0.4)] md:grid-cols-[240px_1fr_auto] md:p-5">
              <Photo photo={s.photo} sizes="240px" frameClassName="aspect-[4/3] rounded-[20px]" />
              <div>
                <p className={`${small} text-[#2b59ff]`}>{s.no} · {s.days}</p>
                <p className="mt-2 font-syne text-3xl font-bold tracking-[-0.02em]">{s.name}</p>
                <p className="mt-2 max-w-xl text-[#0a0d14]/60">{s.line}</p>
              </div>
              <div className="flex items-center gap-4 md:flex-col md:items-end">
                <span className="font-syne text-2xl font-bold">{s.price}</span>
                <span className="grid size-12 place-items-center rounded-full text-white transition group-hover:rotate-45" style={{ background: swatch[i] === "#e9ecef" ? "#0a0d14" : swatch[i] }}><ArrowUpRight className="size-5" aria-hidden /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Compare />
      <Reserve />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const i = services.indexOf(s);
  return (
    <Page current="service">
      <Cover kicker={`Treatment ${s.no} · ${s.price} · ${s.days}`} title={s.name} intro={s.lead} color={swatch[i] === "#e9ecef" ? "#0d2a6b" : swatch[i]} photo={s.photo} aside={s.gu[1] ? <GlossMeter from={s.gu[0]} to={s.gu[1]} /> : undefined}>
        <Link href="#reserve" className="ld-up mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-[#0a0d14] transition hover:bg-[#9fc0ff]" style={d(0.3)}>Reserve this treatment <ArrowRight className="size-4" aria-hidden /></Link>
      </Cover>
      <section className="py-24 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div className="sv-up"><Layers layers={s.layers} title={`${s.name}, in section`} /></div>
          <div>
            <Title kicker="Included">What we do.</Title>
            <ul className="sv-kids mt-10 space-y-3">
              {s.includes.map((x, k) => <li key={x} className="flex items-center gap-4 rounded-[20px] bg-white p-4 text-lg"><span className="grid size-10 shrink-0 place-items-center rounded-full font-syne text-sm font-bold text-white" style={{ background: swatch[k % 3] }}>{k + 1}</span>{x}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <Tunnel steps={s.steps} title="How it's done." />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="Questions" className="lg:col-span-4">Good to know.</Title>
          <Faq name={`sl-${s.slug}`} items={s.faq} className="space-y-3 lg:col-span-8" itemClassName="rounded-[22px] bg-white px-6" summaryClassName="py-5 font-syne text-xl font-bold" answerClassName="pb-5 text-lg text-[#0a0d14]/65" icon={<Plus className="size-5 text-[#2b59ff]" />} />
        </div>
      </section>
      <section className="pb-8">
        <div className={wrap}>
          <p className={`sv-fade ${small} text-[#2b59ff]`}>Other treatments</p>
          <div className="mt-6"><Swatches list={services.filter((o) => o.slug !== s.slug)} /></div>
        </div>
      </section>
      <Reserve preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Book" title={<>Road No. 12, <span className="text-[#9fc0ff]">Banjara Hills.</span></>} intro="Drop-offs are by booked slot only, so your car goes straight into a bay. Message us on WhatsApp or fill in the form below." color="#121418" />
      <section className="pt-16">
        <div className={`${wrap} grid gap-4 md:grid-cols-3`}>
          {[["Studio", info.address, "https://maps.google.com/?q=Road+No+12+Banjara+Hills+Hyderabad"], ["WhatsApp & phone", "90001 11222", tel], ["Email", info.email, `mailto:${info.email}`]].map(([k, v, h], i) => (
            <a key={k} href={h} className="group sv-up block">
              <Lacquer color={swatch[i]} className="rounded-[28px] p-7 transition duration-500 group-hover:-translate-y-1">
                <p className={`${small} opacity-60`}>{k}</p>
                <p className="mt-8 font-syne text-2xl leading-tight font-bold break-words">{v}</p>
              </Lacquer>
            </a>
          ))}
        </div>
        <div className={`${wrap} mt-4 grid gap-4 sm:grid-cols-3`}>
          {info.hours.map(([k, v]) => <div key={k} className="sv-up rounded-[22px] bg-white p-6"><p className={`${small} !text-[10px] text-[#0a0d14]/50`}>{k}</p><p className="mt-2 font-syne text-xl font-bold">{v}</p></div>)}
        </div>
      </section>
      <Reserve />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Aftercare & FAQ" title={<>Keep it <span className="text-[#9fc0ff]">glassy.</span></>} intro="How to look after a corrected, coated or filmed car, and what to expect when you book." />
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><div className="sticky top-28"><Beading /></div></div>
          <div className="space-y-14 lg:col-span-8">
            {Object.entries(faq).map(([k, items]) => (
              <div key={k}>
                <h2 className="sv-up font-syne text-4xl font-bold tracking-[-0.03em]">{k}</h2>
                <Faq name="sl-faq" items={items} className="mt-5 space-y-3" itemClassName="rounded-[22px] bg-white px-6" summaryClassName="py-5 font-syne text-xl font-bold" answerClassName="pb-5 text-lg text-[#0a0d14]/65" icon={<Plus className="size-5 text-[#2b59ff]" />} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Reserve />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your bookings, vehicles, payments and personal information.`} color="#121418" />
      <section className={`${wrap} py-16 md:py-24`}>
        <div className="rounded-[32px] bg-white p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[22px] bg-[#f3f4f6] p-5",
              tocTitle: `${small} text-[#2b59ff]`,
              tocLink: "text-sm text-[#0a0d14]/70 hover:text-[#2b59ff] [&>span]:font-syne [&>span]:font-bold [&>span]:text-[#2b59ff]",
              section: "border-t border-[#0a0d14]/10 py-8 first:border-0 first:pt-0",
              h2: "font-syne text-3xl font-bold tracking-[-0.02em]",
              num: "mr-3 text-[#2b59ff]",
              p: "mt-4 leading-relaxed text-[#0a0d14]/70",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#0a0d14]/70 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#2b59ff] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#9fc0ff]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#9fc0ff]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
