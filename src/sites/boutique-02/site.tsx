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
import { care, faq, info, links, owner, p, patrons, services, to, type Service } from "./data";

/*
 * Saanjh, the website: "The Block Printer's Table". The landing page is maroon and gold heritage; the website is the
 * Jaipur printing table: unbleached cotton printed in indigo, madder red and haldi yellow. Borders are stamped in one
 * wooden block at a time, photos sit in haveli arches, every collection is a bolt of cloth with its selvedge printed,
 * and a dye vat lets you re-dye a saree with a tap (radios, no script).
 */

const wrap = "mx-auto max-w-[1300px] px-5 md:px-10";
const serif = "font-marcellus";
const small = "font-figtree text-[11px] font-bold tracking-[0.26em] uppercase";
const indigo = "#1f2f5c";
const madder = "#b8382b";
const haldi = "#e2a72e";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Printing table ───────────────────────── */

/** One wooden-block motif: a buti flower. */
function Buti({ color = madder, className = "", style }: { color?: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden>
      {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="20" cy="10" rx="4.2" ry="8" fill={color} transform={`rotate(${i * 45} 20 20)`} opacity={i % 2 ? 0.75 : 1} />)}
      <circle cx="20" cy="20" r="5.5" fill="#f3ead8" />
      <circle cx="20" cy="20" r="3" fill={color} />
    </svg>
  );
}

/** A border, stamped in block by block. */
function Border({ n = 18, className = "" }: { n?: number; className?: string }) {
  const cols = [madder, indigo, haldi];
  return (
    <div aria-hidden className={`flex items-center justify-center gap-2 overflow-clip py-3 ${className}`}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="flex shrink-0 items-center gap-2">
          <Buti color={cols[i % 3]} className="sj-stamp size-7" style={{ animationDelay: `${i * 0.12}s`, "--i": i } as CSSProperties} />
          <span className="sj-stamp size-1.5 rotate-45 bg-[#1f2f5c]" style={{ animationDelay: `${i * 0.12 + 0.06}s`, "--i": i + 0.5 } as CSSProperties} />
        </span>
      ))}
    </div>
  );
}

/** A haveli arch around a photo. */
function Arch({ photo, priority, sizes, className = "" }: { photo: Service["photo"]; priority?: boolean; sizes: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="rounded-t-full border-[3px] border-[#1f2f5c] p-2.5">
        <div className="overflow-clip rounded-t-full"><Photo photo={photo} priority={priority} sizes={sizes} frameClassName="aspect-[3/4]" /></div>
      </div>
      <Buti color={haldi} className="absolute -top-5 left-1/2 size-10 -translate-x-1/2" />
    </div>
  );
}

/** A selvedge strip, printed with the house name. */
function Selvedge({ color = indigo }: { color?: string }) {
  return (
    <div aria-hidden className="overflow-clip whitespace-nowrap py-1.5 text-[9px] font-bold tracking-[0.35em] text-[#f3ead8]" style={{ background: color }}>
      {Array.from({ length: 8 }, () => "SAANJH ✦ JOHARI BAZAAR ✦ JAIPUR ✦ ").join("")}
    </div>
  );
}

/** Re-dye a saree: pick a vat. */
function DyeVat() {
  const vats: [string, string, string][] = [["sj-madder", "Madder", madder], ["sj-indigo", "Indigo", indigo], ["sj-haldi", "Haldi", haldi], ["sj-pista", "Pista", "#5f8f5a"], ["sj-rani", "Rani", "#c2356f"]];
  const body = "fill-[#b8382b] group-has-[#sj-indigo:checked]/dv:fill-[#1f2f5c] group-has-[#sj-haldi:checked]/dv:fill-[#e2a72e] group-has-[#sj-pista:checked]/dv:fill-[#5f8f5a] group-has-[#sj-rani:checked]/dv:fill-[#c2356f]";
  return (
    <div className="group/dv grid items-center gap-10 md:grid-cols-2">
      <svg viewBox="0 0 300 380" className="mx-auto h-auto w-full max-w-sm" role="img" aria-label="A saree, dyed in the colour you choose">
        <defs>
          <pattern id="sj-print" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="17" cy="17" r="5" fill="#f3ead8" opacity=".55" /><circle cx="0" cy="0" r="3" fill="#f3ead8" opacity=".4" /><circle cx="34" cy="34" r="3" fill="#f3ead8" opacity=".4" /></pattern>
        </defs>
        <path d="M60 20 C120 10 200 10 250 30 L270 360 C200 372 110 372 40 360Z" className={`transition-[fill] duration-700 ${body}`} />
        <path d="M60 20 C120 10 200 10 250 30 L270 360 C200 372 110 372 40 360Z" fill="url(#sj-print)" />
        <path d="M250 30 L270 360 L232 362 L214 28Z" fill="#e2a72e" opacity=".9" />
        <path d="M214 28 L232 362" stroke="#1f2f5c" strokeWidth="3" strokeDasharray="2 6" />
        <path d="M40 360 C110 372 200 372 270 360 L268 336 C200 348 110 348 42 336Z" fill="#e2a72e" opacity=".9" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${90 + i * 22} 24 C${80 + i * 22} 140 ${96 + i * 24} 250 ${78 + i * 26} 352`} fill="none" stroke="#000" strokeOpacity=".09" strokeWidth="6" />)}
      </svg>
      <fieldset>
        <legend className={`${small} mb-5 text-[#1f2f5c]/60`}>Dip it in a vat</legend>
        <div className="flex flex-wrap gap-3">
          {vats.map(([id, n, c], i) => (
            <label key={id} className="flex cursor-pointer flex-col items-center gap-2 text-sm font-semibold">
              <input id={id} type="radio" name="sj-vat" defaultChecked={i === 0} className="peer sr-only" />
              <span className="size-16 rounded-full border-4 border-[#f3ead8] shadow-[0_0_0_2px_rgb(31_47_92/0.2)] transition peer-checked:shadow-[0_0_0_3px_#1f2f5c] peer-focus-visible:shadow-[0_0_0_3px_#1f2f5c]" style={{ background: `radial-gradient(circle at 35% 30%, color-mix(in oklab, ${c} 70%, white), ${c})` }} />
              {n}
            </label>
          ))}
        </div>
        <p className="mt-6 max-w-sm text-[#1f2f5c]/70">Most of our bandhej and block-printed sarees can be dyed to order in any of these colours, in about three weeks.</p>
      </fieldset>
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-3" aria-label="Saanjh, home">
      <Buti color={light ? haldi : madder} className="size-10" />
      <span className="leading-none">
        <span className={`${serif} block text-[28px] tracking-[0.22em] ${light ? "text-[#f3ead8]" : "text-[#1f2f5c]"}`}>SAANJH</span>
        <span className={`block text-[10px] font-bold tracking-[0.3em] ${light ? "text-[#e2a72e]" : "text-[#b8382b]"}`}>JOHARI BAZAAR · JAIPUR</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(243_234_216/calc(0.82+var(--sh)*0.16))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[82px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`rounded-t-full px-5 pt-3 pb-2 text-[15px] font-semibold transition ${l.key === active ? "bg-[#1f2f5c] text-[#f3ead8]" : "text-[#1f2f5c] hover:bg-[#1f2f5c]/10"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#viewing`} className="hidden items-center gap-2 rounded-full bg-[#b8382b] px-5 py-3 text-[15px] font-semibold text-[#f3ead8] transition hover:bg-[#962c21] sm:inline-flex">Private viewing</Link>
            <Menu
              id="sj-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<Buti color={haldi} className="size-7" />}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-full bg-[#1f2f5c]"
              panelClassName="bg-[#1f2f5c] p-6 text-[#f3ead8]"
              top={<Logo light />}
              closeClassName="rounded-full bg-[#e2a72e] px-5 py-3 text-sm font-bold text-[#1f2f5c]"
              linkClassName="block border-b border-[#f3ead8]/15 py-4 font-marcellus text-4xl transition hover:text-[#e2a72e]"
              currentClassName="text-[#e2a72e]"
              bottom={<a href={tel} className="block rounded-full bg-[#b8382b] py-4 text-center font-semibold">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className="h-1.5 bg-[repeating-linear-gradient(90deg,#b8382b_0_18px,#e2a72e_18px_24px,#1f2f5c_24px_42px,#e2a72e_42px_48px)]" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f2f5c] text-[#f3ead8]">
      <Border n={24} className="bg-[#f3ead8]" />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.4rem,5vw,4rem)] leading-[1.05]`}>Woven at dusk,<br /><span className="text-[#e2a72e]">worn for a lifetime.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#e2a72e]`}>The haveli</p>
          <p className="mt-4 text-[#f3ead8]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f3ead8]/80 hover:text-[#e2a72e]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f3ead8]/80 hover:text-[#e2a72e]">{info.email}</a>
          <p className="mt-3 text-[#f3ead8]/60">11 am – 9 pm · closed Tuesdays</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#e2a72e]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f3ead8]/75 transition hover:text-[#e2a72e]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <Selvedge color={madder} />
      <p className={`${wrap} py-6 text-xs text-[#f3ead8]/50`}>© 2026 {info.legalName} · Since 1971</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#1f2f5c] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} flex items-center gap-2 ${center ? "justify-center" : ""} ${light ? "text-[#e2a72e]" : "text-[#b8382b]"}`}><Buti color={light ? haldi : madder} className="size-4" />{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.05] ${light ? "text-[#f3ead8]" : "text-[#1f2f5c]"}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "mx-auto max-w-3xl text-center"}>
          <p className={`ld-fade ${small} text-[#b8382b]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3rem,7.4vw,6.4rem)] leading-[1] text-[#1f2f5c] break-words`} style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#1f2f5c]/75 ${photo ? "" : "mx-auto"}`} style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && <Arch photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" className="ld-scale mx-auto w-full max-w-md lg:col-span-5" />}
      </div>
    </section>
  );
}

function Bolts({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <Link key={s.slug} href={to.service(s.slug)} className="group flex flex-col overflow-clip rounded-[6px] bg-[#fbf6ea] shadow-[0_20px_40px_-30px_rgb(31_47_92/0.6)] transition hover:-translate-y-1">
          <Selvedge color={s.dye} />
          <div className="relative">
            <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" frameClassName="aspect-[4/3]" />
            <span className={`${serif} absolute top-3 right-4 text-3xl text-[#f3ead8] drop-shadow`}>{s.hindi}</span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className={`${serif} text-3xl text-[#1f2f5c]`}>{s.name}</p>
            <p className="mt-2 flex-1 text-[#1f2f5c]/70">{s.line}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold" style={{ color: s.dye === haldi ? "#9a6a0f" : s.dye }}>See the collection <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function Viewing({ preset }: { preset?: string }) {
  return (
    <section id="viewing" className="scroll-mt-28 bg-[#b8382b] text-[#f3ead8]">
      <Border n={24} className="bg-[#f3ead8]" />
      <div className={`${wrap} grid gap-14 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Visit the haveli" light>Padhariye. The chai is on us.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f3ead8]/85">Walk in any day but Tuesday, or book the upstairs room for a private viewing: weddings, trousseau or the whole family at once.</p>
          <dl className="sv-up mt-10 space-y-3">
            {info.hours.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-[#f3ead8]/25 pb-3"><dt className="text-[#f3ead8]/70">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
          </dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-t-[200px] border-[3px] border-[#f3ead8] p-3">
            <div className="rounded-t-[188px] bg-[#f3ead8] px-6 pt-16 pb-8 text-[#1f2f5c] md:px-12">
              <p className={`${serif} text-center text-3xl`}>Book a private viewing</p>
              <div className="mt-8">
                <ContactForm
                  fields={[
                    { name: "name", label: "Name", type: "text", required: true, half: true },
                    { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                    { name: "occasion", label: "Occasion", type: "select", options: ["Family wedding", "Festive wear", "Trousseau", "Gifting", "Restoration"], half: true },
                    { name: "interest", label: "Looking at", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                    { name: "date", label: "Preferred day", type: "date", half: true },
                    { name: "people", label: "How many of you?", type: "number", half: true },
                    { name: "message", label: "Anything else?", type: "textarea", rows: 3 },
                  ]}
                  submitLabel="Book private viewing"
                  successTitle="Padhariye! 🙏"
                  successMessage="We'll call to confirm and keep chai ready."
                  labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1f2f5c]/60"
                  inputClassName="mt-1.5 w-full rounded-[8px] border-2 border-[#1f2f5c]/15 bg-white px-4 py-3 outline-none transition focus:border-[#1f2f5c]"
                  buttonClassName="flex w-full items-center justify-center gap-2 rounded-full bg-[#1f2f5c] px-6 py-4 font-semibold text-[#f3ead8] transition hover:bg-[#162244]"
                  successClassName="p-8 text-center [&_h3]:font-marcellus [&_h3]:text-4xl"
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
      itemClassName="rounded-[6px] border-l-4 border-[#b8382b] bg-[#fbf6ea]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-marcellus text-xl text-[#1f2f5c]"
      answerClassName="px-5 pb-5 leading-relaxed text-[#1f2f5c]/75"
      icon={<Plus className="size-5 shrink-0 text-[#b8382b] transition group-open:rotate-45" aria-hidden />}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade ${small} text-[#b8382b]`}>Diwali · Weddings · Teej 2026</p>
            <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3.2rem,8vw,7rem)] leading-[0.98] text-[#1f2f5c]`} style={d(0.08)}>Printed by hand,<br /><span className="text-[#b8382b]">block by block.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#1f2f5c]/75" style={d(0.2)}>Banarasi, Kanjeevaram, bandhej and gota-patti, bought directly from 46 weaver families across India and sold from our haveli in Johari Bazaar since 1971.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={to.services} className="inline-flex items-center gap-2 rounded-full bg-[#1f2f5c] px-7 py-4 font-semibold text-[#f3ead8] transition hover:bg-[#162244]">Explore the collections <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={`${to.contact}#viewing`} className="inline-flex items-center gap-2 rounded-full border-2 border-[#1f2f5c] px-7 py-4 font-semibold text-[#1f2f5c] transition hover:bg-[#1f2f5c]/5">Book a viewing</Link>
            </div>
          </div>
          <Arch photo={p.tall} priority sizes="(min-width:1024px) 34vw, 85vw" className="ld-scale mx-auto w-full max-w-md lg:col-span-5" />
        </div>
      </section>

      <Border />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Collections">Five bolts on the table.</Heading>
          <div className="mt-14"><Bolts /></div>
        </div>
      </section>

      <section className="bg-[#fbf6ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The dye vat" center>Any colour you like.</Heading>
          <div className="mt-14"><DyeVat /></div>
        </div>
      </section>

      <section className="bg-[#1f2f5c] py-20 text-[#f3ead8] md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="Since 1971" light>Three generations in Johari Bazaar.</Heading>
            <dl className="sv-kids mt-10 grid grid-cols-3 gap-6">
              {[["1971", "Est."], ["46", "Weaver families"], ["12", "Craft clusters"]].map(([v, l]) => <div key={l} className="border-t-2 border-[#e2a72e] pt-3"><dd className={`${serif} text-5xl text-[#e2a72e]`}>{v}</dd><dt className="mt-1 text-sm text-[#f3ead8]/70">{l}</dt></div>)}
            </dl>
          </div>
          <div className="sv-up grid grid-cols-2 gap-4 lg:col-span-6">
            <Photo photo={p.gallery[1]} sizes="(min-width:1024px) 22vw, 45vw" frameClassName="aspect-[3/4] rounded-t-full" />
            <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 22vw, 45vw" frameClassName="mt-12 aspect-[3/4] rounded-t-full" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="From our patrons" center>Letters to the haveli.</Heading>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {patrons.map(([q, who], i) => (
              <blockquote key={who} className={`sv-up relative rounded-[6px] bg-[#fbf6ea] p-8 pt-12 ${i === 1 ? "md:mt-10" : ""}`}>
                <Buti color={[madder, indigo, haldi][i]} className="absolute -top-5 left-8 size-10" />
                <p className={`${serif} text-xl leading-snug text-[#1f2f5c]`}>&ldquo;{q}&rdquo;</p>
                <footer className="mt-5 text-sm font-semibold text-[#b8382b]">{who}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <Viewing />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Our heritage" title={<>A haveli shop <span className="text-[#b8382b]">since 1971.</span></>} intro="Saanjh began as a single counter in Johari Bazaar selling bandhej from the founder's village. Three generations later, we buy from 46 weaver families in 12 craft clusters and still pour the chai ourselves." photo={owner.photo} />
      <Border />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Where it comes from">Twelve craft clusters.</Heading>
          <ul className="sv-kids mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[["Varanasi", "Banarasi silk"], ["Kanchipuram", "Kanjeevaram"], ["Chanderi", "Silk-cotton"], ["Jaipur", "Bandhej & gota"], ["Lucknow", "Chikankari"], ["Paithan", "Paithani"], ["Bagru", "Block print"], ["Kutch", "Mirror-work"]].map(([pl, c], i) => (
              <li key={pl} className="rounded-[6px] bg-[#fbf6ea] p-5"><Buti color={[madder, indigo, haldi][i % 3]} className="size-8" /><p className={`${serif} mt-3 text-2xl text-[#1f2f5c]`}>{pl}</p><p className="text-sm text-[#1f2f5c]/65">{c}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-[#1f2f5c] py-20 text-[#f3ead8] md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5"><Arch photo={p.team[0]} sizes="(min-width:1024px) 34vw, 85vw" className="mx-auto max-w-sm" /></div>
          <div className="lg:col-span-7">
            <Heading kicker="The tailoring room" light>Blouses, falls and fittings, upstairs.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#f3ead8]/80">Our tailors stitch blouses in about seven days, add fall and pico the same day, and make lehengas to measure in four to eight weeks.</p>
            <p className="sv-up mt-6 text-[#f3ead8]/60">{owner.n}, {owner.r.toLowerCase()}</p>
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Caring for heirlooms" center>Four rules from our nani.</Heading>
          <ol className="sv-kids mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {care.map(([t, x], i) => <li key={t} className="rounded-[6px] border-t-4 bg-[#fbf6ea] p-6" style={{ borderColor: [madder, indigo, haldi, "#5f8f5a"][i] }}><p className={`${serif} text-2xl text-[#1f2f5c]`}>{t}</p><p className="mt-2 text-[#1f2f5c]/70">{x}</p></li>)}
          </ol>
        </div>
      </section>
      <Viewing />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Collections" title={<>Five bolts, <span className="text-[#b8382b]">one haveli.</span></>} intro="Sarees, lehengas and jewellery off the rail, plus family wedding styling and heirloom restoration by appointment. Every price is marked and includes GST." />
      <section className={`${wrap} pb-20`}><Bolts /></section>
      <Border />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The dye vat" center>Dyed to order.</Heading>
          <div className="mt-14"><DyeVat /></div>
        </div>
      </section>
      <Viewing />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.hindi} · Saanjh collections`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
          <Link href={`${to.contact}#viewing`} className="inline-flex items-center gap-2 rounded-full bg-[#1f2f5c] px-7 py-4 font-semibold text-[#f3ead8] transition hover:bg-[#162244]">Book a viewing <ArrowRight className="size-4" aria-hidden /></Link>
          <Link href={to.services} className="inline-flex items-center gap-2 rounded-full border-2 border-[#1f2f5c] px-7 py-4 font-semibold text-[#1f2f5c]">All collections</Link>
        </div>
      </Cover>
      <Border />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the rail">With prices.</Heading>
          <ul className="sv-kids mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {s.pieces.map((pc) => (
              <li key={pc.t} className="overflow-clip rounded-[6px] bg-[#fbf6ea]">
                <Selvedge color={s.dye} />
                <div className="p-6"><p className={`${serif} text-2xl text-[#1f2f5c]`}>{pc.t}</p><p className="mt-1 text-sm text-[#1f2f5c]/60">{pc.craft}</p><p className={`${serif} mt-5 text-3xl text-[#b8382b]`}>{pc.pr}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-[#1f2f5c] py-20 text-[#f3ead8] md:py-28">
        <div className={wrap}>
          <Heading kicker="The craft" light>How it&apos;s made.</Heading>
          <ol className="sv-kids mt-12 grid gap-6 md:grid-cols-3">
            {s.crafts.map(([t, x], i) => <li key={t} className="rounded-[6px] bg-[#f3ead8]/[0.07] p-7 ring-1 ring-[#f3ead8]/15"><Buti color={[madder, haldi, "#f3ead8"][i]} className="size-10" /><p className={`${serif} mt-4 text-3xl`}>{t}</p><p className="mt-2 text-[#f3ead8]/75">{x}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">Asked over chai.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`sj-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="bg-[#fbf6ea] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="More from the haveli">Other collections.</Heading>
          <div className="mt-14"><Bolts list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Viewing preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit the haveli" title={<>Shop 214, <span className="text-[#b8382b]">Johari Bazaar.</span></>} intro="In the middle of Johari Bazaar. Walk in any day but Tuesday, or book the upstairs room for a private viewing." photo={p.about} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[6px] bg-[#fbf6ea] p-7"><p className={`${small} text-[#b8382b]`}>The haveli</p><p className={`${serif} mt-3 text-2xl text-[#1f2f5c]`}>{info.address}</p></div>
          <div className="rounded-[6px] bg-[#1f2f5c] p-7 text-[#f3ead8]"><p className={`${small} text-[#e2a72e]`}>Call or WhatsApp</p><a href={tel} className={`${serif} mt-3 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#f3ead8]/75">{info.email}</a></div>
          <div className="rounded-[6px] bg-[#e2a72e] p-7 text-[#1f2f5c]"><p className={`${small} text-[#1f2f5c]/70`}>Open</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#1f2f5c]/70">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Viewing />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Asked <span className="text-[#b8382b]">over chai.</span></>} intro="About shopping with us, tailoring, and exchanges and returns." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><Buti color={[madder, indigo, haldi][gi]} className="sv-up size-14" /><h2 className={`sv-up ${serif} mt-4 text-4xl text-[#1f2f5c]`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`sj-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Viewing />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles orders, tailoring, your measurements and payments.`} />
      <section className={`${wrap} pb-24`}>
        <div className="overflow-clip rounded-[6px] bg-[#fbf6ea]">
          <Selvedge />
          <div className="p-6 md:p-14">
            <LegalArticle
              sections={sections}
              c={{
                toc: "rounded-[6px] border-l-4 border-[#b8382b] bg-[#f3ead8] p-5",
                tocTitle: `${small} text-[#b8382b]`,
                tocLink: "text-sm text-[#1f2f5c]/75 hover:text-[#b8382b]",
                section: "border-t border-[#1f2f5c]/15 py-8 first:border-0 first:pt-0",
                h2: "font-marcellus text-3xl text-[#1f2f5c]",
                num: "mr-3 text-[#b8382b]",
                p: "mt-4 leading-relaxed text-[#1f2f5c]/80",
                ul: "mt-4 space-y-2",
                li: "flex gap-3 leading-relaxed text-[#1f2f5c]/80 before:mt-2 before:size-2 before:shrink-0 before:rotate-45 before:bg-[#e2a72e] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#b8382b]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#b8382b]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
