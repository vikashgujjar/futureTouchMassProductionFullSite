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
import { faq, info, links, menu, p, people, services, spices, to, type Service } from "./data";

/*
 * Masala Darbar, the website: "Dum, Thali & Dabba". The landing page is teal and gold beneath carved jali arches; the
 * website is the khansama's own kitchen in saffron and pomegranate: on the home page a copper handi sealed with dough
 * lifts its lid in a curl of steam; the Sunday thali is a brass platter whose fourteen bowls fill one by one; a
 * masala dabba lets you open each spice without any script; the menu is a scroll on wooden rollers; and every feast
 * is a tier of a brass tiffin.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const display = "font-prata";
const small = "text-[11px] font-extrabold tracking-[0.26em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Kitchen pieces ───────────────────────── */

/** A small paisley-ish ornament. */
function Buta({ size = 22, color = "#c08a2d" }: { size?: number; color?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden><path d="M12 2c5 3 8 8 6 13-1.6 4-6 6-9 4-3-2-2.6-6 .6-7 2-.6 3.4 1 2.6 2.4" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="13.2" r="1.3" fill={color} /></svg>;
}

/** The home page's hero: a dough-sealed copper handi lifting its lid in steam. */
function Handi() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md" role="img" aria-label="A copper handi sealed with dough, its lid lifting as steam rises from the biryani inside">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="md-cu" x1="0" x2="1"><stop offset="0" stopColor="#7a3a1a" /><stop offset=".45" stopColor="#d27a3e" /><stop offset=".6" stopColor="#e9a066" /><stop offset="1" stopColor="#6a3114" /></linearGradient>
        </defs>
        <ellipse cx="200" cy="360" rx="150" ry="16" fill="#1f1410" opacity=".18" />
        <path d="M70 200 C60 300 120 352 200 352 C280 352 340 300 330 200 Z" fill="url(#md-cu)" />
        <path d="M84 210 C82 280 130 330 200 332" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="6" strokeLinecap="round" />
        <rect x="88" y="186" width="224" height="22" rx="11" fill="#e9c48a" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={100 + i * 15.5} cy={197} r="2.2" fill="#c99a5a" />)}
      </svg>
      <div className="md-lid absolute top-[26%] left-1/2 w-[62%] -translate-x-1/2">
        <svg viewBox="0 0 250 70" className="w-full" aria-hidden>
          <path d="M10 60 C40 20 210 20 240 60 Z" fill="url(#md-cu2)" />
          <defs><linearGradient id="md-cu2" x1="0" x2="1"><stop offset="0" stopColor="#7a3a1a" /><stop offset=".5" stopColor="#e19a5c" /><stop offset="1" stopColor="#6a3114" /></linearGradient></defs>
          <rect x="105" y="12" width="40" height="14" rx="7" fill="#7a3a1a" />
        </svg>
      </div>
      {[38, 50, 62].map((x, i) => (
        <span key={x} className="md-steam absolute top-[10%] h-[30%] w-6 rounded-full bg-[linear-gradient(180deg,transparent,rgb(255_255_255/0.85)_40%,transparent)] blur-[6px]" style={{ left: `${x}%`, animationDelay: `${1.6 + i * 0.5}s` }} />
      ))}
      <p className="absolute -right-2 bottom-[6%] rotate-3 rounded-[4px] border border-[#c08a2d] bg-[#fffaf0] px-3 py-2 shadow-lg md:-right-6">
        <span className={`${small} block text-[9px] text-[#7a1630]`}>Dum pukht</span>
        <span className={`${display} block text-xl`}>sealed four hours</span>
      </p>
    </div>
  );
}

const thali: [string, string][] = [
  ["Galouti", "#8a4a26"], ["Seekh", "#6e3a1e"], ["Nihari", "#7a2a12"], ["Makhani", "#d8642a"], ["Korma", "#e8c27a"], ["Dal", "#3b2014"], ["Raita", "#f3efe2"],
  ["Biryani", "#e9b44c"], ["Kachumber", "#6aa04a"], ["Chutney", "#3d7a3a"], ["Pickle", "#b0401a"], ["Sheermal", "#d9a066"], ["Tukda", "#e0a040"], ["Kulfi", "#efe2c2"],
];

/** The Sunday thali: a brass platter of fourteen bowls that fill in turn. */
function Thali() {
  const ring = thali.slice(0, 10);
  const inner = thali.slice(10);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md rounded-full bg-[radial-gradient(circle,#e7c27a,#c08a2d_60%,#8a5a1a)] p-[4%] shadow-[0_40px_60px_-30px_rgb(31_20_16/0.7)]" role="img" aria-label="A brass thali with fourteen small bowls: kebabs, curries, dal, raita, biryani, breads and sweets">
      <div className="relative h-full w-full rounded-full bg-[repeating-radial-gradient(circle,#d4a24a_0_2px,#c99640_2px_6px)] shadow-[inset_0_4px_16px_rgb(0_0_0/0.3)]">
        <div className="sv-kids">
          {ring.map(([n, c], i) => {
            const a = (i / ring.length) * Math.PI * 2 - Math.PI / 2;
            return <span key={n} title={n} className="absolute size-[19%] rounded-full border-[5px] border-[#b8862f] shadow-[0_6px_8px_-4px_rgb(0_0_0/0.5)]" style={{ left: `${50 + Math.cos(a) * 36 - 9.5}%`, top: `${50 + Math.sin(a) * 36 - 9.5}%`, background: `radial-gradient(circle at 40% 35%, color-mix(in oklab, ${c}, white 25%), ${c})` }} />;
          })}
          {inner.map(([n, c], i) => {
            const a = (i / inner.length) * Math.PI * 2 - Math.PI / 4;
            return <span key={n} title={n} className="absolute size-[16%] rounded-full border-4 border-[#b8862f] shadow-[0_6px_8px_-4px_rgb(0_0_0/0.5)]" style={{ left: `${50 + Math.cos(a) * 14 - 8}%`, top: `${50 + Math.sin(a) * 14 - 8}%`, background: `radial-gradient(circle at 40% 35%, color-mix(in oklab, ${c}, white 25%), ${c})` }} />;
          })}
        </div>
      </div>
    </div>
  );
}

const cupOn: Record<string, string> = {
  chilli: "hidden group-has-[#md-chilli:checked]:block",
  cardamom: "hidden group-has-[#md-cardamom:checked]:block",
  saffron: "hidden group-has-[#md-saffron:checked]:block",
  stoneflower: "hidden group-has-[#md-stoneflower:checked]:block",
  turmeric: "hidden group-has-[#md-turmeric:checked]:block",
  cinnamon: "hidden group-has-[#md-cinnamon:checked]:block",
  mace: "hidden group-has-[#md-mace:checked]:block",
};

/** One cup of the dabba. */
function Cup({ s, style, big }: { s: (typeof spices)[number]; style: CSSProperties; big?: boolean }) {
  return (
    <label className={`absolute grid cursor-pointer place-items-center rounded-full bg-[radial-gradient(circle,#f4f5f6,#b9bec3)] p-[6%] shadow-[inset_0_3px_6px_rgb(0_0_0/0.25)] transition hover:scale-105 has-[:checked]:ring-4 has-[:checked]:ring-[#7a1630] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#7a1630] ${big ? "size-[30%]" : "size-[27%]"}`} style={style}>
      <input type="radio" name="md-spice" id={`md-${s[0]}`} defaultChecked={s[0] === "saffron"} className="sr-only" />
      <span className="sr-only">{s[1]}</span>
      <span aria-hidden className="block size-full rounded-full shadow-[inset_0_-4px_8px_rgb(0_0_0/0.25)]" style={{ background: `radial-gradient(circle at 35% 30%, color-mix(in oklab, ${s[3]}, white 30%), ${s[3]})` }} />
    </label>
  );
}

/** A masala dabba: tap a cup to open that spice. Radio buttons, no script. */
function Dabba() {
  const around = spices.slice(0, 6);
  const centre = spices[6];
  return (
    <div className="group grid items-center gap-12 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-sm rounded-full bg-[radial-gradient(circle,#e9ecef,#9aa1a8)] shadow-[0_30px_50px_-30px_rgb(31_20_16/0.6)]">
        {around.map((s, i) => {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          return <Cup key={s[0]} s={s} style={{ left: `${50 + Math.cos(a) * 31 - 13.5}%`, top: `${50 + Math.sin(a) * 31 - 13.5}%` }} />;
        })}
        <Cup s={centre} big style={{ left: "35%", top: "35%" }} />
      </div>
      <div className="rounded-[6px] border border-[#c08a2d]/50 bg-[#fffaf0] p-8 md:p-10">
        <p className={`${small} text-[#7a1630]`}>Tap a cup · ground fresh every morning</p>
        {spices.map(([id, n, x, c]) => (
          <div key={id} className={cupOn[id]}>
            <p className={`${display} mt-4 text-4xl`} style={{ color: c === "#d9c7a0" ? "#8a6a3a" : c }}>{n}</p>
            <p className="mt-3 text-lg leading-relaxed text-[#1f1410]/75">{x}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The menu on a scroll with wooden rollers. */
function Scroll() {
  return (
    <div className="mx-auto max-w-3xl">
      <div aria-hidden className="mx-[-12px] h-5 rounded-full bg-[linear-gradient(180deg,#a86b35,#5a3214)] shadow-md" />
      <div className="md-paper px-6 py-10 md:px-14">
        {menu.map(([course, dishes]) => (
          <div key={course} className="sv-up mb-10 last:mb-0">
            <div className="flex items-center justify-center gap-3"><Buta /><p className={`${display} text-3xl text-[#7a1630]`}>{course}</p><Buta /></div>
            <ul className="mt-5 space-y-4">
              {dishes.map(([n, x, pr]) => (
                <li key={n} className="flex items-baseline gap-3">
                  <span className="min-w-0"><span className={`${display} block text-xl`}>{n}</span><span className="block text-sm text-[#1f1410]/60">{x}</span></span>
                  <span aria-hidden className="mb-1.5 flex-1 border-b border-dotted border-[#1f1410]/30" />
                  <span className="font-extrabold text-[#7a1630]">{pr}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div aria-hidden className="mx-[-12px] h-5 rounded-full bg-[linear-gradient(180deg,#a86b35,#5a3214)] shadow-md" />
    </div>
  );
}

/** A brass tiffin tier: one feast or service. */
function Tier({ s, className = "" }: { s: Service; className?: string }) {
  return (
    <Link href={to.service(s.slug)} className={`group relative block ${className}`}>
      <span aria-hidden className="absolute top-10 -left-2 h-16 w-2 rounded-l-full bg-[#8a5a1a]" />
      <span aria-hidden className="absolute top-10 -right-2 h-16 w-2 rounded-r-full bg-[#8a5a1a]" />
      <div className="overflow-clip rounded-[18px] bg-[linear-gradient(180deg,#e7c27a,#c08a2d)] p-1.5 shadow-[0_24px_30px_-22px_rgb(31_20_16/0.7)] transition duration-500 group-hover:-translate-y-1">
        <div className="h-3 rounded-t-[14px] bg-[repeating-linear-gradient(90deg,#b8862f_0_6px,#d9ac5a_6px_12px)]" />
        <div className="overflow-clip rounded-[10px]"><Photo photo={s.photo} sizes="(min-width:1024px) 28vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" /></div>
        <div className="rounded-b-[14px] bg-[#fffaf0] p-5">
          <p className={`${small} text-[#7a1630]`}>{s.urdu}</p>
          <p className={`${display} mt-1 text-[1.7rem] leading-tight`}>{s.name}</p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#1f1410]/70">{s.line}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#7a1630]">Open the tier <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
        </div>
      </div>
    </Link>
  );
}

function Tiffin({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-9 sm:grid-cols-2 lg:grid-cols-3">{list.map((s, i) => <Tier key={s.slug} s={s} className={i % 3 === 1 ? "lg:mt-10" : ""} />)}</div>;
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Masala Darbar, home">
      <span aria-hidden className="grid size-10 place-items-center rounded-full bg-[#7a1630]"><Buta size={24} color="#e7c27a" /></span>
      <span className="leading-none">
        <span className={`${display} block text-[25px] ${light ? "text-[#fbf1df]" : ""}`}>Masala Darbar</span>
        <span className={`block text-[9.5px] font-extrabold tracking-[0.32em] ${light ? "text-[#e7c27a]" : "text-[#1f1410]/55"}`}>SINCE 1987 · CONNAUGHT PLACE</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="border-b border-[#c08a2d]/[calc(0.2+var(--sh)*0.3)] bg-[rgb(251_241_223/calc(0.84+var(--sh)*0.14))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[80px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`flex items-center gap-1.5 py-2 text-[15px] font-bold transition ${l.key === active ? "text-[#7a1630]" : "text-[#1f1410]/65 hover:text-[#1f1410]"}`}>
                {l.key === active && <Buta size={16} color="#7a1630" />}{l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#reserve`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-full bg-[#7a1630] px-5 py-3 text-[15px] font-bold text-[#fbf1df] transition hover:bg-[#1f1410] sm:inline-flex">Reserve a table</Link>
            <Menu
              id="md-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<Buta size={24} color="#e7c27a" />}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#7a1630]"
              panelClassName="bg-[#fbf1df] p-6 text-[#1f1410]"
              top={<Logo />}
              closeClassName="rounded-full bg-[#7a1630] px-5 py-3 text-sm font-bold text-[#fbf1df]"
              linkClassName="block border-b border-[#c08a2d]/35 py-4 font-prata text-4xl transition hover:text-[#7a1630]"
              currentClassName="text-[#7a1630]"
              bottom={<a href={tel} className="block rounded-full bg-[#3d6b4a] py-4 text-center font-bold text-[#fbf1df]">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f1410] text-[#fbf1df]">
      <div aria-hidden className="h-2 bg-[repeating-linear-gradient(90deg,#c08a2d_0_12px,#7a1630_12px_24px)]" />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${display} mt-8 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05]`}>From the royal kitchens,<br /><span className="text-[#e7c27a]">to your table.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#e7c27a]`}>The Darbar</p>
          <p className="mt-4 text-[#fbf1df]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#fbf1df]/80 hover:text-[#e7c27a]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#fbf1df]/80 hover:text-[#e7c27a]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#e7c27a]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#fbf1df]/75 transition hover:text-[#e7c27a]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#fbf1df]/12 py-6 text-xs text-[#fbf1df]/50`}>© 2026 {info.legalName} · Connaught Place, New Delhi</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#7a1630] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} inline-flex items-center gap-2 ${light ? "text-[#e7c27a]" : "text-[#7a1630]"}`}><Buta size={16} color={light ? "#e7c27a" : "#c08a2d"} />{kicker}</p>
      <h2 className={`${display} mt-3 text-[clamp(2.3rem,4.8vw,4.2rem)] leading-[1.05] ${light ? "text-[#fbf1df]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#7a1630]`}>{kicker}</p>
          <h1 className={`ld-blur ${display} mt-4 text-[clamp(2.9rem,7vw,6rem)] leading-[1] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#1f1410]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="rounded-full bg-[radial-gradient(circle,#e7c27a,#c08a2d_70%,#8a5a1a)] p-3 shadow-[0_30px_50px_-30px_rgb(31_20_16/0.7)]"><div className="overflow-clip rounded-full"><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-square" /></div></div>
          </div>
        )}
      </div>
    </section>
  );
}

function Reserve({ preset }: { preset?: string }) {
  return (
    <section id="reserve" className="scroll-mt-28 bg-[#7a1630] py-20 text-[#fbf1df] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Tashreef laaiye" light>Reserve your seat at court.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#fbf1df]/80">Book a table for lunch, dinner or the Sunday thali, or tell us about a feast. A confirmation comes back by SMS.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[#fbf1df]/15 pb-2"><dt className="text-[#fbf1df]/70">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[8px] bg-[linear-gradient(180deg,#e7c27a,#c08a2d)] p-2 shadow-[0_40px_60px_-30px_rgb(0_0_0/0.6)]">
            <div className="rounded-[6px] bg-[#fffaf0] p-6 text-[#1f1410] md:p-10">
              <p className={`${display} text-center text-4xl`}>Reserve</p>
              <div className="mt-2 flex justify-center gap-2"><Buta /><Buta color="#7a1630" /><Buta /></div>
              <div className="mt-8">
                <ContactForm
                  fields={[
                    { name: "name", label: "Name", type: "text", required: true, half: true },
                    { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                    { name: "date", label: "Date", type: "date", required: true, half: true },
                    { name: "sitting", label: "Sitting", type: "select", options: ["Lunch (1 pm)", "Sunday thali (12–4 pm)", "Early dinner (7 pm)", "Late dinner (9:30 pm)"], half: true },
                    { name: "guests", label: "Guests", type: "number", half: true },
                    { name: "for", label: "Reserving for", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                    { name: "notes", label: "Allergies or occasion", type: "textarea", rows: 2 },
                  ]}
                  submitLabel="Reserve"
                  successTitle="Shukriya!"
                  successMessage="Your table is held. A confirmation is on its way by SMS."
                  labelClassName="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#1f1410]/55"
                  inputClassName="mt-1.5 w-full rounded-[6px] border border-[#c08a2d]/50 bg-white px-3 py-3 outline-none transition focus:border-[#7a1630]"
                  buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#7a1630] px-6 py-4 font-bold text-[#fbf1df] transition hover:bg-[#1f1410]"
                  successClassName="p-8 text-center [&_h3]:font-prata [&_h3]:text-4xl"
                />
              </div>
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
      className="space-y-3"
      itemClassName="rounded-[8px] border border-[#c08a2d]/40 bg-[#fffaf0]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-prata text-xl"
      answerClassName="px-5 pb-5 leading-relaxed text-[#1f1410]/75"
      icon={<span className="shrink-0 transition duration-500 group-open:rotate-180"><Buta size={22} color="#7a1630" /></span>}
    />
  );
}

function People() {
  return (
    <div className="grid gap-10 sm:grid-cols-2">
      {people.map(([n, r, ph], i) => (
        <figure key={n} className={`sv-up text-center ${i ? "sm:mt-16" : ""}`}>
          <div className="mx-auto max-w-xs rounded-full bg-[radial-gradient(circle,#e7c27a,#c08a2d_70%)] p-2.5"><div className="overflow-clip rounded-full"><Photo photo={ph} sizes="(min-width:640px) 30vw, 80vw" frameClassName="aspect-square" /></div></div>
          <figcaption className="mt-5"><span className={`${display} block text-3xl`}>{n}</span><span className={`${small} text-[#7a1630]`}>{r}</span></figcaption>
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
            <p className={`ld-fade ${small} text-[#7a1630]`}>Since 1987 · Connaught Place, New Delhi</p>
            <h1 className={`ld-blur ${display} mt-4 text-[clamp(3.2rem,7.8vw,6.6rem)] leading-[0.98]`} style={d(0.08)}>Sealed slow,<br /><span className="text-[#7a1630]">opened at the table.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#1f1410]/75" style={d(0.2)}>Dum-cooked biryanis, kebabs that melt on the tongue and gravies simmered through the night, from three generations of khansamas.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={`${to.contact}#reserve`} className="inline-flex items-center gap-2 rounded-full bg-[#7a1630] px-7 py-4 font-bold text-[#fbf1df] transition hover:bg-[#1f1410]">Reserve a table <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("the-darbar-menu")} className="inline-flex items-center gap-2 rounded-full border-2 border-[#c08a2d] px-7 py-4 font-bold transition hover:bg-[#fffaf0]">See the menu</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.1)}><Handi /></div>
        </div>
      </section>

      <section className="bg-[#f3e3c4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The Darbar menu" center>Read the scroll.</Heading>
          <div className="mt-14"><Scroll /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="Every Sunday">The Nawabi thali.</Heading>
            <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#1f1410]/75">Fourteen small bowls on a beaten-brass platter: two kebabs, three curries, dal, raita, biryani, breads and two sweets. Refilled until you wave the khansama away.</p>
            <p className={`sv-up ${display} mt-6 text-4xl text-[#7a1630]`}>₹1,850 <span className="text-base text-[#1f1410]/60">per guest · Sundays 12 – 4 pm</span></p>
          </div>
          <div className="lg:col-span-7"><Thali /></div>
        </div>
      </section>

      <section className="bg-[#f3e3c4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The spice room">Open the dabba.</Heading>
          <div className="mt-14"><Dabba /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Feasts & occasions">Five tiers of the tiffin.</Heading>
          <div className="mt-14"><Tiffin /></div>
        </div>
      </section>

      <section className="bg-[#f3e3c4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Our court of cooks" center>Three generations of khansamas.</Heading>
          <div className="mt-14"><People /></div>
        </div>
      </section>

      <Reserve />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Our khansamas" title={<>Three generations, <span className="text-[#7a1630]">one tandoor.</span></>} intro="Masala Darbar opened in Connaught Place in 1987 with a charcoal tandoor and a family book of recipes. Ustad Rafiq Qureshi still leads the dum and the kebabs; his son Faisal runs the floor." photo={p.s.chef} />
      <section className="bg-[#f3e3c4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The kitchen" center>How we cook.</Heading>
          <ul className="sv-kids mt-12 grid gap-5 md:grid-cols-3">
            {[["The tandoor", "Clay ovens fired with charcoal from 4 pm."], ["The dum", "Biryanis sealed with dough and slow-cooked for hours."], ["The dal", "Black lentils simmered overnight on coal."]].map(([t, x]) => (
              <li key={t} className="rounded-[8px] border border-[#c08a2d]/40 bg-[#fffaf0] p-7 text-center"><Buta size={34} color="#7a1630" /><p className={`${display} mt-3 text-2xl`}>{t}</p><p className="mt-2 text-[#1f1410]/70">{x}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Our court of cooks" center>Who cooks for you.</Heading>
          <div className="mt-14"><People /></div>
        </div>
      </section>
      <section className="bg-[#f3e3c4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The spice room">Ground fresh every morning.</Heading>
          <div className="mt-14"><Dabba /></div>
        </div>
      </section>
      <Reserve />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="The menu & feasts" title={<>Five tiers <span className="text-[#7a1630]">of the tiffin.</span></>} intro="The Darbar menu at lunch and dinner, the Nawabi thali on Sundays, the Durbar room for private feasts, wedding catering, and thali boxes for the office." />
      <section className={`${wrap} pb-24`}><Tiffin /></section>
      <section className="bg-[#f3e3c4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The Darbar menu" center>Read the scroll.</Heading>
          <div className="mt-14"><Scroll /></div>
        </div>
      </section>
      <Reserve />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.urdu} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9" style={d(0.3)}>
          <Link href={`${to.contact}#reserve`} className="inline-flex items-center gap-2 rounded-full bg-[#7a1630] px-7 py-4 font-bold text-[#fbf1df] transition hover:bg-[#1f1410]">Reserve <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#f3e3c4] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Good to know" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="rounded-[8px] border border-[#c08a2d]/40 bg-[#fffaf0] p-6 text-center"><dt className={`${small} text-[#7a1630]`}>{k}</dt><dd className={`${display} mt-3 text-2xl`}>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      {s.slug === "nawabi-thali" ? (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="On the platter" center>Fourteen bowls.</Heading>
            <div className="mt-14"><Thali /></div>
          </div>
        </section>
      ) : (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="From the menu" center>Read the scroll.</Heading>
            <div className="mt-14"><Scroll /></div>
          </div>
        </section>
      )}
      <section className="bg-[#f3e3c4] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">Guests ask.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`md-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Feasts & occasions">Other tiers.</Heading>
          <div className="mt-14"><Tiffin list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Reserve preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit the Darbar" title={<>N-14, <span className="text-[#7a1630]">Connaught Place.</span></>} intro="In the inner circle of Connaught Place. Lunch from noon, dinner from 7 pm, and the Nawabi thali every Sunday afternoon." photo={p.s.interior} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[8px] border border-[#c08a2d]/40 bg-[#fffaf0] p-7"><p className={`${small} text-[#7a1630]`}>Address</p><p className={`${display} mt-3 text-2xl`}>{info.address}</p></div>
          <div className="rounded-[8px] bg-[#3d6b4a] p-7 text-[#fbf1df]"><p className={`${small} text-[#e7c27a]`}>Call or write</p><a href={tel} className={`${display} mt-3 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#fbf1df]/85">{info.email}</a></div>
          <div className="rounded-[8px] border border-[#c08a2d]/40 bg-[#fffaf0] p-7"><p className={`${small} text-[#7a1630]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#1f1410]/55">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Reserve />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Guests <span className="text-[#7a1630]">ask.</span></>} intro="About reservations, our food and allergies, and feasts and catering." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><Buta size={44} color={["#7a1630", "#c08a2d", "#3d6b4a"][gi]} /><h2 className={`sv-up ${display} mt-4 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`md-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Reserve />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles reservations, allergies, catering orders and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[8px] bg-[linear-gradient(180deg,#e7c27a,#c08a2d)] p-2">
          <div className="rounded-[6px] bg-[#fffaf0] p-6 md:p-12">
            <LegalArticle
              sections={sections}
              c={{
                toc: "rounded-[8px] bg-[#f3e3c4] p-5",
                tocTitle: `${small} text-[#7a1630]`,
                tocLink: "text-sm text-[#1f1410]/75 hover:text-[#7a1630]",
                section: "border-t border-[#c08a2d]/30 py-8 first:border-0 first:pt-0",
                h2: "font-prata text-3xl",
                num: "mr-3 text-[#c08a2d]",
                p: "mt-4 leading-relaxed text-[#1f1410]/80",
                ul: "mt-4 space-y-2",
                li: "flex gap-3 leading-relaxed text-[#1f1410]/80 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#7a1630] before:content-['']",
              }}
            />
          </div>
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#7a1630]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#7a1630]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
