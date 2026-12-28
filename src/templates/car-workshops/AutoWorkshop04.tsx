import { Clock, Flag, Fuel, Timer, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Pit Stop Express — "Fast Service": yellow & black, checkered flags, italic Kanit, 30-minute promise. */

const p = getPhotos("auto-workshop-04");
const checker = "bg-[repeating-conic-gradient(#111_0%_25%,#fff_0%_50%)] bg-[length:24px_24px]";
const links = [
  { label: "Menu", href: "#menu" },
  { label: "How fast?", href: "#fast" },
  { label: "Locations", href: "#locations" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#ffd400] font-kanit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#top" className="-skew-x-12 bg-[#111] px-4 py-1 text-2xl font-black text-[#ffd400] uppercase italic">
          Pit Stop<span className="text-white">Express</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-2 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="-skew-x-12 px-4 py-2 font-bold text-[#111] uppercase italic hover:bg-[#111] hover:text-[#ffd400]">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu
          links={links}
          variant="dropdown"
          buttonClassName="text-[#111]"
          panelClassName="bg-[#111] text-[#ffd400]"
          linkClassName="font-kanit text-2xl font-black uppercase italic"
        />
      </div>
      <div className={`h-3 ${checker} bg-[length:12px_12px]`} aria-hidden />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#ffd400] px-5 pt-10 pb-24 font-kanit text-[#111]">
      {/* speed lines */}
      <div className="absolute inset-0" aria-hidden>
        {[8, 19, 33, 47, 58, 71, 86].map((y, i) => (
          <span key={y} className="absolute left-0 h-1.5 animate-[speed-line_1.6s_linear_infinite] bg-white" style={{ top: `${y}%`, width: `${14 + (i % 3) * 12}%`, animationDelay: `${i * -0.31}s`, animationDuration: `${1.1 + (i % 4) * 0.3}s` }} />
        ))}
      </div>
      <div className="relative mx-auto max-w-[1500px]">
        <p className="inline-flex -skew-x-12 items-center gap-2 bg-[#111] px-4 py-2 font-bold text-white uppercase italic"><Timer className="size-5 text-[#ffd400]" aria-hidden /> 30 minutes or it&apos;s free</p>
        <div className="relative mt-4">
          <h1 className="relative z-10 text-[clamp(4.6rem,18.5vw,18rem)] leading-[0.74] font-black tracking-[-0.06em] uppercase italic">
            <Reveal as="span" variant="right" className="block">In. Out.</Reveal>
            <span className="mt-[0.24em] block text-[0.36em] leading-[0.9] tracking-[-0.04em]">Back on the road.</span>
          </h1>
          {/* giant stopwatch over the photo */}
          <div className="relative mx-auto mt-10 aspect-square w-[min(84vw,30rem)] lg:absolute lg:-top-6 lg:right-0 lg:mt-0 lg:w-[38vw] lg:max-w-[36rem]">
            <span className="absolute -top-5 left-1/2 h-12 w-16 -translate-x-1/2 rounded-t-xl bg-[#111]" aria-hidden />
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 38vw, 84vw" frameClassName="size-full rounded-full border-[14px] border-[#111] shadow-[14px_18px_0_#111]" />
            <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden>
              {Array.from({ length: 60 }).map((_, i) => (
                <path key={i} d={`M100 14v${i % 5 ? 4 : 11}`} stroke="#fff" strokeWidth={i % 5 ? 1 : 2.6} transform={`rotate(${i * 6} 100 100)`} />
              ))}
              <g className="fx-orbit" style={{ ...vars({ "--fx-t": "6s" }), transformBox: "view-box" }}><path d="M98 116 100 20l2 96Z" fill="#e4002b" /></g>
              <circle cx="100" cy="100" r="22" fill="#111" /><text x="100" y="108" textAnchor="middle" fontSize="22" fontWeight="900" fontStyle="italic" fill="#ffd400" className="font-kanit">30</text>
            </svg>
          </div>
        </div>
        <div className="relative z-10 mt-12 max-w-xl">
          <p className="text-xl font-medium">Oil change, battery, tyres, wipers and AC gas — drive in without an appointment, drive out in half an hour.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#book" className="-skew-x-12 bg-[#111] px-8 py-4 text-xl font-black text-[#ffd400] uppercase italic transition hover:bg-white hover:text-[#111]">Book a bay</a>
            <a href="#menu" className="-skew-x-12 border-4 border-[#111] px-8 py-3 text-xl font-black uppercase italic transition hover:bg-[#111] hover:text-[#ffd400]">See menu</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <Marquee className="-rotate-1 bg-[#111] py-4 font-kanit text-3xl font-black text-[#ffd400] uppercase italic" speed={22}>
      {["No appointment needed", "Genuine oils", "Free 21-point check", "Open 7 days", "Card · UPI · Cash"].map((t) => (
        <span key={t} className="mx-6 flex items-center gap-6">
          {t} <Flag className="size-6" aria-hidden />
        </span>
      ))}
    </Marquee>
  );
}

function Menu() {
  const m = [
    { t: "Express oil change", pr: "₹1,999", m: "20 min", photo: p.s.oil },
    { t: "Battery swap & test", pr: "₹3,899+", m: "15 min", photo: p.s.diagnostics },
    { t: "Tyre rotation & balance", pr: "₹799", m: "25 min", photo: p.s.tyres },
    { t: "AC gas top-up", pr: "₹1,499", m: "30 min", photo: p.s.repair },
    { t: "Wiper & bulb replacement", pr: "₹499+", m: "10 min", photo: p.gallery[0] },
    { t: "Express wash & vacuum", pr: "₹399", m: "20 min", photo: p.s.detailing },
  ];
  return (
    <section id="menu" className="bg-white px-5 py-24 font-kanit">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-6xl font-black text-[#111] uppercase italic md:text-7xl">The menu</h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {m.map((x) => (
            <StaggerItem key={x.t} className="group border-4 border-[#111] bg-white transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#ffd400]">
              <Photo photo={x.photo} sizes="(min-width:1024px) 33vw, 50vw" frameClassName="aspect-[16/10] border-b-4 border-[#111]" />
              <div className="flex items-end justify-between p-5">
                <div>
                  <h3 className="text-2xl font-black text-[#111] uppercase italic">{x.t}</h3>
                  <p className="mt-1 flex items-center gap-1 text-[#111]/60">
                    <Clock className="size-4" aria-hidden /> {x.m}
                  </p>
                </div>
                <p className="-skew-x-12 bg-[#ffd400] px-3 py-1 text-2xl font-black text-[#111] italic">{x.pr}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Fast() {
  const track = "M150 330C40 330 30 180 130 150S270 180 330 120 470 30 600 60 700 180 820 170 1010 60 1080 150 1060 330 930 330 760 250 640 270 480 340 380 335 230 330 150 330Z";
  const laps = [
    { t: "0:00", d: "Drive in & greet", icon: Flag },
    { t: "0:03", d: "21-point check", icon: Zap },
    { t: "0:05", d: "Service starts", icon: Fuel },
    { t: "0:28", d: "Quality check & keys", icon: Timer },
  ];
  return (
    <section id="fast" className="relative overflow-clip bg-[#111] px-5 py-24 font-kanit text-white md:py-28">
      <div className={`absolute inset-x-0 top-0 h-6 ${checker}`} aria-hidden />
      <div className="mx-auto max-w-[1400px]">
        <h2 className="text-6xl leading-[0.85] font-black uppercase italic md:text-9xl">Lap <span className="text-[#ffd400]">times</span></h2>
        {/* the circuit, with a car on it */}
        <svg viewBox="0 0 1160 390" className="mt-8 w-full" fill="none" aria-hidden>
          <path d={track} stroke="#2c2c2c" strokeWidth="46" strokeLinejoin="round" />
          <path d={track} stroke="#ffd400" strokeWidth="2.5" strokeDasharray="16 16" />
          <g className="[offset-rotate:auto] animate-[lap_6s_linear_infinite]" style={{ offsetPath: `path("${track}")` }}>
            <path d="M-26-9h34l14 5v8l-14 5h-34Z" fill="#e4002b" /><path d="M-24-15h12v6h-12Zm0 24h12v6h-12ZM4-14h10v5H4Zm0 23h10v5H4Z" fill="#fff" /><circle cx="-4" cy="0" r="5" fill="#ffd400" />
          </g>
          <g transform="translate(140 306)">{[0, 1, 2, 3].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={c * 12} y={r * 12} width="12" height="12" fill={(r + c) % 2 ? "#fff" : "#111"} />))}</g>
        </svg>
        <ol className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {laps.map((l, i) => (
            <li key={l.t}>
              <Reveal variant="skew" delay={i * 0.12}>
                <p className="text-6xl leading-none font-black tracking-tight tabular-nums italic md:text-8xl">{l.t}</p>
                <p className="mt-3 flex items-center gap-2 text-lg uppercase"><l.icon className="size-6 shrink-0 text-[#ffd400]" aria-hidden /> {l.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-2xl text-lg text-white/75">Over 30 minutes on any menu service? Your service is on us. We&apos;ve paid out 41 times in 18,000 visits — we&apos;re still proud of that number.</p>
      </div>
    </section>
  );
}

function Locations() {
  const l = [
    { n: "Andheri West", a: "Link Road, opp. Infiniti Mall", h: "7am – 10pm", photo: p.about },
    { n: "Thane", a: "Ghodbunder Road, Kasarvadavali", h: "7am – 10pm", photo: p.gallery[1] },
    { n: "Navi Mumbai", a: "Palm Beach Road, Sanpada", h: "8am – 9pm", photo: p.gallery[2] },
  ];
  return (
    <section id="locations" className="bg-[#ffd400] px-5 py-24 font-kanit">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-6xl font-black text-[#111] uppercase italic">Pit lanes</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {l.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className="bg-[#111] p-3 text-white">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" />
              <div className="p-4">
                <h3 className="text-3xl font-black uppercase italic">{x.n}</h3>
                <p className="text-white/70">{x.a}</p>
                <p className="mt-2 text-[#ffd400]">{x.h} · 7 days</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24 font-kanit">
      <div className="mx-auto max-w-3xl border-4 border-[#111] p-8 shadow-[12px_12px_0_#ffd400] md:p-12">
        <h2 className="text-5xl font-black text-[#111] uppercase italic">Skip the queue</h2>
        <p className="mt-2 text-lg text-[#111]/60">Walk-ins welcome — booked bays go first.</p>
        <ContactForm
          className="mt-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "branch", label: "Branch", type: "select", options: ["Andheri West", "Thane", "Navi Mumbai"], required: true, half: true },
            { name: "time", label: "Arrival time", type: "time", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: ["Express oil change", "Battery swap & test", "Tyre rotation & balance", "AC gas top-up", "Wiper & bulb replacement", "Express wash & vacuum"], required: true },
          ]}
          labelClassName="font-bold uppercase italic text-[#111]"
          inputClassName="border-4 border-[#111] px-4 py-3 text-lg text-[#111] focus:bg-[#ffd400]/20"
          buttonClassName="w-full -skew-x-6 bg-[#111] py-5 text-2xl font-black text-[#ffd400] uppercase italic hover:bg-[#ffd400] hover:text-[#111]"
          submitLabel="Green flag!"
          successTitle="Bay reserved 🏁"
          successMessage="Show this SMS at the pit lane entry and roll straight in."
        />
      </div>
    </section>
  );
}

function ThreeSteps() {
  const s = [
    ["Drive in", "No appointment needed. Pull into any lane, our crew greets you at the window.", "#e4002b"],
    ["30 minutes", "Oil, filters, fluids and a 21-point check while you grab a chai.", "#ffb000"],
    ["Drive out", "Digital report on WhatsApp, pay by UPI, and you're back on the road.", "#19c84b"],
  ];
  return (
    <section id="steps" className="overflow-clip bg-[#ffd400] px-5 py-24 font-kanit text-[#111]">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="text-center text-6xl leading-[0.85] font-black uppercase italic md:text-9xl">Lights out. Go.</h2>
        {/* start gantry */}
        <ol className="relative mt-14 grid gap-4 rounded-3xl bg-[#111] p-5 text-white md:grid-cols-3 md:p-8">
          {s.map(([t, d, c], i) => (
            <li key={t} className="flex flex-col items-center px-4 py-6 text-center">
              <span className="relative grid size-32 place-items-center rounded-full border-8 border-[#2c2c2c] text-6xl font-black italic md:size-44" style={{ background: c, boxShadow: `0 0 70px ${c}88, inset 0 0 30px #0006` }}>
                {i + 1}
                <span className="fx-pulse absolute inset-0 rounded-full border-4" style={{ borderColor: c, ...vars({ "--fx-d": `${i * 0.8}s` }) }} aria-hidden />
              </span>
              <h3 className="mt-7 text-4xl font-black uppercase italic">{t}</h3>
              <p className="mt-2 max-w-xs text-white/80">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#ffd400] px-5 py-24 font-kanit">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-6xl font-black text-[#111] uppercase italic md:text-7xl">Quick Qs</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What if it takes longer than 30 minutes?", content: "If a menu service runs past 30 minutes from when we start, that service is on us. Repairs found during the check are always quoted first." },
              { title: "Which oil do you use?", content: "Manufacturer-approved grades for your exact model, from sealed containers opened in front of you." },
              { title: "Does it affect my car's warranty?", content: "No. We use approved parts and fluids and stamp your service record, so your manufacturer warranty stays valid." },
            ]}
            itemClassName="mb-3 border-4 border-[#111] bg-white"
            buttonClassName="px-5 py-4 text-xl font-black text-[#111] uppercase italic"
            panelClassName="px-5 pb-5 text-[#111]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111] font-kanit text-white/60">
      <div className={`h-6 ${checker}`} aria-hidden />
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-12 md:flex-row md:items-center">
        <p className="text-4xl font-black text-[#ffd400] uppercase italic">Pit Stop Express</p>
        <p>Helpline <a href="tel:+918655030030" className="text-white hover:text-[#ffd400]">86550 30030</a> · hello@pitstopexpress.in</p>
        <p className="text-sm">© 2026 Pit Stop Express Auto Care LLP</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop04() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Menu />
        <Fast />
        <Locations />
        <ThreeSteps />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
