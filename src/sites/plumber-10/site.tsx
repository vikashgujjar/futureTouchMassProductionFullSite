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
import { faq, info, journal, links, materials, p, services, team, to, type Service } from "./data";

/*
 * Ohm & Co., the website: "The Workshop Catalogue". The landing page is a dark editorial spread; the website is the
 * studio's printed catalogue in lime-washed Fontainhas: numbered plates framed in blue azulejo tiles, a pendant that
 * sways and glows, a specimen drawer of materials, and a hand-painted tile street sign for the address.
 */

const wrap = "mx-auto max-w-[1240px] px-5 md:px-10";
const small = "font-josefin text-xs font-semibold tracking-[0.25em] uppercase";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ───────────────────────── Azulejo & lamp ───────────────────────── */

/** A blue-and-white azulejo pattern. */
function Tiles({ uid, className = "", size = 56 }: { uid: string; className?: string; size?: number }) {
  return (
    <svg aria-hidden className={className} width="100%" height="100%">
      <defs>
        <pattern id={`oc-t-${uid}`} width={size} height={size} patternUnits="userSpaceOnUse" viewBox="0 0 56 56">
          <rect width="56" height="56" fill="#f8f5ef" />
          <g fill="#1f4e9c">
            <path d="M0 0h14a14 14 0 0 1-14 14z M56 0v14a14 14 0 0 1-14-14z M0 56v-14a14 14 0 0 1 14 14z M56 56h-14a14 14 0 0 1 14-14z" />
            <path d="M28 12c4 6 4 10 0 16c-4-6-4-10 0-16z M28 44c-4-6-4-10 0-16c4 6 4 10 0 16z M12 28c6-4 10-4 16 0c-6 4-10 4-16 0z M44 28c-6 4-10 4-16 0c6-4 10-4 16 0z" />
            <circle cx="28" cy="28" r="3" fill="#f8f5ef" />
          </g>
          <path d="M0 28h6 M50 28h6 M28 0v6 M28 50v6" stroke="#1f4e9c" strokeWidth="1.5" />
          <rect width="56" height="56" fill="none" stroke="#1f4e9c" strokeOpacity="0.25" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#oc-t-${uid})`} />
    </svg>
  );
}

/** A catalogue plate: content framed by an azulejo border. */
function Plate({ children, uid, label, className = "" }: { children: ReactNode; uid: string; label?: string; className?: string }) {
  return (
    <figure className={`relative p-4 shadow-[0_24px_50px_-30px_rgb(28_26_23/0.6)] ${className}`}>
      <span className="absolute inset-0"><Tiles uid={uid} size={36} /></span>
      <div className="relative bg-[#f4efe6] p-2">{children}</div>
      {label && <figcaption className={`relative mt-3 bg-[#f4efe6] px-3 py-1.5 text-center ${small} !text-[10px] text-[#1f4e9c]`}>{label}</figcaption>}
    </figure>
  );
}

function Pendant() {
  return (
    <div aria-hidden className="oc-sway relative mx-auto w-48 origin-top">
      <svg viewBox="0 0 200 330" className="relative z-10 w-full">
        <line x1="100" y1="0" x2="100" y2="150" stroke="#1c1a17" strokeWidth="3" strokeDasharray="2 3" />
        <rect x="88" y="146" width="24" height="18" rx="3" fill="#b8893b" />
        <path d="M40 240 Q 44 170 100 162 Q 156 170 160 240 Z" fill="#b4652d" />
        <path d="M48 236 Q 54 180 100 172" fill="none" stroke="#ffd7a8" strokeOpacity="0.5" strokeWidth="3" />
        <ellipse cx="100" cy="240" rx="60" ry="10" fill="#8a4a22" />
        <circle className="oc-glow" cx="100" cy="248" r="14" fill="#ffd28c" />
      </svg>
      <span className="oc-cone absolute top-[72%] left-1/2 h-64 w-[26rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgb(255_210_140/0.55),transparent_65%)] [clip-path:polygon(38%_0,62%_0,100%_100%,0_100%)]" />
    </div>
  );
}

function Title({ kicker, children, center, light, className = "" }: { kicker: string; children: ReactNode; center?: boolean; light?: boolean; className?: string }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <p className={`sv-fade ${small} ${light ? "text-[#d99a6c]" : "text-[#1f4e9c]"}`}>{kicker}</p>
      <h2 className="sv-up mt-3 font-dm-serif text-5xl leading-[1.02] md:text-6xl">{children}</h2>
    </div>
  );
}

function Entry({ s, i }: { s: Service; i: number }) {
  return (
    <Link href={to.service(s.slug)} className={`group grid items-center gap-8 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-last" : ""}`}>
      <Plate uid={`e-${s.slug}`} label={`Plate ${s.no}`}>
        <div className="overflow-hidden"><Photo photo={s.photo} sizes="(min-width:768px) 45vw, 90vw" frameClassName="aspect-[4/3]" className="sepia-[0.2] transition duration-700 group-hover:scale-105 group-hover:sepia-0" /></div>
      </Plate>
      <div>
        <p className={`${small} text-[#b4652d]`}>No. {s.no}</p>
        <h3 className="mt-3 font-dm-serif text-4xl transition group-hover:text-[#1f4e9c] md:text-5xl">{s.name}</h3>
        <p className="mt-4 text-lg leading-relaxed text-[#1c1a17]/70">{s.line}</p>
        <p className="mt-6 border-t border-[#1c1a17]/20 pt-4 font-dm-serif text-xl italic">From {s.from}</p>
        <span className={`mt-4 inline-flex items-center gap-2 ${small} text-[#1f4e9c]`}>Read the entry <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
      </div>
    </Link>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-baseline gap-1" aria-label="Ohm & Co., home">
      <span className={`font-dm-serif text-3xl ${light ? "text-[#f4efe6]" : ""}`}>Ohm</span>
      <span className="font-dm-serif text-3xl text-[#b4652d] italic">&amp;</span>
      <span className={`font-dm-serif text-3xl ${light ? "text-[#f4efe6]" : ""}`}>Co.</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="h-2.5 overflow-hidden"><Tiles uid="hdr" size={20} /></div>
      <div className="border-b border-[#1c1a17]/15 bg-[rgb(244_239_230/calc(0.85+var(--sh)*0.13))] backdrop-blur">
        <div className={`${wrap} grid h-[76px] grid-cols-[1fr_auto_1fr] items-center gap-6`}>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.slice(0, 2).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`font-josefin text-sm font-semibold tracking-[0.15em] uppercase transition ${l.key === active ? "text-[#1f4e9c] underline decoration-[#b4652d] decoration-2 underline-offset-8" : "hover:text-[#1f4e9c]"}`}>{l.label}</Link>
            ))}
          </nav>
          <span className={`${small} !text-[10px] text-[#1c1a17]/50 lg:hidden`}>Est. 2009 · Goa</span>
          <Logo />
          <div className="flex items-center justify-end gap-7">
            <nav aria-label="Secondary" className="hidden items-center gap-7 lg:flex">
              {links.slice(2).map((l) => (
                <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`font-josefin text-sm font-semibold tracking-[0.15em] uppercase transition ${l.key === active ? "text-[#1f4e9c] underline decoration-[#b4652d] decoration-2 underline-offset-8" : "hover:text-[#1f4e9c]"}`}>{l.label}</Link>
              ))}
            </nav>
            <Menu
              id="oc-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className={`${small} !text-[11px]`}>Menu</span>}
              buttonClassName="lg:hidden rounded-full border border-[#1c1a17] px-4 py-2"
              panelClassName="bg-[#f4efe6] p-6 text-[#1c1a17]"
              top={<Logo />}
              closeClassName={`rounded-full border border-[#1c1a17] px-4 py-2 ${small}`}
              linkClassName="block border-b border-[#1c1a17]/15 py-4 font-dm-serif text-4xl transition hover:text-[#1f4e9c]"
              currentClassName="italic text-[#b4652d]"
              bottom={<a href={`mailto:${info.email}`} className="block rounded-full bg-[#1f4e9c] py-4 text-center font-josefin font-semibold tracking-widest text-white uppercase">Write to the studio</a>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1c1a17] text-[#f4efe6]">
      <div className="h-4 overflow-hidden"><Tiles uid="ftr" size={28} /></div>
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-5 max-w-sm font-dm-serif text-2xl leading-snug italic text-[#f4efe6]/85">Light, wired with the patience of a cabinetmaker.</p>
          <p className={`${small} mt-6 !text-[10px] text-[#d99a6c]`}>Electrical craftsmen · Est. 2009 · Goa</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#d99a6c]`}>Studio</p>
          <p className="mt-3 text-[#f4efe6]/75">{info.address}</p>
          <a href={`mailto:${info.email}`} className="mt-2 block text-[#f4efe6]/75 hover:text-[#f4efe6]">{info.email}</a>
          <a href={tel} className="block text-[#f4efe6]/75 hover:text-[#f4efe6]">{info.phone}</a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#d99a6c]`}>Contents</p>
          <ul className="mt-3 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f4efe6]/75 hover:text-[#d99a6c]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-[#f4efe6]/15 py-6 text-xs text-[#f4efe6]/45`}>© 2026 {info.legalName}</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#1f4e9c] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

/* ───────────────────────── Sections ───────────────────────── */

function Cover({ kicker, title, intro, photo, plate }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; plate?: string }) {
  return (
    <section className={`${wrap} pt-14 pb-16 md:pt-20`}>
      <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "mx-auto max-w-4xl text-center"}>
          <p className={`ld-fade ${small} text-[#1f4e9c]`}>{kicker}</p>
          <h1 className="ld-blur mt-5 font-dm-serif text-[clamp(3rem,7.5vw,6.6rem)] leading-[0.98]" style={d(0.08)}>{title}</h1>
          <p className={`ld-up mt-7 text-lg leading-relaxed text-[#1c1a17]/70 ${photo ? "max-w-xl" : "mx-auto max-w-2xl"}`} style={d(0.2)}>{intro}</p>
        </div>
        {photo && (
          <div className="ld-scale lg:col-span-5" style={d(0.15)}>
            <Plate uid="cover" label={plate}><Photo photo={photo} priority sizes="(min-width:1024px) 36vw, 90vw" frameClassName="aspect-[4/5]" className="sepia-[0.15]" /></Plate>
          </div>
        )}
      </div>
    </section>
  );
}

function Materials() {
  return (
    <section className="bg-[#1c1a17] py-24 text-[#f4efe6]">
      <div className={wrap}>
        <Title kicker="The specimen drawer" light>Things you touch every day.</Title>
        <p className="sv-fade mt-5 max-w-md text-[#f4efe6]/70">Should feel good in the hand and outlast the paint on the walls.</p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {materials.map(([t, b, c], i) => (
            <div key={t} className="sv-up rounded-sm border border-[#f4efe6]/15 bg-[#26231f] p-6" style={d(i * 0.08)}>
              <div aria-hidden className="grid h-28 place-items-center rounded-sm bg-[#1c1a17]">
                {i === 0 && <span className="relative h-16 w-11 rounded-md shadow-inner" style={{ background: `linear-gradient(135deg,#e8c27a,${c} 55%,#6f4f1d)` }}><span className="absolute top-2 left-1/2 h-7 w-2.5 -translate-x-1/2 rounded-full bg-[#f6dfa5] shadow" /></span>}
                {i === 1 && <span className="flex gap-2">{["#e9e1d0", c, "#3b3a38"].map((x) => <span key={x} className="h-20 w-3 rounded-full bg-[repeating-linear-gradient(45deg,rgb(0_0_0/0.25)_0_2px,transparent_2px_5px)]" style={{ backgroundColor: x }} />)}</span>}
                {i === 2 && <span className="grid size-20 place-items-center rounded-full shadow-[inset_0_-6px_10px_rgb(0_0_0/0.25)]" style={{ background: c }}><span className="size-6 rounded-full bg-[#d6cfbf]" /></span>}
                {i === 3 && <span className="flex gap-1.5">{[0, 1, 2].map((k) => <span key={k} className="size-7 rounded-full border-4 border-[#e9e1d0]" style={{ background: c }} />)}</span>}
              </div>
              <p className="mt-5 font-dm-serif text-2xl">{t}</p>
              <p className="mt-2 text-sm text-[#f4efe6]/65">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Unfolds({ steps, title = "How a commission unfolds." }: { steps: [string, string][]; title?: string }) {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="The process" center>{title}</Title>
        <ol className="mt-14 grid gap-6 md:grid-cols-4">
          {steps.map(([t, b], i) => (
            <li key={t} className="sv-up relative overflow-hidden border border-[#1c1a17]/15 bg-[#f8f5ef] p-6 pt-20" style={{ ...d(i * 0.1), marginTop: `${[2, 0, 3, 1][i]}rem` }}>
              <span className="absolute top-0 right-0 size-16"><Tiles uid={`u-${i}`} size={32} /></span>
              <span className="font-dm-serif text-6xl leading-none text-[#1f4e9c]">{["i", "ii", "iii", "iv"][i]}</span>
              <h3 className="mt-4 font-dm-serif text-2xl">{t}</h3>
              <p className="mt-2 text-[#1c1a17]/70">{b}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Craftsmen() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="The craftsmen" center>Made by the same hands.</Title>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {team.map((m, i) => (
            <figure key={m.n} className="sv-up text-center" style={d(i * 0.08)}>
              <div className="mx-auto w-56 overflow-hidden rounded-[50%] border-[6px] border-[#f8f5ef] shadow-[0_0_0_2px_#1f4e9c]">
                <Photo photo={p.team[i]} alt={`Portrait of ${m.n}`} sizes="224px" frameClassName="aspect-[4/5]" className="sepia-[0.3]" />
              </div>
              <figcaption className="mt-5"><p className="font-dm-serif text-2xl">{m.n}</p><p className={`${small} mt-1 !text-[10px] text-[#b4652d]`}>{m.r}</p></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journal() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <Title kicker="From the journal">Notes from the workshop.</Title>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {journal.map(([k, t, r], i) => (
            <article key={t} className="sv-up border-t-4 border-[#1f4e9c] bg-[#f8f5ef] p-7" style={d(i * 0.08)}>
              <p className={`${small} !text-[10px] text-[#b4652d]`}>{k}</p>
              <h3 className="mt-4 font-dm-serif text-2xl leading-snug">{t}</h3>
              <p className={`${small} mt-6 !text-[10px] text-[#1c1a17]/45`}>{r}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Letter({ preset }: { preset?: string }) {
  return (
    <section id="commission" className="relative py-24">
      <span className="absolute inset-0 opacity-25"><Tiles uid="letter" size={72} /></span>
      <div className={`${wrap} relative`}>
        <div className="mx-auto max-w-3xl bg-[#fbf8f2] p-8 shadow-[0_30px_70px_-40px_rgb(28_26_23/0.7)] md:p-14">
          <p className={`${small} text-[#1f4e9c]`}>Begin a commission</p>
          <h2 className="mt-4 font-dm-serif text-5xl leading-none">Dear Ohm <span className="text-[#b4652d] italic">&amp;</span> Co.,</h2>
          <p className="mt-5 text-[#1c1a17]/70">Tell us about the house, the room or the lamp. Anselm or Lina will reply personally within a week.</p>
          <div className="mt-8">
            <ContactForm
              fields={[
                { name: "name", label: "Your name", type: "text", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true, half: true },
                { name: "place", label: "Town / city", type: "text", required: true, half: true },
                { name: "kind", label: "Commission", type: "select", options: [...services.map((s) => s.name), "Something else"], defaultValue: preset, required: true, half: true },
                { name: "letter", label: "Tell us about the house", type: "textarea", rows: 5 },
              ]}
              submitLabel="Send letter"
              successTitle="Thank you for writing."
              successMessage="Anselm or Lina will reply personally within a week."
              inputClassName="w-full border-0 border-b border-[#1c1a17]/30 bg-transparent px-0 py-3 font-dm-serif text-xl outline-none focus:border-[#1f4e9c]"
              labelClassName={`${small} !text-[10px] text-[#1c1a17]/55`}
              buttonClassName="mt-4 rounded-full bg-[#1f4e9c] px-10 py-4 font-josefin font-semibold tracking-[0.2em] text-white uppercase transition hover:bg-[#b4652d]"
              successClassName="py-12 text-center font-dm-serif text-4xl italic"
            />
          </div>
          <p className="mt-8 text-right font-dm-serif text-xl italic text-[#1c1a17]/60">With warm regards,</p>
        </div>
      </div>
    </section>
  );
}

function StreetSign() {
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative overflow-hidden rounded-sm border-[6px] border-[#1f4e9c] shadow-xl">
        <div className="grid grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => <div key={i} className="aspect-square border border-[#1f4e9c]/30 bg-[#f8f5ef]" />)}
        </div>
        <div className="absolute inset-0 grid place-items-center p-6 text-center text-[#1f4e9c]">
          <div>
            <p className="font-dm-serif text-4xl italic md:text-5xl">Rua de Ourém</p>
            <p className={`${small} mt-2`}>Fontainhas · Panaji</p>
            <p className="mt-3 font-dm-serif text-2xl">Nº 212</p>
          </div>
        </div>
      </div>
      <p className={`${small} mt-4 text-center !text-[10px] text-[#1c1a17]/50`}>Look for the blue door beside the tile sign</p>
    </div>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-10 pb-16 md:pt-14`}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className={`ld-fade ${small} text-[#1f4e9c]`}>Catalogue Nº 17 · Lighting &amp; electrical craftsmen</p>
            <h1 className="mt-6 font-dm-serif text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.92]">
              <span className="ld-blur block">Light,</span>
              <span className="ld-blur block" style={d(0.1)}>made by hand</span>
              <span className="ld-blur block italic text-[#b4652d]" style={d(0.2)}>in Goa.</span>
            </h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#1c1a17]/70" style={d(0.3)}>Heritage rewiring that never chases a wall, bespoke pendants turned in our Fontainhas workshop, and panels dressed like the inside of a watch.</p>
            <div className="ld-up mt-8 flex flex-wrap gap-3" style={d(0.4)}>
              <Link href="#commission" className="rounded-full bg-[#1f4e9c] px-8 py-4 font-josefin font-semibold tracking-[0.2em] text-white uppercase transition hover:bg-[#b4652d]">Begin a commission</Link>
              <Link href={to.services} className="rounded-full border border-[#1c1a17] px-8 py-4 font-josefin font-semibold tracking-[0.2em] uppercase transition hover:bg-[#1c1a17] hover:text-[#f4efe6]">The catalogue</Link>
            </div>
          </div>
          <div className="ld-fade relative lg:col-span-5" style={d(0.2)}>
            <div className="relative h-[460px] overflow-hidden">
              <span className="absolute inset-x-6 top-0 bottom-0"><Tiles uid="hero" size={64} /></span>
              <span className="absolute inset-x-10 top-4 bottom-4 bg-[#1c1a17]" />
              <div className="relative pt-4"><Pendant /></div>
              <p className={`absolute inset-x-0 bottom-8 text-center ${small} !text-[10px] text-[#f4efe6]/70`}>Plate II · Spun copper pendant</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className={wrap}>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <Title kicker="The catalogue">Five disciplines.</Title>
            <Link href={to.services} className={`sv-fade inline-flex items-center gap-2 ${small} text-[#1f4e9c]`}>All entries <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="sv-kids space-y-20">{services.slice(0, 3).map((s, i) => <Entry key={s.slug} s={s} i={i} />)}</div>
        </div>
      </section>

      <Materials />
      <Unfolds steps={services[0].steps} />

      <section className="py-16">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <Plate uid="quote"><Photo photo={p.hero} sizes="(min-width:768px) 45vw, 90vw" frameClassName="aspect-[4/3]" /></Plate>
          <blockquote className="sv-up">
            <p className="font-dm-serif text-4xl leading-tight italic md:text-5xl">“A switch should outlast the house that holds it.”</p>
            <footer className={`${small} mt-6 text-[#b4652d]`}>— Anselm D&apos;Souza, founder</footer>
          </blockquote>
        </div>
      </section>

      <Journal />
      <Letter />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The studio · Est. 2009" title={<>A workshop in <span className="italic text-[#b4652d]">Fontainhas.</span></>} intro="Anselm D'Souza trained as an electrician and a cabinetmaker, and could never decide between them. Ohm & Co. is both: a small studio in Panaji's Latin quarter that rewires old Goan houses with care, and turns the lamps that light them." photo={p.tall} plate="Plate VI · The tool box" />
      <section className="pb-16">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          {[["17", "Years of commissions"], ["140", "Years: our oldest house"], ["2", "Craftsmen per house, start to finish"]].map(([n, l], i) => (
            <div key={l} className="sv-up border-t-4 border-[#1f4e9c] bg-[#f8f5ef] p-8 text-center" style={d(i * 0.08)}>
              <p className="font-dm-serif text-6xl text-[#1f4e9c]">{n}</p>
              <p className={`${small} mt-3 !text-[10px] text-[#1c1a17]/60`}>{l}</p>
            </div>
          ))}
        </div>
      </section>
      <Craftsmen />
      <Materials />
      <Unfolds steps={services[0].steps} />
      <Letter />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Catalogue Nº 17" title={<>The <span className="italic text-[#b4652d]">catalogue.</span></>} intro="Five disciplines, each drawn, made and fitted by the studio. Prices are where a typical commission begins; every house is quoted after a visit." />
      <section className="pb-16">
        <div className={`${wrap} sv-kids space-y-24`}>{services.map((s, i) => <Entry key={s.slug} s={s} i={i} />)}</div>
      </section>
      <Materials />
      <Letter />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <Page current="service">
      <Cover kicker={`Catalogue entry Nº ${s.no}`} title={s.name} intro={s.lead} photo={s.photo} plate={`Plate ${s.no}`} />
      <section className="pb-16">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className={`${small} mb-8 !text-[10px] text-[#1c1a17]/50`}><Link href={to.services} className="hover:text-[#1f4e9c]">Catalogue</Link> / Nº {s.no}</nav>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="sv-up border border-[#1c1a17]/15 bg-[#f8f5ef] p-8">
              <p className={`${small} text-[#1f4e9c]`}>Specimen card</p>
              <dl className="mt-6">
                {s.specimen.map(([k, v]) => (
                  <div key={k} className="flex items-baseline gap-3 border-b border-dotted border-[#1c1a17]/30 py-3">
                    <dt className={`${small} !text-[10px] text-[#1c1a17]/55`}>{k}</dt>
                    <span aria-hidden className="flex-1" />
                    <dd className="text-right font-dm-serif text-xl">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 font-dm-serif text-2xl italic text-[#b4652d]">From {s.from}</p>
            </div>
            <div className="sv-up relative overflow-hidden p-8 text-[#f4efe6]">
              <span className="absolute inset-0 bg-[#1f4e9c]" />
              <span className="absolute inset-0 opacity-15"><Tiles uid="notes" size={48} /></span>
              <div className="relative">
                <p className={`${small} text-[#f4efe6]/80`}>Workshop notes</p>
                <ul className="mt-6 space-y-4">{s.notes.map((n) => <li key={n} className="flex gap-3 font-dm-serif text-xl"><span className="text-[#d99a6c]">✦</span>{n}</li>)}</ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Unfolds steps={s.steps} title="How this commission unfolds." />
      <section className="py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
          <Title kicker="Questions" className="lg:col-span-4">Often asked.</Title>
          <Faq name={`oc-${s.slug}`} items={s.faq} className="border-t border-[#1c1a17]/20 lg:col-span-8" itemClassName="border-b border-[#1c1a17]/20" summaryClassName="py-5 font-dm-serif text-2xl" answerClassName="pb-5 text-lg text-[#1c1a17]/70" icon={<Plus className="size-5 text-[#b4652d]" />} />
        </div>
      </section>
      <section className="py-16">
        <div className={wrap}>
          <p className={`sv-fade ${small} text-[#1f4e9c]`}>Elsewhere in the catalogue</p>
          <div className="sv-kids mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.filter((o) => o.slug !== slug).map((o) => (
              <Link key={o.slug} href={to.service(o.slug)} className="group block">
                <Plate uid={`o-${o.slug}`} label={`Plate ${o.no}`}><Photo photo={o.photo} sizes="(min-width:1024px) 22vw, 90vw" frameClassName="aspect-square" className="sepia-[0.2] transition duration-700 group-hover:sepia-0" /></Plate>
                <p className="mt-3 font-dm-serif text-2xl transition group-hover:text-[#1f4e9c]">{o.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Letter preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Visit the studio" title={<>Rua de Ourém, <span className="italic text-[#b4652d]">Fontainhas.</span></>} intro="The studio and workshop sit in a lime-washed house in Panaji's Latin quarter. Visits are by appointment, so we can switch the lamps on for you." />
      <section className="pb-16">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
          <div className="sv-up"><StreetSign /></div>
          <div className="space-y-6">
            {[["The studio", info.address, "https://maps.google.com/?q=Rua+de+Ourem+Fontainhas+Panaji"], ["Write", info.email, `mailto:${info.email}`], ["Telephone", info.phone, tel]].map(([k, v, href]) => (
              <a key={k} href={href} className="group sv-up block border-b border-[#1c1a17]/20 pb-5">
                <p className={`${small} !text-[10px] text-[#1f4e9c]`}>{k}</p>
                <p className="mt-2 font-dm-serif text-2xl break-words transition group-hover:text-[#b4652d]">{v}</p>
              </a>
            ))}
            {info.hours.map(([k, v]) => <p key={k} className="text-[#1c1a17]/70"><span className="font-semibold text-[#1c1a17]">{k}:</span> {v}</p>)}
          </div>
        </div>
      </section>
      <Letter />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="Questions" title={<>Before you <span className="italic text-[#b4652d]">write.</span></>} intro="What clients usually ask about commissions, old houses and our fixtures." />
      <section className="pb-12">
        <div className={`${wrap} mx-auto max-w-4xl space-y-14`}>
          {Object.entries(faq).map(([k, items], i) => (
            <div key={k}>
              <h2 className="sv-up flex items-baseline gap-4 font-dm-serif text-4xl"><span className="text-2xl text-[#1f4e9c] italic">{["i", "ii", "iii"][i]}.</span>{k}</h2>
              <Faq name="oc-faq" items={items} className="mt-4 border-t border-[#1c1a17]/20" itemClassName="border-b border-[#1c1a17]/20" summaryClassName="py-5 font-dm-serif text-2xl" answerClassName="pb-5 text-lg text-[#1c1a17]/70" icon={<Plus className="size-5 text-[#b4652d]" />} />
            </div>
          ))}
        </div>
      </section>
      <Letter />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles your letters, commissions, payments and personal information.`} />
      <section className={`${wrap} pb-24`}>
        <div className="bg-[#fbf8f2] p-6 shadow-[0_30px_70px_-50px_rgb(28_26_23/0.6)] md:p-14">
          <LegalArticle
            sections={sections}
            c={{
              toc: "border-t-4 border-[#1f4e9c] bg-[#f4efe6] p-5",
              tocTitle: `${small} text-[#1f4e9c]`,
              tocLink: "text-sm text-[#1c1a17]/70 hover:text-[#1f4e9c] [&>span]:font-dm-serif [&>span]:italic [&>span]:text-[#b4652d]",
              section: "border-t border-[#1c1a17]/15 py-8 first:border-0 first:pt-0",
              h2: "font-dm-serif text-3xl",
              num: "mr-3 italic text-[#b4652d]",
              p: "mt-4 leading-relaxed text-[#1c1a17]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#1c1a17]/75 before:text-[#1f4e9c] before:content-['✦']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#b4652d]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#b4652d]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
