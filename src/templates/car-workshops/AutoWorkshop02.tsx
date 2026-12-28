import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Spotlight } from "@/components/fx/Spotlight";
import { vars } from "@/lib/utils";
/* Precision Motorworks — "Performance Luxury": graphite, racing red, wide-tracked Michroma. */

const p = getPhotos("auto-workshop-02");
const links = [
  { label: "Marques", href: "#marques" },
  { label: "Services", href: "#services" },
  { label: "Atelier", href: "#atelier" },
  { label: "Appointment", href: "#appointment" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-[#16171a] to-transparent">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#top" className="font-michroma text-[11px] tracking-[0.2em] text-[#eaeaea] uppercase sm:text-sm sm:tracking-[0.35em]">
          Precision<span className="text-[#d7262e]">/</span>Motorworks
        </a>
        <nav aria-label="Primary" className="hidden gap-10 font-manrope text-xs tracking-[0.3em] text-[#eaeaea]/70 uppercase lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#eaeaea]">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu
          links={links}
          variant="drawer"
          buttonClassName="text-[#eaeaea]"
          panelClassName="bg-[#16171a] text-[#eaeaea]"
          linkClassName="font-michroma text-xl uppercase tracking-[0.2em]"
        />
      </div>
    </header>
  );
}

function Hero() {
  /* Inspection view: the car is measured, and the lens follows the cursor. */
  return (
    <section id="top" className="relative overflow-clip bg-[#0c0d0f] text-[#eaeaea]">
      <Spotlight className="relative h-svh min-h-[700px]">
        <Photo photo={p.s.diagnostics} priority sizes="100vw" frameClassName="absolute inset-0" className="brightness-[0.28] grayscale" />
        <div className="fx-spot-layer absolute inset-0" style={vars({ "--fx-r": "clamp(9rem,19vw,20rem)" })} aria-hidden>
          <Photo photo={p.s.diagnostics} alt="" sizes="100vw" frameClassName="absolute inset-0" className="scale-[1.06] brightness-110 contrast-110" />
        </div>
        {/* crosshair locked to the lens */}
        <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
          <span className="absolute inset-x-0 h-px bg-[#d7262e]/60" style={{ top: "var(--my)" }} />
          <span className="absolute inset-y-0 w-px bg-[#d7262e]/60" style={{ left: "var(--mx)" }} />
          <span className="absolute size-[36vw] max-h-[36rem] max-w-[36rem] -translate-1/2 rounded-full border border-[#eaeaea]/35" style={{ left: "var(--mx)", top: "var(--my)" }}>
            <span className="absolute top-1/2 -right-32 -translate-y-1/2 bg-[#d7262e] px-2 py-1 font-manrope text-[11px] tracking-widest">± 0.01 mm</span>
          </span>
        </div>
        {/* vernier scale */}
        <div className="absolute inset-y-0 right-0 hidden w-12 bg-[repeating-linear-gradient(180deg,#eaeaea99_0_1px,transparent_1px_12px)] [mask-image:linear-gradient(270deg,#000_40%,transparent_40%)] md:block" aria-hidden />
        <div className="pointer-events-none relative mx-auto flex h-full max-w-[1500px] flex-col justify-between px-6 pt-32 pb-24">
          <span className="block h-1 w-16 bg-[#d7262e]" />
          <div>
            <h1 className="font-michroma text-[clamp(1.75rem,6.1vw,6.2rem)] leading-[1.06] tracking-[-0.02em] uppercase">
              <SplitWords text="German engineering" className="block" />
              <SplitWords text="deserves German" className="block md:pl-[9vw]" delay={0.15} />
              <SplitWords text="precision." className="block text-[#ff4a52]" delay={0.3} />
            </h1>
            <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <p className="max-w-md font-manrope text-lg text-[#eaeaea]/80">Independent specialists for BMW, Mercedes-Benz, Audi and Porsche. Factory tooling, OEM parts, master technicians — without the dealership queue.</p>
              <a href="#appointment" className="pointer-events-auto inline-flex w-fit items-center gap-4 border border-[#eaeaea]/40 bg-[#0c0d0f]/70 py-4 pr-4 pl-8 font-manrope text-xs tracking-[0.3em] uppercase transition hover:border-[#d7262e]">
                Request appointment
                <span className="grid size-10 place-items-center bg-[#d7262e]"><ArrowUpRight className="size-4" aria-hidden /></span>
              </a>
            </div>
          </div>
        </div>
      </Spotlight>
    </section>
  );
}

function Marques() {
  const m = ["BMW", "Mercedes-Benz", "Audi", "Porsche", "MINI", "Volkswagen"];
  return (
    <section id="marques" className="border-y border-[#eaeaea]/10 bg-[#16171a] px-6 py-12">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 text-center font-michroma text-sm tracking-[0.25em] text-[#eaeaea]/45 uppercase md:grid-cols-6">
        {m.map((x) => (
          <li key={x} className="hover:text-[#eaeaea]">
            {x}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  const panel = (photo: typeof p.about, title: string, body: string, specs: string[]) => (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <Photo photo={photo} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[16/10]" />
      <div>
        <h3 className="font-michroma text-2xl tracking-wider text-[#eaeaea] uppercase">{title}</h3>
        <p className="mt-4 font-manrope text-[#eaeaea]/65">{body}</p>
        <ul className="mt-8 divide-y divide-[#eaeaea]/10 border-y border-[#eaeaea]/10 font-manrope text-sm text-[#eaeaea]/80">
          {specs.map((s) => (
            <li key={s} className="flex items-center gap-3 py-3">
              <span className="size-1.5 bg-[#d7262e]" aria-hidden /> {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
  return (
    <section id="services" className="bg-[#16171a] px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <p className="font-manrope text-xs tracking-[0.35em] text-[#d7262e] uppercase">Services</p>
        <h2 className="mt-4 font-michroma text-3xl tracking-wider text-[#eaeaea] uppercase md:text-4xl">Dealer standard. Specialist care.</h2>
        <Tabs
          listClassName="mt-12 mb-12 flex flex-wrap gap-8 border-b border-[#eaeaea]/10"
          tabClassName="pb-4 font-manrope text-xs tracking-[0.3em] text-[#eaeaea]/50 uppercase"
          activeClassName="text-[#eaeaea]!"
          indicatorClassName="top-auto! h-0.5 bg-[#d7262e]"
          tabs={[
            { label: "Diagnostics", content: panel(p.s.diagnostics, "Factory-level diagnostics", "ISTA, XENTRY, ODIS and PIWIS — the same systems your dealer uses, run by technicians who've used them for 15 years.", ["Coding & retrofits", "Fault tracing & live data", "Software updates", "Pre-purchase inspections"]) },
            { label: "Servicing", content: panel(p.s.oil, "Scheduled servicing", "Condition-based service resets, OEM-spec oils and filters, with a digital service record your warranty will honour.", ["Inspection I & II", "Brake fluid & coolant", "Spark plugs & filters", "Digital service booklet"]) },
            { label: "Performance", content: panel(p.s.repair, "Performance & track", "Stage 1–2 ECU calibrations, suspension geometry and brake upgrades — dyno-verified and road-tested.", ["Dyno tuning", "Corner weighting", "Big brake kits", "Track-day preparation"]) },
            { label: "Bodywork", content: panel(p.s.paint, "Body & paint", "Factory-colour matched refinishing in a downdraft booth, with ADAS recalibration after repair.", ["Colour-code matching", "Paintless dent repair", "ADAS calibration", "Ceramic protection"]) },
          ]}
        />
      </div>
    </section>
  );
}

function Atelier() {
  return (
    <section id="atelier" className="bg-[#eaeaea] px-6 py-28 text-[#16171a]">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-manrope text-xs tracking-[0.35em] text-[#d7262e] uppercase">The atelier</p>
          <h2 className="mt-4 font-michroma text-3xl leading-snug tracking-wider uppercase">Six bays. Four master technicians. One standard.</h2>
          <p className="mt-6 font-manrope text-[#16171a]/70">
            We cap our workload at eighteen cars a week so every car gets a technician, not a queue number. You&apos;ll receive photos and a video walk-round before we touch anything.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4 font-manrope">
            {[
              ["18", "Cars / week"],
              ["2 yr", "Parts warranty"],
              ["98%", "Return clients"],
            ].map(([v, l]) => (
              <div key={l} className="border-t border-[#16171a] pt-3">
                <dt className="text-xs tracking-widest text-[#16171a]/50 uppercase">{l}</dt>
                <dd className="mt-1 font-michroma text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-4 md:col-span-7">
          <Reveal variant="clip" className="col-span-2">
            <Photo photo={p.hero} sizes="(min-width:768px) 58vw, 100vw" frameClassName="aspect-[16/9]" />
          </Reveal>
          <Reveal variant="clip" delay={0.1}>
            <Photo photo={p.gallery[0]} sizes="30vw" frameClassName="aspect-square" />
          </Reveal>
          <Reveal variant="clip" delay={0.2}>
            <Photo photo={p.gallery[1]} sizes="30vw" frameClassName="aspect-square" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Appointment() {
  return (
    <section id="appointment" className="bg-[#16171a] px-6 py-28 text-[#eaeaea]">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-michroma text-3xl tracking-wider uppercase md:text-4xl">Request an appointment</h2>
        <p className="mt-4 font-manrope text-[#eaeaea]/60">Concierge collection and delivery across Delhi NCR.</p>
      </div>
      <ContactForm
        className="mx-auto mt-12 max-w-3xl font-manrope"
        fields={[
          { name: "name", label: "Name", type: "text", required: true, half: true },
          { name: "phone", label: "Phone", type: "tel", required: true, half: true },
          { name: "marque", label: "Marque", type: "select", options: ["BMW", "Mercedes-Benz", "Audi", "Porsche", "MINI", "Volkswagen"], required: true, half: true },
          { name: "model", label: "Model & year", type: "text", required: true, half: true },
          { name: "concern", label: "Service or concern", type: "textarea", rows: 3 },
        ]}
        labelClassName="text-xs tracking-[0.3em] text-[#eaeaea]/50 uppercase"
        inputClassName="border-0 border-b border-[#eaeaea]/20 bg-transparent px-0 py-3 text-[#eaeaea] focus:border-[#d7262e]"
        buttonClassName="mx-auto block bg-[#d7262e] px-12 py-4 text-xs tracking-[0.3em] text-white uppercase hover:bg-[#eaeaea] hover:text-[#16171a]"
        submitLabel="Submit request"
        successTitle="Request received"
        successMessage="Your service advisor will call within two working hours to arrange collection."
      />
    </section>
  );
}

function Protocol() {
  const s = [
    ["Diagnose", "Factory-level scan, data logging and a road test with the technician."],
    ["Specify", "A written work order with OEM part numbers and a fixed price."],
    ["Execute", "Torque-spec'd work, photographed at every stage."],
    ["Validate", "Second road test and a signed report before handover."],
  ];
  return (
    <section id="protocol" className="overflow-clip bg-[#101113] px-6 py-28 text-[#eaeaea]">
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-2">
        <div>
          <div className="lg:sticky lg:top-32">
            <p className="font-manrope text-xs tracking-[0.4em] text-[#ff4a52] uppercase">Workshop protocol</p>
            <h2 className="mt-4 font-michroma text-3xl uppercase md:text-5xl">Four checkpoints</h2>
            {/* a torque dial that clicks round with the scroll */}
            <svg viewBox="0 0 400 400" className="mx-auto mt-10 w-full max-w-md" fill="none" aria-hidden>
              <g className="fx-turn" style={vars({ "--fx-from": "160deg", "--fx-to": "-160deg" })}>
                <circle cx="200" cy="200" r="190" stroke="#eaeaea" strokeOpacity="0.25" />
                {Array.from({ length: 72 }).map((_, i) => (
                  <path key={i} d={`M200 14v${i % 6 ? 10 : 24}`} stroke={i % 18 ? "#eaeaea" : "#ff4a52"} strokeOpacity={i % 6 ? 0.4 : 1} strokeWidth={i % 6 ? 1 : 2.5} transform={`rotate(${i * 5} 200 200)`} />
                ))}
                {["0", "90", "180", "270"].map((t, i) => (
                  <text key={t} x="200" y="64" textAnchor="middle" fontSize="16" className="font-michroma" fill="#eaeaea" transform={`rotate(${i * 90} 200 200)`}>{t}</text>
                ))}
              </g>
              <circle cx="200" cy="200" r="112" fill="#16171a" stroke="#d7262e" strokeWidth="2" />
              <path d="M200 74l10-18h-20Z" fill="#ff4a52" />
              <text x="200" y="200" textAnchor="middle" fontSize="44" className="font-michroma" fill="#eaeaea">120</text>
              <text x="200" y="230" textAnchor="middle" fontSize="13" className="font-manrope" letterSpacing="4" fill="#eaeaea" fillOpacity="0.7">NEWTON METRES</text>
            </svg>
          </div>
        </div>
        <ol>
          {s.map(([t, d], i) => (
            <li key={t} className="flex min-h-[42vh] flex-col justify-center border-b border-[#eaeaea]/15 last:border-0 lg:min-h-[52vh]">
              <span className="font-michroma text-sm text-[#ff4a52]">CP-{i + 1}</span>
              <h3 className="mt-3 font-michroma text-3xl uppercase md:text-6xl">{t}</h3>
              <p className="mt-5 max-w-md font-manrope text-lg text-[#eaeaea]/75">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Owners() {
  return (
    <section id="owners" className="overflow-clip bg-[#eaeaea] px-6 py-28 text-[#16171a] md:py-40">
      <h2 className="sr-only">What owners say</h2>
      <div className="mx-auto max-w-[1500px] space-y-28">
        {[
          ["The only independent I trust with the 911. They found a coolant pipe the dealer missed twice.", "S. Malhotra", "Porsche 911 Carrera S"],
          ["Brake job, alignment and a proper detail. Drove like it was new off the transporter.", "A. Rao", "BMW M340i"],
        ].map(([q, n, c], i) => (
          <figure key={n} className={`max-w-6xl ${i ? "md:ml-auto" : ""}`}>
            <blockquote className="font-manrope text-4xl leading-[1.05] font-light tracking-[-0.04em] md:text-[5.6vw]">
              <span className="fx-ink" style={vars({ "--fx-on": "#16171a", "--fx-off": "#16171a22" })}>{q}</span>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 font-michroma text-xs uppercase"><span className="h-1 w-12 bg-[#d7262e]" aria-hidden /> {n} · {c}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#eaeaea]/10 bg-[#101113] px-6 py-12 font-manrope text-xs tracking-[0.2em] text-[#eaeaea]/50 uppercase">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="font-michroma text-[#eaeaea]">
          Precision<span className="text-[#d7262e]">/</span>Motorworks
        </p>
        <p>Plot 112, Udyog Vihar Phase IV, Gurugram 122015</p>
        <a href="tel:+911244567800" className="hover:text-[#eaeaea]">+91 124 456 7800</a>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop02() {
  return (
    <div className="bg-[#16171a]">
      <Header />
      <main>
        <Hero />
        <Marques />
        <Services />
        <Atelier />
        <Protocol />
        <Owners />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
