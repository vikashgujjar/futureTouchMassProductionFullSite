import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { info, links, p, propositions, qa, reviews, services, team, timeline, to, type Service } from "./data";

/*
 * Studio Kesh, the website: "After Hours". The Swiss index of the landing page turned off its daylight: near-black,
 * one signal red, photographs seen through giant letters, every appointment drawn to scale as a minute-by-minute bar.
 */

const red = "text-[#ff3b1f]";
const mono = "font-jetbrains text-[11px] uppercase tracking-[0.12em]";
const wrap = "mx-auto max-w-[1520px] px-5 md:px-10";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const img = (ph: PhotoData, w = 1600) => (ph.src ? `url(${ph.src}?auto=format&fit=crop&w=${w}&q=70)` : "none");
const total = (s: Service) => s.phases.reduce((a, [, m]) => a + m, 0);
const MAX = Math.max(...services.map(total));

/* ───────────────────────── Frame ───────────────────────── */

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh border-b border-[rgb(242_240_235/calc(var(--sh)*0.14))] bg-[rgb(13_13_13/calc(var(--sh)*0.88))] backdrop-blur-md">
      <div className={`${wrap} flex h-16 items-center justify-between gap-6`}>
        <Link href={to.home} className="flex items-center gap-3" aria-label="Studio Kesh, home">
          <span className="grid size-8 place-items-center bg-[#ff3b1f] text-sm font-bold text-[#0d0d0d]">K</span>
          <span className="text-lg font-bold tracking-tight">Studio Kesh</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center lg:flex">
          {links.map((l, i) => (
            <Link
              key={l.key}
              href={l.href}
              aria-current={l.key === active ? "page" : undefined}
              className={`group flex items-baseline gap-1.5 px-5 py-2 text-sm transition ${l.key === active ? red : "text-[#f2f0eb]/75 hover:text-[#f2f0eb]"}`}
            >
              <span className="font-jetbrains text-[10px] opacity-60">0{i + 1}</span>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href={`${to.contact}#book`} className="hidden items-center gap-2 bg-[#ff3b1f] px-5 py-2.5 text-sm font-bold text-[#0d0d0d] transition hover:bg-[#f2f0eb] sm:inline-flex">
            Book a chair <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Menu
            id="sk-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<span className="font-jetbrains text-xs uppercase">Menu</span>}
            buttonClassName="lg:hidden border border-[#f2f0eb]/30 px-4 py-2.5"
            panelClassName="bg-[#ff3b1f] p-5 text-[#0d0d0d]"
            top={<span className="text-lg font-bold">Studio Kesh</span>}
            closeClassName="border border-[#0d0d0d] px-4 py-2.5 font-jetbrains text-xs uppercase"
            linkClassName="block border-b border-[#0d0d0d]/25 py-3 text-6xl font-bold tracking-[-0.05em]"
            currentClassName="text-[#f2f0eb]"
            bottom={<p className="font-jetbrains text-xs uppercase">{info.address}</p>}
          />
        </div>
      </div>
      <div aria-hidden className="sv-progress h-px origin-left bg-[#ff3b1f]" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#f2f0eb]/15">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4`}>
        <div>
          <p className={`${mono} ${red}`}>(A) Address</p>
          <p className="mt-4 text-[#f2f0eb]/75">{info.address}</p>
        </div>
        <div>
          <p className={`${mono} ${red}`}>(B) Hours</p>
          <dl className="mt-4 space-y-1 text-[#f2f0eb]/75">
            {info.hours.map(([a, b]) => (
              <div key={a} className="flex justify-between gap-4">
                <dt>{a}</dt>
                <dd className="font-jetbrains text-sm text-[#f2f0eb]">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className={`${mono} ${red}`}>(C) Desk</p>
          <p className="mt-4 space-y-1 text-[#f2f0eb]/75">
            <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="block hover:text-[#ff3b1f]">{info.phone}</a>
            <a href={`mailto:${info.email}`} className="block hover:text-[#ff3b1f]">{info.email}</a>
          </p>
        </div>
        <nav aria-label="Footer">
          <p className={`${mono} ${red}`}>(D) Index</p>
          <ul className="mt-4 grid grid-cols-2 gap-1 text-[#f2f0eb]/75">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-[#ff3b1f]">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="overflow-hidden">
        <p aria-hidden className="sv-up text-center text-[25vw] leading-[0.72] font-bold tracking-[-0.07em] text-[#f2f0eb]">
          KESH<span className={red}>.</span>
        </p>
      </div>
      <div className={`${wrap} flex flex-wrap justify-between gap-4 border-t border-[#f2f0eb]/15 py-5 ${mono} text-[#f2f0eb]/45`}>
        <span>© 2026 {info.legalName}</span>
        <span>Bandra West · Mumbai · 19.0596° N 72.8295° E</span>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#ff3b1f] focus:px-4 focus:py-2 focus:text-[#0d0d0d]">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

/** Inner-page title: index number, a title in giant type and a row of facts. */
function Cover({ no, title, intro, meta, photo }: { no: string; title: string; intro: string; meta: [string, string][]; photo?: PhotoData }) {
  return (
    <section className="border-b border-[#f2f0eb]/15">
      <div className={`${wrap} pt-14 pb-12 md:pt-20`}>
        <div className="flex items-baseline justify-between gap-6">
          <span className={`ld-fade ${mono} ${red}`}>({no})</span>
          <span className={`ld-fade ${mono} text-[#f2f0eb]/45`}>Studio Kesh / {title.replace(".", "")}</span>
        </div>
        <h1
          className="ld-up mt-6 bg-cover bg-center text-[clamp(4rem,17vw,17rem)] leading-[0.82] font-bold tracking-[-0.065em] break-words"
          style={photo?.src ? { backgroundImage: img(photo), WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" } : undefined}
        >
          {title}
        </h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <p className="ld-up text-xl leading-snug text-[#f2f0eb]/80 lg:col-span-6 md:text-2xl" style={d(0.15)}>{intro}</p>
          <dl className="ld-up grid grid-cols-2 gap-px bg-[#f2f0eb]/15 lg:col-span-5 lg:col-start-8" style={d(0.25)}>
            {meta.map(([k, v]) => (
              <div key={k} className="bg-[#0d0d0d] p-4">
                <dt className={`${mono} text-[#f2f0eb]/45`}>{k}</dt>
                <dd className="mt-1 text-xl font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ no, title, note }: { no: string; title: ReactNode; note?: string }) {
  return (
    <div className="grid gap-6 border-t border-[#f2f0eb]/15 pt-6 lg:grid-cols-12">
      <span className={`sv-fade ${mono} ${red} lg:col-span-2`}>({no})</span>
      <h2 className="sv-up text-5xl leading-[0.9] font-bold tracking-[-0.045em] md:text-7xl lg:col-span-7">{title}</h2>
      {note && <p className="sv-fade text-[#f2f0eb]/60 lg:col-span-3">{note}</p>}
    </div>
  );
}

/** One appointment drawn to scale: a bar per phase, as wide as its minutes. */
function Timebar({ s, scale = MAX, labels = false }: { s: Service; scale?: number; labels?: boolean }) {
  const t = total(s);
  return (
    <div>
      <div className="flex h-3 w-full overflow-hidden bg-[#f2f0eb]/8" style={{ width: `${(t / scale) * 100}%` }}>
        {s.phases.map(([name, m], i) => (
          <span key={name} className="sv-clip-x h-full border-r-2 border-[#0d0d0d]" style={{ width: `${(m / t) * 100}%`, background: i % 2 ? "#ff3b1f" : "#f2f0eb", opacity: i % 2 ? 1 : 0.85 }} title={`${name}: ${m} min`} />
        ))}
      </div>
      {labels && (
        <ol className="mt-3 flex" style={{ width: `${(t / scale) * 100}%` }}>
          {s.phases.map(([name, m]) => (
            <li key={name} className="min-w-0 pr-2" style={{ width: `${(m / t) * 100}%` }}>
              <p className={`${mono} truncate text-[#f2f0eb]/55`}>{m}′</p>
              <p className="truncate text-sm font-bold">{name}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function Booking({ preset, title = "Book a chair." }: { preset?: string; title?: string }) {
  return (
    <section id="book" className="bg-[#ff3b1f] text-[#0d0d0d]">
      <div className={`${wrap} grid gap-14 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <p className={mono}>(Bk) Booking</p>
          <h2 className="sv-up mt-6 text-6xl leading-[0.88] font-bold tracking-[-0.05em] md:text-8xl">{title}</h2>
          <p className="mt-8 max-w-sm text-lg leading-snug">Confirmed within 30 minutes during studio hours. Fixed prices, no surcharge for long hair.</p>
          <p className={`mt-10 ${mono}`}>
            {info.phone} · {info.email}
          </p>
        </div>
        <div className="sv-up lg:col-span-6 lg:col-start-7">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: services.map((s) => `${s.n} ${s.s}`), defaultValue: preset, required: true, half: true },
              { name: "stylist", label: "Stylist", type: "select", options: [...team.map((t) => t.name), "First available"], half: true },
              { name: "date", label: "Date", type: "date", required: true, half: true },
              { name: "time", label: "Time", type: "time", half: true },
            ]}
            submitLabel="Request booking →"
            successTitle="Request received."
            successMessage="The desk confirms by WhatsApp within 30 minutes during studio hours."
            inputClassName="w-full border-0 border-b-2 border-[#0d0d0d] bg-transparent px-0 py-3 text-lg font-bold outline-none placeholder:text-[#0d0d0d]/40 focus:border-[#f2f0eb]"
            labelClassName="font-jetbrains text-[11px] uppercase tracking-[0.12em]"
            buttonClassName="mt-4 w-full bg-[#0d0d0d] px-8 py-5 text-left text-lg font-bold text-[#f2f0eb] transition hover:bg-[#f2f0eb] hover:text-[#0d0d0d]"
            successClassName="border-2 border-[#0d0d0d] p-8 text-2xl font-bold"
          />
        </div>
      </div>
    </section>
  );
}

function IndexTable({ compact = false }: { compact?: boolean }) {
  return (
    <div role="table" aria-label="Services and prices">
      <div role="row" className={`grid grid-cols-12 gap-4 border-b border-[#f2f0eb]/25 pb-3 ${mono} text-[#f2f0eb]/45 max-md:hidden`}>
        <span role="columnheader" className="col-span-1">No.</span>
        <span role="columnheader" className="col-span-4">Service</span>
        <span role="columnheader" className="col-span-4">Time, to scale</span>
        <span role="columnheader" className="col-span-2">Fixed price</span>
        <span role="columnheader" className="col-span-1 text-right">Go</span>
      </div>
      {services.map((s) => (
        <Link
          key={s.slug}
          href={to.service(s.slug)}
          role="row"
          className="group relative grid grid-cols-12 items-center gap-4 overflow-hidden border-b border-[#f2f0eb]/15 py-5 transition-colors hover:bg-[#ff3b1f] hover:text-[#0d0d0d] md:py-7"
        >
          <span role="cell" className={`col-span-2 pl-1 font-jetbrains text-sm md:col-span-1 ${red} group-hover:text-[#0d0d0d]`}>{s.n}</span>
          <span role="cell" className="col-span-10 text-3xl font-bold tracking-[-0.04em] md:col-span-4 md:text-5xl">{s.s}</span>
          <span role="cell" className="col-span-12 md:col-span-4">
            <span className="flex items-center gap-3">
              <span className="flex-1"><Timebar s={s} /></span>
              <span className="w-16 font-jetbrains text-xs">{s.d}</span>
            </span>
          </span>
          <span role="cell" className="col-span-8 text-2xl font-bold md:col-span-2">{s.price}</span>
          <span role="cell" className="col-span-4 flex justify-end md:col-span-1">
            <ArrowUpRight className="size-7 transition group-hover:rotate-45" aria-hidden />
          </span>
          {!compact && (
            <span className="pointer-events-none absolute top-1/2 right-[16%] hidden w-44 -translate-y-1/2 scale-90 rotate-3 opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100 xl:block">
              <Photo photo={s.photo} alt="" sizes="176px" frameClassName="aspect-[4/5]" />
            </span>
          )}
        </Link>
      ))}
    </div>
  );
}

function Team() {
  return (
    <section className={`${wrap} py-24 md:py-32`}>
      <SectionHead no="T" title={<>Seven stylists. <span className={red}>All senior.</span></>} note="No juniors practising on paying guests. Eight years minimum behind every chair." />
      <div className="mt-14 grid gap-px bg-[#f2f0eb]/15 md:grid-cols-3">
        {team.map((m, i) => (
          <figure key={m.name} className="sv-up group bg-[#0d0d0d] p-4">
            <div className="relative overflow-hidden">
              <Photo photo={p.team[i]} alt={`Portrait of ${m.name}`} sizes="(min-width:768px) 32vw, 100vw" frameClassName="aspect-[4/5]" className="grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
              <span className="absolute right-3 bottom-3 bg-[#ff3b1f] px-3 py-1.5 font-jetbrains text-xs text-[#0d0d0d]">{m.years} yrs</span>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4">
              <span className="text-2xl font-bold tracking-tight">{m.name}</span>
              <span className={`${mono} text-[#f2f0eb]/55`}>{m.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Home ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative overflow-hidden">
        <div className={`${wrap} pt-8 md:pt-12`}>
          <div className={`ld-fade flex flex-wrap justify-between gap-4 ${mono} text-[#f2f0eb]/55`}>
            <span>(00) Hair studio</span>
            <span>Chapel Road, Bandra West</span>
            <span className="max-sm:hidden">Est. 2016</span>
            <span className={red}>● Open today 10:00–21:00</span>
          </div>
          <h1 className="sr-only">Studio Kesh, a hair studio in Bandra West</h1>
          <p
            aria-hidden
            className="ld-scale mt-4 bg-cover bg-[center_30%] text-[31vw] leading-[0.78] font-bold tracking-[-0.08em] md:text-[29vw]"
            style={{ backgroundImage: img(p.hero, 2000), WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
          >
            KESH
          </p>
        </div>
        <div className={`${wrap} grid gap-10 pt-8 pb-16 lg:grid-cols-12`}>
          <p className="ld-up text-3xl leading-[1.02] font-bold tracking-[-0.035em] lg:col-span-6 md:text-5xl" style={d(0.3)}>
            Cuts designed for how hair <span className={red}>grows</span>, not for the photo you saved.
          </p>
          <div className="ld-up flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9" style={d(0.4)}>
            <p className="text-[#f2f0eb]/70">Eight chairs, seven senior stylists and one long colour bar in a former printing press. Fixed prices, printed on the index.</p>
            <div className="flex flex-wrap gap-3">
              <Link href={to.services} className="inline-flex items-center gap-2 bg-[#f2f0eb] px-6 py-3.5 font-bold text-[#0d0d0d] transition hover:bg-[#ff3b1f]">
                Open the index <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href={`${to.contact}#book`} className="inline-flex items-center gap-2 border border-[#f2f0eb]/30 px-6 py-3.5 font-bold transition hover:border-[#ff3b1f] hover:text-[#ff3b1f]">
                Book
              </Link>
            </div>
          </div>
        </div>
        <div className="overflow-hidden border-y border-[#f2f0eb]/15 bg-[#ff3b1f] py-3 text-[#0d0d0d]">
          <div className="marquee" style={{ "--speed": "38s" } as CSSProperties} aria-hidden>
            {[0, 1].map((k) => (
              <span key={k} className="flex shrink-0">
                {services.map((s) => (
                  <span key={s.slug} className="flex items-center gap-6 px-6 text-2xl font-bold tracking-tight whitespace-nowrap">
                    {s.s} <span className="font-jetbrains text-sm">{s.price}</span> ✕
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-24 md:py-32`}>
        <SectionHead no="01" title="The index." note="Every service, drawn to scale by how long it takes. Prices are fixed and include GST." />
        <div className="mt-14">
          <IndexTable />
        </div>
      </section>

      {/* Split: sticky photo, scrolling rules */}
      <section className="border-t border-[#f2f0eb]/15">
        <div className={`${wrap} grid gap-12 py-24 md:py-32 lg:grid-cols-2`}>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHead no="02" title="Six rules." />
            <div className="sv-clip mt-10 overflow-hidden">
              <Photo photo={p.about} sizes="(min-width:1024px) 46vw, 100vw" frameClassName="aspect-[4/3]" className="sv-zoom" />
            </div>
          </div>
          <ol>
            {propositions.map(([n, t, b]) => (
              <li key={n} className="sv-up border-b border-[#f2f0eb]/15 py-10 first:pt-0">
                <span className={`font-jetbrains text-sm ${red}`}>{n}</span>
                <h3 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.03em] md:text-4xl">{t}</h3>
                <p className="mt-3 max-w-lg text-[#f2f0eb]/65">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact sheet of work */}
      <section className="border-t border-[#f2f0eb]/15 py-24 md:py-32">
        <div className={wrap}>
          <SectionHead no="03" title="Recent work." note="Photographed in the studio's north light, no retouching." />
        </div>
        <div className="mt-14 grid grid-cols-2 gap-px bg-[#f2f0eb]/15 md:grid-cols-3 lg:grid-cols-6">
          {p.gallery.map((g, i) => (
            <figure key={g.id || i} className="sv-fade group relative bg-[#0d0d0d]">
              <Photo photo={g} sizes="(min-width:1024px) 17vw, 50vw" frameClassName="aspect-[3/4]" className="grayscale transition duration-700 group-hover:grayscale-0" />
              <figcaption className={`absolute top-2 left-2 bg-[#0d0d0d] px-2 py-1 ${mono}`}>F{String(i + 1).padStart(2, "0")}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Team />

      <section className="border-t border-[#f2f0eb]/15 py-24 md:py-32">
        <div className={wrap}>
          <SectionHead no="04" title={<>Said <span className={red}>after.</span></>} />
          <div className="mt-14 grid gap-px bg-[#f2f0eb]/15 md:grid-cols-3">
            {reviews.map((r, i) => (
              <figure key={r.n} className="sv-up flex flex-col justify-between gap-10 bg-[#0d0d0d] p-8 md:p-10">
                <span className={`font-jetbrains text-sm ${red}`}>R{i + 1}</span>
                <blockquote className="text-2xl leading-snug font-medium tracking-tight">{r.q}</blockquote>
                <figcaption className={`${mono} text-[#f2f0eb]/55`}>
                  {r.n} / {r.s}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Booking />
    </Page>
  );
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <Page current="about">
      <Cover no="02" title="Studio." photo={p.about} intro="A former printing press on Chapel Road, stripped back to concrete and daylight. Eight chairs, two basins, one long colour bar and a set of rules we don't break." meta={[["Founded", "2016"], ["Chairs", "8"], ["Stylists", "7, all senior"], ["Location", "Bandra West"]]} />

      <section className={`${wrap} py-24 md:py-32`}>
        <SectionHead no="02.1" title="Ten years, five lines." />
        <ol className="mt-14 grid gap-px bg-[#f2f0eb]/15 md:grid-cols-5">
          {timeline.map(([y, t], i) => (
            <li key={y} className="sv-up group bg-[#0d0d0d] p-6 transition hover:bg-[#ff3b1f] hover:text-[#0d0d0d]" style={d(i * 0.04)}>
              <p className="text-6xl font-bold tracking-[-0.06em]">{y}</p>
              <p className="mt-8 text-[#f2f0eb]/70 group-hover:text-[#0d0d0d]">{t}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-[#f2f0eb]/15">
        <div className={`${wrap} grid gap-12 py-24 md:py-32 lg:grid-cols-2`}>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHead no="02.2" title="The rules." />
            <p className="sv-fade mt-6 max-w-md text-[#f2f0eb]/65">Printed on the wall by the basins since 2016. New stylists read them on their first morning.</p>
          </div>
          <ol>
            {propositions.map(([n, t, b]) => (
              <li key={n} className="sv-up grid grid-cols-[4rem_1fr] gap-4 border-b border-[#f2f0eb]/15 py-8">
                <span className={`font-jetbrains text-sm ${red}`}>{n}</span>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight">{t}</h3>
                  <p className="mt-2 text-[#f2f0eb]/65">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-[#f2f0eb]/15 py-24">
        <div className={wrap}>
          <SectionHead no="02.3" title="The room." note="North light from the old press windows, concrete floors, and the long colour bar where the type racks used to stand." />
        </div>
        <div className="mt-14 grid gap-px bg-[#f2f0eb]/15 md:grid-cols-[2fr_1fr_1fr]">
          {[p.tall, p.gallery[2], p.gallery[3]].map((g, i) => (
            <div key={i} className="sv-fade bg-[#0d0d0d]">
              <Photo photo={g} sizes="(min-width:768px) 45vw, 100vw" frameClassName="aspect-[4/5] md:aspect-auto md:h-[34rem]" />
            </div>
          ))}
        </div>
      </section>

      <Team />
      <Booking title="Take a chair." />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  const groups = ["Cut", "Colour", "Care"] as const;
  return (
    <Page current="services">
      <Cover no="01" title="Index." intro="Six services in three groups. Each bar below is the appointment drawn to scale: white for time with your stylist, red for the hands-on part." meta={[["Services", "6"], ["From", "₹1,600"], ["Long hair", "No surcharge"], ["Prices", "Incl. GST"]]} />

      <section className={`${wrap} py-20`}>
        <IndexTable />
      </section>

      {groups.map((g, gi) => (
        <section key={g} className="border-t border-[#f2f0eb]/15">
          <div className={`${wrap} py-20 md:py-28`}>
            <SectionHead no={`1.${gi + 1}`} title={`${g}.`} />
            <div className="mt-14 grid gap-px bg-[#f2f0eb]/15 md:grid-cols-2">
              {services
                .filter((s) => s.group === g)
                .map((s) => (
                  <article key={s.slug} className="sv-up grid gap-6 bg-[#0d0d0d] p-6 sm:grid-cols-[10rem_1fr] md:p-8">
                    <Link href={to.service(s.slug)} className="block overflow-hidden">
                      <Photo photo={s.photo} sizes="160px" frameClassName="aspect-[4/5]" className="transition duration-700 hover:scale-105" />
                    </Link>
                    <div className="flex flex-col">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className={`font-jetbrains text-sm ${red}`}>{s.n}</span>
                        <span className="text-xl font-bold">{s.price}</span>
                      </div>
                      <h3 className="mt-2 text-3xl font-bold tracking-[-0.03em]">{s.s}</h3>
                      <p className="mt-3 text-[#f2f0eb]/65">{s.suits}</p>
                      <div className="mt-6">
                        <Timebar s={s} scale={total(s)} labels />
                      </div>
                      <Link href={to.service(s.slug)} className="mt-auto inline-flex items-center gap-2 pt-6 font-bold hover:text-[#ff3b1f]">
                        Spec sheet <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>
      ))}

      <Booking />
    </Page>
  );
}

/* ───────────────────────── Service detail ───────────────────────── */

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <section className="border-b border-[#f2f0eb]/15">
        <div className={`${wrap} pt-10 pb-14 md:pt-14`}>
          <nav aria-label="Breadcrumb" className={`ld-fade ${mono} text-[#f2f0eb]/55`}>
            <Link href={to.services} className="hover:text-[#ff3b1f]">Index</Link> / {s.group} / <span className={red}>{s.n}</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="ld-up text-[clamp(3.4rem,9vw,9rem)] leading-[0.85] font-bold tracking-[-0.06em]">
                <span className={`block font-jetbrains text-[0.25em] tracking-normal ${red}`}>{s.n}</span>
                {s.s}
              </h1>
              <p className="ld-up mt-8 max-w-2xl text-2xl leading-snug text-[#f2f0eb]/80" style={d(0.15)}>{s.lead}</p>
            </div>
            <div className="ld-scale relative overflow-hidden lg:col-span-4" style={d(0.1)}>
              <Photo photo={s.photo} priority sizes="(min-width:1024px) 30vw, 100vw" frameClassName="aspect-[4/5]" />
            </div>
          </div>
          <dl className="ld-up mt-12 grid grid-cols-2 gap-px bg-[#f2f0eb]/15 md:grid-cols-4" style={d(0.3)}>
            {[["Time", s.d], ["Fixed price", s.price], ["Upkeep", s.upkeep], ["Group", s.group]].map(([k, v]) => (
              <div key={k} className="bg-[#0d0d0d] p-5">
                <dt className={`${mono} text-[#f2f0eb]/45`}>{k}</dt>
                <dd className="mt-1 text-2xl font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${wrap} py-24 md:py-32`}>
        <SectionHead no="A" title="Minute by minute." note={`${total(s)} minutes in the chair, drawn to scale.`} />
        <div className="mt-14">
          <Timebar s={s} scale={total(s)} labels />
        </div>
        <ol className="mt-16 grid gap-px bg-[#f2f0eb]/15 md:grid-cols-2 lg:grid-cols-4">
          {s.phases.map(([name, m, body], i) => (
            <li key={name} className="sv-up bg-[#0d0d0d] p-6">
              <div className="flex items-baseline justify-between">
                <span className={`font-jetbrains text-sm ${red}`}>0{i + 1}</span>
                <span className="text-4xl font-bold tracking-tight">{m}′</span>
              </div>
              <h3 className="mt-6 text-2xl font-bold">{name}</h3>
              <p className="mt-2 text-[#f2f0eb]/65">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-[#f2f0eb]/15">
        <div className={`${wrap} grid gap-14 py-24 md:py-32 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <SectionHead no="B" title="Spec." />
            <p className="sv-up mt-10 text-lg leading-relaxed text-[#f2f0eb]/75">{s.text}</p>
            <p className="sv-up mt-8 border-l-2 border-[#ff3b1f] pl-5 text-xl">
              <span className={`${mono} ${red}`}>Suits</span>
              <br />
              {s.suits}
            </p>
          </div>
          <div className="grid gap-px self-start bg-[#f2f0eb]/15 lg:col-span-5 lg:col-start-8">
            {[["Included", s.includes], ["Afterwards", s.after]].map(([k, list]) => (
              <div key={k as string} className="sv-up bg-[#0d0d0d] p-6">
                <p className={`${mono} ${red}`}>{k as string}</p>
                <ul className="mt-4 space-y-2">
                  {(list as string[]).map((x, i) => (
                    <li key={x} className="flex gap-3">
                      <span className="font-jetbrains text-xs text-[#f2f0eb]/40">{String(i + 1).padStart(2, "0")}</span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#f2f0eb]/15">
        <div className={`${wrap} grid gap-12 py-24 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <SectionHead no="C" title="Q&A." />
          </div>
          <Faq
            name={`sk-${s.slug}`}
            items={s.faq}
            className="border-t border-[#f2f0eb]/25 lg:col-span-7 lg:col-start-6"
            itemClassName="border-b border-[#f2f0eb]/15"
            summaryClassName="py-6 text-2xl font-bold tracking-tight"
            answerClassName="pb-6 text-lg text-[#f2f0eb]/70"
            icon={<Plus className="size-6 text-[#ff3b1f]" />}
          />
        </div>
      </section>

      <section className="border-t border-[#f2f0eb]/15 py-20">
        <div className={wrap}>
          <p className={`${mono} ${red}`}>(D) Also on the index</p>
          <ul className="mt-6">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={to.service(o.slug)} className="group flex items-baseline justify-between gap-4 border-b border-[#f2f0eb]/15 py-4 hover:text-[#ff3b1f]">
                  <span className="text-2xl font-bold tracking-tight md:text-3xl">
                    <span className="mr-4 font-jetbrains text-sm">{o.n}</span>
                    {o.s}
                  </span>
                  <span className="font-jetbrains text-sm">{o.price} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Booking preset={`${s.n} ${s.s}`} title={`Book ${s.n}.`} />
    </Page>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover no="04" title="Contact." intro="First floor of the old printing press on Chapel Road, two minutes from Hill Road. The desk answers the phone and WhatsApp during studio hours." meta={[["Reply", "30 min"], ["Floor", "First"], ["Parking", "Street"], ["Station", "Bandra"]]} />

      <section className={`${wrap} grid gap-px bg-[#f2f0eb]/15 py-px md:grid-cols-3`}>
        {[
          ["Address", info.address, "https://maps.google.com/?q=Chapel+Road+Bandra+West+Mumbai", "Open map"],
          ["Phone / WhatsApp", info.phone, `tel:${info.phone.replace(/\s/g, "")}`, "Call the desk"],
          ["Email", info.email, `mailto:${info.email}`, "Write"],
        ].map(([k, v, href, cta]) => (
          <a key={k} href={href} className="sv-up group flex flex-col justify-between gap-12 bg-[#0d0d0d] p-8 transition hover:bg-[#ff3b1f] hover:text-[#0d0d0d]">
            <span className={`${mono} text-[#f2f0eb]/55 group-hover:text-[#0d0d0d]`}>{k}</span>
            <span className="text-2xl leading-tight font-bold tracking-tight break-words md:text-3xl">{v}</span>
            <span className="inline-flex items-center gap-2 font-bold">
              {cta} <ArrowUpRight className="size-5" aria-hidden />
            </span>
          </a>
        ))}
      </section>

      <section className={`${wrap} grid gap-14 py-24 md:py-32 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <SectionHead no="4.1" title="Hours." />
          <ul className="mt-10">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
              <li key={day} className="sv-up grid grid-cols-[4rem_1fr_auto] items-center gap-4 border-b border-[#f2f0eb]/15 py-4">
                <span className="font-bold">{day}</span>
                <span className="relative h-2 bg-[#f2f0eb]/10">
                  {i > 0 && <span className="absolute inset-y-0 bg-[#ff3b1f]" style={{ left: `${(2 / 14) * 100}%`, right: 0 }} />}
                </span>
                <span className={`w-28 text-right font-jetbrains text-sm ${i ? "" : "text-[#f2f0eb]/40"}`}>{i ? "10:00–21:00" : "Closed"}</span>
              </li>
            ))}
          </ul>
          <p className={`mt-4 ${mono} text-[#f2f0eb]/45`}>Bar: 08:00 → 22:00</p>
        </div>
        <figure className="sv-scale lg:col-span-6 lg:col-start-7">
          <svg viewBox="0 0 600 460" className="w-full border border-[#f2f0eb]/15" role="img" aria-label="Map: Studio Kesh on Chapel Road, off Hill Road, a short walk from Bandra station">
            {Array.from({ length: 12 }, (_, k) => (
              <g key={k}>
                <path d={`M${k * 50} 0 V460`} stroke="#f2f0eb" strokeOpacity="0.06" />
                <path d={`M0 ${k * 40} H600`} stroke="#f2f0eb" strokeOpacity="0.06" />
              </g>
            ))}
            <path d="M0 330 L600 250" stroke="#f2f0eb" strokeOpacity="0.5" strokeWidth="10" />
            <path d="M250 0 L300 460" stroke="#f2f0eb" strokeOpacity="0.3" strokeWidth="6" />
            <text x="20" y="315" className="fill-[#f2f0eb]/70 font-jetbrains text-[11px] uppercase">Hill Road</text>
            <text x="310" y="40" className="fill-[#f2f0eb]/70 font-jetbrains text-[11px] uppercase">Chapel Road</text>
            <rect x="262" y="140" width="22" height="22" fill="#ff3b1f" />
            <text x="296" y="157" className="fill-[#ff3b1f] text-[18px] font-bold">Studio Kesh</text>
            <path d="M560 440 L560 255 L280 290 L274 162" fill="none" stroke="#ff3b1f" strokeWidth="2" strokeDasharray="6 6" />
            <text x="470" y="452" className="fill-[#f2f0eb]/70 font-jetbrains text-[11px] uppercase">Bandra stn →</text>
          </svg>
          <figcaption className={`mt-3 ${mono} text-[#f2f0eb]/45`}>Fig. 1 — not to scale. Ten minutes on foot from the station.</figcaption>
        </figure>
      </section>

      <Booking />
    </Page>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqPage() {
  const groups = Object.entries(qa);
  return (
    <Page current="faq">
      <Cover no="03" title="Q&A." intro="Questions guests ask most often, answered in as few words as possible. Anything else: write to the desk." meta={[["Questions", String(groups.reduce((a, [, q]) => a + q.length, 0))], ["Reply time", "30 min"], ["Topics", String(groups.length)], ["Desk", info.phone]]} />
      <section className={`${wrap} py-20 md:py-28`}>
        {groups.map(([k, items]) => (
          <div key={k} className="grid gap-6 border-t border-[#f2f0eb]/15 py-10 lg:grid-cols-12">
            <h2 className="sv-up text-3xl font-bold tracking-tight lg:col-span-4">
              <span className={`mr-3 font-jetbrains text-sm ${red}`}>{k.slice(0, 4)}</span>
              {k.slice(5)}
            </h2>
            <Faq
              name="sk-faq"
              items={items}
              className="lg:col-span-8"
              itemClassName="border-b border-[#f2f0eb]/15 last:border-0"
              summaryClassName="py-5 text-xl font-bold"
              answerClassName="pb-6 text-lg text-[#f2f0eb]/70"
              icon={<Plus className="size-5 text-[#ff3b1f]" />}
            />
          </div>
        ))}
      </section>
      <Booking title="Ask the desk." />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

function Legal({ current, title, sections }: { current: PageKey; title: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover no={current === "privacy" ? "L1" : "L2"} title={title} intro={`How ${info.legalName}, trading as ${info.business}, handles bookings, payments and your personal information.`} meta={[["Updated", info.updated], ["Sections", String(sections.length)], ["Law", "India"], ["Contact", info.email]]} />
      <section className={`${wrap} py-20`}>
        <LegalArticle
          sections={sections}
          number={(i) => `${String(i + 1).padStart(2, "0")}`}
          c={{
            tocTitle: `${mono} ${red}`,
            tocLink: "text-sm text-[#f2f0eb]/65 hover:text-[#ff3b1f] [&>span]:font-jetbrains [&>span]:text-[#ff3b1f]",
            section: "border-t border-[#f2f0eb]/15 py-10 first:border-0 first:pt-0",
            h2: "text-3xl font-bold tracking-tight",
            num: "mr-3 font-jetbrains text-base text-[#ff3b1f] align-middle",
            p: "mt-4 leading-relaxed text-[#f2f0eb]/75",
            ul: "mt-4 space-y-2",
            li: "flex gap-3 leading-relaxed text-[#f2f0eb]/75 before:mt-2.5 before:size-1.5 before:shrink-0 before:bg-[#ff3b1f] before:content-['']",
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
    privacy: () => <Legal current="privacy" title="Privacy." sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title="Terms." sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, s }) => ({ slug, name: s })),
};

export default site;
