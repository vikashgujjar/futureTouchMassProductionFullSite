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
import { faq, founder, info, links, p, services, to, type Service } from "./data";

/*
 * Noor Couture, the website: "The Pattern". The landing page is a fashion-magazine cover; the website is the cutting
 * table behind it. Pages sit on tissue pattern paper: every couture line is a hand-drafted pattern piece, with grain
 * arrows, notches and a pair of shears cutting along the dashed line. A tailor's tape measures the way down the page,
 * fabrics are pinned swatches, and prices hang on garment tags. Ivory, ink, kraft and garnet.
 */

const wrap = "mx-auto max-w-[1300px] px-5 md:px-10";
const serif = "font-fraunces";
const small = "font-hanken text-[10.5px] font-semibold tracking-[0.3em] uppercase";
const garnet = "#7b1e2b";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const paper = "bg-[#ead9bd] bg-[linear-gradient(rgb(22_20_18/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(22_20_18/0.06)_1px,transparent_1px)] bg-[size:24px_24px]";

/* ───────────────────────── Atelier pieces ───────────────────────── */

const BODICE = "M70 50 C110 40 140 36 168 30 C178 62 206 80 246 86 L262 92 C252 150 250 210 262 290 C238 300 200 306 170 306 L84 306 C72 230 66 140 70 50Z";

/** A hand-drafted pattern piece, with shears cutting along the line. */
function Pattern({ s, className = "" }: { s: Service; className?: string }) {
  return (
    <svg viewBox="0 0 330 360" className={className} role="img" aria-label={`Pattern piece for ${s.name}`}>
      <path d={BODICE} fill="#f6efe2" stroke="#161412" strokeWidth="1.5" strokeDasharray="7 6" />
      <path d={BODICE} fill="none" stroke={garnet} strokeWidth="1" transform="translate(16 18) scale(.9)" opacity=".6" />
      <path d="M160 110 V260 M152 122 L160 108 L168 122 M152 248 L160 262 L168 248" fill="none" stroke="#161412" strokeWidth="1.4" />
      {[[70, 140], [262, 190], [120, 306], [205, 306]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 6} ${y - 6} L${x} ${y} L${x + 6} ${y - 6}`} fill="none" stroke="#161412" strokeWidth="1.5" />)}
      <text x="160" y="170" textAnchor="middle" className="font-fraunces text-[19px] italic" fill="#161412">{s.look}</text>
      <text x="160" y="192" textAnchor="middle" className="font-hanken text-[9px] font-semibold tracking-[0.25em]" fill="#161412" fillOpacity=".6">NOOR · {s.cut.toUpperCase()}</text>
      <text x="160" y="226" textAnchor="middle" className="font-hanken text-[8.5px] tracking-[0.2em]" fill={garnet}>GRAIN LINE</text>
      <g className="nc-shears" style={{ offsetPath: `path("${BODICE}")` } as CSSProperties}>
        <g transform="rotate(90) translate(-14 -10)">
          <circle cx="6" cy="6" r="5" fill="none" stroke="#161412" strokeWidth="2" />
          <circle cx="6" cy="16" r="5" fill="none" stroke="#161412" strokeWidth="2" />
          <path d="M10 8 L28 13 M10 14 L28 9" stroke="#8a8f96" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

/** A tailor's tape, sliding as you scroll. */
function Tape({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`overflow-clip border-y border-[#161412]/20 bg-[#f2d36b] ${className}`}>
      <div className="nc-tape flex w-max">
        {Array.from({ length: 160 }, (_, i) => (
          <span key={i} className="relative block h-9 w-[14px] shrink-0">
            <span className={`absolute top-0 left-0 w-px bg-[#161412] ${i % 10 === 0 ? "h-5" : i % 5 === 0 ? "h-3.5" : "h-2"}`} />
            {i % 10 === 0 && <span className="absolute bottom-1 left-0.5 font-hanken text-[9px] font-bold">{i}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Fabric swatches pinned to the board. */
function Swatches({ s }: { s: Service }) {
  return (
    <ul className="sv-kids grid grid-cols-2 gap-5 sm:grid-cols-4">
      {s.fabrics.map(([f, c, hex], i) => (
        <li key={f + c} className={`relative bg-white p-2.5 pb-4 shadow-[0_14px_30px_-18px_rgb(22_20_18/0.5)] ${["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"][i]}`}>
          <span aria-hidden className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#e66a7a,#7b1e2b)] shadow" />
          <span className="block aspect-square [clip-path:polygon(0_4%,6%_0,12%_4%,18%_0,24%_4%,30%_0,36%_4%,42%_0,48%_4%,54%_0,60%_4%,66%_0,72%_4%,78%_0,84%_4%,90%_0,96%_4%,100%_0,100%_100%,0_100%)]" style={{ background: `linear-gradient(135deg, ${hex}, color-mix(in oklab, ${hex} 75%, black))` }} />
          <span className={`${serif} mt-3 block text-lg italic`}>{f}</span>
          <span className="text-sm text-[#161412]/60">{c}</span>
        </li>
      ))}
    </ul>
  );
}

/** A garment tag on a string. */
function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`relative inline-flex items-center gap-3 bg-[#161412] py-2.5 pr-5 pl-8 text-[#f6f1e7] [clip-path:polygon(14px_0,100%_0,100%_100%,14px_100%,0_50%)] ${className}`}>
      <span aria-hidden className="absolute top-1/2 left-3.5 size-2 -translate-y-1/2 rounded-full bg-[#f6f1e7]" />
      {children}
    </span>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="group flex items-baseline gap-2" aria-label="Noor Couture, home">
      <span className={`${serif} text-[30px] leading-none tracking-[0.18em] ${light ? "text-[#f6f1e7]" : ""}`}>NOOR</span>
      <span className={`${serif} text-sm italic ${light ? "text-[#e3c69a]" : "text-[#7b1e2b]"}`}>couture</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="bg-[rgb(246_241_231/calc(0.78+var(--sh)*0.2))] backdrop-blur-xl">
        <div className={`${wrap} flex h-[80px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`${small} relative py-2 transition ${l.key === active ? "text-[#7b1e2b]" : "text-[#161412]/65 hover:text-[#161412]"}`}>
                {l.label}{l.key === active && <span aria-hidden className="absolute -bottom-0.5 left-0 w-full border-b border-dashed border-[#7b1e2b]" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#fitting`} className={`hidden sm:inline-flex ${small} items-center gap-2 border border-[#161412] px-5 py-3 transition hover:bg-[#161412] hover:text-[#f6f1e7]`}>Book a fitting</Link>
            <Menu
              id="nc-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span className="flex flex-col gap-[5px]"><i className="block h-px w-6 bg-[#f6f1e7]" /><i className="block h-px w-6 border-t border-dashed border-[#f6f1e7]" /></span>}
              buttonClassName="lg:hidden grid size-12 place-items-center bg-[#161412]"
              panelClassName="bg-[#f6f1e7] p-6 text-[#161412]"
              top={<Logo />}
              closeClassName="border border-[#161412] px-5 py-3 text-xs font-semibold tracking-[0.3em] uppercase"
              linkClassName="block border-b border-dashed border-[#161412]/25 py-4 font-fraunces text-5xl italic transition hover:text-[#7b1e2b]"
              currentClassName="text-[#7b1e2b]"
              bottom={<a href={tel} className="block bg-[#161412] py-4 text-center text-sm tracking-[0.2em] text-[#f6f1e7]">{info.phone}</a>}
            />
          </div>
        </div>
      </div>
      <div aria-hidden className="h-px border-b border-dashed border-[#161412]/[calc(0.15+var(--sh)*0.3)]" />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#161412] text-[#f6f1e7]">
      <Tape />
      <div className={`${wrap} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo light />
          <p className={`${serif} mt-8 text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] italic`}>Fewer pieces.<br />Longer lives.</p>
        </div>
        <div className="md:col-span-4">
          <p className={`${small} text-[#e3c69a]`}>The salon</p>
          <p className="mt-4 text-[#f6f1e7]/75">{info.address}</p>
          <a href={tel} className="mt-3 block text-[#f6f1e7]/75 hover:text-[#e3c69a]">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-[#f6f1e7]/75 hover:text-[#e3c69a]">{info.email}</a>
          <p className="mt-3 text-[#f6f1e7]/55">Tuesday – Sunday · 11 am – 7 pm</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className={`${small} text-[#e3c69a]`}>Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#f6f1e7]/70 transition hover:text-[#e3c69a]">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={`${wrap} border-t border-dashed border-[#f6f1e7]/20 py-6 text-xs text-[#f6f1e7]/45`}>© 2026 {info.legalName} · Lodhi Colony, New Delhi</p>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-[#161412] focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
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
      <p className={`${small} ${light ? "text-[#e3c69a]" : "text-[#7b1e2b]"} flex items-center gap-3 ${center ? "justify-center" : ""}`}><span className="w-10 border-t border-dashed border-current" />{kicker}</p>
      <h2 className={`${serif} mt-4 text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1] ${light ? "text-[#f6f1e7]" : ""}`}>{children}</h2>
    </div>
  );
}

function Cover({ kicker, title, intro, photo, children }: { kicker: string; title: ReactNode; intro: string; photo?: Service["photo"]; children?: ReactNode }) {
  return (
    <section className={`${wrap} pt-12 pb-16 md:pt-16`}>
      <div className={`grid items-center gap-14 ${photo ? "lg:grid-cols-12" : ""}`}>
        <div className={photo ? "lg:col-span-7" : "max-w-4xl"}>
          <p className={`ld-fade ${small} text-[#7b1e2b]`}>{kicker}</p>
          <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3rem,7.4vw,6.6rem)] leading-[0.98] break-words`} style={d(0.08)}>{title}</h1>
          <p className="ld-up mt-7 max-w-xl text-lg leading-relaxed text-[#161412]/70" style={d(0.2)}>{intro}</p>
          {children}
        </div>
        {photo && (
          <div className="ld-scale relative lg:col-span-5" style={d(0.12)}>
            <div className={`${paper} p-3 shadow-[0_30px_60px_-40px_rgb(22_20_18/0.6)]`}><Photo photo={photo} priority sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5]" /></div>
            <span aria-hidden className="absolute -top-3 left-8 size-5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#e66a7a,#7b1e2b)] shadow" />
            <span aria-hidden className="absolute -top-3 right-8 size-5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#e66a7a,#7b1e2b)] shadow" />
          </div>
        )}
      </div>
    </section>
  );
}

function Lines({ list = services }: { list?: Service[] }) {
  return (
    <div className="sv-kids grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <Link key={s.slug} href={to.service(s.slug)} className={`group block ${i % 3 === 1 ? "lg:mt-14" : ""}`}>
          <div className={`relative ${paper} p-3`}>
            <Photo photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 90vw" frameClassName="aspect-[3/4]" className="transition duration-700 group-hover:scale-[1.03]" />
            <Tag className="absolute -right-3 bottom-8 text-sm"><span className={`${serif} italic`}>{s.look}</span><span className="text-[#f6f1e7]/60">·</span>{s.from}</Tag>
          </div>
          <div className="mt-5 flex items-start justify-between gap-4 border-b border-dashed border-[#161412]/30 pb-5">
            <span><span className={`${serif} block text-3xl`}>{s.name}</span><span className="mt-1 block text-[#161412]/65">{s.line}</span></span>
            <ArrowRight className="mt-2 size-5 shrink-0 text-[#7b1e2b] transition group-hover:translate-x-1" aria-hidden />
          </div>
        </Link>
      ))}
    </div>
  );
}

function Fitting({ preset }: { preset?: string }) {
  return (
    <section id="fitting" className="scroll-mt-28 bg-[#161412] text-[#f6f1e7]">
      <div className={`${wrap} grid gap-14 py-20 md:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Heading kicker="By appointment" light>A fitting, with tea.</Heading>
          <p className="sv-up mt-6 max-w-md text-lg leading-relaxed text-[#f6f1e7]/70">Private fittings at our Lodhi Colony salon, or at home in Delhi NCR. Bridal consultations last two hours; the first consultation is complimentary.</p>
          <div className={`sv-up mt-10 max-w-xs ${paper} p-4 text-[#161412]`}><Pattern s={services[0]} className="h-auto w-full" /></div>
        </div>
        <div className="sv-up lg:col-span-7">
          <div className="relative bg-[#f6f1e7] p-6 text-[#161412] md:p-10">
            <span aria-hidden className="absolute inset-2 border border-dashed border-[#161412]/25" />
            <div className="relative">
              <p className={`${serif} text-3xl italic`}>Request a fitting</p>
              <div className="mt-6">
                <ContactForm
                  fields={[
                    { name: "name", label: "Name", type: "text", required: true, half: true },
                    { name: "phone", label: "Phone", type: "tel", required: true, half: true },
                    { name: "email", label: "Email", type: "email", required: true },
                    { name: "occasion", label: "Occasion", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                    { name: "event", label: "Event date", type: "date", half: true },
                    { name: "where", label: "Where", type: "select", options: ["Lodhi Colony salon", "At home, Delhi NCR", "Video call (abroad)"], half: true },
                    { name: "date", label: "Preferred fitting date", type: "date", half: true },
                    { name: "message", label: "References or notes", type: "textarea", rows: 3 },
                  ]}
                  submitLabel="Request appointment"
                  successTitle="Thank you."
                  successMessage="Our client advisor will confirm your fitting within the day."
                  labelClassName="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[#161412]/55"
                  inputClassName="mt-1.5 w-full border-0 border-b border-dashed border-[#161412]/40 bg-transparent px-0 py-3 outline-none transition focus:border-solid focus:border-[#7b1e2b]"
                  buttonClassName="flex w-full items-center justify-center gap-2 bg-[#7b1e2b] px-6 py-4 text-xs font-semibold tracking-[0.3em] text-[#f6f1e7] uppercase transition hover:bg-[#5c1520]"
                  successClassName="p-8 text-center [&_h3]:font-fraunces [&_h3]:text-4xl [&_h3]:italic"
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
      className="border-t border-dashed border-[#161412]/35"
      itemClassName="border-b border-dashed border-[#161412]/35"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-6 font-fraunces text-2xl"
      answerClassName="pb-6 leading-relaxed text-[#161412]/70"
      icon={<Plus className="size-5 shrink-0 text-[#7b1e2b] transition group-open:rotate-45" aria-hidden />}
    />
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className={`${wrap} pt-12 pb-20 md:pt-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={`ld-fade ${small} text-[#7b1e2b]`}>Couture atelier · Lodhi Colony · New Delhi</p>
            <h1 className={`ld-blur ${serif} mt-5 text-[clamp(3.4rem,8.4vw,7.4rem)] leading-[0.95]`} style={d(0.08)}>Cut for you,<br /><span className="italic text-[#7b1e2b]">by hand.</span></h1>
            <p className="ld-up mt-7 max-w-lg text-lg leading-relaxed text-[#161412]/70" style={d(0.2)}>Every Noor piece passes through eleven pairs of hands, from pattern master to finisher, before it reaches yours. We make fewer than four hundred garments a year.</p>
            <div className="ld-up mt-9 flex flex-wrap items-center gap-6" style={d(0.3)}>
              <Link href={`${to.contact}#fitting`} className={`${small} inline-flex items-center gap-3 bg-[#7b1e2b] px-7 py-4 text-[#f6f1e7] transition hover:bg-[#5c1520]`}>Book a fitting <ArrowRight className="size-4" aria-hidden /></Link>
              <Link href={to.services} className={`${small} border-b border-dashed border-[#161412] pb-1`}>The couture</Link>
            </div>
          </div>
          <div className="ld-scale relative lg:col-span-6" style={d(0.15)}>
            <div className="grid grid-cols-5 items-end gap-4">
              <div className={`col-span-3 ${paper} p-3`}><Photo photo={p.hero} priority sizes="(min-width:1024px) 28vw, 55vw" frameClassName="aspect-[3/4]" /></div>
              <div className={`col-span-2 ${paper} p-2`}><Pattern s={services[1]} className="h-auto w-full" /></div>
            </div>
          </div>
        </div>
      </section>

      <Tape />

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6"><Heading kicker="Winter 2026 · 31 looks">The couture.</Heading><Link href={to.services} className={`sv-up ${small} border-b border-dashed border-[#161412] pb-1`}>All five lines</Link></div>
          <div className="mt-14"><Lines list={services.slice(0, 3)} /></div>
        </div>
      </section>

      <section className={`${paper} py-20 md:py-28`}>
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="On the cutting table">Drafted, never printed.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#161412]/75">Our master cutter drafts every pattern by hand from your measurements, then cuts a muslin toile before a single metre of silk. That&apos;s why a Noor piece fits like it knows you.</p>
            <ul className="sv-kids mt-8 space-y-3">{["Pattern drafted by hand", "Muslin toile, fitted first", "Embroidery by karigars in Delhi & Lucknow", "Three fittings for bridal"].map((x) => <li key={x} className="flex items-center gap-3 text-lg"><span aria-hidden className="w-6 border-t border-dashed border-[#7b1e2b]" />{x}</li>)}</ul>
          </div>
          <div className="sv-up lg:col-span-7"><div className="mx-auto max-w-md bg-[#f6efe2]/60 p-4"><Pattern s={services[0]} className="h-auto w-full" /></div></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="sv-up lg:col-span-5"><div className={`${paper} p-3`}><Photo photo={founder.photo} sizes="(min-width:1024px) 38vw, 90vw" frameClassName="aspect-[4/5]" /></div></div>
          <div className="lg:col-span-7">
            <p className={`sv-up ${small} text-[#7b1e2b]`}>From the founder</p>
            <blockquote className={`sv-up ${serif} mt-6 text-[clamp(1.9rem,3.4vw,3rem)] leading-snug`}>&ldquo;We make fewer than four hundred garments a year, and we know each one by name.&rdquo;</blockquote>
            <p className="sv-up mt-6 text-[#161412]/60">{founder.n}, {founder.r.toLowerCase()}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#efe6d6] py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The fabric board" center>Pinned for winter.</Heading>
          <div className="mt-14"><Swatches s={services[2]} /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="And by request">Two more lines.</Heading>
          <div className="mt-14"><Lines list={services.slice(3)} /></div>
        </div>
      </section>

      <Fitting />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Cover kicker="The atelier" title={<>Eleven pairs <span className="italic text-[#7b1e2b]">of hands.</span></>} intro="Noor Siddiqui opened the atelier in Lodhi Colony Market with two karigars and a cutting table. Today a small team drafts, cuts, embroiders and finishes fewer than four hundred garments a year, each known by name." photo={founder.photo} />
      <Tape />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="From pattern to parcel">The hands.</Heading>
          <ol className="sv-kids mt-12 grid gap-px bg-[#161412]/15 sm:grid-cols-2 lg:grid-cols-4">
            {[["Pattern master", "Drafts every pattern by hand, from your measurements."], ["Cutter", "Lays and cuts the muslin toile, then the silk."], ["Karigars", "Zardozi and beading in Delhi, chikankari in Lucknow."], ["Finisher", "Hems, presses, boxes, and checks every seam."]].map(([t, x], i) => (
              <li key={t} className="bg-[#f6f1e7] p-7"><span className={`${serif} text-5xl italic text-[#7b1e2b]`}>0{i + 1}</span><p className={`${serif} mt-4 text-2xl`}>{t}</p><p className="mt-2 text-[#161412]/70">{x}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className={`${paper} py-20 md:py-28`}>
        <div className={wrap}>
          <Heading kicker="In the atelier">Around the table.</Heading>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[p.team[0], p.about, p.s.jewelry, p.gallery[2]].map((ph, i) => (
              <div key={ph.src} className={`sv-up bg-[#f6f1e7] p-2 ${["-rotate-1", "rotate-1 md:mt-10", "rotate-2", "-rotate-2 md:mt-10"][i]}`}><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" frameClassName="aspect-[3/4]" /></div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Heading kicker="What we believe">Fewer pieces. Longer lives.</Heading>
            <p className="sv-up mt-6 text-lg leading-relaxed text-[#161412]/70">We design to be re-worn, re-styled and handed down. Every made-to-order piece includes a free alteration in its first month, and we&apos;ll rework Noor pieces for years after.</p>
          </div>
          <div className="lg:col-span-6"><Swatches s={services[0]} /></div>
        </div>
      </section>
      <Fitting />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Cover kicker="Couture" title={<>Five lines, <span className="italic text-[#7b1e2b]">one cutting table.</span></>} intro="Bridal, evening, festive, trousseau and fully bespoke. Every piece is made to order in our Lodhi Colony atelier, with prices confirmed before fabric is cut." />
      <section className={`${wrap} pb-24`}><Lines /></section>
      <Tape />
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="How long it takes" center>Weeks, not days.</Heading>
          <dl className="sv-kids mt-14 grid gap-px bg-[#161412]/15 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((s) => <div key={s.slug} className="bg-[#f6f1e7] p-6"><dt className={`${serif} text-xl`}>{s.name}</dt><dd className="mt-2 text-[#161412]/65">{s.weeks}</dd><dd className="mt-1 font-semibold text-[#7b1e2b]">{s.from}</dd></div>)}
          </dl>
        </div>
      </section>
      <Fitting />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Cover kicker={`${s.look} · ${s.weeks}`} title={s.name} intro={s.lead} photo={s.photo}>
        <div className="ld-up mt-9 flex flex-wrap items-center gap-6" style={d(0.3)}>
          <Tag className="text-base">{s.from}</Tag>
          <Link href={`${to.contact}#fitting`} className={`${small} border-b border-dashed border-[#161412] pb-1`}>Book a consultation</Link>
        </div>
      </Cover>
      <Tape />
      <section className={`${paper} py-20 md:py-28`}>
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Heading kicker="The pattern">{s.cut}.</Heading>
            <ol className="sv-kids mt-10 space-y-5">
              {s.steps.map(([t, x], i) => <li key={t} className="flex gap-5"><span className={`${serif} w-8 shrink-0 text-3xl italic text-[#7b1e2b]`}>{i + 1}</span><span><span className={`${serif} block text-2xl`}>{t}</span><span className="text-[#161412]/70">{x}</span></span></li>)}
            </ol>
          </div>
          <div className="sv-up lg:col-span-7"><div className="mx-auto max-w-md bg-[#f6efe2]/60 p-4"><Pattern s={s} className="h-auto w-full" /></div></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="The fabric board" center>Pinned for this line.</Heading>
          <div className="mt-14"><Swatches s={s} /></div>
        </div>
      </section>
      <section className="bg-[#efe6d6] py-20 md:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4"><Heading kicker="Questions">Asked at fittings.</Heading></div>
          <div className="lg:col-span-8"><Questions name={`nc-${s.slug}`} items={s.faq} /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <Heading kicker="Also on the table">Other lines.</Heading>
          <div className="mt-14"><Lines list={others.slice(0, 3)} /></div>
        </div>
      </section>
      <Fitting preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Cover kicker="Appointments" title={<>Lodhi Colony <span className="italic text-[#7b1e2b]">Market.</span></>} intro="The salon is upstairs at 18 Lodhi Colony Market. Walk-ins are welcome for ready pieces; fittings and consultations are by appointment, in the salon, at home in Delhi NCR, or by video from abroad." photo={p.gallery[2]} />
      <section className={`${wrap} pb-20`}>
        <div className="sv-kids grid gap-px bg-[#161412]/15 md:grid-cols-3">
          <div className="bg-[#f6f1e7] p-8"><p className={`${small} text-[#7b1e2b]`}>The salon</p><p className={`${serif} mt-4 text-2xl`}>{info.address}</p></div>
          <div className="bg-[#161412] p-8 text-[#f6f1e7]"><p className={`${small} text-[#e3c69a]`}>Client advisor</p><a href={tel} className={`${serif} mt-4 block text-3xl`}>{info.phone}</a><a href={`mailto:${info.email}`} className="mt-2 block break-all text-[#f6f1e7]/75">{info.email}</a></div>
          <div className="bg-[#f6f1e7] p-8"><p className={`${small} text-[#7b1e2b]`}>Hours</p><dl className="mt-4 space-y-2">{info.hours.map(([k, v]) => <div key={k}><dt className="text-sm text-[#161412]/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        </div>
      </section>
      <Fitting />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Cover kicker="FAQ" title={<>Couture <span className="italic text-[#7b1e2b]">questions.</span></>} intro="About ordering, payments and changes, fittings and delivery." />
      <section className={`${wrap} pb-24`}>
        <div className="space-y-16">
          {Object.entries(faq).map(([group, items], gi) => (
            <div key={group} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4"><p className={`sv-up ${serif} text-7xl italic text-[#7b1e2b]/40`}>0{gi + 1}</p><h2 className={`sv-up ${serif} mt-2 text-4xl`}>{group}</h2></div>
              <div className="lg:col-span-8"><Questions name={`nc-faq-${gi}`} items={items} /></div>
            </div>
          ))}
        </div>
      </section>
      <Fitting />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: ReactNode; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <Cover kicker={`Updated ${info.updated}`} title={title} intro={`How ${info.legalName} handles orders, fittings, your measurements and payments.`} />
      <section className={`${wrap} pb-24`}>
        <div className="relative bg-white p-6 md:p-14">
          <span aria-hidden className="pointer-events-none absolute inset-3 border border-dashed border-[#161412]/20" />
          <LegalArticle
            sections={sections}
            c={{
              toc: "border border-dashed border-[#161412]/30 p-5",
              tocTitle: `${small} text-[#7b1e2b]`,
              tocLink: "text-sm text-[#161412]/75 hover:text-[#7b1e2b]",
              section: "border-t border-dashed border-[#161412]/25 py-8 first:border-0 first:pt-0",
              h2: "font-fraunces text-3xl",
              num: "mr-3 italic text-[#7b1e2b]",
              p: "mt-4 leading-relaxed text-[#161412]/75",
              ul: "mt-4 space-y-2",
              li: "flex gap-3 leading-relaxed text-[#161412]/75 before:mt-3 before:w-4 before:shrink-0 before:border-t before:border-dashed before:border-[#7b1e2b] before:content-['']",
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
    privacy: () => <Legal current="privacy" title={<>Privacy <span className="italic text-[#7b1e2b]">policy.</span></>} sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title={<>Terms &amp; <span className="italic text-[#7b1e2b]">conditions.</span></>} sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
