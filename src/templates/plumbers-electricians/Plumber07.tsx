import { ArrowRight, Building2, Factory, HardHat, Hospital, Hotel, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* PipeLine Masters — "Corporate Utility": slate & safety orange, MEP contractor credentials. */

const p = getPhotos("plumber-07");
const links = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Sectors", href: "#sectors" },
  { label: "Projects", href: "#projects" },
  { label: "Safety", href: "#safety" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 font-manrope">
      <div className="hidden bg-[#141b23] text-xs text-white/60 md:block">
        <div className="mx-auto flex max-w-7xl justify-between px-5 py-2">
          <p>ISO 9001:2015 · ISO 45001:2018 · Class-I MEP contractor</p>
          <p>
            <a href="tel:+912266554400" className="hover:text-white">+91 22 6655 4400</a> · <a href="mailto:tenders@pipelinemasters.com" className="hover:text-white">tenders@pipelinemasters.com</a>
          </p>
        </div>
      </div>
      <div className="border-b border-white/10 bg-[#1e2833]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3 text-white">
            <span className="flex gap-0.5" aria-hidden>
              <span className="h-7 w-2 bg-[#ff7a1a]" />
              <span className="h-7 w-2 bg-[#ff7a1a]/60" />
              <span className="h-7 w-2 bg-[#ff7a1a]/30" />
            </span>
            <span className="leading-none font-extrabold tracking-tight">
              PIPELINE
              <br />
              <span className="text-xs font-semibold tracking-[0.3em] text-white/60">MASTERS</span>
            </span>
          </a>
          <nav aria-label="Primary" className="hidden gap-7 text-sm font-semibold text-white/75 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#ff7a1a]">
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden bg-[#ff7a1a] px-5 py-3 text-sm font-bold text-[#1e2833] hover:bg-white lg:inline-block">
            Request a proposal
          </a>
          <MobileMenu
            links={links}
            variant="dropdown"
            buttonClassName="text-white"
            panelClassName="bg-[#1e2833] text-white"
            linkClassName="font-manrope text-lg font-semibold"
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  /* The building, exploded: every floor plate lifts to show the services inside. */
  const floors = [
    { t: "Plant & solar", c: "#ff7a1a", d: "M60 50h50v24H60ZM140 40h60v30h-60ZM240 60h70v20h-70Z" },
    { t: "HVAC & BMS", c: "#8fb7d9", d: "M40 60H340M90 60V30M190 60V90M290 60V30" },
    { t: "Power & data", c: "#ffd23f", d: "M40 40H190V80H340M120 40V90M260 80V30" },
    { t: "Water & fire", c: "#46c8f0", d: "M40 80H120V40H260V80H340M190 40V90" },
  ];
  return (
    <section id="top" className="relative overflow-clip bg-[#141b23] font-manrope text-white">
      <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-25 grayscale" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#141b23_30%,#141b23cc_60%,#141b2366)]" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-6 px-5 py-14 lg:min-h-[82vh] lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold tracking-widest text-[#ff7a1a] uppercase">
            <HardHat className="size-4" aria-hidden /> MEP contractors since 1996
          </p>
          <h1 className="mt-5 text-[clamp(2.7rem,6.3vw,6.2rem)] leading-[0.94] font-extrabold tracking-[-0.045em]">
            Buildings that can&apos;t afford <span className="text-[#ff7a1a]">downtime.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/75">
            Design-build plumbing and electrical for hospitals, hotels, IT parks and factories. 340+ projects delivered
            across 14 states — on programme, to spec, with zero lost-time incidents since 2019.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="inline-flex items-center gap-2 bg-[#ff7a1a] px-7 py-4 font-bold text-[#141b23] transition hover:bg-white">Request a proposal <ArrowRight className="size-4" aria-hidden /></a>
            <a href="#projects" className="border border-white/40 px-7 py-4 font-bold transition hover:border-[#ff7a1a]">View projects</a>
          </div>
        </div>
        <ul className="group relative mx-auto h-[430px] w-full max-w-[560px] md:h-[600px]" aria-label="Services on every floor">
          {floors.map((f, i) => (
            <li key={f.t} className="absolute inset-x-0" style={{ top: `${i * 22}%`, zIndex: 10 - i }}>
              <Reveal variant="down" delay={0.45 - i * 0.12}>
                <div className="fx-bob" style={vars({ "--fx-t": "4s", "--fx-y": `${-14 + i * 4}px`, "--fx-d": `${i * 0.2}s` })}>
                  <svg viewBox="0 0 560 260" className="w-full" aria-hidden>
                    <path d="M280 6 548 126 280 246 12 126Z" fill="#22303d" stroke={f.c} strokeWidth="2.5" />
                    <path d="M12 126v16l268 118v-14ZM548 126v16L280 260v-14Z" fill="#0c1117" stroke={f.c} strokeWidth="1.5" />
                    <g transform="matrix(0.69 0.31 -0.69 0.31 292 24)" fill={i ? "none" : f.c} stroke={f.c} strokeWidth="7" strokeLinejoin="round">
                      <path className={i ? "fx-dash" : ""} style={vars({ "--fx-dash": "22 8", "--fx-t": "2s" })} d={f.d} transform="scale(1 2.6) translate(0 10)" vectorEffect="non-scaling-stroke" />
                    </g>
                  </svg>
                </div>
              </Reveal>
              <p className="absolute top-[38%] right-0 flex items-center gap-2 bg-[#141b23] py-1 pl-2 text-xs font-bold md:text-sm" style={{ color: f.c }}>
                <span className="h-px w-6 bg-current md:w-10" aria-hidden /> {f.t}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative border-t border-white/10 bg-[#ff7a1a] text-[#141b23]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4">
          {[
            { n: 340, s: "+", l: "Projects delivered" },
            { n: 28, s: "", l: "Years in operation" },
            { n: 1150, s: "", l: "Skilled workforce" },
            { n: 14, s: "", l: "States served" },
          ].map((x) => (
            <div key={x.l} className="border-r border-[#141b23]/25 px-5 py-6 last:border-r-0">
              <CountUp to={x.n} suffix={x.s} className="text-5xl font-extrabold tracking-tight" />
              <p className="mt-1 text-sm font-semibold">{x.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const c = [
    { t: "Plumbing & drainage", d: "Water supply, STP/WTP connections, storm water and sanitary systems.", photo: p.s.pipes },
    { t: "HT/LT electrical", d: "Substations, LT panels, bus ducts, DG synchronisation and cabling.", photo: p.s.panel },
    { t: "Fire protection", d: "Hydrants, sprinklers, pump rooms and NOC liaison.", photo: p.s.fixtures },
    { t: "Building management", d: "BMS integration, energy metering and lighting control.", photo: p.s.wiring },
  ];
  return (
    <section id="capabilities" className="bg-[#f2f4f6] px-5 py-24 font-manrope">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-lg text-4xl font-extrabold tracking-tight text-[#1e2833]">Integrated MEP capabilities</h2>
          <p className="max-w-md text-[#1e2833]/65">Single-point responsibility from design coordination and BOQ to testing, commissioning and AMC.</p>
        </div>
        <Stagger className="mt-12 grid gap-px bg-[#1e2833]/10 md:grid-cols-2 lg:grid-cols-4">
          {c.map((x, i) => (
            <StaggerItem key={x.t} className="group bg-white">
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" />
              <div className="p-6">
                <p className="text-sm font-bold text-[#ff7a1a]">0{i + 1}</p>
                <h3 className="mt-2 text-xl font-extrabold text-[#1e2833]">{x.t}</h3>
                <p className="mt-2 text-sm text-[#1e2833]/65">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Sectors() {
  const s = [
    { icon: Hospital, t: "Healthcare", n: 62, photo: p.gallery[0] },
    { icon: Hotel, t: "Hospitality", n: 48, photo: p.gallery[1] },
    { icon: Building2, t: "Commercial & IT", n: 117, photo: p.gallery[2] },
    { icon: Factory, t: "Industrial", n: 71, photo: p.gallery[3] },
  ];
  return (
    <section id="sectors" className="overflow-clip bg-white px-5 py-24 font-manrope text-[#1e2833]">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">Sectors we serve</h2>
        {/* towers as tall as the number of projects */}
        <ul className="mt-14 grid grid-cols-2 items-end gap-4 border-b-8 border-[#1e2833] md:h-[540px] md:grid-cols-4 md:gap-8">
          {s.map((x) => (
            <li key={x.t} className="flex h-full flex-col justify-end">
              <x.icon className="mb-3 size-8 text-[#ff7a1a]" aria-hidden />
              <div className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden bg-[#1e2833] p-5 text-white" style={{ height: `${28 + (x.n / 117) * 54}%` }}>
                <div className="absolute inset-0 bg-[radial-gradient(#ffd23f_0_100%)] opacity-90 [mask-image:linear-gradient(#000_60%,transparent_0),linear-gradient(90deg,#000_55%,transparent_0)] [mask-composite:intersect] [mask-size:26px_30px] group-odd:opacity-40" aria-hidden />
                <div className="absolute inset-0 bg-[#1e2833]/85 transition-colors duration-500 group-hover:bg-[#1e2833]/60" aria-hidden />
                <p className="relative text-6xl font-extrabold tracking-tight md:text-7xl">{x.n}</p>
                <div className="relative">
                  <h3 className="text-xl font-extrabold md:text-2xl">{x.t}</h3>
                  <p className="text-sm text-white/75">projects</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Projects() {
  const rows = [
    ["300-bed hospital tower expansion", "Healthcare", "Mumbai", "₹48 Cr", "2025"],
    ["220-key business hotel, Gachibowli", "Hospitality", "Hyderabad", "₹22 Cr", "2024"],
    ["IT park office block, Outer Ring Road", "Commercial", "Bengaluru", "₹61 Cr", "2024"],
    ["Auto components plant, Chakan MIDC", "Industrial", "Chakan", "₹35 Cr", "2023"],
  ];
  return (
    <section id="projects" className="bg-[#1e2833] px-5 py-24 font-manrope text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-3">
          {[p.about, p.gallery[0], p.gallery[1]].map((ph, i) => (
            <Reveal key={ph.id || i} variant="clip" delay={i * 0.1}>
              <Photo photo={ph} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" />
            </Reveal>
          ))}
        </div>
        <h2 className="mt-16 text-4xl font-extrabold tracking-tight">Selected projects</h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-white/20 text-xs tracking-widest text-white/50 uppercase">
              <tr>
                {["Project", "Sector", "City", "MEP value", "Year"].map((h) => (
                  <th key={h} scope="col" className="py-3 pr-4 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-b border-white/10 hover:bg-white/5">
                  {r.map((c, i) => (
                    <td key={c} className={`py-5 pr-4 ${i === 0 ? "font-bold" : "text-white/70"} ${i === 3 ? "text-[#ff7a1a]" : ""}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Safety() {
  return (
    <section id="safety" className="bg-[#f2f4f6] px-5 py-24 font-manrope">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.gallery[2]} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[4/3]" />
        </Reveal>
        <Reveal variant="right">
          <ShieldCheck className="size-10 text-[#ff7a1a]" aria-hidden />
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-[#1e2833]">Safety is the first line item.</h2>
          <p className="mt-4 text-[#1e2833]/70">
            Every site runs a dedicated HSE officer, daily toolbox talks and permit-to-work for hot work and live
            electrical. Our LTIFR is 0.00 across 6.2 million man-hours since 2019.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {[
              ["6.2M", "Safe man-hours"],
              ["0.00", "LTIFR since 2019"],
              ["100%", "Workers insured"],
              ["48 hrs", "Induction per worker"],
            ].map(([v, l]) => (
              <div key={l} className="border-t-2 border-[#1e2833] pt-3">
                <dt className="text-sm text-[#1e2833]/60">{l}</dt>
                <dd className="text-3xl font-extrabold text-[#1e2833]">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-white px-5 py-24 font-manrope">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#1e2833]">Request a proposal</h2>
          <p className="mt-4 text-[#1e2833]/65">Share drawings or a brief and our estimation team will revert with a budgetary proposal in 5 working days.</p>
          <div className="mt-8 space-y-4 text-sm text-[#1e2833]">
            <p><strong>Head office</strong><br />14th Floor, Lodha Excelus, Mahalaxmi, Mumbai 400011</p>
            <p><strong>Regional offices</strong><br />Pune · Bengaluru · Hyderabad · Delhi NCR</p>
          </div>
        </div>
        <ContactForm
          className="bg-[#f2f4f6] p-8 lg:col-span-8"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "sector", label: "Sector", type: "select", options: ["Healthcare", "Hospitality", "Commercial & IT", "Industrial", "Residential high-rise"], required: true, half: true },
            { name: "value", label: "Approx. project size", type: "select", options: ["Under 50,000 sq ft", "50,000–2 lakh sq ft", "2–5 lakh sq ft", "Over 5 lakh sq ft"], half: true },
            { name: "scope", label: "Scope summary", type: "textarea", rows: 4, required: true },
          ]}
          inputClassName="border border-[#1e2833]/15 bg-white px-4 py-3 text-[#1e2833] focus:border-[#ff7a1a]"
          labelClassName="text-sm font-bold text-[#1e2833]"
          buttonClassName="bg-[#ff7a1a] px-8 py-4 font-bold text-[#1e2833] hover:bg-[#1e2833] hover:text-white"
          submitLabel="Submit enquiry"
          successTitle="Enquiry received"
          successMessage="Reference PLM-ENQ has been created. A business development manager will contact you within 2 working days."
        />
      </div>
    </section>
  );
}

function Delivery() {
  const phases = [
    ["Design & BIM", "Clash-checked MEP models coordinated with the architect and structure.", "md:ml-0 md:w-[38%]", "bg-[#8fb7d9]"],
    ["Prefabrication", "Pipe spools and risers built off-site under controlled conditions.", "md:ml-[20%] md:w-[36%]", "bg-[#46c8f0]"],
    ["Installation", "Sequenced crews with daily progress and QA logs on site.", "md:ml-[36%] md:w-[44%]", "bg-[#ff7a1a]"],
    ["Testing & commissioning", "Hydro-tests, balancing and witnessed commissioning.", "md:ml-[62%] md:w-[32%]", "bg-[#ffd23f]"],
    ["O&M handover", "As-built drawings, manuals and a 12-month defects-liability team.", "md:ml-[74%] md:w-[26%]", "bg-[#9be08b]"],
  ];
  return (
    <section id="delivery" className="overflow-clip bg-[#1e2833] px-5 py-24 font-manrope text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">Our delivery model</h2>
        <p className="mt-4 text-white/70">Five phases that overlap on purpose. That&apos;s where the time is saved.</p>
        {/* programme as a Gantt chart */}
        <div className="relative mt-12">
          <div className="absolute inset-0 hidden grid-cols-12 md:grid" aria-hidden>
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="border-l border-white/10 pl-1 text-[10px] font-bold text-white/40">M{i + 1}</span>
            ))}
          </div>
          <ol className="relative space-y-4 md:pt-10">
            {phases.map(([t, d, pos, bg]) => (
              <li key={t} className={pos}>
                <div className={`fx-wipe-x rounded-md p-5 text-[#141b23] md:min-h-[8.2rem] ${bg}`}>
                  <h3 className="text-xl font-extrabold">{t}</h3>
                  <p className="mt-1 text-sm font-medium">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#141b23] px-5 py-14 font-manrope text-sm text-white/55">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-extrabold text-white">PipeLine Masters Engineering Ltd.</p>
          <p className="mt-2 max-w-sm">CIN U45200MH1996PLC102233 · MEP design-build, testing & commissioning and AMC.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ff7a1a]">
              {l.label}
            </a>
          ))}
        </nav>
        <div>
          <p className="font-bold text-white">Certifications</p>
          <p className="mt-2">ISO 9001 · ISO 14001 · ISO 45001</p>
          <p>Licensed electrical &amp; plumbing contractor</p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs">© 2026 PipeLine Masters Engineering Ltd. All rights reserved.</p>
    </footer>
  );
}

export default function Plumber07() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <Sectors />
        <Projects />
        <Safety />
        <Delivery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
