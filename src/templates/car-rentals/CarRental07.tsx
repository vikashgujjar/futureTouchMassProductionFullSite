import { BatteryCharging, Leaf, MapPin, PlugZap, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* GreenMile EV Rentals — "EV Clean": white, electric green, range bars and charge stats. Urbanist. */

const p = getPhotos("car-rental-07");
const links = [
  { label: "Cars", href: "#cars" },
  { label: "Charging", href: "#charging" },
  { label: "Impact", href: "#impact" },
  { label: "Reserve", href: "#reserve" },
];

const evs = [
  { n: "Tata Nexon EV Max", range: 437, fast: "56 min", day: "₹2,600", ph: p.s.suv },
  { n: "MG ZS EV", range: 461, fast: "60 min", day: "₹3,200", ph: p.cta },
  { n: "Mercedes-Benz EQE", range: 550, fast: "32 min", day: "₹9,900", ph: p.s.chauffeur },
  { n: "BYD Seal", range: 650, fast: "26 min", day: "₹8,400", ph: p.s.luxury },
];
const MAX = 700;

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0c1f16]/5 bg-white/90 font-urbanist backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-2xl font-extrabold text-[#0c1f16]">
          <Zap className="size-6 fill-[#00c46a] text-[#00c46a]" aria-hidden /> greenmile
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-semibold text-[#0c1f16]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#00c46a]">{l.label}</a>)}
          <a href="#reserve" className="rounded-full bg-[#0c1f16] px-5 py-2.5 text-white hover:bg-[#00c46a]">Reserve an EV</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0c1f16]" panelClassName="bg-white text-[#0c1f16] border-b border-[#0c1f16]/10" linkClassName="text-2xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#eafff3] px-5 pt-12 pb-20 md:px-10">
      <div className="mx-auto max-w-[92rem]">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#0c1f16] px-4 py-1.5 font-urbanist text-sm font-bold text-[#7dffb8]"><Leaf className="size-4" aria-hidden /> 100% electric fleet · Pune &amp; Mumbai</span>
        <h1 className="mt-5 font-urbanist text-[clamp(3.6rem,13.4vw,13.5rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-[#0c1f16]">
          Rent quiet.<br />Drive <span className="text-[#009a53]">clean.</span>
        </h1>
        {/* the car sits inside a battery that is filling up */}
        <div className="relative mt-10 flex items-center md:mt-12">
          <svg viewBox="0 0 700 260" className="pointer-events-none absolute right-0 bottom-[86%] hidden w-[36%] overflow-visible lg:block" aria-hidden>
            <path d="M640 250V150C640 30 520 20 460 70S330 190 230 130 60 20 20 60" fill="none" stroke="#0c1f16" strokeWidth="13" strokeLinecap="round" pathLength={1} className="fx-draw-in" />
            <path d="M640 250V150C640 30 520 20 460 70S330 190 230 130 60 20 20 60" fill="none" stroke="#00c46a" strokeWidth="4" className="fx-dash" style={vars({ "--fx-dash": "8 10" })} />
          </svg>
          <div className="relative isolate aspect-[4/3.4] flex-1 overflow-hidden rounded-[2.2rem] border-[10px] border-[#0c1f16] md:aspect-[2.9/1] md:rounded-[3.5rem] md:border-[14px]">
            <Photo photo={p.hero} priority sizes="(min-width:1472px) 1400px, 100vw" className="object-cover" frameClassName="absolute inset-0 -z-20" />
            <div className="absolute inset-0 -z-10 grid grid-cols-8 gap-1.5 p-2 md:gap-3 md:p-3" aria-hidden>
              {Array.from({ length: 8 }, (_, i) => <span key={i} className={`animate-[cell-on_0.6s_ease-out_both] rounded-xl md:rounded-3xl ${i < 6 ? "bg-[#00c46a]/55" : i === 6 ? "bg-[#00c46a]/55 fx-blink" : "bg-white/20"} mix-blend-hard-light`} style={{ animationDelay: `${i * 0.18}s` }} />)}
            </div>
            <div className="absolute bottom-4 left-4 rounded-3xl bg-white px-6 py-4 font-urbanist text-[#0c1f16] md:bottom-7 md:left-7">
              <p className="flex items-center gap-2 text-sm font-bold"><BatteryCharging className="size-5 text-[#008a4a]" aria-hidden /> Charging</p>
              <p className="text-6xl leading-none font-extrabold tracking-[-0.05em] md:text-8xl">82%</p>
              <p className="mt-1 text-sm">≈ 12 min to 100% · 150 kW</p>
            </div>
          </div>
          <span className="h-24 w-4 rounded-r-2xl bg-[#0c1f16] md:h-44 md:w-8" aria-hidden />
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 font-urbanist">
          <p className="max-w-lg text-lg text-[#0c1f16]">Every car leaves fully charged with a free fast-charging card. Range anxiety? We&apos;ll plan your stops for you.</p>
          <div className="flex flex-wrap gap-3 font-bold">
            <a href="#cars" className="rounded-full bg-[#00c46a] px-7 py-4 text-[#0c1f16] hover:bg-[#0c1f16] hover:text-white">See the EVs</a>
            <a href="#charging" className="rounded-full border-2 border-[#0c1f16] px-7 py-4 text-[#0c1f16] hover:bg-white">How charging works</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cars() {
  return (
    <section id="cars" className="bg-[#f3faf6] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-urbanist text-5xl font-extrabold text-[#0c1f16]">Choose by range</h2>
          <p className="font-urbanist text-[#0c1f16]/60">Certified range (ARAI/WLTP). Real-world is ~80%.</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
          {evs.map((e) => (
            <StaggerItem key={e.n} as="article" className="grid grid-cols-[8rem_1fr] gap-5 rounded-3xl bg-white p-4 sm:grid-cols-[11rem_1fr]">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Photo photo={e.ph} sizes="180px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="flex flex-col justify-center font-urbanist">
                <h3 className="text-xl font-extrabold text-[#0c1f16]">{e.n}</h3>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#0c1f16]/10">
                    <div className="h-full rounded-full bg-[#00c46a]" style={{ width: `${(e.range / MAX) * 100}%` }} />
                  </div>
                  <span className="text-sm font-bold text-[#0c1f16] tabular-nums">{e.range} km</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="flex items-center gap-1.5 text-[#0c1f16]/60"><PlugZap className="size-4" aria-hidden /> 10–80% in {e.fast}</span>
                  <span className="font-extrabold text-[#0a8f4e]">{e.day}/day</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Charging() {
  return (
    <section id="charging" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-urbanist text-5xl font-extrabold text-[#0c1f16]">Charging, handled.</h2></Reveal>
          <ol className="mt-10 space-y-6">
            {[
              ["Free charging card", "Works at 1,800+ Tata Power, Statiq and Zeon fast chargers."],
              ["Route planned for you", "Tell us where you're going; we send stops with café and toilet info."],
              ["Return at any charge", "No need to bring it back full. We charge it — no extra fee above 20%."],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.1} className="flex gap-5 font-urbanist">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#00c46a] font-extrabold text-[#0c1f16]">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0c1f16]">{t}</h3>
                  <p className="text-[#0c1f16]/60">{d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section id="impact" className="relative isolate overflow-hidden bg-[#0c1f16] px-5 py-24 font-urbanist text-white md:px-10 md:py-36">
      {/* 41 lakh km is a little over a hundred laps of the planet */}
      <svg viewBox="0 0 800 800" className="absolute top-1/2 right-[-14rem] -z-10 w-[46rem] -translate-y-1/2 max-lg:opacity-30 lg:right-[-4rem] lg:w-[54rem]" aria-hidden>
        <circle cx="400" cy="400" r="230" fill="#123625" stroke="#00c46a" strokeWidth="2" />
        {[60, 120, 180].map((r) => <ellipse key={r} cx="400" cy="400" rx={r} ry="230" fill="none" stroke="#00c46a" strokeOpacity="0.55" />)}
        {[-150, -75, 0, 75, 150].map((y) => <path key={y} d={`M${400 - Math.sqrt(52900 - y * y)} ${400 + y}H${400 + Math.sqrt(52900 - y * y)}`} stroke="#00c46a" strokeOpacity="0.55" />)}
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="400" cy="400" rx={262 + i * 9} ry={70 + i * 6} fill="none" stroke="#7dffb8" strokeOpacity={0.9 - i * 0.06} strokeWidth="2.5" transform="rotate(-22 400 400)" strokeDasharray="260 40" className="animate-[fx-dash_2s_linear_infinite]" />)}
      </svg>
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl text-4xl font-extrabold tracking-tight md:text-6xl">Every kilometre our renters drove last year</h2>
        <p className="mt-10 text-[clamp(5.5rem,20vw,18rem)] leading-[0.8] font-extrabold tracking-[-0.07em] text-[#00e07a]">41 <span className="text-[0.4em] tracking-[-0.03em]">lakh km</span></p>
        <p className="mt-6 max-w-md text-xl">driven on electricity. That&apos;s about 102 times round the equator.</p>
        <dl className="mt-14 flex flex-wrap gap-x-16 gap-y-8 border-t-2 border-[#00c46a] pt-8 lg:w-3/5">
          <div><dd className="text-5xl font-extrabold md:text-7xl">612 tonnes</dd><dt className="mt-1 text-lg">CO₂ not emitted</dt></div>
          <div><dd className="text-5xl font-extrabold md:text-7xl">74%</dd><dt className="mt-1 text-lg">charged on renewable power</dt></div>
        </dl>
      </div>
    </section>
  );
}

function ReserveSection() {
  return (
    <section id="reserve" className="bg-[#f3faf6] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-urbanist text-5xl font-extrabold text-[#0c1f16]">Reserve an EV</h2>
          <p className="mt-4 font-urbanist text-[#0c1f16]/65">First time in an EV? A 10-minute handover covers regen braking, charging and the app.</p>
          <p className="mt-8 flex items-center gap-2 font-urbanist font-semibold text-[#0c1f16]"><MapPin className="size-5 text-[#00c46a]" aria-hidden /> Hubs: Baner, Kalyani Nagar (Pune) · BKC, Powai (Mumbai)</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl">
            <Photo photo={p.about} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-white p-6 font-urbanist shadow-sm md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "car", label: "EV", type: "select", options: evs.map((e) => e.n), required: true },
            { name: "hub", label: "Hub", type: "select", options: ["Baner, Pune", "Kalyani Nagar, Pune", "BKC, Mumbai", "Powai, Mumbai"], required: true },
            { name: "from", label: "From", type: "date", required: true, half: true },
            { name: "to", label: "To", type: "date", required: true, half: true },
          ]}
          labelClassName="text-sm font-bold text-[#0c1f16]"
          inputClassName="rounded-xl border-2 border-[#0c1f16]/10 bg-[#f3faf6] px-4 py-3 text-[#0c1f16] focus:border-[#00c46a]"
          buttonClassName="w-full rounded-full bg-[#00c46a] py-4 font-extrabold text-[#0c1f16] hover:bg-[#0c1f16] hover:text-white"
          submitLabel="Reserve"
          successClassName="text-[#0c1f16]"
          successTitle="Charged and waiting ⚡"
          successMessage="Your booking details are on their way by email."
        />
      </div>
    </section>
  );
}

function FirstEv() {
  const t = [
    ["Charge overnight", "Plug into any 15 A socket for a full charge by morning. Cable in the boot.", 100],
    ["Use fast chargers on trips", "20 to 80% in about 40 minutes. Our app shows chargers on your route.", 80],
    ["Drive in Eco mode", "Regenerative braking adds range every time you slow down.", 55],
    ["Return at 20% or more", "No need to bring it back full, just above 20%.", 20],
  ] as const;
  return (
    <section id="first-ev" className="bg-white px-5 py-24 font-urbanist md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-extrabold tracking-[-0.04em] text-[#0c1f16] md:text-8xl">First time in an EV?</h2>
        {/* one trip, told by the battery */}
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.map(([h, d, n]) => (
            <li key={h}>
              <span className="mx-auto block h-3 w-16 rounded-t-lg bg-[#0c1f16]" aria-hidden />
              <div className="relative h-72 overflow-clip rounded-[2rem] border-[8px] border-[#0c1f16] bg-[#eafff3] md:h-96">
                <span className="fx-fill-y absolute inset-x-0 bottom-0 origin-bottom" style={{ height: `${n}%`, background: n > 20 ? "linear-gradient(#5cf0a3,#00c46a)" : "#ffb020" }} aria-hidden />
                <span className="absolute inset-0 bg-[repeating-linear-gradient(transparent_0_18%,#0c1f16_18%_19%)] opacity-20" aria-hidden />
                <p className="absolute top-5 left-5 text-6xl font-extrabold tracking-[-0.05em] text-[#0c1f16]">{n}%</p>
              </div>
              <h3 className="mt-5 text-2xl font-extrabold text-[#0c1f16]">{h}</h3>
              <p className="mt-1 text-lg text-[#0c1f16]/85">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f3faf6] px-5 py-24 font-urbanist md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-urbanist text-5xl font-extrabold text-[#0c1f16]">EV questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Who pays for charging?", content: "Charging at our hubs is free. Public fast charging is billed at cost through the app." },
              { title: "How far can I go on one charge?", content: "Between 250 and 450 km depending on the car, the speed and how much you use the AC." },
              { title: "Can I take it out of the city?", content: "Yes. Pune–Mumbai, Bengaluru–Mysuru and Delhi–Jaipur all have fast chargers every 50 km." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-5 text-lg font-bold text-[#0c1f16]"
            panelClassName="px-6 pb-5 text-[#0c1f16]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-5 py-10 font-urbanist text-sm text-[#0c1f16]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="flex items-center gap-2 text-xl font-extrabold text-[#0c1f16]"><Zap className="size-5 fill-[#00c46a] text-[#00c46a]" aria-hidden /> greenmile</p>
        <a href="mailto:drive@greenmile.in" className="hover:text-[#00c46a]">drive@greenmile.in</a>
        <p>© 2026 GreenMile EV Rentals</p>
      </div>
    </footer>
  );
}

export default function CarRental07() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Cars />
        <Charging />
        <Impact />
        <FirstEv />
        <Faq />
        <ReserveSection />
      </main>
      <Footer />
    </div>
  );
}
