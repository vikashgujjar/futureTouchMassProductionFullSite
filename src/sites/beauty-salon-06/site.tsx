import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Clock, MapPin, Phone, Plus, Scissors } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { barbers, faq, guards, info, ledger, links, p, prices, reviews, services, to, type Service } from "./data";

/*
 * The Barber Guild, the website: "The Members' Room". The cream heritage poster of the landing page, seen from inside
 * the shop after hours: bottle-green leather, brass plaques, a members' card, the founding ledger and a clipper-guard
 * chart. A barber-pole stripe runs down the edge of every page.
 */

const brass = "text-[#c9a45c]";
const caps = "text-[11px] font-semibold tracking-[0.3em] uppercase";
const wrap = "mx-auto max-w-[1280px] px-6 md:px-10";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const pole = "bg-[repeating-linear-gradient(135deg,#7a1f1f_0_12px,#efe6d6_12px_24px,#1f3b73_24px_36px,#efe6d6_36px_48px)]";

/* ───────────────────────── Ornament ───────────────────────── */

/** A brass plaque with screws in the corners. */
function Plaque({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-sm bg-[linear-gradient(135deg,#e3c98a,#b58e45_45%,#d8b96f_70%,#9b7535)] p-[3px] shadow-[0_20px_40px_-20px_rgb(0_0_0/0.8)] ${className}`}>
      <div className="relative rounded-sm border border-[#7a5a24]/50 bg-[linear-gradient(135deg,#d9bd7c,#b8914a)] px-6 py-4 text-[#2a1f10]">
        {["top-1.5 left-1.5", "top-1.5 right-1.5", "bottom-1.5 left-1.5", "bottom-1.5 right-1.5"].map((c) => (
          <span key={c} aria-hidden className={`absolute ${c} size-1.5 rounded-full bg-[#6b4f1d]`} />
        ))}
        {children}
      </div>
    </div>
  );
}

/** A leather-panel section with stitching inside the edge. */
function Leather({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-xl bg-[#1b2f25] p-6 shadow-[inset_0_0_80px_rgb(0_0_0/0.45)] md:p-10 ${className}`}>
      <span aria-hidden className="pointer-events-none absolute inset-2 rounded-lg border border-dashed border-[#c9a45c]/30" />
      <div className="relative">{children}</div>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh bg-[rgb(14_25_19/calc(0.75+var(--sh)*0.23))] backdrop-blur-md">
      <div aria-hidden className={`h-1.5 ${pole}`} />
      <div className={`${wrap} flex h-20 items-center justify-between gap-6`}>
        <Link href={to.home} className="flex items-center gap-3" aria-label="The Barber Guild, home">
          <span className="grid size-12 place-items-center rounded-full border-2 border-[#c9a45c] font-playfair text-lg text-[#c9a45c] italic">BG</span>
          <span className="leading-none">
            <span className="block font-playfair text-xl">The Barber Guild</span>
            <span className={`mt-1 block text-[9px] tracking-[0.35em] uppercase ${brass}`}>Est. 1987 · Hyderabad</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${caps} border-b py-1 transition ${l.key === active ? "border-[#c9a45c] text-[#c9a45c]" : "border-transparent text-[#efe6d6]/75 hover:text-[#efe6d6]"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href={`${to.contact}#chair`} className={`hidden rounded-sm bg-[#c9a45c] px-5 py-3 ${caps} text-[#14231c] transition hover:bg-[#efe6d6] sm:inline-block`}>
            Book a chair
          </Link>
          <Menu
            id="bg-menu"
            links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
            current={active}
            button={<Scissors className="size-5" aria-hidden />}
            buttonClassName="lg:hidden grid size-11 place-items-center rounded-full border border-[#c9a45c]/50 text-[#c9a45c]"
            panelClassName="bg-[#0e1913] p-6 text-[#efe6d6]"
            top={<span className="font-playfair text-xl">The Barber Guild</span>}
            closeClassName={`${caps} rounded-sm border border-[#c9a45c]/50 px-4 py-2.5 text-[#c9a45c]`}
            linkClassName="block border-b border-[#c9a45c]/15 py-4 font-playfair text-5xl transition hover:text-[#c9a45c]"
            currentClassName="italic text-[#c9a45c]"
            bottom={<p className={`${caps} ${brass}`}>{info.phone}</p>}
          />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative bg-[#0e1913]">
      <div aria-hidden className={`h-2 ${pole}`} />
      <div className={`${wrap} py-20`}>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-playfair text-4xl leading-tight">
              Three generations.
              <em className={`block ${brass}`}>One shop.</em>
            </p>
            <p className="mt-4 text-sm text-[#efe6d6]/60">Walk-ins always welcome. Kids under 10 cut free on Sundays with a parent&apos;s shave.</p>
          </div>
          <div>
            <p className={`${caps} ${brass}`}>The shop</p>
            <p className="mt-4 text-sm leading-relaxed text-[#efe6d6]/70">{info.address}</p>
          </div>
          <div>
            <p className={`${caps} ${brass}`}>Open</p>
            <dl className="mt-4 space-y-2 text-sm text-[#efe6d6]/70">
              {info.hours.map(([a, b]) => (
                <div key={a}>
                  <dt className="text-[#efe6d6]">{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
          </div>
          <nav aria-label="Footer">
            <p className={`${caps} ${brass}`}>Pages</p>
            <ul className="mt-4 grid grid-cols-2 gap-1 text-sm text-[#efe6d6]/70">
              {[{ label: "Home", href: to.home }, ...links, { label: "Privacy", href: to.privacy }, { label: "Terms", href: to.terms }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#c9a45c]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-[#c9a45c]/20 pt-6 text-xs text-[#efe6d6]/45">
          <p>© 2026 {info.legalName}</p>
          <p>
            <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="hover:text-[#c9a45c]">{info.phone}</a> · <a href={`mailto:${info.email}`} className="hover:text-[#c9a45c]">{info.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#c9a45c] focus:px-4 focus:py-2 focus:text-[#14231c]">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main" className="relative">
        <div aria-hidden className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-1.5 opacity-70 max-md:hidden ${pole}`} />
        {children}
      </main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Shared pieces ───────────────────────── */

function Cover({ kicker, title, italic, intro, photo }: { kicker: string; title: string; italic: string; intro: string; photo?: Service["photo"] }) {
  return (
    <section className="relative overflow-hidden">
      {photo && (
        <>
          <Photo photo={photo} priority sizes="100vw" frameClassName="absolute inset-0" className="ld-scale opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#14231c]/40 via-[#14231c]/75 to-[#14231c]" />
        </>
      )}
      <div className={`${wrap} relative pt-20 pb-20 text-center md:pt-28`}>
        <div className="ld-up mx-auto w-fit">
          <Plaque>
            <p className={`${caps} !tracking-[0.4em]`}>{kicker}</p>
          </Plaque>
        </div>
        <h1 className="mt-10 font-playfair text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.92]">
          <span className="ld-blur block">{title}</span>
          <em className={`ld-blur block ${brass}`} style={d(0.12)}>{italic}</em>
        </h1>
        <p className="ld-up mx-auto mt-8 max-w-xl text-lg leading-relaxed text-[#efe6d6]/75" style={d(0.25)}>{intro}</p>
      </div>
    </section>
  );
}

function Heading({ kicker, children, className = "" }: { kicker: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={`sv-fade ${caps} ${brass}`}>{kicker}</p>
      <h2 className="sv-up mt-4 font-playfair text-5xl leading-[0.98] md:text-6xl">{children}</h2>
    </div>
  );
}

/** A service as a ticket stub: name, minutes, price, punched edge. */
function Stub({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group relative flex overflow-hidden rounded-lg bg-[#efe6d6] text-[#1d1714] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_50px_-25px_rgb(0_0_0/0.8)]">
      <div className="relative w-20 shrink-0 sm:w-36">
        <Photo photo={s.photo} sizes="144px" frameClassName="absolute inset-0" className="grayscale transition duration-700 group-hover:grayscale-0" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className={`${caps} text-[#7a1f1f]`}>No. {String(services.indexOf(s) + 1).padStart(2, "0")} · {s.minutes} min</p>
        <h3 className="mt-2 font-playfair text-xl leading-tight sm:text-2xl">{s.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-[#1d1714]/65">{s.line}</p>
      </div>
      <div className="relative flex w-20 shrink-0 flex-col items-center sm:w-24 justify-center border-l-2 border-dashed border-[#1d1714]/25 px-2">
        <span aria-hidden className="absolute -top-3 -left-3 size-6 rounded-full bg-[#14231c]" />
        <span aria-hidden className="absolute -bottom-3 -left-3 size-6 rounded-full bg-[#14231c]" />
        <span className="font-playfair text-2xl">{s.price}</span>
        <ArrowRight className="mt-2 size-4 transition group-hover:translate-x-1" aria-hidden />
      </div>
    </Link>
  );
}

function PriceBoard() {
  return (
    <Leather>
      <div className="flex items-baseline justify-between gap-4 border-b border-[#c9a45c]/30 pb-4">
        <p className="font-playfair text-3xl italic">The price board</p>
        <p className={`${caps} ${brass}`}>Incl. GST</p>
      </div>
      <ul>
        {prices.map(([name, price, slug]) => (
          <li key={name} className="border-b border-[#c9a45c]/15 last:border-0">
            {slug ? (
              <Link href={to.service(slug)} className="group flex items-baseline gap-4 py-4 hover:text-[#c9a45c]">
                <span className="font-playfair text-xl">{name}</span>
                <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-[#efe6d6]/25" />
                <span className="font-playfair text-xl">{price}</span>
                <ArrowRight className="size-4 self-center opacity-0 transition group-hover:opacity-100" aria-hidden />
              </Link>
            ) : (
              <div className="flex items-baseline gap-4 py-4 text-[#efe6d6]/80">
                <span className="font-playfair text-xl">{name}</span>
                <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-[#efe6d6]/25" />
                <span className="font-playfair text-xl">{price}</span>
                <span className="w-4" />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Leather>
  );
}

function Chairs() {
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <Heading kicker="Three chairs, one family" className="text-center">
          Grandfather, son, <em className={brass}>grandson.</em>
        </Heading>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {barbers.map((b, i) => (
            <figure key={b.name} className="sv-up text-center">
              <div className="relative mx-auto w-[72%]">
                <Photo photo={p.team[i]} alt={`${b.name} at work`} sizes="(min-width:768px) 24vw, 70vw" frameClassName="aspect-square rounded-full border-4 border-[#c9a45c]" className="sepia-[0.35]" />
                <span className="absolute -right-1 bottom-2 grid size-14 place-items-center rounded-full bg-[#c9a45c] font-playfair text-2xl text-[#14231c] shadow-lg">{i + 1}</span>
              </div>
              <figcaption className="mt-8">
                <p className="font-playfair text-3xl">{b.name}</p>
                <p className={`mt-2 ${caps} ${brass}`}>{b.chair}</p>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-[#efe6d6]/65">{b.bio}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function MembersCard() {
  return (
    <section className="py-24 md:py-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
        <div className="sv-rise relative mx-auto w-full max-w-md">
          <div className="relative aspect-[1.6] rotate-[-4deg] overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#1f3b2e,#0e1913)] p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-1 ring-[#c9a45c]/40">
            <div aria-hidden className={`absolute inset-y-0 right-10 w-6 opacity-80 ${pole}`} />
            <p className={`${caps} ${brass}`}>Members&apos; card</p>
            <p className="mt-3 font-playfair text-3xl">The Guild Club</p>
            <p className="mt-1 text-sm text-[#efe6d6]/60">No. 1987 · Banjara Hills</p>
            <div className="absolute bottom-6 left-6 flex gap-2">
              {Array.from({ length: 10 }, (_, k) => (
                <span key={k} className={`size-4 rounded-full border border-[#c9a45c] ${k < 6 ? "bg-[#c9a45c]" : ""}`} />
              ))}
            </div>
          </div>
        </div>
        <div>
          <Heading kicker="Regulars">
            Your tenth cut <em className={brass}>is on us.</em>
          </Heading>
          <p className="sv-fade mt-6 max-w-md text-lg leading-relaxed text-[#efe6d6]/70">
            Every visit gets a brass stamp. Fill ten and the next cut is free, any chair, any service up to ₹550. Ask for a card on your next visit.
          </p>
          <ul className="sv-fade mt-8 space-y-3 text-[#efe6d6]/80">
            {["Father & son, ₹750 for both", "Kids under 10 free on Sundays, with a parent's shave", "Fresh blade, opened in front of you"].map((x) => (
              <li key={x} className="flex gap-3">
                <span className={brass}>◆</span> {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ChairForm({ preset }: { preset?: string }) {
  return (
    <section id="chair" className="relative overflow-hidden bg-[#0e1913] py-24 md:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Skip the bench">
            Book a <em className={brass}>chair.</em>
          </Heading>
          <p className="sv-fade mt-6 max-w-sm leading-relaxed text-[#efe6d6]/70">Walk-ins are always welcome. Booking holds your chair for ten minutes past your time; no deposit, ever.</p>
          <div className="sv-fade mt-10 space-y-3 text-sm text-[#efe6d6]/80">
            <p className="flex gap-3"><Phone className="size-4 text-[#c9a45c]" aria-hidden /> {info.phone}</p>
            <p className="flex gap-3"><Clock className="size-4 text-[#c9a45c]" aria-hidden /> Mon–Sat 09:00–21:00 · Sun 10:00–16:00</p>
          </div>
        </div>
        <div className="sv-up lg:col-span-6 lg:col-start-7">
          <Leather>
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "service", label: "Service", type: "select", options: prices.map(([n]) => n), defaultValue: preset, required: true, half: true },
                { name: "barber", label: "Barber", type: "select", options: [...barbers.map((b) => b.name), "Next free chair"], half: true },
                { name: "date", label: "Day", type: "date", required: true, half: true },
                { name: "time", label: "Time", type: "time", required: true, half: true },
              ]}
              submitLabel="Hold my chair"
              successTitle="Your chair is held."
              successMessage="We'll text to confirm. Arrive on time and the chair is yours."
              inputClassName="w-full rounded-sm border border-[#c9a45c]/30 bg-[#0e1913] px-4 py-3 text-[#efe6d6] outline-none focus:border-[#c9a45c] [&>option]:bg-[#0e1913]"
              labelClassName={`${caps} text-[#c9a45c]`}
              buttonClassName={`mt-2 w-full rounded-sm bg-[#c9a45c] px-6 py-4 ${caps} text-[#14231c] transition hover:bg-[#efe6d6]`}
              successClassName="py-8 text-center font-playfair text-3xl"
            />
          </Leather>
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
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="ld-scale" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#14231c_15%,rgb(20_35_28/0.75)_55%,rgb(20_35_28/0.3))]" />
        <div className={`${wrap} relative grid min-h-[84svh] items-center gap-12 py-20 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <div className="ld-up w-fit">
              <Plaque>
                <p className={`${caps} !tracking-[0.4em]`}>Est. 1987 · Banjara Hills</p>
              </Plaque>
            </div>
            <h1 className="mt-10 font-playfair text-[clamp(3.4rem,8.4vw,8rem)] leading-[0.9]">
              <span className="ld-blur block">A proper cut.</span>
              <em className={`ld-blur block ${brass}`} style={d(0.12)}>A proper shave.</em>
            </h1>
            <p className="ld-up mt-8 max-w-lg text-lg leading-relaxed text-[#efe6d6]/80" style={d(0.25)}>
              Three generations of the Khan family, three leather chairs, hot towels and straight razors. Walk in, or book and skip the bench.
            </p>
            <div className="ld-up mt-10 flex flex-wrap gap-4" style={d(0.35)}>
              <Link href={`${to.contact}#chair`} className={`rounded-sm bg-[#c9a45c] px-7 py-4 ${caps} text-[#14231c] transition hover:bg-[#efe6d6]`}>Book a chair</Link>
              <Link href={to.services} className={`rounded-sm border border-[#efe6d6]/40 px-7 py-4 ${caps} transition hover:border-[#c9a45c] hover:text-[#c9a45c]`}>The price board</Link>
            </div>
          </div>
          <div className="ld-up hidden lg:col-span-4 lg:col-start-9 lg:block" style={d(0.4)}>
            <Leather>
              <p className={`${caps} ${brass}`}>Today at the shop</p>
              <ul className="mt-5 space-y-4">
                {[["Bench wait", "~ 12 min"], ["Chairs working", "3 of 3"], ["Hot towels", "Steaming"]].map(([k, v]) => (
                  <li key={k} className="flex justify-between border-b border-[#c9a45c]/15 pb-3">
                    <span className="text-[#efe6d6]/70">{k}</span>
                    <span className="font-playfair text-xl">{v}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#efe6d6]/45">Typical weekday afternoon.</p>
            </Leather>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The services">
              Five tickets, <em className={brass}>one standard.</em>
            </Heading>
            <p className="sv-fade mt-6 max-w-sm leading-relaxed text-[#efe6d6]/70">Every service with its own page: how long it takes, what happens in the chair, and how to keep it sharp at home.</p>
          </div>
          <div className="sv-kids space-y-4 lg:col-span-7">
            {services.map((s) => (
              <Stub key={s.slug} s={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Ritual strip */}
      <section className="relative overflow-hidden">
        <div className="grid md:grid-cols-3">
          {[
            [p.s.spa, "The hot towel", "Steamed with eucalyptus, laid on twice."],
            [p.s.hair, "The razor", "A fresh blade, opened in front of you."],
            [p.s.skin, "The lather", "Sandalwood, whipped by hand in a brass bowl."],
          ].map(([ph, t, b], i) => (
            <figure key={t as string} className="group relative h-[70vh] min-h-[420px] overflow-hidden">
              <Photo photo={ph as Service["photo"]} sizes="(min-width:768px) 33vw, 100vw" frameClassName="absolute inset-0" className="sepia-[0.3] transition duration-[1.5s] group-hover:scale-105 group-hover:sepia-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1913] via-[#0e1913]/30 to-transparent" />
              <figcaption className="sv-up absolute inset-x-8 bottom-10">
                <p className={`${caps} ${brass}`}>Ritual {i + 1}</p>
                <p className="mt-2 font-playfair text-4xl">{t as string}</p>
                <p className="mt-2 text-[#efe6d6]/75">{b as string}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Since 1987">
              From ₹6 <em className={brass}>to ₹550.</em>
            </Heading>
            <p className="sv-fade mt-6 max-w-sm leading-relaxed text-[#efe6d6]/70">The price of a cut, written in the shop ledger since the day Ustad Rafiq Khan opened with a borrowed razor kit.</p>
            <Link href={to.about} className={`sv-fade mt-8 inline-flex items-center gap-2 ${caps} ${brass} hover:underline`}>Read the ledger <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <ol className="lg:col-span-7">
            {ledger.map(([date, entry, , cut]) => (
              <li key={date} className="sv-up grid grid-cols-[7rem_1fr_auto] items-baseline gap-4 border-b border-[#c9a45c]/20 py-5">
                <span className={`text-sm ${brass}`}>{date}</span>
                <span className="text-[#efe6d6]/80">{entry}</span>
                <span className="font-playfair text-2xl">{cut}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Chairs />
      <MembersCard />

      <section className="py-24">
        <div className={wrap}>
          <Heading kicker="Overheard in the chair" className="text-center">
            What the regulars <em className={brass}>say.</em>
          </Heading>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.n} className="sv-up">
                <Leather className="h-full">
                  <blockquote className="font-playfair text-2xl leading-snug italic">“{r.q}”</blockquote>
                  <figcaption className={`mt-6 ${caps} ${brass}`}>{r.n} · {r.s}</figcaption>
                </Leather>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ChairForm />
    </Page>
  );
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  return (
    <Page current="about">
      <Cover kicker="Est. 1987" title="Three generations," italic="one shop." intro="Ustad Rafiq Khan opened a two-chair shop in Abids with a borrowed razor kit. His son and grandson cut beside him today, in the same leather chairs." photo={p.about} />

      <section className="py-24 md:py-32">
        <div className={wrap}>
          <Heading kicker="The founding ledger" className="text-center">
            Every page, <em className={brass}>in ink.</em>
          </Heading>
          <div className="sv-up mx-auto mt-14 max-w-4xl rounded-lg bg-[#efe6d6] p-6 text-[#1d1714] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] md:p-10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="border-b-2 border-[#7a1f1f]">
                    {["Date", "Entry", "Barber", "Cut"].map((c) => (
                      <th key={c} scope="col" className={`py-3 pr-4 ${caps} text-[#7a1f1f]`}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-playfair">
                  {ledger.map(([date, entry, barber, cut]) => (
                    <tr key={date} className="border-b border-[#1d1714]/15 bg-[repeating-linear-gradient(transparent_0_31px,rgb(31_59_115/0.08)_31px_32px)]">
                      <td className="py-4 pr-4 text-sm whitespace-nowrap">{date}</td>
                      <td className="py-4 pr-4 text-lg italic">{entry}</td>
                      <td className="py-4 pr-4 text-sm">{barber}</td>
                      <td className="py-4 text-xl">{cut}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <Chairs />

      <section className="py-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[
            ["Fresh blade, every time", "Opened in front of you, used once, never reused."],
            ["No upselling", "We'll tell you what your hair needs. We won't sell you four bottles to go with it."],
            ["Same chairs since 1999", "Re-upholstered twice, never replaced. The leather remembers."],
          ].map(([t, b], i) => (
            <Leather key={t} className="sv-up">
              <span className={`font-playfair text-5xl italic ${brass}`}>{["i", "ii", "iii"][i]}</span>
              <h3 className="mt-4 font-playfair text-3xl">{t}</h3>
              <p className="mt-3 leading-relaxed text-[#efe6d6]/70">{b}</p>
            </Leather>
          ))}
        </div>
      </section>

      <MembersCard />
      <ChairForm />
    </Page>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The price board" title="Prices on" italic="the wall." intro="The same board that hangs by the door: fixed prices, GST included, no surcharge for long hair or thick beards." />

      <section className="pb-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
          <div className="sv-up">
            <PriceBoard />
          </div>
          <div className="sv-kids space-y-4">
            {services.map((s) => (
              <Stub key={s.slug} s={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Guard chart */}
      <section className="bg-[#0e1913] py-24 md:py-32">
        <div className={wrap}>
          <Heading kicker="Ask for it by number" className="text-center">
            The clipper <em className={brass}>guard chart.</em>
          </Heading>
          <p className="sv-fade mx-auto mt-6 max-w-lg text-center text-[#efe6d6]/70">Not sure what to ask for? Here is what each guard leaves on your head, drawn to scale.</p>
          <ol className="mt-16 grid grid-cols-3 items-end gap-4 md:grid-cols-6">
            {guards.map(([g, mm, n]) => (
              <li key={g} className="sv-up text-center">
                <div className="mx-auto flex h-48 w-full max-w-24 items-end justify-center rounded-t-md bg-[#1b2f25]">
                  <div className="w-full rounded-t-md bg-[linear-gradient(#c9a45c,#8a6a2e)]" style={{ height: `${Math.max(3, (n / 13) * 100)}%` }} />
                </div>
                <p className="mt-4 font-playfair text-3xl">{g}</p>
                <p className="text-sm text-[#efe6d6]/60">{mm}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ChairForm />
    </Page>
  );
}

/* ───────────────────────── Service detail ───────────────────────── */

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.minutes} minutes · ${s.price}`} title={s.name} italic={s.line.split(",")[0]} intro={s.notes} photo={s.photo} />

      <section className="pb-24">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className={`${caps} text-[#efe6d6]/55`}>
            <Link href={to.services} className="hover:text-[#c9a45c]">Price board</Link> / <span className={brass}>{s.name}</span>
          </nav>
          {/* Stopwatch timeline */}
          <div className="mt-14 grid items-center gap-14 lg:grid-cols-12">
            <div className="sv-scale relative mx-auto aspect-square w-full max-w-sm lg:col-span-5">
              <svg viewBox="0 0 200 200" className="size-full -rotate-90" aria-hidden>
                <circle cx="100" cy="100" r="80" fill="#0e1913" stroke="#c9a45c" strokeOpacity="0.3" strokeWidth="2" />
                {s.steps.map(([range], k) => {
                  const [a, b] = range.split("–").map((x) => parseInt(x, 10));
                  const c = 2 * Math.PI * 70;
                  return (
                    <circle
                      key={range}
                      cx="100"
                      cy="100"
                      r="70"
                      fill="none"
                      stroke={k % 2 ? "#efe6d6" : "#c9a45c"}
                      strokeWidth="14"
                      strokeDasharray={`${((b - a) / s.minutes) * c - 2} ${c}`}
                      strokeDashoffset={-(a / s.minutes) * c}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <p className="font-playfair text-6xl">{s.minutes}</p>
                  <p className={`${caps} ${brass}`}>minutes</p>
                </div>
              </div>
            </div>
            <ol className="lg:col-span-7">
              {s.steps.map(([range, t, b], k) => (
                <li key={range} className="sv-up grid grid-cols-[6rem_1fr] gap-6 border-b border-[#c9a45c]/20 py-6">
                  <span className={`font-playfair text-2xl ${k % 2 ? "" : brass}`}>{range}′</span>
                  <div>
                    <h3 className="font-playfair text-2xl">{t}</h3>
                    <p className="mt-1 text-[#efe6d6]/70">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-2`}>
          <Leather className="sv-up">
            <p className={`${caps} ${brass}`}>You get</p>
            <ul className="mt-6 space-y-3">
              {s.get.map((x) => (
                <li key={x} className="flex gap-3 font-playfair text-xl"><span className={brass}>◆</span>{x}</li>
              ))}
            </ul>
          </Leather>
          <Leather className="sv-up">
            <p className={`${caps} ${brass}`}>At home</p>
            <ul className="mt-6 space-y-3">
              {s.home.map((x) => (
                <li key={x} className="flex gap-3 text-lg text-[#efe6d6]/85"><span className={brass}>—</span>{x}</li>
              ))}
            </ul>
          </Leather>
        </div>
      </section>

      <section className="py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <Heading kicker="Asked at the chair" className="lg:col-span-4">
            Fair <em className={brass}>questions.</em>
          </Heading>
          <Faq
            name={`bg-${s.slug}`}
            items={s.faq}
            className="border-t border-[#c9a45c]/30 lg:col-span-7 lg:col-start-6"
            itemClassName="border-b border-[#c9a45c]/20"
            summaryClassName="py-6 font-playfair text-2xl"
            answerClassName="pb-6 text-lg leading-relaxed text-[#efe6d6]/70"
            icon={<Plus className="size-5 text-[#c9a45c]" />}
          />
        </div>
      </section>

      <section className="pb-24">
        <div className={wrap}>
          <p className={`sv-fade ${caps} ${brass}`}>Also on the board</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {others.map((o) => (
              <Stub key={o.slug} s={o} />
            ))}
          </div>
        </div>
      </section>

      <ChairForm preset={prices.find(([, , sl]) => sl === s.slug)?.[0]} />
    </Page>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Road No. 12 · Banjara Hills" title="Look for" italic="the pole." intro="The red, white and blue pole has stood outside Road No. 12 since 1999. Walk in, or call ahead and we'll hold a chair." />
      <section className="pb-24">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[
            { icon: MapPin, k: "The shop", v: info.address, href: "https://maps.google.com/?q=Road+No.+12+Banjara+Hills+Hyderabad", cta: "Directions" },
            { icon: Phone, k: "Call the shop", v: info.phone, href: `tel:${info.phone.replace(/\s/g, "")}`, cta: "Call" },
            { icon: Clock, k: "Open", v: info.hours.map(([a, b]) => `${a} ${b}`).join(" · "), href: "#chair", cta: "Book a chair" },
          ].map(({ icon: Icon, k, v, href, cta }) => (
            <Leather key={k} className="sv-up">
              <Icon className="size-6 text-[#c9a45c]" aria-hidden />
              <p className={`mt-6 ${caps} ${brass}`}>{k}</p>
              <p className="mt-3 font-playfair text-2xl leading-snug">{v}</p>
              <a href={href} className={`mt-6 inline-flex items-center gap-2 ${caps} ${brass} hover:underline`}>{cta} <ArrowRight className="size-4" aria-hidden /></a>
            </Leather>
          ))}
        </div>

        <div className={`${wrap} mt-16 grid items-center gap-14 lg:grid-cols-12`}>
          <figure className="sv-scale lg:col-span-7">
            <svg viewBox="0 0 600 400" className="w-full rounded-xl bg-[#efe6d6]" role="img" aria-label="Map: The Barber Guild on Road No. 12, Banjara Hills, near the GVK One junction">
              <path d="M0 140 C 160 120, 300 200, 600 160" stroke="#1d1714" strokeOpacity="0.15" strokeWidth="26" fill="none" />
              <path d="M260 0 C 280 140, 240 260, 300 400" stroke="#1d1714" strokeOpacity="0.12" strokeWidth="18" fill="none" />
              <text x="30" y="118" className="fill-[#1d1714]/60 text-[12px] tracking-[0.2em] uppercase">Road No. 12</text>
              <text x="310" y="380" className="fill-[#1d1714]/60 text-[12px] tracking-[0.2em] uppercase">Road No. 1</text>
              <g transform="translate(400 150)">
                <rect x="-6" y="-60" width="12" height="60" fill="#7a1f1f" /><rect x="-6" y="-48" width="12" height="10" fill="#efe6d6" /><rect x="-6" y="-28" width="12" height="10" fill="#1f3b73" />
                <circle cy="-64" r="8" fill="#c9a45c" />
                <circle r="26" fill="#7a1f1f" fillOpacity="0.2" className="animate-ping" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
              </g>
              <text x="420" y="120" className="fill-[#7a1f1f] font-playfair text-[22px] italic">The Barber Guild</text>
            </svg>
            <figcaption className="mt-3 text-xs text-[#efe6d6]/50">Not to scale. Parking in front of the shop.</figcaption>
          </figure>
          <div className="lg:col-span-5">
            <Heading kicker="Getting here">Easy to <em className={brass}>find.</em></Heading>
            <ul className="mt-8 space-y-5">
              {[["By car", "Parking for four cars in front of the shop, more on the side lane."], ["By metro", "Road No. 5 Jubilee Hills station, then a short auto ride."], ["Access", "Ground floor, one small step at the door; we'll help."]].map(([t, b]) => (
                <li key={t} className="sv-up border-b border-[#c9a45c]/20 pb-5">
                  <p className="font-playfair text-2xl">{t}</p>
                  <p className="mt-1 text-[#efe6d6]/70">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ChairForm />
    </Page>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Asked at the chair" title="Questions," italic="answered straight." intro="What new customers ask most. Anything else, ask the barber; there's always time for a question in the chair." />
      <section className="pb-24">
        <div className="mx-auto grid max-w-5xl gap-6 px-6">
          {Object.entries(faq).map(([k, items], i) => (
            <Leather key={k} className="sv-up">
              <div className="grid gap-6 md:grid-cols-[13rem_1fr]">
                <div>
                  <Plaque className="w-fit">
                    <p className="font-playfair text-lg">No. {i + 1}</p>
                  </Plaque>
                  <h2 className="mt-5 font-playfair text-3xl">{k}</h2>
                </div>
                <Faq
                  name="bg-faq"
                  items={items}
                  itemClassName="border-b border-[#c9a45c]/20 last:border-0"
                  summaryClassName="py-5 font-playfair text-xl"
                  answerClassName="pb-5 leading-relaxed text-[#efe6d6]/70"
                  icon={<Plus className="size-5 text-[#c9a45c]" />}
                />
              </div>
            </Leather>
          ))}
        </div>
      </section>
      <ChairForm />
    </Page>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

function Legal({ current, title, italic, sections }: { current: PageKey; title: string; italic: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} italic={italic} intro={`How ${info.legalName} handles your bookings, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-xl bg-[#1b2f25] p-6",
            tocTitle: `${caps} ${brass}`,
            tocLink: "text-sm text-[#efe6d6]/70 hover:text-[#c9a45c] [&>span]:font-playfair [&>span]:text-[#c9a45c]",
            section: "border-t border-[#c9a45c]/20 py-10 first:border-0 first:pt-0",
            h2: "font-playfair text-3xl",
            num: "mr-3 italic text-[#c9a45c]",
            p: "mt-4 leading-relaxed text-[#efe6d6]/75",
            ul: "mt-4 space-y-2",
            li: "flex gap-3 leading-relaxed text-[#efe6d6]/75 before:text-[#c9a45c] before:content-['◆']",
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
