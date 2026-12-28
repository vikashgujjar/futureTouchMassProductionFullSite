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
import { bolts, cloth, clusters, faq, info, links, p, process, services, to, type Service } from "./data";

/*
 * Rang Mahal Textiles, the website: "The Bolt Wall & the Brass Rule". The landing page is a bazaar of bright colour
 * and a sideways scroll of weaves; the website is the shop counter in Manek Chowk: on the home page a wall of cloth
 * bolts sits in its cubbies while one bolt of ikat unrolls across the counter against a brass metre rule; each
 * service is the spiral end of a bolt with its tag; a trade calculator shows the discount for each quantity without
 * any script; every saree's tag names its village and weaver; and the weaving clusters are postmarks.
 */

const wrap = "mx-auto max-w-[1280px] px-5 md:px-10";
const serif = "font-young-serif";
const small = "text-[11px] font-bold tracking-[0.24em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const wall = [cloth.bandhani, cloth.khadi, cloth.patola, cloth.ajrakh, cloth.saree, cloth.ikat, cloth.khadi, cloth.bandhani, cloth.ajrakh, cloth.patola, cloth.saree, cloth.ikat];

/* ───────────────────────── Counter pieces ───────────────────────── */

/** A rolled bolt of cloth lying in a cubby. */
function Bolt({ bg, className = "" }: { bg: string; className?: string }) {
  return (
    <span className={`relative block h-full w-full overflow-clip rounded-[40%/50%] shadow-[inset_0_-8px_10px_rgb(0_0_0/0.25),inset_0_6px_8px_rgb(255_255_255/0.2)] ${className}`} style={{ background: bg }}>
      <span className="absolute inset-y-0 right-0 w-[22%] rounded-[50%] bg-[repeating-radial-gradient(circle,rgb(0_0_0/0.18)_0_1px,transparent_1px_4px)]" />
    </span>
  );
}

/** The home page's hero: the bolt wall, and a length of ikat unrolling against the brass rule. */
function Counter() {
  return (
    <div className="relative mx-auto w-full max-w-lg" role="img" aria-label="A wall of handloom cloth bolts in wooden cubbies, with a length of ikat unrolled across the counter beside a brass metre rule">
      <div className="grid grid-cols-4 gap-2 rounded-t-[6px] bg-[#5a3418] p-3 shadow-[inset_0_0_30px_rgb(0_0_0/0.4)]">
        {wall.map((bg, i) => (
          <span key={i} className="grid h-16 place-items-center rounded-[3px] bg-[#3d2210] px-1.5 shadow-[inset_0_6px_10px_rgb(0_0_0/0.5)] md:h-20">
            <span className={`ld-up block h-[62%] w-full ${i === 5 ? "opacity-30" : ""}`} style={d(0.05 * i)}><Bolt bg={bg} /></span>
          </span>
        ))}
      </div>
      <div className="relative rounded-b-[6px] bg-[linear-gradient(180deg,#8a5a2e,#6b4220)] px-4 pt-6 pb-5">
        <div className="relative h-24 md:h-28">
          <span className="absolute top-1 left-0 z-10 block h-[calc(100%-8px)] w-10"><Bolt bg={cloth.ikat} className="rounded-[50%/40%]" /></span>
          <div className="rm-unroll absolute top-3 right-0 left-6 h-[calc(100%-20px)] origin-left rounded-r-[3px] shadow-[0_10px_16px_-8px_rgb(0_0_0/0.6)]" style={{ background: cloth.ikat }} />
        </div>
        <div className="rm-rule relative mt-3 h-8 rounded-[2px] bg-[linear-gradient(180deg,#e9c46a,#b8892f)] shadow-[inset_0_-2px_0_rgb(0_0_0/0.2)]">
          {[1, 2, 3].map((m) => <span key={m} className="ld-fade absolute top-1 text-[11px] font-bold text-[#2a1a12]" style={{ left: `calc(${(m / 3.2) * 100}% - 10px)`, ...d(1.2 + m * 0.25) }}>{m} m</span>)}
        </div>
      </div>
      <span className="absolute -right-3 bottom-24 rotate-3 rounded-[3px] bg-[#fbf3e4] px-3 py-2 shadow-lg md:-right-8">
        <span className={`${small} block text-[9px] text-[#b8322a]`}>Pochampally ikat</span>
        <span className={`${serif} block text-2xl`}>₹680 / m</span>
      </span>
    </div>
  );
}

/** The spiral end of a bolt, with its tag: one service. */
function BoltEnd({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group block">
      <div className="relative mx-auto aspect-square w-[78%]">
        <span className="absolute inset-0 rounded-full shadow-[0_24px_30px_-18px_rgb(42_26_18/0.6)] transition duration-700 group-hover:rotate-[20deg]" style={{ background: s.pattern }} />
        <span className="absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle,rgb(0_0_0/0.22)_0_1.5px,transparent_1.5px_9px)]" />
        <span className="absolute inset-[44%] rounded-full bg-[#5a3418] shadow-[inset_0_2px_4px_rgb(0_0_0/0.6)]" />
        <span className="absolute -right-2 bottom-2 rotate-6 rounded-[3px] bg-[#fbf3e4] px-3 py-1.5 text-xs font-bold shadow transition group-hover:rotate-0">{s.tag}</span>
      </div>
      <p className={`${serif} mt-6 text-center text-[1.8rem] leading-tight`}>{s.name}</p>
      <p className="mx-auto mt-2 max-w-xs text-center text-[15px] leading-relaxed text-[#2a1a12]/70">{s.line}</p>
      <span className="mt-3 flex items-center justify-center gap-1.5 text-sm font-bold text-[#b8322a]">Unroll it <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
    </Link>
  );
}

function Ends({ list = services }: { list?: Service[] }) {
  return <div className="sv-kids grid gap-14 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <BoltEnd key={s.slug} s={s} />)}</div>;
}

/** The weaves on the shelf, with prices per metre. */
function Shelf() {
  return (
    <ul className="sv-kids grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {bolts.map(([n, r, pr, bg]) => (
        <li key={n} className="flex items-center gap-4 rounded-[4px] bg-white p-4 shadow-[0_14px_24px_-20px_rgb(42_26_18/0.6)]">
          <span className="block h-14 w-20 shrink-0"><Bolt bg={bg} /></span>
          <span className="min-w-0 flex-1"><span className={`${serif} block text-2xl`}>{n}</span><span className="block text-sm text-[#2a1a12]/60">{r}</span></span>
          <span className="shrink-0 font-bold text-[#b8322a]">{pr}</span>
        </li>
      ))}
    </ul>
  );
}

/** Trade pricing: radio buttons pick a quantity and the board shows the price. */
function Trade() {
  const tiers: [string, string, string][] = [["t10", "10–49 m", "List price"], ["t50", "50–199 m", "12% off"], ["t200", "200–499 m", "20% off"], ["t500", "500 m +", "Quoted per order"]];
  return (
    <div className="group grid items-center gap-10 lg:grid-cols-2">
      <fieldset>
        <legend className={`${small} text-[#b8322a]`}>How many metres?</legend>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {tiers.map(([id, m, off], i) => (
            <label key={id} className="cursor-pointer rounded-[4px] border-2 border-[#2a1a12]/10 bg-white p-5 transition hover:border-[#2a1a12]/30 has-[:checked]:border-[#b8322a] has-[:checked]:bg-[#fff1e0] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#b8322a]">
              <input type="radio" name="rm-trade" id={`rm-${id}`} defaultChecked={i === 1} className="sr-only" />
              <span className={`${serif} block text-2xl`}>{m}</span>
              <span className="mt-1 block text-sm font-bold text-[#b8322a]">{off}</span>
            </label>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#2a1a12]/65">Mix weaves within one order; the discount applies to the total metres.</p>
      </fieldset>
      <div className="rounded-[6px] bg-[#2a1a12] p-8 text-[#fbf3e4] md:p-10">
        <p className={`${small} text-[#e3a21a]`}>Pochampally ikat, per metre</p>
        <p className={`${serif} mt-4 text-7xl md:text-8xl`}>
          <span className="hidden group-has-[#rm-t10:checked]:inline">₹680</span>
          <span className="group-has-[#rm-t10:checked]:hidden group-has-[#rm-t200:checked]:hidden group-has-[#rm-t500:checked]:hidden">₹598</span>
          <span className="hidden group-has-[#rm-t200:checked]:inline">₹544</span>
          <span className="hidden text-5xl group-has-[#rm-t500:checked]:inline md:text-6xl">Let&apos;s talk</span>
        </p>
        <div className="mt-6 flex h-4 overflow-clip rounded-full bg-[#fbf3e4]/10">
          <span className="block h-full w-[88%] bg-[#e3a21a] transition-[width] duration-700 group-has-[#rm-t10:checked]:w-full group-has-[#rm-t200:checked]:w-[80%] group-has-[#rm-t500:checked]:w-[70%]" style={{ background: cloth.ikat }} />
        </div>
        <p className="mt-6 text-[#fbf3e4]/70">Swatch books couriered in 48 hours. Custom colourways from 200 metres.</p>
      </div>
    </div>
  );
}

/** A sample tag, as sewn into every saree. */
function WeaverTag() {
  const rows: [string, string][] = [["Weave", "Double-pallu ikat"], ["Village", "Pochampally, Telangana"], ["Weaver", "Ramulu & family"], ["Days on the loom", "9"]];
  return (
    <div className="relative mx-auto max-w-sm rotate-[-2deg]">
      <span aria-hidden className="absolute -top-10 left-1/2 h-12 w-0.5 -translate-x-1/2 bg-[#b8322a]" />
      <div className="relative rounded-[6px] bg-[#fbf3e4] p-7 pt-10 shadow-[0_30px_50px_-30px_rgb(42_26_18/0.7)] [clip-path:polygon(20%_0,80%_0,100%_10%,100%_100%,0_100%,0_10%)]">
        <span aria-hidden className="absolute top-4 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#2a1a12]/20 ring-2 ring-[#b8322a]" />
        <p className={`${small} text-center text-[#b8322a]`}>Rang Mahal · sample tag</p>
        <dl className="mt-5 divide-y divide-dashed divide-[#2a1a12]/20">
          {rows.map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-3 py-2.5"><dt className="text-sm text-[#2a1a12]/60">{k}</dt><dd className={`${serif} text-right text-xl`}>{v}</dd></div>)}
        </dl>
        <div aria-hidden className="mt-5 h-5" style={{ background: cloth.ikat }} />
      </div>
    </div>
  );
}

/** The weaving clusters as postmarks. */
function Postmarks() {
  return (
    <ul className="sv-kids flex flex-wrap justify-center gap-6">
      {clusters.map((c, i) => (
        <li key={c} className="grid size-36 place-items-center rounded-full border-[3px] border-double border-[#b8322a]/80 text-center text-[#b8322a]" style={{ rotate: `${[-8, 5, -3, 7, -5][i]}deg` }}>
          <span><span className={`${small} block text-[9px]`}>Woven in</span><span className={`${serif} block text-2xl`}>{c}</span><span className="block text-[10px] font-bold tracking-[0.2em]">· HANDLOOM ·</span></span>
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Rang Mahal Textiles, home">
      <span aria-hidden className="block h-9 w-12"><Bolt bg={cloth.bandhani} /></span>
      <span className="leading-none">
        <span className={`${serif} block text-[26px] ${light ? "text-[#fbf3e4]" : ""}`}>Rang Mahal</span>
        <span className={`block text-[9.5px] font-bold tracking-[0.3em] ${light ? "text-[#e3a21a]" : "text-[#2a1a12]/55"}`}>HANDLOOM · SINCE 1958</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(251_243_228/calc(0.84+var(--sh)*0.14))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`relative py-2 text-[15px] font-bold transition ${l.key === active ? "text-[#b8322a]" : "text-[#2a1a12]/70 hover:text-[#2a1a12]"}`}>
                {l.label}{l.key === active && <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-1 rounded-full" style={{ background: cloth.ikat }} />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#trade`} aria-current={active === "contact" ? "page" : undefined} className="hidden items-center gap-2 rounded-[4px] bg-[#b8322a] px-5 py-3 text-[15px] font-bold text-[#fbf3e4] transition hover:bg-[#2a1a12] sm:inline-flex">Request swatches</Link>
            <Menu
              id="rm-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-1" aria-hidden>{[cloth.ikat, cloth.bandhani, cloth.patola].map((bg, i) => <span key={i} className="block h-1.5 w-6 rounded-full" style={{ background: bg }} />)}</span>}
              buttonClassName="lg:hidden grid size-12 place-items-center rounded-[4px] bg-[#2a1a12]"
              panelClassName="bg-[#fbf3e4] p-6 text-[#2a1a12]"
              top={<Logo />}
              closeClassName="rounded-[4px] bg-[#2a1a12] px-5 py-3 text-sm font-bold text-[#fbf3e4]"
              linkClassName="block border-b border-[#2a1a12]/15 py-4 font-young-serif text-4xl transition hover:text-[#b8322a]"
              currentClassName="text-[#b8322a]"
              bottom={<a href={tel} className="block rounded-[4px] bg-[#b8322a] py-4 text-center font-bold text-[#fbf3e4]">Call {info.phone}</a>}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className="h-2" style={{ background: cloth.saree }} />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2a1a12] text-[#fbf3e4]">
      <div aria-hidden className="h-3" style={{ background: cloth.patola }} />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.04]`}>A riot of colour,<br /><span className="text-[#e3a21a]">woven by hand.</span></p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#e3a21a]`}>The shop</p>
          <p className="mt-4 text-[#fbf3e4]/80">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#fbf3e4]/80 hover:text-[#e3a21a]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block break-all text-[#fbf3e4]/80 hover:text-[#e3a21a]">{info.email}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#e3a21a]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#fbf3e4]/75 transition hover:text-[#e3a21a]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#fbf3e4]/15 py-6 text-xs text-[#fbf3e4]/55`}>© 2026 {info.legalName} · Manek Chowk, Ahmedabad · Handloom only.</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-[4px] focus:bg-[#2a1a12] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} ${light ? "text-[#e3a21a]" : "text-[#b8322a]"}`}>{kicker}</p>
      <h2 className={`${serif} mt-3 text-[clamp(2.3rem,4.8vw,4.2rem)] leading-[1.04] ${light ? "text-[#fbf3e4]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, pattern = cloth.ikat, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; pattern?: string; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#b8322a]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-4 text-[clamp(2.9rem,7vw,6rem)] leading-[1] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#2a1a12]/75" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative mx-auto w-full max-w-md lg:col-span-5" style={d(0.12)}>
            <div className="rounded-[6px] p-2.5 shadow-[0_30px_40px_-30px_rgb(42_26_18/0.7)]" style={{ background: pattern }}><div className="overflow-clip rounded-[3px]"><Photo photo={photo} priority sizes="(min-width:1024px) 34vw, 85vw" frameClassName="aspect-[4/5]" /></div></div>
          </div>
        )}
      </div>
    </section>
  );
}

function TradeDesk({ preset }: { preset?: string }) {
  return (
    <section id="trade" className="scroll-mt-28 bg-[#2a1a12] py-20 text-[#fbf3e4] md:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="Designers & bulk buyers" light>Ask the trade desk.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#fbf3e4]/80">Swatch books couriered in 48 hours. Trade pricing from 50 metres. Custom colourways from 200 metres. Or just ask about a weave.</p>
          <dl className="sv-up mt-8 space-y-2">{info.hours.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[#fbf3e4]/15 pb-2"><dt className="text-[#fbf3e4]/70">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="rounded-[6px] p-2.5" style={{ background: cloth.ajrakh }}>
            <div className="rounded-[3px] bg-[#fbf3e4] p-6 text-[#2a1a12] md:p-10">
              <p className={`${small} text-[#b8322a]`}>Trade desk</p>
              <p className={`${serif} mt-1 text-4xl`}>Request a swatch book</p>
              <div className="mt-8">
                <ContactForm
                  fields={[
                    { name: "name", label: "Name", type: "text", required: true, half: true },
                    { name: "company", label: "Label / company", type: "text", half: true },
                    { name: "email", label: "Email", type: "email", required: true, half: true },
                    { name: "phone", label: "Phone", type: "tel", half: true },
                    { name: "about", label: "I'm interested in", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[4].name, half: true },
                    { name: "metres", label: "Quantity (metres)", type: "number", half: true },
                    { name: "note", label: "Weaves or colours you have in mind", type: "textarea", rows: 3 },
                  ]}
                  submitLabel="Send to the trade desk"
                  successTitle="Swatches on the way!"
                  successMessage="Our trade desk will confirm courier details within a day."
                  labelClassName="text-[11px] font-bold tracking-[0.2em] uppercase text-[#2a1a12]/55"
                  inputClassName="mt-1.5 w-full rounded-[4px] border-2 border-[#2a1a12]/10 bg-white px-3 py-3 outline-none transition focus:border-[#b8322a]"
                  buttonClassName="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#b8322a] px-6 py-4 font-bold text-[#fbf3e4] transition hover:bg-[#2a1a12]"
                  successClassName="p-8 text-center [&_h3]:font-young-serif [&_h3]:text-4xl"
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
      itemClassName="overflow-clip rounded-[4px] bg-white shadow-[0_12px_24px_-20px_rgb(42_26_18/0.6)]"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 p-5 font-young-serif text-xl"
      answerClassName="px-5 pb-5 leading-relaxed text-[#2a1a12]/75"
      icon={<span aria-hidden className="block h-6 w-8 shrink-0 transition duration-500 group-open:rotate-90"><Bolt bg={cloth.bandhani} /></span>}
    />
  );
}

function Process() {
  return (
    <ol className="sv-kids grid gap-5 md:grid-cols-4">
      {process.map(([t, x], i) => (
        <li key={t} className="overflow-clip rounded-[4px] bg-white shadow-[0_14px_24px_-20px_rgb(42_26_18/0.6)]">
          <div className="h-3" style={{ background: [cloth.khadi, cloth.ajrakh, cloth.ikat, cloth.bandhani][i] }} />
          <div className="p-6"><p className={`${serif} text-4xl text-[#b8322a]`}>0{i + 1}</p><p className={`${serif} mt-2 text-2xl`}>{t}</p><p className="mt-2 text-[15px] leading-relaxed text-[#2a1a12]/70">{x}</p></div>
        </li>
      ))}
    </ol>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#b8322a]`}>Handloom · Since 1958 · Manek Chowk, Ahmedabad</p>
            <h1 className={`ld-blur ${serif} mt-4 text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.96]`} style={d(0.08)}>Measured on<br /><span className="text-[#b8322a]">the brass rule.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#2a1a12]/75" style={d(0.2)}>Ikat, ajrakh, bandhani, khadi and patola: over 4,000 bolts of handloom, straight from the looms of Gujarat, Telangana and Andhra, cut from one metre at our Old City counter.</p>
            <div className="ld-up mt-9 flex flex-wrap gap-3" style={d(0.3)}>
              <Link href={to.service("weaves-by-the-metre")} className="inline-flex items-center gap-2 rounded-[4px] bg-[#2a1a12] px-7 py-4 font-bold text-[#fbf3e4] transition hover:bg-[#b8322a]">Explore weaves <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.service("trade-and-bulk")} className="inline-flex items-center gap-2 rounded-[4px] border-2 border-[#2a1a12]/20 px-7 py-4 font-bold transition hover:border-[#2a1a12]">Bulk &amp; designers</Link>
            </div>
          </div>
          <div className="ld-scale lg:col-span-6" style={d(0.1)}><Counter /></div>
        </div>
      </section>

      <section className="bg-[#f3e4c9] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the shelf">Six weaves, by the metre.</Heading>
          <div className="mt-12"><Shelf /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="What we do" center>Five bolts to unroll.</Heading>
          <div className="mt-16"><Ends /></div>
        </div>
      </section>

      <section className="bg-[#f3e4c9] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Trade pricing">The more metres, the less per metre.</Heading>
          <div className="mt-14"><Trade /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-16 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="Meet the hands behind the cloth">Every tag names its weaver.</Heading>
            <p className="sv-up mt-6 max-w-lg text-lg leading-relaxed text-[#2a1a12]/75">We buy every bolt directly from 312 weaving families. Each tag names the village, the weaver and the days the cloth took on the loom.</p>
            <div className="mt-10"><Postmarks /></div>
          </div>
          <div className="pt-10 lg:col-span-6"><WeaverTag /></div>
        </div>
      </section>

      <section className="bg-[#f3e4c9] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="From yarn to bolt">Four steps, all by hand.</Heading>
          <div className="mt-12"><Process /></div>
        </div>
      </section>

      <TradeDesk />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="Since 1958" title={<>Three generations <span className="text-[#b8322a]">at one counter.</span></>} intro="Founded by Hiralal Patel in Manek Chowk in 1958, Rang Mahal still buys every bolt directly from weaving clusters, and still measures every cut on the same brass rule." photo={p.gallery[3]} pattern={cloth.ajrakh} />
      <section className="bg-[#f3e4c9] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="What we promise" center>Handloom only.</Heading>
          <ul className="sv-kids mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Every bolt tagged to its village", "Natural & azo-free dyes", "No power-loom copies", "Direct-to-weaver payment"].map((t, i) => (
              <li key={t} className="overflow-clip rounded-[4px] bg-white"><div className="h-14" style={{ background: [cloth.ikat, cloth.bandhani, cloth.patola, cloth.ajrakh][i] }} /><p className={`${serif} p-5 text-xl`}>{t}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-16 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="The clusters">Where the cloth comes from.</Heading>
            <div className="mt-10"><Postmarks /></div>
          </div>
          <div className="pt-10 lg:col-span-6"><WeaverTag /></div>
        </div>
      </section>
      <section className="bg-[#f3e4c9] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="From yarn to bolt">Four steps, all by hand.</Heading>
          <div className="mt-12"><Process /></div>
          <div className="sv-up mt-12 overflow-clip rounded-[4px]"><Photo photo={p.gallery[0]} sizes="(min-width:1280px) 1200px, 95vw" frameClassName="aspect-[21/9]" /></div>
        </div>
      </section>
      <TradeDesk />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Weaves & services" title={<>Five bolts <span className="text-[#b8322a]">to unroll.</span></>} intro="Cloth by the metre and ready sarees at the counter; trade pricing, custom colourways and swatch books for boutiques, designers and interior studios." />
      <section className={`${wrap} pb-24`}><Ends /></section>
      <section className="bg-[#f3e4c9] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the shelf">Prices by the metre.</Heading>
          <div className="mt-12"><Shelf /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Trade pricing">The more metres, the less per metre.</Heading>
          <div className="mt-14"><Trade /></div>
        </div>
      </section>
      <TradeDesk />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={s.tag} title={s.name} intro={s.lead} photo={s.photo} pattern={s.pattern}>
        <div className="ld-up mt-9" style={d(0.3)}>
          <Link href={`${to.contact}#trade`} className="inline-flex items-center gap-2 rounded-[4px] bg-[#2a1a12] px-7 py-4 font-bold text-[#fbf3e4] transition hover:bg-[#b8322a]">Ask the trade desk <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </Cover>
      <section className="bg-[#f3e4c9] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="On the tag" center>The details.</Heading>
          <dl className="sv-kids mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.facts.map(([k, v]) => <div key={k} className="overflow-clip rounded-[4px] bg-white text-center"><div className="h-2.5" style={{ background: s.pattern }} /><div className="p-6"><dt className={`${small} text-[#b8322a]`}>{k}</dt><dd className={`${serif} mt-3 text-2xl`}>{v}</dd></div></div>)}
          </dl>
        </div>
      </section>
      {(s.slug === "trade-and-bulk" || s.slug === "custom-colourways") ? (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="Trade pricing">The more metres, the less per metre.</Heading>
            <div className="mt-14"><Trade /></div>
          </div>
        </section>
      ) : (
        <section className="py-20 md:py-28">
          <div className={wrap}>
            <Heading kicker="On the shelf">Prices by the metre.</Heading>
            <div className="mt-12"><Shelf /></div>
          </div>
        </section>
      )}
      <section className="bg-[#f3e4c9] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">Good to know.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`rm-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="What we do">More bolts.</Heading>
          <div className="mt-16"><Ends list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <TradeDesk preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit the counter" title={<>Manek Chowk, <span className="text-[#b8322a]">Old City.</span></>} intro="Come and see the bolt wall, open Monday to Saturday. Or write to the trade desk for swatches, trade pricing and custom colourways." photo={p.hero} pattern={cloth.bandhani} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-5 md:grid-cols-3">
          <div className="rounded-[4px] bg-white p-7"><p className={`${small} text-[#b8322a]`}>The shop</p><p className={`${serif} mt-3 text-2xl`}>{info.address}</p></div>
          <div className="rounded-[4px] bg-[#b8322a] p-7 text-[#fbf3e4]"><p className={`${small} text-[#fbf3e4]/75`}>Call or write</p><a href={tel} className={`${serif} mt-3 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#fbf3e4]/85">{info.email}</a></div>
          <div className="rounded-[4px] bg-white p-7"><p className={`${small} text-[#b8322a]`}>Hours</p><dl className="mt-3 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#2a1a12]/55">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <TradeDesk />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Good to <span className="text-[#b8322a]">know.</span></>} intro="About buying cloth, trade and bulk orders, and visiting us in Manek Chowk." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><span aria-hidden className="block h-12 w-20"><Bolt bg={[cloth.ikat, cloth.ajrakh, cloth.patola][gi]} /></span><h2 className={`sv-up ${serif} mt-4 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`rm-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <TradeDesk />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles orders, trade accounts, custom work and your details.`} />
      <section className={`${wrap} pb-24`}>
        <div className="rounded-[6px] p-2.5" style={{ background: cloth.khadi }}>
          <div className="rounded-[3px] bg-white p-6 md:p-12">
            <LegalArticle
              sections={sections}
              c={{
                toc: "rounded-[4px] bg-[#f3e4c9] p-5",
                tocTitle: `${small} text-[#b8322a]`,
                tocLink: "text-sm text-[#2a1a12]/75 hover:text-[#b8322a]",
                section: "border-t border-[#2a1a12]/12 py-8 first:border-0 first:pt-0",
                h2: "font-young-serif text-3xl",
                num: "mr-3 text-[#b8322a]",
                p: "mt-4 leading-relaxed text-[#2a1a12]/80",
                ul: "mt-4 space-y-2",
                li: "flex gap-3 leading-relaxed text-[#2a1a12]/80 before:mt-2 before:size-2 before:shrink-0 before:rounded-full before:bg-[#e3a21a] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="text-[#b8322a]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="text-[#b8322a]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
