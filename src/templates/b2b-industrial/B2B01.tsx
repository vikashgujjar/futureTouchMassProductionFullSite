import { ArrowUpRight, Cog, Crosshair, Gauge, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
/* Apex Precision Engineering — "Engineering Precision": steel grey, safety orange, drawing-sheet grid, mono tolerances. IBM Plex Sans + JetBrains Mono. */

const p = getPhotos("b2b-01");
const links = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Machines", href: "#machines" },
  { label: "Quality", href: "#quality" },
  { label: "RFQ", href: "#rfq" },
];
const grid = "[background-image:linear-gradient(#14181c0d_1px,transparent_1px),linear-gradient(90deg,#14181c0d_1px,transparent_1px)] [background-size:24px_24px]";

const machines = [
  ["DMG MORI DMU 65", "5-axis VMC", "650 × 650 × 560", "±0.005"],
  ["Mazak Integrex i-200", "Mill-turn", "Ø658 × 1,519", "±0.008"],
  ["Haas VF-4SS", "3-axis VMC", "1,270 × 508 × 635", "±0.010"],
  ["Citizen L32", "Swiss-type lathe", "Ø32 bar", "±0.005"],
  ["Trumpf TruLaser 3030", "Fibre laser", "3,000 × 1,500", "±0.050"],
  ["Zeiss Contura", "CMM", "700 × 1,000 × 600", "1.8 µm"],
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#14181c]/15 bg-[#eef0f2]/95 font-plex-sans backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2.5 font-semibold text-[#14181c]">
          <Crosshair className="size-6 text-[#ff5f1f]" aria-hidden />
          <span>APEX <span className="font-jetbrains text-xs text-[#14181c]/50">PRECISION ENGG.</span></span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 font-jetbrains text-xs tracking-wider text-[#14181c]/70 uppercase md:flex">
          {links.slice(0, 3).map((l, i) => <a key={l.href} href={l.href} className="hover:text-[#ff5f1f]"><span className="text-[#ff5f1f]">0{i + 1}</span> {l.label}</a>)}
          <a href="#rfq" className="bg-[#14181c] px-4 py-2.5 text-white hover:bg-[#ff5f1f]">Submit RFQ</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#14181c]" panelClassName="bg-[#eef0f2] text-[#14181c] border-b border-[#14181c]/15" linkClassName="font-jetbrains text-lg uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  const shaft = "M60 190H200V150H420V110H760V150H980V175H1180V215H980V240H760V280H420V240H200V200H60Z";
  return (
    <section id="top" className={`relative overflow-hidden bg-[#eef0f2] px-5 pt-8 pb-16 text-[#14181c] md:px-10 ${grid}`}>
      <div className="mx-auto max-w-[96rem]">
        <h1 className="font-plex-sans text-[clamp(2.4rem,5.6vw,5.6rem)] leading-[0.95] font-semibold tracking-[-0.05em]">Precision CNC machining to <span className="mt-1 block font-jetbrains text-[clamp(4.6rem,20.5vw,21rem)] leading-[0.82] tracking-[-0.1em] whitespace-nowrap text-[#e0480c]">±0.005<span className="ml-[0.12em] text-[0.3em] tracking-[-0.05em] text-[#14181c]">mm.</span></span></h1>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1fr_20rem]">
          {/* a shaft being turned: the tool passes, the raw bar becomes the part */}
          <svg viewBox="0 0 1240 380" className="w-full" role="img" aria-label="Technical drawing of a stepped shaft being turned on a lathe, with its dimensions">
            <defs><pattern id="b1-hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V12" stroke="#14181c" strokeWidth="2" /></pattern></defs>
            <path d="M20 195H1220" stroke="#e0480c" strokeWidth="2" strokeDasharray="26 8 6 8" />
            <path d={shaft} fill="#fff" stroke="#14181c" strokeWidth="5" strokeLinejoin="round" />
            <path d="M200 150V240M420 110V280M760 110V280M980 150V240" stroke="#14181c" strokeWidth="3" />
            <g className="animate-[turn-stock_8s_cubic-bezier(0.6,0,0.3,1)_0.6s_infinite_alternate_both]"><rect x="60" y="100" width="1120" height="190" fill="url(#b1-hatch)" fillOpacity="0.5" stroke="#14181c" strokeWidth="3" /></g>
            <g className="animate-[turn-tool_8s_cubic-bezier(0.6,0,0.3,1)_0.6s_infinite_alternate_both]"><path d="M60 100 30 40V0H90V40Z" fill="#e0480c" /><circle cx="60" cy="100" r="9" fill="#ffd9c7" stroke="#e0480c" strokeWidth="4" /></g>
            <g stroke="#14181c" strokeWidth="2.5" fill="none">
              <path pathLength={1} className="fx-draw-in" d="M420 290V350M760 290V350M420 338H760" /><path pathLength={1} className="fx-draw-in" d="M60 210V350M1180 225V374M60 364H1180" />
            </g>
            <g fontFamily="var(--font-jetbrains)" fontSize="24" fontWeight="600" fill="#14181c"><rect x="510" y="322" width="166" height="32" fill="#eef0f2" /><text x="593" y="346" textAnchor="middle">Ø 24.000</text></g>
          </svg>
          {/* detail A, blown up */}
          <div className="relative mx-auto w-full max-w-[20rem] lg:-mt-20">
            <div className="relative aspect-square overflow-hidden rounded-full border-[5px] border-[#14181c]"><Photo photo={p.hero} priority sizes="20rem" className="object-cover" frameClassName="absolute inset-0" /></div>
            <p className="absolute -bottom-3 left-0 bg-[#14181c] px-4 py-2 font-jetbrains text-sm text-white">DETAIL A · Ra 0.4 µm</p>
          </div>
        </div>
        <div className="mt-12 grid border-2 border-[#14181c] bg-white font-plex-sans md:grid-cols-[1.5fr_1.2fr_1fr]">
          <p className="p-6 text-lg font-medium">Prototype to production runs of 50,000 parts for aerospace, medical and automotive OEMs. AS9100D and ISO 13485 certified.</p>
          <dl className="grid grid-cols-3 border-[#14181c] font-jetbrains max-md:border-y-2 md:border-x-2">
            {[["Lead time", "7", " days"], ["First-pass yield", "99.4", "%"], ["Parts shipped", "2.1", "M"]].map(([l, n, s]) => (
              <div key={l} className="border-[#14181c] p-4 not-last:border-r-2"><dt className="text-xs">{l}</dt><dd className="mt-2 text-2xl font-semibold tracking-tight whitespace-nowrap">{n}<span className="text-[#c93d07]">{s}</span></dd></div>
            ))}
          </dl>
          <div className="grid font-jetbrains text-sm font-semibold uppercase">
            <a href="#rfq" className="flex items-center justify-between gap-2 bg-[#c93d07] px-6 py-5 text-white hover:bg-[#14181c]">Request a quote <ArrowUpRight className="size-5" aria-hidden /></a>
            <a href="#machines" className="px-6 py-5 hover:bg-[#14181c] hover:text-white">Machine list</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const c = [
    [p.gallery[3], "5-axis milling", "Complex prismatic parts in one setup: impellers, manifolds, housings."],
    [p.gallery[4], "Mill-turn & Swiss", "Shafts, pins and implants from Ø1 to Ø300 mm bar."],
    [p.gallery[0], "Laser & sheet metal", "Fibre laser cutting and CNC bending up to 12 mm MS."],
    [p.gallery[5], "Finishing & assembly", "Anodising, passivation, laser marking and kitting."],
  ] as const;
  return (
    <section id="capabilities" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-plex-sans text-4xl font-semibold text-[#14181c] md:text-5xl">Capabilities</h2>
          <p className="font-jetbrains text-xs tracking-widest text-[#14181c]/50 uppercase">Al · SS · Ti · Inconel · PEEK · Brass</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-px bg-[#14181c]/15 sm:grid-cols-2 lg:grid-cols-4">
          {c.map(([ph, t, d], i) => (
            <StaggerItem key={t} as="article" className="group bg-white p-5">
              <p className="font-jetbrains text-xs text-[#ff5f1f]">CAP-0{i + 1}</p>
              <div className="relative mt-3 aspect-[4/3] overflow-hidden">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover grayscale transition duration-500 group-hover:grayscale-0" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-4 font-plex-sans text-xl font-semibold text-[#14181c]">{t}</h3>
              <p className="mt-1 text-sm text-[#14181c]/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Machines() {
  return (
    <section id="machines" className="bg-[#14181c] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-plex-sans text-4xl font-semibold text-white md:text-5xl">Machine list</h2></Reveal>
        <Reveal delay={0.1} className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left font-jetbrains text-sm text-white/80">
            <thead>
              <tr className="border-b border-[#ff5f1f] text-xs tracking-widest text-[#ff5f1f] uppercase">
                <th className="py-3 pr-4 font-normal">Machine</th><th className="py-3 pr-4 font-normal">Type</th><th className="py-3 pr-4 font-normal">Envelope (mm)</th><th className="py-3 font-normal">Tolerance (mm)</th>
              </tr>
            </thead>
            <tbody>
              {machines.map(([m, t, e, tol]) => (
                <tr key={m} className="border-b border-white/10 hover:bg-white/5">
                  <td className="py-4 pr-4 text-white">{m}</td><td className="py-4 pr-4">{t}</td><td className="py-4 pr-4">{e}</td><td className="py-4 text-[#ff5f1f]">{tol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-[1fr_1.4fr]">
          <Reveal className="relative aspect-[4/3] overflow-hidden"><Parallax offset={30} className="absolute inset-0"><Photo photo={p.s.machinery} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute -inset-8" /></Parallax></Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-px self-center bg-white/10">
            {[[42, "", "CNC machines"], [3, "", "shifts, 24 × 6"], [68000, "", "sq ft plant"], [180, "+", "OEM customers"]].map(([n, s, l]) => (
              <div key={l as string} className="bg-[#14181c] p-6">
                <CountUp to={n as number} suffix={s as string} className="font-jetbrains text-4xl text-white" />
                <p className="mt-1 font-plex-sans text-sm text-white/55">{l as string}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Quality() {
  const q = [
    [ShieldCheck, "AS9100D · ISO 13485 · IATF 16949", "Certified quality systems audited annually by TÜV SÜD."],
    [Gauge, "100% CMM on critical features", "Zeiss CMM reports and PPAP Level 3 documentation with every first article."],
    [Cog, "Full material traceability", "Mill test certificates and heat numbers tracked to each serialised part."],
  ] as const;
  return (
    <section id="quality" className={`bg-[#eef0f2] px-5 py-24 md:px-10 ${grid}`}>
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden border border-[#14181c]/20"><Photo photo={p.gallery[2]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div>
          <Reveal><h2 className="font-plex-sans text-4xl font-semibold text-[#14181c] md:text-5xl">Measured, not assumed.</h2></Reveal>
          <ul className="mt-8 space-y-4">
            {q.map(([Icon, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="flex gap-4 border-l-2 border-[#ff5f1f] bg-white p-5">
                <Icon className="size-6 shrink-0 text-[#ff5f1f]" aria-hidden />
                <div><h3 className="font-semibold text-[#14181c]">{t}</h3><p className="mt-1 text-sm text-[#14181c]/60">{d}</p></div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Rfq() {
  return (
    <section id="rfq" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="font-jetbrains text-xs tracking-widest text-[#ff5f1f] uppercase">Request for quotation</p>
          <h2 className="mt-3 font-plex-sans text-4xl font-semibold text-[#14181c] md:text-5xl">Quote in 48 hours.</h2>
          <p className="mt-4 text-[#14181c]/65">Share a drawing link (STEP, IGES or PDF) with quantities. All files are covered by our standard NDA.</p>
          <p className="mt-8 font-jetbrains text-sm text-[#14181c]">rfq@apexprecision.in<br />+91 20 6712 4400</p>
        </Reveal>
        <ContactForm
          className="border border-[#14181c]/15 bg-[#eef0f2] p-6 font-plex-sans md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "name", label: "Engineer / buyer", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "material", label: "Material", type: "select", options: ["Aluminium 6061 / 7075", "Stainless 304 / 316 / 17-4", "Titanium Gr 5", "Inconel 718", "Engineering plastics", "Other"], required: true, half: true },
            { name: "qty", label: "Quantity", type: "number", required: true, half: true },
            { name: "tol", label: "Tightest tolerance (mm)", type: "text", placeholder: "e.g. ±0.01", half: true },
            { name: "drawing", label: "Drawing link", type: "text", placeholder: "Drive / Dropbox / WeTransfer URL" },
            { name: "notes", label: "Notes", type: "textarea", rows: 3 },
          ]}
          labelClassName="font-jetbrains text-[11px] tracking-widest text-[#14181c]/70 uppercase"
          inputClassName="border border-[#14181c]/20 bg-white px-3.5 py-2.5 text-[#14181c] focus:border-[#ff5f1f]"
          buttonClassName="w-full bg-[#ff5f1f] py-4 font-jetbrains text-sm tracking-widest text-white uppercase hover:bg-[#14181c]"
          submitLabel="Submit RFQ"
          successClassName="text-[#14181c]"
          successTitle="RFQ logged"
          successMessage="An applications engineer will review your drawing and send a quote within 48 hours."
        />
      </div>
    </section>
  );
}

function Industries() {
  const i = [
    ["Automotive", "Transmission shafts, brake components, EV motor housings", "M20 100H60V80H110V60H190V80H240V100H280M20 100V120H60V140H110V160H190V140H240V120H280V100M60 100V120M110 80V140M190 80V140M240 100V120"],
    ["Aerospace", "Brackets and fittings in titanium and 7075 aluminium", "M40 180V60L90 20H130V130L260 150V180ZM130 60 200 140M70 80a12 12 0 1 0 .1 0M210 156a9 9 0 1 0 .1 0M170 152a9 9 0 1 0 .1 0"],
    ["Medical", "Implant-grade stainless and PEEK instrument parts", "M40 90V130H70V122L250 114 276 110 250 106 70 98V90ZM86 92 96 128M106 92 116 127M126 93 136 126M146 94 156 125M166 95 176 124M186 96 196 123M206 97 216 122M226 99 236 121M40 110H56"],
    ["Energy", "Valve bodies, flanges and turbine components", "M150 20a90 90 0 1 0 .1 0M150 65a45 45 0 1 0 .1 0M150 32a8 8 0 1 0 .1 0M150 172a8 8 0 1 0 .1 0M80 102a8 8 0 1 0 .1 0M220 102a8 8 0 1 0 .1 0M101 52a8 8 0 1 0 .1 0M199 52a8 8 0 1 0 .1 0M101 152a8 8 0 1 0 .1 0M199 152a8 8 0 1 0 .1 0"],
  ];
  return (
    <section id="industries" className="bg-[#123a8c] px-5 py-24 font-plex-sans text-white [background-image:linear-gradient(#ffffff1c_1px,transparent_1px),linear-gradient(90deg,#ffffff1c_1px,transparent_1px)] [background-size:32px_32px] md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="max-w-5xl text-5xl leading-[0.92] font-semibold tracking-[-0.055em] md:text-8xl">Industries we machine for</h2>
        {/* one part each, drawn on the blueprint */}
        <ul className="mt-14 grid border-2 border-white sm:grid-cols-2 lg:grid-cols-4">
          {i.map(([t, d, path]) => (
            <li key={t} className="group border border-white p-6 transition-colors duration-300 hover:bg-white hover:text-[#123a8c] md:p-8">
              <svg viewBox="0 0 300 220" className="w-full" aria-hidden><path pathLength={1} d={path} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" className="fx-draw" /></svg>
              <h3 className="mt-6 text-3xl font-semibold tracking-tight">{t}</h3>
              <p className="mt-2 text-lg">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Workflow() {
  const s = [
    ["N10", "G00 X0 Z5", "Drawing review", "DFM feedback within 24 hours of your RFQ."],
    ["N20", "G01 X24.0 F0.1", "First article", "Sample parts with a full dimensional report."],
    ["N30", "G71 U1.5 R0.5", "Production", "SPC on critical dimensions, every batch."],
    ["N40", "M30", "Dispatch", "Packed to spec with CoC and material certs."],
  ];
  return (
    <section id="workflow" className="overflow-hidden bg-[#14181c] px-5 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="font-plex-sans text-5xl leading-[0.92] font-semibold tracking-[-0.055em] md:text-8xl">From drawing to dispatch</h2>
        {/* the job, as the machine reads it */}
        <ol className="mt-14 font-jetbrains">
          {s.map(([n, g, t, d], i) => (
            <li key={n} className="group grid items-baseline gap-x-8 gap-y-2 border-t border-white/40 py-7 transition-colors hover:bg-[#e0480c] md:grid-cols-[5rem_18rem_1fr_1fr] md:px-5">
              <span className="text-xl text-[#ff8a5c] group-hover:text-white">{n}</span>
              <span className="text-xl max-md:hidden">{g}<span className={`ml-1 ${i === 3 ? "fx-blink" : "hidden"}`} aria-hidden>▌</span></span>
              <Reveal variant="clip-x" delay={i * 0.08}><h3 className="text-3xl font-semibold tracking-[-0.06em] md:text-5xl">({t})</h3></Reveal>
              <p className="font-plex-sans text-lg">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#14181c] px-5 py-10 font-jetbrains text-xs text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="text-white">APEX PRECISION ENGINEERING PVT. LTD.</p>
        <p>Plot 14, MIDC Chakan Phase II, Pune 410501</p>
        <p>GSTIN 27AAKCA4412M1Z8</p>
      </div>
    </footer>
  );
}

export default function B2B01() {
  return (
    <div className="bg-[#eef0f2]">
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <Machines />
        <Quality />
        <Industries />
        <Workflow />
        <Rfq />
      </main>
      <Footer />
    </div>
  );
}
