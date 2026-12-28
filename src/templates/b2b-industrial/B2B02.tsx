import type { ReactNode } from "react";
import { BadgeCheck, Phone, Scissors, TrendingDown, TrendingUp, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { SteelCalc } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
/* Bharat Steel Traders — "Heavy Industry": black, hazard yellow, steel grey, price ticker, weight calculator. Anton + Inter Tight. */

const p = getPhotos("b2b-02");
const links = [
  { label: "Products", href: "#products" },
  { label: "Prices", href: "#prices" },
  { label: "Calculator", href: "#calculator" },
  { label: "Enquiry", href: "#enquiry" },
];
const prices: [string, string, number, number][] = [
  ["TMT Fe-550D", "8–32 mm", 56400, 1.2],
  ["HR Coil", "IS 2062 E250", 54900, -0.6],
  ["MS Plate", "5–40 mm", 61200, 0.8],
  ["MS Angle", "50×50×6", 58300, 0.4],
  ["ERW Pipe", "IS 1239", 66800, -0.3],
  ["GP Sheet", "0.5 mm Z120", 71500, 1.6],
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#0d0d0d] font-inter-tight">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="font-anton text-3xl tracking-wide text-[#e9e9e9] uppercase">Bharat<span className="text-[#ffcc00]">Steel</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#e9e9e9]/70 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ffcc00]">{l.label}</a>)}
          <a href="tel:+912227571100" className="flex items-center gap-2 bg-[#ffcc00] px-5 py-2.5 font-bold text-[#0d0d0d] hover:bg-white"><Phone className="size-4" aria-hidden /> 022 2757 1100</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#ffcc00]" panelClassName="bg-[#0d0d0d] text-[#e9e9e9]" linkClassName="font-anton text-5xl uppercase" />
      </div>
      <div className="border-y border-[#ffcc00]/30 bg-[#161616] py-2">
        <Marquee speed={45}>
          {prices.map(([n, , pr, ch]) => (
            <span key={n} className="mx-6 flex items-center gap-2 font-mono text-xs text-[#e9e9e9]">
              {n} <span className="text-white">₹{pr.toLocaleString("en-IN")}/t</span>
              <span className={ch > 0 ? "text-[#4ade80]" : "text-[#f87171]"}>{ch > 0 ? "▲" : "▼"} {Math.abs(ch)}%</span>
            </span>
          ))}
        </Marquee>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#d9d9d6] text-[#0d0d0d]">
      {/* three beams, craned in one on top of the other */}
      <h1 className="pt-8 font-anton text-[clamp(5rem,14.5vw,16rem)] leading-[1.02] uppercase md:pt-10">
        <Beam className="z-[3] w-[62%] bg-[#4b5156] text-[#e9e9e9]"><span className="block pl-[0.1em]">Steel.</span></Beam>{" "}
        <Beam flip className="z-[2] ml-auto w-[72%] bg-[#7a3b22] text-[#ffe9df] [animation-delay:0.25s]"><span className="block pr-[0.1em] text-right">By the</span></Beam>{" "}
        <Beam className="z-[1] w-[78%] bg-[#ffcc00] text-[#0d0d0d] [animation-delay:0.5s]"><span className="block pl-[0.1em]">tonne.</span></Beam>
      </h1>
      <div className="grid bg-[#0d0d0d] text-[#e9e9e9] md:grid-cols-[1.1fr_1fr]">
        <div className="px-5 py-14 md:px-10 md:py-16">
          <p className="font-inter-tight font-semibold text-[#ffcc00]">Since 1978 · Kalamboli Steel Market, Navi Mumbai</p>
          <p className="mt-5 max-w-xl font-inter-tight text-xl leading-snug md:text-2xl">Authorised stockist for SAIL, JSW and Tata Steel. 18,000 tonnes in stock, cut to size and delivered across Maharashtra and Gujarat within 48 hours.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-anton text-xl tracking-wide uppercase">
            <a href="#enquiry" className="bg-[#ffcc00] px-8 py-4 text-[#0d0d0d] hover:bg-white">Get today&apos;s rate</a>
            <a href="#calculator" className="border-2 border-[#e9e9e9] px-8 py-4 hover:border-[#ffcc00] hover:text-[#ffcc00]">Weight calculator</a>
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden"><Photo photo={p.hero} priority sizes="(min-width:768px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
      </div>
    </section>
  );
}

function Products() {
  const s = [
    [p.s.materials, "Plates & coils", "HR, CR and chequered plates. 1.6 – 100 mm.", "[clip-path:polygon(18%_0,100%_0,82%_100%,0_100%)]"],
    [p.gallery[4], "Pipes & tubes", "ERW, seamless and GI. ½ in to 24 in.", "rounded-full [mask-image:radial-gradient(circle,transparent_0_31%,#000_31.5%)]"],
    [p.s.factory, "Structurals", "Beams, channels, angles and flats in IS 2062.", "[clip-path:polygon(0_0,100%_0,100%_20%,62%_20%,62%_80%,100%_80%,100%_100%,0_100%,0_80%,38%_80%,38%_20%,0_20%)]"],
    [p.s.machinery, "Processing", "Plasma cutting, shearing, slitting and drilling.", "[clip-path:polygon(0_0,30%_0,30%_70%,100%_70%,100%_100%,0_100%)]"],
  ] as const;
  return (
    <section id="products" className="bg-[#e9e9e9] px-5 py-24 text-[#0d0d0d] md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="font-anton text-7xl leading-[0.9] uppercase md:text-[12rem]">Products</h2>
        {/* each photo is cut to the section it shows */}
        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([ph, t, d, c], i) => (
            <li key={t} className="group">
              <Reveal variant="scale" delay={i * 0.08}>
                <div className={`relative aspect-square overflow-hidden bg-[#0d0d0d] transition-transform duration-500 group-hover:-translate-y-3 ${c}`}><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover contrast-125 transition duration-500 group-hover:scale-110" frameClassName="absolute inset-0" /></div>
              </Reveal>
              <h3 className="mt-6 font-anton text-4xl uppercase">{t}</h3>
              <p className="mt-2 font-inter-tight text-lg">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section id="prices" className="bg-[#0d0d0d] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-anton text-5xl text-[#e9e9e9] uppercase md:text-7xl">Today&apos;s board</h2>
          <p className="font-mono text-xs text-[#e9e9e9]/50">Ex-yard Kalamboli · ₹ per tonne · excl. GST · updated 10:30 IST</p>
        </Reveal>
        <div className="mt-10 grid gap-px bg-[#e9e9e9]/15 sm:grid-cols-2 lg:grid-cols-3">
          {prices.map(([n, spec, pr, ch], i) => (
            <Reveal key={n} delay={i * 0.04} className="bg-[#0d0d0d] p-6">
              <div className="flex items-start justify-between">
                <div><h3 className="font-anton text-2xl text-[#e9e9e9] uppercase">{n}</h3><p className="text-sm text-[#e9e9e9]/50">{spec}</p></div>
                <span className={`flex items-center gap-1 font-mono text-sm ${ch > 0 ? "text-[#4ade80]" : "text-[#f87171]"}`}>
                  {ch > 0 ? <TrendingUp className="size-4" aria-hidden /> : <TrendingDown className="size-4" aria-hidden />}{ch > 0 ? "+" : ""}{ch}%
                </span>
              </div>
              <p className="mt-4 font-anton text-5xl text-[#ffcc00]">₹{pr.toLocaleString("en-IN")}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Calculator() {
  return (
    <section id="calculator" className="bg-[#161616] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10">
          <h2 className="font-anton text-5xl text-[#e9e9e9] uppercase md:text-7xl">Weight calculator</h2>
          <p className="mt-2 text-[#e9e9e9]/60">Theoretical weight at 7.85 g/cc. Actual mill weight may vary ±2.5%.</p>
        </Reveal>
        <SteelCalc />
      </div>
    </section>
  );
}

function Why() {
  const w = [
    [BadgeCheck, "Mill test certificates", "Every lot ships with original MTCs from SAIL, JSW or Tata."],
    [Scissors, "Cut to size", "CNC plasma and shearing in-house — no wastage billed."],
    [Truck, "Own fleet of 34 trucks", "Including trailers for 12 m lengths. Delivery in 48 hours."],
  ] as const;
  return (
    <section className="bg-[#ffcc00] px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_2fr]">
        <Reveal className="relative aspect-square overflow-hidden"><Photo photo={p.cta} sizes="(min-width:768px) 33vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div className="grid gap-6 sm:grid-cols-3">
          {w.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="border-t-4 border-[#0d0d0d] pt-5">
              <Icon className="size-8 text-[#0d0d0d]" aria-hidden />
              <h3 className="mt-3 font-anton text-2xl text-[#0d0d0d] uppercase">{t}</h3>
              <p className="mt-2 text-[#0d0d0d]/75">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Enquiry() {
  return (
    <section id="enquiry" className="bg-[#0d0d0d] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-anton text-6xl text-[#e9e9e9] uppercase md:text-7xl">Bulk enquiry</h2>
          <p className="mt-4 text-[#e9e9e9]/65">Firm rates by WhatsApp within 2 working hours. Credit terms available for registered contractors.</p>
          <div className="mt-8 flex items-center gap-4">
            <span className="relative size-16 overflow-hidden"><Photo photo={p.team[2]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="text-sm text-[#e9e9e9]/70"><span className="block font-semibold text-white">Rakesh Agarwal</span>Sales head · +91 98200 31544</p>
          </div>
        </Reveal>
        <ContactForm
          className="border-2 border-[#ffcc00] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "company", label: "Company / site", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "product", label: "Product", type: "select", options: prices.map((x) => x[0]), required: true, half: true },
            { name: "tonnes", label: "Quantity (tonnes)", type: "number", required: true, half: true },
            { name: "site", label: "Delivery location", type: "text", required: true },
            { name: "spec", label: "Sizes & grades", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-xs font-semibold tracking-wider text-[#e9e9e9]/70 uppercase"
          inputClassName="border border-[#e9e9e9]/25 bg-[#161616] px-3.5 py-3 text-white focus:border-[#ffcc00]"
          buttonClassName="w-full bg-[#ffcc00] py-4 font-anton text-xl tracking-wide text-[#0d0d0d] uppercase hover:bg-white"
          submitLabel="Get firm rate"
          successClassName="text-[#e9e9e9]"
          successTitle="Enquiry received"
          successMessage="Our sales desk will WhatsApp you a firm rate within 2 working hours."
        />
      </div>
    </section>
  );
}

function Delivery() {
  const d = [
    ["Within city", "Same day", "Orders confirmed before 12 noon", "md:w-[46%]"],
    ["Within state", "24–48 hrs", "Own fleet of 34 trucks and trailers", "md:w-[72%]"],
    ["Pan-India", "3–6 days", "Through our transport partners, insured", "md:w-[97%]"],
  ];
  return (
    <section id="delivery" className="overflow-hidden bg-[#2b2d2f] py-24 font-inter-tight text-white md:py-32">
      <h2 className="px-5 font-anton text-7xl leading-[0.95] uppercase md:px-10 md:text-[12rem]">Delivery <span className="text-[#ffcc00]">times</span></h2>
      {/* the further the site, the further the lorry has driven */}
      <ul className="mt-14">
        {d.map(([z, t, n, w], i) => (
          <li key={z} className="relative border-t-[6px] border-dashed border-white/70 py-7 last:border-b-[6px]">
            <Reveal variant="left" delay={i * 0.12} className={`relative ${w}`}>
              <div className="flex items-stretch px-5 md:px-0">
                <div className="flex-1 bg-[#e9e9e9] px-6 py-6 text-[#0d0d0d] md:px-10 md:pl-10">
                  <p className="text-xl font-semibold">{z}</p>
                  <p className="font-anton text-6xl leading-[1.05] whitespace-nowrap uppercase md:text-[clamp(4rem,8vw,8rem)]">{t}</p>
                  <p className="text-lg font-medium">{n}</p>
                </div>
                <div className="relative ml-2 w-24 shrink-0 self-end rounded-tr-[2.2rem] bg-[#ffcc00] md:w-44" aria-hidden><span className="block h-28 md:h-44" /><span className="absolute top-4 right-3 h-10 w-10 rounded-tr-2xl bg-[#0d0d0d] md:top-6 md:right-4 md:h-16 md:w-20" /></div>
              </div>
              <div className="flex justify-between px-12 md:px-16" aria-hidden>{[0, 1, 2, 3].map((k) => <span key={k} className={`-mt-3 size-10 rounded-full border-[9px] border-[#0d0d0d] bg-[#b9b9b9] md:-mt-5 md:size-16 md:border-[14px] ${k === 2 ? "ml-auto mr-[18%]" : k === 1 ? "ml-3" : ""}`} />)}</div>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-8 px-5 text-lg md:px-10">Cut-to-length and bending available on request. Loading and unloading by crane at site.</p>
    </section>
  );
}

function Beam({ children, className, flip }: { children: ReactNode; className: string; flip?: boolean }) {
  return (
    <span className={`relative block ${flip ? "animate-[plate-r_1.1s_cubic-bezier(0.16,1,0.3,1)_both]" : "animate-[plate-l_1.1s_cubic-bezier(0.16,1,0.3,1)_both]"} ${className}`}>
      <span className="block h-[0.09em] bg-white/35 shadow-[0_0.02em_0_#0008]" aria-hidden />
      <span className="block bg-[linear-gradient(#0006,transparent_16%,transparent_84%,#0006)] px-[0.14em] py-[0.06em]">{children}</span>
      <span className="block h-[0.09em] bg-black/25 shadow-[0_-0.02em_0_#0006]" aria-hidden />
      <svg viewBox="0 0 60 100" preserveAspectRatio="none" className={`absolute inset-y-0 h-full w-[0.42em] ${flip ? "right-full" : "left-full"}`} aria-hidden><path d="M0 0H60V10H36V90H60V100H0V90H24V10H0Z" fill="currentColor" className="opacity-60" /></svg>
    </span>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#ffcc00]/30 bg-[#0d0d0d] px-5 py-10 font-inter-tight text-sm text-[#e9e9e9]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-anton text-2xl text-[#e9e9e9] uppercase">Bharat<span className="text-[#ffcc00]">Steel</span> Traders</p>
        <p>Plot D-112, Steel Market, Kalamboli, Navi Mumbai 410218</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B02() {
  return (
    <div className="bg-[#0d0d0d]">
      <Header />
      <main>
        <Hero />
        <Products />
        <Prices />
        <Calculator />
        <Why />
        <Delivery />
        <Enquiry />
      </main>
      <Footer />
    </div>
  );
}
