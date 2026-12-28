import { Globe2 } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Shree Textile Mills — "Textile Heritage": cream and indigo, woven-grid patterns, heritage timeline. Cormorant Garamond + Archivo. */

const p = getPhotos("b2b-05");
const links = [
  { label: "Heritage", href: "#heritage" },
  { label: "Fabrics", href: "#fabrics" },
  { label: "Export", href: "#export" },
  { label: "Enquire", href: "#enquire" },
];
const weave = "[background-image:repeating-linear-gradient(0deg,#233d7a14_0,#233d7a14_2px,transparent_2px,transparent_8px),repeating-linear-gradient(90deg,#233d7a14_0,#233d7a14_2px,transparent_2px,transparent_8px)]";

function Header() {
  return (
    <header className="bg-[#f4efe4] font-archivo">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="text-center leading-none">
          <span className="block font-cormorant text-3xl font-semibold text-[#233d7a] italic">Shree</span>
          <span className="block text-[10px] tracking-[0.45em] text-[#1a1d2b] uppercase">Textile Mills · 1952</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-9 text-xs tracking-[0.2em] text-[#1a1d2b]/70 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#233d7a]">{l.label}</a>)}
          <a href="#enquire" className="border border-[#233d7a] px-5 py-2.5 text-[#233d7a] hover:bg-[#233d7a] hover:text-[#f4efe4]">Trade enquiry</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#233d7a]" panelClassName="bg-[#233d7a] text-[#f4efe4]" linkClassName="font-cormorant text-5xl italic" />
      </div>
      <div className={`h-3 ${weave}`} aria-hidden />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#f4efe4] text-[#1a1d2b]">
      {/* warp threads run the height of the page; a shuttle crosses and the cloth grows beneath it */}
      <div className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(90deg,#233d7a_0_1.5px,transparent_1.5px_18px)] opacity-25" aria-hidden />
      <div className="h-6 bg-[#7a4a2a] shadow-[0_6px_14px_#0004]" aria-hidden />
      <div className="mx-auto max-w-[96rem] px-5 pt-14 text-center md:px-10 md:pt-20">
        <h1 className="mx-auto font-cormorant text-[clamp(3.7rem,11.5vw,12rem)] leading-[0.8] font-medium tracking-[-0.05em] [text-shadow:0_0_24px_#f4efe4,0_0_24px_#f4efe4]">Seventy years of <em className="text-[#233d7a]">thread,</em> woven into every metre.</h1>
        <p className="mx-auto mt-8 w-fit bg-[#f4efe4] px-4 font-archivo text-lg font-medium text-[#233d7a]">Spinning · Weaving · Processing · Export</p>
      </div>
      <div className="relative mt-20 h-16" aria-hidden>
        <div className="absolute inset-x-0 top-0 animate-[shuttle_4.2s_cubic-bezier(0.6,0,0.4,1)_infinite_alternate]">
          <span className="absolute top-7 right-full h-[3px] w-[100vw] bg-[#c0392b]" />
          <svg viewBox="0 0 260 60" className="h-14 w-56 md:h-16 md:w-72"><path d="M0 30Q40 4 90 4H170Q220 4 260 30 220 56 170 56H90Q40 56 0 30Z" fill="#7a4a2a" /><rect x="84" y="15" width="92" height="30" rx="12" fill="#3f2513" /><path d="M92 22H168M92 28H168M92 34H168M92 40H168" stroke="#c0392b" strokeWidth="5" /></svg>
        </div>
      </div>
      <div className="relative">
        <div className="relative h-[24rem] overflow-hidden md:h-[36rem]">
          <Photo photo={p.gallery[3]} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0" />
          <div className="absolute inset-0 animate-[weave-in_5s_linear_0.3s_both] bg-[repeating-linear-gradient(90deg,#233d7a_0_1.5px,#f4efe4_1.5px_18px)]" aria-hidden />
        </div>
        <div className="h-10 bg-[repeating-linear-gradient(90deg,#c0392b_0_3px,transparent_3px_9px,#233d7a_9px_12px,transparent_12px_18px)] [clip-path:polygon(0_0,100%_0,100%_72%,92%_100%,81%_70%,68%_96%,54%_74%,41%_100%,28%_72%,14%_94%,0_70%)]" aria-hidden />
      </div>
    </section>
  );
}

function Heritage() {
  const t = [
    ["1952", "Founded in Bhiwandi", "Seth Ramnath Agarwal starts with 24 handlooms and a single dye vat."],
    ["1978", "First power looms", "Expansion to 200 Sulzer looms; first shipment of grey cloth to Dubai."],
    ["1996", "Integrated mill", "Spinning and processing added at Ichalkaranji, 60,000 spindles."],
    ["2014", "Air-jet weaving", "380 Toyota air-jet looms. GOTS and OEKO-TEX certification."],
    ["2026", "Today", "45 million metres a year, exported to 32 countries."],
  ];
  return (
    <section id="heritage" className="relative overflow-clip bg-[#233d7a] px-5 py-24 text-[#f4efe4] md:px-10 md:py-32">
      <div className="relative mx-auto max-w-[96rem]">
        <h2 className="text-center font-cormorant text-6xl leading-[0.85] tracking-[-0.045em] italic md:text-[10rem]">The thread of our story</h2>
        <div className="relative mt-20">
          {/* one red thread, stitched through every year */}
          <svg viewBox="0 0 1000 2000" preserveAspectRatio="none" className="absolute inset-0 -z-0 hidden size-full md:block" aria-hidden><path pathLength={1} d="M500 0C500 120 260 120 260 220S740 420 740 620 260 820 260 1020 740 1220 740 1420 260 1620 260 1800 500 1920 500 2000" fill="none" stroke="#ff6f5e" strokeWidth="7" vectorEffect="non-scaling-stroke" className="fx-draw" /></svg>
          <ol className="relative space-y-14 md:space-y-10">
            {t.map(([y, h, d], i) => (
              <li key={y} className={`grid items-center gap-x-14 md:grid-cols-2 ${i % 2 ? "md:[&>p]:order-2" : ""}`}>
                <p className={`font-cormorant text-[clamp(6.5rem,17vw,17rem)] leading-[0.78] font-medium tracking-[-0.06em] ${i % 2 ? "" : "md:text-right"}`}>{y}</p>
                <div className={`mt-4 max-w-md bg-[#233d7a] py-3 font-archivo ${i % 2 ? "md:ml-auto md:text-right" : ""}`}><h3 className="font-cormorant text-4xl italic md:text-5xl">{h}</h3><p className="mt-2 text-lg">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Fabrics() {
  const f = [
    [p.gallery[1], "Cotton shirtings", "40s – 120s, poplin, oxford, dobby", "From 3,000 m"],
    [p.gallery[4], "Dyed yarns", "Combed cotton 20s – 80s, dyed to shade", "From 500 kg"],
    [p.gallery[2], "Home textiles", "Sheeting, upholstery & drapery", "From 2,000 m"],
    [p.s.factory, "Greige fabric", "Loom-state for processors", "From 10,000 m"],
  ] as const;
  const pink = `polygon(${Array.from({ length: 41 }, (_, k) => `${k * 2.5}% ${k % 2 ? 1.8 : 0}%`).join(",")},${Array.from({ length: 41 }, (_, k) => `${100 - k * 2.5}% ${k % 2 ? 98.2 : 100}%`).join(",")})`;
  return (
    <section id="fabrics" className={`overflow-hidden bg-[#f4efe4] px-5 py-24 text-[#1a1d2b] md:px-10 md:py-32 ${weave}`}>
      <div className="mx-auto max-w-[96rem]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-cormorant text-6xl leading-[0.85] tracking-[-0.045em] md:text-[10rem]">Our fabric range</h2>
          <p className="font-archivo text-lg font-medium text-[#233d7a]">Minimum order quantities shown</p>
        </div>
        {/* pinked swatches on a header card */}
        <ul className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {f.map(([ph, t, d, moq], i) => (
            <li key={t} className={`group ${["", "lg:mt-16", "lg:mt-5", "lg:mt-24"][i]}`}>
              <div className="fx-sway" style={vars({ "--fx-deg": "0.9deg", "--fx-t": `${4 + i * 0.6}s` })}>
                <div className="relative z-10 bg-[#1a1d2b] px-5 py-3 font-archivo text-lg font-semibold text-[#f4efe4]">{moq}</div>
                <div className="relative aspect-[3/4.4] overflow-hidden" style={{ clipPath: pink }}><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
              </div>
              <h3 className="mt-5 font-cormorant text-4xl font-semibold tracking-tight">{t}</h3>
              <p className="mt-1 font-archivo text-lg">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Export() {
  return (
    <section id="export" className="relative overflow-hidden bg-[#1a1d2b] px-5 py-24 md:px-10">
      <Parallax offset={60} className="absolute inset-0 opacity-25"><Photo photo={p.hero} sizes="100vw" className="object-cover" frameClassName="absolute -inset-16" /></Parallax>
      <div className="relative mx-auto max-w-7xl">
        <Reveal className="flex items-center gap-3 font-archivo text-xs tracking-[0.3em] text-[#f4efe4]/70 uppercase"><Globe2 className="size-5" aria-hidden /> Export house · Star status</Reveal>
        <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {[[45, "M", "metres a year"], [32, "", "export countries"], [3800, "", "people employed"], [70, "+", "years of weaving"]].map(([n, s, l]) => (
            <Reveal key={l as string}>
              <CountUp to={n as number} suffix={s as string} className="font-cormorant text-6xl text-[#f4efe4] md:text-7xl" />
              <p className="mt-1 font-archivo text-sm text-[#f4efe4]/60">{l as string}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="relative mt-16 border-y border-[#f4efe4]/20 py-5">
        <Marquee speed={40}>
          {["United Kingdom", "Germany", "UAE", "Bangladesh", "Sri Lanka", "USA", "Italy", "Japan", "South Africa", "Turkey"].map((c) => (
            <span key={c} className="mx-8 font-cormorant text-3xl text-[#f4efe4] italic">{c} ·</span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function Enquire() {
  return (
    <section id="enquire" className="bg-[#f4efe4] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-cormorant text-5xl text-[#1a1d2b] md:text-6xl">Trade enquiry</h2>
          <p className="mt-4 font-archivo text-[#1a1d2b]/65">Swatch cards and price lists for buying houses, garment exporters and home-textile brands. FOB Nhava Sheva or CIF.</p>
          <p className="mt-8 font-archivo text-sm leading-7 text-[#1a1d2b]/75">Export desk: +91 22 2201 8890<br />export@shreetextilemills.com</p>
        </Reveal>
        <ContactForm
          className="border border-[#233d7a]/30 bg-white p-6 font-archivo md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "country", label: "Country", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "range", label: "Fabric range", type: "select", options: ["Cotton shirtings", "Dyed yarns", "Home textiles", "Greige fabric"], required: true, half: true },
            { name: "qty", label: "Quantity per style (metres)", type: "number" },
            { name: "spec", label: "Construction, width, finish", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-[11px] tracking-[0.2em] text-[#233d7a] uppercase"
          inputClassName="border-b border-[#1a1d2b]/25 bg-transparent px-1 py-2.5 text-[#1a1d2b] focus:border-[#233d7a]"
          buttonClassName="w-full bg-[#233d7a] py-4 text-xs tracking-[0.3em] text-[#f4efe4] uppercase hover:bg-[#1a1d2b]"
          submitLabel="Request swatch card"
          successClassName="text-[#1a1d2b]"
          successTitle="Thank you"
          successMessage="Our export desk will send swatch cards and a price list within two working days."
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["Spinning", "Combed cotton yarn, 30s to 100s count."],
    ["Weaving", "380 air-jet looms running three shifts."],
    ["Dyeing", "Reactive and vat dyes with an effluent treatment plant."],
    ["Finishing", "Mercerising, sanforising and soft finishes."],
    ["Inspection", "Four-point fabric inspection on every roll."],
  ];
  return (
    <section id="process" className="relative overflow-hidden bg-[#1a1d2b] px-5 py-24 font-archivo text-[#f4efe4] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-cormorant text-5xl text-[#f4efe4] italic md:text-6xl">Fibre to finished roll</h2>
        <div className="mt-12 grid gap-px bg-[#f4efe4]/15 sm:grid-cols-2 lg:grid-cols-5">
          {s.map(([t, d], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.08} className="bg-[#1a1d2b] p-6">
              <p className="font-cormorant text-4xl text-[#f4efe4]/40 italic">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-[#f4efe4]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Buyers() {
  const b = [
    ["Shirting brands", "Poplin, oxford and twill in 1,200+ shades."],
    ["Home textiles", "Sateen and percale for bedding exporters."],
    ["Uniform makers", "Poly-cotton blends tested for 100 industrial washes."],
  ];
  return (
    <section id="buyers" className="bg-[#f4efe4] px-5 py-24 font-archivo md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-cormorant text-5xl text-[#1a1d2b] italic md:text-6xl">Who we weave for</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {b.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="border-t-2 border-[#233d7a] pt-6">
              <h3 className="font-cormorant text-3xl text-[#233d7a]">{t}</h3>
              <p className="mt-2 text-[#1a1d2b]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#233d7a] font-archivo text-sm text-[#f4efe4]/60">
      <div className={`h-3 ${weave}`} aria-hidden />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-10 md:flex-row md:px-10">
        <p className="font-cormorant text-2xl text-[#f4efe4] italic">Shree Textile Mills</p>
        <p>Ichalkaranji, Maharashtra · Bhiwandi · Mumbai</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B05() {
  return (
    <div className="bg-[#f4efe4]">
      <Header />
      <main>
        <Hero />
        <Heritage />
        <Fabrics />
        <Export />
        <Process />
        <Buyers />
        <Enquire />
      </main>
      <Footer />
    </div>
  );
}
