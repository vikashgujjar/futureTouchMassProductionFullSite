import { Bike, Music } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Velocity Spin — "Rhythm Ride": ultraviolet gradients, beat bars, Syne + Outfit. */

const p = getPhotos("gym-08");
const links = [
  { label: "Rides", href: "#rides" },
  { label: "Instructors", href: "#instructors" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book a bike", href: "#book" },
];

function Beat({ n = 24, className }: { n?: number; className?: string }) {
  return (
    <div aria-hidden className={`flex h-16 items-end gap-1 ${className ?? ""}`}>
      {Array.from({ length: n }).map((_, i) => (
        <span
          key={i}
          className="w-1.5 origin-bottom animate-pulse rounded-full bg-gradient-to-t from-[#9b5cff] to-[#ff5ce1]"
          style={{ height: `${25 + ((i * 37) % 75)}%`, animationDelay: `${(i % 6) * 0.15}s`, animationDuration: `${0.8 + (i % 4) * 0.2}s` }}
        />
      ))}
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 font-outfit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6">
        <a href="#top" className="font-syne text-2xl font-extrabold text-white">velocity</a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-white/75 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-white" panelClassName="bg-gradient-to-br from-[#12002b] via-[#3b0a7a] to-[#9b5cff] text-white" linkClassName="font-syne text-5xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  /* A wheel of light: the photo sits in the hub, equaliser bars are the spokes. */
  return (
    <section id="top" className="relative overflow-clip bg-[#12002b] text-white">
      <div className="fx-aurora absolute inset-0 opacity-70" style={vars({ "--c1": "#5b1cc9", "--c2": "#ff5ce1", "--c3": "#12002b" })} aria-hidden />
      <div className="relative mx-auto flex min-h-svh max-w-[1600px] flex-col justify-end px-5 pt-28 pb-24">
        <div className="relative mx-auto aspect-square w-[min(92vw,38rem)] lg:absolute lg:top-1/2 lg:-right-24 lg:w-[min(54vw,50rem)] lg:-translate-y-1/2">
          <svg viewBox="-250 -250 500 500" className="fx-orbit absolute inset-0 size-full" style={vars({ "--fx-t": "50s" })} aria-hidden>
            {Array.from({ length: 72 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 5})`}>
                <rect className="animate-[spoke_0.94s_ease-in-out_infinite_alternate]" style={{ transformOrigin: "50% 100%", animationDelay: `${-((i * 37) % 100) / 100}s` }} x="-3" y={-168 - 20 - ((i * 53) % 55)} width="6" height={20 + ((i * 53) % 55)} rx="3" fill={i % 3 ? "#ff5ce1" : "#b78aff"} />
              </g>
            ))}
            <circle r="164" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" />
          </svg>
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 34vw, 62vw" frameClassName="!absolute inset-[18%] rounded-full" className="contrast-110" />
          <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,transparent_40%,#12002bcc)]" />
        </div>
        <div className="relative z-10 mt-6">
          <p className="flex items-center gap-2 font-outfit text-sm"><Music className="size-4" aria-hidden /> Now playing: Saturday Night Throwback · 128 BPM</p>
          <h1 className="mt-4 font-syne text-[clamp(2.9rem,9.2vw,9.4rem)] leading-[0.82] font-extrabold tracking-[-0.06em]">
            <SplitWords text="Ride to" className="block" />
            <SplitWords text="the rhythm." className="block" delay={0.2} />
          </h1>
          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center">
            <p className="max-w-md font-outfit text-lg text-white/90">45 minutes. 52 bikes. One beat. Indoor cycling in the dark, lit only by the music.</p>
            <a href="#book" className="w-fit rounded-full bg-white px-8 py-4 font-syne font-bold text-[#12002b] transition hover:bg-[#ff5ce1]">Book your first ride free</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Rides() {
  const r = [
    { t: "Rhythm 45", d: "Choreography on the bike, all to the beat.", bpm: "120–130 BPM", photo: p.s.cardio },
    { t: "Climb", d: "Heavy resistance, slow cadence, big hills.", bpm: "70–90 RPM", photo: p.s.hiit },
    { t: "Power Intervals", d: "Data-driven sprints with live leaderboard.", bpm: "FTP-based", photo: p.s.strength },
    { t: "Theme Night", d: "Bollywood, 2000s, techno. Costumes encouraged.", bpm: "Fridays 8pm", photo: p.gallery[0] },
  ];
  return (
    <section id="rides" className="bg-[#12002b] px-5 py-24 text-white">
      <Marquee className="mb-16 font-syne text-6xl font-extrabold text-transparent [-webkit-text-stroke:1px_#9b5cff]" speed={30}>
        {["RHYTHM", "CLIMB", "SPRINT", "SWEAT", "REPEAT"].map((t) => (
          <span key={t} className="mx-8">{t}</span>
        ))}
      </Marquee>
      <div className="mx-auto max-w-7xl">
        <Stagger className="grid gap-5 md:grid-cols-2">
          {r.map((x) => (
            <StaggerItem key={x.t} className="group relative overflow-hidden rounded-[2rem]">
              <Photo photo={x.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12002b] via-[#12002b]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="rounded-full bg-[#9b5cff] px-3 py-1 font-outfit text-xs">{x.bpm}</span>
                <h3 className="mt-3 font-syne text-3xl font-extrabold">{x.t}</h3>
                <p className="font-outfit text-white/75">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Instructors() {
  const t = [
    { n: "Zubin", s: "Pop · House", c: "#ff5ce1" },
    { n: "Vikram", s: "Rock · Climbs", c: "#9b5cff" },
    { n: "Ishaan", s: "Bollywood · Hip-hop", c: "#5cd6ff" },
  ];
  return (
    <section id="instructors" className="overflow-clip bg-[#2a0663] px-5 py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="font-syne text-5xl leading-[0.9] font-extrabold tracking-[-0.05em] md:text-8xl">Your DJs on wheels</h2>
        {/* record sleeves: the vinyl slides out and spins */}
        <ul className="mt-16 grid gap-16 md:grid-cols-3 md:gap-[7vw]">
          {t.map((x, i) => (
            <li key={x.n} className="group relative pr-[18%] md:pr-0">
              <div className="absolute inset-y-[3%] right-0 aspect-square h-[calc(100%*0.78)] transition duration-700 md:right-auto md:left-[22%] md:group-hover:translate-x-[16%]" aria-hidden>
                <div className="fx-orbit size-full rounded-full bg-[repeating-radial-gradient(circle,#0c0c10_0_3px,#1d1d24_3px_5px)] shadow-2xl" style={vars({ "--fx-t": "3.6s" })}>
                  <span className="absolute inset-0 rounded-full bg-[conic-gradient(transparent_0_8%,#fff3_12%,transparent_18%_55%,#fff3_62%,transparent_68%)]" />
                  <span className="absolute inset-[33%] grid place-items-center rounded-full font-syne text-xs font-bold text-[#12002b]" style={{ background: x.c }}>{x.n}</span>
                </div>
              </div>
              <div className="relative">
                <Photo photo={p.team[i]} sizes="(min-width:768px) 30vw, 80vw" frameClassName="aspect-square shadow-2xl" />
                <p className="mt-5 font-syne text-4xl font-extrabold md:text-5xl">{x.n}</p>
                <p className="font-outfit text-lg" style={{ color: x.c }}>{x.s}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Pricing() {
  const k = [
    ["First ride", "Free"],
    ["Single ride", "₹950"],
    ["10 rides", "₹8,000"],
    ["Unlimited / mo", "₹9,500"],
  ];
  return (
    <section id="pricing" className="bg-[#2a0663] px-5 py-24 text-white">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-syne text-5xl font-extrabold">Pick your pace</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {k.map(([n, pr], i) => (
            <Reveal key={n} variant="scale" delay={i * 0.08} className={`rounded-3xl p-6 text-center ${i === 2 ? "bg-gradient-to-br from-[#9b5cff] to-[#ff5ce1]" : "bg-white/5 ring-1 ring-white/15"}`}>
              <Bike className="mx-auto size-7" aria-hidden />
              <p className="mt-4 font-outfit text-white/80">{n}</p>
              <p className="mt-1 font-syne text-4xl font-extrabold">{pr}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center font-outfit text-sm text-white/60">Shoes, towels and water included. Rides expire after 90 days.</p>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#12002b] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-syne text-5xl font-extrabold">Claim your bike</h2>
          <p className="mt-4 font-outfit text-white/65">Pick a row near the front for the full experience — or hide at the back. No judgement.</p>
          <Beat n={32} className="mt-10" />
        </div>
        <ContactForm
          className="rounded-[2rem] bg-white/5 p-8 font-outfit ring-1 ring-white/10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "ride", label: "Ride", type: "select", options: ["Rhythm 45", "Climb", "Power Intervals", "Theme Night"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "shoe", label: "Shoe size (UK)", type: "number" },
          ]}
          labelClassName="text-sm text-white/60"
          inputClassName="rounded-2xl border border-white/15 bg-[#12002b] px-4 py-3 text-white focus:border-[#9b5cff]"
          buttonClassName="w-full rounded-full bg-gradient-to-r from-[#9b5cff] to-[#ff5ce1] py-4 font-syne font-bold"
          submitLabel="Book bike"
          successTitle="Bike locked in 🚲"
          successMessage="Arrive 10 minutes early so we can set up your bike height."
        />
      </div>
    </section>
  );
}

function Setlist() {
  const t = [
    ["Warm-up", "Deep house", 100, 5],
    ["Climb", "Afrobeats", 118, 10],
    ["Sprints", "Drum & bass", 172, 8],
    ["Rhythm hills", "Bollywood remix", 128, 12],
    ["Cool-down", "Lo-fi", 80, 5],
  ] as const;
  return (
    <section id="setlist" className="overflow-clip bg-[#12002b] px-5 pt-24 font-outfit text-white md:pt-32">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="font-syne text-5xl leading-[0.9] font-extrabold tracking-[-0.05em] md:text-8xl">Tonight&apos;s setlist</h2>
        <p className="mt-4 text-lg text-[#d9c2ff]">Width is minutes. Height is beats per minute.</p>
        {/* the ride profile: width = minutes, height = BPM */}
        <ol className="mt-10 flex flex-col gap-3 md:h-[34rem] md:flex-row md:items-end md:gap-2">
          {t.map(([part, genre, bpm, len], i) => (
            <li key={part} className="md:h-[var(--h)] md:flex-[var(--w)]" style={vars({ "--h": `${(bpm / 172) * 100}%`, "--w": len })}>
              <Reveal variant="up" delay={i * 0.1} className="h-full">
                <div className="flex h-full flex-col justify-between gap-6 rounded-3xl p-5 text-[#12002b] md:rounded-b-none" style={{ background: `linear-gradient(180deg, ${["#b78aff", "#d07aff", "#ff5ce1", "#e36bff", "#9fd0ff"][i]}, #5b1cc9)` }}>
                  <p className="font-syne text-5xl leading-none font-extrabold tracking-[-0.06em] md:text-6xl">{bpm}<span className="block text-xs font-bold tracking-normal">BPM</span></p>
                  <div className="text-white">
                    <h3 className="font-syne text-xl leading-tight font-bold">{part}</h3>
                    <p className="text-sm">{genre} · {len} min</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#12002b] px-5 py-24 font-outfit text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-syne text-5xl font-extrabold">First ride?</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need cycling shoes?", content: "No. We have clip-in shoes in every size at the front desk, free with your first ride." },
              { title: "Can I keep up?", content: "You control the resistance on your bike. Ride to the beat, not to anyone else's pace." },
              { title: "What should I wear?", content: "Fitted shorts or leggings and a light top. Bring water; towels are on us." },
            ]}
            itemClassName="mb-3 rounded-2xl border border-[#9b5cff]/30 bg-[#2a0663]/60"
            buttonClassName="px-6 py-5 font-syne text-lg font-bold"
            panelClassName="px-6 pb-5 text-white/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="overflow-hidden bg-[#12002b] px-5 pt-10 pb-8 font-outfit text-sm text-white/50">
      <p className="text-center font-syne text-[14vw] leading-none font-extrabold text-transparent [-webkit-text-stroke:1px_#9b5cff]">velocity</p>
      <div className="mx-auto mt-6 flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p>Senapati Bapat Marg, Lower Parel, Mumbai</p>
        <a href="mailto:ride@velocityspin.in" className="hover:text-white">ride@velocityspin.in</a>
        <p>© 2026 Velocity Spin</p>
      </div>
    </footer>
  );
}

export default function Gym08() {
  return (
    <div className="bg-[#12002b]">
      <Header />
      <main>
        <Hero />
        <Rides />
        <Instructors />
        <Pricing />
        <Setlist />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
