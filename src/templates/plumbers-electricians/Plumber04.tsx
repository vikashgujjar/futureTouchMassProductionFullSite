import { ArrowUpRight, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Spark Electric Co. — "High-Voltage Mono": black, one electric yellow, giant condensed type. */

const p = getPhotos("plumber-04");
const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Rates", href: "#rates" },
  { label: "Hire us", href: "#hire" },
];

const services = [
  { n: "01", t: "Rewiring", d: "Full-house concealed rewiring with FRLS copper and modular switchgear.", photo: p.s.wiring },
  { n: "02", t: "Panels", d: "DB upgrades, MCB/RCBO protection, changeover and inverter integration.", photo: p.s.panel },
  { n: "03", t: "Lighting", d: "Profile lights, cove LEDs, track systems and façade lighting.", photo: p.s.lights },
  { n: "04", t: "EV chargers", d: "7.4 kW and 22 kW home & society chargers, load-sanctioned.", photo: p.gallery[0] },
  { n: "05", t: "Fault finding", d: "Tripping, flicker or dead sockets — traced and fixed same day.", photo: p.gallery[1] },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 mix-blend-normal">
      <div className="flex items-center justify-between bg-[#0a0a0a] px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-1 font-bebas text-3xl tracking-wide text-white">
          SPARK<Zap className="size-6 fill-[#ffe600] text-[#ffe600]" aria-hidden />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-10 font-inter-tight text-sm font-medium tracking-[0.2em] text-white uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#ffe600] after:transition-all hover:after:w-full">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu
          links={links}
          variant="fullscreen"
          buttonClassName="text-[#ffe600]"
          panelClassName="bg-[#ffe600] text-[#0a0a0a]"
          linkClassName="font-bebas text-7xl"
        />
      </div>
    </header>
  );
}

function Hero() {
  /* A lightning bolt cut through the page; the photo lives inside the strike. */
  const bolt = "[clip-path:polygon(58%_0,100%_0,66%_40%,92%_40%,20%_100%,42%_54%,14%_54%)]";
  return (
    <section id="top" className="relative min-h-svh overflow-clip bg-[#ffe600] text-[#0a0a0a]">
      <div className={`absolute inset-y-0 right-0 w-full bg-[#0a0a0a] md:right-[2%] md:w-[72%] ${bolt}`}>
        <Photo photo={p.hero} priority sizes="(min-width:768px) 72vw, 100vw" frameClassName="absolute inset-0" className="scale-105 contrast-125 grayscale" />
        <div className="absolute inset-0 animate-[bolt-flash_5s_linear_infinite] bg-white" aria-hidden />
      </div>
      <div className="relative flex min-h-svh flex-col justify-between px-5 pt-28 pb-10 md:px-10">
        <p className="w-fit bg-[#0a0a0a] px-3 py-1 font-inter-tight text-xs font-bold tracking-[0.3em] text-[#ffe600] uppercase">Mumbai · Licensed Class-A</p>
        <h1 className="font-bebas text-[clamp(6rem,27vw,27rem)] leading-[0.76] tracking-[-0.02em]">
          <Reveal as="span" variant="left" className="block">We bring</Reveal>
          <Reveal as="span" variant="right" delay={0.12} className="block text-white [text-shadow:0.018em_0.018em_0_#0a0a0a] [-webkit-text-stroke:0.012em_#0a0a0a] md:text-right">the power.</Reveal>
        </h1>
        <div className="mt-8 flex flex-col justify-between gap-6 border-t-4 border-[#0a0a0a] pt-5 font-inter-tight md:flex-row md:items-end">
          <p className="max-w-md font-medium max-md:bg-[#ffe600] max-md:p-3">Electrical contracting for homes, studios and retail across Mumbai. Clean installs. Zero shortcuts. Done on the date we promise.</p>
          <a href="#hire" className="group inline-flex w-fit items-center gap-3 bg-[#0a0a0a] px-8 py-5 font-bold tracking-widest text-[#ffe600] uppercase transition hover:bg-white hover:text-[#0a0a0a]">
            Hire Spark <ArrowUpRight className="size-5 transition group-hover:rotate-45" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <Marquee className="bg-[#ffe600] py-4 font-bebas text-4xl text-[#0a0a0a]" speed={30}>
      {["Rewiring", "Panels", "Lighting", "EV charging", "Fault finding", "Smart switches", "Earthing"].map((t) => (
        <span key={t} className="mx-8 flex items-center gap-8">
          {t} <Zap className="size-6 fill-current" aria-hidden />
        </span>
      ))}
    </Marquee>
  );
}

function Services() {
  return (
    <section id="services" className="overflow-clip bg-[#0a0a0a] pt-24 text-white">
      <h2 className="px-5 font-bebas text-7xl md:px-10 md:text-9xl">Flip a breaker</h2>
      {/* a distribution board: every service is a breaker that opens */}
      <ul className="fx-panels mt-10 flex-col gap-1 bg-[#1b1b1b] p-1 md:h-[620px] md:flex-row" style={vars({ "--fx-open": 4 })}>
        {services.map((s) => (
          <li key={s.n} className="group relative min-h-[260px] overflow-hidden bg-[#0a0a0a] md:min-h-0">
            <Photo photo={s.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName="absolute inset-0" className="opacity-40 grayscale transition duration-700 group-hover:opacity-90" />
            <span className="fx-shut absolute inset-x-0 top-8 mx-auto hidden h-28 w-14 rounded bg-[#1f1f1f] ring-2 ring-white/20 after:absolute after:inset-x-2 after:bottom-2 after:h-12 after:rounded-sm after:bg-white/40 md:block" aria-hidden />
            <span className="fx-shut absolute bottom-8 left-1/2 hidden -translate-x-1/2 rotate-180 font-bebas text-6xl whitespace-nowrap [writing-mode:vertical-rl] md:block" aria-hidden>{s.t}</span>
            <a href="#hire" className="fx-open absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0a0a0a] p-6 md:p-10">
              <span className="font-inter-tight text-sm font-bold text-[#ffe600]">CIRCUIT {s.n}</span>
              <span className="font-bebas text-7xl leading-none text-[#ffe600] md:text-9xl md:whitespace-nowrap">{s.t}</span>
              <span className="mt-3 max-w-md font-inter-tight text-white/90 md:w-[26rem]">{s.d}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="bg-[#0a0a0a] px-5 pb-24 text-white md:px-10">
      <div className="grid gap-4 md:grid-cols-12">
        <Reveal variant="clip" className="md:col-span-8">
          <Photo photo={p.about} sizes="(min-width:768px) 66vw, 100vw" frameClassName="aspect-[16/10]" className="grayscale hover:grayscale-0" />
        </Reveal>
        <div className="flex flex-col justify-between gap-4 md:col-span-4">
          <Reveal variant="clip" delay={0.1}>
            <Photo photo={p.gallery[2]} sizes="33vw" frameClassName="aspect-square" className="grayscale hover:grayscale-0" />
          </Reveal>
          <div className="bg-[#ffe600] p-6 text-[#0a0a0a]">
            <p className="font-bebas text-6xl leading-none">2,100+</p>
            <p className="mt-1 font-inter-tight text-sm font-semibold uppercase">Installations since 2012</p>
          </div>
        </div>
        {[p.gallery[3], p.gallery[4], p.gallery[5]].map((ph, i) => (
          <Reveal key={ph.id || i} variant="clip" delay={i * 0.08} className="md:col-span-4">
            <Photo photo={ph} sizes="33vw" frameClassName="aspect-[4/3]" className="grayscale hover:grayscale-0" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Rates() {
  const r = [
    ["Visit & diagnosis", "₹399", "Credited against any job"],
    ["Hourly rate", "₹650", "Licensed electrician, tools incl."],
    ["2BHK rewiring", "₹68k+", "Materials & certification incl."],
    ["EV charger install", "₹14.5k", "Up to 15 m cable run"],
  ];
  return (
    <section id="rates" className="bg-white px-5 py-24 text-[#0a0a0a] md:px-10">
      <h2 className="font-bebas text-7xl md:text-9xl">Straight rates</h2>
      <div className="mt-10 grid gap-px bg-[#0a0a0a] md:grid-cols-4">
        {r.map(([t, v, d], i) => (
          <Reveal key={t} delay={i * 0.08} className="bg-white p-8 transition hover:bg-[#ffe600]">
            <p className="font-inter-tight text-sm font-semibold tracking-widest uppercase">{t}</p>
            <p className="mt-6 font-bebas text-7xl">{v}</p>
            <p className="mt-2 font-inter-tight text-sm text-[#0a0a0a]/60">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Hire() {
  return (
    <section id="hire" className="grid bg-[#0a0a0a] text-white md:grid-cols-2">
      <div className="px-5 py-24 md:px-10">
        <h2 className="font-bebas text-7xl leading-[0.9] md:text-8xl">
          Got a job?
          <br />
          <span className="text-[#ffe600]">Let&apos;s wire it.</span>
        </h2>
        <ContactForm
          className="mt-10 font-inter-tight"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: services.map((s) => s.t), required: true },
            { name: "brief", label: "Brief", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-xs tracking-[0.25em] text-white/50 uppercase"
          inputClassName="border-0 border-b-2 border-white/25 bg-transparent px-0 py-3 text-white focus:border-[#ffe600]"
          buttonClassName="bg-[#ffe600] px-10 py-5 font-bold tracking-widest text-[#0a0a0a] uppercase hover:bg-white"
          submitLabel="Send it"
          successTitle="Charged up."
          successMessage="We'll call within the hour (9am–8pm) to lock in a visit."
        />
      </div>
      <Photo photo={p.cta} sizes="(min-width:768px) 50vw, 100vw" frameClassName="min-h-[420px]" className="grayscale" />
    </section>
  );
}

function Numbers() {
  const n = [
    [3800, "+", "Homes rewired", 0.84],
    [0, "", "Failed inspections", 0.02],
    [24, "/7", "Emergency line", 1],
    [15, " yrs", "Licensed", 0.62],
  ];
  return (
    <section id="numbers" className="overflow-clip bg-[#ffe600] px-5 py-24 text-[#0a0a0a] md:px-10">
      {/* analogue meters whose needles swing as they enter */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {n.map(([v, s, l, f]) => (
          <div key={l as string} className="rounded-xl border-4 border-[#0a0a0a] bg-white p-5">
            <svg viewBox="0 0 200 116" className="w-full" fill="none" aria-hidden>
              <path d="M18 106A82 82 0 0 1 182 106" stroke="#0a0a0a" strokeWidth="3" />
              {Array.from({ length: 11 }).map((_, i) => (
                <path key={i} d="M100 24v12" stroke="#0a0a0a" strokeWidth={i % 5 ? 2 : 4} transform={`rotate(${-90 + i * 18} 100 106)`} />
              ))}
              <path d="M157 48A82 82 0 0 1 182 106" stroke="#e4002b" strokeWidth="8" />
              <g style={{ transform: `rotate(${-90 + (f as number) * 180}deg)`, transformOrigin: "100px 106px" }}>
                <path d="M97 106 100 34l3 72Z" fill="#0a0a0a" className="fx-sway" style={{ ...vars({ "--fx-deg": "1.6deg", "--fx-t": "0.9s", "--fx-o": "50% 100%" }) }} />
              </g>
              <circle cx="100" cy="106" r="9" fill="#0a0a0a" />
            </svg>
            <CountUp to={v as number} suffix={s as string} className="mt-3 block font-bebas text-7xl leading-none md:text-8xl" />
            <p className="font-inter-tight text-sm font-bold uppercase">{l as string}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#0a0a0a] px-5 py-24 text-white md:px-10">
      <h2 className="font-bebas text-7xl md:text-9xl">
        Asked <span className="text-[#ffe600]">a lot</span>
      </h2>
      <Reveal className="mt-10 max-w-4xl">
        <Accordion
          items={[
            { title: "Are your electricians licensed?", content: "Every electrician holds a state wireman licence, and our supervisor holds a Class-A contractor licence. Ask for the number on arrival; we're happy to show it." },
            { title: "Do you handle MCB tripping that keeps coming back?", content: "Yes. We trace the faulty circuit with an insulation tester instead of just swapping the breaker, and fix the actual cause." },
            { title: "Can you add circuits for an AC or EV charger?", content: "Yes. We check your sanctioned load first, then run a dedicated circuit with the right cable size and protection." },
          ]}
          itemClassName="border-b border-white/20"
          buttonClassName="py-6 font-bebas text-3xl tracking-wide md:text-4xl"
          panelClassName="pb-6 font-inter-tight text-white/70"
        />
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="overflow-hidden bg-[#ffe600] px-5 pt-12 text-[#0a0a0a] md:px-10">
      <div className="flex flex-wrap justify-between gap-6 font-inter-tight text-sm font-semibold">
        <a href="tel:+919820045678">+91 98200 45678</a>
        <a href="mailto:jobs@sparkelectric.co.in">jobs@sparkelectric.co.in</a>
        <p>Unit 7, Sona Udyog, Andheri East, Mumbai 400069</p>
        <p>© 2026 Spark Electric Co.</p>
      </div>
      <p aria-hidden className="mt-8 text-center font-bebas text-[27vw] leading-[0.75]">SPARK</p>
    </footer>
  );
}

export default function Plumber04() {
  return (
    <div className="bg-[#0a0a0a]">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <Work />
        <Rates />
        <Numbers />
        <Faq />
        <Hire />
      </main>
      <Footer />
    </div>
  );
}
