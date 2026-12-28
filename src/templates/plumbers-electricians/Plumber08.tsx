import { BatteryCharging, IndianRupee, Leaf, Sun, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { SolarCalculator } from "@/templates/widgets";
import { Accordion } from "@/components/ui/Disclosure";
/* BrightSpark Solar — "Solar Energy": sunrise cream, orange & forest green, live savings calculator. */

const p = getPhotos("plumber-08");
const links = [
  { label: "Calculator", href: "#calculator" },
  { label: "How it works", href: "#process" },
  { label: "Installs", href: "#installs" },
  { label: "Get survey", href: "#survey" },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 font-outfit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <a href="#top" className="flex items-center gap-2 text-xl font-bold text-white">
          <Sun className="size-7 animate-spin-slow text-[#ffb547]" aria-hidden /> BrightSpark
        </a>
        <nav aria-label="Primary" className="hidden gap-8 font-medium text-white/85 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ffb547]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#calculator" className="hidden rounded-full bg-[#173b2b] px-6 py-3 font-semibold text-white hover:bg-white hover:text-[#173b2b] md:inline-block">
          Calculate savings
        </a>
        <MobileMenu
          links={links}
          variant="fullscreen"
          buttonClassName="text-white"
          panelClassName="bg-[#173b2b] text-white"
          linkClassName="font-outfit text-4xl font-bold"
        />
      </div>
    </header>
  );
}

function Hero() {
  /* The sun crosses the sky behind the headline and the roof keeps earning. */
  return (
    <section id="top" className="relative overflow-clip bg-[linear-gradient(180deg,#ff8a00,#ffb547_38%,#ffe3ae_62%,#fff6e8)] font-outfit text-[#173b2b]">
      <div className="absolute inset-x-0 top-0 h-[70vh]" aria-hidden>
        <div className="absolute top-[152%] left-1/2 h-[190vh] w-[190vh] -translate-x-1/2 -translate-y-1/2 animate-[sun-arc_16s_ease-in-out_infinite_alternate]">
          <div className="absolute top-0 left-1/2 size-44 -translate-x-1/2 rounded-full bg-[#fff8dc] shadow-[0_0_90px_40px_#fff1b8] md:size-60" />
        </div>
      </div>
      <div className="relative mx-auto max-w-[1400px] px-5 pt-32 text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#173b2b] px-4 py-2 text-sm text-white">
          <IndianRupee className="size-4 text-[#ffb547]" aria-hidden /> Up to ₹78,000 subsidy under PM Surya Ghar
        </p>
        <h1 className="mx-auto mt-6 max-w-6xl text-[clamp(2.9rem,9vw,8.8rem)] leading-[0.88] font-bold tracking-[-0.05em]">
          Your roof could be paying your electricity bill.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg">
          Rooftop solar for homes and businesses across Gujarat. Subsidy and net-metering paperwork handled,
          25-year panel warranty.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#calculator" className="rounded-full bg-[#173b2b] px-8 py-4 font-semibold text-white transition hover:bg-[#ff8a00] hover:text-[#173b2b]">See my savings</a>
          <a href="#survey" className="rounded-full bg-white/80 px-8 py-4 font-semibold transition hover:bg-white">Free site survey</a>
        </div>
      </div>
      {/* photo cut to a pitched roof */}
      <div className="relative mt-10 h-[46vh] min-h-[320px] md:h-[70vh]">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0 [clip-path:polygon(0_34%,50%_0,100%_34%,100%_100%,0_100%)]" className="object-bottom" />
        <svg viewBox="0 0 100 34" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[34%] w-full" fill="none" aria-hidden>
          <path d="M0 34 50 0 100 34" stroke="#173b2b" strokeWidth="14" vectorEffect="non-scaling-stroke" />
        </svg>
        <dl className="absolute inset-x-5 bottom-6 mx-auto grid max-w-4xl grid-cols-3 gap-2 rounded-3xl bg-[#173b2b] p-5 text-white md:p-8">
          {[
            { n: 3200, s: "+", l: "Rooftops powered" },
            { n: 18, s: " MW", l: "Installed capacity" },
            { n: 21000, s: " t", l: "CO₂ avoided / yr" },
          ].map((x) => (
            <div key={x.l} className="flex flex-col-reverse text-center">
              <dt className="text-xs text-white/80 md:text-sm">{x.l}</dt>
              <dd className="text-2xl font-bold text-[#ffb547] md:text-5xl"><CountUp to={x.n} suffix={x.s} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Calculator() {
  return (
    <section id="calculator" className="bg-[#fff6e8] px-5 py-24 font-outfit">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          <p className="font-semibold text-[#ff8a00]">Solar savings calculator</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#173b2b] md:text-5xl">How much will you save?</h2>
        </Reveal>
        <SolarCalculator />
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { icon: Sun, t: "Free site survey", w: "Day 1", d: "Shadow analysis and structural check with a drone scan of your roof.", pos: "md:left-0 md:top-[56%]" },
    { icon: Wrench, t: "Install in 3 days", w: "Day 10", d: "Tier-1 mono-PERC panels, galvanised structure, certified electricians.", pos: "md:left-[23%] md:top-[24%]" },
    { icon: BatteryCharging, t: "Net meter & go live", w: "Day 24", d: "We file DISCOM paperwork and subsidy claims on your behalf.", pos: "md:left-[53%] md:top-[24%]" },
    { icon: Leaf, t: "Monitor & save", w: "Day 30", d: "Track generation live on the app. Free cleaning for the first year.", pos: "md:left-[77%] md:top-[56%]" },
  ];
  return (
    <section id="process" className="overflow-clip bg-white px-5 py-24 font-outfit text-[#173b2b] md:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="mx-auto max-w-4xl text-center text-5xl leading-[0.95] font-bold tracking-[-0.04em] md:text-7xl">From survey to sunshine in 30 days</h2>
        <div className="relative mt-14 md:h-[640px]">
          <svg viewBox="0 0 1200 560" className="absolute inset-x-0 top-0 hidden w-full md:block" fill="none" aria-hidden>
            <path d="M60 520C160 120 420 30 600 30S1040 120 1140 520" stroke="#173b2b" strokeOpacity="0.15" strokeWidth="3" strokeDasharray="4 12" strokeLinecap="round" />
            <path className="fx-draw" pathLength={1} d="M60 520C160 120 420 30 600 30S1040 120 1140 520" stroke="#ff8a00" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <Photo photo={p.about} sizes="(min-width:768px) 420px, 100vw" frameClassName="relative mx-auto aspect-[2/1] max-w-md rounded-t-full md:absolute md:bottom-0 md:left-1/2 md:w-[36%] md:max-w-none md:-translate-x-1/2" />
          <ol className="mt-10 grid gap-8 md:mt-0 md:block">
            {steps.map((s, i) => (
              <li key={s.t} className={`md:absolute md:w-[23%] ${s.pos}`}>
                <Reveal variant="scale" delay={i * 0.12} className="rounded-3xl bg-white/90 md:text-center">
                  <span className="grid size-16 place-items-center rounded-full bg-[#ff8a00] text-white shadow-[0_0_0_10px_#fff6e8] md:mx-auto"><s.icon className="size-7" aria-hidden /></span>
                  <p className="mt-5 text-sm font-bold text-[#b75f00]">{s.w}</p>
                  <h3 className="text-2xl font-bold">{s.t}</h3>
                  <p className="mt-1 text-[#173b2b]/75">{s.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Installs() {
  const items = [
    { t: "5 kW · Bungalow, Bodakdev", s: "Saves ₹5,100/month", photo: p.gallery[0] },
    { t: "50 kW · Textile unit, Surat", s: "Saves ₹4.6 L/year", photo: p.gallery[1] },
    { t: "3 kW · Row house, Vadodara", s: "Saves ₹3,050/month", photo: p.gallery[2] },
    { t: "120 kW · School campus, Gandhinagar", s: "Saves ₹11 L/year", photo: p.gallery[3] },
  ];
  return (
    <section id="installs" className="bg-[#173b2b] px-5 py-24 font-outfit text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Recent installs</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.08} className={`group ${i % 2 ? "lg:mt-12" : ""}`}>
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[3/4] rounded-3xl" className="transition duration-700 group-hover:scale-105" />
              <h3 className="mt-4 font-semibold">{x.t}</h3>
              <p className="text-sm text-[#ffb547]">{x.s}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Survey() {
  return (
    <section id="survey" className="bg-gradient-to-br from-[#ff8a00] to-[#ffb547] px-5 py-24 font-outfit">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="text-[#173b2b]">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Book your free rooftop survey</h2>
          <p className="mt-4 text-lg text-[#173b2b]/80">A solar engineer visits within 48 hours with a written proposal, subsidy estimate and EMI options from 0%.</p>
        </div>
        <ContactForm
          className="rounded-[2rem] bg-white p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "city", label: "City", type: "select", options: ["Ahmedabad", "Gandhinagar", "Surat", "Vadodara", "Rajkot", "Other"], required: true, half: true },
            { name: "type", label: "Property", type: "select", options: ["Home", "Housing society", "Shop / office", "Factory"], required: true, half: true },
            { name: "bill", label: "Average monthly bill (₹)", type: "number", required: true },
          ]}
          inputClassName="rounded-xl border border-[#173b2b]/15 bg-[#fff6e8] px-4 py-3 text-[#173b2b]"
          labelClassName="text-sm font-semibold text-[#173b2b]"
          buttonClassName="w-full rounded-full bg-[#173b2b] py-4 font-semibold text-white hover:bg-[#ff8a00]"
          submitLabel="Book free survey"
          successTitle="Survey booked ☀️"
          successMessage="An engineer will call to confirm a time within 48 hours."
        />
      </div>
    </section>
  );
}

function Subsidy() {
  const rows = [
    ["1 kW", "₹30,000"],
    ["2 kW", "₹60,000"],
    ["3 kW and above", "₹78,000 (maximum)"],
  ];
  return (
    <section id="subsidy" className="bg-[#fff6e8] px-5 py-24 font-outfit">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold tracking-widest text-[#ff8a00] uppercase">Government subsidy</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#173b2b] md:text-5xl">We file the paperwork. You get the subsidy.</h2>
          <p className="mt-4 text-[#173b2b]/70">Homes installing rooftop solar can claim a central government subsidy, paid directly to your bank account after commissioning. We handle the portal registration, DISCOM approval and net-meter application.</p>
        </Reveal>
        <Reveal delay={0.1} className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-[#ff8a00]/10">
          <div className="bg-[#173b2b] px-6 py-4 text-sm font-semibold text-white">Residential subsidy by system size</div>
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-[#173b2b]/10 px-6 py-4 last:border-0">
              <span className="text-[#173b2b]">{k}</span>
              <span className="font-bold text-[#ff8a00]">{v}</span>
            </div>
          ))}
          <p className="px-6 pb-5 text-xs text-[#173b2b]/55">Indicative figures for grid-connected homes. Final amount is set by the scheme at the time of approval.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-outfit">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-4xl font-bold tracking-tight text-[#173b2b] md:text-5xl">Solar questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Will it work on cloudy or rainy days?", content: "Yes, at lower output. Over a year, monsoon months are balanced by strong summers. Our generation estimates already include local weather data." },
              { title: "What happens during a power cut?", content: "Grid-tied systems switch off for safety during outages. Add a hybrid inverter with batteries if you need backup." },
              { title: "How long do panels last?", content: "Panels carry a 25-year performance warranty and usually keep producing well beyond that. Inverters typically last 10–12 years." },
              { title: "Do I need my society's permission?", content: "For a shared roof, yes. We prepare the structural note and NOC draft your society committee needs." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-[#fff6e8] px-6"
            buttonClassName="py-5 text-lg font-semibold text-[#173b2b]"
            panelClassName="pb-5 text-[#173b2b]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f2a1e] px-5 py-14 font-outfit text-white/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xl font-bold text-white">
            <Sun className="size-6 text-[#ffb547]" aria-hidden /> BrightSpark Solar
          </p>
          <p className="mt-2 text-sm">Rooftop solar for Gujarat since 2014</p>
        </div>
        <div className="text-sm">
          <p>3rd Floor, Shivalik Shilp, Iscon Cross Road, Ahmedabad 380015</p>
          <p className="mt-1">
            <a href="tel:+917940055500" className="hover:text-white">079 4005 5500</a> · <a href="mailto:solar@brightspark.in" className="hover:text-white">solar@brightspark.in</a>
          </p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs text-white/40">© 2026 BrightSpark Solar Energy Pvt. Ltd.</p>
    </footer>
  );
}

export default function Plumber08() {
  return (
    <div className="bg-[#fff6e8]">
      <Header />
      <main>
        <Hero />
        <Calculator />
        <Process />
        <Installs />
        <Subsidy />
        <Faq />
        <Survey />
      </main>
      <Footer />
    </div>
  );
}
