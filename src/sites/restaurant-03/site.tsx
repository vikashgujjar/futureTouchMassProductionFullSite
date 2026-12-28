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
import { faq, info, links, menu, p, rules, services, sunday, to, type Service } from "./data";

/*
 * Trattoria Nonna, the website: "Il Tagliere" (the pasta board). The landing page is parchment and chalked specials;
 * the website is Nonna's kitchen table at 9 a.m.: on the home page a rolling pin rolls a sheet of egg pasta out of a
 * flour well and the sheet is cut into tagliatelle; the house rules are written in Nonna's notebook, coffee ring and
 * all; each part of the trattoria is a recipe card taped to the page; Sunday lunch is laid out as four plates on a
 * gingham runner; and booking is a note on a fresh notebook page.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-lora";
const hand = "font-caveat";
const small = "text-[11px] font-bold tracking-[0.24em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Kitchen pieces ───────────────────────── */

/** A strip of sticky tape. */
function Tape({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`absolute h-6 w-20 bg-[#f3e6b0]/80 shadow-sm ${className}`} />;
}

/** The home page's hero: a pasta sheet rolled out of a flour well and cut into tagliatelle. */
function Board() {
  return (
    <div className="nt-board relative mx-auto aspect-[5/4] w-full max-w-lg rounded-[18px] shadow-[0_40px_60px_-30px_rgb(43_33_24/0.7)]" role="img" aria-label="A wooden board with a flour well and egg; a rolling pin rolls a sheet of pasta that is then cut into tagliatelle">
      <span className="absolute top-[8%] left-[6%] size-[30%] rounded-full bg-[radial-gradient(circle,#fff_0_28%,#f6f0e2_45%,#ece2cc_70%,transparent_72%)]">
        <span className="absolute top-1/2 left-1/2 size-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_40%_35%,#ffd65a,#f0a31c)] shadow-[0_0_0_6px_rgb(255_255_255/0.7)]" />
      </span>
      <div className="nt-sheet absolute top-[44%] right-[10%] left-[10%] h-[36%] origin-left rounded-[4px] bg-[#f4d98c] shadow-[0_6px_10px_-6px_rgb(0_0_0/0.4)]">
        <span className="nt-cuts absolute inset-0 rounded-[4px] bg-[repeating-linear-gradient(90deg,transparent_0_13px,rgb(120_80_20/0.25)_13px_15px)]" />
      </div>
      <div className="nt-pin absolute top-[38%] h-[48%] w-[8%]">
        <span className="absolute inset-x-0 top-[14%] bottom-[14%] rounded-full bg-[linear-gradient(90deg,#8a5a2e,#d9a36a_45%,#a06c3a)] shadow-md" />
        <span className="absolute top-0 left-1/2 h-[16%] w-[45%] -translate-x-1/2 rounded-full bg-[#6b4220]" />
        <span className="absolute bottom-0 left-1/2 h-[16%] w-[45%] -translate-x-1/2 rounded-full bg-[#6b4220]" />
      </div>
      <svg viewBox="0 0 60 40" className="absolute top-[10%] right-[8%] w-[22%] rotate-12" aria-hidden><path d="M2 20C14 0 44 0 58 20 44 40 14 40 2 20Z" fill="#4f7d3a" /><path d="M2 20H56" stroke="#a7c98a" strokeWidth="1.5" /></svg>
      <p className={`ld-fade ${hand} absolute -bottom-6 left-4 -rotate-3 rounded-[4px] bg-[#fffdf6] px-4 py-1.5 text-3xl text-[#c8341f] shadow-md`} style={d(2.6)}>ore 9:00 · la pasta!</p>
    </div>
  );
}

/** A page of Nonna's notebook. */
function Notebook({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`nt-lined relative rounded-[4px] bg-[#fffdf6] px-6 py-8 pl-14 shadow-[0_30px_40px_-30px_rgb(43_33_24/0.6)] md:pl-20 ${className}`}>
      <span aria-hidden className="absolute inset-y-0 left-9 w-px bg-[#c8341f]/50 md:left-14" />
      <span aria-hidden className="absolute -top-4 right-10 size-28 rounded-full border-[10px] border-[#8a5a2e]/12" />
      <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
      {children}
    </div>
  );
}

function Rules() {
  return (
    <Notebook className="-rotate-1">
      <p className={`${hand} text-4xl text-[#c8341f]`}>Le regole della Nonna</p>
      <ol className="sv-kids mt-4 space-y-3">
        {rules.map((r, i) => <li key={r} className={`${hand} text-[1.9rem] leading-[1.2]`}><span className="mr-2 text-[#3f6a2d]">{i + 1}.</span>{r}</li>)}
      </ol>
      <p className={`${hand} mt-6 text-right text-2xl text-[#2b2118]/55`}>, Lucia, Bologna 1994</p>
    </Notebook>
  );
}

/** A recipe card taped onto the page: one part of the trattoria. */
function Card({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className={`group relative block bg-[#fffdf6] p-4 pb-5 shadow-[0_20px_30px_-22px_rgb(43_33_24/0.6)] transition hover:-translate-y-1 hover:rotate-0 ${["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-[1.5deg]"][i % 5]}`}>
      <Tape className={`-top-3 ${i % 2 ? "right-6 rotate-6" : "left-6 -rotate-6"}`} />
      <div className="overflow-clip"><Photo photo={s.photo} sizes="(min-width:1024px) 28vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" /></div>
      <p className={`${small} mt-4 text-[#3f6a2d]`}>{s.it}</p>
      <p className={`${serif} mt-1 text-[1.7rem] leading-tight font-semibold`}>{s.name}</p>
      <p className="mt-1.5 text-[15px] leading-relaxed text-[#2b2118]/70">{s.line}</p>
      <p className={`${hand} mt-2 text-2xl text-[#c8341f]`}>{s.note}</p>
    </Link>
  );
}

function Cards({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <Card key={s.slug} s={s} i={services.indexOf(s)} />)}</div>;
}

/** Sunday lunch: four plates on a gingham runner. */
function Runner() {
  return (
    <div className="nt-gingham rounded-[10px] p-5 md:p-8">
      <ol className="sv-kids grid gap-6 md:grid-cols-4">
        {sunday.map(([course, x], i) => (
          <li key={course} className="text-center">
            <div className="mx-auto grid aspect-square w-[70%] place-items-center rounded-full bg-white shadow-[0_10px_20px_-10px_rgb(0_0_0/0.45),inset_0_0_0_10px_#f4efe4]">
              <span className={`${serif} text-2xl italic`}>{course}</span>
            </div>
            <p className="mx-auto mt-4 max-w-[14rem] rounded-[6px] bg-[#fffdf6]/95 px-3 py-2 text-sm leading-snug"><span className={`${hand} mr-1 text-xl text-[#c8341f]`}>{i + 1}.</span>{x}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The menu, with a photo per dish. */
function Dishes() {
  const photos = [p.gallery[0], p.gallery[5], p.gallery[3], p.gallery[2]];
  return (
    <ul className="sv-kids grid gap-6 sm:grid-cols-2">
      {menu.map(([n, x, pr], i) => (
        <li key={n} className="flex items-center gap-5 rounded-[10px] bg-[#fffdf6] p-3 pr-5 shadow-[0_14px_24px_-20px_rgb(43_33_24/0.6)]">
          <div className="size-24 shrink-0 overflow-clip rounded-full ring-4 ring-[#f4efe4]"><Photo photo={photos[i]} sizes="96px" frameClassName="size-full" /></div>
          <div className="min-w-0 flex-1"><p className={`${serif} text-xl font-semibold`}>{n}</p><p className="text-sm text-[#2b2118]/65">{x}</p></div>
          <p className={`${hand} shrink-0 text-3xl text-[#c8341f]`}>{pr}</p>
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-baseline gap-1.5" aria-label="Trattoria Nonna, home">
      <span className={`${serif} text-[15px] font-semibold tracking-[0.2em] uppercase ${light ? "text-[#f4d98c]" : "text-[#3f6a2d]"}`}>Trattoria</span>
      <span className={`${hand} text-[40px] leading-none ${light ? "text-[#fbf8f1]" : "text-[#c8341f]"}`}>Nonna</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(251_248_241/calc(0.84+var(--sh)*0.14))] shadow-[0_8px_24px_-18px_rgb(43_33_24/calc(var(--sh)*0.5))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[15px] font-semibold transition ${l.key === active ? "text-[#c8341f]" : "text-[#2b2118]/65 hover:text-[#2b2118]"}`}>
                {l.label}{l.key === active && <svg aria-hidden viewBox="0 0 100 8" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-1 h-2 w-full"><path d="M2 5 Q25 1 50 4 T98 3" fill="none" stroke="#c8341f" strokeWidth="2.5" strokeLinecap="round" /></svg>}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#prenota`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#c8341f] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#3f6a2d] sm:inline-flex">Prenota un tavolo</Link>
            <Menu
              id="nt-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="nt-gingham block size-6 rounded-[4px]" aria-hidden />}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#fffdf6] shadow ring-1 ring-[#2b2118]/10"
              panelClassName="bg-[#fbf8f1] p-6 text-[#2b2118]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#c8341f] px-5 py-3 text-sm font-semibold text-white"
              linkClassName="block border-b border-dashed border-[#2b2118]/20 py-3 font-caveat text-5xl transition hover:text-[#c8341f]"
              currentClassName="text-[#c8341f]"
              bottom={<a href={tel} className="block rounded-full bg-[#3f6a2d] py-4 text-center font-semibold text-white">Chiama {info.phone}</a>}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className="nt-gingham h-2" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2b2118] text-[#fbf8f1]">
      <div aria-hidden className="nt-gingham h-3" />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] italic`}>Like Sunday lunch at Nonna&apos;s,<br /><span className="text-[#f4d98c]">every day.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#f4d98c]`}>Dove siamo</p>
          <p className="mt-4 text-[#fbf8f1]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#fbf8f1]/80 hover:text-[#f4d98c]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#fbf8f1]/80 hover:text-[#f4d98c]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#f4d98c]`}>Pagine</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#fbf8f1]/75 transition hover:text-[#f4d98c]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#fbf8f1]/12 py-6 text-xs text-[#fbf8f1]/50`}>© 2026 {info.legalName} · Fatto con amore in Bengaluru</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#c8341f] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${hand} text-3xl ${light ? "text-[#f4d98c]" : "text-[#c8341f]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-1 text-[clamp(2.3rem,4.8vw,4.2rem)] leading-[1.05] font-semibold ${light ? "text-[#fbf8f1]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${hand} text-3xl text-[#c8341f]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-2 text-[clamp(2.9rem,7vw,6rem)] leading-[1] font-semibold break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#2b2118]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="relative rotate-2 bg-[#fffdf6] p-3 pb-12 shadow-[0_30px_40px_-30px_rgb(43_33_24/0.7)]">
              <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
              <Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" />
              <p className={`${hand} absolute bottom-2 left-4 text-2xl text-[#2b2118]/70`}>dalla cucina, con amore</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Prenota({ preset }: { preset?: string }) {
  return (
    <section id="prenota" className="scroll-mt-28 bg-[#3f6a2d] py-20 text-[#fbf8f1] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Prenota un tavolo" light>Nonna is expecting you.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#fbf8f1]/80">Book lunch, dinner, Sunday lunch or a long table. We&apos;ll text a confirmation shortly.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[#fbf8f1]/15 pb-2"><dt className="text-[#fbf8f1]/70">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up text-[#2b2118] lg:col-span-7">
          <Notebook className="rotate-1">
            <p className={`${hand} text-5xl text-[#c8341f]`}>Prenotazione</p>
            <div className="mt-6">
              <ContactForm
                fields={[
                  { name: "name", label: "Nome", type: "text", required: true, half: true },
                  { name: "phone", label: "Telefono", type: "tel", required: true, half: true },
                  { name: "date", label: "Data", type: "date", required: true, half: true },
                  { name: "time", label: "Ora", type: "select", options: ["12:30", "13:30", "14:30", "19:30", "20:30", "21:30"], half: true },
                  { name: "guests", label: "Ospiti", type: "number", half: true },
                  { name: "for", label: "Per", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                  { name: "notes", label: "Allergies or occasion", type: "textarea", rows: 2 },
                ]}
                submitLabel="Prenota"
                successTitle="Grazie mille!"
                successMessage="Nonna is expecting you. We'll text a confirmation shortly."
                labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#2b2118]/55"
                inputClassName="mt-1 w-full border-0 border-b border-[#2b2118]/25 bg-transparent px-0 py-2.5 font-caveat text-2xl outline-none transition focus:border-[#c8341f]"
                buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#c8341f] px-6 py-4 font-semibold text-white transition hover:bg-[#2b2118]"
                successClassName="p-8 text-center [&_h3]:font-caveat [&_h3]:text-5xl [&_h3]:text-[#c8341f]"
              />
            </div>
          </Notebook>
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
      itemClassName="rounded-[8px] bg-[#fffdf6] shadow-[0_10px_20px_-16px_rgb(43_33_24/0.5)]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-lora text-xl font-semibold"
      answerClassName="px-5 pb-5 leading-relaxed text-[#2b2118]/75"
      icon={<span aria-hidden className="nt-gingham block size-6 shrink-0 rounded-full transition duration-500 group-open:rotate-90" />}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-24 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${hand} text-3xl text-[#c8341f]`}>Cucina di casa · Indiranagar, Bengaluru</p>
            <h1 className={`ld-blur ${serif} mt-2 text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.98] font-semibold`} style={d(0.08)}>Rolled at nine,<br /><span className="italic text-[#c8341f]">on your plate by one.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#2b2118]/75" style={d(0.2)}>Nonna Lucia came from Bologna in 1994 with a rolling pin and a notebook. Her grandchildren still cook from it, and still roll the pasta every morning in the window.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#prenota`} className="inline-flex items-center gap-2 rounded-full bg-[#c8341f] px-7 py-4 font-semibold text-white transition hover:bg-[#3f6a2d]">Prenota un tavolo <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("oggi")} className="inline-flex items-center gap-2 rounded-full border-2 border-[#2b2118]/20 px-7 py-4 font-semibold transition hover:border-[#2b2118]">Today&apos;s specials</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.1)}><Board /></div>
        </div>
      </section>

      <section className="bg-[#f4efe4] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Mangia, mangia!">Three rules from Nonna&apos;s notebook.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#2b2118]/75">Bronze-die pasta, Italian 00 flour and local eggs, and three rules nobody in the kitchen is allowed to break.</p>
          </div>
          <div className="sv-up lg:col-span-7"><Rules /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Dalla cucina">From the kitchen.</Heading>
          <div className="mt-12"><Dishes /></div>
        </div>
      </section>

      <section className="bg-[#f4efe4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Ogni domenica" center>Sunday family lunch.</Heading>
          <p className="sv-up mx-auto mt-5 max-w-xl text-center text-lg text-[#2b2118]/75">Long tables, sharing platters and no menus. Four courses, ₹1,450 per person; children under 10 eat free.</p>
          <div className="mt-12"><Runner /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Il quaderno">Five recipe cards.</Heading>
          <div className="mt-14"><Cards /></div>
        </div>
      </section>

      <Prenota />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="La storia" title={<>A rolling pin <span className="italic text-[#c8341f]">and a notebook.</span></>} intro="Nonna Lucia came from Bologna to Bengaluru in 1994, carrying a rolling pin and the notebook she had cooked from all her life. Her grandchildren opened the trattoria to cook from it every day. Marco writes the specials; the whole family rolls the pasta." photo={p.team[0]} />
      <section className="bg-[#f4efe4] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5"><Heading kicker="Le regole">Still the rules.</Heading></div>
          <div className="sv-up lg:col-span-7"><Rules /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="In cucina" center>How the day goes.</Heading>
          <ol className="sv-kids mt-12 grid gap-5 md:grid-cols-4">
            {[["9:00", "The pasta is rolled in the window."], ["10:00", "Marco writes the specials."], ["11:00", "The ragù has been on since 5 am."], ["12:00", "The doors open. Mangia!"]].map(([t, x]) => (
              <li key={t} className="relative rounded-[8px] bg-[#fffdf6] p-6 shadow-[0_14px_24px_-20px_rgb(43_33_24/0.6)]"><p className={`${hand} text-5xl text-[#c8341f]`}>{t}</p><p className="mt-2 text-[#2b2118]/75">{x}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-[#f4efe4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Ogni domenica" center>The way Nonna did it.</Heading>
          <div className="mt-12"><Runner /></div>
        </div>
      </section>
      <Prenota />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="La cucina" title={<>Five recipe <span className="italic text-[#c8341f]">cards.</span></>} intro="Lunch and dinner from Nonna's notebook, the specials Marco writes each morning, Sunday family lunch, fresh pasta to take home, and long tables for celebrations." />
      <section className={`${wrap} pb-24`}><Cards /></section>
      <section className="bg-[#f4efe4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Dalla cucina">From the kitchen.</Heading>
          <div className="mt-12"><Dishes /></div>
        </div>
      </section>
      <Prenota />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.it} title={s.name} intro={s.lead} photo={s.photo}>
        <p className={`ld-up ${hand} mt-5 text-3xl text-[#3f6a2d]`} style={d(0.25)}>, {s.note}</p>
        <div className="ld-up mt-7" style={d(0.3)}>
          <Link href={`${to.contact}#prenota`} className="inline-flex items-center gap-2 rounded-full bg-[#c8341f] px-7 py-4 font-semibold text-white transition hover:bg-[#3f6a2d]">Prenota <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#f4efe4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="In breve" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v], i) => <div key={k} className={`rounded-[8px] bg-[#fffdf6] p-6 text-center shadow-[0_14px_24px_-20px_rgb(43_33_24/0.6)] ${i % 2 ? "rotate-1" : "-rotate-1"}`}><dt className={`${small} text-[#3f6a2d]`}>{k}</dt><dd className={`${hand} mt-2 text-4xl text-[#c8341f]`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      {s.slug === "pranzo-della-domenica" || s.slug === "tavolata" ? (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="A tavola" center>Four courses.</Heading>
            <div className="mt-12"><Runner /></div>
          </div>
        </section>
      ) : (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="Dalla cucina">From the kitchen.</Heading>
            <div className="mt-12"><Dishes /></div>
          </div>
        </section>
      )}
      <section className="bg-[#f4efe4] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Domande">People ask.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`nt-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Il quaderno">More cards.</Heading>
          <div className="mt-14"><Cards list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Prenota preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Dove siamo" title={<>12th Main, <span className="italic text-[#c8341f]">Indiranagar.</span></>} intro="Look for the pasta window. Open Tuesday to Sunday for lunch and dinner; Monday, Nonna rests." photo={p.hero} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[8px] bg-[#fffdf6] p-7 shadow-[0_14px_24px_-20px_rgb(43_33_24/0.6)]"><p className={`${small} text-[#3f6a2d]`}>Indirizzo</p><p className={`${serif} mt-3 text-2xl font-semibold`}>{info.address}</p></div>
          <div className="rounded-[8px] bg-[#c8341f] p-7 text-white"><p className={`${small} text-white/75`}>Telefono & email</p><a href={tel} className={`${serif} mt-3 block text-3xl font-semibold`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-white/85">{info.email}</a></div>
          <div className="rounded-[8px] bg-[#fffdf6] p-7 shadow-[0_14px_24px_-20px_rgb(43_33_24/0.6)]"><p className={`${small} text-[#3f6a2d]`}>Orari</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#2b2118]/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Prenota />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Domande" title={<>Before you <span className="italic text-[#c8341f]">sit down.</span></>} intro="About booking, allergies, gluten-free pasta and Mondays." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><span aria-hidden className="nt-gingham block size-12 rounded-full" /><h2 className={`sv-up ${hand} mt-3 text-6xl text-[#c8341f]`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`nt-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Prenota />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles bookings, allergies, orders and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[8px] bg-[#fffdf6] p-6 shadow-[0_20px_40px_-30px_rgb(43_33_24/0.5)] md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[8px] bg-[#f4efe4] p-5",
              tocTitle: `${small} text-[#3f6a2d]`,
              tocLink: "text-sm text-[#2b2118]/75 hover:text-[#c8341f]",
              section: "border-t border-dashed border-[#2b2118]/20 py-8 first:border-0 first:pt-0",
              h2: "font-lora text-3xl font-semibold",
              num: "mr-3 font-caveat text-4xl text-[#c8341f]",
              p: "mt-4 leading-relaxed text-[#2b2118]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#2b2118]/80 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#3f6a2d] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#c8341f]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#c8341f]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
