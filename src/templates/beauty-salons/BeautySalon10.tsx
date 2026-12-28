import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { SplitWords } from "@/components/animations/Motion";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* Halo Hair Lab — "Dark Glass Luxe": copper on black, full-screen menu, cinematic scroll. */

export const p = getPhotos("beauty-salon-10");
export const to = sitePaths("beauty-salon-10");

export const info: SiteInfo = {
  business: "Halo Hair Lab",
  legalName: "Halo Hair Lab Private Limited",
  industry: "beauty-salons",
  address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
  city: "Hyderabad",
  phone: "+91 40 4012 9090",
  email: "lab@halohair.in",
  hours: [["Tuesday – Sunday", "10:00 – 20:00"], ["Monday", "By appointment"]],
  updated: "1 December 2026",
  deposit: "Colour corrections and appointments longer than three hours are held with a ₹2,000 deposit, deducted from your bill.",
};

const tints = [
  "[--tint:#c2491a]", "has-[#halo-1:checked]:[--tint:#8f3b1b]", "has-[#halo-2:checked]:[--tint:#d9b36b]", "has-[#halo-3:checked]:[--tint:#7b5f4c]", "has-[#halo-4:checked]:[--tint:#d9737f]", "has-[#halo-5:checked]:[--tint:#3a2a22]",
].join(" ");
export const links = [
  { label: "Signatures", href: to.services, key: "services" },
  { label: "The Lab", href: to.about, key: "about" },
  { label: "Questions", href: to.faq, key: "faq" },
  { label: "Visit", href: to.contact, key: "contact" },
];

export const signatures = [
  { slug: "liquid-copper", n: "Liquid Copper", d: "Multi-tonal copper built in three glazes for a molten finish.", pr: "₹11,500", photo: p.s.color },
  { slug: "lived-in-blonde", n: "Lived-in Blonde", d: "Hand-painted balayage that grows out beautifully for 16 weeks.", pr: "₹14,000", photo: p.s.hair },
  { slug: "mirror-gloss", n: "Mirror Gloss", d: "Acidic bond-building gloss for glass-like shine between colours.", pr: "₹4,500", photo: p.gallery[0] },
];

export const shades = [
  ["Burnt Copper", "#b5532a"],
  ["Cinnamon", "#8b4a2b"],
  ["Champagne", "#e6cfa7"],
  ["Mocha Ash", "#5b4636"],
  ["Rose Gold", "#d79a8a"],
  ["Espresso", "#2b1d16"],
];

export function Header({ current = "home" }: { current?: PageKey }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/70 to-transparent">
      <div className="flex items-center justify-between px-6 py-6 text-white md:px-10">
        <Link href={to.home} className="font-italiana text-2xl tracking-[0.3em] uppercase">
          Halo
        </Link>
        <div className="flex items-center gap-6">
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={l.key === current ? "page" : undefined}
                className={`font-inter-tight text-xs tracking-[0.3em] uppercase transition-colors hover:text-[#d28a5c] ${l.key === current ? "text-[#d28a5c]" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href={`${to.contact}#book`} className="hidden border border-[#d28a5c] px-4 py-2 font-inter-tight text-xs tracking-[0.3em] uppercase transition hover:bg-[#d28a5c] hover:text-[#0b0b0c] md:inline">
            Book
          </Link>
          <MobileMenu
            links={[{ label: "Home", href: to.home, key: "home" }, ...links, { label: "Book", href: `${to.contact}#book`, key: "book" }].map((l) => ({ ...l, current: l.key === current }))}
            variant="fullscreen"
            always
            label="Menu"
            buttonClassName="text-white"
            panelClassName="bg-[#0b0b0c] text-[#f2ece4] px-8 md:px-24"
            linkClassName="font-italiana text-[clamp(2.5rem,7vw,6rem)] leading-tight hover:text-[#d28a5c] transition-colors"
            footer={<p className="font-inter-tight text-xs tracking-[0.3em] text-[#d28a5c] uppercase">Jubilee Hills · Hyderabad · +91 40 4012 9090</p>}
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  /* Try-on: the shade dots recolour the hair in the photograph (blend mode + CSS :has, no script). */
  return (
    <section id="top" className={`relative overflow-clip bg-[#0b0b0c] text-[#f2ece4] ${tints}`}>
      <div className="relative h-[100svh] min-h-[660px]">
        <div className="absolute inset-0 isolate">
          <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="contrast-110 grayscale" />
          <div className="absolute inset-0 bg-[var(--tint)] mix-blend-color transition-colors duration-1000" />
          <div className="absolute inset-0 bg-[var(--tint)] opacity-40 mix-blend-soft-light transition-colors duration-1000" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_11_12/.75),transparent_35%,rgb(11_11_12/.2)_55%,#0b0b0c)]" />
        <div className="relative mx-auto flex h-full max-w-[1500px] flex-col justify-between px-6 pt-28 pb-24 md:px-10 md:pb-28">
          <div className="flex items-start justify-between gap-6">
            <p className="font-inter-tight text-xs tracking-[0.4em] uppercase">A colour laboratory</p>
            <fieldset className="flex flex-col items-end gap-3 font-inter-tight">
              <legend className="sr-only">Try a shade on the photo</legend>
              {shades.map(([n, c], i) => (
                <label key={n} className="group/sh flex cursor-pointer items-center gap-3 text-sm">
                  <input type="radio" name="halo" id={`halo-${i}`} defaultChecked={i === 0} className="peer sr-only" />
                  <span className="translate-x-2 opacity-0 transition group-hover/sh:translate-x-0 group-hover/sh:opacity-100 peer-checked:translate-x-0 peer-checked:opacity-100">{n}</span>
                  <span className="size-9 rounded-full ring-1 ring-white/40 transition peer-checked:ring-4 peer-checked:ring-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-8 md:size-11" style={{ background: `radial-gradient(circle at 30% 25%, #ffffff66, ${c} 50%)` }} />
                </label>
              ))}
            </fieldset>
          </div>
          <h1 className="font-italiana text-[clamp(3.3rem,12.5vw,13rem)] leading-[0.82] tracking-[-0.02em]">
            <SplitWords text="Colour is a science." className="block" />
            <SplitWords text="We treat it like art." delay={0.3} className="mt-4 block text-[0.46em] leading-none text-[#f2ece4]/85" />
          </h1>
        </div>
      </div>
    </section>
  );
}

function Lab() {
  const steps = [
    ["Consult", "Undertone, porosity and history, read under calibrated daylight.", "h-[26%]", "#5b4636"],
    ["Formulate", "Weighed to the tenth of a gram, then logged to your file.", "h-[48%]", "#8b4a2b"],
    ["Apply", "Placed by hand, strand by strand, and timed to the minute.", "h-[70%]", "#b5532a"],
    ["Gloss", "An acidic seal that locks the colour in and turns on the shine.", "h-[90%]", "#e6a468"],
  ];
  return (
    <section id="lab" className="bg-[#0b0b0c] py-28 text-[#f2ece4]">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-6 md:grid-cols-12 md:items-end md:px-10">
        <h2 className="font-italiana text-6xl leading-[0.9] md:col-span-6 md:text-9xl">The Lab</h2>
        <p className="font-inter-tight leading-relaxed text-[#f2ece4]/70 md:col-span-5 md:col-start-8">
          Every formula is weighed to the tenth of a gram and logged against your hair&apos;s porosity, history and
          undertone — so your next appointment starts exactly where the last one left off.
        </p>
      </div>
      {/* four beakers that fill as you scroll */}
      <ol className="mx-auto mt-16 grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-14 px-6 md:grid-cols-4 md:gap-10 md:px-10">
        {steps.map(([s, d, h, c], i) => (
          <li key={s}>
            <div className="relative mx-auto h-64 overflow-clip rounded-b-[2rem] border-2 border-t-0 border-[#f2ece4]/35 md:h-[22rem]" aria-hidden>
              <div className={`fx-fill-y absolute inset-x-0 bottom-0 !origin-bottom ${h}`} style={{ background: `linear-gradient(180deg, ${c}, ${c}88)` }}>
                <span className="absolute inset-x-0 top-0 h-3 bg-white/25" />
              </div>
              {[20, 40, 60, 80].map((t) => (
                <span key={t} className="absolute right-0 h-px w-5 bg-[#f2ece4]/50" style={{ bottom: `${t}%` }} />
              ))}
              {[0, 1, 2].map((b) => (
                <span key={b} className="fx-bob absolute size-2 rounded-full bg-white/40" style={{ left: `${25 + b * 22}%`, bottom: `${8 + b * 6}%`, ...vars({ "--fx-y": "-46px", "--fx-t": `${2.4 + b + i * 0.3}s` }) }} />
              ))}
            </div>
            <h3 className="mt-6 font-italiana text-3xl md:text-4xl">
              <span className="mr-2 font-inter-tight text-xs text-[#d28a5c]">0{i + 1}</span>{s}
            </h3>
            <p className="mt-2 font-inter-tight text-sm leading-relaxed text-[#f2ece4]/65">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Signatures() {
  return (
    <section id="signatures" className="bg-[#121214] py-28 text-[#f2ece4]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <h2 className="mb-14 font-italiana text-5xl md:text-7xl">Signatures</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {signatures.map((s, i) => (
            <Reveal key={s.n} variant="clip" delay={i * 0.12}>
              <Link href={to.service(s.slug)} className="group relative block aspect-[3/4] overflow-hidden">
                <Photo photo={s.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="absolute inset-0" className="transition duration-[1.4s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <div className="flex items-end justify-between">
                    <h3 className="font-italiana text-3xl">{s.n}</h3>
                    <ArrowUpRight className="size-6 text-[#d28a5c] transition group-hover:rotate-45" aria-hidden />
                  </div>
                  <p className="mt-3 max-h-0 overflow-hidden font-inter-tight text-sm text-[#f2ece4]/75 transition-all duration-500 group-hover:max-h-24">{s.d}</p>
                  <p className="mt-3 font-inter-tight text-xs tracking-[0.3em] text-[#d28a5c] uppercase">from {s.pr}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Shades() {
  return (
    <section id="shades" className="overflow-clip bg-[#0b0b0c] pt-20 text-[#f2ece4]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <h2 className="font-italiana text-5xl md:text-7xl">This season&apos;s shades</h2>
        <p className="mt-4 font-inter-tight text-[#f2ece4]/65">Mixed in-house, matched to Indian undertones.</p>
      </div>
      {/* tresses hanging from a rail */}
      <ul className="mt-14 grid grid-cols-6 border-t-[6px] border-[#d28a5c]/70 px-2 md:px-10">
        {shades.map(([n, c], i) => (
          <li key={n} className="group relative px-1 pb-10 md:px-3">
            <div className="fx-sway mx-auto w-full" style={vars({ "--fx-t": `${4 + (i % 3) * 0.7}s`, "--fx-deg": "1.6deg" })}>
              <div
                className="h-72 rounded-b-[45%] transition-[height] duration-700 group-hover:h-80 md:h-[26rem] md:group-hover:h-[29rem]"
                style={{ background: `linear-gradient(90deg, rgb(0 0 0 / .55), transparent 22%, rgb(255 255 255 / .38) 44%, transparent 58%, rgb(0 0 0 / .5)), repeating-linear-gradient(91deg, rgb(255 255 255 / .13) 0 1px, transparent 1px 4px, rgb(0 0 0 / .18) 4px 5px, transparent 5px 9px), ${c}` }}
              />
            </div>
            <p className="mt-6 text-center font-inter-tight text-[11px] md:text-sm">{n}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Colourists() {
  const team = [
    { n: "Nikita Varma", r: "Founder & creative director", s: "Coppers & reds" },
    { n: "Sara D'Souza", r: "Senior colourist", s: "Lived-in blondes" },
    { n: "Aanya Ali", r: "Colour technician", s: "Corrections" },
  ];
  return (
    <section id="colourists" className="bg-[#121214] py-28 text-[#f2ece4]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <h2 className="mb-10 font-italiana text-5xl md:text-7xl">Colourists</h2>
        {team.map((m, i) => (
          <Reveal key={m.n} variant="fade" className="group grid items-center gap-6 border-t border-white/10 py-8 md:grid-cols-12">
            <Photo photo={p.team[i]} sizes="200px" frameClassName="aspect-square w-28 rounded-full grayscale transition group-hover:grayscale-0 md:col-span-2" />
            <h3 className="font-italiana text-4xl transition-colors group-hover:text-[#d28a5c] md:col-span-5 md:text-5xl">{m.n}</h3>
            <p className="font-inter-tight text-sm text-[#f2ece4]/60 md:col-span-3">{m.r}</p>
            <p className="font-inter-tight text-xs tracking-[0.3em] text-[#d28a5c] uppercase md:col-span-2 md:text-right">{m.s}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="relative overflow-hidden py-28 text-[#f2ece4]">
      <Photo photo={p.cta} sizes="100vw" frameClassName="absolute inset-0" />
      <div className="absolute inset-0 bg-[#0b0b0c]/80" />
      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-6 md:grid-cols-2 md:px-10">
        <Reveal variant="skew">
          <h2 className="font-italiana text-6xl leading-none md:text-8xl">
            Book your
            <br />
            <span className="text-[#d28a5c]">consultation</span>
          </h2>
          <p className="mt-6 max-w-sm font-inter-tight text-[#f2ece4]/70">Complimentary for new guests, including a strand test 48 hours before any colour service.</p>
        </Reveal>
        <ContactForm
          className="font-inter-tight"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "Signature", type: "select", options: signatures.map((s) => s.n).concat("Colour correction"), required: true },
            { name: "date", label: "Preferred date", type: "date", required: true },
          ]}
          labelClassName="text-xs tracking-[0.3em] uppercase text-[#d28a5c]"
          inputClassName="border-0 border-b border-[#f2ece4]/30 py-3 text-[#f2ece4] focus:border-[#d28a5c]"
          buttonClassName="mt-2 bg-[#d28a5c] px-10 py-4 text-xs tracking-[0.3em] text-[#0b0b0c] uppercase hover:bg-[#f2ece4]"
          submitLabel="Request consultation"
          successTitle="Your consultation is requested."
          successMessage="We'll confirm your strand test and consultation by WhatsApp shortly."
        />
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    { q: "The copper gloss they built for me photographs like liquid metal. Six weeks on, still no brass.", n: "Naina R.", s: "Copper melt", c: "#e08a55" },
    { q: "They talked me out of bleaching twice, then gave me the blonde I wanted on the third visit. Worth the wait.", n: "Kabir S.", s: "Lived-in blonde", c: "#e6cfa7" },
  ];
  return (
    <section id="testimonials" className="bg-[#0b0b0c] py-28 text-[#f2ece4] md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="font-inter-tight text-sm text-[#f2ece4]/65">
          <span className="font-italiana text-3xl text-[#d28a5c]">4.9</span> / 5 across 860 verified visits
        </p>
        <h2 className="sr-only">Client notes</h2>
        <div className="mt-14 space-y-28">
          {t.map((x) => (
            <figure key={x.n} className="border-l border-[#d28a5c]/50 pl-6 md:pl-14">
              <blockquote className="font-italiana text-4xl leading-[1.08] md:text-[5.2vw]">
                <span className="fx-ink" style={vars({ "--fx-on": x.c, "--fx-off": "#f2ece426" })}>{x.q}</span>
              </blockquote>
              <figcaption className="mt-8 font-inter-tight text-xs tracking-[0.3em] uppercase">{x.n} — {x.s}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0b0b0c] pt-20 text-[#f2ece4]">
      <Marquee className="border-y border-white/10 py-6" speed={30}>
        {["Halo Hair Lab", "Colour", "Science", "Art"].map((t, i) => (
          <span key={i} className="mx-8 font-italiana text-6xl md:text-8xl">
            {t} <span className="text-[#d28a5c]">✦</span>
          </span>
        ))}
      </Marquee>
      <div className="mx-auto grid max-w-[1400px] gap-8 px-6 py-14 font-inter-tight text-sm text-[#f2ece4]/60 md:grid-cols-4 md:px-10">
        <p>
          Road No. 36, Jubilee Hills
          <br />
          Hyderabad 500033
        </p>
        <p>
          Tue – Sun · 10:00 – 20:00
          <br />
          Monday by appointment
        </p>
        <p>
          <a href="tel:+914040129090" className="hover:text-[#d28a5c]">+91 40 4012 9090</a>
          <br />
          <a href="mailto:lab@halohair.in" className="hover:text-[#d28a5c]">lab@halohair.in</a>
        </p>
        <nav aria-label="Footer" className="flex flex-col gap-1 md:items-end">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#d28a5c]">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-wrap gap-x-6 gap-y-2 border-t border-white/10 px-6 py-6 font-inter-tight text-xs text-[#f2ece4]/55 md:px-10">
        <span>© 2026 Halo Hair Lab</span>
        <Link href={to.privacy} className="hover:text-[#d28a5c]">Privacy policy</Link>
        <Link href={to.terms} className="hover:text-[#d28a5c]">Terms &amp; conditions</Link>
      </div>
    </footer>
  );
}

export default function BeautySalon10() {
  return (
    <div className="bg-[#0b0b0c]">
      <Header />
      <main>
        <Hero />
        <Lab />
        <Signatures />
        <Shades />
        <Colourists />
        <Testimonials />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
