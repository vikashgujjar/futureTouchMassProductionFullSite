import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { AlertCircle, ArrowRight, Clock, Droplets, Flame, MapPin, Mountain, Phone, Plus, Sparkles, Wind } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { Photo as PhotoData } from "@/types/template";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { day, dev, doshaNames, elements, faq, info, links, p, retreats, reviews, seasons, services, team, to, wings, type Service } from "./data";

/*
 * Ojas Ayurvedic Spa, the website: "The Palm-Leaf Manuscript". Therapies are inscribed on palm-leaf strips with
 * Devanagari numerals, a brass nilavilakku lamp burns in the hero, photographs sit under temple arches edged with a
 * mural border, and the tharavad is drawn as its four-winged courtyard plan. The day and the year turn as dials.
 */

const serif = "font-prata";
const kick = "text-[11px] font-semibold tracking-[0.28em] uppercase text-[#9c2f1f]";
const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const arch = "rounded-t-[999px]";
const mural = "bg-[repeating-linear-gradient(90deg,#9c2f1f_0_10px,#c98a2b_10px_20px,#3f5b3a_20px_30px,#c98a2b_30px_40px)]";
const doshaColor = ["#8fa7a0", "#c9603d", "#b48a3e"];
const elementIcons = [Sparkles, Wind, Flame, Droplets, Mountain];

/* ───────────────────────── Craft ───────────────────────── */

/** A palm-leaf manuscript strip: rounded ends, fibre lines and the two string holes. */
function Leaf({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[2.5rem] bg-[linear-gradient(180deg,#e6d1a2,#d9bd85)] px-10 py-6 text-[#2b1d12] shadow-[0_18px_30px_-20px_rgb(43_29_18/0.6),inset_0_0_0_1px_rgb(120_80_30/0.25)] md:px-16 ${className}`}>
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent_0_7px,rgb(120_80_30/0.09)_7px_8px)]" />
      <span aria-hidden className="absolute top-1/2 left-4 size-3 -translate-y-1/2 rounded-full bg-[#efe4cc] shadow-[inset_0_1px_2px_rgb(0_0_0/0.4)] md:left-6" />
      <span aria-hidden className="absolute top-1/2 right-4 size-3 -translate-y-1/2 rounded-full bg-[#efe4cc] shadow-[inset_0_1px_2px_rgb(0_0_0/0.4)] md:right-6" />
      <div className="relative">{children}</div>
    </div>
  );
}

/** The brass nilavilakku with five flickering flames. */
function Lamp({ className = "", uid = "x" }: { className?: string; uid?: string }) {
  return (
    <svg viewBox="0 0 120 200" className={className} aria-hidden>
      <defs>
        <linearGradient id={`oj-brass-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#8a5a1c" />
          <stop offset=".45" stopColor="#e7b85a" />
          <stop offset="1" stopColor="#8a5a1c" />
        </linearGradient>
        <radialGradient id={`oj-glow-${uid}`}>
          <stop offset="0" stopColor="#ffd27a" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="52" r="52" fill={`url(#oj-glow-${uid})`} className="oj-glow" />
      {[18, 39, 60, 81, 102].map((x, i) => (
        <path key={x} className="oj-flame" style={{ animationDelay: `${i * -0.37}s` }} d={`M${x} 40 C ${x + 6} 50, ${x + 5} 60, ${x} 62 C ${x - 5} 60, ${x - 6} 50, ${x} 40 Z`} fill="#ffb53d" />
      ))}
      <path d="M8 62 Q60 82 112 62 L104 70 Q60 86 16 70 Z" fill={`url(#oj-brass-${uid})`} />
      <rect x="55" y="74" width="10" height="80" fill={`url(#oj-brass-${uid})`} />
      <ellipse cx="60" cy="100" rx="14" ry="5" fill={`url(#oj-brass-${uid})`} />
      <ellipse cx="60" cy="128" rx="10" ry="4" fill={`url(#oj-brass-${uid})`} />
      <path d="M22 196 Q60 150 98 196 Z" fill={`url(#oj-brass-${uid})`} />
    </svg>
  );
}

/** A photograph under a temple arch, framed with the mural border. */
function Arch({ photo, priority, className = "", sizes = "(min-width:1024px) 40vw, 90vw" }: { photo: PhotoData; priority?: boolean; className?: string; sizes?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className={`absolute -inset-3 ${arch} ${mural} opacity-80`} />
      <div className={`absolute -inset-1.5 ${arch} bg-[#efe4cc]`} />
      <Photo photo={photo} priority={priority} sizes={sizes} frameClassName={`relative aspect-[3/4] ${arch}`} />
    </div>
  );
}

function Doshas({ v, size = "sm" }: { v: readonly number[]; size?: "sm" | "lg" }) {
  return (
    <div className="flex items-end gap-3" role="img" aria-label={`Balances: ${doshaNames.map((n, i) => `${n} ${v[i]} of 3`).join(", ")}`}>
      {doshaNames.map((n, i) => (
        <div key={n} className="text-center">
          <div className={`flex flex-col-reverse gap-1 ${size === "lg" ? "w-12" : "w-7"}`}>
            {[1, 2, 3].map((k) => (
              <span key={k} className={`${size === "lg" ? "h-4" : "h-2"} rounded-full ${k <= v[i] ? "" : "opacity-15"}`} style={{ background: doshaColor[i] }} />
            ))}
          </div>
          <p className={`mt-1.5 ${size === "lg" ? "text-xs" : "text-[10px]"} text-[#2b1d12]/60`}>{n}</p>
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light, uid }: { light?: boolean; uid: string }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Ojas Ayurvedic Spa, home">
      <Lamp className="h-10 w-6" uid={uid} />
      <span className="leading-none">
        <span className={`block ${serif} text-2xl`}>Ojas</span>
        <span className={`block text-[9px] tracking-[0.3em] uppercase ${light ? "text-[#efe4cc]/60" : "text-[#2b1d12]/55"}`}>Ayurvedic spa · Kochi</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(239_228_204/calc(0.8+var(--sh)*0.18))] backdrop-blur-md">
      <div className={`${wrap} flex h-[76px] items-center justify-between gap-6`}>
        <Logo uid="h" />
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[15px] transition ${l.key === active ? "text-[#9c2f1f]" : "hover:text-[#9c2f1f]"}`}>
              {l.label}
              {l.key === active && <span className="absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rotate-45 bg-[#9c2f1f]" />}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#consult`} className={`hidden rounded-t-full rounded-b-md bg-[#3f5b3a] px-6 pt-3 pb-2.5 text-sm text-[#efe4cc] transition hover:bg-[#9c2f1f] sm:inline-block`}>
            Meet the vaidya
          </Link>
          <Menu
            id="oj-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Flame className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-11 place-items-center rounded-t-full rounded-b-md bg-[#3f5b3a] text-[#efe4cc]"
            panelClassName="bg-[#efe4cc] p-6 text-[#2b1d12]"
            top={<Logo uid="m" />}
            closeClassName="rounded-md border border-[#2b1d12]/25 px-4 py-2 text-sm"
            linkClassName={`flex items-baseline gap-4 border-b border-[#2b1d12]/10 py-4 text-5xl ${serif} transition hover:text-[#9c2f1f]`}
            currentClassName="text-[#9c2f1f]"
            bottom={<p className="text-sm text-[#2b1d12]/60">Open every day, 7 am – 8 pm · {info.phone}</p>}
          />
        </div>
      </div>
      <div aria-hidden className={`h-1.5 ${mural} opacity-[calc(0.5+var(--sh)*0.5)]`} />
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#22301f] text-[#efe4cc]">
      <div aria-hidden className={`h-2 ${mural}`} />
      <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-[auto_1fr]`}>
        <Lamp className="h-48 w-28" uid="f" />
        <div>
          <p className={`${serif} max-w-3xl text-4xl leading-tight md:text-5xl`}>The lamp is lit at dusk, every day of the year. Come and sit by it.</p>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-[11px] tracking-[0.28em] text-[#e7b85a] uppercase">Tharavad</p>
              <p className="mt-3 text-sm leading-relaxed text-[#efe4cc]/70">{info.address}</p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.28em] text-[#e7b85a] uppercase">Hours</p>
              {info.hours.map(([a, b]) => (
                <p key={a} className="mt-3 text-sm text-[#efe4cc]/70">{a}, {b}</p>
              ))}
            </div>
            <div>
              <p className="text-[11px] tracking-[0.28em] text-[#e7b85a] uppercase">Front desk</p>
              <p className="mt-3 text-sm text-[#efe4cc]/70">
                <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="hover:text-white">{info.phone}</a>
                <br />
                <a href={`mailto:${info.email}`} className="hover:text-white">{info.email}</a>
              </p>
            </div>
            <nav aria-label="Footer">
              <p className="text-[11px] tracking-[0.28em] text-[#e7b85a] uppercase">Pages</p>
              <ul className="mt-3 grid grid-cols-2 gap-1 text-sm text-[#efe4cc]/70">
                {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <p className="mt-14 text-xs text-[#efe4cc]/45">© 2026 {info.legalName}. Ayurvedic therapies complement medical care and do not replace it.</p>
        </div>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#3f5b3a] focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

function Cover({ sk, kicker, title, intro, photo }: { sk: string; kicker: string; title: ReactNode; intro: string; photo?: PhotoData }) {
  return (
    <section className="relative">
      <div className={`${wrap} grid items-center gap-14 pt-16 pb-20 md:pt-20 ${photo ? "lg:grid-cols-12" : "text-center"}`}>
        <div className={photo ? "lg:col-span-7" : "mx-auto max-w-4xl"}>
          <p className={`ld-fade font-prata text-3xl text-[#c98a2b]`} lang="sa">{sk}</p>
          <p className={`ld-up mt-4 ${kick}`}>{kicker}</p>
          <h1 className={`ld-blur mt-6 ${serif} text-[clamp(2.8rem,7vw,6.4rem)] leading-[1.02]`} style={d(0.1)}>{title}</h1>
          <p className={`ld-up mt-8 max-w-xl text-lg leading-relaxed text-[#2b1d12]/70 ${photo ? "" : "mx-auto"}`} style={d(0.25)}>{intro}</p>
        </div>
        {photo && (
          <div className="ld-scale lg:col-span-4 lg:col-start-9" style={d(0.15)}>
            <Arch photo={photo} priority className="mx-auto max-w-sm" />
          </div>
        )}
      </div>
    </section>
  );
}

function Heading({ kicker, children, className = "" }: { kicker: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${kick}`}>{kicker}</p>
      <h2 className={`sv-up mt-4 ${serif} text-4xl leading-[1.08] md:text-6xl`}>{children}</h2>
    </div>
  );
}

/** The therapies as a bundle of palm-leaf strips. */
function Leaves({ exclude }: { exclude?: string }) {
  return (
    <div className="space-y-4">
      {services
        .filter((s) => s.slug !== exclude)
        .map((s) => (
          <Link key={s.slug} href={to.service(s.slug)} className="sv-up group block">
            <Leaf className="transition duration-500 group-hover:-translate-y-1 group-hover:rotate-[-0.6deg]">
              <div className="grid items-center gap-4 md:grid-cols-[4rem_1fr_auto_auto] md:gap-8">
                <span className={`${serif} text-4xl text-[#9c2f1f]`} aria-hidden>{dev(services.indexOf(s) + 1)}</span>
                <div>
                  <p className="flex flex-wrap items-baseline gap-3">
                    <span className={`${serif} text-3xl`}>{s.name}</span>
                    <span lang="sa" className="text-lg text-[#2b1d12]/55">{s.sk}</span>
                  </p>
                  <p className="mt-1 text-[#2b1d12]/70">{s.d}</p>
                </div>
                <div className="hidden md:block">
                  <Doshas v={s.dosha} />
                </div>
                <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-1">
                  <span className={`${serif} text-2xl`}>{s.pr}</span>
                  <span className="text-sm text-[#2b1d12]/60">{s.t}</span>
                </div>
              </div>
            </Leaf>
          </Link>
        ))}
    </div>
  );
}

/** The day at the tharavad, as the sun's arc. */
function DayArc() {
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <Heading kicker="Dinacharya · the daily rhythm" className="text-center">
          From morning yoga <br className="hidden md:block" /> to the evening lamp.
        </Heading>
        <div className="sv-scale relative mx-auto mt-16 hidden aspect-[2/1] max-w-4xl md:block">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
            <path d="M6 96 A44 88 0 0 1 94 96" fill="none" stroke="#c98a2b" strokeWidth="0.4" strokeDasharray="1 1.2" vectorEffect="non-scaling-stroke" />
            <line x1="0" y1="96" x2="100" y2="96" stroke="#2b1d12" strokeOpacity=".2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          {day.map((x, i) => (
            <div key={x.t} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x.x}%`, top: `${x.y}%` }}>
              <span className={`block size-5 rounded-full ring-4 ring-[#efe4cc] ${i === day.length - 1 ? "bg-[#9c2f1f]" : "bg-[#e7b85a]"}`} />
              <div className="absolute top-8 left-1/2 w-40 -translate-x-1/2 text-center">
                <p className="text-xs font-semibold text-[#9c2f1f]">{x.time}</p>
                <p className={`${serif} text-lg leading-tight`}>{x.t}</p>
                <p className="text-xs text-[#2b1d12]/60">{x.d}</p>
              </div>
            </div>
          ))}
        </div>
        <ol className="mt-12 space-y-4 md:hidden">
          {day.map((x) => (
            <li key={x.t} className="flex gap-4 border-b border-[#2b1d12]/10 pb-4">
              <span className="w-20 shrink-0 text-sm font-semibold text-[#9c2f1f]">{x.time}</span>
              <span>
                <span className={`${serif} block text-xl`}>{x.t}</span>
                <span className="text-sm text-[#2b1d12]/60">{x.d}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The six ritus as a wheel, each with the therapy it calls for. */
function Ritu() {
  return (
    <section className="bg-[#22301f] py-24 text-[#efe4cc] md:py-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
        <div>
          <p className="sv-fade text-[11px] font-semibold tracking-[0.28em] text-[#e7b85a] uppercase">Ritucharya · the seasons</p>
          <h2 className={`sv-up mt-4 ${serif} text-4xl leading-[1.08] md:text-6xl`}>Six seasons, six remedies.</h2>
          <p className="sv-fade mt-6 max-w-md leading-relaxed text-[#efe4cc]/70">Ayurveda divides the year into six ritus. Karkidakam, the monsoon, is the classical time for Panchakarma, when the body is most receptive to oils.</p>
        </div>
        <div className="sv-scale relative mx-auto aspect-square w-full max-w-md">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
            <circle cx="50" cy="50" r="41" fill="none" stroke="#e7b85a" strokeOpacity=".35" strokeWidth=".4" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="#e7b85a" strokeOpacity=".35" strokeWidth=".4" />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <p className={`${serif} text-3xl`}>Ritu</p>
              <p className="text-[10px] tracking-[0.2em] text-[#efe4cc]/55 uppercase">chakra</p>
            </div>
          </div>
          {seasons.map((s) => (
            <div key={s.n} className="absolute w-28 -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <span className={`mx-auto block rounded-full ring-4 ring-[#22301f] ${s.hi ? "size-6" : "size-4"}`} style={{ background: s.c }} />
              <p className={`mt-1 ${serif} text-base leading-tight ${s.hi ? "text-[#e7b85a]" : ""}`}>{s.n}</p>
              <p className="text-[10px] text-[#efe4cc]/60">{s.m} · {s.t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <Heading kicker="The hands of the house" className="text-center">
          Those who <span className="text-[#9c2f1f]">care for you.</span>
        </Heading>
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.n} className="sv-up text-center">
              <Arch photo={p.team[i]} sizes="(min-width:768px) 28vw, 80vw" className="mx-auto max-w-[17rem]" />
              <figcaption className="mt-8">
                <p className={`${serif} text-2xl`}>{m.n}</p>
                <p className="mt-1 text-sm text-[#9c2f1f]">{m.r}</p>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-[#2b1d12]/65">{m.d}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Retreats() {
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <Heading kicker="Stay in the tharavad">Residential retreats.</Heading>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {retreats.map((r, i) => (
            <div key={r.n} className={`sv-up relative overflow-hidden ${arch} border border-[#2b1d12]/15 px-8 pt-16 pb-10 text-center ${i === 1 ? "bg-[#3f5b3a] text-[#efe4cc]" : "bg-[#f6eedb]"}`}>
              <p className={`text-[11px] font-semibold tracking-[0.28em] uppercase ${i === 1 ? "text-[#e7b85a]" : "text-[#9c2f1f]"}`}>{r.d}</p>
              <h3 className={`mt-4 ${serif} text-3xl`}>{r.n}</h3>
              <p className={`mt-4 ${serif} text-4xl`}>{r.pr}</p>
              <ul className="mt-8 space-y-2 text-sm">
                {r.inc.map((x) => (
                  <li key={x} className="opacity-80">{x}</li>
                ))}
              </ul>
              <Link href={`${to.contact}#consult`} className={`mt-10 inline-flex items-center gap-2 border-b pb-1 text-sm ${i === 1 ? "border-[#e7b85a]" : "border-[#2b1d12]"}`}>
                Enquire <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-[#2b1d12]/60">{info.deposit}</p>
      </div>
    </section>
  );
}

function Consult({ preset }: { preset?: string }) {
  return (
    <section id="consult" className="relative overflow-hidden bg-[#f6eedb] py-24 md:py-32">
      <div aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${mural}`} />
      <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Nadi pariksha · 30 minutes · ₹800">Begin with the pulse.</Heading>
          <p className="sv-fade mt-6 max-w-sm leading-relaxed text-[#2b1d12]/70">Every new guest meets Dr. Lakshmi Menon first. The fee is adjusted against your first therapy. Video consultations are available before retreats.</p>
          <div className="sv-fade mt-10 space-y-3 text-sm">
            <p className="flex gap-3"><Phone className="size-4 text-[#9c2f1f]" aria-hidden /> {info.phone}</p>
            <p className="flex gap-3"><Clock className="size-4 text-[#9c2f1f]" aria-hidden /> Every day, 7 am – 8 pm</p>
          </div>
        </div>
        <div className="sv-up lg:col-span-6 lg:col-start-7">
          <Leaf className="!rounded-[2rem] !px-6 !py-8 md:!px-12 md:!py-12">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "interest", label: "Interested in", type: "select", options: [...services.map((s) => s.name), "A residential retreat", "Consultation only"], defaultValue: preset ?? "Consultation only", required: true, half: true },
                { name: "mode", label: "Consultation", type: "select", options: ["At the tharavad", "By video"], half: true },
                { name: "date", label: "Preferred date", type: "date", required: true, half: true },
                { name: "time", label: "Preferred time", type: "time", half: true },
                { name: "notes", label: "Health conditions or medicines we should know about", type: "textarea", rows: 3 },
              ]}
              submitLabel="Request a consultation"
              successTitle="Thank you."
              successMessage="Our front desk will call to confirm a time with Dr. Lakshmi Menon."
              inputClassName="w-full rounded-lg border border-[#2b1d12]/20 bg-[#f6eedb]/80 px-4 py-3 text-[#2b1d12] outline-none focus:border-[#9c2f1f]"
              labelClassName="text-xs font-semibold text-[#2b1d12]/70"
              buttonClassName="mt-2 w-full rounded-t-full rounded-b-lg bg-[#3f5b3a] px-6 py-4 text-[#efe4cc] transition hover:bg-[#9c2f1f]"
              successClassName={`py-8 text-center ${serif} text-3xl`}
            />
          </Leaf>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Home ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative">
        <div aria-hidden className="pointer-events-none absolute top-0 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(231_184_90/0.35),transparent_65%)]" />
        <div className={`${wrap} relative grid items-center gap-14 pt-12 pb-20 lg:grid-cols-12 lg:pt-16`}>
          <div className="lg:col-span-7">
            <div className="ld-fade flex items-center gap-4">
              <Lamp className="h-20 w-12" />
              <p lang="sa" className={`${serif} text-4xl text-[#c98a2b]`}>ओजस्</p>
            </div>
            <p className={`ld-up mt-6 ${kick}`}>Ayurvedic spa in a 90-year-old tharavad · Fort Kochi</p>
            <h1 className={`mt-6 ${serif} text-[clamp(3.2rem,7.6vw,7rem)] leading-[1.02]`}>
              <span className="ld-blur block">Warm oil,</span>
              <span className="ld-blur block" style={d(0.1)}>slow hands,</span>
              <span className="ld-blur block text-[#9c2f1f]" style={d(0.2)}>a still mind.</span>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#2b1d12]/70" style={d(0.3)}>
              Classical Kerala therapies, prescribed by our resident vaidya after reading your pulse, with oils cooked in our own kitchen every week.
            </p>
            <div className="ld-up mt-10 flex flex-wrap gap-4" style={d(0.4)}>
              <Link href={`${to.contact}#consult`} className="rounded-t-full rounded-b-lg bg-[#3f5b3a] px-8 pt-4 pb-3.5 text-[#efe4cc] transition hover:bg-[#9c2f1f]">Book a consultation</Link>
              <Link href={to.services} className="inline-flex items-center gap-2 px-2 py-4 underline decoration-[#c98a2b] decoration-2 underline-offset-8">Read the therapies <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-5" style={d(0.15)}>
            <Arch photo={p.hero} priority className="mx-auto max-w-md" />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className={wrap}>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="The manuscript of therapies">Five rituals, inscribed.</Heading>
            <div className="sv-fade flex items-center gap-4 text-xs text-[#2b1d12]/60">
              {doshaNames.map((n, i) => (
                <span key={n} className="flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: doshaColor[i] }} />{n}</span>
              ))}
              <span>· how strongly each therapy balances</span>
            </div>
          </div>
          <Leaves />
        </div>
      </section>

      {/* Five elements */}
      <section className="bg-[#22301f] py-24 text-[#efe4cc] md:py-32">
        <div className={wrap}>
          <p className="sv-fade text-[11px] font-semibold tracking-[0.28em] text-[#e7b85a] uppercase">Pancha mahabhuta · our five promises</p>
          <h2 className={`sv-up mt-4 max-w-3xl ${serif} text-4xl leading-[1.08] md:text-6xl`}>Built on the five elements.</h2>
          <div className="sv-kids mt-16 grid gap-px overflow-hidden rounded-2xl bg-[#efe4cc]/15 sm:grid-cols-2 lg:grid-cols-5">
            {elements.map((e, i) => {
              const Icon = elementIcons[i];
              return (
                <div key={e.n} className="bg-[#22301f] p-7">
                  <Icon className="size-7 text-[#e7b85a]" aria-hidden />
                  <p className="mt-6 text-xs tracking-[0.2em] text-[#efe4cc]/55 uppercase">{e.n} · {e.sk}</p>
                  <h3 className={`mt-2 ${serif} text-2xl leading-tight`}>{e.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#efe4cc]/70">{e.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <DayArc />
      <Ritu />
      <Retreats />
      <Team />

      <section className="pb-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {reviews.map((r) => (
            <figure key={r.n} className="sv-up">
              <Leaf className="!rounded-[2rem] h-full !px-10 !py-10">
                <blockquote className={`${serif} text-xl leading-relaxed`}>“{r.q}”</blockquote>
                <figcaption className="mt-6 text-sm text-[#9c2f1f]">{r.n} · {r.s}</figcaption>
              </Leaf>
            </figure>
          ))}
        </div>
      </section>

      <Consult />
    </Page>
  );
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <Page current="about">
      <Cover sk="तरवाड्" kicker="The tharavad" title={<>A family house, <span className="text-[#9c2f1f]">ninety years old.</span></>} intro="Ojas lives in a restored Kerala tharavad on Princess Street: laterite walls, lime plaster, teak ceilings and a courtyard open to the rain." photo={p.about} />

      <section className="py-24">
        <div className={wrap}>
          <Heading kicker="Nalukettu · the four-winged house" className="text-center">Everything turns around the courtyard.</Heading>
          <div className="sv-scale mx-auto mt-14 grid max-w-4xl gap-3 md:grid-cols-3 md:grid-rows-3">
            {([null, wings[0], null, wings[3], "court", wings[1], null, wings[2], null] as (null | "court" | (typeof wings)[number])[]).map((w, i) =>
              w === null ? (
                <div key={i} aria-hidden className={`hidden rounded-xl md:block ${mural} opacity-25`} />
              ) : w === "court" ? (
                <div key={i} className="relative overflow-hidden rounded-xl">
                  <Photo photo={p.gallery[0]} sizes="300px" frameClassName="aspect-square" />
                  <div className="absolute inset-0 grid place-items-center bg-[#22301f]/45 text-center text-[#efe4cc]">
                    <div>
                      <p className={`${serif} text-2xl`}>Nadumuttam</p>
                      <p className="text-xs opacity-80">the open courtyard</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={i} className="flex flex-col justify-center rounded-xl border border-[#2b1d12]/15 bg-[#f6eedb] p-5">
                  <p className={kick}>{w.n}</p>
                  <p className={`mt-2 ${serif} text-xl`}>{w.t}</p>
                  <p className="mt-1 text-sm text-[#2b1d12]/65">{w.d}</p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <DayArc />
      <Team />
      <Consult />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  return (
    <Page current="services">
      <Cover sk="चिकित्सा" kicker="Therapies" title={<>Read before <span className="text-[#9c2f1f]">you rest.</span></>} intro="Four day therapies and one residential programme. Each is prescribed after a pulse consultation, so the oils and pressure are chosen for you." />
      <section className="pb-24">
        <div className={wrap}>
          <Leaves />
        </div>
      </section>

      <section className="pb-24">
        <div className={wrap}>
          <div className="sv-up overflow-x-auto rounded-2xl border border-[#2b1d12]/15 bg-[#f6eedb]">
            <table className="w-full min-w-[720px] text-left">
              <caption className="sr-only">Therapies compared by course, oil and doshas balanced</caption>
              <thead>
                <tr className="border-b border-[#2b1d12]/15">
                  {["Therapy", "Course", "Oil or medium", "Balances"].map((h) => (
                    <th key={h} scope="col" className={`px-6 py-4 ${kick}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug} className="border-b border-[#2b1d12]/10 last:border-0">
                    <th scope="row" className="px-6 py-5 font-normal">
                      <Link href={to.service(s.slug)} className={`${serif} text-xl hover:text-[#9c2f1f]`}>{s.name}</Link>
                    </th>
                    <td className="px-6 py-5 text-sm text-[#2b1d12]/70">{s.course}</td>
                    <td className="px-6 py-5 text-sm text-[#2b1d12]/70">{s.oil}</td>
                    <td className="px-6 py-5"><Doshas v={s.dosha} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Ritu />
      <Retreats />
      <Consult />
    </Page>
  );
}

/* ───────────────────────── Service detail ───────────────────────── */

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover sk={s.sk} kicker={`${s.t} · ${s.pr} · ${s.course}`} title={s.name} intro={s.d} photo={s.photo} />

      <section className="pb-24">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="text-sm text-[#2b1d12]/55">
            <Link href={to.services} className="hover:text-[#9c2f1f]">Therapies</Link> / <span className="text-[#2b1d12]">{s.name}</span>
          </nav>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="sv-up rounded-2xl border border-[#2b1d12]/15 bg-[#f6eedb] p-7">
              <p className={kick}>Balances</p>
              <div className="mt-6"><Doshas v={s.dosha} size="lg" /></div>
            </div>
            <div className="sv-up rounded-2xl border border-[#2b1d12]/15 bg-[#f6eedb] p-7">
              <p className={kick}>Oil or medium</p>
              <p className={`mt-4 ${serif} text-2xl leading-snug`}>{s.oil}</p>
            </div>
            <div className="sv-up rounded-2xl bg-[#3f5b3a] p-7 text-[#efe4cc]">
              <p className="text-[11px] font-semibold tracking-[0.28em] text-[#e7b85a] uppercase">From the oil kitchen</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.herbs.map((h) => (
                  <li key={h} className="rounded-full border border-[#efe4cc]/30 px-3 py-1.5 text-sm">{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className={wrap}>
          <Heading kicker="On the droni" className="mb-12">What happens, step by step.</Heading>
          <ol className="space-y-4">
            {s.steps.map(([t, b], i) => (
              <li key={t} className="sv-up">
                <Leaf>
                  <div className="grid gap-2 md:grid-cols-[4rem_14rem_1fr] md:items-baseline md:gap-8">
                    <span className={`${serif} text-4xl text-[#9c2f1f]`} aria-hidden>{dev(i + 1)}</span>
                    <span className={`${serif} text-2xl`}>{t}</span>
                    <span className="text-[#2b1d12]/75">{b}</span>
                  </div>
                </Leaf>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-2`}>
          {[["Before you come", s.before], ["Afterwards", s.after]].map(([t, list]) => (
            <div key={t as string} className="sv-up rounded-2xl border border-[#2b1d12]/15 bg-[#f6eedb] p-8">
              <h2 className={`${serif} text-3xl`}>{t as string}</h2>
              <ul className="mt-6 space-y-3">
                {(list as string[]).map((x) => (
                  <li key={x} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rotate-45 bg-[#9c2f1f]" />{x}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="sv-up flex gap-3 rounded-2xl border border-[#9c2f1f]/30 bg-[#9c2f1f]/5 p-6 text-[#2b1d12]/80 md:col-span-2">
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-[#9c2f1f]" aria-hidden /> {s.avoid}
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <Heading kicker="Asked in the courtyard" className="lg:col-span-4">Questions.</Heading>
          <Faq
            name={`oj-${s.slug}`}
            items={s.faq}
            className="border-t border-[#2b1d12]/20 lg:col-span-7 lg:col-start-6"
            itemClassName="border-b border-[#2b1d12]/15"
            summaryClassName={`py-6 ${serif} text-xl`}
            answerClassName="pb-6 leading-relaxed text-[#2b1d12]/70"
            icon={<Plus className="size-5 text-[#9c2f1f]" />}
          />
        </div>
      </section>

      <section className="pb-24">
        <div className={wrap}>
          <p className={`sv-fade mb-8 ${kick}`}>Other leaves of the manuscript</p>
          <Leaves exclude={s.slug} />
        </div>
      </section>

      <Consult preset={s.name} />
    </Page>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover sk="स्वागतम्" kicker="Princess Street · Fort Kochi" title={<>The gate with <span className="text-[#9c2f1f]">the brass lamp.</span></>} intro="Three minutes' walk from Fort Kochi beach. Taxis and autos can drop you at the gate; the lamp by the door is lit from dusk." />
      <section className="pb-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[
            { icon: MapPin, k: "Tharavad", v: info.address, href: "https://maps.google.com/?q=Princess+Street+Fort+Kochi", cta: "Directions" },
            { icon: Phone, k: "Front desk", v: info.phone, href: `tel:${info.phone.replace(/\s/g, "")}`, cta: "Call us" },
            { icon: Clock, k: "Open", v: "Every day, 7:00 am – 8:00 pm", href: "#consult", cta: "Book a consultation" },
          ].map(({ icon: Icon, k, v, href, cta }) => (
            <div key={k} className={`sv-up ${arch} border border-[#2b1d12]/15 bg-[#f6eedb] px-8 pt-14 pb-10 text-center`}>
              <Icon className="mx-auto size-7 text-[#9c2f1f]" aria-hidden />
              <p className={`mt-6 ${kick}`}>{k}</p>
              <p className={`mt-3 ${serif} text-xl leading-snug`}>{v}</p>
              <a href={href} className="mt-6 inline-flex items-center gap-2 border-b border-[#2b1d12] pb-1 text-sm">{cta} <ArrowRight className="size-4" aria-hidden /></a>
            </div>
          ))}
        </div>
        <div className={`${wrap} mt-12`}>
          <figure className="sv-scale overflow-hidden rounded-2xl border border-[#2b1d12]/15">
            <svg viewBox="0 0 800 340" className="w-full bg-[#f6eedb]" role="img" aria-label="Map: Ojas on Princess Street, Fort Kochi, a short walk from the beach">
              <path d="M0 0 H180 C 150 120, 170 230, 120 340 H0 Z" fill="#8fa7a0" opacity=".45" />
              <text x="30" y="180" className="fill-[#22301f] text-[14px] tracking-[0.2em] uppercase">Arabian Sea</text>
              <path d="M200 60 H800" stroke="#fff" strokeWidth="18" />
              <path d="M200 200 H800" stroke="#fff" strokeWidth="26" />
              <path d="M420 0 V340" stroke="#fff" strokeWidth="18" />
              <text x="460" y="190" className="fill-[#2b1d12]/60 text-[13px] tracking-[0.2em] uppercase">Princess Street</text>
              <text x="220" y="50" className="fill-[#2b1d12]/50 text-[12px]">to the beach, 3 min</text>
              <g transform="translate(600 245)">
                <circle r="30" fill="#e7b85a" opacity=".3" className="animate-pulse" />
                <path d="M0 -14 C 6 -6, 6 4, 0 6 C -6 4, -6 -6, 0 -14 Z" fill="#ffb53d" />
                <rect x="-8" y="6" width="16" height="4" fill="#8a5a1c" />
              </g>
              <text x="640" y="250" className="fill-[#2b1d12] font-prata text-[22px]">Ojas</text>
            </svg>
          </figure>
        </div>
      </section>
      <Consult />
    </Page>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqPage() {
  return (
    <Page current="faq">
      <Cover sk="प्रश्नाः" kicker="Questions" title={<>Before your <span className="text-[#9c2f1f]">first oiling.</span></>} intro="Consultations, therapies, retreats and visiting the tharavad. Anything else, the front desk is happy to help." />
      <section className="pb-24">
        <div className={`${wrap} space-y-6`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k} className="sv-up grid gap-6 rounded-2xl border border-[#2b1d12]/15 bg-[#f6eedb] p-6 md:grid-cols-[16rem_1fr] md:p-10">
              <div>
                <span className={`${serif} text-5xl text-[#c98a2b]`} aria-hidden>{dev(i + 1)}</span>
                <h2 className={`mt-2 ${serif} text-3xl`}>{k}</h2>
              </div>
              <Faq
                name="oj-faq"
                items={items}
                itemClassName="border-b border-[#2b1d12]/15 last:border-0"
                summaryClassName={`py-5 ${serif} text-xl`}
                answerClassName="pb-5 leading-relaxed text-[#2b1d12]/70"
                icon={<Plus className="size-5 text-[#9c2f1f]" />}
              />
            </div>
          ))}
        </div>
      </section>
      <Consult />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

function Legal({ current, sk, title, sections }: { current: PageKey; sk: string; title: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover sk={sk} kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your consultations, health information, bookings and payments.`} />
      <section className={`${wrap} pb-24`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-2xl border border-[#2b1d12]/15 bg-[#f6eedb] p-6",
            tocTitle: kick,
            tocLink: "text-sm text-[#2b1d12]/65 hover:text-[#9c2f1f] [&>span]:text-[#c98a2b]",
            section: "border-t border-[#2b1d12]/15 py-10 first:border-0 first:pt-0",
            h2: `${serif} text-3xl`,
            num: "mr-3 text-[#c98a2b]",
            p: "mt-4 leading-relaxed text-[#2b1d12]/75",
            ul: "mt-4 space-y-2",
            li: "flex gap-3 leading-relaxed text-[#2b1d12]/75 before:mt-2.5 before:size-1.5 before:shrink-0 before:rotate-45 before:bg-[#9c2f1f] before:content-['']",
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
    privacy: () => <Legal current="privacy" sk="गोपनीयता" title="Privacy policy" sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" sk="नियमाः" title="Terms & conditions" sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
