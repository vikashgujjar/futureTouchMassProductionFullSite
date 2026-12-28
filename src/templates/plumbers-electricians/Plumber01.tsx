import { BadgeCheck, Clock, Droplets, Flame, MapPin, Phone, ShowerHead, Star, Wrench, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* FlowRight Plumbing — "Emergency Bold": navy & safety yellow, call-first conversion layout. */

const p = getPhotos("plumber-01");
const PHONE = "1800 209 4455";
const links = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how" },
  { label: "Areas", href: "#areas" },
  { label: "Reviews", href: "#reviews" },
];

const services = [
  { icon: Droplets, t: "Leak detection & repair", d: "Thermal imaging finds hidden leaks without breaking tiles.", photo: p.s.pipes },
  { icon: ShowerHead, t: "Bathroom fittings", d: "Mixers, showers, WCs and concealed cisterns installed right.", photo: p.s.bath },
  { icon: Wrench, t: "Blocked drains", d: "High-pressure jetting clears kitchen and sewer lines in one visit.", photo: p.s.fixtures },
  { icon: Flame, t: "Geysers & water heaters", d: "Repairs, replacements and solar heater servicing.", photo: p.gallery[0] },
  { icon: Zap, t: "Water pumps & tanks", d: "Pressure pumps, overhead tanks and float valves.", photo: p.gallery[1] },
  { icon: BadgeCheck, t: "Annual maintenance", d: "Two check-ups a year and priority emergency response.", photo: p.gallery[2] },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 font-archivo">
      <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center justify-center gap-2 bg-[#ffcc00] px-4 py-2 text-sm font-bold text-[#0d1b2e]">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-600 opacity-75" />
          <span className="relative inline-flex size-2.5 rounded-full bg-red-600" />
        </span>
        24/7 EMERGENCY? CALL {PHONE} — plumber at your door in under 60 minutes
      </a>
      <div className="border-b border-[#0d1b2e]/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-archivo-black text-xl text-[#0d1b2e]">
            <span className="grid size-9 place-items-center rounded-lg bg-[#0d1b2e] text-[#ffcc00]">
              <Droplets className="size-5" aria-hidden />
            </span>
            FLOWRIGHT
          </a>
          <nav aria-label="Primary" className="hidden gap-8 text-sm font-semibold text-[#0d1b2e] lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#b38f00]">
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#quote" className="hidden rounded-lg bg-[#0d1b2e] px-5 py-3 text-sm font-bold text-white hover:bg-[#ffcc00] hover:text-[#0d1b2e] lg:inline-block">
            Get a free quote
          </a>
          <MobileMenu
            links={[...links, { label: "Get a free quote", href: "#quote" }]}
            variant="drawer"
            buttonClassName="text-[#0d1b2e]"
            panelClassName="bg-[#0d1b2e] text-white"
            linkClassName="font-archivo-black text-2xl uppercase"
            footer={<a href={`tel:${PHONE.replace(/\s/g, "")}`} className="block rounded-lg bg-[#ffcc00] px-5 py-4 text-center font-bold text-[#0d1b2e]">Call {PHONE}</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#ffcc00] font-archivo text-[#0d1b2e]">
      <div className="mx-auto grid max-w-[1400px] items-start gap-10 px-5 pt-10 lg:grid-cols-12 lg:pt-14">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#0d1b2e] px-4 py-2 text-sm text-white">
            <Clock className="size-4 text-[#ffcc00]" aria-hidden /> Avg. arrival time today: <strong className="text-[#ffcc00]">38 min</strong>
          </p>
          <h1 className="mt-6 font-archivo-black text-[clamp(2.9rem,7.1vw,7rem)] leading-[0.84] tracking-[-0.04em] uppercase">
            <SplitWords text="Burst pipe?" className="block lg:whitespace-nowrap" />
            <span className="block text-[0.52em] leading-[0.95] tracking-[-0.03em] lg:text-[0.42em] lg:whitespace-nowrap">We&apos;re already on the way.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg">
            Licensed plumbers across Pune and PCMC, day or night. Fixed call-out fee, upfront quotes, and a 12-month
            workmanship guarantee on every job.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-lg bg-[#0d1b2e] px-7 py-4 font-archivo-black text-[#ffcc00] uppercase transition hover:scale-[1.03]">
              <Phone className="size-5" aria-hidden /> Call now
            </a>
            <a href="#quote" className="rounded-lg border-2 border-[#0d1b2e] px-7 py-4 font-bold uppercase transition hover:bg-[#0d1b2e] hover:text-[#ffcc00]">Book online</a>
          </div>
        </div>
        <Reveal variant="right" delay={0.15} className="relative z-20 lg:col-span-5">
          <div id="quote" className="rounded-2xl bg-white p-6 shadow-[12px_12px_0_#0d1b2e] ring-4 ring-[#0d1b2e] md:p-8">
            <p className="font-archivo-black text-2xl uppercase">Free quote in 2 minutes</p>
            <p className="mt-1 text-sm text-[#0d1b2e]/70">We call back within 10 minutes, 24/7.</p>
            <ContactForm
              className="mt-6"
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
                { name: "issue", label: "What's the problem?", type: "select", options: services.map((s) => s.t), required: true },
                { name: "pincode", label: "Pincode", type: "text", required: true },
              ]}
              labelClassName="text-sm font-semibold"
              inputClassName="rounded-lg border-2 border-[#0d1b2e]/20 px-4 py-3 focus:border-[#0d1b2e]"
              buttonClassName="w-full rounded-lg bg-[#0d1b2e] px-6 py-4 font-archivo-black text-[#ffcc00] uppercase hover:bg-[#13294a]"
              submitLabel="Get my quote"
              successTitle="Help is on the way."
              successMessage="A FlowRight dispatcher will call you within 10 minutes."
            />
          </div>
        </Reveal>
      </div>
      {/* The van actually drives: city skyline, road, and a van crossing the page. */}
      <div className="relative mt-10 h-52 md:-mt-6 md:h-72" aria-hidden>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-14 h-40 w-full md:h-56" fill="#0d1b2e" fillOpacity="0.14">
          <path d="M0 220V120h70V80h60v60h50V60h40V30h30v30h40v90h60V100h90v50h40V50h70V20h20v30h60v100h70V110h100V70h50v80h80V40h60v110h50V90h90v60h60V60h40V36h34v24h40v90h70V104h86v116Z" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-14 bg-[#0d1b2e]">
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 animate-[bg-road_0.9s_linear_infinite] bg-[repeating-linear-gradient(90deg,#ffcc00_0_50px,transparent_50px_100px)]" />
        </div>
        <svg viewBox="0 0 300 150" className="absolute bottom-7 h-32 animate-[van-cross_11s_linear_infinite] md:h-44">
          <g className="fx-bob" style={vars({ "--fx-t": "0.28s", "--fx-y": "-2px" })}>
            <path d="M12 118V34a12 12 0 0 1 12-12h166l52 0a16 16 0 0 1 14 9l24 42a16 16 0 0 1 2 8v37Z" fill="#fff" stroke="#0d1b2e" strokeWidth="6" strokeLinejoin="round" />
            <path d="M200 36h40l22 38h-62Z" fill="#8fd3ff" stroke="#0d1b2e" strokeWidth="5" strokeLinejoin="round" />
            <rect x="12" y="84" width="270" height="16" fill="#0d1b2e" />
            <text x="28" y="70" fontSize="30" className="font-archivo-black" fill="#0d1b2e">FLOWRIGHT</text>
            <rect className="fx-blink" style={vars({ "--fx-t": "0.5s" })} x="150" y="8" width="34" height="14" rx="5" fill="#e4002b" />
          </g>
          {[72, 228].map((x) => (
            <g key={x} className="fx-orbit" style={vars({ "--fx-t": "0.7s" })}>
              <circle cx={x} cy="120" r="24" fill="#0d1b2e" />
              <circle cx={x} cy="120" r="10" fill="#ffcc00" />
              <path d={`M${x} 98v44M${x - 22} 120h44`} stroke="#fff" strokeWidth="3" />
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}

function Trust() {
  const stats = [
    { n: 12400, s: "+", l: "Jobs completed" },
    { n: 4.9, s: "★", l: "Google rating" },
    { n: 38, s: " min", l: "Avg. arrival" },
    { n: 12, s: " mo", l: "Workmanship guarantee" },
  ];
  return (
    <section className="border-b border-[#0d1b2e]/10 bg-white font-archivo">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#0d1b2e]/10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="px-5 py-8 text-center">
            <CountUp to={s.n} suffix={s.s} className="font-archivo-black text-4xl text-[#0d1b2e]" />
            <p className="mt-1 text-sm text-[#0d1b2e]/60">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#f4f6f9] px-5 py-24 font-archivo">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 max-w-2xl">
          <p className="font-bold text-[#b38f00] uppercase">What we fix</p>
          <h2 className="mt-2 font-archivo-black text-4xl text-[#0d1b2e] uppercase md:text-5xl">Every plumbing job, one call</h2>
        </Reveal>
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <StaggerItem key={s.t} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <Photo photo={s.photo} sizes="(min-width:1024px) 33vw, 50vw" frameClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" />
              <div className="p-6">
                <s.icon className="size-7 text-[#0d1b2e]" aria-hidden />
                <h3 className="mt-4 font-archivo-black text-xl text-[#0d1b2e] uppercase">{s.t}</h3>
                <p className="mt-2 text-[#0d1b2e]/65">{s.d}</p>
                <a href="#quote" className="mt-4 inline-block font-bold text-[#0d1b2e] underline decoration-[#ffcc00] decoration-4 underline-offset-4">
                  Book this →
                </a>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function How() {
  const steps = [
    ["Call or book", "Tell us the problem. We confirm a fixed ₹349 call-out fee upfront."],
    ["We arrive fast", "A uniformed, background-verified plumber arrives with a fully stocked van."],
    ["Fixed, guaranteed", "Approve the quote before work starts. 12-month guarantee on everything."],
  ];
  return (
    <section id="how" className="relative overflow-clip bg-[#0d1b2e] px-5 py-24 font-archivo text-white md:py-32">
      <div className="relative mx-auto max-w-6xl">
        <h2 className="font-archivo-black text-5xl leading-[0.9] uppercase md:text-8xl">Follow <span className="text-[#ffcc00]">the pipe</span></h2>
        {/* water runs down the pipe as you scroll */}
        <svg viewBox="0 0 1000 900" preserveAspectRatio="none" className="absolute inset-x-0 top-40 hidden h-[calc(100%-10rem)] w-full md:block" fill="none" aria-hidden>
          <path d="M60 0V170H940V480H60V790H940V900" stroke="#22395a" strokeWidth="34" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path className="fx-draw" style={{ animationRange: "entry 25% exit 5%" }} pathLength={1} d="M60 0V170H940V480H60V790H940V900" stroke="#39b8ff" strokeWidth="16" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="relative mt-14 space-y-10 md:mt-0 md:space-y-0">
          {steps.map(([t, d], i) => (
            <li key={t} className={`flex md:h-[300px] md:items-end md:px-28 ${i % 2 ? "md:justify-end" : ""} ${i === 0 ? "md:mt-10" : ""}`}>
              <Reveal variant={i % 2 ? "right" : "left"} className="flex items-center gap-6 md:max-w-xl md:pb-6">
                {/* valve wheel */}
                <svg viewBox="0 0 100 100" className="size-24 shrink-0 md:size-32" aria-hidden>
                  <g className="fx-turn" style={vars({ "--fx-from": "-180deg", "--fx-to": "180deg" })}>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#ffcc00" strokeWidth="10" />
                    <path d="M50 8v84M14 29l72 42M14 71l72-42" stroke="#ffcc00" strokeWidth="8" />
                  </g>
                  <circle cx="50" cy="50" r="20" fill="#0d1b2e" stroke="#ffcc00" strokeWidth="4" />
                  <text x="50" y="60" textAnchor="middle" fontSize="26" className="font-archivo-black" fill="#fff">{i + 1}</text>
                </svg>
                <div>
                  <h3 className="w-fit bg-[#0d1b2e] font-archivo-black text-2xl uppercase md:px-3 md:py-1 md:text-4xl">{t}</h3>
                  <p className="mt-2 text-white/80 md:mt-0 md:bg-[#0d1b2e] md:px-3 md:py-1 md:text-lg">{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Areas() {
  const areas = ["Kothrud", "Baner", "Aundh", "Wakad", "Hinjewadi", "Viman Nagar", "Kharadi", "Hadapsar", "Koregaon Park", "Camp", "Pimpri", "Chinchwad", "Magarpatta", "Bavdhan", "Wagholi", "Sinhagad Road"];
  return (
    <section id="areas" className="bg-white px-5 py-24 font-archivo">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-archivo-black text-4xl text-[#0d1b2e] uppercase md:text-5xl">Serving all of Pune & PCMC</h2>
          <p className="mt-4 text-[#0d1b2e]/70">Eleven vans on the road at all times, positioned so no neighbourhood is more than 45 minutes away.</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a} className="inline-flex items-center gap-1 rounded-full border border-[#0d1b2e]/15 px-3 py-1.5 text-sm text-[#0d1b2e]">
                <MapPin className="size-3.5 text-[#b38f00]" aria-hidden /> {a}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal variant="clip">
          <Photo photo={p.about} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-2xl" />
        </Reveal>
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    { n: "Aditya P., Baner", q: "Pipe burst at 2am. They were here by 2:40 and had it fixed before sunrise. Lifesavers." },
    { n: "Meenal K., Kothrud", q: "Transparent pricing, no upselling, and they cleaned up after themselves. Rare!" },
    { n: "Rohit S., Wakad", q: "Replaced our entire bathroom fitting in a day. Neat work and fair price." },
  ];
  return (
    <section id="reviews" className="bg-[#f4f6f9] px-5 py-24 font-archivo">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-archivo-black text-4xl text-[#0d1b2e] uppercase">4.9 from 2,800+ reviews</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {r.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="flex gap-0.5 text-[#ffcc00]" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-5 fill-current" aria-hidden />
                ))}
              </div>
              <p className="mt-4 text-lg text-[#0d1b2e]">“{x.q}”</p>
              <p className="mt-4 text-sm font-bold text-[#0d1b2e]/60">{x.n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallBand() {
  return (
    <section className="bg-[#ffcc00] px-5 py-16 font-archivo text-[#0d1b2e]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <p className="font-archivo-black text-3xl uppercase md:text-4xl">Water where it shouldn&apos;t be?</p>
        <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 rounded-xl bg-[#0d1b2e] px-8 py-5 font-archivo-black text-2xl text-[#ffcc00]">
          <Phone className="size-6" aria-hidden /> {PHONE}
        </a>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-archivo">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <p className="text-sm font-bold tracking-widest text-[#b38f00] uppercase">Straight answers</p>
          <h2 className="mt-2 font-archivo-black text-4xl text-[#0d1b2e] uppercase md:text-5xl">Before you call</h2>
          <p className="mt-4 max-w-sm text-[#0d1b2e]/70">Still unsure? Ring us. A real plumber picks up 24/7, not a call centre.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion
            items={[
              { title: "How fast can you get here?", content: "Inside our core areas we average 42 minutes for emergencies. You get the plumber's name and a live ETA by SMS as soon as they're dispatched." },
              { title: "Is there a call-out fee?", content: "₹349 inspection, waived if you go ahead with the repair. Night and Sunday emergencies add a flat ₹500, quoted before we set off." },
              { title: "Do you guarantee your work?", content: "Every repair carries a 12-month labour guarantee. Parts carry the manufacturer's warranty, which we register for you." },
              { title: "Can you deal with my building society?", content: "Yes. We send photos, a written report and an itemised invoice that most societies and insurers accept as-is." },
            ]}
            itemClassName="mb-3 border-2 border-[#0d1b2e] bg-[#f4f6f9]"
            buttonClassName="px-5 py-4 font-archivo-black text-lg text-[#0d1b2e] uppercase"
            panelClassName="px-5 pb-5 text-[#0d1b2e]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d1b2e] px-5 pt-16 pb-8 font-archivo text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <p className="font-archivo-black text-xl text-white">FLOWRIGHT</p>
          <p className="mt-3 text-sm">Licensed plumbing contractor · PMC Reg. No. PL/2014/0881</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-bold text-white uppercase">Services</p>
          {services.slice(0, 4).map((s) => (
            <a key={s.t} href="#services" className="block py-1 hover:text-[#ffcc00]">
              {s.t}
            </a>
          ))}
        </div>
        <div className="text-sm">
          <p className="mb-3 font-bold text-white uppercase">Company</p>
          {links.map((l) => (
            <a key={l.href} href={l.href} className="block py-1 hover:text-[#ffcc00]">
              {l.label}
            </a>
          ))}
        </div>
        <div className="text-sm">
          <p className="mb-3 font-bold text-white uppercase">Contact</p>
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="block py-1 font-bold text-[#ffcc00]">{PHONE}</a>
          <a href="mailto:help@flowright.in" className="block py-1 hover:text-[#ffcc00]">help@flowright.in</a>
          <p className="py-1">Office: Senapati Bapat Rd, Pune 411016</p>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs">© 2026 FlowRight Plumbing Services Pvt. Ltd.</p>
    </footer>
  );
}

export default function Plumber01() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services />
        <How />
        <Areas />
        <Reviews />
        <Faq />
        <CallBand />
      </main>
      <Footer />
    </div>
  );
}
