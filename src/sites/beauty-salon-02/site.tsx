import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Clock, Leaf, Mail, MapPin, MessageCircle, Phone, Plus, Sprout, Sun } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { addOns, growth, info, latin, leaveOut, links, p, questions, reviews, services, team, to, type Service } from "./data";

/*
 * Bloom & Bare, the website: "The Night Herbarium". Deep forest green and cream paper, every service a pressed
 * botanical plate with a taped specimen label, oval photographs, stems that grow as you scroll.
 * (Its landing page is the pale sage "Soft Botanical" studio; the website is its after-dark counterpart.)
 */

const blush = "text-[#e8a593]";
const rust = "text-[#a85a45]";
const label = "text-[11px] font-medium tracking-[0.28em] uppercase";
const wrap = "mx-auto max-w-[1360px] px-6 md:px-10";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const roman = (i: number) => ["I", "II", "III", "IV", "V", "VI"][i];

/* ───────────────────────── Drawings ───────────────────────── */

/** A pressed sprig: a stem with paired leaves, drawn in one stroke colour. */
function Sprig({ className = "", leaves = 5 }: { className?: string; leaves?: number }) {
  return (
    <svg viewBox="0 0 80 240" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <path d="M40 236 C 38 170, 44 110, 40 8" strokeLinecap="round" />
      {Array.from({ length: leaves }, (_, i) => {
        const y = 200 - i * 38;
        const s = 1 - i * 0.12;
        return (
          <g key={i}>
            <path d={`M40 ${y} C ${40 - 30 * s} ${y - 6}, ${40 - 34 * s} ${y - 30 * s}, ${40 - 4} ${y - 26 * s} Z`} fill="currentColor" fillOpacity="0.14" />
            <path d={`M40 ${y - 10} C ${40 + 30 * s} ${y - 16}, ${40 + 34 * s} ${y - 40 * s}, ${40 + 4} ${y - 36 * s} Z`} fill="currentColor" fillOpacity="0.14" />
          </g>
        );
      })}
      <circle cx="40" cy="10" r="6" fill="currentColor" fillOpacity="0.3" />
    </svg>
  );
}

/** Washi tape holding a label to the page. */
const Tape = ({ className = "" }: { className?: string }) => (
  <span aria-hidden className={`absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-4deg] bg-[#e8a593]/55 mix-blend-multiply ${className}`} />
);

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 font-fraunces text-2xl tracking-tight ${light ? "text-[#f1ead9]" : ""}`}>
      <Leaf className={`size-5 ${light ? blush : rust}`} aria-hidden />
      Bloom <em className="font-light">&amp;</em> Bare
    </span>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(29_42_31/calc(0.55+var(--sh)*0.4))] text-[#f1ead9] backdrop-blur-xl">
      <div className={`${wrap} flex h-[4.5rem] items-center justify-between gap-6`}>
        <Link href={to.home} aria-label="Bloom & Bare, home">
          <Logo light />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-[#f1ead9]/15 p-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              aria-current={l.key === active ? "page" : undefined}
              className={`rounded-full px-5 py-2 text-sm transition ${l.key === active ? "bg-[#f1ead9] text-[#1d2a1f]" : "text-[#f1ead9]/80 hover:text-[#f1ead9]"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href={`${to.contact}#book`} className="hidden rounded-full bg-[#e8a593] px-6 py-2.5 text-sm font-medium text-[#1d2a1f] transition hover:bg-[#f1ead9] sm:inline-block">
            Book a ritual
          </Link>
          <Menu
            id="bb-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Sprout className="size-5" aria-hidden />}
            buttonClassName="lg:hidden grid size-11 place-items-center rounded-full border border-[#f1ead9]/25"
            panelClassName="bg-[#1d2a1f] p-6 text-[#f1ead9]"
            top={<Logo light />}
            closeClassName="rounded-full border border-[#f1ead9]/25 px-4 py-2 text-sm"
            linkClassName="flex items-baseline gap-4 py-3 font-fraunces text-5xl transition hover:text-[#e8a593]"
            currentClassName="italic text-[#e8a593]"
            bottom={
              <p className="text-sm leading-relaxed text-[#f1ead9]/65">
                {info.address}
                <br />
                {info.phone}
              </p>
            }
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1d2a1f] text-[#f1ead9]">
      <Sprig className="pointer-events-none absolute -right-6 bottom-0 h-[26rem] text-[#a9b89a]/30" leaves={6} />
      <div className={`${wrap} relative pt-20 pb-10`}>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs leading-relaxed text-[#f1ead9]/65">
              A slow, plant-led beauty studio on 12th Main, Indiranagar. Nothing rushed, nothing we wouldn&apos;t put on our own skin.
            </p>
          </div>
          <div>
            <p className={`${label} ${blush}`}>Find us</p>
            <p className="mt-5 text-sm leading-relaxed text-[#f1ead9]/75">{info.address}</p>
          </div>
          <div>
            <p className={`${label} ${blush}`}>Open</p>
            <dl className="mt-5 space-y-2 text-sm text-[#f1ead9]/75">
              {info.hours.map(([a, b]) => (
                <div key={a}>
                  <dt>{a}</dt>
                  <dd className="text-[#f1ead9]">{b}</dd>
                </div>
              ))}
            </dl>
          </div>
          <nav aria-label="Footer">
            <p className={`${label} ${blush}`}>Wander</p>
            <ul className="mt-5 space-y-2 text-sm text-[#f1ead9]/75">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#e8a593]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p aria-hidden className="sv-up mt-20 font-fraunces text-[17vw] leading-[0.8] font-light tracking-[-0.04em] text-[#f1ead9]/90 italic lg:text-[13rem]">
          bloom<span className={blush}>.</span>
        </p>
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-[#f1ead9]/15 pt-6 text-xs text-[#f1ead9]/50">
          <p>© 2026 {info.legalName}</p>
          <p>
            <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="hover:text-[#e8a593]">{info.phone}</a> · <a href={`mailto:${info.email}`} className="hover:text-[#e8a593]">{info.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#e8a593] focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

/** Inner-page title on the dark garden: plate number, a sprig, the title and an optional oval photograph. */
function Cover({ plate, title, italic, intro, photo, children }: { plate: string; title: string; italic: string; intro: string; photo?: PhotoData; children?: ReactNode }) {
  return (
    <section className="relative -mt-[4.5rem] overflow-hidden bg-[#1d2a1f] pt-[4.5rem] text-[#f1ead9]">
      <Sprig className="ld-fade pointer-events-none absolute top-24 -left-4 h-80 text-[#a9b89a]/25 md:left-6" />
      <div className={`${wrap} relative grid items-end gap-12 pt-16 pb-20 md:pt-24 lg:grid-cols-12`}>
        <div className={photo ? "lg:col-span-7" : "lg:col-span-10"}>
          <p className={`ld-fade ${label} ${blush}`}>{plate}</p>
          <h1 className="mt-6 font-fraunces text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] font-light tracking-[-0.03em]">
            <span className="ld-blur block">{title}</span>
            <em className={`ld-blur block ${blush}`} style={d(0.12)}>{italic}</em>
          </h1>
          <p className="ld-up mt-8 max-w-xl text-lg leading-relaxed text-[#f1ead9]/70" style={d(0.25)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.15)}>
            <Photo photo={photo} priority sizes="(min-width:1024px) 32vw, 90vw" frameClassName="aspect-[4/5] rounded-[999px]" />
            <span className="absolute -inset-3 rounded-[999px] border border-[#f1ead9]/25" aria-hidden />
          </div>
        )}
      </div>
    </section>
  );
}

function Heading({ kicker, children, className = "", light = false }: { kicker: string; children: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${label} ${light ? blush : rust}`}>{kicker}</p>
      <h2 className="sv-up mt-4 font-fraunces text-5xl leading-[0.98] font-light tracking-[-0.025em] md:text-6xl">{children}</h2>
    </div>
  );
}

/** A specimen label: botanical name, common name and what it does, taped to the page. */
function Specimen({ name, use, i = 0 }: { name: string; use: string; i?: number }) {
  return (
    <div className={`sv-up relative bg-[#fbf7ee] p-6 pt-8 shadow-[0_18px_40px_-24px_rgb(29_42_31/0.5)] ${i % 2 ? "rotate-[1.5deg]" : "rotate-[-1.2deg]"}`}>
      <Tape />
      <p className={`text-[10px] tracking-[0.25em] uppercase ${rust}`}>Specimen № {String(i + 1).padStart(2, "0")}</p>
      <p className="mt-3 font-fraunces text-2xl">{name}</p>
      <p className="font-fraunces text-sm text-[#1d2a1f]/55 italic">{latin[name] ?? ""}</p>
      <p className="mt-4 border-t border-dashed border-[#1d2a1f]/20 pt-4 text-sm leading-relaxed text-[#1d2a1f]/70">{use}</p>
    </div>
  );
}

function Booking({ preset, title = "Make a little time", italic = "for yourself." }: { preset?: string; title?: string; italic?: string }) {
  return (
    <section id="book" className="relative overflow-hidden bg-[#2a3a2b] py-24 text-[#f1ead9] md:py-32">
      <Sprig className="pointer-events-none absolute -top-10 right-[8%] h-[30rem] rotate-12 text-[#e8a593]/20" leaves={6} />
      <div className={`${wrap} relative grid gap-14 lg:grid-cols-2`}>
        <div>
          <Heading kicker="Book a ritual" light>
            {title} <em className={blush}>{italic}</em>
          </Heading>
          <p className="sv-fade mt-6 max-w-md leading-relaxed text-[#f1ead9]/70">
            Tell us what you&apos;d like and when. We confirm every booking on WhatsApp within the hour, and never take a deposit for a ritual.
          </p>
          <div className="sv-fade mt-10 flex flex-wrap gap-3">
            <a href={`https://wa.me/${info.phone.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-[#f1ead9]/25 px-5 py-3 text-sm hover:bg-[#f1ead9]/10">
              <MessageCircle className="size-4" aria-hidden /> WhatsApp us
            </a>
            <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-[#f1ead9]/25 px-5 py-3 text-sm hover:bg-[#f1ead9]/10">
              <Phone className="size-4" aria-hidden /> {info.phone}
            </a>
          </div>
        </div>
        <div className="sv-up rounded-[2rem] bg-[#f1ead9] p-7 text-[#1d2a1f] md:p-10">
          <ContactForm
            fields={[
              { name: "name", label: "Your name", type: "text", required: true, half: true },
              { name: "phone", label: "WhatsApp number", type: "tel", required: true, half: true },
              { name: "ritual", label: "Ritual", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true, half: true },
              { name: "date", label: "Preferred day", type: "date", required: true, half: true },
              { name: "notes", label: "Allergies or anything we should know", type: "textarea", rows: 3 },
            ]}
            submitLabel="Request this ritual"
            successTitle="Planted. We'll message you soon."
            successMessage="Expect a WhatsApp from the studio within the hour to confirm your time."
            inputClassName="w-full rounded-2xl border border-[#1d2a1f]/15 bg-[#fbf7ee] px-4 py-3 outline-none transition focus:border-[#a85a45]"
            labelClassName="text-xs font-medium tracking-[0.12em] text-[#1d2a1f]/70 uppercase"
            buttonClassName="mt-2 w-full rounded-full bg-[#1d2a1f] px-8 py-4 font-medium text-[#f1ead9] transition hover:bg-[#a85a45]"
            successClassName="py-8 text-center font-fraunces text-2xl"
          />
        </div>
      </div>
    </section>
  );
}

/** A ritual as a pressed botanical plate. */
function Plate({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className="group relative block bg-[#fbf7ee] p-5 pb-7 shadow-[0_30px_60px_-40px_rgb(29_42_31/0.6)] transition duration-500 hover:-translate-y-2">
      <div className="flex items-baseline justify-between text-[10px] tracking-[0.25em] uppercase">
        <span className={rust}>Plate {roman(i)}</span>
        <span className="text-[#1d2a1f]/45">{s.duration}</span>
      </div>
      <div className="relative mx-auto mt-5 w-[78%]">
        <Photo photo={s.photo} sizes="(min-width:1024px) 20vw, 60vw" frameClassName="aspect-[3/4] rounded-[999px]" className="transition-transform duration-[1.2s] group-hover:scale-110" />
        <Sprig className="absolute -right-8 -bottom-6 h-28 rotate-[20deg] text-[#a85a45]/60" leaves={3} />
      </div>
      <h3 className="mt-7 text-center font-fraunces text-3xl leading-tight">{s.name}</h3>
      <p className="mt-1 text-center font-fraunces text-sm text-[#1d2a1f]/55 italic">{s.ingredients.map(([n]) => n).join(" · ")}</p>
      <div className="mt-6 flex items-center justify-between border-t border-dashed border-[#1d2a1f]/25 pt-4">
        <span className="font-fraunces text-xl">{s.price}</span>
        <span className="inline-flex items-center gap-1 text-sm text-[#a85a45]">
          The ritual <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

function LeaveOut() {
  return (
    <section className="py-24 md:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <Heading kicker="What we leave out" className="lg:col-span-4">
          The shortest <em className={rust}>ingredient list</em> in town.
        </Heading>
        <ul className="flex flex-wrap gap-x-8 gap-y-3 lg:col-span-8">
          {leaveOut.map((x, i) => (
            <li key={x} className="sv-up relative font-fraunces text-4xl font-light text-[#1d2a1f]/80 md:text-6xl" style={d(i * 0.03)}>
              {x}
              <span aria-hidden className="sv-clip-x absolute top-[55%] right-0 left-0 h-[3px] -rotate-2 bg-[#a85a45]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="bg-[#e7e0cc] py-24 md:py-32">
      <div className={wrap}>
        <Heading kicker="Seven of us">
          The hands <em className={rust}>behind the rituals.</em>
        </Heading>
        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.name} className={`sv-up text-center ${i === 1 ? "md:mt-16" : ""}`}>
              <div className="relative mx-auto w-[80%]">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.name}`} sizes="(min-width:768px) 26vw, 80vw" frameClassName="aspect-[3/4] rounded-[999px]" />
                <span className="absolute inset-0 -m-3 rounded-[999px] border border-[#1d2a1f]/20" aria-hidden />
              </div>
              <figcaption className="mt-8">
                <p className="font-fraunces text-3xl">{m.name}</p>
                <p className={`mt-1 text-xs tracking-[0.2em] uppercase ${rust}`}>{m.role}</p>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-[#1d2a1f]/65">{m.bio}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Home ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      {/* Night garden */}
      <section className="relative -mt-[4.5rem] overflow-hidden bg-[#1d2a1f] pt-[4.5rem] text-[#f1ead9]">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgb(232_165_147/0.18),transparent_70%)]" />
        <div className={`${wrap} relative pt-14 pb-24 text-center md:pt-20`}>
          <p className={`ld-fade ${label} ${blush}`}>Indiranagar · Since 2016 · Plant-led</p>
          <h1 className="mx-auto mt-8 max-w-6xl font-fraunces text-[clamp(3.2rem,9vw,9rem)] leading-[0.9] font-light tracking-[-0.035em]">
            <span className="ld-blur block">Slow beauty,</span>
            <span className="ld-blur flex items-center justify-center gap-[0.2em]" style={d(0.15)}>
              <em className={blush}>grown</em>
              <span className="relative inline-block h-[0.82em] w-[1.6em] overflow-hidden rounded-[999px] align-middle">
                <Photo photo={p.hero} alt="" priority sizes="240px" frameClassName="absolute inset-0" />
              </span>
              <span>not</span>
            </span>
            <span className="ld-blur block" style={d(0.3)}>made.</span>
          </h1>
          <p className="ld-up mx-auto mt-10 max-w-lg text-lg leading-relaxed text-[#f1ead9]/70" style={d(0.45)}>
            Dry cuts, plant-gloss colour, clean facials and warm-oil massage in two quiet rooms under a skylight.
          </p>
          <div className="ld-up mt-10 flex flex-wrap justify-center gap-4" style={d(0.55)}>
            <Link href={to.services} className="rounded-full bg-[#e8a593] px-8 py-4 font-medium text-[#1d2a1f] transition hover:bg-[#f1ead9]">
              Explore the rituals
            </Link>
            <Link href={to.about} className="rounded-full border border-[#f1ead9]/25 px-8 py-4 transition hover:bg-[#f1ead9]/10">
              Our story
            </Link>
          </div>
        </div>
        {/* Floating specimen labels */}
        <div aria-hidden className="pointer-events-none absolute inset-0 max-lg:hidden">
          {[
            ["Hibiscus", "for the rinse", "top-[30%] left-[5%] rotate-[-8deg]", 0.6],
            ["Aloe vera", "from the terrace", "top-[62%] left-[10%] rotate-[5deg]", 0.75],
            ["Rose otto", "for the massage", "top-[28%] right-[6%] rotate-[7deg]", 0.7],
            ["Kashmiri saffron", "for the mask", "top-[64%] right-[9%] rotate-[-4deg]", 0.85],
          ].map(([n, u, c, dl]) => (
            <div key={n as string} className={`ld-up absolute ${c}`} style={d(dl as number)}>
              <div className="relative bg-[#fbf7ee] px-5 py-4 text-left text-[#1d2a1f] shadow-2xl">
                <Tape />
                <p className="font-fraunces text-lg">{n}</p>
                <p className="font-fraunces text-xs text-[#1d2a1f]/55 italic">{latin[n as string]}</p>
                <p className={`mt-1 text-[10px] tracking-[0.2em] uppercase ${rust}`}>{u}</p>
              </div>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="relative block h-12 w-full text-[#f1ead9] md:h-20" aria-hidden>
          <path d="M0 80 C 240 10, 480 10, 720 40 C 960 70, 1200 70, 1440 20 L1440 80 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Plates */}
      <section className="py-24 md:py-32">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="The herbarium">
              Four rituals, <em className={rust}>pressed and labelled.</em>
            </Heading>
            <Link href={to.services} className="sv-fade inline-flex items-center gap-2 text-sm font-medium text-[#a85a45] hover:underline">
              Every ritual &amp; price <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="sv-kids mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <div key={s.slug} className={i % 2 ? "lg:mt-14" : ""}>
                <Plate s={s} i={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Chooser />
      <LeaveOut />

      {/* Growth rings */}
      <section className="bg-[#1d2a1f] py-24 text-[#f1ead9] md:py-32">
        <div className={`${wrap} grid items-center gap-16 lg:grid-cols-2`}>
          <div className="sv-scale relative mx-auto aspect-square w-full max-w-[520px]">
            {growth.map(([year], i) => {
              const size = 100 - i * 18;
              return (
                <div key={year} className="absolute top-1/2 left-1/2 rounded-full border border-[#a9b89a]/40" style={{ width: `${size}%`, height: `${size * 0.94}%`, translate: "-50% -50%", rotate: `${i * 52}deg` }}>
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#1d2a1f] px-2 font-fraunces text-sm text-[#e8a593]" style={{ rotate: `${-i * 52}deg` }}>
                    {year}
                  </span>
                </div>
              );
            })}
            <div className="absolute top-1/2 left-1/2 size-[18%] -translate-1/2 overflow-hidden rounded-full">
              <Photo photo={p.about} alt="" sizes="120px" frameClassName="absolute inset-0" />
            </div>
          </div>
          <div>
            <Heading kicker="Growth rings" light>
              From a balcony <em className={blush}>to two rooms.</em>
            </Heading>
            <ol className="mt-10 space-y-6">
              {growth.map(([year, title, body]) => (
                <li key={year} className="sv-up grid grid-cols-[4.5rem_1fr] gap-4 border-t border-[#f1ead9]/15 pt-5">
                  <span className={`font-fraunces text-2xl ${blush}`}>{year}</span>
                  <div>
                    <p className="font-fraunces text-xl">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#f1ead9]/65">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Reviews as pressed notes */}
      <section className="py-24 md:py-32">
        <div className={wrap}>
          <Heading kicker="Notes left at the desk" className="text-center">
            Kind words, <em className={rust}>kept.</em>
          </Heading>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {reviews.map((r, i) => (
              <figure key={r.n} className={`sv-rise relative p-8 pt-10 shadow-[0_30px_50px_-34px_rgb(29_42_31/0.6)] ${["bg-[#e4e8d6] rotate-[-2deg]", "bg-[#f3dcd3] md:-translate-y-6 rotate-[1.5deg]", "bg-[#efe3cb] rotate-[-1deg]"][i]}`}>
                <Tape />
                <blockquote className="font-fraunces text-2xl leading-snug">“{r.q}”</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-medium">{r.n}</span> <span className="text-[#1d2a1f]/55">· {r.s}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Team />
      <Booking />
    </Page>
  );
}

function Chooser() {
  const options = [
    { need: "My hair feels heavy and shapeless", pick: "botanical-cut", icon: Leaf },
    { need: "My colour has faded, or I'm going grey", pick: "plant-gloss-colour", icon: Sun },
    { need: "My skin looks tired and dull", pick: "clean-facial", icon: Sprout },
    { need: "I just need to switch off", pick: "rose-oud-massage", icon: Clock },
  ];
  return (
    <section className="bg-[#e7e0cc] py-24 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <Heading kicker="Not sure where to start?" className="lg:col-span-4">
          What does your <em className={rust}>body ask for</em> today?
        </Heading>
        <ul className="sv-kids grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {options.map(({ need, pick, icon: Icon }) => {
            const s = services.find((x) => x.slug === pick)!;
            return (
              <li key={pick}>
                <Link href={to.service(pick)} className="group flex h-full flex-col justify-between gap-8 rounded-[1.75rem] bg-[#fbf7ee] p-7 transition hover:bg-[#1d2a1f] hover:text-[#f1ead9]">
                  <Icon className="size-6 text-[#a85a45] transition group-hover:text-[#e8a593]" aria-hidden />
                  <div>
                    <p className="font-fraunces text-2xl leading-snug">“{need}”</p>
                    <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#1d2a1f]/60 group-hover:text-[#f1ead9]/75">
                      Try the {s.name} <ArrowUpRight className="size-4" aria-hidden />
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <Page current="about">
      <Cover
        plate="Our story · Plate of origin"
        title="It started"
        italic="on a balcony."
        intro="In 2016 Meera Krishnan began mixing hibiscus rinses and aloe masks for friends on weekends. Ten years on, Bloom & Bare is a two-room studio with a skylight, a terrace garden and a waiting list built on word of mouth."
        photo={p.about}
      />

      <section className="py-24 md:py-32">
        <div className={wrap}>
          <Heading kicker="Ten years, five seasons">
            How the studio <em className={rust}>grew.</em>
          </Heading>
          <div className="relative mt-16">
            <span aria-hidden className="sv-clip absolute top-0 bottom-0 left-[1.1rem] w-px bg-[#1d2a1f]/25 md:left-1/2" />
            <ol className="space-y-14 md:space-y-20">
              {growth.map(([year, title, body, photo], i) => (
                <li key={year} className="relative grid gap-6 pl-12 md:grid-cols-2 md:gap-16 md:pl-0">
                  <span aria-hidden className="absolute top-2 left-[0.55rem] size-5 rounded-full border-4 border-[#f1ead9] bg-[#a85a45] md:left-1/2 md:-translate-x-1/2" />
                  <div className={`sv-up ${i % 2 ? "md:order-2" : "md:text-right"}`}>
                    <p className={`font-fraunces text-6xl font-light ${rust}`}>{year}</p>
                    <p className="mt-3 font-fraunces text-3xl">{title}</p>
                    <p className={`mt-3 max-w-md leading-relaxed text-[#1d2a1f]/70 ${i % 2 ? "" : "md:ml-auto"}`}>{body}</p>
                  </div>
                  <div className={`sv-scale ${i % 2 ? "md:order-1" : ""}`}>
                    <Photo photo={photo} sizes="(min-width:768px) 40vw, 90vw" frameClassName={`aspect-[5/4] ${i % 2 ? "rounded-tr-[6rem]" : "rounded-tl-[6rem]"}`} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#1d2a1f] py-24 text-[#f1ead9] md:py-32">
        <div className={`${wrap} grid gap-10 md:grid-cols-3`}>
          {[
            ["Grown, not bought", "Aloe, tulsi and curry leaf come from our terrace. Everything else is bought from small farms we've visited."],
            ["Refill, don't repeat", "Every product we sell can be refilled at the studio. Most guests never buy a second bottle."],
            ["Unhurried, always", "We book fewer guests than we could. A ritual ends when it's done, not when the next one arrives."],
          ].map(([t, b], i) => (
            <div key={t} className="sv-up border-t border-[#f1ead9]/20 pt-8">
              <span className={`font-fraunces text-5xl italic ${blush}`}>0{i + 1}</span>
              <h3 className="mt-6 font-fraunces text-3xl">{t}</h3>
              <p className="mt-3 leading-relaxed text-[#f1ead9]/65">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <LeaveOut />
      <Team />
      <Booking title="Come and" italic="say hello." />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  return (
    <Page current="services">
      <Cover plate="The herbarium · Four plates" title="Rituals," italic="slowly made." intro="Each ritual is made with oils, clays and flowers we can name, and takes as long as it takes. Prices include everything listed and taxes." />

      <section className="py-24 md:py-32">
        <div className={`${wrap} space-y-24 md:space-y-32`}>
          {services.map((s, i) => (
            <article key={s.slug} className="grid items-center gap-12 lg:grid-cols-12">
              <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2 lg:col-start-9" : ""}`}>
                <Plate s={s} i={i} />
              </div>
              <div className={`lg:col-span-7 ${i % 2 ? "lg:order-1" : "lg:col-start-6"}`}>
                <p className={`sv-fade ${label} ${rust}`}>
                  Plate {roman(i)} · {s.duration} · Repeat every {s.season.toLowerCase()}
                </p>
                <h2 className="sv-up mt-4 font-fraunces text-5xl leading-none font-light md:text-6xl">{s.name}</h2>
                <p className="sv-up mt-6 text-lg leading-relaxed text-[#1d2a1f]/75">{s.standfirst}</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {s.ingredients.map(([n, u], k) => (
                    <div key={n} className="sv-up rounded-2xl border border-[#1d2a1f]/12 p-4" style={d(k * 0.05)}>
                      <p className="font-fraunces text-lg">{n}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#1d2a1f]/60">{u}</p>
                    </div>
                  ))}
                </div>
                <div className="sv-up mt-8 flex flex-wrap items-center gap-6">
                  <span className="font-fraunces text-3xl">{s.price}</span>
                  <Link href={to.service(s.slug)} className="rounded-full bg-[#1d2a1f] px-6 py-3 text-sm font-medium text-[#f1ead9] transition hover:bg-[#a85a45]">
                    Read the full ritual
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Chooser />

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <Heading kicker="Little additions" className="lg:col-span-4">
            Add a <em className={rust}>sprig.</em>
          </Heading>
          <ul className="sv-kids grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {addOns.map(([n, t, price]) => (
              <li key={n} className="flex items-center justify-between gap-4 rounded-full border border-[#1d2a1f]/15 py-3 pr-3 pl-6">
                <span>
                  <span className="font-fraunces text-lg">{n}</span>
                  <span className="ml-2 text-xs text-[#1d2a1f]/55">{t}</span>
                </span>
                <span className="rounded-full bg-[#e7e0cc] px-4 py-1.5 text-sm font-medium">{price}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Booking />
    </Page>
  );
}

/* ───────────────────────── Service detail ───────────────────────── */

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const i = services.indexOf(s);
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover plate={`Plate ${roman(i)} · ${s.duration}`} title={s.name} italic={s.price} intro={s.standfirst} photo={s.photo}>
        <nav aria-label="Breadcrumb" className="ld-fade mt-10 text-sm text-[#f1ead9]/60" style={d(0.4)}>
          <Link href={to.services} className="underline decoration-[#e8a593] underline-offset-4 hover:text-[#f1ead9]">All rituals</Link>
          <span className="mx-2">/</span>
          {s.name}
        </nav>
      </Cover>

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="space-y-6 text-lg leading-relaxed text-[#1d2a1f]/80 lg:col-span-7">
            {s.body.map((b, k) => (
              <p key={k} className={`sv-up ${k === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-fraunces first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-[#a85a45]" : ""}`}>
                {b}
              </p>
            ))}
          </div>
          <aside className="sv-up self-start rounded-[2rem] bg-[#e7e0cc] p-8 lg:col-span-4 lg:col-start-9">
            <p className={`${label} ${rust}`}>In the ritual</p>
            <ul className="mt-6 space-y-3">
              {s.includes.map((x) => (
                <li key={x} className="flex gap-3">
                  <Leaf className="mt-1 size-4 shrink-0 text-[#a85a45]" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-dashed border-[#1d2a1f]/25 pt-6">
              <div>
                <dt className="text-xs text-[#1d2a1f]/55">Takes</dt>
                <dd className="font-fraunces text-xl">{s.duration}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#1d2a1f]/55">Repeat every</dt>
                <dd className="font-fraunces text-xl">{s.season}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Specimens */}
      <section className="bg-[#e7e0cc] py-24 md:py-32">
        <div className={wrap}>
          <Heading kicker="What goes in">
            Three <em className={rust}>specimens.</em>
          </Heading>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {s.ingredients.map(([n, u], k) => (
              <Specimen key={n} name={n} use={u} i={k} />
            ))}
          </div>
        </div>
      </section>

      {/* Seed → Bloom */}
      <section className="bg-[#1d2a1f] py-24 text-[#f1ead9] md:py-32">
        <div className={wrap}>
          <Heading kicker="How it unfolds" light>
            From seed <em className={blush}>to bloom.</em>
          </Heading>
          <ol className="mt-16 grid gap-10 md:grid-cols-4">
            {s.steps.map(([stage, body], k) => (
              <li key={stage} className="sv-up relative">
                <div className="flex h-36 items-end" aria-hidden>
                  <Sprig className="h-full w-auto text-[#e8a593]" leaves={k + 1} />
                </div>
                <p className={`mt-6 text-xs tracking-[0.25em] uppercase ${blush}`}>Stage {k + 1}</p>
                <h3 className="mt-2 font-fraunces text-3xl">{stage}</h3>
                <p className="mt-3 leading-relaxed text-[#f1ead9]/70">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
          <div>
            <Heading kicker="Aftercare">
              Let it <em className={rust}>settle.</em>
            </Heading>
            <ul className="mt-10 space-y-4">
              {s.aftercare.map(([t, b]) => (
                <li key={t} className="sv-up rounded-[1.5rem] border border-[#1d2a1f]/12 bg-[#fbf7ee] p-6">
                  <p className="font-fraunces text-2xl">{t}</p>
                  <p className="mt-2 leading-relaxed text-[#1d2a1f]/70">{b}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Heading kicker="Questions">
              Before you <em className={rust}>come.</em>
            </Heading>
            <Faq
              name={`bb-${s.slug}`}
              items={s.faq}
              className="mt-10 border-t border-[#1d2a1f]/20"
              itemClassName="border-b border-[#1d2a1f]/20"
              summaryClassName="py-6 font-fraunces text-2xl"
              answerClassName="pb-6 leading-relaxed text-[#1d2a1f]/70"
              icon={<Plus className="size-5 text-[#a85a45]" />}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#e7e0cc] py-20">
        <div className={wrap}>
          <p className={`sv-fade ${label} ${rust}`}>Other plates</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {others.map((o) => (
              <div key={o.slug} className="sv-up">
                <Plate s={o} i={services.indexOf(o)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Booking preset={s.name} title={`Book the ${s.name}`} italic="ritual." />
    </Page>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover plate="Visit · 12th Main, Indiranagar" title="Find the" italic="green door." intro="Two rooms and a terrace on a quiet stretch of 12th Main, a short walk from Indiranagar metro. Come a few minutes early; there's tulsi tea waiting." />

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-6 md:grid-cols-2 lg:grid-cols-4`}>
          {[
            { icon: MapPin, k: "Address", v: info.address, href: "https://maps.google.com/?q=12th+Main+HAL+2nd+Stage+Indiranagar+Bengaluru", cta: "Directions" },
            { icon: MessageCircle, k: "WhatsApp", v: info.phone, href: `https://wa.me/${info.phone.replace(/\D/g, "")}`, cta: "Message us" },
            { icon: Mail, k: "Email", v: info.email, href: `mailto:${info.email}`, cta: "Write to us" },
            { icon: Clock, k: "Hours", v: info.hours.map(([a, b]) => `${a} ${b}`).join(" · "), href: "#book", cta: "Book a time" },
          ].map(({ icon: Icon, k, v, href, cta }, i) => (
            <div key={k} className={`sv-up flex flex-col rounded-[2rem] p-7 ${["bg-[#e4e8d6]", "bg-[#f3dcd3]", "bg-[#dfe6e0]", "bg-[#efe3cb]"][i]}`}>
              <Icon className="size-6 text-[#a85a45]" aria-hidden />
              <p className={`mt-8 ${label} ${rust}`}>{k}</p>
              <p className="mt-2 flex-1 font-fraunces text-xl leading-snug break-words">{v}</p>
              <a href={href} className="mt-6 inline-flex items-center gap-1 text-sm font-medium underline decoration-[#a85a45] underline-offset-4">
                {cta} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          ))}
        </div>

        <div className={`${wrap} mt-20 grid items-center gap-14 lg:grid-cols-12`}>
          <figure className="sv-scale lg:col-span-7">
            <svg viewBox="0 0 600 420" className="w-full rounded-[2rem] bg-[#1d2a1f]" role="img" aria-label="Map: from Indiranagar metro station along 100 Feet Road and 12th Main to the studio">
              {Array.from({ length: 9 }, (_, k) => (
                <path key={k} d={`M0 ${40 + k * 45} H600`} stroke="#f1ead9" strokeOpacity="0.05" />
              ))}
              <path d="M70 0 V420" stroke="#f1ead9" strokeOpacity="0.16" strokeWidth="26" />
              <path d="M0 300 H600" stroke="#f1ead9" strokeOpacity="0.16" strokeWidth="18" />
              <path d="M380 0 V420" stroke="#f1ead9" strokeOpacity="0.1" strokeWidth="14" />
              <text x="82" y="30" className="fill-[#f1ead9]/60 text-[11px] tracking-[0.2em] uppercase">100 Feet Road</text>
              <text x="400" y="292" className="fill-[#f1ead9]/60 text-[11px] tracking-[0.2em] uppercase">12th Main</text>
              <circle cx="70" cy="380" r="12" fill="#a9b89a" />
              <text x="92" y="385" className="fill-[#f1ead9] text-[12px]">Indiranagar metro</text>
              <path d="M70 368 V300 H380" fill="none" stroke="#e8a593" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
              <g transform="translate(380 300)">
                <circle r="30" fill="#e8a593" fillOpacity="0.2" className="animate-ping" style={{ transformOrigin: "0 0" }} />
                <circle r="16" fill="#e8a593" />
                <path d="M-5 4 C -5 -6, 5 -6, 5 -10 C 7 0, 2 6, -5 4 Z" fill="#1d2a1f" />
              </g>
              <text x="420" y="345" className="fill-[#e8a593] font-fraunces text-[20px] italic">Bloom &amp; Bare</text>
            </svg>
            <figcaption className="mt-3 text-sm text-[#1d2a1f]/55">About eight minutes on foot from the metro. Not to scale.</figcaption>
          </figure>
          <div className="lg:col-span-5">
            <Heading kicker="Getting here">
              Walk, ride <em className={rust}>or park.</em>
            </Heading>
            <ul className="mt-8 space-y-5">
              {[
                ["Metro", "Indiranagar station (Purple Line). Walk down 100 Feet Road and turn onto 12th Main."],
                ["Parking", "Two-wheeler parking at the gate; cars on the street after 11:00."],
                ["Access", "The studio is on the ground floor with a step-free entrance. The terrace has stairs."],
              ].map(([t, b]) => (
                <li key={t} className="sv-up border-t border-[#1d2a1f]/15 pt-5">
                  <p className="font-fraunces text-2xl">{t}</p>
                  <p className="mt-1 leading-relaxed text-[#1d2a1f]/70">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Booking />
    </Page>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqPage() {
  const groups = Object.entries(questions);
  const icons = [Clock, Leaf, Sun, Sprout];
  return (
    <Page current="faq">
      <Cover plate="Questions · Answered honestly" title="Good" italic="questions." intro="What guests ask us most, about booking, ingredients, colour and bodywork. If yours isn't here, WhatsApp us; a person answers, usually within the hour." />
      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-8 lg:grid-cols-2`}>
          {groups.map(([k, items], i) => {
            const Icon = icons[i % icons.length];
            return (
              <section key={k} aria-labelledby={`q-${i}`} className={`sv-up rounded-[2rem] p-8 md:p-10 ${i % 3 === 0 ? "bg-[#1d2a1f] text-[#f1ead9]" : "bg-[#fbf7ee]"}`}>
                <div className="flex items-center gap-4">
                  <span className={`grid size-12 place-items-center rounded-full ${i % 3 === 0 ? "bg-[#e8a593] text-[#1d2a1f]" : "bg-[#e7e0cc] text-[#a85a45]"}`}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h2 id={`q-${i}`} className="font-fraunces text-3xl">{k}</h2>
                </div>
                <Faq
                  name="bb-faq"
                  items={items}
                  className="mt-6"
                  itemClassName={`border-b ${i % 3 === 0 ? "border-[#f1ead9]/15" : "border-[#1d2a1f]/12"} last:border-0`}
                  summaryClassName="py-5 font-fraunces text-xl"
                  answerClassName={`pb-5 leading-relaxed ${i % 3 === 0 ? "text-[#f1ead9]/70" : "text-[#1d2a1f]/70"}`}
                  icon={<Plus className="size-5" />}
                />
              </section>
            );
          })}
        </div>
      </section>
      <Booking title="Still wondering?" italic="Ask us." />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

function Legal({ current, title, italic, sections }: { current: PageKey; title: string; italic: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover plate={`The small print · Updated ${info.updated}`} title={title} italic={italic} intro={`How ${info.legalName}, trading as ${info.business}, looks after your bookings, payments and personal information.`} />
      <section className={`${wrap} py-24`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-[1.5rem] bg-[#e7e0cc] p-6",
            tocTitle: `${label} ${rust}`,
            tocLink: "text-sm text-[#1d2a1f]/70 hover:text-[#a85a45] [&>span]:font-fraunces [&>span]:text-[#a85a45]",
            section: "border-t border-dashed border-[#1d2a1f]/25 py-10 first:border-0 first:pt-0",
            h2: "font-fraunces text-3xl",
            num: "mr-2 text-[#a85a45] italic",
            p: "mt-4 leading-relaxed text-[#1d2a1f]/75",
            ul: "mt-4 space-y-2",
            li: "flex gap-3 leading-relaxed text-[#1d2a1f]/75 before:mt-2.5 before:size-1.5 before:shrink-0 before:rounded-full before:bg-[#a85a45] before:content-['']",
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
