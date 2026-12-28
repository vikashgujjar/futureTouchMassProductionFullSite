import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Clock, MapPin, MessageCircle, Plus, Sparkle } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { Photo as PhotoData } from "@/types/template";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { artists, clean, extras, faq, info, links, p, plans, radius, reviews, services, to, type Service } from "./data";

/*
 * Nail Society, the website: "The Lacquer Library". The landing page's peach-and-cobalt sticker sheet becomes a
 * glossy colour library: ten nail shapes open the site, every set is a polish bottle on a shelf, photos sit in
 * almond-shaped frames, the hygiene promise is a sealed sterilisation pouch and the artists are their signature shades.
 */

const display = "font-gloock tracking-[-0.02em]";
const tag = "text-[11px] font-semibold tracking-[0.22em] uppercase";
const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const red = "#c8102e";
const light = ["#ffb4a2", "#f7ede2", "#c0c7d6", "#ffd166", "#06d6a0", "#f3c5b5"];
const on = (c: string) => (light.includes(c) ? "text-[#1b1416]" : "text-white");
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const almond = "rounded-[999px_999px_2.5rem_2.5rem]";

/* ───────────────────────── Lacquer ───────────────────────── */

/** One nail: a shape from the radius table, filled with lacquer or a photo, with a gloss highlight. */
function Nail({ shape = "Almond", color, photo, className = "", style }: { shape?: string; color?: string; photo?: PhotoData; className?: string; style?: CSSProperties }) {
  return (
    <span className={`relative block overflow-hidden shadow-[inset_0_-10px_20px_rgb(0_0_0/0.12)] ${className}`} style={{ borderRadius: radius[shape], background: color, ...style }}>
      {photo && <Photo photo={photo} alt="" sizes="120px" frameClassName="absolute inset-0" />}
      <span aria-hidden className="absolute top-[10%] left-[22%] h-[38%] w-[16%] rounded-full bg-white/45 blur-[1px]" />
    </span>
  );
}

/** A polish bottle: cap, neck and a glass body filled with the shade. */
function Bottle({ color, label, sub, className = "" }: { color: string; label?: string; sub?: string; className?: string }) {
  return (
    <span className={`relative mx-auto flex w-full max-w-[9rem] flex-col items-center ${className}`}>
      <span className="h-14 w-[38%] rounded-t-lg rounded-b-sm bg-[linear-gradient(90deg,#1b1416,#3a3034_40%,#1b1416)]" />
      <span className="h-3 w-[30%] bg-[#e9dfd4]" />
      <span className="relative aspect-[1/1.05] w-full overflow-hidden rounded-[1.6rem] border-[5px] border-white/70 shadow-[0_24px_40px_-20px_rgb(27_20_22/0.6)]" style={{ background: color }}>
        <span aria-hidden className="absolute top-3 left-3 h-[60%] w-3 rounded-full bg-white/40" />
        {label && (
          <span className={`absolute inset-x-3 bottom-3 rounded-lg bg-white/85 px-2 py-1.5 text-center text-[#1b1416]`}>
            <span className={`block ${display} text-sm leading-tight`}>{label}</span>
            {sub && <span className="block text-[10px] tracking-wide text-[#1b1416]/60">{sub}</span>}
          </span>
        )}
      </span>
    </span>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Nail Society, home">
      <span className="flex gap-0.5" aria-hidden>
        {["#c8102e", "#ffb4a2", "#2747d8"].map((c) => (
          <Nail key={c} color={c} className="h-6 w-3.5" />
        ))}
      </span>
      <span className={`${display} text-2xl`}>Nail Society</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(251_246_240/calc(0.7+var(--sh)*0.25))] shadow-[0_1px_0_rgb(27_20_22/calc(var(--sh)*0.1))] backdrop-blur-lg">
      <div className={`${wrap} flex h-[76px] items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className="group relative py-2 text-[15px] font-medium">
              {l.label}
              <span className={`absolute -bottom-0.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#c8102e] transition ${l.key === active ? "scale-100" : "scale-0 group-hover:scale-100"}`} />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#book`} className="hidden rounded-full bg-[#c8102e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1b1416] sm:inline-block">
            Book a set
          </Link>
          <Menu
            id="ns-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Sparkle className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-11 place-items-center rounded-full bg-[#1b1416] text-white"
            panelClassName="bg-[#fbf6f0] p-6 text-[#1b1416]"
            top={<Logo />}
            closeClassName="rounded-full border-2 border-[#1b1416] px-4 py-2 text-sm font-semibold"
            linkClassName={`block py-3 text-6xl ${display} transition hover:text-[#c8102e]`}
            currentClassName="text-[#c8102e]"
            bottom={<p className="text-sm text-[#1b1416]/60">{info.phone} · open daily</p>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1b1416] text-[#fbf6f0]">
      <div aria-hidden className="flex h-4">
        {services.map((s) => (
          <span key={s.slug} className="flex-1" style={{ background: s.color }} />
        ))}
      </div>
      <div className={`${wrap} pt-20 pb-10`}>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className={`${display} text-5xl leading-[0.95]`}>
              Ten tiny canvases.
              <br />
              <span className="text-[#ffb4a2]">Booked yours?</span>
            </p>
          </div>
          <div>
            <p className={`${tag} text-[#ffb4a2]`}>Studio</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{info.address}</p>
          </div>
          <div>
            <p className={`${tag} text-[#ffb4a2]`}>Hours</p>
            <dl className="mt-3 space-y-1 text-sm text-white/70">
              {info.hours.map(([a, b]) => (
                <div key={a}>
                  <dt className="inline">{a}: </dt>
                  <dd className="inline">{b}</dd>
                </div>
              ))}
            </dl>
          </div>
          <nav aria-label="Footer">
            <p className={`${tag} text-[#ffb4a2]`}>Pages</p>
            <ul className="mt-3 grid grid-cols-2 gap-1 text-sm text-white/70">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/45">
          <p>© 2026 {info.legalName}</p>
          <p>
            <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="hover:text-white">{info.phone}</a> · <a href={`mailto:${info.email}`} className="hover:text-white">{info.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#c8102e] focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

function Cover({ kicker, title, accent, intro, color = red, photo }: { kicker: string; title: string; accent: string; intro: string; color?: string; photo?: PhotoData }) {
  return (
    <section className="relative overflow-hidden">
      <div className={`${wrap} grid items-end gap-12 pt-16 pb-20 md:pt-24 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-5xl"}>
          <p className={`ld-up ${tag} flex items-center gap-3`}>
            <span className="size-3 rounded-full" style={{ background: color }} /> {kicker}
          </p>
          <h1 className={`mt-6 ${display} text-[clamp(3.2rem,8.6vw,8rem)] leading-[0.9]`}>
            <span className="ld-blur block">{title}</span>
            <span className="ld-blur block" style={{ ...d(0.12), color: light.includes(color) ? red : color }}>{accent}</span>
          </h1>
          <p className="ld-up mt-8 max-w-xl text-lg leading-relaxed text-[#1b1416]/70" style={d(0.25)}>{intro}</p>
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.15)}>
            <div aria-hidden className={`absolute inset-0 translate-x-4 translate-y-4 ${almond}`} style={{ background: color }} />
            <Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName={`relative aspect-[4/5] ${almond}`} />
          </div>
        )}
      </div>
    </section>
  );
}

function Heading({ kicker, children, className = "" }: { kicker: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${tag} text-[#c8102e]`}>{kicker}</p>
      <h2 className={`sv-up mt-4 ${display} text-5xl leading-[0.95] md:text-7xl`}>{children}</h2>
    </div>
  );
}

/** The shelf: every set as a bottle. */
function Shelf({ exclude }: { exclude?: string }) {
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <div className="relative">
      <div className="sv-kids grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 lg:grid-cols-6">
        {list.map((s) => (
          <Link key={s.slug} href={to.service(s.slug)} className="group text-center">
            <Bottle color={s.color} className="transition duration-500 group-hover:-translate-y-3 group-hover:rotate-[-4deg]" />
            <p className={`mt-5 ${display} text-xl leading-tight`}>{s.name}</p>
            <p className="mt-1 text-sm text-[#1b1416]/60">{s.time} · {s.price}</p>
          </Link>
        ))}
      </div>
      <div aria-hidden className="mt-6 h-3 rounded-full bg-[linear-gradient(#e9dfd4,#d6c7b8)] shadow-[0_12px_20px_-10px_rgb(27_20_22/0.4)]" />
    </div>
  );
}

/** The hygiene promise, drawn as a sealed sterilisation pouch. */
function Pouch() {
  return (
    <section className="py-24 md:py-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
        <div>
          <Heading kicker="Hygiene, sealed">
            Opened in <span className="text-[#c8102e]">front of you.</span>
          </Heading>
          <p className="sv-fade mt-6 max-w-md text-lg leading-relaxed text-[#1b1416]/70">Every guest gets a fresh, sealed tool pouch. The indicator strip turns colour only after a full autoclave cycle, so you can check it yourself.</p>
        </div>
        <div className="sv-rise relative mx-auto w-full max-w-lg rotate-[2deg] rounded-xl border-2 border-dashed border-[#1b1416]/25 bg-[linear-gradient(135deg,#f3f6f8,#e2ebf0)] p-3 shadow-[0_40px_60px_-35px_rgb(27_20_22/0.6)]">
          <div className="rounded-lg border border-white bg-white/50 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <p className={`${tag} text-[#1b1416]/60`}>Sterile · single guest</p>
              <span className="flex items-center gap-2 text-xs">
                <span className="h-3 w-12 rounded-sm bg-[linear-gradient(90deg,#3a8f5c,#2a6e45)]" /> 134 °C ✓
              </span>
            </div>
            <ul className="mt-6 space-y-3">
              {clean.map((c) => (
                <li key={c} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 rounded-full bg-[#1b1416] p-1 text-white" aria-hidden />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div aria-hidden className="mt-2 h-6 rounded-sm bg-[repeating-linear-gradient(90deg,#c8102e_0_6px,transparent_6px_12px)] opacity-40" />
        </div>
      </div>
    </section>
  );
}

function Artists() {
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <Heading kicker="The art team" className="text-center">
          Three artists, <span className="text-[#c8102e]">three signatures.</span>
        </Heading>
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {artists.map(([n, r, c, s]) => (
            <div key={n} className="sv-up text-center">
              <Bottle color={c} label={`No. ${n.split(" ")[0]}`} sub="signature shade" />
              <p className={`mt-6 ${display} text-3xl`}>{n}</p>
              <p className="text-sm text-[#1b1416]/60">{r}</p>
              <p className="mx-auto mt-4 w-fit rounded-full px-4 py-1.5 text-sm font-semibold" style={{ background: `${c}33` }}>{s}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Club() {
  return (
    <section className="bg-[#f3ebe2] py-24 md:py-32">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading kicker="Nail Club · minimum 3 months">
            Always <span className="text-[#c8102e]">done.</span>
          </Heading>
          <p className="sv-fade max-w-sm text-[#1b1416]/70">A monthly plan with sets included. Unused sessions roll over once.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((pl, i) => (
            <div key={pl.n} className={`sv-up relative overflow-hidden rounded-[2rem] p-8 ${on(pl.c)} ${i === 1 ? "md:-translate-y-6" : ""}`} style={{ background: pl.c }}>
              <Nail color="rgb(255 255 255 / 0.18)" className="absolute -top-10 -right-6 h-48 w-28 rotate-12" />
              <p className={`${tag} opacity-70`}>{i === 1 ? "Most booked" : "Plan"}</p>
              <h3 className={`mt-3 ${display} text-5xl`}>{pl.n}</h3>
              <p className="mt-6">
                <span className={`${display} text-4xl`}>{pl.pr}</span>
                <span className="opacity-70"> /month</span>
              </p>
              <ul className="mt-8 space-y-3">
                {pl.f.map((f) => (
                  <li key={f} className="flex gap-3"><Check className="size-5 shrink-0" aria-hidden />{f}</li>
                ))}
              </ul>
              <Link href={`${to.contact}#book`} className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#1b1416] transition hover:bg-[#1b1416] hover:text-white">
                Join {pl.n} <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="book" className="relative overflow-hidden bg-[#c8102e] py-24 text-white md:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-20 -bottom-24 flex rotate-[-18deg] gap-4 opacity-25">
        {["Almond", "Coffin", "Stiletto", "Square", "Oval"].map((s) => (
          <Nail key={s} shape={s} color="#fff" className="h-64 w-32" />
        ))}
      </div>
      <div className={`${wrap} relative grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <p className={`sv-fade ${tag} text-white/75`}>Book a set</p>
          <h2 className={`sv-up mt-4 ${display} text-6xl leading-[0.92] md:text-8xl`}>Your ten, your way.</h2>
          <p className="sv-fade mt-6 max-w-sm text-white/80">Send inspiration on WhatsApp after you book. Hand-painted art sets are held with a ₹500 deposit, deducted from your bill.</p>
        </div>
        <div className="sv-up rounded-[2rem] bg-[#fbf6f0] p-6 text-[#1b1416] md:p-10 lg:col-span-6 lg:col-start-7">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "WhatsApp number", type: "tel", required: true, half: true },
              { name: "set", label: "Set", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
              { name: "shape", label: "Shape", type: "select", options: Object.keys(radius), half: true },
              { name: "date", label: "Day", type: "date", required: true, half: true },
              { name: "time", label: "Time", type: "time", half: true },
              { name: "notes", label: "Colours, inspiration, anything else", type: "textarea", rows: 2 },
            ]}
            submitLabel="Request my set"
            successTitle="Set requested!"
            successMessage="We'll confirm on WhatsApp within the hour, during studio hours."
            inputClassName="w-full rounded-xl border-2 border-[#1b1416]/10 bg-white px-4 py-3 text-[#1b1416] outline-none transition focus:border-[#c8102e]"
            labelClassName="text-xs font-semibold text-[#1b1416]/70"
            buttonClassName="mt-2 w-full rounded-full bg-[#1b1416] px-6 py-4 font-semibold text-white transition hover:bg-[#c8102e]"
            successClassName={`py-10 text-center ${display} text-4xl`}
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Home ───────────────────────── */

function Home() {
  const ten = [
    { shape: "Almond", color: "#c8102e" },
    { shape: "Coffin", photo: p.s.nails },
    { shape: "Stiletto", color: "#2747d8" },
    { shape: "Square", color: "#ffb4a2" },
    { shape: "Oval", photo: p.gallery[1] },
    { shape: "Almond", color: "#ffd166" },
    { shape: "Coffin", color: "#c0c7d6" },
    { shape: "Stiletto", photo: p.gallery[2] },
    { shape: "Square", color: "#06d6a0" },
    { shape: "Oval", color: "#1b1416" },
  ];
  return (
    <Page current="home">
      <section className="relative overflow-hidden">
        <div className={`${wrap} grid items-center gap-12 pt-12 pb-10 lg:grid-cols-12 lg:pt-16`}>
          <div className="lg:col-span-7">
            <p className={`ld-up ${tag} flex items-center gap-3`}>
              <span className="size-3 rounded-full bg-[#c8102e]" /> Nail studio · Koramangala, Bengaluru
            </p>
            <h1 className={`mt-6 ${display} text-[clamp(3.8rem,10vw,10rem)] leading-[0.86]`}>
              <span className="ld-blur block">Ten tiny</span>
              <span className="ld-blur block text-[#c8102e] italic" style={d(0.12)}>canvases.</span>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#1b1416]/70" style={d(0.25)}>
              Gel, chrome, French and freehand art, done waterless with tools sealed for you alone. Pick a shade from the library or bring us a picture.
            </p>
            <div className="ld-up mt-10 flex flex-wrap gap-3" style={d(0.35)}>
              <Link href={`${to.contact}#book`} className="inline-flex items-center gap-2 rounded-full bg-[#c8102e] px-7 py-4 font-semibold text-white transition hover:bg-[#1b1416]">
                Book a set <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href={to.services} className="rounded-full border-2 border-[#1b1416] px-7 py-4 font-semibold transition hover:bg-[#1b1416] hover:text-white">Browse the library</Link>
            </div>
          </div>
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.1)}>
            <div aria-hidden className={`absolute inset-0 translate-x-5 translate-y-5 bg-[#ffb4a2] ${almond}`} />
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 36vw, 90vw" frameClassName={`relative aspect-[4/5] ${almond}`} />
            <span className="absolute -bottom-4 -left-4 rotate-[-6deg] rounded-full bg-[#1b1416] px-5 py-3 text-sm font-semibold text-white shadow-xl">3 weeks, zero chips</span>
          </div>
        </div>
        {/* Ten nails */}
        <div className={`${wrap} pb-16`}>
          <div className="flex items-end justify-between gap-2 sm:gap-4" aria-hidden>
            {ten.map((n, i) => (
              <Nail key={i} shape={n.shape} color={n.color} photo={n.photo} className="ld-up aspect-[1/1.7] flex-1" style={{ ...d(0.3 + i * 0.05), marginBottom: `${Math.abs(4.5 - i) * 6}px` }} />
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-[#1b1416] py-4 text-white" aria-hidden>
        <div className="marquee" style={{ "--speed": "40s" } as CSSProperties}>
          {[0, 1].map((k) => (
            <span key={k} className="flex shrink-0 gap-10 pr-10">
              {["Cherry lacquer", "Peach fuzz", "Cobalt night", "Milk bath", "Moon chrome", "Marigold", "Mint glaze", "Blackout"].map((c, i) => (
                <span key={c} className={`flex items-center gap-4 ${display} text-3xl`}>
                  {c} <span className="size-4 rounded-full" style={{ background: ["#c8102e", "#ffb4a2", "#2747d8", "#f7ede2", "#c0c7d6", "#ffd166", "#06d6a0", "#666"][i] }} />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="py-24 md:py-32">
        <div className={wrap}>
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="The lacquer library">
              Six sets <span className="text-[#c8102e]">on the shelf.</span>
            </Heading>
            <Link href={to.services} className="sv-fade inline-flex items-center gap-2 border-b-2 border-[#1b1416] pb-1 font-semibold">Compare every set <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <Shelf />
        </div>
      </section>

      {/* Shapes */}
      <section className="bg-[#1b1416] py-24 text-[#fbf6f0] md:py-32">
        <div className={wrap}>
          <p className={`sv-fade ${tag} text-[#ffb4a2]`}>Pick a shape</p>
          <h2 className={`sv-up mt-4 ${display} text-5xl md:text-7xl`}>Six shapes, one hand.</h2>
          <div className="sv-kids mt-16 grid grid-cols-3 gap-8 md:grid-cols-6">
            {Object.keys(radius).map((s, i) => (
              <div key={s} className="text-center">
                <Nail shape={s} color={["#c8102e", "#ffb4a2", "#2747d8", "#ffd166", "#c0c7d6", "#06d6a0"][i]} className="mx-auto aspect-[1/1.7] w-16 md:w-20" />
                <p className={`mt-5 ${display} text-2xl`}>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery strip in almond frames */}
      <section className="py-24 md:py-32">
        <div className={wrap}>
          <Heading kicker="Off the table this week" className="max-w-2xl">
            Fresh <span className="text-[#c8102e]">sets.</span>
          </Heading>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-5">
            {p.gallery.slice(0, 5).map((ph, i) => (
              <div key={i} className={`sv-up ${i % 2 ? "md:mt-16" : ""}`}>
                <Photo photo={ph} sizes="(min-width:768px) 20vw, 45vw" frameClassName={`aspect-[3/4] ${almond}`} className="transition duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Pouch />
      <Artists />
      <Club />

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {reviews.map((r) => {
            const s = services.find((x) => x.name === r.s) ?? services[0];
            return (
              <figure key={r.n} className="sv-up overflow-hidden rounded-[2rem] border-2 border-[#1b1416]/10 bg-white">
                <div className="flex h-20 items-end p-5" style={{ background: s.color }}>
                  <span className={`rounded-full bg-white px-3 py-1 text-xs font-semibold`}>{r.s}</span>
                </div>
                <blockquote className={`p-7 ${display} text-2xl leading-snug`}>“{r.q}”</blockquote>
                <figcaption className="px-7 pb-7 text-sm text-[#1b1416]/60">{r.n}</figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <Book />
    </Page>
  );
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <Page current="about">
      <Cover kicker="The studio" title="A small studio" accent="for big detail." intro="Ira Menon started Nail Society at a single table, painting florals freehand. Today there are eight tables, a sealed-tool rule and an art team that can paint almost anything at 1 cm wide." photo={p.about} />
      <section className="py-16">
        <div className={`${wrap} grid gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
          {[["8", "tables, all waterless"], ["120", "gel shades on the wheel"], ["0", "shared tools, ever"], ["3 wks", "average wear, chip-free"]].map(([n, l], i) => (
            <div key={l} className="sv-up rounded-[2rem] p-7" style={{ background: ["#ffb4a2", "#f3ebe2", "#c0c7d6", "#ffd166"][i] }}>
              <p className={`${display} text-6xl`}>{n}</p>
              <p className="mt-2 font-medium">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <Pouch />
      <Artists />
      <Book />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The library" title="Pick a bottle," accent="any bottle." intro="Six sets, each with its own page: how long it takes, how long it lasts, which shapes suit it and how to keep it glossy." />
      <section className="pb-24">
        <div className={wrap}>
          <Shelf />
        </div>
      </section>

      <section className="pb-24">
        <div className={`${wrap} space-y-5`}>
          {services.map((s, i) => (
            <Link key={s.slug} href={to.service(s.slug)} className="sv-up group grid items-center gap-6 overflow-hidden rounded-[2rem] border-2 border-[#1b1416]/10 bg-white p-4 transition hover:border-[#1b1416] md:grid-cols-[12rem_1fr_auto] md:p-5">
              <Photo photo={s.photo} sizes="192px" frameClassName={`aspect-[4/3] rounded-[1.5rem] md:aspect-square`} className="transition duration-700 group-hover:scale-105" />
              <div>
                <p className={`${tag} flex items-center gap-2 text-[#1b1416]/55`}>
                  <span className="size-3 rounded-full" style={{ background: s.color }} /> Set {String(i + 1).padStart(2, "0")} · {s.time}
                </p>
                <h3 className={`mt-2 ${display} text-4xl`}>{s.name}</h3>
                <p className="mt-2 max-w-xl text-[#1b1416]/65">{s.blurb}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                  <span className="flex items-center gap-1.5">
                    Wear
                    {[1, 2, 3, 4].map((w) => (
                      <span key={w} className={`h-2 w-6 rounded-full ${w <= s.weeks ? "" : "opacity-20"}`} style={{ background: s.color === "#f7ede2" ? "#d8c6b0" : s.color }} />
                    ))}
                    <span className="text-[#1b1416]/60">{s.weeks} wks</span>
                  </span>
                  <span className="text-[#1b1416]/30">|</span>
                  <span className="text-[#1b1416]/60">{s.shapes.join(" · ")}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 md:flex-col md:items-end">
                <span className={`${display} text-4xl`}>{s.price}</span>
                <span className="grid size-12 place-items-center rounded-full bg-[#1b1416] text-white transition group-hover:rotate-45 group-hover:bg-[#c8102e]">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className={wrap}>
          <div className="sv-up rounded-[2rem] bg-[#f3ebe2] p-8 md:p-12">
            <h2 className={`${display} text-4xl`}>Little extras</h2>
            <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
              {extras.map(([n, pr]) => (
                <li key={n} className="flex items-baseline gap-3 border-b border-[#1b1416]/10 py-4">
                  <span>{n}</span>
                  <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-[#1b1416]/30" />
                  <span className={`${display} text-xl`}>{pr}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Club />
      <Book />
    </Page>
  );
}

/* ───────────────────────── Service detail ───────────────────────── */

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`${s.time} · ${s.price} · lasts ${s.weeks} weeks`} title={s.name.split(" ")[0]} accent={s.name.split(" ").slice(1).join(" ") || "set."} intro={s.blurb} color={s.color} photo={s.photo} />

      <section className="pb-24">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="text-sm text-[#1b1416]/55">
            <Link href={to.services} className="hover:text-[#1b1416]">Library</Link> / <span className="text-[#1b1416]">{s.name}</span>
          </nav>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <div className="sv-up rounded-[2rem] bg-white p-8">
              <p className={`${tag} text-[#1b1416]/55`}>Wear</p>
              <div className="mt-6 flex items-end gap-2">
                {[1, 2, 3, 4].map((w) => (
                  <div key={w} className="flex-1 text-center">
                    <div className={`mx-auto rounded-t-full ${w <= s.weeks ? "" : "opacity-15"}`} style={{ height: `${40 + w * 16}px`, background: s.color === "#f7ede2" ? "#d8c6b0" : s.color }} />
                    <p className="mt-2 text-xs text-[#1b1416]/55">Wk {w}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="sv-up rounded-[2rem] bg-white p-8">
              <p className={`${tag} text-[#1b1416]/55`}>Suits these shapes</p>
              <div className="mt-6 flex items-end gap-3">
                {s.shapes.map((sh) => (
                  <div key={sh} className="text-center">
                    <Nail shape={sh} color={s.color} className="h-20 w-11" />
                    <p className="mt-2 text-xs">{sh}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="sv-up rounded-[2rem] p-8" style={{ background: s.color }}>
              <p className={`${tag} ${on(s.color)} opacity-70`}>Included</p>
              <ul className={`mt-5 space-y-2 ${on(s.color)}`}>
                {s.includes.map((x) => (
                  <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0" aria-hidden />{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1b1416] py-24 text-[#fbf6f0]">
        <div className={wrap}>
          <p className={`sv-fade ${tag} text-[#ffb4a2]`}>At the table</p>
          <h2 className={`sv-up mt-4 ${display} text-5xl md:text-7xl`}>Coat by coat.</h2>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st} className="sv-up">
                <Nail color={s.color} className="h-24 w-14" style={{ opacity: 0.4 + i * 0.2 }} />
                <p className={`mt-6 ${display} text-5xl text-[#ffb4a2]`}>0{i + 1}</p>
                <p className="mt-2 text-lg text-white/80">{st}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Keep it glossy">Aftercare</Heading>
            <ul className="mt-8 space-y-3">
              {s.care.map((c) => (
                <li key={c} className="sv-up flex items-center gap-4 rounded-2xl bg-white px-5 py-4">
                  <span className="size-4 shrink-0 rounded-full" style={{ background: s.color === "#f7ede2" ? "#d8c6b0" : s.color }} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Heading kicker="Asked at the table">Questions</Heading>
            <Faq
              name={`ns-${s.slug}`}
              items={s.faq}
              className="mt-8 border-t-2 border-[#1b1416]"
              itemClassName="border-b-2 border-[#1b1416]/10"
              summaryClassName={`py-5 ${display} text-2xl`}
              answerClassName="pb-6 leading-relaxed text-[#1b1416]/70"
              icon={<Plus className="size-5 text-[#c8102e]" />}
            />
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className={wrap}>
          <p className={`sv-fade mb-14 ${tag} text-[#c8102e]`}>Also on the shelf</p>
          <Shelf exclude={s.slug} />
        </div>
      </section>

      <Book preset={s.name} />
    </Page>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Koramangala 6th Block" title="Find the" accent="red door." intro="On 80 Feet Road, above the bakery, with a red door and a neon hand in the window. Walk-ins are often fine on weekdays; weekends book out." />
      <section className="pb-24">
        <div className={`${wrap} grid gap-5 md:grid-cols-3`}>
          {[
            { icon: MapPin, k: "Studio", v: info.address, href: "https://maps.google.com/?q=80+Feet+Road+Koramangala+6th+Block+Bengaluru", cta: "Directions", c: "#ffb4a2" },
            { icon: MessageCircle, k: "WhatsApp or call", v: info.phone, href: `tel:${info.phone.replace(/\s/g, "")}`, cta: "Call the studio", c: "#c0c7d6" },
            { icon: Clock, k: "Hours", v: info.hours.map(([a, b]) => `${a} ${b}`).join(" · "), href: "#book", cta: "Book a set", c: "#ffd166" },
          ].map(({ icon: Icon, k, v, href, cta, c }) => (
            <div key={k} className="sv-up rounded-[2rem] p-8" style={{ background: c }}>
              <Icon className="size-6" aria-hidden />
              <p className={`mt-6 ${tag} opacity-60`}>{k}</p>
              <p className={`mt-2 ${display} text-2xl leading-snug`}>{v}</p>
              <a href={href} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold">{cta} <ArrowRight className="size-4" aria-hidden /></a>
            </div>
          ))}
        </div>
        <div className={`${wrap} mt-10`}>
          <figure className="sv-scale overflow-hidden rounded-[2rem] border-2 border-[#1b1416]/10 bg-white">
            <svg viewBox="0 0 800 300" className="w-full" role="img" aria-label="Map: Nail Society on 80 Feet Road, Koramangala 6th Block">
              <rect width="800" height="300" fill="#f3ebe2" />
              <path d="M0 170 H800" stroke="#fff" strokeWidth="34" />
              <path d="M300 0 V300" stroke="#fff" strokeWidth="22" />
              <path d="M620 0 V300" stroke="#fff" strokeWidth="18" />
              <text x="24" y="160" className="fill-[#1b1416]/50 text-[13px] font-semibold tracking-[0.2em] uppercase">80 Feet Road</text>
              <text x="310" y="30" className="fill-[#1b1416]/50 text-[12px]">to Sony Signal</text>
              <g transform="translate(460 130)">
                <ellipse cx="0" cy="0" rx="16" ry="26" fill="#c8102e" />
                <ellipse cx="-5" cy="-8" rx="3" ry="8" fill="#fff" opacity=".5" />
              </g>
              <text x="490" y="120" className={`fill-[#1b1416] font-gloock text-[26px]`}>Nail Society</text>
              <text x="490" y="142" className="fill-[#1b1416]/60 text-[13px]">1st floor · red door</text>
            </svg>
          </figure>
        </div>
      </section>
      <Book />
    </Page>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqPage() {
  const colours = ["#ffb4a2", "#c0c7d6", "#ffd166", "#06d6a0"];
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title="Before you" accent="pick a shade." intro="Booking, wear, hygiene and Nail Club, answered. Still unsure? Message the studio on WhatsApp." />
      <section className="pb-24">
        <div className={`${wrap} grid gap-6 lg:grid-cols-2`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="sv-up rounded-[2rem] bg-white p-6 md:p-8">
              <div className="flex items-center gap-4">
                <Nail color={colours[i % 4]} className="h-12 w-7" />
                <h2 className={`${display} text-4xl`}>{k}</h2>
              </div>
              <Faq
                name="ns-faq"
                items={items}
                className="mt-6"
                itemClassName="border-b-2 border-[#1b1416]/10 last:border-0"
                summaryClassName="py-5 text-lg font-semibold"
                answerClassName="pb-5 leading-relaxed text-[#1b1416]/70"
                icon={<Plus className="size-5 text-[#c8102e]" />}
              />
            </div>
          ))}
        </div>
      </section>
      <Book />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

function Legal({ current, title, accent, sections }: { current: PageKey; title: string; accent: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} accent={accent} intro={`How ${info.legalName} handles your bookings, payments, photos and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-[1.5rem] bg-white p-6",
            tocTitle: `${tag} text-[#c8102e]`,
            tocLink: "text-sm text-[#1b1416]/65 hover:text-[#c8102e] [&>span]:font-semibold [&>span]:text-[#c8102e]",
            section: "border-t-2 border-[#1b1416]/10 py-10 first:border-0 first:pt-0",
            h2: `${display} text-4xl`,
            num: "mr-3 text-[#c8102e]",
            p: "mt-4 leading-relaxed text-[#1b1416]/75",
            ul: "mt-4 space-y-2",
            li: "flex gap-3 leading-relaxed text-[#1b1416]/75 before:mt-2 before:h-3 before:w-2 before:shrink-0 before:rounded-[999px_999px_3px_3px] before:bg-[#c8102e] before:content-['']",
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
    privacy: () => <Legal current="privacy" title="Privacy" accent="policy." sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title="Terms &" accent="conditions." sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
