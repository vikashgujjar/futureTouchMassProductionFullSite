import { CircuitBoard, Gauge, Lightbulb, PlugZap, ShieldCheck, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
/* Volt & Wire Electricals — "Blueprint Tech": navy blueprint grid, cyan linework, spec sheets. */

const p = getPhotos("plumber-02");
const grid = "bg-[linear-gradient(rgba(56,225,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(56,225,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px]";
const links = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Standards", href: "#standards" },
  { label: "Contact", href: "#contact" },
];

const specs = [
  { code: "SVC-01", icon: CircuitBoard, t: "Distribution boards", d: "DB upgrades, RCCB/ELCB protection and load balancing.", photo: p.s.panel, spec: ["Up to 100A", "1Ø / 3Ø", "IS 8828"] },
  { code: "SVC-02", icon: PlugZap, t: "Complete rewiring", d: "Concealed FRLS copper wiring for homes and offices.", photo: p.s.wiring, spec: ["FRLS-H", "ISI copper", "Conduit"] },
  { code: "SVC-03", icon: Lightbulb, t: "Lighting design", d: "Layered LED schemes, dimming and cove lighting.", photo: p.s.lights, spec: ["2700–6500K", "DALI ready", "CRI 90+"] },
  { code: "SVC-04", icon: Gauge, t: "Energy audits", d: "Thermal scanning and power-quality analysis.", photo: p.gallery[2], spec: ["FLIR imaging", "THD report", "Load study"] },
];

function Corner({ className }: { className: string }) {
  return <span aria-hidden className={`absolute size-5 border-[#38e1ff] ${className}`} />;
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#38e1ff]/25 bg-[#071425]/90 font-chakra backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold tracking-widest text-[#d8ecff] uppercase">
          <Zap className="size-5 fill-[#38e1ff] text-[#38e1ff]" aria-hidden /> Volt<span className="text-[#38e1ff]">&amp;</span>Wire
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm tracking-widest text-[#d8ecff]/70 uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#38e1ff]">
              [ {l.label} ]
            </a>
          ))}
        </nav>
        <span className="hidden border border-[#38e1ff]/40 px-3 py-1 font-plex-sans text-xs text-[#38e1ff] lg:inline">Lic. No. EL/KA/2011/4471</span>
        <MobileMenu
          links={links}
          variant="drawer"
          buttonClassName="text-[#38e1ff]"
          panelClassName={`bg-[#071425] text-[#d8ecff] border-l border-[#38e1ff]/30 ${grid}`}
          linkClassName="font-chakra text-3xl uppercase tracking-widest"
        />
      </div>
    </header>
  );
}

function Hero() {
  /* A live circuit. The breaker is a real checkbox: switch it and the page powers up (CSS :has). */
  return (
    <section id="top" className={`group/v relative overflow-clip bg-[#071425] text-[#d8ecff] ${grid}`}>
      <div className="pointer-events-none absolute top-0 right-0 size-[60rem] translate-x-1/4 -translate-y-1/4 rounded-full bg-[#38e1ff] opacity-0 blur-[160px] transition-opacity duration-700 group-has-[#breaker:checked]/v:opacity-25" aria-hidden />
      <div className="relative mx-auto max-w-[1400px] px-5 pt-14 pb-14 lg:pt-16">
        <p className="font-plex-sans text-sm text-[#38e1ff]">{"// Licensed electrical contractors · Bengaluru"}</p>
        <h1 className="mt-4 font-chakra text-[clamp(3rem,10vw,9.6rem)] leading-[0.84] font-bold tracking-[-0.03em] uppercase">
          <span className="block">Wiring done</span>
          <span className="block text-transparent transition-all duration-500 [-webkit-text-stroke:2px_#38e1ff] group-has-[#breaker:checked]/v:text-[#38e1ff] group-has-[#breaker:checked]/v:[text-shadow:0_0_50px_#38e1ffaa]">to spec.</span>
        </h1>
        <div className="mt-6 grid items-end gap-10 lg:-mt-24 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <p className="max-w-lg font-plex-sans text-lg text-[#d8ecff]/80">
              Residential and commercial electrical works designed, installed and certified by graduate engineers. No
              loose ends — literally.
            </p>
            <dl className="mt-8 grid max-w-md grid-cols-3 border border-[#38e1ff]/30 font-plex-sans text-sm">
              {[["Voltage", "230/415V"], ["Standard", "IS 732"], ["Warranty", "5 years"]].map(([k, v]) => (
                <div key={k} className="border-r border-[#38e1ff]/30 p-3 last:border-r-0">
                  <dt className="text-xs text-[#38e1ff]">{k}</dt>
                  <dd className="mt-1 font-chakra font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="relative p-4">
              <Corner className="top-0 left-0 border-t-2 border-l-2" />
              <Corner className="top-0 right-0 border-t-2 border-r-2" />
              <Corner className="bottom-0 left-0 border-b-2 border-l-2" />
              <Corner className="right-0 bottom-0 border-r-2 border-b-2" />
              <Photo photo={p.hero} priority sizes="(min-width:1024px) 55vw, 100vw" frameClassName="aspect-[4/3]" className="brightness-[0.45] saturate-0 transition duration-700 group-has-[#breaker:checked]/v:brightness-100 group-has-[#breaker:checked]/v:saturate-100" />
              <svg viewBox="0 0 600 450" className="absolute inset-4 size-[calc(100%-2rem)]" fill="none" aria-hidden>
                <path d="M0 390H120V330H260V400H430V300H600" stroke="#38e1ff" strokeOpacity="0.35" strokeWidth="2" />
                <path className="fx-dash opacity-0 transition-opacity duration-300 group-has-[#breaker:checked]/v:opacity-100" d="M0 390H120V330H260V400H430V300H600" stroke="#7df0ff" strokeWidth="4" />
                {[[120, 330], [260, 400], [430, 300]].map(([x, y]) => (
                  <circle key={x} cx={x} cy={y} r="7" fill="#071425" stroke="#38e1ff" strokeWidth="3" />
                ))}
              </svg>
              <p className="mt-3 flex justify-between font-plex-sans text-xs text-[#38e1ff]/90">
                <span>FIG. 01 — Panel retrofit, Whitefield</span>
                <span>SCALE 1:1</span>
              </p>
            </div>
            <label className="absolute -top-6 right-8 z-10 flex cursor-pointer items-center gap-4 border-2 border-[#38e1ff] bg-[#0a1b31] py-3 pr-5 pl-3 font-chakra text-sm font-semibold tracking-widest uppercase shadow-[0_16px_40px_rgb(0_0_0/.5)] has-focus-visible:outline-2 has-focus-visible:outline-offset-4">
              <input id="breaker" type="checkbox" defaultChecked className="peer sr-only" />
              <span className="relative block h-16 w-9 rounded-sm bg-[#02070f] ring-1 ring-[#38e1ff]/50 after:absolute after:inset-x-1 after:bottom-1 after:h-7 after:rounded-sm after:bg-[#5c6f85] after:transition-all after:duration-200 after:content-[''] peer-checked:after:bottom-8 peer-checked:after:bg-[#38e1ff] peer-checked:after:shadow-[0_0_20px_#38e1ff]" aria-hidden />
              <span className="hidden text-[#38e1ff] peer-checked:block">Main on</span>
              <span className="block text-[#8ea6c0] peer-checked:hidden">Main off</span>
            </label>
          </div>
        </div>
      </div>
      <Marquee className="border-y border-[#38e1ff]/25 py-3 font-chakra text-sm tracking-[0.3em] text-[#38e1ff] uppercase" speed={40}>
        {["Residential", "Commercial", "Industrial", "EV charging", "Solar integration", "Earthing", "Surge protection", "CEIG approvals"].map((t) => (
          <span key={t} className="mx-6">⏚ {t}</span>
        ))}
      </Marquee>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#0a1b31] px-5 py-24 text-[#d8ecff]">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-chakra text-4xl font-bold uppercase md:text-5xl">Service spec sheets</h2>
          <p className="max-w-sm font-plex-sans text-[#d8ecff]/60">Each service ships with a single-line diagram and test report.</p>
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-2">
          {specs.map((s) => (
            <StaggerItem key={s.code} className="group grid grid-cols-5 overflow-hidden border border-[#38e1ff]/25 bg-[#071425] transition hover:border-[#38e1ff]">
              <Photo photo={s.photo} sizes="(min-width:768px) 20vw, 40vw" frameClassName="col-span-2 min-h-[220px]" className="saturate-50 transition group-hover:saturate-100" />
              <div className="col-span-3 flex flex-col p-6">
                <div className="flex items-center justify-between font-plex-sans text-xs text-[#38e1ff]">
                  <span>{s.code}</span>
                  <s.icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-chakra text-2xl font-semibold uppercase">{s.t}</h3>
                <p className="mt-2 flex-1 font-plex-sans text-sm text-[#d8ecff]/65">{s.d}</p>
                <ul className="mt-4 flex flex-wrap gap-2 font-plex-sans text-xs">
                  {s.spec.map((x) => (
                    <li key={x} className="border border-[#38e1ff]/40 px-2 py-1 text-[#38e1ff]">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Projects() {
  const pr = [
    { t: "Tech park floor fit-out", l: "Outer Ring Road", k: "420 kW", d: "28 days", photo: p.about },
    { t: "Villa automation & rewiring", l: "Sarjapur", k: "38 kW", d: "12 days", photo: p.gallery[0] },
    { t: "Restaurant kitchen 3-phase", l: "Indiranagar", k: "75 kW", d: "6 days", photo: p.gallery[1] },
  ];
  return (
    <section id="projects" className={`bg-[#071425] px-5 py-24 text-[#d8ecff] ${grid}`}>
      <div className="mx-auto max-w-7xl">
        <h2 className="font-chakra text-4xl font-bold uppercase md:text-5xl">Recent projects</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pr.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.1} className="border border-[#38e1ff]/25 bg-[#071425]/80 p-3">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" />
              <div className="p-3">
                <p className="font-plex-sans text-xs text-[#38e1ff]">PRJ-{2026 - i}-{17 + i * 9}</p>
                <h3 className="mt-2 font-chakra text-xl font-semibold uppercase">{x.t}</h3>
                <dl className="mt-4 grid grid-cols-3 gap-2 font-plex-sans text-xs">
                  <div><dt className="text-[#d8ecff]/50">Site</dt><dd>{x.l}</dd></div>
                  <div><dt className="text-[#d8ecff]/50">Load</dt><dd>{x.k}</dd></div>
                  <div><dt className="text-[#d8ecff]/50">Build</dt><dd>{x.d}</dd></div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Standards() {
  const items = ["Class-A licensed contractor (KA)", "CEIG approval support", "IS 732 & NBC 2016 compliant", "Earth resistance tested < 1Ω", "Insulation resistance report", "5-year workmanship warranty"];
  return (
    <section id="standards" className="bg-[#0a1b31] px-5 py-24 text-[#d8ecff]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
        <Reveal>
          <ShieldCheck className="size-10 text-[#38e1ff]" aria-hidden />
          <h2 className="mt-6 font-chakra text-4xl font-bold uppercase">Built to standard. Tested before handover.</h2>
          <ul className="mt-8 space-y-3 font-plex-sans">
            {items.map((x, i) => (
              <li key={x} className="flex items-center gap-4 border-b border-[#38e1ff]/15 pb-3">
                <span className="font-chakra text-xs text-[#38e1ff]">{String(i + 1).padStart(2, "0")}</span> {x}
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {p.team.slice(0, 2).map((t, i) => (
            <Reveal key={t.id || i} variant="up" delay={i * 0.15} className={i ? "mt-12" : ""}>
              <Photo photo={t} sizes="25vw" frameClassName="aspect-[3/4]" className="saturate-50" />
              <p className="mt-2 font-plex-sans text-xs text-[#38e1ff]">{["R. Venkatesh, B.E. — Lead engineer", "S. Nayak — Site supervisor"][i]}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={`bg-[#071425] px-5 py-24 text-[#d8ecff] ${grid}`}>
      <div className="mx-auto max-w-4xl border border-[#38e1ff]/40 bg-[#071425] p-8 md:p-12">
        <p className="font-plex-sans text-sm text-[#38e1ff]">{"// REQUEST A SITE SURVEY"}</p>
        <h2 className="mt-3 font-chakra text-4xl font-bold uppercase">Tell us about the job</h2>
        <ContactForm
          className="mt-8 font-plex-sans"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "Property type", type: "select", options: ["Apartment", "Independent house / villa", "Office", "Retail / restaurant", "Industrial"], required: true, half: true },
            { name: "service", label: "Service", type: "select", options: specs.map((s) => `${s.code} — ${s.t}`), required: true, half: true },
            { name: "details", label: "Scope / load details", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-xs uppercase tracking-widest text-[#38e1ff]"
          inputClassName="border border-[#38e1ff]/30 bg-[#0a1b31] px-4 py-3 text-[#d8ecff] focus:border-[#38e1ff]"
          buttonClassName="bg-[#38e1ff] px-8 py-4 font-chakra font-bold tracking-widest text-[#071425] uppercase hover:bg-white"
          submitLabel="Submit request"
          successTitle="Request logged."
          successMessage="An engineer will call within 4 working hours to schedule your survey."
        />
      </div>
    </section>
  );
}

function Procedure() {
  const steps = [
    ["SURVEY", "On-site inspection, IR thermal scan of the DB and earth-resistance test.", "M10 40a24 24 0 1 1 34 0 24 24 0 0 1-34 0M46 46 64 64"],
    ["LOAD CALC", "Connected load and diversity worked out; cable and breaker sizes specified.", "M6 34h12l6-16 12 32 8-24 5 8h15"],
    ["INSTALL", "Concealed or surface runs, colour-coded, labelled circuit by circuit.", "M8 20h26v28h28M8 34h14v28h40M34 8v12"],
    ["TEST & CERTIFY", "Insulation resistance, RCD trip time and polarity, with a signed test sheet.", "M12 36 28 52 60 16"],
  ];
  return (
    <section id="procedure" className={`overflow-clip bg-[#071425] py-24 text-[#d8ecff] md:py-32 ${grid}`}>
      <div className="mx-auto max-w-[1400px] px-5">
        <p className="font-plex-sans text-xs tracking-[0.3em] text-[#38e1ff]">SPEC 04 · METHOD STATEMENT</p>
        <h2 className="mt-2 font-chakra text-5xl font-bold uppercase md:text-7xl">Single-line diagram</h2>
        <div className="relative mt-16 md:mt-24">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-[120px] w-full md:block" fill="none" aria-hidden>
            <path d="M0 60H1200" stroke="#38e1ff" strokeOpacity="0.25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path className="fx-draw" pathLength={1} d="M0 60H1200" stroke="#38e1ff" strokeWidth="5" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative grid gap-12 md:grid-cols-4 md:gap-6">
            {steps.map(([t, d, icon], i) => (
              <li key={t} className="relative">
                <Reveal variant="scale" delay={i * 0.12}>
                  <span className="grid size-[120px] place-items-center rounded-full border-2 border-[#38e1ff] bg-[#0a1b31] shadow-[0_0_40px_rgb(56_225_255/.25)]">
                    <svg viewBox="0 0 70 70" className="size-16" fill="none" stroke="#7df0ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path className="fx-draw" pathLength={1} d={icon} />
                    </svg>
                  </span>
                  <span className="mt-4 ml-[59px] block h-14 w-0.5 bg-[#38e1ff]/50" aria-hidden />
                  <h3 className="mt-4 font-chakra text-2xl font-bold"><span className="text-[#38e1ff]">Q{i + 1}</span> {t}</h3>
                  <p className="mt-2 max-w-xs font-plex-sans text-sm leading-relaxed text-[#d8ecff]/80">{d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function RateCard() {
  const rates = [
    ["Point wiring (new)", "per point", "₹650"],
    ["DB upgrade with RCBO", "per DB", "from ₹7,800"],
    ["Earthing pit (chemical)", "per pit", "₹6,500"],
    ["EV charger point, 7.4 kW", "fixed", "₹9,900"],
    ["Fault-finding visit", "first hour", "₹499"],
  ];
  return (
    <section id="rates" className="bg-[#0a1b31] px-5 py-24 text-[#d8ecff]">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-chakra text-4xl font-bold uppercase md:text-5xl">Rate card</h2>
        <Reveal className="mt-10 border border-[#38e1ff]/40">
          <table className="w-full font-plex-sans text-sm">
            <thead>
              <tr className="border-b border-[#38e1ff]/40 text-left text-xs tracking-widest text-[#38e1ff]">
                <th className="p-4 font-normal">ITEM</th>
                <th className="hidden p-4 font-normal sm:table-cell">UNIT</th>
                <th className="p-4 text-right font-normal">RATE</th>
              </tr>
            </thead>
            <tbody>
              {rates.map(([a, u, r]) => (
                <tr key={a} className="border-b border-[#38e1ff]/15 last:border-0">
                  <td className="p-4">{a}</td>
                  <td className="hidden p-4 text-[#d8ecff]/60 sm:table-cell">{u}</td>
                  <td className="p-4 text-right font-chakra text-lg text-[#38e1ff]">{r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-4 font-plex-sans text-xs text-[#d8ecff]/50">Rates exclude materials and GST. Materials are billed at MRP with receipts.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#38e1ff]/25 bg-[#071425] px-5 py-12 font-plex-sans text-sm text-[#d8ecff]/60">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <p className="font-chakra text-lg font-bold tracking-widest text-[#d8ecff] uppercase">Volt&amp;Wire</p>
        <p>No. 88, 2nd Cross, HSR Layout Sector 6<br />Bengaluru 560102</p>
        <p>
          <a href="tel:+918049876543" className="hover:text-[#38e1ff]">+91 80 4987 6543</a>
          <br />
          <a href="mailto:projects@voltandwire.in" className="hover:text-[#38e1ff]">projects@voltandwire.in</a>
        </p>
        <p className="font-chakra text-xs tracking-widest text-[#38e1ff] uppercase md:text-right">12.9116° N, 77.6389° E</p>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs">© 2026 Volt &amp; Wire Electricals LLP</p>
    </footer>
  );
}

export default function Plumber02() {
  return (
    <div className="bg-[#071425]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Standards />
        <Procedure />
        <RateCard />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
