import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp, ScrollZoom } from "@/components/animations/Motion";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Ironworks Fabrication — "Fabrication Raw": soot black, rust orange, chalk text, stamped plates. Bebas Neue + IBM Plex Mono. */

const p = getPhotos("b2b-10");
const links = [
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Shop", href: "#shop" },
  { label: "Quote", href: "#quote" },
];
const grit = "[background-image:radial-gradient(#ece5dc0d_1px,transparent_1px)] [background-size:3px_3px]";

const projects = [
  [p.gallery[4], "Hinjewadi IT Park, Tower C", "Pre-engineered steel frame", "1,850 t", "2025"],
  [p.gallery[1], "Telecom tower series", "Galvanised lattice towers × 64", "920 t", "2024"],
  [p.s.production, "Auto plant, Chakan", "Mezzanines & crane girders", "640 t", "2024"],
  [p.team[2], "Metro station canopy, Pune", "Curved roof trusses", "410 t", "2023"],
] as const;

function Header() {
  return (
    <header className={`bg-[#141210] font-plex-mono ${grit}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#ece5dc]/15 px-5 py-5 md:px-10">
        <a href="#top" className="font-bebas text-4xl leading-none tracking-wide text-[#ece5dc]">IRON<span className="text-[#c2551a]">WORKS</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-xs tracking-widest text-[#ece5dc]/65 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#c2551a]">[ {l.label} ]</a>)}
          <a href="#quote" className="bg-[#c2551a] px-5 py-2.5 text-[#141210] hover:bg-[#ece5dc]">Request quote</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#ece5dc]" panelClassName="bg-[#141210] text-[#ece5dc]" linkClassName="font-bebas text-5xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#141210] text-[#ece5dc]">
      <div className="relative h-[34rem] overflow-hidden md:h-[42rem]">
        <ScrollZoom from={1} to={1.12} className="absolute inset-0"><Photo photo={p.hero} priority sizes="100vw" className="object-cover object-[50%_35%]" frameClassName="absolute inset-0" /></ScrollZoom>
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-[#141210]/40" />
      </div>
      <div className="relative -mt-56 px-5 pb-14 md:-mt-[24vw] md:px-10">
        {/* the letters come off the torch white-hot, then cool */}
        <h1 className="relative animate-[cool-down_4.5s_cubic-bezier(0.3,0,0.4,1)_0.3s_both] bg-[linear-gradient(90deg,#ece5dc_0_38%,#ff9a3c_44%,#fff4cf_50%,#ff6a1a_56%,#6a2a10_64%,#3a2a22_72%)] bg-[length:300%_100%] bg-clip-text font-bebas text-[clamp(6.4rem,25vw,27rem)] leading-[0.76] tracking-[-0.03em] text-transparent">Forged for <span className="block">the load.</span></h1>
        <div className="pointer-events-none absolute top-0 bottom-32 left-0 w-full animate-[torch_4.5s_cubic-bezier(0.3,0,0.4,1)_0.3s_both]" aria-hidden>
          <span className="absolute top-1/2 left-0 size-8 -translate-1/2 rounded-full bg-white shadow-[0_0_60px_30px_#ffd27a,0_0_160px_80px_#ff7a2a88]" />
          {Array.from({ length: 14 }, (_, i) => <span key={i} className="absolute top-1/2 left-0 h-1 w-7 origin-left animate-[spark_0.7s_ease-out_infinite] rounded-full bg-[#ffd27a]" style={{ ...vars({ "--a": `${20 + i * 11}deg` }), animationDelay: `${((i * 0.13) % 0.7).toFixed(2)}s` }} />)}
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_2fr] md:items-end">
          <p className="font-plex-mono text-lg">Structural steel fabrication &amp; erection · est. 1991</p>
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[[48000, " t", "steel fabricated"], [600, "+", "structures"], [3200, " t", "monthly capacity"], [0, "", "LTIs in 2025"]].map(([n, s, l]) => (
              <div key={l as string} className="flex flex-col-reverse border-t-4 border-[#f0713a] pt-3"><dt className="font-plex-mono text-base">{l as string}</dt><dd><CountUp to={n as number} suffix={s as string} className="font-bebas text-6xl leading-none" /></dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <div className="border-y-2 border-[#141210] bg-[#c2551a] py-3">
      <Marquee speed={35} reverse>
        {["PEB buildings", "Heavy structurals", "Crane girders", "Lattice towers", "Pipe racks", "Mezzanines", "Bridges", "Hot-dip galvanising"].map((t) => (
          <span key={t} className="mx-6 font-bebas text-3xl text-[#141210]">{t} ✕</span>
        ))}
      </Marquee>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="overflow-clip bg-[#141210] px-5 py-24 text-[#ece5dc] md:px-10 md:py-32">
      <h2 className="font-bebas text-[clamp(7rem,24vw,26rem)] leading-[0.76] tracking-[-0.03em]">Projects</h2>
      {/* the tonnage does the talking */}
      <ul className="fx-stack mt-12" style={vars({ "--fx-top": "5.5rem", "--fx-step": "1rem" })}>
        {projects.map(([ph, t, d, tons, y], i) => (
          <li key={t} style={vars({ "--i": i })}>
            <article className="relative h-[34rem] overflow-hidden border-t-8 border-[#f0713a] bg-[#141210] md:h-[calc(100svh-11rem)] md:min-h-[34rem]">
              <Photo photo={ph} sizes="100vw" className="object-cover" frameClassName="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 grid items-end gap-3 p-6 md:grid-cols-[1.4fr_1fr] md:p-10">
                <p className="font-bebas text-[clamp(6rem,21vw,21rem)] leading-[0.74] tracking-[-0.03em] whitespace-nowrap text-[#ff8a4d]">{tons}</p>
                <div className="md:text-right"><h3 className="font-bebas text-4xl leading-[0.95] md:text-6xl">{t}</h3><p className="font-plex-mono text-lg">{d} · {y}</p></div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Process() {
  const s = [
    ["01", "Detailing", "Tekla 3D models, shop drawings and NC files from your design.", p.gallery[2]],
    ["02", "Fabrication", "CNC beam drilling, plasma cutting and certified welders.", p.gallery[0]],
    ["03", "Surface", "Shot blasting, hot-dip galvanising or 3-coat paint systems.", p.tall],
    ["04", "Erection", "Our own crews and cranes up to 250 t, on any site.", p.gallery[3]],
  ] as const;
  return (
    <section id="process" className="bg-[#ece5dc] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-bebas text-7xl text-[#141210] md:text-8xl">From drawing to bolt-up</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {s.map(([n, t, d, ph], i) => (
            <Reveal key={n} delay={i * 0.08} className="font-plex-mono">
              <div className="relative aspect-[3/4] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 24vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <p className="mt-4 font-bebas text-6xl leading-none text-[#c2551a]">{n}</p>
              <h3 className="font-bebas text-3xl text-[#141210]">{t}</h3>
              <p className="mt-1 text-xs leading-5 text-[#141210]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Shop() {
  const spec = [["Shop area", "1,80,000 sq ft, 3 bays"], ["EOT cranes", "12 × up to 40 t"], ["Beam line", "Ficep CNC drill & saw"], ["Welding", "SAW, MIG, FCAW · AWS D1.1"], ["Galvanising kettle", "13 m × 1.8 m × 2.6 m"], ["Certification", "ISO 3834-2 · EN 1090 EXC3"]];
  return (
    <section id="shop" className={`bg-[#141210] px-5 py-24 md:px-10 ${grit}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden"><Photo photo={p.about} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div>
          <Reveal><h2 className="font-bebas text-7xl text-[#ece5dc]">The shop floor</h2></Reveal>
          <dl className="mt-8 font-plex-mono text-sm">
            {spec.map(([k, v], i) => (
              <Reveal key={k} delay={i * 0.05} className="grid grid-cols-[10rem_1fr] gap-4 border-b border-dashed border-[#ece5dc]/20 py-3">
                <dt className="text-[#ece5dc]/50 uppercase">{k}</dt><dd className="text-[#ece5dc]">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section id="quote" className="bg-[#c2551a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-bebas text-7xl leading-none text-[#141210] md:text-8xl">Send us your drawings.</h2>
          <p className="mt-5 font-plex-mono text-base text-[#141210]">Tonnage estimate in 3 days. Firm price with a fabrication and erection schedule in 7.</p>
        </Reveal>
        <ContactForm
          className="bg-[#141210] p-6 font-plex-mono md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "Structure type", type: "select", options: ["PEB building", "Heavy structural", "Towers", "Pipe rack", "Bridge / FOB", "Other"], required: true, half: true },
            { name: "tons", label: "Approx. tonnage", type: "number", half: true },
            { name: "drawings", label: "Drawings link & site location", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-[11px] tracking-widest text-[#ece5dc]/60 uppercase"
          inputClassName="border border-[#ece5dc]/20 bg-[#1f1b18] px-3.5 py-2.5 text-[#ece5dc] focus:border-[#c2551a]"
          buttonClassName="w-full bg-[#c2551a] py-4 font-bebas text-2xl tracking-wide text-[#141210] hover:bg-[#ece5dc]"
          submitLabel="Request quote"
          successClassName="text-[#ece5dc]"
          successTitle="Drawings received"
          successMessage="Our estimating team will send a tonnage estimate within 3 working days."
        />
      </div>
    </section>
  );
}

function Materials() {
  const m = [
    ["MS plate", "6–100 mm", "IS 2062 E250 / E350"],
    ["Structural sections", "ISMB, ISMC, angles", "Up to 600 mm deep"],
    ["Hollow sections", "SHS / RHS / CHS", "Up to 300 × 300"],
    ["Stainless", "SS 304 / 316", "Sheet, plate and pipe"],
  ];
  return (
    <section id="materials" className="bg-[#1f1b18] px-5 py-24 font-plex-mono text-[#ece5dc] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-bebas text-7xl text-[#ece5dc] md:text-9xl">Stock we cut</h2>
        <div className="mt-10 divide-y divide-[#ece5dc]/15 border-y border-[#ece5dc]/15">
          {m.map(([t, s, g], i) => (
            <Reveal key={t} variant="left" delay={i * 0.07} className="grid gap-2 py-5 md:grid-cols-3">
              <h3 className="font-bebas text-3xl text-[#c2551a]">{t}</h3>
              <p className="self-center">{s}</p>
              <p className="self-center text-[#ece5dc]/60">{g}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Safety() {
  const s = [
    { to: 100, suffix: "%", label: "welders with current certification" },
    { to: 12, suffix: "", label: "toolbox talks every month" },
  ];
  return (
    <section id="safety" className="overflow-hidden bg-[#f2c230] px-5 py-24 font-plex-mono text-[#141210] md:px-10 md:py-32">
      <div className="mx-auto max-w-[100rem]">
        <h2 className="font-bebas text-[clamp(5rem,15vw,16rem)] leading-[0.78] tracking-[-0.02em]">Safety first shift</h2>
        {/* the board by the gate, changed every morning */}
        <div className="mt-10 rounded-lg border-[12px] border-[#141210] bg-[#0f5a35] p-5 text-white md:p-10">
          <div className="flex justify-between gap-2 md:gap-5" role="img" aria-label="1,460 days without a lost-time injury">
            {["1", "4", "6", "0"].map((n, i) => (
              <Reveal key={i} variant="down" delay={i * 0.12} className="relative flex-1"><span className="block bg-[#fdfaf4] text-center font-bebas text-[clamp(6rem,27vw,28rem)] leading-[0.98] text-[#141210] shadow-[0_12px_0_#0004]">{n}</span><span className="absolute -top-3 left-1/2 h-7 w-3 -translate-x-1/2 rounded-full bg-[#9a9a9a]" /></Reveal>
            ))}
          </div>
          <p className="mt-8 font-bebas text-4xl md:text-7xl">days without a lost-time injury</p>
        </div>
        <dl className="mt-10 grid gap-8 sm:grid-cols-2">
          {s.map((x) => <div key={x.label} className="flex items-end gap-5 border-t-[6px] border-[#141210] pt-4"><dd className="font-bebas text-8xl leading-[0.8]"><CountUp to={x.to} suffix={x.suffix} /></dd><dt className="text-lg font-medium">{x.label}</dt></div>)}
        </dl>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#141210] px-5 py-12 font-plex-mono text-xs text-[#ece5dc]/45 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="font-bebas text-[clamp(4rem,16vw,12rem)] leading-none text-[#ece5dc]/10">IRONWORKS</p>
        <div className="mt-4 flex flex-col justify-between gap-3 md:flex-row">
          <p>Ironworks Fabrication Pvt. Ltd. · Talegaon MIDC, Pune 410507</p>
          <a href="mailto:estimating@ironworks.in" className="hover:text-[#c2551a]">estimating@ironworks.in</a>
          <p>© 2026</p>
        </div>
      </div>
    </footer>
  );
}

export default function B2B10() {
  return (
    <div className="bg-[#141210]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Projects />
        <Process />
        <Shop />
        <Materials />
        <Safety />
        <Quote />
      </main>
      <Footer />
    </div>
  );
}
