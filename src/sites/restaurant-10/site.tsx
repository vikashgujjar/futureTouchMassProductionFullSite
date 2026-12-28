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
import { cakes, faq, info, links, p, services, to, vitrine, type Service } from "./data";

/*
 * Patisserie Lune, the website: "La Boîte & les Couches" (the box and the layers). The landing page is pastel
 * moonlight; the website is the moment a cake box is opened. On the home page the ribbon slips off a striped box, the
 * lid lifts and a slice of the Lune Signature rises, layer by layer, under a gold crescent. A cake picker (radio
 * inputs, no script) swaps the slice to any of the five cakes; a croissant's lamination folds from 3 to 27 layers as
 * you scroll; the week is drawn as phases of the moon; the vitrine is a glass case of cloches; and afternoon tea is a
 * three-tier stand.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-cormorant";
const small = "text-[11px] font-semibold tracking-[0.28em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Pâtisserie pieces ───────────────────────── */

/** A gold crescent moon. */
function Crescent({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 40 40" className={className} aria-hidden><path d="M27 4A17 17 0 1 0 36 30 14 14 0 1 1 27 4Z" fill="#c9a25a" /></svg>;
}

/** A cake slice in cross-section. */
function Slice({ layers, className = "", animate }: { layers: string[]; className?: string; animate?: boolean }) {
  return (
    <div className={`flex flex-col-reverse overflow-clip rounded-[10px_10px_6px_6px] shadow-[0_24px_30px_-20px_rgb(59_35_64/0.6)] ${className}`}>
      {layers.map((c, i) => (
        <span key={i} className={`block ${i === layers.length - 1 ? "h-[14%]" : i % 2 ? "h-[24%]" : "h-[31%]"} ${animate ? "pl-layer" : ""}`} style={{ background: c, ...(animate ? d(1.6 + i * 0.22) : {}) }} />
      ))}
    </div>
  );
}

/** The hero: a striped box whose ribbon slips off and lid lifts on a slice of cake. */
function CakeBox() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" role="img" aria-label="A pink-and-cream striped cake box: the ribbon slips off, the lid lifts, and a slice of Lune Signature cake rises layer by layer under a gold crescent">
      <span className="absolute inset-x-[10%] bottom-[6%] h-[5%] rounded-full bg-[#3b2340]/15 blur-md" />
      <div className="absolute inset-x-[14%] bottom-[10%] h-[44%] rounded-[6px] bg-[repeating-linear-gradient(90deg,#f7d6df_0_22px,#fffaf3_22px_44px)] shadow-[inset_0_-14px_0_rgb(59_35_64/0.06)]">
        <p className={`${serif} absolute inset-x-0 bottom-[12%] text-center text-[clamp(1.2rem,3.4vw,2rem)] tracking-[0.3em] text-[#3b2340] italic`}>Lune</p>
      </div>
      <div className="absolute inset-x-[30%] bottom-[30%] h-[40%]">
        <Slice layers={cakes[0][4]} animate className="size-full" />
        <Crescent className="pl-moon absolute -top-[22%] left-1/2 w-[32%] -translate-x-1/2" />
      </div>
      <div className="pl-lid absolute inset-x-[11%] bottom-[48%] h-[12%] rounded-[8px] bg-[repeating-linear-gradient(90deg,#f2b8c6_0_22px,#fffaf3_22px_44px)] shadow-[0_10px_20px_-10px_rgb(59_35_64/0.5)]" />
      <div className="pl-ribbon pointer-events-none absolute inset-x-[14%] bottom-[10%] h-[50%]">
        <span className="absolute inset-y-0 left-1/2 w-[7%] -translate-x-1/2 bg-[#c9a25a]" />
        <span className="absolute inset-x-0 top-[30%] h-[7%] bg-[#c9a25a]" />
        <span className="absolute -top-[10%] left-1/2 h-[16%] w-[34%] -translate-x-1/2"><span className="absolute left-0 h-full w-1/2 rounded-[50%_10%_50%_50%] border-[6px] border-[#c9a25a]" /><span className="absolute right-0 h-full w-1/2 rounded-[10%_50%_50%_50%] border-[6px] border-[#c9a25a]" /></span>
      </div>
      {[[10, 20], [84, 14], [90, 54], [4, 60]].map(([x, y], i) => <span key={i} className="pl-twinkle absolute text-[#c9a25a]" style={{ left: `${x}%`, top: `${y}%`, ...d(2 + i * 0.4) }} aria-hidden>✦</span>)}
    </div>
  );
}

/* Literal Tailwind maps for the cake picker. */
const cakeOn = [
  "group-has-[#pl-signature:checked]:bg-[#3b2340] group-has-[#pl-signature:checked]:text-[#fbf5ee] group-has-[#pl-signature:focus-visible]:ring-4",
  "group-has-[#pl-noir:checked]:bg-[#3b2340] group-has-[#pl-noir:checked]:text-[#fbf5ee] group-has-[#pl-noir:focus-visible]:ring-4",
  "group-has-[#pl-fraisier:checked]:bg-[#3b2340] group-has-[#pl-fraisier:checked]:text-[#fbf5ee] group-has-[#pl-fraisier:focus-visible]:ring-4",
  "group-has-[#pl-mangue:checked]:bg-[#3b2340] group-has-[#pl-mangue:checked]:text-[#fbf5ee] group-has-[#pl-mangue:focus-visible]:ring-4",
  "group-has-[#pl-earlgrey:checked]:bg-[#3b2340] group-has-[#pl-earlgrey:checked]:text-[#fbf5ee] group-has-[#pl-earlgrey:focus-visible]:ring-4",
];
const cakeShow = [
  "hidden group-has-[#pl-signature:checked]:block",
  "hidden group-has-[#pl-noir:checked]:block",
  "hidden group-has-[#pl-fraisier:checked]:block",
  "hidden group-has-[#pl-mangue:checked]:block",
  "hidden group-has-[#pl-earlgrey:checked]:block",
];

/** Cake picker: the slice changes to the chosen cake. */
function CakePicker() {
  return (
    <div className="group grid items-center gap-10 rounded-[40px] bg-white p-6 shadow-[0_30px_60px_-40px_rgb(59_35_64/0.5)] md:grid-cols-2 md:p-12">
      <fieldset>
        <legend className={`${small} text-[#b0607a]`}>La carte des gâteaux</legend>
        <div className="mt-5 space-y-2.5">
          {cakes.map(([id, n, , price], i) => (
            <div key={id}>
              <input type="radio" name="pl-cake" id={`pl-${id}`} defaultChecked={i === 0} className="sr-only" />
              <label htmlFor={`pl-${id}`} className={`flex cursor-pointer items-baseline justify-between gap-4 rounded-full border border-[#3b2340]/15 px-5 py-3 ring-[#f2b8c6] transition hover:border-[#3b2340]/50 ${cakeOn[i]}`}>
                <span className={`${serif} text-2xl`}>{n}</span><span className="text-sm whitespace-nowrap opacity-75">{price}</span>
              </label>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-[#3b2340]/65">All celebration cakes need 48 hours&apos; notice. Eggless versions of every cake are available.</p>
      </fieldset>
      <div aria-live="polite">
        {cakes.map(([id, n, desc, , layers], i) => (
          <div key={id} className={cakeShow[i]}>
            <div className="relative mx-auto aspect-[4/3] w-[70%]">
              <Slice layers={layers} className="pl-pop size-full" />
              <Crescent className="absolute -top-[18%] left-1/2 w-[22%] -translate-x-1/2" />
            </div>
            <p className={`${serif} mt-6 text-center text-4xl italic`}>{n}</p>
            <p className="mt-1 text-center text-[#3b2340]/70">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Lamination: a croissant's layers fold from 3 to 27 as it scrolls through. */
function Lamination() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div className="relative mx-auto aspect-[5/3] w-full max-w-[460px]" role="img" aria-label="A block of croissant dough in cross-section, its butter and dough layers folding finer and finer from 3 to 27">
        <div className="pl-fold absolute inset-0 rounded-[30px] shadow-[0_30px_40px_-25px_rgb(59_35_64/0.6)]" />
        <p className={`${serif} pl-count absolute -right-3 -bottom-6 grid size-28 place-items-center rounded-full bg-[#3b2340] text-center text-[#fbf5ee]`}><span className="text-sm not-italic">layers</span></p>
      </div>
      <ol className="sv-kids space-y-4">
        {[["Day 1", "Détrempe mixed and rested overnight."], ["Day 2", "Butter locked in, then three letter folds: 3, 9, 27 layers."], ["Day 3", "Shaped, proofed and baked; out at 8 am."]].map(([t, x]) => (
          <li key={t} className="flex gap-5 border-b border-[#3b2340]/12 pb-4"><span className={`${serif} w-20 shrink-0 text-3xl italic text-[#b0607a]`}>{t}</span><span className="pt-1.5 text-lg text-[#3b2340]/75">{x}</span></li>
        ))}
      </ol>
    </div>
  );
}

/** The week as phases of the moon. */
function MoonWeek() {
  const days: [string, string][] = [["Mon", "closed"], ["Tue", "8 – 8"], ["Wed", "8 – 8"], ["Thu", "8 – 8"], ["Fri", "8 – 8"], ["Sat", "8 – 8 · tea"], ["Sun", "8 – 8 · tea"]];
  return (
    <ol className="sv-kids grid grid-cols-4 gap-4 sm:grid-cols-7">
      {days.map(([day, h], i) => (
        <li key={day} className="text-center">
          <span aria-hidden className="relative mx-auto block size-14 overflow-clip rounded-full bg-[#3b2340]/12 md:size-16">
            <span className="absolute inset-0 rounded-full bg-[#c9a25a]" style={{ clipPath: i === 0 ? "inset(0 100% 0 0)" : `inset(0 0 0 ${100 - (i / 6) * 100}%)` }} />
          </span>
          <p className={`${serif} mt-2 text-2xl`}>{day}</p>
          <p className="text-xs text-[#3b2340]/60">{h}</p>
        </li>
      ))}
    </ol>
  );
}

/** The vitrine: cloches in a glass case. */
function Vitrine() {
  const photos = [p.gallery[0], p.gallery[1], p.gallery[4], p.gallery[5]];
  return (
    <div className="rounded-[40px] border-[10px] border-white bg-[linear-gradient(180deg,#fdf0f3,#f6e7d8)] p-6 shadow-[0_30px_60px_-40px_rgb(59_35_64/0.5)] md:p-10">
      <ul className="sv-kids grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {vitrine.map(([n, pr], i) => (
          <li key={n} className="text-center">
            <div className="relative mx-auto w-[86%]">
              <div className="aspect-square overflow-clip rounded-t-full border-4 border-white/80 shadow-[inset_0_0_30px_rgb(255_255_255/0.7)]"><Photo photo={photos[i]} sizes="(min-width:768px) 20vw, 40vw" frameClassName="size-full" /></div>
              <span aria-hidden className="absolute -top-3 left-1/2 size-5 -translate-x-1/2 rounded-full bg-white shadow" />
              <span aria-hidden className="mx-auto block h-3 w-[110%] -translate-x-[4.5%] rounded-full bg-white" />
            </div>
            <p className={`${serif} mt-4 text-2xl`}>{n}</p>
            <p className="mt-1 inline-block rounded-full bg-white px-3 py-1 text-sm">{pr}</p>
          </li>
        ))}
      </ul>
      <div aria-hidden className="mt-8 h-2 rounded-full bg-[#c9a25a]/60" />
    </div>
  );
}

/** Afternoon tea: a three-tier stand. */
function TeaStand() {
  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-[320px]" role="img" aria-label="A three-tier afternoon tea stand with pastries on top, scones in the middle and sandwiches at the bottom">
      <span className="absolute inset-y-[4%] left-1/2 w-2 -translate-x-1/2 rounded-full bg-[#c9a25a]" />
      <span className="absolute top-0 left-1/2 size-6 -translate-x-1/2 rounded-full border-4 border-[#c9a25a]" />
      {[[22, 46, ["#f2b8c6", "#b9d4a0", "#f3d9a4", "#e8d4f0"]], [52, 64, ["#e6c38f", "#e6c38f", "#fffaf3"]], [82, 84, ["#f4f1e6", "#d8e8c6", "#f4f1e6", "#d8e8c6"]]].map(([y, w, items], i) => (
        <div key={i} className="sv-up absolute left-1/2 -translate-x-1/2" style={{ top: `${y}%`, width: `${w}%` }}>
          <div className="flex items-end justify-center gap-1.5 px-3">{(items as string[]).map((c, k) => <span key={k} className={`block ${i === 1 ? "h-6 rounded-t-full" : i === 2 ? "h-4 rounded-[2px]" : "h-5 rounded-full"} flex-1`} style={{ background: c }} />)}</div>
          <span className="block h-3 rounded-full bg-white shadow-[0_6px_10px_-4px_rgb(59_35_64/0.4)] ring-2 ring-[#c9a25a]/60" />
        </div>
      ))}
    </div>
  );
}

/** A service card, like a pâtisserie label. */
function Card({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group flex h-full flex-col rounded-[200px_200px_28px_28px] bg-white p-4 shadow-[0_24px_40px_-30px_rgb(59_35_64/0.6)] transition hover:-translate-y-1">
      <div className="overflow-clip rounded-[200px_200px_20px_20px]"><Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[4/4]" className="transition duration-700 group-hover:scale-105" /></div>
      <div className="flex flex-1 flex-col items-center px-3 pt-5 pb-3 text-center">
        <span className={`${small} rounded-full px-3 py-1 text-[#3b2340]`} style={{ background: s.tint }}>{s.fr}</span>
        <p className={`${serif} mt-3 text-3xl leading-tight`}>{s.name}</p>
        <p className="mt-2 leading-relaxed text-[#3b2340]/70">{s.line}</p>
        <p className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-[#b0607a]">Découvrir <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
      </div>
    </Link>
  );
}

function Cards({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <Card key={s.slug} s={s} />)}</div>;
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2" aria-label="Patisserie Lune, home">
      <Crescent className="size-8" />
      <span className="leading-none">
        <span className={`${serif} block text-[30px] tracking-[0.18em] ${light ? "text-[#fbf5ee]" : ""}`}>LUNE</span>
        <span className={`block text-[9px] tracking-[0.36em] uppercase ${light ? "text-[#fbf5ee]/60" : "text-[#3b2340]/55"}`}>Pâtisserie</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(251_245_238/calc(0.84+var(--sh)*0.14))] shadow-[0_10px_30px_-24px_rgb(59_35_64/calc(var(--sh)*0.6))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[14px] font-medium tracking-wide transition ${l.key === active ? "text-[#b0607a]" : "text-[#3b2340]/65 hover:text-[#3b2340]"}`}>
                {l.label}{l.key === active && <Crescent className="absolute -top-2 left-1/2 w-3 -translate-x-1/2" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#preorder`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#3b2340] px-5 py-3 text-[14px] font-medium text-[#fbf5ee] transition hover:bg-[#b0607a] sm:inline-flex">Pre-order a cake</Link>
            <Menu
              id="pl-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<Crescent className="size-6" />}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-white shadow"
              panelClassName="bg-[#fbf5ee] p-6 text-[#3b2340]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#3b2340] px-5 py-3 text-sm text-[#fbf5ee]"
              linkClassName="block border-b border-[#3b2340]/12 py-4 font-cormorant text-5xl italic transition hover:text-[#b0607a]"
              currentClassName="text-[#b0607a]"
              bottom={<a href={tel} className="block rounded-full bg-[#f2b8c6] py-4 text-center font-medium text-[#3b2340]">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className="h-1.5 bg-[repeating-linear-gradient(90deg,#f2b8c6_0_22px,#fffaf3_22px_44px)]" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3b2340] text-[#fbf5ee]">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.02] italic`}>Laminated by hand,<br /><span className="text-[#f2b8c6]">three days ahead.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#f2b8c6]`}>La boutique</p>
          <p className="mt-4 text-[#fbf5ee]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#fbf5ee]/80 hover:text-[#f2b8c6]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#fbf5ee]/80 hover:text-[#f2b8c6]">{info.email}</a>
          <p className="mt-3 text-sm text-[#fbf5ee]/60">Tuesday – Sunday, 8 am – 8 pm</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#f2b8c6]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#fbf5ee]/75 transition hover:text-[#f2b8c6]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#fbf5ee]/12 py-6 text-xs text-[#fbf5ee]/50`}>© 2026 {info.legalName} · Koregaon Park, Pune</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#3b2340] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} ${light ? "text-[#f2b8c6]" : "text-[#b0607a]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.6rem,5.6vw,4.8rem)] leading-[1] ${light ? "text-[#fbf5ee]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#b0607a]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-4 text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.95] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#3b2340]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="overflow-clip rounded-[220px_220px_30px_30px] border-[10px] border-white shadow-[0_40px_60px_-35px_rgb(59_35_64/0.6)]">
              <Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" />
            </div>
            <Crescent className="absolute -top-4 right-6 w-14" />
          </div>
        )}
      </div>
    </section>
  );
}

function Preorder({ preset }: { preset?: string }) {
  return (
    <section id="preorder" className="scroll-mt-24 bg-[#3b2340] py-20 text-[#fbf5ee] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Pre-order · book a class" light>Tell us what you&apos;re celebrating.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#fbf5ee]/80">Collect from Lane 5, Koregaon Park, or have it delivered across Pune in a chilled van for ₹250. Menu cakes need 48 hours; custom cakes two weeks.</p>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[36px] bg-[#fbf5ee] p-6 text-[#3b2340] md:p-10">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                { name: "for", label: "I'd like", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                { name: "cake", label: "Cake", type: "select", options: [...cakes.map((c) => c[1]), "Not a cake"], half: true },
                { name: "date", label: "Date needed", type: "date", required: true, half: true },
                { name: "eggless", label: "Eggless?", type: "select", options: ["No", "Yes, eggless"], half: true },
                { name: "message", label: "Message on cake (max 30 characters) or other details", type: "textarea", rows: 2 },
              ]}
              submitLabel="Place pre-order"
              successTitle="Merci beaucoup!"
              successMessage="We'll call to confirm details and share a payment link."
              labelClassName="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#3b2340]/55"
              inputClassName="mt-1 w-full rounded-full border border-[#3b2340]/15 bg-white px-5 py-3 outline-none transition focus:border-[#b0607a]"
              buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#b0607a] px-6 py-4 font-medium text-white transition hover:bg-[#3b2340]"
              successClassName="p-8 text-center [&_h3]:font-cormorant [&_h3]:text-5xl [&_h3]:italic [&_h3]:text-[#b0607a]"
            />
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
      className="space-y-3"
      itemClassName="rounded-[28px] bg-white"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 font-cormorant text-2xl"
      answerClassName="px-6 pb-6 leading-relaxed text-[#3b2340]/75"
      icon={<span aria-hidden className="transition duration-500 group-open:rotate-[200deg]"><Crescent className="size-6" /></span>}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#b0607a]`}>Pâtisserie · Salon de thé · Koregaon Park</p>
            <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3.4rem,8.4vw,7rem)] leading-[0.92]`} style={d(0.08)}>Open the box <span className="text-[#b0607a] italic">slowly.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#3b2340]/75" style={d(0.2)}>Our pastry chef Anaïs Rao trained in Paris and laminates every croissant by hand, three days ahead. Cakes in five flavours, every one available eggless.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#preorder`} className="inline-flex items-center gap-2 rounded-full bg-[#3b2340] px-7 py-4 font-medium text-[#fbf5ee] transition hover:bg-[#b0607a]">Pre-order a cake <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("afternoon-tea")} className="inline-flex items-center gap-2 rounded-full border border-[#3b2340]/25 px-7 py-4 font-medium transition hover:border-[#3b2340]">Afternoon tea</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.1)}><CakeBox /></div>
        </div>
      </section>

      <section className="bg-[#f6e7ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The cake menu" center>Choose a slice.</Heading>
          <div className="sv-up mt-12"><CakePicker /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="In the glass case today">La vitrine.</Heading>
          <div className="sv-up mt-12"><Vitrine /></div>
        </div>
      </section>

      <section className="bg-[#f3ecdf] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Three days, 27 layers">Every croissant, by hand.</Heading>
          <div className="mt-14"><Lamination /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Cakes & classes">Five sweet things.</Heading>
          <div className="mt-14"><Cards /></div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className={wrap}>
          <Heading kicker="Our week" center>Open six nights of the moon.</Heading>
          <div className="mt-12"><MoonWeek /></div>
        </div>
      </section>

      <Preorder />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Our kitchen" title={<>Three days <span className="text-[#b0607a] italic">ahead.</span></>} intro="Patisserie Lune is a pâtisserie and salon de thé on Lane 5 in Koregaon Park. Our pastry chef Anaïs Rao trained in Paris; she and her team laminate every croissant by hand over three days, bake celebration cakes to order and pour afternoon tea under the arched windows." photo={p.gallery[4]} />
      <section className="bg-[#f3ecdf] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Three days, 27 layers">Lamination, by hand.</Heading>
          <div className="mt-14"><Lamination /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <Heading kicker="Le salon de thé">Afternoon tea under the arches.</Heading>
            <p className="sv-up mt-6 max-w-lg text-lg leading-relaxed text-[#3b2340]/75">A pot of Darjeeling first flush and a slice of fraisier, or the full stand for two at the weekend: six pastries, two scones and finger sandwiches, ₹1,950.</p>
          </div>
          <div className="lg:col-span-5"><TeaStand /></div>
        </div>
      </section>
      <section className="bg-[#f6e7ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Our week" center>Open six nights of the moon.</Heading>
          <div className="mt-12"><MoonWeek /></div>
        </div>
      </section>
      <Preorder />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Cakes & classes" title={<>Five sweet <span className="text-[#b0607a] italic">things.</span></>} intro="Celebration cakes from our menu, custom and tiered cakes, gift boxes and wedding favours, weekend afternoon tea, and baking classes in our kitchen." />
      <section className={`${wrap} pb-24`}><Cards /></section>
      <section className="bg-[#f6e7ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The cake menu" center>Choose a slice.</Heading>
          <div className="sv-up mt-12"><CakePicker /></div>
        </div>
      </section>
      <Preorder />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.fr} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-8" style={d(0.3)}>
          <Link href={`${to.contact}#preorder`} className="inline-flex items-center gap-2 rounded-full bg-[#3b2340] px-7 py-4 font-medium text-[#fbf5ee] transition hover:bg-[#b0607a]">{s.slug === "baking-classes" ? "Book a class" : s.slug === "afternoon-tea" ? "Book afternoon tea" : "Pre-order"} <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#f6e7ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="En bref" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="rounded-[28px] bg-white p-6 text-center"><dt className={`${small} text-[#b0607a]`}>{k}</dt><dd className={`${serif} mt-3 text-2xl leading-tight`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          {s.slug === "celebration-cakes" || s.slug === "custom-tiered" ? (
            <><Heading kicker="The cake menu" center>Choose a slice.</Heading><div className="sv-up mt-12"><CakePicker /></div></>
          ) : s.slug === "afternoon-tea" ? (
            <div className="grid items-center gap-14 lg:grid-cols-12"><div className="lg:col-span-7"><Heading kicker="For two">Three tiers.</Heading><p className="sv-up mt-6 max-w-lg text-lg text-[#3b2340]/75">Pastries on top, scones in the middle, sandwiches below. Eat from the bottom up.</p></div><div className="lg:col-span-5"><TeaStand /></div></div>
          ) : s.slug === "baking-classes" ? (
            <><Heading kicker="The croissant class">Three days in four hours.</Heading><div className="mt-14"><Lamination /></div></>
          ) : (
            <><Heading kicker="In the glass case today">La vitrine.</Heading><div className="sv-up mt-12"><Vitrine /></div></>
          )}
        </div>
      </section>
      <section className="bg-[#f6e7ea] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Petites questions">Questions.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`pl-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Aussi chez Lune">Also from our kitchen.</Heading>
          <div className="mt-14"><Cards list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Preorder preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Pre-order · visit" title={<>Lane 5, <span className="text-[#b0607a] italic">Koregaon Park.</span></>} intro="Croissants out at 8 am, Tuesday to Sunday; afternoon tea at the weekend from 3 to 6. Monday, the ovens rest." photo={p.about} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[28px] bg-white p-7"><p className={`${small} text-[#b0607a]`}>Address</p><p className={`${serif} mt-3 text-3xl leading-tight`}>{info.address}</p></div>
          <div className="rounded-[28px] bg-[#3b2340] p-7 text-[#fbf5ee]"><p className={`${small} text-[#f2b8c6]`}>Phone & email</p><a href={tel} className={`${serif} mt-3 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#fbf5ee]/80">{info.email}</a></div>
          <div className="rounded-[28px] bg-white p-7"><p className={`${small} text-[#b0607a]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#3b2340]/55">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Preorder />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Petites questions" title={<>Before you <span className="text-[#b0607a] italic">order.</span></>} intro="About notice for cakes, eggless versions, delivery and allergies." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><Crescent className="w-10" /><h2 className={`sv-up ${serif} mt-3 text-5xl italic`}>{group}</h2><span className="sr-only">Group {gi + 1}</span></div>
              <div className="lg:col-span-8"><Questions name={`pl-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Preorder />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles cake orders, classes, allergies and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[36px] bg-white p-6 md:p-12">
          <LegalArticle
            sections={sections}
            c={{
              toc: "rounded-[24px] bg-[#f6e7ea] p-5",
              tocTitle: `${small} text-[#b0607a]`,
              tocLink: "text-sm text-[#3b2340]/75 hover:text-[#b0607a]",
              section: "border-t border-[#3b2340]/10 py-8 first:border-0 first:pt-0",
              h2: "font-cormorant text-4xl",
              num: "mr-3 font-cormorant italic text-[#b0607a]",
              p: "mt-4 leading-relaxed text-[#3b2340]/80",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#3b2340]/80 before:mt-2 before:size-2.5 before:shrink-0 before:rounded-full before:bg-[#f2b8c6] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#b0607a] italic">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms & <span className="text-[#b0607a] italic">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
