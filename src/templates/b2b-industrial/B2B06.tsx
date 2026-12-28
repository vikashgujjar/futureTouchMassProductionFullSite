import { Container, FileCheck2, Radio, Truck, Warehouse } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { ShipmentTracker } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* FreightLink Logistics — "Logistics Map": navy, signal orange, animated route map, live tracker. Barlow Condensed + Inter Tight. */

const p = getPhotos("b2b-06");
const links = [
  { label: "Track", href: "#track" },
  { label: "Services", href: "#services" },
  { label: "Network", href: "#network" },
  { label: "Get a rate", href: "#rate" },
];

// Rough positions of hub cities on a 400×440 India-shaped canvas.
const hubs: Record<string, [number, number]> = {
  Delhi: [168, 120], Ludhiana: [150, 82], Ahmedabad: [92, 206], Mumbai: [104, 268], Pune: [122, 284],
  Bengaluru: [168, 360], Chennai: [214, 356], Hyderabad: [182, 300], Kolkata: [300, 210], Nagpur: [188, 228], Guwahati: [356, 150],
};
const lanes = [["Delhi", "Mumbai"], ["Mumbai", "Bengaluru"], ["Bengaluru", "Chennai"], ["Delhi", "Kolkata"], ["Kolkata", "Guwahati"], ["Ludhiana", "Delhi"], ["Ahmedabad", "Delhi"], ["Nagpur", "Hyderabad"], ["Hyderabad", "Chennai"], ["Pune", "Nagpur"], ["Mumbai", "Ahmedabad"]];

function RouteMap() {
  return (
    <svg viewBox="40 20 350 410" className="size-full overflow-visible" role="img" aria-label="FreightLink network map with 11 hubs and daily linehaul lanes across India, with trucks moving along them">
      <path d="M150 30 L200 40 L215 80 L260 110 L330 120 L380 130 L380 170 L330 180 L320 230 L270 260 L240 300 L225 360 L190 420 L165 400 L150 350 L120 300 L95 270 L70 230 L55 200 L90 170 L110 130 L130 90 Z" fill="#12294a" stroke="#ff7a00" strokeOpacity="0.5" strokeWidth="1.5" />
      {lanes.map(([a, b]) => {
        const [x1, y1] = hubs[a];
        const [x2, y2] = hubs[b];
        return <path key={a + b} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#ff7a00" strokeWidth="1.6" strokeDasharray="4 4" />;
      })}
      {lanes.map(([a, b], i) => {
        const [x1, y1] = hubs[a];
        const [x2, y2] = hubs[b];
        return <g key={b + a} className="animate-[lap_6s_ease-in-out_infinite_alternate]" style={{ offsetPath: `path("M${x1} ${y1}L${x2} ${y2}")`, animationDuration: `${4 + Math.hypot(x2 - x1, y2 - y1) / 22}s`, animationDelay: `${-i * 1.3}s` }}><rect x="-9" y="-4" width="12" height="8" rx="1" fill="#fff" /><rect x="4" y="-3.5" width="5" height="7" rx="1.4" fill="#ff7a00" /></g>;
      })}
      {Object.entries(hubs).map(([n, [x, y]]) => (
        <g key={n}><circle cx={x} cy={y} r="5" fill="#fff" stroke="#ff7a00" strokeWidth="2.5" /><text x={x > 330 ? x - 8 : x + 9} y={y - 9} textAnchor={x > 330 ? "end" : "start"} fill="#fff" fontSize="11" fontWeight="600" fontFamily="var(--font-inter-tight)">{n}</text></g>
      ))}
    </svg>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1c33]/95 font-inter-tight backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-barlow-condensed text-2xl font-bold tracking-wide text-white uppercase">
          <span className="grid size-9 place-items-center bg-[#ff7a00]"><Truck className="size-5" aria-hidden /></span> FreightLink
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-white/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff7a00]">{l.label}</a>)}
          <a href="#rate" className="bg-[#ff7a00] px-5 py-2.5 font-barlow-condensed text-lg font-bold tracking-wide text-white uppercase hover:bg-white hover:text-[#0b1c33]">Get a rate</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-white" panelClassName="bg-[#0b1c33] text-white" linkClassName="font-barlow-condensed text-4xl font-bold uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0b1c33] text-white">
      <div className="mx-auto grid max-w-[100rem] gap-x-6 px-5 pt-10 md:px-10 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative z-10 pb-6 lg:pb-14">
          <p className="flex items-center gap-2 font-inter-tight text-lg font-semibold text-[#ff9a3d]"><Radio className="size-5" aria-hidden /> 1,240 trucks live on GPS right now</p>
          <h1 className="mt-5 font-barlow-condensed text-[clamp(5rem,10.4vw,11rem)] leading-[0.8] font-bold tracking-[-0.045em] uppercase">Every lane.<br />Every load.<br /><span className="text-[#ff7a00]">On the map.</span></h1>
          <p className="mt-9 max-w-lg font-inter-tight text-xl">Full-truckload, part-load, container and warehousing across 11 hubs and 640 pin codes. Track any consignment in real time.</p>
        </div>
        {/* the map is live: a truck on every lane */}
        <div className="mx-auto w-full max-w-[44rem] lg:-ml-16 lg:w-[112%]"><RouteMap /></div>
      </div>
      <div id="track" className="relative scroll-mt-24 border-t-8 border-[#ff7a00] bg-[#eef3f9] px-5 py-12 md:px-10">
        <div className="mx-auto grid max-w-[96rem] items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative h-64 overflow-hidden [clip-path:polygon(0_0,100%_0,88%_100%,0_100%)] max-lg:hidden lg:-ml-10 lg:h-full"><Photo photo={p.hero} priority sizes="48vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <ShipmentTracker />
        </div>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    [Truck, "Full truckload (FTL)", "Dedicated 19–40 ft trucks with assured transit times.", p.gallery[2]],
    [Container, "Container & port", "Import/export drayage from JNPT, Mundra and Chennai.", p.s.logistics],
    [Warehouse, "Warehousing", "1.2 M sq ft of grade-A space with WMS integration.", p.s.warehouse],
    [FileCheck2, "Customs & e-way bills", "Licensed CHA team and automated e-way bill generation.", p.cta],
  ] as const;
  return (
    <section id="services" className="overflow-clip bg-[#cfdcec] text-[#0b1c33]">
      {/* a road train, pulled past as you scroll */}
      <div className="fx-rail" style={vars({ "--fx-len": "300vh" })}>
        <div className="fx-rail-pin flex flex-col justify-center gap-10 py-20 md:py-0">
          <h2 className="px-5 font-barlow-condensed text-7xl leading-[0.8] font-bold tracking-[-0.04em] uppercase md:px-10 md:text-[11rem]">Services</h2>
          <div>
            <ul className="fx-rail-track items-end gap-3 px-5 md:px-10" tabIndex={0} aria-label="Services">
              {s.map(([Icon, t, d, ph]) => (
                <li key={t} className="w-[84vw] shrink-0 md:w-[46rem]">
                  <article className="grid bg-white md:h-[22rem] md:grid-cols-[1.1fr_1fr]">
                    <div className="relative min-h-52 overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 24rem, 84vw" className="object-cover" frameClassName="absolute inset-0" /></div>
                    <div className="flex flex-col justify-between bg-[#ff7a00] bg-[repeating-linear-gradient(90deg,#0000_0_14px,#00000014_14px_18px)] p-7">
                      <Icon className="size-11" aria-hidden />
                      <div className="mt-8"><h3 className="font-barlow-condensed text-4xl leading-[0.9] font-bold uppercase md:text-5xl">{t}</h3><p className="mt-3 font-inter-tight text-lg font-medium">{d}</p></div>
                    </div>
                  </article>
                  <div className="flex gap-2 px-10" aria-hidden>{[0, 1, 2, 3].map((k) => <span key={k} className={`fx-orbit size-14 rounded-full border-[12px] border-[#0b1c33] bg-[conic-gradient(#fff_0_12%,#9fb0c5_12%_25%,#fff_25%_37%,#9fb0c5_37%_50%,#fff_50%_62%,#9fb0c5_62%_75%,#fff_75%_87%,#9fb0c5_87%)] ${k === 2 ? "ml-auto" : ""}`} style={vars({ "--fx-t": "3s" })} />)}</div>
                </li>
              ))}
            </ul>
            <div className="mt-0 h-3 bg-[#0b1c33]" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

function Network() {
  return (
    <section id="network" className="bg-[#0b1c33] px-5 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[96rem] gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 className="font-barlow-condensed text-7xl leading-[0.8] font-bold tracking-[-0.04em] uppercase md:text-[10rem]">11 hubs. 38 daily lanes.</h2>
          <div className="mt-10 flex max-w-lg items-center gap-5">
            <span className="relative size-24 shrink-0 overflow-hidden rounded-full"><Photo photo={p.tall} sizes="96px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="font-inter-tight text-xl">Our Bhiwandi control tower flags delays before they happen, and calls you first.</p>
          </div>
        </div>
        {/* some of tonight's linehaul */}
        <ul className="border-t-2 border-white/50">
          {lanes.map(([a, b], i) => (
            <li key={a + b} className="group flex items-center gap-4 border-b-2 border-white/50 py-2.5 font-barlow-condensed text-3xl font-bold uppercase md:text-4xl">
              <span>{a}</span>
              <span className="relative h-1 flex-1 bg-white/25" aria-hidden><span className="fx-fill-x absolute inset-0 bg-[#ff7a00]" /><span className="absolute top-1/2 right-0 size-3 -translate-y-1/2 rotate-45 border-t-4 border-r-4 border-[#ff7a00]" /></span>
              <span className="text-[#ff9a3d]">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Rate() {
  return (
    <section id="rate" className="bg-[#eef3f9] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-barlow-condensed text-5xl font-bold text-[#0b1c33] uppercase md:text-6xl">Get a freight rate</h2>
          <p className="mt-4 font-inter-tight text-[#0b1c33]/65">Spot and contract rates within 30 minutes during business hours. Volume discounts from 20 loads a month.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden"><Photo photo={p.gallery[0]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="bg-white p-6 font-inter-tight shadow-lg md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "from", label: "Pickup city", type: "text", required: true, half: true },
            { name: "to", label: "Delivery city", type: "text", required: true, half: true },
            { name: "mode", label: "Mode", type: "select", options: ["FTL", "Part load (LTL)", "Container", "Warehousing"], required: true, half: true },
            { name: "weight", label: "Weight (tonnes)", type: "number", half: true },
            { name: "notes", label: "Material & frequency", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#0b1c33]"
          inputClassName="border border-[#0b1c33]/15 bg-[#eef3f9] px-3.5 py-2.5 text-[#0b1c33] focus:border-[#ff7a00]"
          buttonClassName="w-full bg-[#ff7a00] py-4 font-barlow-condensed text-xl font-bold tracking-wide text-white uppercase hover:bg-[#0b1c33]"
          submitLabel="Get my rate"
          successClassName="text-[#0b1c33]"
          successTitle="Rate request received"
          successMessage="A lane manager will send rates within 30 minutes during business hours."
        />
      </div>
    </section>
  );
}

function Stats() {
  const s = [
    { to: 1240, suffix: "", label: "trucks on GPS", c: "bg-[#0b1c33] text-white md:w-[58%]" },
    { to: 28, suffix: "", label: "states and UTs covered", c: "bg-[#fff] text-[#0b1c33] md:ml-[14%] md:w-[52%]" },
    { to: 98.1, suffix: "%", label: "on-time delivery", c: "bg-[#c2371b] text-white md:ml-[6%] md:w-[60%]" },
    { to: 14, suffix: "", label: "warehouses, 1.2M sq ft", c: "bg-[#1b6f8a] text-white md:ml-[22%] md:w-[56%]" },
  ];
  return (
    <section id="stats" className="overflow-hidden bg-[#ff7a00] px-5 pt-20 md:px-10">
      {/* stacked in the yard */}
      <ul className="mx-auto max-w-[96rem]">
        {s.map((x, i) => (
          <li key={x.label} className={x.c.split(" ").filter((k) => k.startsWith("md:")).join(" ")}>
            <Reveal variant={i % 2 ? "right" : "left"}>
              <div className={`relative flex items-center justify-between gap-6 border-[5px] border-black/30 px-6 py-5 [background-image:repeating-linear-gradient(90deg,#00000022_0_10px,transparent_10px_24px)] md:px-10 md:py-7 ${x.c.split(" ").filter((k) => !k.startsWith("md:")).join(" ")}`}>
                <p className="font-barlow-condensed text-7xl leading-[0.8] font-bold tracking-tight md:text-[9rem]"><CountUp to={x.to} suffix={x.suffix} /></p>
                <p className="max-w-48 text-right font-inter-tight text-lg font-semibold md:text-2xl">{x.label}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="-mx-10 h-4 bg-[#0b1c33]" aria-hidden />
    </section>
  );
}

function Industries() {
  const i = [
    ["FMCG", "Daily replenishment from DC to 4,000+ retail points."],
    ["Pharma", "GDP-compliant, temperature-controlled 2–8 °C lanes."],
    ["E-commerce", "Line-haul and returns for marketplaces."],
    ["Auto parts", "Milk runs and just-in-time to assembly lines."],
  ];
  return (
    <section id="industries" className="bg-[#0b1c33] px-5 py-24 font-inter-tight text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-barlow-condensed text-5xl font-bold uppercase md:text-6xl">Industries we move</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {i.map(([t, d], n) => (
            <Reveal key={t} delay={n * 0.08} className="rounded-lg border border-white/10 bg-[#12294a] p-6">
              <span className="font-barlow-condensed text-sm font-bold tracking-widest text-[#ff7a00]">LANE {String(n + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-barlow-condensed text-3xl font-bold uppercase">{t}</h3>
              <p className="mt-2 text-sm text-white/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#081428] px-5 py-24 font-inter-tight text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-barlow-condensed text-5xl font-bold uppercase md:text-6xl">Shipper FAQ</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do you handle part loads?", content: "Yes. LTL from 100 kg, consolidated on our daily routes between major hubs." },
              { title: "Is cargo insured?", content: "Transit insurance is available on every shipment, with claims settled within 21 days." },
              { title: "Can I integrate tracking with my ERP?", content: "Our API and EDI feeds push status updates and e-PODs straight into your system." },
            ]}
            itemClassName="mb-2 border-l-4 border-[#ff7a00] bg-[#12294a]"
            buttonClassName="px-5 py-4 font-barlow-condensed text-xl font-bold uppercase"
            panelClassName="px-5 pb-5 text-white/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#081428] px-5 py-10 font-inter-tight text-sm text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-barlow-condensed text-xl font-bold text-white uppercase">FreightLink Logistics</p>
        <p>Toll-free 1800 309 4400 · <a href="mailto:ops@freightlink.in" className="hover:text-[#ff7a00]">ops@freightlink.in</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B06() {
  return (
    <div className="bg-[#0b1c33]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Network />
        <Stats />
        <Industries />
        <Faq />
        <Rate />
      </main>
      <Footer />
    </div>
  );
}
