import { Activity, ArrowUpRight, Dumbbell, Footprints, Timer } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
/* OrthoMove Physio — "Movement": black, lime, diagonal motion, condensed caps, recovery timeline. Archivo + Barlow Condensed. */

const p = getPhotos("clinic-08");
const links = [
  { label: "Injuries", href: "#injuries" },
  { label: "Method", href: "#method" },
  { label: "Results", href: "#results" },
  { label: "Book", href: "#book" },
];

const injuries = [
  ["ACL & knee", "Post-surgery rehab to return-to-sport testing", p.hero],
  ["Back & neck", "Disc, sciatica and desk-posture pain", p.tall],
  ["Shoulder", "Rotator cuff, frozen shoulder, dislocations", p.gallery[2]],
  ["Strength return", "Supervised loading so the injury doesn't come back", p.gallery[1]],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#0e0e0e] font-archivo">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="font-barlow-condensed text-3xl font-bold text-[#f4f4f4] uppercase italic">Ortho<span className="text-[#c8f560]">Move</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 font-barlow-condensed text-lg font-semibold tracking-wide text-[#f4f4f4]/75 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#c8f560]">{l.label}</a>)}
          <a href="#book" className="flex items-center gap-1 bg-[#c8f560] px-5 py-2 text-[#0e0e0e] hover:bg-white">Book assessment <ArrowUpRight className="size-4" aria-hidden /></a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#c8f560]" panelClassName="bg-[#0e0e0e] text-[#f4f4f4]" linkClassName="font-barlow-condensed text-6xl font-bold uppercase italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#c8f560] px-5 pt-8 pb-16 md:px-10">
      <h1 className="mx-auto max-w-[96rem] font-barlow-condensed text-[clamp(6rem,23vw,24rem)] leading-[0.74] font-bold tracking-[-0.03em] text-[#0e0e0e] uppercase italic">
        <span className="block">Back in</span>
        <span className="block text-right">the game.</span>
      </h1>
      <div className="relative mx-auto -mt-[2vw] max-w-[96rem]">
        <div className="relative mx-auto aspect-[4/5] w-[86%] max-w-[40rem] md:aspect-square md:w-[46vw]">
          <div className="absolute inset-0 overflow-hidden rounded-full border-[10px] border-[#0e0e0e]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 46vw, 86vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          {/* a goniometer reads the joint as it opens */}
          <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full overflow-visible" aria-hidden>
            {Array.from({ length: 28 }, (_, i) => <path key={i} d={i % 3 ? "M300 24v18" : "M300 24v32"} stroke="#c8f560" strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 5} 300 300)`} />)}
            <path d="M300 300V40" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
            <g className="animate-[joint_4s_cubic-bezier(0.5,0,0.3,1)_infinite_alternate]" style={{ transformBox: "view-box", transformOrigin: "300px 300px" }}><path d="M300 300V40" stroke="#c8f560" strokeWidth="14" strokeLinecap="round" /><circle cx="300" cy="40" r="17" fill="#c8f560" stroke="#0e0e0e" strokeWidth="5" /></g>
            <circle cx="300" cy="300" r="26" fill="#0e0e0e" stroke="#c8f560" strokeWidth="8" />
          </svg>
          <p className="absolute right-[4%] bottom-[4%] bg-[#0e0e0e] px-5 py-2 font-barlow-condensed text-5xl font-bold text-[#c8f560] italic md:text-7xl">135°</p>
        </div>
        <div className="mt-8 grid gap-5 font-archivo text-[#0e0e0e] md:absolute md:inset-x-0 md:bottom-4 md:mt-0 md:grid-cols-[17rem_1fr_17rem]">
          <p className="text-xl font-semibold md:self-end">Sports physiotherapy · Indiranagar</p>
          <span className="max-md:hidden" />
          <p className="text-lg">Physio built for athletes, runners and weekend footballers. We measure your strength, not just your pain.</p>
        </div>
      </div>
    </section>
  );
}

function Tape() {
  return (
    <div className="bg-[#c8f560] py-3 text-[#0e0e0e]">
      <Marquee speed={28}>
        {["ACL rehab", "Dry needling", "Gait analysis", "Strength testing", "Return-to-run", "Sports massage"].map((t) => (
          <span key={t} className="mx-6 font-barlow-condensed text-3xl font-bold uppercase italic">{t} ↗</span>
        ))}
      </Marquee>
    </div>
  );
}

function Injuries() {
  return (
    <section id="injuries" className="bg-[#0e0e0e] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-barlow-condensed text-7xl font-bold text-[#f4f4f4] uppercase italic">What we fix</h2></Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {injuries.map(([t, d, ph]) => (
            <StaggerItem key={t} as="article" className="group relative aspect-[3/4] overflow-hidden">
              <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" frameClassName="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-barlow-condensed text-4xl font-bold text-[#f4f4f4] uppercase italic group-hover:text-[#c8f560]">{t}</h3>
                <p className="font-archivo text-sm text-[#f4f4f4]/70">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Method() {
  const steps = [
    [Activity, "Week 0", "Assess", "Force-plate & range-of-motion testing. A number for everything.", "md:h-[17rem]"],
    [Footprints, "Week 1 – 3", "Calm it down", "Manual therapy, needling and load management to settle pain.", "md:h-[23rem]"],
    [Dumbbell, "Week 4 – 8", "Build it up", "Progressive strength in our gym with a physio on the floor.", "md:h-[29rem]"],
    [Timer, "Week 9+", "Return to play", "Sport-specific drills and a pass/fail test before you go back.", "md:h-[35rem]"],
  ] as const;
  return (
    <section id="method" className="overflow-clip bg-[#f4f4f4] pt-24 text-[#0e0e0e] md:pt-32">
      <div className="relative mx-auto max-w-[96rem] px-5 md:px-10">
        <h2 className="font-barlow-condensed text-8xl leading-[0.8] font-bold tracking-[-0.02em] uppercase italic md:absolute md:top-0 md:left-10 md:text-[clamp(7rem,11vw,11rem)]">The<br />method</h2>
        {/* four steps, each one taller than the last */}
        <ol className="mt-12 grid gap-3 md:mt-0 md:grid-cols-4 md:items-end md:gap-0 md:pt-40">
          {steps.map(([Icon, w, t, d, h], i) => (
            <li key={t} className={`relative flex flex-col justify-start p-6 md:p-8 ${h} ${["bg-[#d6d6d6]", "bg-[#a9b88a]", "bg-[#c8f560]", "bg-[#0e0e0e] text-[#c8f560]"][i]}`}>
              <div className="flex items-center justify-between"><p className="font-barlow-condensed text-2xl font-semibold uppercase">{w}</p><Icon className="size-9" aria-hidden /></div>
              <h3 className="mt-5 font-barlow-condensed text-5xl leading-[0.85] font-bold uppercase italic md:text-6xl">{t}</h3>
              <p className="mt-3 max-w-xs font-archivo text-lg">{d}</p>
              {i === 3 && (
                <svg viewBox="0 0 120 150" className="absolute -top-36 right-8 hidden w-28 md:block" aria-hidden>
                  <g stroke="#0e0e0e" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M60 46 56 92 36 143M56 92l30 20-8 32M60 52 32 34 22 8M60 52l28-20 12-24" /></g><circle cx="62" cy="22" r="15" fill="#0e0e0e" />
                </svg>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section id="results" className="bg-[#0e0e0e] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          {[[94, "%", "return to sport"], [11, " wks", "avg. ACL return-to-run"], [3200, "+", "athletes treated"], [4.9, "★", "Google rating"]].map(([n, s, l]) => (
            <Reveal key={l as string} className="border border-[#f4f4f4]/15 p-6">
              <CountUp to={n as number} suffix={s as string} className="font-barlow-condensed text-6xl font-bold text-[#c8f560] italic" />
              <p className="mt-1 font-archivo text-sm text-[#f4f4f4]/60">{l as string}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <blockquote className="font-barlow-condensed text-4xl leading-tight font-semibold text-[#f4f4f4] uppercase italic md:text-5xl">“Tore my ACL in March. Played the state final in October. They tested my quads every two weeks — no guessing.”</blockquote>
          <p className="mt-5 font-archivo text-[#f4f4f4]/60">— Aditya S., state-level footballer</p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden">
            <Photo photo={p.gallery[3]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#c8f560] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-barlow-condensed text-6xl leading-[0.85] sm:text-8xl font-bold text-[#0e0e0e] uppercase italic">Book an assessment</h2>
          <p className="mt-5 font-archivo text-lg text-[#0e0e0e]/75">60 minutes · ₹1,500 · includes strength testing and a written plan. 100 Feet Road, Indiranagar, Bengaluru.</p>
        </Reveal>
        <ContactForm
          className="bg-[#0e0e0e] p-6 font-archivo md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "injury", label: "Injury area", type: "select", options: ["Knee / ACL", "Back / neck", "Shoulder", "Ankle / foot", "Hip", "Other"], required: true, half: true },
            { name: "sport", label: "Your sport", type: "text", half: true },
            { name: "date", label: "Preferred date", type: "date", required: true },
            { name: "notes", label: "When and how did it happen?", type: "textarea", rows: 3 },
          ]}
          labelClassName="font-barlow-condensed text-base font-semibold tracking-wide text-[#c8f560] uppercase"
          inputClassName="border-0 border-b-2 border-[#f4f4f4]/20 bg-transparent px-0 py-3 text-[#f4f4f4] focus:border-[#c8f560] [&_option]:text-black"
          buttonClassName="w-full bg-[#c8f560] py-4 font-barlow-condensed text-2xl font-bold text-[#0e0e0e] uppercase italic hover:bg-white"
          submitLabel="Get me moving →"
          successClassName="text-[#f4f4f4]"
          successTitle="Locked in."
          successMessage="Wear shorts and trainers. Confirmation is on its way by SMS."
        />
      </div>
    </section>
  );
}

function Rates() {
  const r = [
    ["Assessment", "60 min", "₹1,200", "Movement screen, diagnosis and a written plan"],
    ["Treatment session", "45 min", "₹900", "Manual therapy and guided rehab"],
    ["Sports rehab pack", "10 sessions", "₹8,000", "Return-to-sport testing included"],
  ];
  return (
    <section id="rates" className="bg-[#0e0e0e] px-5 py-24 font-archivo text-[#f4f4f4] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-barlow-condensed text-7xl font-bold text-[#f4f4f4] uppercase italic">Session rates</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {r.map(([t, d, p, s], i) => (
            <Reveal key={t} variant="skew" delay={i * 0.08} className={`p-7 ${i === 2 ? "bg-[#c8f560] text-[#0e0e0e]" : "border border-white/15"}`}>
              <p className="font-barlow-condensed text-lg font-bold tracking-widest uppercase opacity-70">{d}</p>
              <h3 className="mt-2 font-barlow-condensed text-4xl font-bold uppercase italic">{t}</h3>
              <p className="mt-4 font-barlow-condensed text-5xl font-bold">{p}</p>
              <p className="mt-3 text-sm opacity-75">{s}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f4f4f4] px-5 py-24 font-archivo md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-barlow-condensed text-7xl font-bold text-[#0e0e0e] uppercase italic">Quick answers</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need a doctor's referral?", content: "No. Physiotherapists can assess you directly, and we'll refer you to a doctor if anything needs imaging or a specialist." },
              { title: "What should I wear?", content: "Shorts and a T-shirt so we can see and work on the injured area. Bring trainers for rehab." },
              { title: "How many sessions will I need?", content: "Most sprains and strains improve in 4 to 6 sessions. Post-surgical rehab usually takes longer; we'll give you a timeline at the assessment." },
            ]}
            itemClassName="border-b-2 border-[#0e0e0e]"
            buttonClassName="py-5 font-barlow-condensed text-2xl font-bold uppercase italic"
            panelClassName="pb-5 text-[#0e0e0e]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0e0e0e] px-5 py-10 font-archivo text-sm text-[#f4f4f4]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-barlow-condensed text-3xl font-bold text-[#f4f4f4] uppercase italic">Ortho<span className="text-[#c8f560]">Move</span></p>
        <a href="tel:+918049991212" className="hover:text-[#c8f560]">080 4999 1212</a>
        <p>© 2026 OrthoMove Physio</p>
      </div>
    </footer>
  );
}

export default function Clinic08() {
  return (
    <div className="bg-[#0e0e0e]">
      <Header />
      <main>
        <Hero />
        <Tape />
        <Injuries />
        <Method />
        <Results />
        <Rates />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
