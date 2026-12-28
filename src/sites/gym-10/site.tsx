import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { etiquette, faq, info, links, p, services, team, tiers, to, type Service } from "./data";

/*
 * Summit Fitness Club, the website: "The Key & the Plan". The landing page is deep green and brushed gold with doors
 * that swing open; the website is the members' side of the door, in ivory, oxblood and champagne gold. A member's card
 * turns slowly in the light, the club is drawn as an architect's floor plan whose rooms open their pages, and the
 * house rules are set like a dining-room menu.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-cormorant";
const small = "font-manrope text-[10.5px] font-semibold tracking-[0.34em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const gold = "#b89a5b";

/* ───────────────────────── Club pieces ───────────────────────── */

/** A member's card that turns slowly in the light. */
function MemberCard({ className = "" }: { className?: string }) {
  return (
    <div className={`[perspective:1200px] ${className}`} role="img" aria-label="A Summit member's card">
      <div className="sm-tilt relative aspect-[1.586] w-full overflow-clip rounded-[22px] bg-[radial-gradient(120%_120%_at_0%_0%,#7a2633,#4a141d_60%,#2e0b11)] p-6 text-[#e9d9b4] shadow-[0_40px_80px_-30px_rgb(46_11_17/0.7)] [transform-style:preserve-3d] md:p-8">
        <span aria-hidden className="sm-foil absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgb(255_236_190/0.35)_48%,transparent_60%)] bg-[length:250%_100%]" />
        <span aria-hidden className="absolute -right-16 -bottom-16 size-56 rounded-full border border-[#b89a5b]/30" />
        <span aria-hidden className="absolute -right-8 -bottom-8 size-40 rounded-full border border-[#b89a5b]/30" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <span><span className={`${serif} block text-3xl tracking-[0.2em] md:text-4xl`}>SUMMIT</span><span className="text-[9px] font-semibold tracking-[0.4em] text-[#e9d9b4]/60">FITNESS CLUB · EST. 2008</span></span>
            <span aria-hidden className="h-9 w-12 rounded-[6px] bg-[linear-gradient(135deg,#e8d39b,#a98a49)] shadow-inner" />
          </div>
          <div className="flex items-end justify-between">
            <span><span className="block text-[9px] tracking-[0.35em] text-[#e9d9b4]/55">MEMBER Nº</span><span className={`${serif} text-2xl tracking-[0.25em] md:text-3xl`}>0412</span></span>
            <span className={`${serif} text-lg italic text-[#e9d9b4]/80`}>Jubilee Hills</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The club as an architect's floor plan. Each room opens its page. */
function Plan() {
  const rooms: { slug: string; x: number; y: number; w: number; h: number; label: string }[] = [
    { slug: "training-floor", x: 20, y: 20, w: 300, h: 200, label: "Training floor" },
    { slug: "saline-pool", x: 340, y: 20, w: 440, h: 200, label: "Saline pool · 25 m" },
    { slug: "hydro-spa", x: 560, y: 240, w: 220, h: 180, label: "Hydro spa" },
    { slug: "mind-movement", x: 20, y: 240, w: 240, h: 180, label: "Studios" },
    { slug: "members-lounge", x: 280, y: 240, w: 260, h: 180, label: "Lounge & dining" },
  ];
  return (
    <svg viewBox="0 0 800 470" className="h-auto w-full" role="img" aria-label="Floor plan of the club: training floor, saline pool, hydro spa, studios and lounge">
      <defs><pattern id="sm-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke={gold} strokeOpacity=".25" strokeWidth="2" /></pattern></defs>
      <rect x="6" y="6" width="788" height="428" fill="none" stroke="#1c1a17" strokeWidth="6" className="sm-draw" pathLength={1} />
      {rooms.map((r, i) => (
        <a key={r.slug} href={to.service(r.slug)} className="group/room outline-none" aria-label={r.label}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="#fbf8f2" stroke="#1c1a17" strokeWidth="2" className="transition group-hover/room:fill-[#efe3cc] group-focus-visible/room:fill-[#efe3cc]" />
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="url(#sm-hatch)" className="opacity-0 transition group-hover/room:opacity-100" />
          {r.slug === "saline-pool" && Array.from({ length: 5 }, (_, k) => <line key={k} x1={r.x + 40} x2={r.x + r.w - 40} y1={r.y + 40 + k * 26} y2={r.y + 40 + k * 26} stroke="#5a8fa8" strokeOpacity=".5" strokeDasharray="10 8" />)}
          {r.slug === "saline-pool" && <rect x={r.x + 30} y={r.y + 25} width={r.w - 60} height={r.h - 50} fill="#5a8fa8" fillOpacity=".12" stroke="#5a8fa8" strokeOpacity=".5" />}
          {r.slug === "training-floor" && Array.from({ length: 8 }, (_, k) => <rect key={k} x={r.x + 30 + (k % 4) * 66} y={r.y + 40 + Math.floor(k / 4) * 70} width="44" height="22" rx="4" fill="none" stroke="#1c1a17" strokeOpacity=".35" />)}
          {r.slug === "hydro-spa" && [0, 1, 2].map((k) => <circle key={k} cx={r.x + 50 + k * 60} cy={r.y + 70} r="20" fill="none" stroke="#1c1a17" strokeOpacity=".3" />)}
          {r.slug === "members-lounge" && [0, 1, 2, 3].map((k) => <circle key={k} cx={r.x + 50 + k * 54} cy={r.y + 80} r="14" fill="none" stroke="#1c1a17" strokeOpacity=".3" />)}
          {r.slug === "mind-movement" && [0, 1, 2].map((k) => <rect key={k} x={r.x + 30 + k * 64} y={r.y + 50} width="40" height="80" rx="4" fill="none" stroke="#1c1a17" strokeOpacity=".3" />)}
          <text x={r.x + 16} y={r.y + r.h - 18} className="font-cormorant text-[24px] italic" fill="#1c1a17">{r.label}</text>
          <text x={r.x + r.w - 16} y={r.y + 28} textAnchor="end" className="font-manrope text-[11px] font-bold tracking-[0.2em]" fill={gold}>0{i + 1} →</text>
        </a>
      ))}
      <text x="400" y="462" textAnchor="middle" className="font-manrope text-[11px] font-semibold tracking-[0.3em]" fill="#1c1a17" fillOpacity=".5">GROUND FLOOR · SELECT A ROOM</text>
    </svg>
  );
}

/** Opening hours, drawn on a 5 am – midnight rule. */
function Hours() {
  const rows: [string, number, number, string][] = [["Gym & pool", 5.5, 23, "5:30 – 23:00"], ["Tennis & squash", 6, 22, "6:00 – 22:00"], ["Members' dining", 7, 22.5, "7:00 – 22:30"], ["Spa & hammam", 8, 21, "8:00 – 21:00 · Tue – Sun"]];
  const pct = (h: number) => ((h - 5) / 19) * 100;
  return (
    <div>
      <div className="relative ml-0 h-5 md:ml-48" aria-hidden>{[6, 9, 12, 15, 18, 21, 24].map((h) => <span key={h} className="absolute -translate-x-1/2 text-[11px] font-semibold text-[#1c1a17]/45" style={{ left: `${pct(h)}%` }}>{h === 12 ? "noon" : h === 24 ? "12" : h > 12 ? h - 12 : h}</span>)}</div>
      <ul className="mt-3 space-y-4">
        {rows.map(([n, a, b, t], i) => (
          <li key={n} className="sv-up grid items-center gap-2 md:grid-cols-[12rem_1fr]">
            <span className={`${serif} text-2xl`}>{n}</span>
            <span className="relative block h-9 rounded-full bg-[#1c1a17]/[0.06]">
              <span className="sm-bar absolute inset-y-0 flex items-center rounded-full px-4 text-xs font-semibold whitespace-nowrap text-[#f4efe6]" style={{ left: `${pct(a)}%`, width: `${pct(b) - pct(a)}%`, background: i % 2 ? gold : "#5a1a24" }}>{t}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** House rules, set like a dining-room menu. */
function MenuCard() {
  return (
    <div className="relative mx-auto max-w-xl border border-[#b89a5b] bg-[#fbf8f2] p-3">
      <div className="border border-[#b89a5b]/50 px-6 py-10 text-center md:px-12">
        <p className={`${small} text-[#b89a5b]`}>The house</p>
        <p className={`${serif} mt-3 text-5xl italic`}>Club etiquette</p>
        <span aria-hidden className="mx-auto mt-5 block h-px w-16 bg-[#b89a5b]" />
        <dl className="mt-8 space-y-6">
          {etiquette.map(([k, v]) => (
            <div key={k}>
              <dt className={`${serif} text-2xl`}>{k}</dt>
              <dd className="mx-auto mt-1 max-w-sm text-[15px] leading-relaxed text-[#1c1a17]/70">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Summit Fitness Club, home">
      <svg viewBox="0 0 40 40" className="size-10" aria-hidden><circle cx="20" cy="20" r="18.5" fill="none" stroke={gold} /><path d="M9 28 L17 15 L21 21 L25 13 L32 28Z" fill={light ? "#f4efe6" : "#5a1a24"} /></svg>
      <span className="leading-none">
        <span className={`${serif} block text-[26px] tracking-[0.24em] ${light ? "text-[#f4efe6]" : ""}`}>SUMMIT</span>
        <span className="block text-[9px] font-semibold tracking-[0.42em] text-[#b89a5b]">FITNESS CLUB</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#b89a5b]/[calc(0.15+var(--sh)*0.35)] bg-[rgb(244_239_230/calc(0.75+var(--sh)*0.23))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[84px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${small} py-2 transition ${l.key === active ? "text-[#5a1a24] underline decoration-[#b89a5b] decoration-1 underline-offset-[10px]" : "text-[#1c1a17]/65 hover:text-[#5a1a24]"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={tel} className={`hidden xl:block ${small} text-[#1c1a17]/60 hover:text-[#5a1a24]`}>{info.phone}</a>
            <Link href={`${to.contact}#tour`} className={`hidden sm:inline-flex ${small} items-center gap-2 bg-[#5a1a24] px-6 py-3.5 text-[#f4efe6] transition hover:bg-[#3e1018]`}>Private tour</Link>
            <Menu
              id="sm-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-[5px]"><i className="block h-px w-6 bg-[#f4efe6]" /><i className="block h-px w-6 bg-[#f4efe6]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center bg-[#5a1a24]"
              panelClassName="bg-[#5a1a24] p-6 text-[#f4efe6]"
              top={<Logo light />}
              closeClassName="border border-[#b89a5b] px-5 py-3 text-xs font-semibold tracking-[0.3em] text-[#f4efe6] uppercase"
              linkClassName="block border-b border-[#b89a5b]/25 py-4 font-cormorant text-5xl italic transition hover:text-[#e9d9b4]"
              currentClassName="text-[#e9d9b4]"
              bottom={<a href={tel} className="block border border-[#b89a5b] py-4 text-center text-sm tracking-[0.2em]">{info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2a2522] text-[#f4efe6]">
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.6rem,5vw,4.2rem)] leading-[1] italic`}>Members &amp; guests only.</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#b89a5b]`}>The club</p>
          <p className="mt-4 text-[#f4efe6]/75">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f4efe6]/75 hover:text-[#e9d9b4]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f4efe6]/75 hover:text-[#e9d9b4]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#b89a5b]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f4efe6]/70 transition hover:text-[#e9d9b4]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#b89a5b]/20 py-6 text-xs text-[#f4efe6]/45`}>© 2026 {info.legalName} · Jubilee Hills, Hyderabad</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#5a1a24] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} text-[#b89a5b]`}>{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[1] ${light ? "text-[#f4efe6]" : ""}`}>{children}</h2>
      <span aria-hidden className={`mt-6 block h-px w-20 bg-[#b89a5b] ${center ? "mx-auto" : ""}`} />
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-6" : "mx-auto max-w-3xl text-center"}>
          <p className={`ld-fade ${small} text-[#b89a5b]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3.2rem,7.6vw,6.6rem)] leading-[0.95] break-words`} style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#1c1a17]/70 ${photo ? "" : "mx-auto"}`} style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-6" style={d(0.12)}>
            <span aria-hidden className="absolute -inset-3 border border-[#b89a5b]/60" />
            <Photo photo={photo} priority sizes="(min-width:1024px) 45vw, 90vw" frameClassName="aspect-[5/4]" />
          </div>
        )}
      </div>
    </section>
  );
}

function Rooms({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <Link key={s.slug} href={to.service(s.slug)} className={`group block ${i % 3 === 1 ? "lg:mt-16" : ""}`}>
          <div className="relative overflow-clip">
            <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 90vw" frameClassName="aspect-[4/5]" className="transition duration-700 group-hover:scale-105" />
            <span className="absolute top-4 left-4 bg-[#f4efe6] px-3 py-1.5 text-[10px] font-semibold tracking-[0.3em] text-[#5a1a24] uppercase">{s.room}</span>
          </div>
          <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#b89a5b]/50 pb-5">
            <span><span className={`${serif} block text-3xl`}>{s.name}</span><span className="mt-1 block text-[#1c1a17]/65">{s.line}</span></span>
            <ArrowRight className="mt-2 size-5 shrink-0 text-[#b89a5b] transition group-hover:translate-x-1" aria-hidden />
          </div>
        </Link>
      ))}
    </div>
  );
}

function Tiers() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {tiers.map((t) => (
        <div key={t.n} className={`sv-up flex flex-col p-8 ${t.hot ? "bg-[#5a1a24] text-[#f4efe6]" : "border border-[#b89a5b]/60 bg-[#fbf8f2]"}`}>
          <p className={`${small} ${t.hot ? "text-[#e9d9b4]" : "text-[#b89a5b]"}`}>{t.n}</p>
          <p className={`${serif} mt-5 text-6xl`}>{t.pr}<span className="ml-1 font-manrope text-sm opacity-60">/ year</span></p>
          <span aria-hidden className="my-6 block h-px w-12 bg-[#b89a5b]" />
          <ul className="flex-1 space-y-2.5">{t.f.map((x) => <li key={x} className={t.hot ? "text-[#f4efe6]/80" : "text-[#1c1a17]/75"}>{x}</li>)}</ul>
          <Link href={`${to.contact}#tour`} className={`mt-8 inline-flex items-center justify-between ${small} border-t pt-5 ${t.hot ? "border-[#b89a5b]/40 text-[#e9d9b4]" : "border-[#b89a5b]/40 text-[#5a1a24]"}`}>Request a tour <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      ))}
    </div>
  );
}

function Tour({ preset }: { preset?: string }) {
  return (
    <section id="tour" className="scroll-mt-28 bg-[#5a1a24] py-20 text-[#f4efe6] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Request a private tour" light>Our membership director will host you personally.</Heading>
          <MemberCard className="sv-up mt-12 max-w-sm" />
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="border border-[#b89a5b] p-2">
            <div className="bg-[#f4efe6] p-6 text-[#1c1a17] md:p-10">
              <p className={`${serif} text-center text-3xl italic`}>The pleasure of your company</p>
              <span aria-hidden className="mx-auto mt-4 mb-8 block h-px w-16 bg-[#b89a5b]" />
              <ContactForm
                fields={[
                  { name: "name", label: "Full name", type: "text", required: true, half: true },
                  { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                  { name: "email", label: "Email", type: "email", required: true },
                  { name: "membership", label: "Membership", type: "select", options: tiers.map((t) => t.n), defaultValue: "Individual", half: true },
                  { name: "interest", label: "Most interested in", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                  { name: "date", label: "Preferred date", type: "date", half: true },
                  { name: "referral", label: "Referred by (member name, optional)", type: "text", half: true },
                ]}
                submitLabel="Request tour"
                successTitle="Thank you."
                successMessage="Our membership director will contact you within one business day."
                labelClassName="text-[10.5px] font-semibold tracking-[0.28em] uppercase text-[#1c1a17]/55"
                inputClassName="mt-1.5 w-full border-0 border-b border-[#1c1a17]/25 bg-transparent px-0 py-3 outline-none transition focus:border-[#5a1a24]"
                buttonClassName="flex w-full items-center justify-center gap-2 bg-[#5a1a24] px-6 py-4 text-xs font-semibold tracking-[0.3em] text-[#f4efe6] uppercase transition hover:bg-[#3e1018]"
                successClassName="p-8 text-center [&_h3]:font-cormorant [&_h3]:text-4xl [&_h3]:italic"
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
      className="border-t border-[#b89a5b]/50"
      itemClassName="border-b border-[#b89a5b]/50"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-6 font-cormorant text-2xl"
      answerClassName="pb-6 leading-relaxed text-[#1c1a17]/70"
      icon={<Plus className="size-5 shrink-0 text-[#b89a5b] transition group-open:rotate-45" aria-hidden />}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-14 pb-24 md:pt-20`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#b89a5b]`}>Jubilee Hills · Est. 2008 · 800 members</p>
            <h1 className={`ld-blur ${serif} mt-6 text-[clamp(3.6rem,8.6vw,7.6rem)] leading-[0.92]`} style={d(0.08)}>A club,<br /><span className="italic text-[#5a1a24]">not a gym.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#1c1a17]/70" style={d(0.2)}>Forty thousand square feet among the old trees of Jubilee Hills: a training floor, a 25-metre saline pool, a hydro spa and a members&apos; kitchen, capped at 800 members. Never a queue for a machine.</p>
            <div className="ld-up mt-10 flex flex-wrap items-center gap-6" style={d(0.3)}>
              <Link href={`${to.contact}#tour`} className={`${small} inline-flex items-center gap-3 bg-[#5a1a24] px-7 py-4 text-[#f4efe6] transition hover:bg-[#3e1018]`}>Request a private tour <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className={`${small} text-[#5a1a24] underline decoration-[#b89a5b] underline-offset-8`}>Walk the club</Link>
            </div>
          </div>
          <div className="ld-scale relative lg:col-span-6" style={d(0.15)}>
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 90vw" frameClassName="aspect-[4/5] md:aspect-[5/6]" />
            <MemberCard className="absolute -bottom-10 left-4 w-[300px] max-sm:w-[240px] md:-left-16" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Heading kicker="The plan">Walk the house.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#1c1a17]/70">Five spaces on the ground floor, around a garden. Choose a room to step inside.</p>
          </div>
          <div className="sv-up lg:col-span-8"><Plan /></div>
        </div>
      </section>

      <section className="bg-[#fbf8f2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The rooms" center>Every room, unhurried.</Heading>
          <div className="mt-16"><Rooms /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Opening hours">When the club is yours.</Heading>
          <div className="mt-12"><Hours /></div>
        </div>
      </section>

      <section className="bg-[#efe6d6] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="sv-up lg:col-span-6"><Photo photo={p.gallery[3]} sizes="(min-width:1024px) 45vw, 90vw" frameClassName="aspect-[4/3]" /></div>
          <div className="lg:col-span-6"><MenuCard /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Membership" center>Annual subscriptions.</Heading>
          <div className="mt-14"><Tiers /></div>
          <p className="mt-8 text-center text-sm text-[#1c1a17]/60">One-time joining fee ₹1.5 L · subject to committee approval</p>
        </div>
      </section>

      <Tour />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Our story" title={<>Since 2008, <span className="italic text-[#5a1a24]">among the old trees.</span></>} intro="Summit opened in 2008 on Road No. 45 with a simple idea: a fitness club should feel like a private house. We cap membership at 800, so there's always room on the floor, a lane in the pool and a quiet table in the lounge." photo={p.about} />

      <section className="bg-[#fbf8f2] py-20 md:py-28">
        <div className={wrap}>
          <dl className="sv-kids grid grid-cols-2 gap-8 md:grid-cols-4">
            {[["2008", "Founded"], ["40,000", "Square feet"], ["800", "Members, at most"], ["25 m", "Saline pool"]].map(([v, l]) => (
              <div key={l} className="border-t border-[#b89a5b] pt-5 text-center"><dd className={`${serif} text-6xl text-[#5a1a24]`}>{v}</dd><dt className={`${small} mt-2 text-[#1c1a17]/55`}>{l}</dt></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The coaches" center>On the floor.</Heading>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {team.map((m, i) => (
              <div key={m.n} className={`sv-up text-center ${i === 1 ? "md:mt-14" : ""}`}>
                <div className="relative"><span aria-hidden className="absolute -inset-2 border border-[#b89a5b]/50" /><Photo photo={m.photo} sizes="(min-width:768px) 30vw, 90vw" frameClassName="aspect-[4/5]" className="grayscale-[40%]" /></div>
                <p className={`${serif} mt-6 text-3xl`}>{m.n}</p>
                <p className={`${small} mt-1 text-[#b89a5b]`}>{m.r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#efe6d6] py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="The house">A few gentle rules.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#1c1a17]/70">They&apos;re what keep the club calm. Members tell us they&apos;re the best thing about it.</p>
            <div className="sv-up mt-10 grid grid-cols-2 gap-4">
              <Photo photo={p.gallery[2]} sizes="(min-width:1024px) 22vw, 45vw" frameClassName="aspect-[3/4]" />
              <Photo photo={p.gallery[0]} sizes="(min-width:1024px) 22vw, 45vw" frameClassName="mt-10 aspect-[3/4]" />
            </div>
          </div>
          <div className="lg:col-span-6"><MenuCard /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="The plan">Walk the house.</Heading></div>
          <div className="sv-up lg:col-span-8"><Plan /></div>
        </div>
      </section>

      <Tour />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The club" title={<>Five rooms, <span className="italic text-[#5a1a24]">one membership.</span></>} intro="Everything here is included in your annual membership: the training floor, the pool, the spa's thermal suite, every studio class and the lounge. Personal training beyond your included sessions, spa treatments and dining are billed to your account." />
      <section className={`${wrap} pb-16`}><div className="sv-up mx-auto max-w-4xl"><Plan /></div></section>
      <section className="bg-[#fbf8f2] py-20 md:py-28"><div className={wrap}><Rooms /></div></section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Opening hours">When the club is yours.</Heading>
          <div className="mt-12"><Hours /></div>
        </div>
      </section>
      <section className="bg-[#efe6d6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Membership" center>Annual subscriptions.</Heading>
          <div className="mt-14"><Tiers /></div>
        </div>
      </section>
      <Tour />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.room} · ${s.hours}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-10 flex flex-wrap items-center gap-6" style={d(0.3)}>
          <Link href={`${to.contact}#tour`} className={`${small} inline-flex items-center gap-3 bg-[#5a1a24] px-7 py-4 text-[#f4efe6] transition hover:bg-[#3e1018]`}>See it on a tour <ArrowRight className="size-4" aria-hidden /></Link>
          <Link href={to.services} className={`${small} text-[#5a1a24] underline decoration-[#b89a5b] underline-offset-8`}>All rooms</Link>
        </div>
      </Cover>

      <section className="bg-[#fbf8f2] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The details" center>At a glance.</Heading>
          <dl className="sv-kids mt-14 grid gap-px bg-[#b89a5b]/40 sm:grid-cols-2 lg:grid-cols-4">
            {s.details.map(([k, v]) => <div key={k} className="bg-[#fbf8f2] p-8 text-center"><dt className={`${small} text-[#b89a5b]`}>{k}</dt><dd className={`${serif} mt-3 text-3xl`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="A day here">From open to close.</Heading>
          </div>
          <ol className="relative border-l border-[#b89a5b] lg:col-span-7">
            {s.day.map(([t, x]) => (
              <li key={t} className="sv-up relative pb-10 pl-10 last:pb-0">
                <span aria-hidden className="absolute top-2 -left-[7px] size-3.5 rotate-45 bg-[#5a1a24]" />
                <p className={`${small} text-[#b89a5b]`}>{t}</p>
                <p className={`${serif} mt-1 text-3xl`}>{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#efe6d6] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">Members ask.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`sm-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Elsewhere in the club">Other rooms.</Heading>
          <div className="mt-14"><Rooms list={others.slice(0, 3)} /></div>
        </div>
      </section>

      <Tour preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Private tour" title={<>Road No. 45, <span className="italic text-[#5a1a24]">Jubilee Hills.</span></>} intro="Tours are hosted personally by our membership director, on weekdays and Saturday mornings. Please arrive ten minutes early; valet parking is at the main gate." photo={p.gallery[5]} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-6 md:grid-cols-3">
          <div className="border border-[#b89a5b]/60 bg-[#fbf8f2] p-8"><p className={`${small} text-[#b89a5b]`}>The club</p><p className={`${serif} mt-4 text-2xl`}>{info.address}</p></div>
          <div className="bg-[#5a1a24] p-8 text-[#f4efe6]"><p className={`${small} text-[#e9d9b4]`}>Membership office</p><a href={tel} className={`${serif} mt-4 block text-4xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#f4efe6]/80">{info.email}</a></div>
          <div className="border border-[#b89a5b]/60 bg-[#fbf8f2] p-8"><p className={`${small} text-[#b89a5b]`}>Hours</p><dl className="mt-4 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#1c1a17]/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Tour />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Questions, <span className="italic text-[#5a1a24]">answered.</span></>} intro="About becoming a member, life at the club and making bookings." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><p className={`sv-up ${serif} text-7xl italic text-[#b89a5b]`}>{["I", "II", "III"][gi]}</p><h2 className={`sv-up ${serif} mt-2 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`sm-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Tour />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles membership applications, bookings, health information and payments.`} />
      <section className={`${wrap} pb-24`}>
        <div className="border border-[#b89a5b]/60 bg-[#fbf8f2] p-6 md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "border border-[#b89a5b]/40 p-5",
              tocTitle: `${small} text-[#b89a5b]`,
              tocLink: "text-sm text-[#1c1a17]/75 hover:text-[#5a1a24]",
              section: "border-t border-[#b89a5b]/30 py-8 first:border-0 first:pt-0",
              h2: "font-cormorant text-3xl",
              num: "mr-3 italic text-[#b89a5b]",
              p: "mt-4 leading-relaxed text-[#1c1a17]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#1c1a17]/75 before:mt-2.5 before:size-1.5 before:shrink-0 before:rotate-45 before:bg-[#5a1a24] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#5a1a24]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#5a1a24]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
