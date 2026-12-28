import { Flame, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Pulse HIIT Studio — "Neon Energy": neon pink on black, kinetic marquees, intensity meters. */

const p = getPhotos("gym-03");
const links = [
  { label: "Classes", href: "#classes" },
  { label: "Packs", href: "#packs" },
  { label: "Book", href: "#book" },
];


function Header() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#ff2fa6]/40 bg-[#08070b]/80 px-5 py-3 backdrop-blur">
        <a href="#top" className="flex items-center gap-1 font-unbounded text-lg font-black text-white">
          PULSE<Zap className="size-5 fill-[#ff2fa6] text-[#ff2fa6]" aria-hidden />
        </a>
        <nav aria-label="Primary" className="hidden gap-8 font-dm-sans text-sm text-white/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ff2fa6]">{l.label}</a>
          ))}
        </nav>
        <a href="#book" className="hidden rounded-full bg-[#ff2fa6] px-5 py-2 font-dm-sans text-sm font-bold text-[#08070b] shadow-[0_0_20px_#ff2fa6] md:inline-block">Try free</a>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-white" panelClassName="bg-[#08070b] text-white rounded-3xl border border-[#ff2fa6]/40" linkClassName="font-unbounded text-2xl font-black" />
      </div>
    </header>
  );
}

function Hero() {
  const ecg = "M0 100H180l20-14 20 14h40l18 22 26-118 30 176 22-80h60l24-20 24 20h176l20-14 20 14h40l18 22 26-118 30 176 22-80h60l24-20 24 20h176l20-14 20 14h40l18 22 26-118 30 176 22-80h200";
  return (
    <section id="top" className="relative overflow-clip bg-[#08070b] pt-28 text-white">
      <div className="fx-aurora absolute inset-0 opacity-45" style={vars({ "--c1": "#ff2fa6", "--c2": "#5b1040", "--c3": "#08070b" })} aria-hidden />
      <div className="relative mx-auto max-w-[1500px] px-5">
        <p className="text-center font-dm-sans text-sm tracking-[0.3em] text-[#ff7cc6] uppercase">45 minutes · 20 stations · zero excuses</p>
        <h1 className="mt-5 text-center font-unbounded text-[clamp(2.9rem,14.6vw,14.5rem)] leading-[0.8] font-black tracking-[-0.07em]">
          <span className="block text-[0.5em] tracking-[-0.05em]">Feel the</span>
          <span className="block animate-[heartbeat_1.1s_ease-in-out_infinite] text-[#ff2fa6] [text-shadow:0_0_70px_#ff2fa6aa]">pulse.</span>
        </h1>
      </div>
      <svg viewBox="0 0 1440 190" preserveAspectRatio="none" className="relative z-10 -mt-[2vw] h-28 w-full drop-shadow-[0_0_14px_#ff2fa6] md:h-44" fill="none" aria-hidden>
        <path d={ecg} stroke="#ff2fa6" strokeOpacity="0.25" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d={ecg} pathLength={1} strokeDasharray="0.3 0.7" className="animate-[ecg_2.2s_linear_infinite]" stroke="#fff" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="relative mt-4 flex h-[58vh] min-h-[340px] gap-2 px-2 md:gap-4 md:px-4">
        {[p.s.hiit, p.hero, p.s.cardio].map((ph, i) => (
          <Reveal key={ph.id || i} variant="up" delay={i * 0.12} className="flex-1 -skew-x-[7deg] overflow-hidden rounded-t-3xl">
            <Photo photo={ph} priority={i === 1} sizes="(min-width:768px) 40vw, 34vw" frameClassName="h-full w-[130%] -ml-[15%] skew-x-[7deg]" className="contrast-110" />
          </Reveal>
        ))}
      </div>
      <Marquee className="relative z-10 -mt-14 -rotate-1 bg-[#ff2fa6] py-3 font-unbounded text-2xl font-black text-[#08070b]" speed={18}>
        {["SWEAT", "SPRINT", "BURN", "REPEAT", "PUSH", "PULSE"].map((t) => (<span key={t} className="mx-6">{t} ✦</span>))}
      </Marquee>
    </section>
  );
}

function Classes() {
  const c = [
    { t: "Inferno", d: "Treadmill + floor intervals.", lvl: 5, dur: "45 min", photo: p.s.cardio },
    { t: "Tabata Tornado", d: "20 on, 10 off. Eight rounds. Every station.", lvl: 4, dur: "40 min", photo: p.s.hiit },
    { t: "Bootcamp", d: "Kettlebells, sleds and team challenges.", lvl: 4, dur: "50 min", photo: p.s.boxing },
    { t: "Core Shred", d: "Abs, obliques and posture in 30.", lvl: 3, dur: "30 min", photo: p.s.strength },
    { t: "Low-Impact Burn", d: "Joint-friendly, still sweaty.", lvl: 2, dur: "45 min", photo: p.s.yoga },
    { t: "Mobility Reset", d: "Stretch, foam roll, recover.", lvl: 1, dur: "30 min", photo: p.s.coaching },
  ];
  return (
    <section id="classes" className="fx-rail bg-[#08070b] text-white" style={vars({ "--fx-len": "320vh" })}>
      <div className="fx-rail-pin flex flex-col justify-center py-16">
        <h2 className="px-5 font-unbounded text-4xl font-black tracking-[-0.05em] md:px-10 md:text-7xl">Pick your <span className="text-[#ff2fa6]">poison</span></h2>
        <div className="fx-rail-track mt-8 gap-5 px-5 md:px-10" tabIndex={0} aria-label="Classes, scroll sideways">
          {c.map((x) => (
            <article key={x.t} className="group relative h-[58vh] min-h-[380px] w-[80vw] shrink-0 overflow-hidden rounded-[2.5rem] md:w-[25rem]">
              <Photo photo={x.photo} sizes="(min-width:768px) 400px, 80vw" frameClassName="absolute inset-0" className="transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08070b] via-[#08070b]/30 to-transparent" />
              {/* intensity shown as a heart-rate column */}
              <div className="absolute top-6 right-6 flex h-40 w-5 flex-col justify-end overflow-hidden rounded-full bg-black/50" aria-hidden><span className="rounded-full bg-[linear-gradient(#ff2fa6,#ffb13d)] shadow-[0_0_20px_#ff2fa6]" style={{ height: `${x.lvl * 20}%` }} /></div>
              <div className="absolute inset-x-0 bottom-0 p-7 font-dm-sans">
                <h3 className="font-unbounded text-3xl leading-tight font-black">{x.t}</h3>
                <p className="mt-2 text-white/90">{x.d}</p>
                <p className="mt-3 text-sm font-bold text-[#ff7cc6]">{x.dur} · intensity {x.lvl}/5</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-5 mt-8 hidden h-1 bg-white/15 md:mx-10 lg:block" aria-hidden><div className="fx-rail-bar h-1 bg-[#ff2fa6]" /></div>
      </div>
    </section>
  );
}

function Packs() {
  const k = [
    { n: "Spark", c: "4 classes", pr: "₹2,400" },
    { n: "Charge", c: "12 classes", pr: "₹5,900", hot: true },
    { n: "Unlimited", c: "Every class", pr: "₹7,900" },
  ];
  return (
    <section id="packs" className="relative overflow-hidden bg-[#ff2fa6] px-5 py-24 text-[#08070b]">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-unbounded text-4xl font-black md:text-6xl">Class packs</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {k.map((x, i) => (
            <Reveal key={x.n} variant="scale" delay={i * 0.1} className={`rounded-3xl p-8 ${x.hot ? "bg-[#08070b] text-white" : "bg-white"}`}>
              <Flame className={`size-8 ${x.hot ? "text-[#ff2fa6]" : ""}`} aria-hidden />
              <h3 className="mt-6 font-unbounded text-3xl font-black">{x.n}</h3>
              <p className="font-dm-sans opacity-70">{x.c} · 30 days</p>
              <p className="mt-6 font-unbounded text-5xl font-black">{x.pr}</p>
              <a href="#book" className={`mt-8 block rounded-full py-3 text-center font-dm-sans font-bold ${x.hot ? "bg-[#ff2fa6] text-[#08070b]" : "bg-[#08070b] text-white"}`}>Get {x.n}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#08070b] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-square rounded-3xl" />
        </Reveal>
        <div>
          <h2 className="font-unbounded text-4xl font-black">First class <span className="text-[#ff2fa6]">free</span></h2>
          <ContactForm
            className="mt-8 font-dm-sans"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "class", label: "Class", type: "select", options: ["Inferno", "Tabata Tornado", "Bootcamp", "Core Shred", "Low-Impact Burn", "Mobility Reset"], required: true, half: true },
              { name: "date", label: "Date", type: "date", required: true, half: true },
            ]}
            labelClassName="text-xs tracking-widest text-white/50 uppercase"
            inputClassName="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white focus:border-[#ff2fa6]"
            buttonClassName="w-full rounded-full bg-[#ff2fa6] py-4 font-unbounded font-black text-[#08070b] shadow-[0_0_30px_#ff2fa6]"
            submitLabel="Let's go"
            successTitle="You're in! ⚡"
            successMessage="Bring water, a towel and a bad attitude towards excuses."
          />
        </div>
      </div>
    </section>
  );
}

function Burn() {
  const s = [
    { to: 650, suffix: "", label: "avg kcal per 45-min class" },
    { to: 32, suffix: "", label: "classes every week" },
    { to: 18, suffix: "", label: "people max per class" },
    { to: 96, suffix: "%", label: "members back next week" },
  ];
  return (
    <section id="burn" className="bg-[#ff2fa6] px-5 py-20 font-dm-sans text-[#08070b]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
        {s.map((x, i) => (
          <Reveal key={x.label} variant="scale" delay={i * 0.08}>
            <p className="font-unbounded text-5xl font-black md:text-6xl">
              <CountUp to={x.to} suffix={x.suffix} />
            </p>
            <p className="mt-2 text-sm font-bold uppercase">{x.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Week() {
  const days = [
    ["Mon", "Tabata", "6:30 · 19:00", 74],
    ["Tue", "Glute Lab", "7:00 · 19:30", 58],
    ["Wed", "Box Burn", "6:30 · 20:00", 82],
    ["Thu", "Core Riot", "7:00 · 19:00", 64],
    ["Fri", "Full Send", "6:30 · 18:30", 100],
    ["Sat", "Party HIIT", "9:00 · 11:00", 90],
  ] as const;
  return (
    <section id="week" className="overflow-clip bg-[#08070b] px-5 pt-24 font-dm-sans text-white">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="font-unbounded text-5xl font-black tracking-[-0.05em] md:text-8xl">The <span className="text-[#ff2fa6]">week</span></h2>
        {/* effort by day: the taller the bar, the harder the session */}
        <ol className="mt-12 grid gap-2 md:h-[34rem] md:grid-cols-6 md:items-end md:gap-3">
          {days.map(([d, c, t, h], i) => (
            <li key={d} className="group h-24 md:h-[var(--h)]" style={vars({ "--h": `${h}%` })}>
              <div className="flex h-full items-center justify-between rounded-2xl bg-[linear-gradient(180deg,#ff2fa6,#6d0f48)] p-5 transition duration-500 group-hover:-translate-y-3 md:flex-col md:items-start md:rounded-t-[2rem] md:rounded-b-none">
                <p className="font-unbounded text-2xl font-black text-[#08070b] md:text-4xl">{d}</p>
                <div className="text-right md:text-left">
                  <h3 className="font-unbounded text-lg font-bold md:text-xl">{c}</h3>
                  <p className="text-sm">{t}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#08070b] px-5 pb-24 font-dm-sans text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-unbounded text-4xl font-black md:text-5xl">Before you sweat</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Is HIIT okay for beginners?", content: "Yes. Every move has an easier option, and coaches call them out live. You set the intensity; the playlist does the rest." },
              { title: "What should I bring?", content: "Trainers, a towel and water. We have lockers, showers and a towel service if you forget." },
              { title: "How do I cancel a booking?", content: "Free cancellation up to 4 hours before class in the app. Later than that, the credit is used." },
            ]}
            itemClassName="mb-3 rounded-2xl border border-white/10 bg-white/5"
            buttonClassName="px-6 py-5 font-unbounded text-base font-bold"
            panelClassName="px-6 pb-5 text-white/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#ff2fa6]/30 bg-[#08070b] px-5 py-10 font-dm-sans text-sm text-white/50">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-unbounded font-black text-white">PULSE HIIT STUDIO</p>
        <p>DLF CyberHub, Level 2, Gurugram</p>
        <a href="tel:+919711223344" className="hover:text-[#ff2fa6]">97112 23344</a>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Gym03() {
  return (
    <div className="bg-[#08070b]">
      <Header />
      <main>
        <Hero />
        <Classes />
        <Packs />
        <Burn />
        <Week />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
