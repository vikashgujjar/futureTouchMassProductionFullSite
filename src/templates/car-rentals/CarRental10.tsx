import { ArrowRight, Flag, Gauge, Timer } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
/* Velocity Supercars — "Supercar Motion": black, neon yellow, skewed speed lines, italic motion type. Unbounded + Inter Tight. */

const p = getPhotos("car-rental-10");
const links = [
  { label: "Garage", href: "#garage" },
  { label: "Track days", href: "#track" },
  { label: "Experiences", href: "#experiences" },
  { label: "Book", href: "#book" },
];

const speedLines = "[background-image:repeating-linear-gradient(-20deg,transparent_0,transparent_38px,rgba(230,255,0,0.06)_39px,transparent_41px)]";

const garage = [
  { n: "Porsche 911 GT3 RS", hp: "518", s: "3.2", pr: "₹2,10,000", ph: p.tall },
  { n: "McLaren 765LT", hp: "765", s: "2.8", pr: "₹3,20,000", ph: p.gallery[1] },
  { n: "McLaren 720S", hp: "710", s: "2.9", pr: "₹2,80,000", ph: p.hero },
  { n: "Track-only hypercar", hp: "800+", s: "2.5", pr: "Members", ph: p.gallery[3] },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-inter-tight">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="font-unbounded text-lg font-black text-white uppercase italic">Velocity<span className="text-[#e6ff00]">/</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-xs font-semibold tracking-[0.25em] text-white/80 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#e6ff00]">{l.label}</a>)}
          <a href="#book" className="-skew-x-12 bg-[#e6ff00] px-6 py-3 text-[#050505] hover:bg-white"><span className="inline-block skew-x-12">Book a drive</span></a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#e6ff00]" panelClassName="bg-[#050505] text-white" linkClassName="font-unbounded text-4xl font-black uppercase italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#050505] px-5 pt-28 pb-20 md:px-10">
      <Photo photo={p.gallery[0]} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0 -z-20" />
      <div className={`absolute inset-0 -z-10 bg-[linear-gradient(to_top,#050505_10%,#050505a6_55%,#050505cc)] ${speedLines}`} aria-hidden />
      {/* rev counter: the needle takes exactly 2.8 seconds */}
      <svg viewBox="0 0 800 800" className="absolute top-[32%] left-1/2 -z-10 w-[118vw] -translate-1/2 md:top-1/2 md:left-[66%] md:w-[min(78vw,66rem)]" aria-hidden>
        <circle cx="400" cy="400" r="372" fill="#050505" fillOpacity="0.55" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M156 644A345 345 0 1 1 644 644" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="26" />
        <path d="M156 644A345 345 0 1 1 644 644" fill="none" stroke="#e6ff00" strokeWidth="26" pathLength={1} strokeDasharray="1" className="animate-[ecg_2.8s_cubic-bezier(0.5,0,0.3,1)_0.4s_both]" />
        {Array.from({ length: 41 }, (_, i) => <path key={i} d={i % 5 ? "M400 84v16" : "M400 84v36"} stroke={i > 34 ? "#ff3b30" : "#fff"} strokeWidth={i % 5 ? 3 : 7} transform={`rotate(${-135 + i * 6.75} 400 400)`} />)}
        {Array.from({ length: 9 }, (_, i) => { const a = ((-225 + i * 33.75) * Math.PI) / 180; return <text key={i} x={(400 + 248 * Math.cos(a)).toFixed(1)} y={(400 + 248 * Math.sin(a) + 16).toFixed(1)} textAnchor="middle" fontSize="46" fontWeight="900" fill={i > 6 ? "#ff3b30" : "#fff"} className="font-unbounded">{i}</text>; })}
        <g className="animate-[needle-rev_2.8s_cubic-bezier(0.5,0,0.3,1)_0.4s_both]" style={{ transformBox: "view-box", transformOrigin: "400px 400px" }}><path d="M388 440 396 96h8l8 344Z" fill="#ff3b30" /></g>
        <circle cx="400" cy="400" r="34" fill="#050505" stroke="#fff" strokeWidth="6" />
      </svg>
      <div className="mx-auto w-full max-w-7xl">
        <h1 className="font-unbounded text-[clamp(3.5rem,13.6vw,13.4rem)] leading-[0.84] font-black tracking-[-0.07em] text-white uppercase italic">
          0–100<br /><span className="text-[#e6ff00]">in 2.8s.</span>
        </h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-md font-inter-tight text-lg text-white">
            <p className="font-semibold text-[#e6ff00]">Supercar rentals · Bengaluru &amp; Buddh circuit</p>
            <p className="mt-2">Self-drive or track-day experiences in the cars on your bedroom wall. Fully insured, instructor optional.</p>
          </div>
          <a href="#garage" className="inline-flex -skew-x-12 items-center gap-3 bg-[#e6ff00] px-8 py-5 font-unbounded text-sm font-bold text-[#050505] uppercase hover:bg-white">
            <span className="flex skew-x-12 items-center gap-3">Enter the garage <ArrowRight className="size-5" aria-hidden /></span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Tape() {
  return (
    <div className="-skew-y-2 bg-[#e6ff00] py-3">
      <Marquee speed={20}>
        {["V10", "V8 TWIN-TURBO", "FLAT-SIX", "710 HP", "330 KM/H", "LAUNCH CONTROL"].map((t) => (
          <span key={t} className="mx-8 font-unbounded text-2xl font-black text-[#050505] italic">{t} {"//"}</span>
        ))}
      </Marquee>
    </div>
  );
}

function Garage() {
  return (
    <section id="garage" className={`bg-[#050505] px-5 py-28 md:px-10 ${speedLines}`}>
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-unbounded text-5xl font-black text-white uppercase italic md:text-7xl">The garage</h2></Reveal>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {garage.map((c) => (
            <StaggerItem key={c.n} as="article" className="group relative overflow-hidden border border-white/10 bg-[#0d0d0d]">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Photo photo={c.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" frameClassName="absolute inset-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] to-transparent" aria-hidden />
              </div>
              <div className="relative -mt-14 p-6">
                <h3 className="font-unbounded text-2xl font-bold text-white uppercase italic">{c.n}</h3>
                <div className="mt-5 grid grid-cols-3 gap-2 font-inter-tight">
                  <div className="border-l-2 border-[#e6ff00] pl-3"><p className="text-2xl font-bold text-white">{c.hp}</p><p className="text-xs text-white/50 uppercase">hp</p></div>
                  <div className="border-l-2 border-[#e6ff00] pl-3"><p className="text-2xl font-bold text-white">{c.s}s</p><p className="text-xs text-white/50 uppercase">0–100</p></div>
                  <div className="border-l-2 border-[#e6ff00] pl-3"><p className="text-lg font-bold text-[#e6ff00]">{c.pr}</p><p className="text-xs text-white/50 uppercase">per day</p></div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Track() {
  const lap = "M150 470H820C900 470 930 430 900 380L850 300C830 260 860 230 900 225 960 215 960 150 900 140L620 100C560 92 540 130 570 165 610 215 560 260 500 235L330 160C270 132 210 150 200 210L180 300C172 345 130 350 105 380 75 420 95 470 150 470Z";
  return (
    <section id="track" className="relative isolate overflow-clip bg-[#050505] px-5 py-28 md:px-10 md:py-36">
      <Photo photo={p.gallery[2]} sizes="100vw" className="object-cover opacity-25" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl">
        <h2 className="font-unbounded text-[clamp(2.4rem,8.4vw,8.2rem)] leading-[0.88] font-black tracking-[-0.06em] text-white uppercase italic">Track days<br /><span className="text-[#e6ff00]">at Buddh</span></h2>
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.7fr_1fr]">
          {/* a circuit, a racing line and a car lapping it */}
          <svg viewBox="40 60 960 450" className="w-full overflow-visible" role="img" aria-label="Illustration of a racing lap">
            <path d={lap} fill="none" stroke="#fff" strokeWidth="40" strokeLinejoin="round" />
            <path d={lap} fill="none" stroke="#1b1b1b" strokeWidth="32" strokeLinejoin="round" />
            <path d={lap} fill="none" stroke="#e6ff00" strokeWidth="6" pathLength={1} className="fx-draw" />
            <path d="M420 448v44" stroke="#fff" strokeWidth="12" strokeDasharray="6 6" />
            {[0, 0.16, 0.32].map((d) => <circle key={d} r={d ? 8 : 13} fill={d ? "#ff8a80" : "#ff3b30"} opacity={1 - d * 1.8} className="animate-[lap_6s_cubic-bezier(0.45,0.1,0.55,0.9)_infinite]" style={{ offsetPath: `path("${lap}")`, animationDelay: `${d - 6}s` }} />)}
          </svg>
          <div className="font-inter-tight text-white">
            <p className="text-lg">5.14 km of F1-grade tarmac. Six timed laps with a racing instructor riding shotgun, then a hot lap from a pro.</p>
            {[["6 laps", "timed, with telemetry", Timer], ["296 km/h", "fastest customer lap", Gauge]].map(([n, l, Icon]) => {
              const I = Icon as typeof Flag;
              return (
                <div key={l as string} className="mt-6 border-t-2 border-[#e6ff00] pt-4">
                  <p className="flex items-center justify-between font-unbounded text-4xl font-black tracking-[-0.05em] italic">{n as string}<I className="size-7 text-[#e6ff00]" aria-hidden /></p>
                  <p className="mt-1">{l as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experiences() {
  const ex = [
    ["Nandi Hills sunrise run", "2 hrs · self-drive with lead car", "₹38,000"],
    ["Coorg weekend", "48 hrs · route, stays & fuel", "₹3,90,000"],
    ["Track day", "Half day at Buddh · instructor", "₹65,000"],
    ["Proposal package", "Supercar + chauffeur + florals", "₹1,20,000"],
  ];
  return (
    <section id="experiences" className="bg-[#0d0d0d] px-5 py-28 md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] [&>*]:min-w-0">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden">
          <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-unbounded text-5xl font-black text-white uppercase italic">Experiences</h2></Reveal>
          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {ex.map(([t, d, pr], i) => (
              <Reveal as="li" key={t} delay={i * 0.06} className="group flex items-center justify-between gap-4 py-6">
                <div>
                  <h3 className="font-unbounded text-base font-bold break-words text-white uppercase italic transition sm:text-lg group-hover:translate-x-2 group-hover:text-[#e6ff00]">{t}</h3>
                  <p className="font-inter-tight text-sm text-white/55">{d}</p>
                </div>
                <span className="shrink-0 font-inter-tight font-bold text-[#e6ff00]">{pr}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className={`bg-[#e6ff00] px-5 py-24 md:px-10`}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-unbounded text-5xl font-black text-[#050505] uppercase italic md:text-6xl">Book your drive</h2>
          <p className="mt-5 font-inter-tight text-lg text-[#050505]/75">Drivers must be 25+ with a licence held for 5 years. Security deposit is pre-authorised, not charged.</p>
        </Reveal>
        <ContactForm
          className="bg-[#050505] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "car", label: "Car", type: "select", options: garage.map((g) => g.n), required: true, half: true },
            { name: "type", label: "Experience", type: "select", options: ["Self-drive day", "Nandi Hills run", "Coorg weekend", "Track day", "Proposal package"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true },
          ]}
          labelClassName="text-xs font-semibold tracking-[0.2em] text-[#e6ff00] uppercase"
          inputClassName="border-0 border-b-2 border-white/20 bg-transparent px-0 py-3 text-white focus:border-[#e6ff00] [&_option]:text-black"
          buttonClassName="w-full -skew-x-6 bg-[#e6ff00] py-4 font-unbounded text-sm font-black text-[#050505] uppercase hover:bg-white"
          submitLabel="Request booking"
          successClassName="text-white"
          successTitle="Engines warming."
          successMessage="A Velocity host will call within the hour to confirm."
        />
      </div>
    </section>
  );
}

function Requirements() {
  const r = [
    ["Age 25+", "With a full licence held for at least 5 years."],
    ["Briefing", "A 30-minute car handover and controls walkthrough."],
    ["Deposit", "₹5 lakh hold on a credit card, released after return."],
    ["Track-only cars", "Some models are driven only on circuit days, with an instructor."],
  ];
  return (
    <section id="requirements" className="overflow-clip bg-[#0d0d0d] px-5 py-28 font-inter-tight text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-unbounded text-[clamp(2.2rem,7vw,7rem)] leading-[0.9] font-black tracking-[-0.06em] uppercase italic">Before you <span className="text-[#e6ff00]">launch</span></h2>
        {/* launch-control checklist: each bar goes green as it passes */}
        <ol className="mt-12 space-y-3">
          {r.map(([t, d], i) => (
            <li key={t} className="relative isolate overflow-clip bg-[#1b1b1b]" style={{ marginLeft: `min(${i * 4}vw, ${i * 4}rem)` }}>
              <span className="fx-fill-x absolute inset-0 -z-10 origin-left bg-[#e6ff00]" aria-hidden />
              <div className="grid items-center gap-1 px-6 py-6 mix-blend-normal md:grid-cols-[1fr_1fr] md:px-10 md:py-8">
                <h3 className="w-fit bg-[#050505] px-4 py-2 font-unbounded text-xl font-black tracking-[-0.04em] uppercase italic md:text-4xl">{t}</h3>
                <p className="w-fit bg-[#050505] px-4 py-2 md:text-lg">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Numbers() {
  const s = [
    { to: 12, suffix: "", label: "supercars in the garage" },
    { to: 3, suffix: "", label: "racing circuits partnered" },
    { to: 1900, suffix: "+", label: "drivers handed the keys" },
    { to: 0, suffix: "", label: "speeding tickets we'll pay for" },
  ];
  return (
    <section id="numbers" className="bg-[#e6ff00] px-5 py-20 font-inter-tight text-[#050505] md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
        {s.map((x, i) => (
          <Reveal key={x.label} variant="scale" delay={i * 0.08}>
            <p className="font-unbounded text-3xl font-black italic sm:text-5xl md:text-6xl">
              <CountUp to={x.to} suffix={x.suffix} />
            </p>
            <p className="mt-2 text-sm font-bold uppercase">{x.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#050505] px-5 py-10 font-inter-tight text-xs tracking-[0.2em] text-white/50 uppercase md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-unbounded text-lg font-black tracking-normal text-white italic">Velocity<span className="text-[#e6ff00]">/</span></p>
        <a href="tel:+918046001010" className="hover:text-[#e6ff00]">+91 80 4600 1010</a>
        <p>© 2026 Velocity Supercars · Bengaluru</p>
      </div>
    </footer>
  );
}

export default function CarRental10() {
  return (
    <div className="bg-[#050505]">
      <Header />
      <main>
        <Hero />
        <Tape />
        <Garage />
        <Track />
        <Experiences />
        <Requirements />
        <Numbers />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
