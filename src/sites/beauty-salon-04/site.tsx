import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Check, Clock, Mail, MapPin, Minus, Phone, Plus, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { brides, compare, demand, faqs, info, journey, links as baseLinks, p, reviews, services, team, to, venues, type Service } from "./data";

/*
 * Aurelia Bridal Atelier, the website: "The Invitation". Burgundy and gold foil on ivory card: every page opens like a
 * wedding card, packages are printed as invitations, the season is a save-the-date calendar.
 * (Its landing page is the pale champagne jharokha; the website is the card that arrives in the post.)
 */

const gold = "text-[#b8893e]";
const foil = "text-[#e2c27d]";
const tiny = "text-[10px] font-medium tracking-[0.38em] uppercase";
const wrap = "mx-auto max-w-[1280px] px-6 md:px-10";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const links = [...baseLinks, { label: "Visit", href: to.contact, key: "contact" }];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* ───────────────────────── Ornament ───────────────────────── */

/** A small mandala-like rosette in foil. */
function Rosette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="50" cy="28" rx="7" ry="20" transform={`rotate(${i * 30} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="9" />
      <circle cx="50" cy="50" r="46" strokeDasharray="1 3" />
    </svg>
  );
}

/** A thin rule with a diamond in the middle. */
const Flourish = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
    <span className="h-px w-16 bg-current opacity-50" />
    <span className="size-2 rotate-45 border border-current" />
    <span className="h-px w-16 bg-current opacity-50" />
  </div>
);

/** A card with a double gilt border, like invitation stock. */
function Card({ children, className = "", dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`relative p-2 ${dark ? "bg-[#4a1420]" : "bg-[#fffaf2]"} shadow-[0_40px_70px_-45px_rgb(58_26_31/0.6)] ${className}`}>
      <div className={`relative h-full border p-7 md:p-10 ${dark ? "border-[#e2c27d]/50" : "border-[#b8893e]/50"}`}>
        <span aria-hidden className={`pointer-events-none absolute inset-1.5 border ${dark ? "border-[#e2c27d]/20" : "border-[#b8893e]/20"}`} />
        <div className="relative h-full">{children}</div>
      </div>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Monogram({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className={`grid size-11 place-items-center rounded-full border font-cormorant text-2xl italic ${light ? "border-[#e2c27d]/60 text-[#e2c27d]" : "border-[#b8893e]/60 text-[#b8893e]"}`}>A</span>
      <span className="leading-none">
        <span className="block font-cormorant text-2xl tracking-[0.12em]">Aurelia</span>
        <span className={`mt-1 block text-[8px] tracking-[0.45em] uppercase ${light ? foil : gold}`}>Bridal Atelier · Jaipur</span>
      </span>
    </span>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(74_20_32/calc(0.92+var(--sh)*0.06))] text-[#f8f1e7] shadow-[0_10px_30px_-20px_rgb(0_0_0/calc(var(--sh)*0.8))]">
      <div className={`${wrap} flex h-20 items-center justify-between gap-6`}>
        <Link href={to.home} aria-label="Aurelia Bridal Atelier, home">
          <Monogram light />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${tiny} transition hover:text-[#e2c27d] ${l.key === active ? foil : "text-[#f8f1e7]/80"}`}>
              {l.key === active && <span className="mr-2">◆</span>}
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href={`${to.contact}#rsvp`} className={`hidden border border-[#e2c27d] px-6 py-3 ${tiny} text-[#e2c27d] transition hover:bg-[#e2c27d] hover:text-[#4a1420] md:inline-block`}>
            Check your date
          </Link>
          <Menu
            id="au-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Rosette className="size-7 text-[#e2c27d]" />}
            buttonClassName="lg:hidden"
            panelClassName="bg-[#4a1420] p-6 text-center text-[#f8f1e7]"
            top={<Monogram light />}
            closeClassName={`${tiny} border border-[#e2c27d]/50 px-4 py-2.5 text-[#e2c27d]`}
            linkClassName="block py-3 font-cormorant text-5xl italic transition hover:text-[#e2c27d]"
            currentClassName="text-[#e2c27d]"
            bottom={<p className={`${tiny} text-[#e2c27d]`}>{info.phone}</p>}
          />
        </div>
      </div>
      <div aria-hidden className="h-1 bg-[repeating-linear-gradient(90deg,#e2c27d_0_6px,transparent_6px_12px)] opacity-40" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2b0c13] text-[#f8f1e7]">
      <div className={`${wrap} py-20 text-center`}>
        <Rosette className="sv-scale mx-auto size-20 text-[#e2c27d]" />
        <p className="sv-up mt-8 font-cormorant text-5xl font-light italic md:text-7xl">With love, from Jaipur.</p>
        <Flourish className="mt-8 text-[#e2c27d]" />
        <div className="mt-14 grid gap-10 text-left text-sm md:grid-cols-4">
          <div>
            <p className={`${tiny} ${foil}`}>The atelier</p>
            <p className="mt-4 leading-relaxed text-[#f8f1e7]/70">{info.address}</p>
          </div>
          <div>
            <p className={`${tiny} ${foil}`}>Hours</p>
            <dl className="mt-4 space-y-2 text-[#f8f1e7]/70">
              {info.hours.map(([a, b]) => (
                <div key={a}>
                  <dt className="text-[#f8f1e7]">{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className={`${tiny} ${foil}`}>Write or call</p>
            <p className="mt-4 space-y-1 text-[#f8f1e7]/70">
              <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="block hover:text-[#e2c27d]">{info.phone}</a>
              <a href={`mailto:${info.email}`} className="block hover:text-[#e2c27d]">{info.email}</a>
            </p>
          </div>
          <nav aria-label="Footer">
            <p className={`${tiny} ${foil}`}>Pages</p>
            <ul className="mt-4 grid grid-cols-2 gap-1 text-[#f8f1e7]/70">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#e2c27d]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-16 border-t border-[#f8f1e7]/10 pt-6 text-xs text-[#f8f1e7]/45">© 2026 {info.legalName}. Forty brides a season.</p>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#e2c27d] focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

/** Every inner page opens like a wedding card: burgundy envelope, ivory card rising out of it. */
function Cover({ tag, title, italic, intro, children }: { tag: string; title: string; italic: string; intro: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-[#4a1420] pt-14 text-[#3a1a1f]">
      <div aria-hidden className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(160deg,transparent_49.7%,rgb(226_194_125/0.18)_50%,transparent_50.3%),linear-gradient(20deg,transparent_49.7%,rgb(226_194_125/0.18)_50%,transparent_50.3%)]" />
      <Rosette className="ld-fade absolute -top-16 -left-16 size-64 text-[#e2c27d]/15" />
      <Rosette className="ld-fade absolute -right-20 bottom-10 size-72 text-[#e2c27d]/15" />
      <div className="relative mx-auto max-w-3xl px-6">
        <div className="ld-up" style={d(0.1)}>
          <Card className="text-center">
            <p className={`${tiny} ${gold}`}>{tag}</p>
            <Flourish className={`mt-5 ${gold}`} />
            <h1 className="mt-6 font-cormorant text-[clamp(2.8rem,7.5vw,6rem)] leading-[0.95] font-light">
              {title}
              <em className={`block ${gold}`}>{italic}</em>
            </h1>
            <p className="mx-auto mt-6 max-w-lg leading-relaxed text-[#3a1a1f]/70">{intro}</p>
            {children}
          </Card>
        </div>
      </div>
      <div className="h-16 bg-gradient-to-b from-transparent to-[#f8f1e7]" />
    </section>
  );
}

function Heading({ tag, children, className = "", light = false }: { tag: string; children: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={`text-center ${className}`}>
      <p className={`sv-fade ${tiny} ${light ? foil : gold}`}>{tag}</p>
      <h2 className="sv-up mt-5 font-cormorant text-5xl leading-[1] font-light md:text-6xl">{children}</h2>
      <Flourish className={`sv-fade mt-6 ${light ? foil : gold}`} />
    </div>
  );
}

/** A package printed as an invitation card. */
function Invitation({ s, i }: { s: Service; i: number }) {
  const featured = s.slug === "wedding-day";
  return (
    <Link href={to.service(s.slug)} className="group block h-full transition duration-500 hover:-translate-y-2">
      <Card dark={featured} className={`h-full text-center ${featured ? "text-[#f8f1e7]" : ""}`}>
        <div className="flex h-full flex-col">
          <p className={`${tiny} ${featured ? foil : gold}`}>{featured ? "◆ Most loved ◆" : `No. ${i + 1}`}</p>
          <div className="relative mx-auto mt-6 w-40">
            <Photo photo={s.photo} sizes="160px" frameClassName="aspect-[3/4] rounded-t-[999px]" className="transition-transform duration-[1.2s] group-hover:scale-110" />
            <span aria-hidden className={`absolute -inset-2 rounded-t-[999px] border ${featured ? "border-[#e2c27d]/50" : "border-[#b8893e]/40"}`} />
          </div>
          <p className={`mt-6 font-cormorant text-sm italic ${featured ? "text-[#f8f1e7]/70" : "text-[#3a1a1f]/60"}`}>{s.tagline}</p>
          <h3 className="mt-1 font-cormorant text-3xl leading-tight md:text-4xl">{s.name}</h3>
          <p className={`mt-3 text-xs ${featured ? "text-[#f8f1e7]/70" : "text-[#3a1a1f]/60"}`}>{s.events}</p>
          <ul className="mt-6 flex-1 space-y-2 text-sm">
            {s.includes.map((x) => (
              <li key={x} className={featured ? "text-[#f8f1e7]/85" : "text-[#3a1a1f]/75"}>{x}</li>
            ))}
          </ul>
          <p className={`mt-8 font-cormorant text-4xl ${featured ? foil : gold}`}>{s.price}</p>
          <span className={`mt-4 inline-flex items-center justify-center gap-2 ${tiny} ${featured ? foil : gold}`}>
            Open the card <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        </div>
      </Card>
    </Link>
  );
}

function SaveTheDate() {
  const label = ["Quieter", "Busy", "Fully booked"];
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <Heading tag="Save the date">
          The wedding <em className={gold}>season.</em>
        </Heading>
        <p className="sv-fade mx-auto mt-6 max-w-lg text-center leading-relaxed text-[#3a1a1f]/70">
          We take forty brides a season. Winter dates from November to February fill six to nine months ahead.
        </p>
        <ol className="sv-kids mt-14 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-12">
          {months.map((m, i) => (
            <li key={m} className={`flex aspect-[3/4] flex-col justify-between p-3 text-center ${["bg-[#fffaf2] text-[#3a1a1f]", "bg-[#e9c9b5] text-[#3a1a1f]", "bg-[#4a1420] text-[#f8f1e7]"][demand[i] - 1]}`}>
              <span className={`${tiny} !tracking-[0.2em]`}>{m}</span>
              <span className="font-cormorant text-4xl">{["·", "◆", "♥"][demand[i] - 1]}</span>
              <span className="text-[9px] leading-tight uppercase opacity-75">{label[demand[i] - 1]}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Rsvp({ preset, title = "Check your date", note = "Limited to forty brides a season. We reply personally within 24 hours." }: { preset?: string; title?: string; note?: string }) {
  return (
    <section id="rsvp" className="relative overflow-hidden bg-[#4a1420] py-24 text-[#f8f1e7] md:py-32">
      <Rosette className="absolute -bottom-24 -left-24 size-96 text-[#e2c27d]/10" />
      <div className={`${wrap} relative grid items-center gap-14 lg:grid-cols-2`}>
        <div className="text-center lg:text-left">
          <p className={`${tiny} ${foil}`}>Répondez s&apos;il vous plaît</p>
          <h2 className="sv-up mt-6 font-cormorant text-6xl leading-[0.95] font-light italic md:text-7xl">{title}</h2>
          <p className="mt-6 max-w-md leading-relaxed text-[#f8f1e7]/70 max-lg:mx-auto">{note}</p>
          <ul className="mt-10 space-y-3 text-sm text-[#f8f1e7]/80">
            <li className="flex items-center gap-3 max-lg:justify-center"><Phone className="size-4 text-[#e2c27d]" aria-hidden /> {info.phone}</li>
            <li className="flex items-center gap-3 max-lg:justify-center"><Mail className="size-4 text-[#e2c27d]" aria-hidden /> {info.email}</li>
          </ul>
        </div>
        <div className="sv-up">
          <Card>
            <ContactForm
              fields={[
                { name: "name", label: "Bride's name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "date", label: "First function date", type: "date", required: true, half: true },
                { name: "city", label: "City or venue", type: "text", half: true, placeholder: "Udaipur, City Palace" },
                { name: "package", label: "Package", type: "select", options: services.map((s) => s.name), defaultValue: preset, required: true },
                { name: "notes", label: "Tell us about the celebrations", type: "textarea", rows: 3 },
              ]}
              submitLabel="Send our enquiry"
              successTitle="Your card is in the post."
              successMessage="Devika or one of our senior artists will write back within 24 hours with your date and a quote."
              inputClassName="w-full border-0 border-b border-[#3a1a1f]/25 bg-transparent px-0 py-2.5 font-cormorant text-xl text-[#3a1a1f] outline-none focus:border-[#b8893e]"
              labelClassName={`${tiny} text-[#b8893e]`}
              buttonClassName={`mt-4 w-full bg-[#4a1420] px-8 py-4 ${tiny} text-[#e2c27d] transition hover:bg-[#b8893e] hover:text-[#fffaf2]`}
              successClassName="py-8 text-center font-cormorant text-3xl italic text-[#3a1a1f]"
            />
          </Card>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="bg-[#f1e3d3] py-24 md:py-32">
      <div className={wrap}>
        <Heading tag="The artists">
          Three hands, <em className={gold}>one calm room.</em>
        </Heading>
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.name} className={`sv-up text-center ${i === 1 ? "md:mt-14" : ""}`}>
              <div className="relative mx-auto w-[80%]">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.name}`} sizes="(min-width:768px) 26vw, 80vw" frameClassName="aspect-[3/4] rounded-t-[999px]" />
                <span aria-hidden className="absolute -inset-3 rounded-t-[999px] border border-[#b8893e]/50" />
              </div>
              <figcaption className="mt-8">
                <p className="font-cormorant text-3xl italic">{m.name}</p>
                <p className={`mt-2 ${tiny} ${gold}`}>{m.role}</p>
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
      {/* Opening: the envelope */}
      <section className="relative overflow-hidden bg-[#4a1420] text-[#f8f1e7]">
        <Rosette className="ld-fade absolute top-10 left-1/2 size-[52rem] -translate-x-1/2 animate-[spin_120s_linear_infinite] text-[#e2c27d]/8" />
        <div className={`${wrap} relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-12`}>
          <div className="text-center lg:col-span-6 lg:text-left">
            <p className={`ld-fade ${tiny} ${foil}`}>Together with their families · Jaipur</p>
            <h1 className="mt-8 font-cormorant text-[clamp(3.2rem,7.4vw,7rem)] leading-[0.9] font-light">
              <span className="ld-blur block">You, only on</span>
              <em className={`ld-blur block ${foil}`} style={d(0.15)}>your best day.</em>
            </h1>
            <Flourish className={`ld-fade mt-8 lg:justify-start ${foil}`} />
            <p className="ld-up mt-8 max-w-md leading-relaxed text-[#f8f1e7]/75 max-lg:mx-auto" style={d(0.3)}>
              A bridal makeup and hair atelier in C-Scheme. Two trials, one lead artist, and forty brides a season so every one of them gets our patience.
            </p>
            <div className="ld-up mt-10 flex flex-wrap gap-4 max-lg:justify-center" style={d(0.4)}>
              <Link href={`${to.contact}#rsvp`} className={`bg-[#e2c27d] px-8 py-4 ${tiny} text-[#4a1420] transition hover:bg-[#f8f1e7]`}>
                Check your date
              </Link>
              <Link href={to.services} className={`border border-[#e2c27d]/50 px-8 py-4 ${tiny} text-[#e2c27d] transition hover:bg-[#e2c27d]/10`}>
                See the packages
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-lg lg:col-span-6">
            {/* The card itself */}
            <div className="ld-up relative z-10 rotate-[-3deg]" style={d(0.2)}>
              <Card>
                <Photo photo={p.hero} priority sizes="(min-width:1024px) 40vw, 90vw" frameClassName="aspect-[4/5] rounded-t-[999px]" />
                <p className={`mt-6 text-center ${tiny} ${gold}`}>The season of</p>
                <p className="text-center font-cormorant text-3xl text-[#3a1a1f] italic">Winter 2026 – 27</p>
              </Card>
            </div>
            <div className="ld-fade absolute -top-6 -right-4 z-20 grid size-28 rotate-12 place-items-center rounded-full bg-[#b8893e] text-center text-[#fffaf2] shadow-xl md:size-32" style={d(0.7)}>
              <span className="font-cormorant text-lg leading-tight italic">
                40 brides
                <br />a season
              </span>
            </div>
            <div className="ld-fade absolute -bottom-6 -left-4 rotate-[8deg] bg-[#fffaf2] px-5 py-3 text-[#3a1a1f] shadow-xl" style={d(0.85)}>
              <p className={`${tiny} ${gold}`}>Since</p>
              <p className="font-cormorant text-3xl">2014</p>
            </div>
          </div>
        </div>
      </section>

      {/* Invitations */}
      <section className="py-24 md:py-32">
        <div className={wrap}>
          <Heading tag="The packages">
            Four cards, <em className={gold}>one for every celebration.</em>
          </Heading>
          <div className="sv-kids mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {services.map((s, i) => (
              <Invitation key={s.slug} s={s} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* The journey */}
      <section className="bg-[#f1e3d3] py-24 md:py-32">
        <div className={wrap}>
          <Heading tag="From first chai to last dance">
            The <em className={gold}>journey.</em>
          </Heading>
          <ol className="mt-16 grid gap-10 md:grid-cols-4">
            {journey.map((j, i) => (
              <li key={j.t} className="sv-up text-center">
                <div className="relative mx-auto w-[78%]">
                  <Photo photo={j.photo} sizes="(min-width:768px) 20vw, 70vw" frameClassName="aspect-square rounded-full" />
                  <span className="absolute -top-2 -right-2 grid size-11 place-items-center rounded-full bg-[#4a1420] font-cormorant text-xl text-[#e2c27d] italic">{i + 1}</span>
                </div>
                <h3 className="mt-7 font-cormorant text-3xl italic">{j.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3a1a1f]/70">{j.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SaveTheDate />

      {/* Album */}
      <section className="bg-[#2b0c13] py-24 text-[#f8f1e7] md:py-32">
        <div className={wrap}>
          <Heading tag="From the album" light>
            Our <em className={foil}>brides.</em>
          </Heading>
          <div className="mt-16 columns-2 gap-4 md:columns-3">
            {p.gallery.map((g, i) => (
              <figure key={g.id || i} className="sv-up mb-4 break-inside-avoid bg-[#fffaf2] p-2 pb-4">
                <Photo photo={g} sizes="(min-width:768px) 30vw, 50vw" frameClassName={i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/5]"} />
                <figcaption className="mt-3 text-center font-cormorant text-lg text-[#3a1a1f] italic">{brides[i]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="overflow-hidden border-y border-[#b8893e]/25 py-8">
        <div className="marquee" style={{ "--speed": "50s" } as CSSProperties} aria-hidden>
          {[0, 1].map((k) => (
            <span key={k} className="flex shrink-0">
              {venues.map((v) => (
                <span key={v} className="flex items-center gap-8 px-8 font-cormorant text-5xl whitespace-nowrap italic md:text-6xl">
                  {v} <Sparkles className="size-5 text-[#b8893e]" />
                </span>
              ))}
            </span>
          ))}
        </div>
        <p className="sr-only">We travel to {venues.join(", ")}.</p>
      </section>

      <section className="py-24 md:py-32">
        <div className={wrap}>
          <Heading tag="Kind words">
            Letters from <em className={gold}>our brides.</em>
          </Heading>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {reviews.map((r, i) => (
              <figure key={r.n} className={`sv-up ${i === 1 ? "md:mt-10" : ""}`}>
                <Card className="h-full">
                  <span className={`font-cormorant text-6xl leading-none ${gold}`}>“</span>
                  <blockquote className="font-cormorant text-2xl leading-snug italic">{r.q}</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="font-medium">{r.n}</span>
                    <span className="block text-xs text-[#3a1a1f]/55">{r.w}</span>
                  </figcaption>
                </Card>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Team />
      <Rsvp />
    </Page>
  );
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <Page current="about">
      <Cover tag="Our story · Since 2014" title="An atelier," italic="not a parlour." intro="Devika Shekhawat spent six years on film sets before her first wedding. Aurelia began in 2014 with one chair in C-Scheme; it still takes only forty brides a season." />

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="sv-scale relative lg:col-span-5">
            <Photo photo={p.team[0]} alt={`Portrait of ${team[0].name}`} sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-t-[999px]" />
            <span aria-hidden className="absolute -inset-3 rounded-t-[999px] border border-[#b8893e]/50" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Card>
              <p className={`${tiny} ${gold}`}>A note from our founder</p>
              <p className="mt-6 font-cormorant text-3xl leading-snug italic">“Most brides tell me the same thing at our first chai: I want to look like me, only on my best day.”</p>
              <p className="mt-6 leading-relaxed text-[#3a1a1f]/75">
                I trained in Mumbai and spent six years on film sets before I did my first wedding. What I learned on set was patience: light changes, tears happen, and the face has to hold for twelve hours. Today we take only forty brides a season, so every one of them gets the same patience I&apos;d give a lead actor on the longest day of a shoot.
              </p>
              <p className={`mt-8 font-cormorant text-4xl italic ${gold}`}>Devika Shekhawat</p>
              <p className="text-xs text-[#3a1a1f]/60">Founder &amp; lead artist</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-[#4a1420] py-24 text-[#f8f1e7] md:py-32">
        <div className={wrap}>
          <Heading tag="By the numbers" light>
            Twelve seasons, <em className={foil}>counted.</em>
          </Heading>
          <dl className="mt-16 grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {[["2014", "First bride in C-Scheme"], ["40", "Brides a season, no more"], ["10", "Cities we travel to"], ["2", "Trials before every wedding"]].map(([n, l]) => (
              <div key={l} className="sv-up">
                <dt className="sr-only">{l}</dt>
                <dd className={`font-cormorant text-7xl font-light ${foil}`}>{n}</dd>
                <dd className={`mt-3 ${tiny} text-[#f8f1e7]/70`}>{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className={wrap}>
          <Heading tag="Our promises">
            What every bride <em className={gold}>can expect.</em>
          </Heading>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              ["One lead artist", "The artist at your first trial is the one beside you on the morning. Never a substitute."],
              ["Products tested on you", "Every product on the day was tried on your skin at the trial, in daylight and flash."],
              ["We stay", "On the Wedding Day we stay six hours, through the pheras and the first photographs."],
            ].map(([t, b], i) => (
              <Card key={t} className="sv-up text-center">
                <span className={`font-cormorant text-5xl italic ${gold}`}>{["i", "ii", "iii"][i]}</span>
                <h3 className="mt-4 font-cormorant text-3xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3a1a1f]/70">{b}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Team />
      <Rsvp title="Come for chai" note="Every bride starts with a consultation at the atelier. It's free, and there's always chai." />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  return (
    <Page current="services">
      <Cover tag="The packages" title="Four cards," italic="choose yours." intro="Every package includes HD or airbrush makeup, hairstyling and draping. They differ in trials, time on-site and how many celebrations we cover." />

      <section className="pb-24 md:pb-32">
        <div className={`${wrap} sv-kids grid gap-8 md:grid-cols-2 xl:grid-cols-4`}>
          {services.map((s, i) => (
            <Invitation key={s.slug} s={s} i={i} />
          ))}
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-[#f1e3d3] py-24 md:py-32">
        <div className={wrap}>
          <Heading tag="Side by side">
            What each card <em className={gold}>includes.</em>
          </Heading>
          <div className="sv-up mt-14 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse bg-[#fffaf2] text-left">
              <thead>
                <tr className="border-b border-[#b8893e]/40">
                  <th scope="col" className={`p-5 ${tiny} ${gold}`}>Included</th>
                  {services.map((s) => (
                    <th key={s.slug} scope="col" className={`p-5 text-center font-cormorant text-xl ${s.slug === "wedding-day" ? "bg-[#4a1420] text-[#e2c27d]" : ""}`}>
                      {s.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.map(([row, has]) => (
                  <tr key={row} className="border-b border-[#b8893e]/15">
                    <th scope="row" className="p-5 text-sm font-normal">{row}</th>
                    {has.map((h, k) => (
                      <td key={k} className={`p-5 text-center ${k === 1 ? "bg-[#4a1420]/5" : ""}`}>
                        {h ? <Check className="mx-auto size-5 text-[#b8893e]" aria-label="Included" /> : <Minus className="mx-auto size-4 text-[#3a1a1f]/25" aria-label="Not included" />}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className={`p-5 ${tiny} ${gold}`}>From</th>
                  {services.map((s) => (
                    <td key={s.slug} className="p-5 text-center font-cormorant text-2xl">{s.price}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <SaveTheDate />
      <Rsvp />
    </Page>
  );
}

/* ───────────────────────── Service detail ───────────────────────── */

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover tag={s.tagline} title={s.name} italic={s.price} intro={s.intro}>
        <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#b8893e]/30 pt-6 text-sm">
          <div>
            <dt className={`${tiny} ${gold}`}>Covers</dt>
            <dd className="mt-1 font-cormorant text-xl">{s.events}</dd>
          </div>
          <div>
            <dt className={`${tiny} ${gold}`}>Reserve with</dt>
            <dd className="mt-1 font-cormorant text-xl">30% retainer</dd>
          </div>
        </dl>
        <nav aria-label="Breadcrumb" className="mt-6 text-xs text-[#3a1a1f]/55">
          <Link href={to.services} className="underline decoration-[#b8893e] underline-offset-4">All packages</Link> / {s.name}
        </nav>
      </Cover>

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid items-start gap-14 lg:grid-cols-12`}>
          <div className="sv-scale relative lg:sticky lg:top-32 lg:col-span-5">
            <Photo photo={s.photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5] rounded-t-[999px]" />
            <span aria-hidden className="absolute -inset-3 rounded-t-[999px] border border-[#b8893e]/50" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className={`sv-fade ${tiny} ${gold}`}>The order of the day</p>
            <h2 className="sv-up mt-4 font-cormorant text-5xl font-light">How it <em className={gold}>unfolds.</em></h2>
            <ol className="relative mt-12 space-y-10 border-l border-[#b8893e]/40 pl-10">
              {s.schedule.map(([time, t, b]) => (
                <li key={time + t} className="sv-up relative">
                  <span aria-hidden className="absolute top-1.5 -left-[2.85rem] size-3.5 rotate-45 border border-[#b8893e] bg-[#f8f1e7]" />
                  <p className={`${tiny} ${gold}`}>{time}</p>
                  <h3 className="mt-2 font-cormorant text-3xl">{t}</h3>
                  <p className="mt-2 leading-relaxed text-[#3a1a1f]/70">{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#4a1420] py-24 text-[#f8f1e7] md:py-32">
        <div className={wrap}>
          <Heading tag="Looks we love for this card" light>
            Choose your <em className={foil}>mood.</em>
          </Heading>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {s.looks.map(([t, b], i) => (
              <div key={t} className="sv-up border border-[#e2c27d]/30 p-8 text-center">
                <Rosette className={`mx-auto size-12 ${foil}`} />
                <p className={`mt-6 ${tiny} ${foil}`}>Look {i + 1}</p>
                <h3 className="mt-3 font-cormorant text-4xl italic">{t}</h3>
                <p className="mt-3 leading-relaxed text-[#f8f1e7]/70">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
          <Card>
            <p className={`${tiny} ${gold}`}>Inside this card</p>
            <ul className="mt-6 space-y-4">
              {s.includes.map((x) => (
                <li key={x} className="flex gap-3 font-cormorant text-2xl">
                  <Sparkles className="mt-1.5 size-4 shrink-0 text-[#b8893e]" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          </Card>
          <div>
            <p className={`sv-fade ${tiny} ${gold}`}>Questions</p>
            <Faq
              name={`au-${s.slug}`}
              items={s.faq}
              className="mt-6 border-t border-[#b8893e]/30"
              itemClassName="border-b border-[#b8893e]/30"
              summaryClassName="py-6 font-cormorant text-2xl"
              answerClassName="pb-6 leading-relaxed text-[#3a1a1f]/70"
              icon={<Plus className="size-5 text-[#b8893e]" />}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f1e3d3] py-24">
        <div className={wrap}>
          <Heading tag="Other cards">
            You may <em className={gold}>also like.</em>
          </Heading>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {others.map((o) => (
              <Invitation key={o.slug} s={o} i={services.indexOf(o)} />
            ))}
          </div>
        </div>
      </section>

      <Rsvp preset={s.name} title="Reserve this card" />
    </Page>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover tag="Visit · C-Scheme, Jaipur" title="Come for" italic="chai." intro="The atelier is on Prithviraj Road, by appointment. We also meet brides at their venues across Rajasthan, and travel for destination weddings." />

      <section className="pb-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[
            { icon: MapPin, k: "The atelier", v: info.address, href: "https://maps.google.com/?q=Prithviraj+Road+C-Scheme+Jaipur", cta: "Directions" },
            { icon: Phone, k: "Call or WhatsApp", v: info.phone, href: `tel:${info.phone.replace(/\s/g, "")}`, cta: "Call us" },
            { icon: Clock, k: "By appointment", v: info.hours.map(([a, b]) => `${a}: ${b}`).join(" · "), href: "#rsvp", cta: "Book a consultation" },
          ].map(({ icon: Icon, k, v, href, cta }) => (
            <Card key={k} className="sv-up text-center">
              <Icon className="mx-auto size-6 text-[#b8893e]" aria-hidden />
              <p className={`mt-6 ${tiny} ${gold}`}>{k}</p>
              <p className="mt-3 font-cormorant text-2xl leading-snug">{v}</p>
              <a href={href} className={`mt-6 inline-block ${tiny} ${gold} underline underline-offset-8`}>{cta}</a>
            </Card>
          ))}
        </div>

        <div className={`${wrap} mt-20 grid items-center gap-14 lg:grid-cols-12`}>
          <figure className="sv-scale lg:col-span-7">
            <svg viewBox="0 0 800 420" className="w-full bg-[#fffaf2]" role="img" aria-label="Map: Aurelia atelier on Prithviraj Road in C-Scheme, near Statue Circle, Jaipur">
              <rect x="8" y="8" width="784" height="404" fill="none" stroke="#b8893e" strokeOpacity="0.5" />
              <path d="M0 260 C 200 240, 420 280, 800 230" stroke="#3a1a1f" strokeOpacity="0.15" strokeWidth="24" fill="none" />
              <path d="M420 0 L 380 420" stroke="#3a1a1f" strokeOpacity="0.12" strokeWidth="18" />
              <circle cx="396" cy="258" r="30" fill="none" stroke="#3a1a1f" strokeOpacity="0.3" strokeWidth="6" />
              <text x="440" y="300" className="fill-[#3a1a1f]/60 text-[12px] tracking-[0.2em] uppercase">Statue Circle</text>
              <text x="40" y="232" className="fill-[#3a1a1f]/60 text-[12px] tracking-[0.2em] uppercase">Prithviraj Road</text>
              <g transform="translate(250 200)">
                <circle r="40" fill="#4a1420" fillOpacity="0.12" className="animate-ping" style={{ transformOrigin: "0 0" }} />
                <circle r="22" fill="#4a1420" />
                <text y="8" textAnchor="middle" className="fill-[#e2c27d] font-cormorant text-[22px] italic">A</text>
              </g>
              <text x="190" y="150" className="fill-[#4a1420] font-cormorant text-[26px] italic">Aurelia</text>
            </svg>
            <figcaption className="mt-3 text-xs text-[#3a1a1f]/55">Not to scale. Parking in the lane beside the atelier.</figcaption>
          </figure>
          <div className="lg:col-span-5">
            <p className={`sv-fade ${tiny} ${gold}`}>We travel to</p>
            <ul className="sv-kids mt-6 flex flex-wrap gap-3">
              {venues.map((v) => (
                <li key={v} className="border border-[#b8893e]/40 px-4 py-2 font-cormorant text-xl">{v}</li>
              ))}
            </ul>
            <p className="sv-fade mt-6 text-sm leading-relaxed text-[#3a1a1f]/70">Travel within Jaipur is included. For destinations, travel and stay are billed at cost with a flat destination fee.</p>
          </div>
        </div>
      </section>

      <Rsvp />
    </Page>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqPage() {
  return (
    <Page current="faq">
      <Cover tag="Questions" title="Questions" italic="brides ask." intro="Answers to what we hear most at our first chai. For anything else, write to us and we'll reply within a day." />
      <section className="pb-24 md:pb-32">
        <div className="mx-auto grid max-w-5xl gap-10 px-6">
          {Object.entries(faqs).map(([k, items], i) => (
            <Card key={k} dark={i % 2 === 1} className={`sv-up ${i % 2 ? "text-[#f8f1e7]" : ""}`}>
              <div className="grid gap-6 md:grid-cols-[14rem_1fr]">
                <h2 className="font-cormorant text-4xl italic">
                  <span className={`block ${tiny} not-italic ${i % 2 ? foil : gold}`}>Chapter {i + 1}</span>
                  {k}
                </h2>
                <Faq
                  name="au-faq"
                  items={items}
                  itemClassName={`border-b last:border-0 ${i % 2 ? "border-[#e2c27d]/20" : "border-[#b8893e]/25"}`}
                  summaryClassName="py-5 font-cormorant text-2xl"
                  answerClassName={`pb-5 leading-relaxed ${i % 2 ? "text-[#f8f1e7]/75" : "text-[#3a1a1f]/70"}`}
                  icon={<Plus className={`size-5 ${i % 2 ? "text-[#e2c27d]" : "text-[#b8893e]"}`} />}
                />
              </div>
            </Card>
          ))}
        </div>
      </section>
      <Rsvp title="Still wondering?" />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

function Legal({ current, title, italic, sections }: { current: PageKey; title: string; italic: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover tag={`The fine print · ${info.updated}`} title={title} italic={italic} intro={`How ${info.legalName} handles your booking, payments and personal information.`} />
      <section className={`${wrap} pb-28`}>
        <LegalArticle
          sections={sections}
          number={(i) => ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii", "xiv", "xv"][i]}
          c={{
            toc: "border border-[#b8893e]/40 bg-[#fffaf2] p-6",
            tocTitle: `${tiny} ${gold}`,
            tocLink: "text-sm text-[#3a1a1f]/70 hover:text-[#b8893e] [&>span]:w-7 [&>span]:font-cormorant [&>span]:italic [&>span]:text-[#b8893e]",
            section: "border-t border-[#b8893e]/25 py-10 first:border-0 first:pt-0",
            h2: "font-cormorant text-4xl",
            num: "mr-3 italic text-[#b8893e]",
            p: "mt-4 leading-relaxed text-[#3a1a1f]/75",
            ul: "mt-4 space-y-2",
            li: "relative pl-6 leading-relaxed text-[#3a1a1f]/75 before:absolute before:left-0 before:top-2 before:size-2 before:rotate-45 before:border before:border-[#b8893e] before:content-['']",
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
