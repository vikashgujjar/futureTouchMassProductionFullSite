import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Clock, MapPin, Phone, Plus, ScanFace, X } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { Photo as PhotoData } from "@/types/template";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { concerns, faq, info, layers, links, p, reviews, rooms, services, team, to, type Service } from "./data";

/*
 * Lumière Skin & Spa, the website: "Light & Layers". The landing page's frosted blue glass becomes a pearl-white
 * clinic seen through a dermatoscope: a lens with measuring ticks, a spectrum of light as the accent, the skin drawn
 * as a cross-section with every treatment placed at the depth it works, and each plan written up like a prescription.
 */

const serif = "font-instrument-serif tracking-[-0.01em]";
const label = "text-[11px] font-medium tracking-[0.24em] uppercase text-[#4f7d96]";
const wrap = "mx-auto max-w-[1320px] px-5 md:px-10";
const spectrum = "bg-[linear-gradient(90deg,#f6c9b0,#eab8d6,#b9c3f2,#a9dcef)]";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const strata = ["#f6e7df", "#efd2c6", "#e2b5a6", "#c98f80"];

/* ───────────────────────── Optics ───────────────────────── */

/** A photograph seen through a dermatoscope: a round lens, a ring of measuring ticks and a crosshair. */
function Lens({ photo, alt, priority, className = "", caption = "×40 · polarised" }: { photo: PhotoData; alt?: string; priority?: boolean; className?: string; caption?: string }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <svg viewBox="0 0 200 200" className="lm-spin absolute inset-0 size-full text-[#4f7d96]" aria-hidden>
        {Array.from({ length: 72 }, (_, i) => (
          <line key={i} x1="100" y1="2" x2="100" y2={i % 6 ? 6 : 11} stroke="currentColor" strokeWidth={i % 6 ? 0.5 : 0.9} transform={`rotate(${i * 5} 100 100)`} />
        ))}
      </svg>
      <div className="absolute inset-[7%] overflow-hidden rounded-full shadow-[0_40px_80px_-30px_rgb(16_29_38/0.45),inset_0_0_0_1px_rgb(255_255_255/0.6)]">
        <Photo photo={photo} alt={alt} priority={priority} sizes="(min-width:1024px) 40vw, 90vw" frameClassName="absolute inset-0" className="ld-scale" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_55%,rgb(16_29_38/0.35))]" />
        <span aria-hidden className="absolute top-1/2 left-[42%] h-px w-[16%] bg-white/80" />
        <span aria-hidden className="absolute top-[42%] left-1/2 h-[16%] w-px bg-white/80" />
      </div>
      <span className="absolute bottom-[8%] left-[6%] rounded-full bg-white/80 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-[#101d26] uppercase backdrop-blur">{caption}</span>
    </div>
  );
}

/** Where in the skin a treatment works: four layers, the active one lit. */
function Depth({ depth, compact }: { depth: number; compact?: boolean }) {
  return (
    <div className={compact ? "flex gap-1" : "space-y-1.5"} role="img" aria-label={`Works at: ${layers[depth]}`}>
      {layers.map((l, i) => (
        <div
          key={l}
          className={compact ? `h-2 flex-1 rounded-full ${i <= depth ? "" : "opacity-25"}` : `flex items-center justify-between rounded-lg px-4 py-3 text-sm transition ${i === depth ? "text-[#101d26] shadow-lg ring-2 ring-[#101d26]" : i < depth ? "text-[#101d26]/70" : "text-[#101d26]/40 opacity-60"}`}
          style={{ background: strata[i] }}
        >
          {!compact && (
            <>
              <span>{l}</span>
              {i === depth && <span className={label}>Works here</span>}
            </>
          )}
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo() {
  return (
    <Link href={to.home} className="group flex items-baseline gap-2" aria-label="Lumière Skin & Spa, home">
      <span className={`${serif} text-[2rem] leading-none`}>Lumière</span>
      <span className="text-[10px] tracking-[0.3em] text-[#101d26]/55 uppercase">skin &amp; spa</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(243_241_237/calc(0.55+var(--sh)*0.4))] backdrop-blur-xl">
      <div className={`${wrap} flex h-[72px] items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-[#101d26]/10 bg-white/50 p-1 md:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm transition ${l.key === active ? "bg-[#101d26] text-white" : "text-[#101d26]/70 hover:text-[#101d26]"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#consult`} className="hidden items-center gap-2 rounded-full bg-[#101d26] px-5 py-2.5 text-sm text-white transition hover:bg-[#4f7d96] sm:inline-flex">
            <ScanFace className="size-4" aria-hidden /> Book a skin scan
          </Link>
          <Menu
            id="lm-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<ScanFace className="size-5" aria-hidden />}
            buttonClassName="md:hidden grid size-11 place-items-center rounded-full bg-[#101d26] text-white"
            panelClassName="bg-[#f3f1ed] p-6 text-[#101d26]"
            top={<Logo />}
            closeClassName="rounded-full border border-[#101d26]/20 px-4 py-2 text-sm"
            linkClassName={`block border-b border-[#101d26]/10 py-4 text-5xl ${serif} transition hover:text-[#4f7d96]`}
            currentClassName="italic text-[#4f7d96]"
            bottom={<p className="text-sm text-[#101d26]/60">{info.phone} · Mon–Sat 10–20</p>}
          />
        </div>
      </div>
      <div aria-hidden className={`h-px ${spectrum} opacity-[calc(0.4+var(--sh)*0.6)]`} />
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#101d26] text-[#f3f1ed]">
      <div aria-hidden className={`absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full ${spectrum} opacity-25 blur-3xl`} />
      <div className={`${wrap} relative pt-24 pb-10`}>
        <p className={`${serif} max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.95]`}>
          Healthy skin is a plan, <em className="text-[#a9dcef]">not a product.</em>
        </p>
        <div className="mt-16 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-[#a9dcef] uppercase">Clinic</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{info.address}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.24em] text-[#a9dcef] uppercase">Hours</p>
            {info.hours.map(([a, b]) => (
              <p key={a} className="mt-3 text-sm text-white/70">{a}<br />{b}</p>
            ))}
          </div>
          <div>
            <p className="text-[11px] tracking-[0.24em] text-[#a9dcef] uppercase">Talk to us</p>
            <p className="mt-3 text-sm text-white/70">
              <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="hover:text-white">{info.phone}</a>
              <br />
              <a href={`mailto:${info.email}`} className="hover:text-white">{info.email}</a>
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="text-[11px] tracking-[0.24em] text-[#a9dcef] uppercase">Pages</p>
            <ul className="mt-3 grid grid-cols-2 gap-1 text-sm text-white/70">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-14 text-xs text-white/40">© 2026 {info.legalName}. Treatments are performed after a consultation; results vary from person to person.</p>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#101d26] focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

function Cover({ kicker, title, italic, intro, photo, readout }: { kicker: string; title: string; italic: string; intro: string; photo?: PhotoData; readout?: [string, string][] }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className={`absolute -top-48 -right-40 size-[40rem] rounded-full ${spectrum} opacity-40 blur-3xl`} />
      <div className={`${wrap} relative grid items-center gap-12 pt-16 pb-20 md:pt-24 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-up ${label}`}>{kicker}</p>
          <h1 className={`mt-6 ${serif} text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.9]`}>
            <span className="ld-blur block">{title}</span>
            <em className="ld-blur block text-[#4f7d96]" style={d(0.12)}>{italic}</em>
          </h1>
          <p className="ld-up mt-8 max-w-xl text-lg leading-relaxed text-[#101d26]/70" style={d(0.25)}>{intro}</p>
          {readout && (
            <dl className="ld-up mt-10 flex flex-wrap gap-3" style={d(0.35)}>
              {readout.map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-[#101d26]/10 bg-white/60 px-5 py-3 backdrop-blur">
                  <dt className="text-[10px] tracking-[0.2em] text-[#101d26]/50 uppercase">{k}</dt>
                  <dd className={`${serif} text-2xl`}>{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {photo && (
          <div className="ld-scale lg:col-span-5" style={d(0.15)}>
            <Lens photo={photo} priority className="mx-auto max-w-md" />
          </div>
        )}
      </div>
    </section>
  );
}

function Heading({ kicker, children, className = "" }: { kicker: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${label}`}>{kicker}</p>
      <h2 className={`sv-up mt-4 ${serif} text-5xl leading-[0.95] md:text-6xl`}>{children}</h2>
    </div>
  );
}

/** A treatment as a glass slide: photo, depth strip and the numbers that matter. */
function Slide({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className="group relative block overflow-hidden rounded-[1.75rem] border border-[#101d26]/10 bg-white/70 p-3 backdrop-blur transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(16_29_38/0.4)]">
      <div className="relative overflow-hidden rounded-[1.25rem]">
        <Photo photo={s.photo} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 90vw" frameClassName="aspect-[4/3]" className="transition duration-[1.2s] group-hover:scale-105" />
        <span className="absolute top-3 left-3 rounded-full bg-white/85 px-3 py-1 text-[10px] tracking-[0.2em] uppercase backdrop-blur">Slide {String(i + 1).padStart(2, "0")}</span>
        <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-[#101d26] text-white transition group-hover:rotate-45">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
      <div className="px-3 pt-5 pb-3">
        <h3 className={`${serif} text-3xl leading-tight`}>{s.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-[#101d26]/65">{s.desc}</p>
        <div className="mt-5">
          <Depth depth={s.depth} compact />
          <p className="mt-2 text-[11px] tracking-[0.15em] text-[#101d26]/55 uppercase">Depth: {layers[s.depth]}</p>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-[#101d26]/10 pt-4 text-sm">
          <span className="text-[#101d26]/60">{s.time} · downtime {s.downtime.toLowerCase()}</span>
          <span className={`${serif} text-2xl`}>{s.price}</span>
        </div>
      </div>
    </Link>
  );
}

/** The skin in cross-section, with each treatment pinned at the depth it reaches. */
function Strata() {
  return (
    <section className="py-24 md:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Heading kicker="Cross-section">
              One layer <em className="text-[#4f7d96]">at a time.</em>
            </Heading>
            <p className="sv-fade mt-6 max-w-sm leading-relaxed text-[#101d26]/70">The deeper a treatment works, the longer results take and the more they last. This is where each of ours reaches.</p>
          </div>
        </div>
        <div className="sv-scale lg:col-span-8">
          <div className="overflow-hidden rounded-[2rem] border border-[#101d26]/10">
            {layers.map((l, i) => {
              const here = services.filter((s) => s.depth === i);
              return (
                <div key={l} className="relative grid min-h-28 grid-cols-[7rem_1fr] items-center gap-4 px-5 py-6 md:grid-cols-[10rem_1fr] md:px-8" style={{ background: strata[i] }}>
                  <div>
                    <p className="text-[10px] tracking-[0.2em] text-[#101d26]/55 uppercase">Layer {i + 1}</p>
                    <p className={`${serif} text-2xl`}>{l}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {here.length ? (
                      here.map((s) => (
                        <Link key={s.slug} href={to.service(s.slug)} className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm shadow-sm transition hover:bg-[#101d26] hover:text-white">
                          <span className="size-2 rounded-full bg-[#4f7d96]" /> {s.name}
                        </Link>
                      ))
                    ) : (
                      <span className="text-sm text-[#101d26]/50 italic">Reached only by medical procedures; we&apos;ll refer you if you need them.</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <Heading kicker="Your care team" className="max-w-2xl">
          Doctors write the plan. <em className="text-[#4f7d96]">Therapists carry it out.</em>
        </Heading>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.n} className="sv-up group">
              <div className="relative overflow-hidden rounded-[2rem]">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5]" className="transition duration-[1.2s] group-hover:scale-105" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 text-xs backdrop-blur">{m.c}</span>
              </div>
              <figcaption className="mt-5">
                <p className={`${serif} text-3xl`}>{m.n}</p>
                <p className="mt-1 text-sm text-[#101d26]/60">{m.r}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consult({ preset, title = "Start with a skin scan." }: { preset?: string; title?: string }) {
  return (
    <section id="consult" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className={`absolute inset-x-0 top-0 h-px ${spectrum}`} />
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="15 minutes · ₹500, adjusted against treatment">{title}</Heading>
          <ol className="mt-10 space-y-5">
            {[["Scan", "3D imaging of pores, pigment, redness and texture."], ["Consult", "A dermatologist reads the scan with you."], ["Plan", "A written plan: treatments, timings, homecare and cost."]].map(([t, b], i) => (
              <li key={t} className="sv-up flex gap-5">
                <span className={`grid size-10 shrink-0 place-items-center rounded-full ${spectrum} ${serif} text-xl`}>{i + 1}</span>
                <span>
                  <span className={`${serif} block text-2xl`}>{t}</span>
                  <span className="text-[#101d26]/65">{b}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="sv-up rounded-[2rem] border border-[#101d26]/10 bg-white/70 p-6 shadow-[0_40px_80px_-50px_rgb(16_29_38/0.5)] backdrop-blur md:p-10 lg:col-span-6 lg:col-start-7">
          <ContactForm
            fields={[
              { name: "name", label: "Full name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "concern", label: "Main concern", type: "select", options: concerns, required: true, half: true },
              { name: "treatment", label: "Interested in", type: "select", options: [...services.map((s) => s.name), "Not sure yet"], defaultValue: preset ?? "Not sure yet", half: true },
              { name: "date", label: "Preferred day", type: "date", required: true, half: true },
              { name: "time", label: "Preferred time", type: "time", half: true },
              { name: "notes", label: "Medication, allergies or anything we should know", type: "textarea", rows: 3 },
            ]}
            submitLabel="Request my skin scan"
            successTitle="Scan requested."
            successMessage="Our clinic coordinator will call within a working day to confirm your slot."
            inputClassName="w-full rounded-xl border border-[#101d26]/15 bg-white px-4 py-3 text-[#101d26] outline-none transition focus:border-[#4f7d96] focus:ring-4 focus:ring-[#a9dcef]/40"
            labelClassName="text-xs font-medium text-[#101d26]/70"
            buttonClassName="mt-2 w-full rounded-full bg-[#101d26] px-6 py-4 text-sm text-white transition hover:bg-[#4f7d96]"
            successClassName={`py-10 text-center ${serif} text-4xl`}
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Home ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative overflow-hidden">
        <div aria-hidden className={`absolute -top-60 left-1/3 size-[48rem] rounded-full ${spectrum} opacity-45 blur-3xl`} />
        <div className={`${wrap} relative grid min-h-[86svh] items-center gap-12 py-16 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <p className={`ld-up ${label}`}>Dermatologist-led skin clinic · Aundh, Pune</p>
            <h1 className={`mt-6 ${serif} text-[clamp(3.6rem,9.6vw,9.4rem)] leading-[0.86]`}>
              <span className="ld-blur block">Skin, seen</span>
              <em className="ld-blur block text-[#4f7d96]" style={d(0.12)}>in layers.</em>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#101d26]/70" style={d(0.25)}>
              Every plan starts with a 3D skin scan and a dermatologist, then treatments chosen for the depth your concern sits at. No guesswork, no shelf of products.
            </p>
            <div className="ld-up mt-10 flex flex-wrap items-center gap-4" style={d(0.35)}>
              <Link href={`${to.contact}#consult`} className="inline-flex items-center gap-2 rounded-full bg-[#101d26] px-7 py-4 text-white transition hover:bg-[#4f7d96]">
                Book a skin scan <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href={to.services} className="rounded-full border border-[#101d26]/20 px-7 py-4 transition hover:bg-white">See treatments</Link>
            </div>
            <dl className="ld-up mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-[#101d26]/10 pt-6" style={d(0.45)}>
              {[["12,400+", "skin scans"], ["14 yrs", "in practice"], ["4.9★", "patient rating"]].map(([v, k]) => (
                <div key={k}>
                  <dd className={`${serif} text-4xl`}>{v}</dd>
                  <dt className="mt-1 text-xs text-[#101d26]/55">{k}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative lg:col-span-5">
            <Lens photo={p.hero} priority className="ld-scale mx-auto max-w-[30rem]" />
            <div className="ld-right absolute top-[12%] -left-2 rounded-2xl border border-white/70 bg-white/75 px-4 py-3 shadow-xl backdrop-blur md:-left-6" style={d(0.5)}>
              <p className="text-[10px] tracking-[0.2em] text-[#101d26]/55 uppercase">Hydration</p>
              <p className={`${serif} text-3xl`}>+38%</p>
            </div>
            <div className="ld-left absolute right-0 bottom-[14%] rounded-2xl border border-white/70 bg-white/75 px-4 py-3 shadow-xl backdrop-blur" style={d(0.6)}>
              <p className="text-[10px] tracking-[0.2em] text-[#101d26]/55 uppercase">Pore visibility</p>
              <p className={`${serif} text-3xl`}>−24%</p>
            </div>
            <p className="mt-3 text-center text-[11px] text-[#101d26]/45">Illustrative readout after a course of treatment.</p>
          </div>
        </div>
      </section>

      {/* Concern finder */}
      <section className="py-24">
        <div className={wrap}>
          <Heading kicker="Start with what bothers you" className="max-w-2xl">
            Four concerns, <em className="text-[#4f7d96]">four routes.</em>
          </Heading>
          <div className="sv-kids mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {concerns.map((c, i) => {
              const fit = services.filter((s) => s.concerns.includes(c));
              return (
                <div key={c} className="relative overflow-hidden rounded-[1.75rem] border border-[#101d26]/10 bg-white/60 p-6 backdrop-blur">
                  <span aria-hidden className={`absolute -top-10 -right-10 size-32 rounded-full ${spectrum} opacity-60 blur-2xl`} style={{ filter: `hue-rotate(${i * 40}deg) blur(40px)` }} />
                  <p className="text-[10px] tracking-[0.2em] text-[#101d26]/50 uppercase">Concern {i + 1}</p>
                  <h3 className={`mt-3 ${serif} text-3xl leading-tight`}>{c}</h3>
                  <ul className="mt-6 space-y-2">
                    {fit.map((s) => (
                      <li key={s.slug}>
                        <Link href={to.service(s.slug)} className="group flex items-center justify-between border-b border-[#101d26]/10 pb-2 text-sm hover:text-[#4f7d96]">
                          {s.name}
                          <ArrowRight className="size-3.5 transition group-hover:translate-x-1" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Strata />

      <section className="py-24">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading kicker="The treatment slides">
              Under <em className="text-[#4f7d96]">the lens.</em>
            </Heading>
            <Link href={to.services} className="sv-fade inline-flex items-center gap-2 border-b border-[#101d26] pb-1 text-sm">Compare all treatments <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Slide key={s.slug} s={s} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews on a light table */}
      <section className="relative overflow-hidden bg-[#101d26] py-24 text-[#f3f1ed] md:py-32">
        <div aria-hidden className={`absolute -bottom-60 -left-40 size-[40rem] rounded-full ${spectrum} opacity-25 blur-3xl`} />
        <div className={`${wrap} relative`}>
          <p className="sv-fade text-[11px] tracking-[0.24em] text-[#a9dcef] uppercase">Patient notes</p>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.n} className="sv-up border-t border-white/20 pt-8">
                <blockquote className={`${serif} text-3xl leading-[1.15]`}>“{r.q}”</blockquote>
                <figcaption className="mt-6 text-sm text-white/60">{r.n} · {r.s}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Team />
      <Consult />
    </Page>
  );
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <Page current="about">
      <Cover
        kicker="The clinic"
        title="Quiet rooms,"
        italic="careful hands."
        intro="Dr. Neha Deshpande opened Lumière to do one thing well: treat skin with a plan, measured and reviewed, instead of selling facials by the dozen."
        photo={p.about}
      />

      <section className="py-24">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Floor plan · 4th floor, Westend Mall">
              Five rooms, <em className="text-[#4f7d96]">one route.</em>
            </Heading>
            <p className="sv-fade mt-6 max-w-sm leading-relaxed text-[#101d26]/70">You start in the analysis room and end in the quiet lounge with tea and an aftercare chat. Nobody waits in a corridor.</p>
          </div>
          <div className="sv-scale grid auto-rows-[7.5rem] grid-cols-6 gap-2 rounded-[2rem] border border-[#101d26]/15 bg-white/60 p-3 [background-image:linear-gradient(rgb(16_29_38/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(16_29_38/0.05)_1px,transparent_1px)] [background-size:20px_20px] lg:col-span-7">
            {rooms.map((r, i) => (
              <div key={r.id} className={`${r.c} relative flex flex-col justify-between rounded-2xl border border-[#101d26]/15 p-4`} style={{ background: `${strata[i % 4]}cc` }}>
                <span className={`grid size-8 place-items-center rounded-full bg-[#101d26] text-xs text-white`}>{r.id}</span>
                <span>
                  <span className={`${serif} block text-xl leading-tight`}>{r.name}</span>
                  <span className="text-xs text-[#101d26]/60">{r.note}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className={`${wrap} grid gap-5 md:grid-cols-3`}>
          {[
            ["Measured", "Every course starts and ends with a scan, so you can see what changed, not just feel it."],
            ["Written down", "Your plan is a document: treatments, dates, homecare, prices. Nothing is added on the day."],
            ["Right for Indian skin", "Peels, energy settings and aftercare chosen with pigmentation risk in mind, always."],
          ].map(([t, b], i) => (
            <div key={t} className="sv-up rounded-[2rem] border border-[#101d26]/10 bg-white/60 p-8 backdrop-blur">
              <span className={`inline-block h-1.5 w-16 rounded-full ${spectrum}`} />
              <p className="mt-6 text-[10px] tracking-[0.2em] text-[#101d26]/50 uppercase">Principle {i + 1}</p>
              <h3 className={`mt-2 ${serif} text-4xl`}>{t}</h3>
              <p className="mt-4 leading-relaxed text-[#101d26]/70">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <Team />
      <Consult />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  const most = Math.max(...services.map((s) => s.downDays));
  return (
    <Page current="services">
      <Cover kicker="Treatments" title="Four treatments," italic="compared honestly." intro="What each one does, how deep it works, how long you'll look pink for, and when you'll see a difference." />

      <section className="pb-24">
        <div className={wrap}>
          <div className="sv-up overflow-x-auto rounded-[2rem] border border-[#101d26]/10 bg-white/70 backdrop-blur">
            <table className="w-full min-w-[760px] text-left">
              <caption className="sr-only">Treatments compared by depth, downtime, sessions and price</caption>
              <thead>
                <tr className="border-b border-[#101d26]/10">
                  {["Treatment", "Depth", "Downtime", "Sessions", "Visible", "Price"].map((h) => (
                    <th key={h} scope="col" className="px-6 py-5 text-[10px] font-medium tracking-[0.2em] text-[#101d26]/50 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug} className="border-b border-[#101d26]/10 last:border-0 hover:bg-white">
                    <th scope="row" className="px-6 py-5 font-normal">
                      <Link href={to.service(s.slug)} className={`${serif} text-2xl hover:text-[#4f7d96]`}>{s.name}</Link>
                    </th>
                    <td className="w-40 px-6 py-5">
                      <Depth depth={s.depth} compact />
                      <span className="mt-1 block text-xs text-[#101d26]/55">{layers[s.depth]}</span>
                    </td>
                    <td className="w-44 px-6 py-5">
                      <div className="h-2 rounded-full bg-[#101d26]/10">
                        <div className={`h-full rounded-full ${spectrum}`} style={{ width: `${Math.max(4, (s.downDays / most) * 100)}%` }} />
                      </div>
                      <span className="mt-1 block text-xs text-[#101d26]/60">{s.downtime}</span>
                    </td>
                    <td className="px-6 py-5 text-sm text-[#101d26]/70">{s.sessions}</td>
                    <td className="px-6 py-5 text-sm text-[#101d26]/70">{s.visible}</td>
                    <td className={`px-6 py-5 ${serif} text-2xl`}>{s.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="sv-kids mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Slide key={s.slug} s={s} i={i} />
            ))}
          </div>
        </div>
      </section>

      <Strata />
      <Consult />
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
      <Cover
        kicker={`Slide ${String(i + 1).padStart(2, "0")} · ${s.concerns.join(" · ")}`}
        title={s.name.split(" ").slice(0, -1).join(" ") || s.name}
        italic={s.name.split(" ").length > 1 ? (s.name.split(" ").at(-1) as string) : ""}
        intro={s.lead}
        photo={s.photo}
        readout={[["Time", s.time], ["Downtime", s.downtime], ["Sessions", s.sessions], ["Price", s.price]]}
      />

      <section className="pb-24">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="text-sm text-[#101d26]/55">
            <Link href={to.services} className="hover:text-[#101d26]">Treatments</Link> / <span className="text-[#101d26]">{s.name}</span>
          </nav>
          <div className="mt-12 grid gap-14 lg:grid-cols-12">
            <div className="sv-up lg:col-span-4">
              <p className={label}>How deep it works</p>
              <div className="mt-5">
                <Depth depth={s.depth} />
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Heading kicker="How it works">
                What happens <em className="text-[#4f7d96]">in the skin.</em>
              </Heading>
              <p className="sv-fade mt-6 text-xl leading-relaxed text-[#101d26]/75">{s.how}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Week-by-week */}
      <section className="bg-[#101d26] py-24 text-[#f3f1ed]">
        <div className={wrap}>
          <p className="sv-fade text-[11px] tracking-[0.24em] text-[#a9dcef] uppercase">What to expect · visible {s.visible.toLowerCase()}</p>
          <h2 className={`sv-up mt-4 ${serif} text-5xl md:text-6xl`}>Week by week.</h2>
          <ol className="relative mt-14 grid gap-8 md:grid-cols-4">
            <span aria-hidden className={`sv-clip-x absolute top-[11px] right-0 left-0 hidden h-0.5 md:block ${spectrum}`} />
            {s.timeline.map(([t, b]) => (
              <li key={t} className="sv-up relative">
                <span className={`relative block size-6 rounded-full ${spectrum} ring-4 ring-[#101d26]`} />
                <p className={`mt-6 ${serif} text-3xl`}>{t}</p>
                <p className="mt-2 text-white/70">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className={`${wrap} grid gap-5 md:grid-cols-3`}>
          <div className="sv-up rounded-[2rem] border border-[#101d26]/10 bg-white/70 p-8">
            <p className={label}>Good for</p>
            <ul className="mt-6 space-y-3">
              {s.good.map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-[#4f7d96]" aria-hidden />{x}</li>
              ))}
            </ul>
          </div>
          <div className="sv-up rounded-[2rem] border border-[#101d26]/10 bg-white/70 p-8">
            <p className={label}>Not for you if</p>
            <ul className="mt-6 space-y-3">
              {s.notFor.map((x) => (
                <li key={x} className="flex gap-3"><X className="mt-1 size-4 shrink-0 text-[#c96f5c]" aria-hidden />{x}</li>
              ))}
            </ul>
          </div>
          {/* Aftercare, written as a prescription */}
          <div className="sv-up relative overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-40px_rgb(16_29_38/0.5)] [background-image:repeating-linear-gradient(transparent_0_31px,rgb(79_125_150/0.12)_31px_32px)]">
            <div className="flex items-baseline justify-between">
              <span className={`${serif} text-5xl text-[#4f7d96] italic`}>Rx</span>
              <span className="text-[10px] tracking-[0.2em] text-[#101d26]/50 uppercase">Aftercare</span>
            </div>
            <ol className="mt-4 space-y-2">
              {s.after.map((x, k) => (
                <li key={x} className={`${serif} text-xl leading-8`}>{k + 1}. {x}</li>
              ))}
            </ol>
            <p className="mt-6 text-right text-xs text-[#101d26]/50">— Dr. N. Deshpande</p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <Heading kicker="Before you book" className="lg:col-span-4">
            Good <em className="text-[#4f7d96]">questions.</em>
          </Heading>
          <Faq
            name={`lm-${s.slug}`}
            items={s.faq}
            className="space-y-3 lg:col-span-7 lg:col-start-6"
            itemClassName="rounded-2xl border border-[#101d26]/10 bg-white/70 px-6"
            summaryClassName={`py-5 ${serif} text-2xl`}
            answerClassName="pb-6 leading-relaxed text-[#101d26]/70"
            icon={<Plus className="size-5 text-[#4f7d96]" />}
          />
        </div>
      </section>

      <section className="pb-24">
        <div className={wrap}>
          <p className={`sv-fade ${label}`}>Other slides</p>
          <div className="sv-kids mt-8 grid gap-5 sm:grid-cols-3">
            {others.map((o) => (
              <Slide key={o.slug} s={o} i={services.indexOf(o)} />
            ))}
          </div>
        </div>
      </section>

      <Consult preset={s.name} title={`Is ${s.name.split(" (")[0]} right for you?`} />
    </Page>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Westend Mall · Aundh" title="Fourth floor," italic="east lifts." intro="Take the east lifts from the ground-floor atrium. Lumière is the first door on the left, behind the frosted glass." />
      <section className="pb-24">
        <div className={`${wrap} grid gap-5 md:grid-cols-3`}>
          {[
            { icon: MapPin, k: "Address", v: info.address, href: "https://maps.google.com/?q=Westend+Mall+Aundh+Pune", cta: "Open in Maps" },
            { icon: Phone, k: "Clinic desk", v: info.phone, href: `tel:${info.phone.replace(/\s/g, "")}`, cta: "Call the clinic" },
            { icon: Clock, k: "Hours", v: info.hours.map(([a, b]) => `${a}: ${b}`).join(" · "), href: "#consult", cta: "Book a scan" },
          ].map(({ icon: Icon, k, v, href, cta }) => (
            <div key={k} className="sv-up rounded-[2rem] border border-[#101d26]/10 bg-white/70 p-8 backdrop-blur">
              <span className={`grid size-12 place-items-center rounded-full ${spectrum}`}><Icon className="size-5" aria-hidden /></span>
              <p className={`mt-6 ${label}`}>{k}</p>
              <p className={`mt-2 ${serif} text-2xl leading-snug`}>{v}</p>
              <a href={href} className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-[#4f7d96]">{cta} <ArrowRight className="size-4" aria-hidden /></a>
            </div>
          ))}
        </div>

        {/* Floor directory */}
        <div className={`${wrap} mt-16`}>
          <div className="sv-up overflow-hidden rounded-[2rem] border border-[#101d26]/10 bg-white/70">
            <p className={`border-b border-[#101d26]/10 px-6 py-4 ${label}`}>Westend Mall · directory</p>
            <ol>
              {[["4", "Lumière Skin & Spa", true], ["3", "Food court", false], ["2", "Fashion & lifestyle", false], ["1", "Electronics", false], ["G", "Atrium · east lifts", false]].map(([f, n, here]) => (
                <li key={f as string} className={`flex items-center gap-6 border-b border-[#101d26]/10 px-6 py-4 last:border-0 ${here ? spectrum : ""}`}>
                  <span className={`${serif} w-10 text-3xl`}>{f as string}</span>
                  <span className={here ? `${serif} text-2xl` : "text-[#101d26]/55"}>{n as string}</span>
                  {here && <span className="ml-auto rounded-full bg-[#101d26] px-3 py-1 text-xs text-white">You&apos;re going here</span>}
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-3 text-xs text-[#101d26]/50">Basement parking, P2 is closest to the east lifts.</p>
        </div>
      </section>
      <Consult />
    </Page>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqPage() {
  let n = 0;
  return (
    <Page current="faq">
      <Cover kicker="Questions" title="Asked often," italic="answered plainly." intro="What patients ask before their first scan. If yours isn't here, the clinic desk is happy to help." />
      <section className="pb-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <nav aria-label="Topics" className="lg:col-span-3">
            <ul className="space-y-2 lg:sticky lg:top-32">
              {Object.keys(faq).map((k) => (
                <li key={k}>
                  <a href={`#${k.toLowerCase().replace(/\s/g, "-")}`} className="block rounded-full border border-[#101d26]/10 bg-white/60 px-5 py-3 text-sm transition hover:bg-[#101d26] hover:text-white">{k}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14 lg:col-span-8 lg:col-start-5">
            {Object.entries(faq).map(([k, items]) => (
              <div key={k} id={k.toLowerCase().replace(/\s/g, "-")} className="scroll-mt-28">
                <h2 className={`sv-up ${serif} text-4xl`}>{k}</h2>
                <Faq
                  name="lm-faq"
                  items={items.map(([q, a]) => {
                    n += 1;
                    return [`Q${String(n).padStart(2, "0")}  ${q}`, a] as [string, string];
                  })}
                  className="mt-6 space-y-3"
                  itemClassName="rounded-2xl border border-[#101d26]/10 bg-white/70 px-6"
                  summaryClassName={`py-5 ${serif} text-2xl`}
                  answerClassName="pb-6 leading-relaxed text-[#101d26]/70"
                  icon={<Plus className="size-5 text-[#4f7d96]" />}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Consult />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

function Legal({ current, title, italic, sections }: { current: PageKey; title: string; italic: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Last updated ${info.updated}`} title={title} italic={italic} intro={`How ${info.legalName} looks after your appointments, payments, skin records and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-[1.5rem] border border-[#101d26]/10 bg-white/70 p-6",
            tocTitle: label,
            tocLink: "text-sm text-[#101d26]/65 hover:text-[#4f7d96] [&>span]:text-[#4f7d96]",
            section: "border-t border-[#101d26]/10 py-10 first:border-0 first:pt-0",
            h2: `${serif} text-4xl`,
            num: "mr-3 text-[#4f7d96] italic",
            p: "mt-4 leading-relaxed text-[#101d26]/75",
            ul: "mt-4 space-y-2",
            li: "flex gap-3 leading-relaxed text-[#101d26]/75 before:mt-2.5 before:size-1.5 before:shrink-0 before:rounded-full before:bg-[#4f7d96] before:content-['']",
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
