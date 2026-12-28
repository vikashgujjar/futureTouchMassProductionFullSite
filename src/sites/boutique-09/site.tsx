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
import { faq, info, links, looks, p, receipt, seasons, services, to, type Service } from "./data";

/*
 * Atelier Rue, the website: "La Devanture" (the shopfront). The landing page is an editorial lookbook grid; the
 * website is a Paris street corner in Koregaon Park: the home page is a shopfront whose striped awning unrolls over
 * a gilded window, with a blue enamel street sign on the wall; each part of the boutique is a small arched window;
 * the essentials are printed on a till receipt that feeds out as you scroll; the four seasons are stations on a métro
 * line; and an appointment is written on a correspondence card with a stamp.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-instrument-serif";
const small = "text-[11px] font-semibold tracking-[0.3em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Street pieces ───────────────────────── */

/** A blue enamel street sign, Paris style. */
function Plaque({ top, name, className = "" }: { top: string; name: string; className?: string }) {
  return (
    <span className={`inline-block rounded-[10px] bg-[#1d3f8f] p-1.5 shadow-[0_10px_20px_-10px_rgb(0_0_0/0.6)] ${className}`}>
      <span className="block rounded-[7px] border-2 border-[#2f7a4a] px-4 py-2 text-center text-white">
        <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase opacity-85">{top}</span>
        <span className="block font-inter-tight text-lg leading-tight font-bold tracking-[0.06em] uppercase md:text-xl">{name}</span>
      </span>
    </span>
  );
}

/** A striped awning with a scalloped edge. */
function Awning({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`ar-awning h-16 md:h-20 ${className}`} />;
}

/** The home page's shopfront: the awning unrolls over a gilded window. */
function Shopfront() {
  return (
    <div className="relative mx-auto w-full max-w-lg" role="img" aria-label="The Atelier Rue shopfront: a navy and cream striped awning over a window showing a woman in red, with a blue enamel street sign">
      <div className="rounded-t-[4px] bg-[#1c2b4a] px-5 pt-4 pb-3 text-center">
        <span className={`${serif} text-3xl tracking-[0.18em] text-[#d9b56a] md:text-4xl`}>ATELIER RUE</span>
      </div>
      <Awning className="ar-unroll origin-top" />
      <div className="relative bg-[#1c2b4a] p-4 pt-2">
        <div className="relative overflow-clip rounded-t-[999px] border-4 border-[#d9b56a]/70">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 30rem, 90vw" frameClassName="aspect-[4/5]" />
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgb(255_255_255/0.22)_45%,transparent_55%)]" />
          <span className={`${serif} absolute inset-x-0 bottom-5 text-center text-2xl text-[#f3d993] italic drop-shadow`}>Automne – Hiver 2026</span>
        </div>
      </div>
      <div className="h-3 rounded-b-[4px] bg-[#13203a]" />
      <Plaque top="Koregaon Park" name="Lane 6" className="ld-fade absolute top-28 -right-3 rotate-3 md:-right-10" />
    </div>
  );
}

/** A small arched shop window for one part of the boutique. */
function Window({ s, className = "" }: { s: Service; className?: string }) {
  return (
    <Link href={to.service(s.slug)} className={`group block ${className}`}>
      <div className="overflow-clip rounded-t-[4px] bg-[#1c2b4a]">
        <Awning className="h-9 md:h-10" />
        <div className="p-3 pt-1">
          <div className="overflow-clip rounded-t-[999px] border-2 border-[#d9b56a]/60"><Photo photo={s.photo} sizes="(min-width:1024px) 28vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[4/5]" className="transition duration-700 group-hover:scale-105" /></div>
        </div>
      </div>
      <div className="border-t-4 border-[#d9b56a] pt-4">
        <p className={`${small} text-[#a8222f]`}>{s.en}</p>
        <p className={`${serif} mt-1 text-[2.2rem] leading-tight`}>{s.name}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-[#1c2b4a]/70">{s.line}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 group-hover:underline">Entrer <ArrowRight className="size-4" aria-hidden /></span>
      </div>
    </Link>
  );
}

function Street({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{list.map((s, i) => <Window key={s.slug} s={s} className={i % 3 === 1 ? "lg:mt-12" : ""} />)}</div>;
}

/** The essentials, printed on a till receipt that feeds out as you scroll. */
function Receipt() {
  return (
    <div className="ar-feed mx-auto w-full max-w-md">
      <div className="ar-zig relative bg-white px-7 pt-8 pb-10 font-mono text-[13px] text-[#1c2b4a] shadow-[0_30px_50px_-30px_rgb(28_43_74/0.5)]">
        <p className={`${serif} text-center text-3xl tracking-[0.16em]`}>ATELIER RUE</p>
        <p className="mt-1 text-center text-[11px] text-[#1c2b4a]/60">Lane 6, Koregaon Park · Pune</p>
        <p className="mt-4 border-y border-dashed border-[#1c2b4a]/40 py-2 text-center tracking-[0.2em]">LES ESSENTIELS</p>
        <ul className="mt-3 space-y-3">
          {receipt.map(([n, c, pr]) => (
            <li key={n}>
              <div className="flex justify-between gap-3 font-bold"><span>{n}</span><span>{pr}</span></div>
              <div className="text-[#1c2b4a]/60">{c}</div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-dashed border-[#1c2b4a]/40 pt-3 font-bold"><span>Shipping (over ₹5,000)</span><span>₹0</span></div>
        <p className="mt-5 text-center text-[11px] tracking-[0.2em] text-[#1c2b4a]/60">MERCI · À BIENTÔT</p>
        <div aria-hidden className="mx-auto mt-3 flex h-8 w-48 gap-[2px]">{Array.from({ length: 40 }, (_, i) => <span key={i} className="h-full bg-[#1c2b4a]" style={{ width: [1, 2, 1, 3, 1, 2][i % 6] }} />)}</div>
      </div>
    </div>
  );
}

/** The four seasons as stations on a métro line. */
function Metro() {
  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-[#b4532a] font-inter-tight text-xl font-bold text-white">4</span>
        <span className="font-semibold">Ligne des saisons · direction Hiver</span>
      </div>
      <ol className="sv-kids relative mt-10 grid gap-8 md:grid-cols-4 md:gap-4">
        <span aria-hidden className="absolute top-0 bottom-0 left-[13px] w-2 rounded-full bg-[#b4532a] md:top-[13px] md:right-0 md:bottom-auto md:left-0 md:h-2 md:w-auto" />
        {seasons.map(([n, m, x, c]) => (
          <li key={n} className="relative pl-12 md:pt-12 md:pl-0">
            <span aria-hidden className="absolute top-0 left-0 size-[34px] rounded-full border-[6px] border-[#b4532a] bg-white" />
            <p className={`${small}`} style={{ color: c }}>1er {m}</p>
            <p className={`${serif} mt-1 text-4xl`}>{n}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#1c2b4a]/70">{x}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-baseline gap-2" aria-label="Atelier Rue, home">
      <span className={`${serif} text-[30px] leading-none tracking-[0.14em] ${light ? "text-[#f5f1e8]" : ""}`}>ATELIER RUE</span>
      <span className={`hidden text-[10px] font-semibold tracking-[0.3em] sm:inline ${light ? "text-[#d9b56a]" : "text-[#a8222f]"}`}>PUNE</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#1c2b4a]/[calc(0.08+var(--sh)*0.12)] bg-[rgb(245_241_232/calc(0.84+var(--sh)*0.14))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`py-2 text-[15px] font-medium underline-offset-[6px] transition ${l.key === active ? "text-[#a8222f] underline decoration-2" : "text-[#1c2b4a]/70 hover:text-[#1c2b4a]"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#rdv`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 bg-[#1c2b4a] px-5 py-3 text-[15px] font-medium text-[#f5f1e8] transition hover:bg-[#a8222f] sm:inline-flex">Rendez-vous</Link>
            <Menu
              id="ar-menu"
              links={[{ label: "Accueil", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1.5" aria-hidden><span className="h-0.5 w-6 bg-[#f5f1e8]" /><span className="h-0.5 w-6 bg-[#a8222f]" /><span className="h-0.5 w-6 bg-[#f5f1e8]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center bg-[#1c2b4a]"
              panelClassName="bg-[#f5f1e8] p-6 text-[#1c2b4a]"
              top={<Logo />}
              closeClassName="bg-[#1c2b4a] px-5 py-3 text-sm font-medium text-[#f5f1e8]"
              linkClassName="block border-b border-[#1c2b4a]/15 py-4 font-instrument-serif text-5xl transition hover:text-[#a8222f]"
              currentClassName="italic text-[#a8222f]"
              bottom={<a href={tel} className="block bg-[#a8222f] py-4 text-center font-medium text-[#f5f1e8]">Appeler {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1c2b4a] text-[#f5f1e8]">
      <Awning className="h-10 rotate-180" />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1]`}>L&apos;élégance,<br /><span className="italic text-[#d9b56a]">sans effort.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#d9b56a]`}>La boutique</p>
          <p className="mt-4 text-[#f5f1e8]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f5f1e8]/80 hover:text-[#d9b56a]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f5f1e8]/80 hover:text-[#d9b56a]">{info.email}</a>
          <Plaque top="Koregaon Park" name="Lane 6" className="mt-6" />
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#d9b56a]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Accueil", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f5f1e8]/75 transition hover:text-[#d9b56a]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f5f1e8]/15 py-6 text-xs text-[#f5f1e8]/55`}>© 2026 {info.legalName} · Pune · Parisian essentials, cut in Pune.</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#1c2b4a] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} ${light ? "text-[#d9b56a]" : "text-[#a8222f]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-3 text-[clamp(2.8rem,5.8vw,5rem)] leading-[1] ${light ? "text-[#f5f1e8]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#a8222f]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-4 text-[clamp(3.2rem,8vw,7rem)] leading-[0.95] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#1c2b4a]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="overflow-clip rounded-t-[4px] bg-[#1c2b4a]"><Awning className="h-10" /><div className="p-3 pt-1"><div className="overflow-clip rounded-t-[999px] border-2 border-[#d9b56a]/60"><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" /></div></div></div>
          </div>
        )}
      </div>
    </section>
  );
}

function Rdv({ preset }: { preset?: string }) {
  return (
    <section id="rdv" className="scroll-mt-28 bg-[#1c2b4a] py-20 text-[#f5f1e8] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Rendez-vous" light>Écrivez-nous.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f5f1e8]/80">Book a private styling hour before the boutique opens, ask about a size, or simply say bonjour. We reply within 24 hours.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[#f5f1e8]/15 pb-2"><dt className="text-[#f5f1e8]/70">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="relative -rotate-1 bg-[#fbf8f1] p-6 text-[#1c2b4a] shadow-[0_40px_60px_-30px_rgb(0_0_0/0.5)] md:p-10">
            <div aria-hidden className="absolute top-5 right-5 grid h-20 w-16 rotate-3 place-items-center border-2 border-dashed border-[#a8222f]/60 bg-[#a8222f]/10 p-1">
              <span className={`${serif} text-center text-sm leading-tight text-[#a8222f]`}>PUNE<br />2026</span>
            </div>
            <p className={`${small} text-[#a8222f]`}>Carte de correspondance</p>
            <p className={`${serif} mt-1 text-5xl`}>Chère Atelier Rue,</p>
            <div className="mt-8">
              <ContactForm
                fields={[
                  { name: "name", label: "Nom", type: "text", required: true, half: true },
                  { name: "email", label: "Email", type: "email", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", half: true },
                  { name: "about", label: "À propos de", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[3].name, half: true },
                  { name: "message", label: "Message", type: "textarea", rows: 4 },
                ]}
                submitLabel="Envoyer"
                successTitle="Merci."
                successMessage="Nous vous répondrons sous 24 heures."
                labelClassName="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1c2b4a]/55"
                inputClassName="mt-1.5 w-full border-0 border-b border-[#1c2b4a]/25 bg-transparent px-0 py-3 outline-none transition focus:border-[#a8222f]"
                buttonClassName="flex w-full items-center justify-center gap-2 bg-[#a8222f] px-6 py-4 font-medium text-[#f5f1e8] transition hover:bg-[#861a25]"
                successClassName="p-8 text-center [&_h3]:font-instrument-serif [&_h3]:text-5xl"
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
      className="divide-y divide-[#1c2b4a]/15 border-y border-[#1c2b4a]/15"
      itemClassName=""
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-6 font-instrument-serif text-2xl md:text-3xl"
      answerClassName="pb-6 leading-relaxed text-[#1c2b4a]/75"
      icon={<span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-[#1c2b4a]/30 text-xl transition group-open:rotate-45 group-open:bg-[#a8222f] group-open:text-white">+</span>}
    />
  );
}

function Lookbook() {
  return (
    <div className="sv-kids flex snap-x gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
      {looks.map(([n, t, ph]) => (
        <figure key={n} className="w-[70vw] max-w-[300px] shrink-0 snap-start">
          <Photo photo={ph} sizes="300px" frameClassName="aspect-[3/4]" />
          <figcaption className="mt-3 flex items-baseline gap-3"><span className={`${small} text-[#a8222f]`}>Look {n}</span><span className={`${serif} text-2xl`}>{t}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#a8222f]`}>Parisian essentials, cut in Pune</p>
            <h1 className={`ld-blur ${serif} mt-4 text-[clamp(3.6rem,9vw,8rem)] leading-[0.9]`} style={d(0.08)}>L&apos;élégance,<br /><span className="italic text-[#a8222f]">sans effort.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#1c2b4a]/75" style={d(0.2)}>Trench coats, Breton stripes and the perfect white shirt, made in Pune to be worn for twenty years. Come by Lane 6, Koregaon Park, Tuesday to Sunday.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={to.service("les-essentiels")} className="inline-flex items-center gap-2 bg-[#1c2b4a] px-7 py-4 font-medium text-[#f5f1e8] transition hover:bg-[#a8222f]">Les essentiels <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("stylisme-prive")} className="inline-flex items-center gap-2 border border-[#1c2b4a]/30 px-7 py-4 font-medium transition hover:border-[#1c2b4a]">Stylisme privé</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.1)}><Shopfront /></div>
        </div>
      </section>

      <section className="bg-[#ece5d6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="La boutique">Five windows on the street.</Heading>
          <div className="mt-14"><Street list={services.slice(0, 3)} /></div>
          <Link href={to.services} className="sv-up mt-12 inline-flex items-center gap-2 font-semibold text-[#a8222f] underline-offset-4 hover:underline">All five windows <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="Les essentiels">Five pieces, twenty years.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#1c2b4a]/75">The wardrobe every collection is built on. French sizing, true to size, with free shipping across India over ₹5,000 in a reusable garment bag.</p>
          </div>
          <div className="lg:col-span-6"><Receipt /></div>
        </div>
      </section>

      <section className="bg-[#ece5d6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Les saisons">Four collections, on the first of the month.</Heading>
          <div className="mt-14"><Metro /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Lookbook">Automne – Hiver 2026.</Heading>
          <div className="mt-12"><Lookbook /></div>
        </div>
      </section>

      <Rdv />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="La maison" title={<>Paris, <span className="italic text-[#a8222f]">then Pune.</span></>} intro="After a decade in Paris ateliers, Céline D'Mello came home to Koregaon Park to make the clothes she couldn't find here: quiet, precise, and meant to be worn for twenty years." photo={p.team[1]} />
      <section className="bg-[#ece5d6] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="sv-up lg:col-span-5"><Photo photo={p.about} sizes="(min-width:1024px) 40vw, 90vw" frameClassName="aspect-[4/5]" /></div>
          <div className="lg:col-span-7">
            <Heading kicker="Ce que nous croyons">Fewer, better, longer.</Heading>
            <ol className="sv-kids mt-10 divide-y divide-[#1c2b4a]/15 border-y border-[#1c2b4a]/15">
              {[["Fewer pieces", "Four small collections a year, never a sale rail."], ["Better cloth", "Gabardine, wool crepe, poplin and nappa, chosen by hand."], ["Made nearby", "Cut and sewn in Pune; ballerinas made in Agra."], ["Kept longer", "Free hems and sleeves, and honest advice on care."]].map(([t, x], i) => (
                <li key={t} className="grid gap-2 py-5 sm:grid-cols-[4rem_12rem_1fr] sm:items-baseline"><span className={`${serif} text-3xl italic text-[#a8222f]`}>0{i + 1}</span><span className={`${serif} text-3xl`}>{t}</span><span className="text-[#1c2b4a]/70">{x}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Les saisons">The year, as a métro line.</Heading>
          <div className="mt-14"><Metro /></div>
        </div>
      </section>
      <Rdv />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="La boutique" title={<>Five windows <span className="italic text-[#a8222f]">on Lane 6.</span></>} intro="The essentials, the season's collection, a short line for men, a private styling hour before the doors open, and the workroom upstairs that adjusts what you buy." />
      <section className={`${wrap} pb-24`}><Street /></section>
      <section className="bg-[#ece5d6] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-6"><Heading kicker="Les essentiels">On the receipt.</Heading></div>
          <div className="lg:col-span-6"><Receipt /></div>
        </div>
      </section>
      <Rdv />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.en} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9" style={d(0.3)}>
          <Link href={`${to.contact}#rdv`} className="inline-flex items-center gap-2 bg-[#1c2b4a] px-7 py-4 font-medium text-[#f5f1e8] transition hover:bg-[#a8222f]">Prendre rendez-vous <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#ece5d6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="En bref">The details.</Heading>
          <dl className="sv-kids mt-12 grid gap-px bg-[#1c2b4a]/15 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="bg-[#f5f1e8] p-7"><dt className={`${small} text-[#a8222f]`}>{k}</dt><dd className={`${serif} mt-3 text-3xl`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      {s.slug === "les-essentiels" && (
        <section className="py-20 md:py-28">
          <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
            <div className="lg:col-span-6"><Heading kicker="Les cinq">On the receipt.</Heading></div>
            <div className="lg:col-span-6"><Receipt /></div>
          </div>
        </section>
      )}
      {s.slug === "automne-hiver-2026" && (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="Lookbook">The looks.</Heading>
            <div className="mt-12"><Lookbook /></div>
          </div>
        </section>
      )}
      <section className={s.slug === "les-essentiels" || s.slug === "automne-hiver-2026" ? "bg-[#ece5d6] py-20 md:py-28" : "py-20 md:py-28"}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">On nous demande.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`ar-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="La boutique">Other windows.</Heading>
          <div className="mt-14"><Street list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Rdv preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Rendez-vous" title={<>Lane 6, <span className="italic text-[#a8222f]">Koregaon Park.</span></>} intro="Open Tuesday to Sunday, 11h to 20h. Private styling on weekday mornings, before the doors open, by appointment." photo={p.gallery[5]} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-px bg-[#1c2b4a]/15 md:grid-cols-3">
          <div className="bg-[#f5f1e8] p-8"><p className={`${small} text-[#a8222f]`}>Adresse</p><p className={`${serif} mt-3 text-3xl`}>{info.address}</p><Plaque top="Koregaon Park" name="Lane 6" className="mt-5" /></div>
          <div className="bg-[#f5f1e8] p-8"><p className={`${small} text-[#a8222f]`}>Téléphone & email</p><a href={tel} className={`${serif} mt-3 block text-3xl hover:text-[#a8222f]`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#1c2b4a]/75 hover:text-[#a8222f]">{info.email}</a></div>
          <div className="bg-[#f5f1e8] p-8"><p className={`${small} text-[#a8222f]`}>Horaires</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#1c2b4a]/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Rdv />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>On nous <span className="italic text-[#a8222f]">demande.</span></>} intro="About sizes and alterations, shipping and returns, and visiting the boutique." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><span aria-hidden className="grid size-11 place-items-center rounded-full font-bold text-white" style={{ background: seasons[gi].at(3) }}>{gi + 1}</span><h2 className={`sv-up ${serif} mt-4 text-5xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`ar-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Rdv />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles orders, returns, styling appointments and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="bg-[#fbf8f1] p-6 shadow-[0_20px_40px_-30px_rgb(28_43_74/0.5)] md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "bg-[#ece5d6] p-5",
              tocTitle: `${small} text-[#a8222f]`,
              tocLink: "text-sm text-[#1c2b4a]/75 hover:text-[#a8222f]",
              section: "border-t border-[#1c2b4a]/15 py-8 first:border-0 first:pt-0",
              h2: "font-instrument-serif text-4xl",
              num: "mr-3 italic text-[#a8222f]",
              p: "mt-4 leading-relaxed text-[#1c2b4a]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#1c2b4a]/80 before:mt-2.5 before:h-0.5 before:w-3 before:shrink-0 before:bg-[#a8222f] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Politique de <span className="italic text-[#a8222f]">confidentialité.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Conditions <span className="italic text-[#a8222f]">générales.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
