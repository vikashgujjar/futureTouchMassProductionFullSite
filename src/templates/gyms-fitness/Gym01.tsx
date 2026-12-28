import { ArrowRight, Check, Clock, Dumbbell, MapPin } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* IRONCLAD — "Brutal Strength": black & blood red, giant compressed Anton, tier stack. */

const p = getPhotos("gym-01");
const links = [
  { label: "Training", href: "#training" },
  { label: "Floor", href: "#floor" },
  { label: "Membership", href: "#membership" },
  { label: "Trial", href: "#trial" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 font-inter-tight">
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="bg-[#e10600] px-3 py-1 font-anton text-2xl tracking-wider text-[#0a0a0a] uppercase">Ironclad</a>
        <nav aria-label="Primary" className="hidden gap-1 bg-[#0a0a0a]/80 p-1 backdrop-blur md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="px-4 py-2 text-xs font-bold tracking-[0.25em] text-[#f5f5f5] uppercase hover:bg-[#e10600]">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="bg-[#0a0a0a] p-2 text-[#f5f5f5]" panelClassName="bg-[#e10600] text-[#0a0a0a]" linkClassName="font-anton text-7xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  /* A loaded barbell crosses the hero; the plates slam on from both ends. */
  const plates = [["#e10600", 300], ["#e10600", 300], ["#1f4fd8", 270], ["#f2c500", 230], ["#f5f5f5", 170]] as const;
  return (
    <section id="top" className="relative h-svh min-h-[660px] overflow-clip bg-[#0a0a0a] text-[#f5f5f5]">
      <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-55 contrast-125 grayscale" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent,#0a0a0a_85%)]" />
      <div className="relative flex h-full flex-col justify-between px-5 pt-24 pb-24 md:px-8">
        <h1 className="flex flex-1 flex-col justify-center text-center font-anton uppercase">
          <Reveal as="span" variant="down" className="block text-[clamp(4.5rem,min(19vw,33vh),20rem)] leading-[0.95]">Lift</Reveal>
          <span className="relative my-1 block h-[clamp(4.5rem,15vh,9rem)] animate-[bar-bounce_0.5s_ease-out_1.5s_both]" aria-hidden>
            <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-[linear-gradient(#fff,#8a8a8a_45%,#444)] md:h-4" />
            <span className="absolute inset-x-[30%] top-1/2 h-3 -translate-y-1/2 bg-[repeating-linear-gradient(60deg,#0005_0_2px,transparent_2px_5px)] md:h-4" />
            {(["left", "right"] as const).map((side) => (
              <span key={side} className={`absolute inset-y-0 flex items-center gap-[3px] ${side === "left" ? "left-[3%] flex-row-reverse" : "right-[3%]"}`}>
                <span className="h-8 w-2 bg-[#bbb] md:w-3" />
                {plates.map(([c, h], i) => (
                  <span key={i} className={`w-3 rounded-[3px] shadow-[inset_3px_0_4px_#fff4,inset_-3px_0_4px_#0006] md:w-6 ${side === "left" ? "animate-[plate-l_0.5s_cubic-bezier(.3,0,.2,1.4)_both]" : "animate-[plate-r_0.5s_cubic-bezier(.3,0,.2,1.4)_both]"}`} style={{ background: c, height: `${h / 3}%`, animationDelay: `${0.35 + i * 0.22}s` }} />
                ))}
              </span>
            ))}
          </span>
          <Reveal as="span" variant="up" delay={0.1} className="block text-[clamp(4.5rem,min(19vw,33vh),20rem)] leading-[0.95] text-[#e10600]">Heavy.</Reveal>
        </h1>
        <div className="flex flex-col justify-between gap-5 font-inter-tight md:flex-row md:items-end">
          <p className="max-w-md text-[#f5f5f5]/85">Powerlifting, strongman and Olympic lifting. 24 platforms, calibrated plates and coaches who&apos;ve competed. No mirrors-and-selfies culture.</p>
          <a href="#trial" className="group inline-flex w-fit items-center gap-3 bg-[#e10600] px-8 py-4 font-bold tracking-[0.2em] uppercase transition hover:bg-white hover:text-[#0a0a0a]">
            Free first session <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <Marquee className="bg-[#e10600] py-3 font-anton text-4xl text-[#0a0a0a] uppercase" speed={24}>
      {["Squat", "Bench", "Deadlift", "Clean & jerk", "Snatch", "Atlas stones", "Yoke", "Farmer's walk"].map((t) => (
        <span key={t} className="mx-8 flex items-center gap-8">
          {t} <Dumbbell className="size-7" aria-hidden />
        </span>
      ))}
    </Marquee>
  );
}

function Training() {
  const t = [
    { t: "Powerlifting", d: "Periodised programmes for meet prep or raw strength.", photo: p.s.strength },
    { t: "Strongman", d: "Stones, yokes, logs and sleds every Saturday.", photo: p.s.hiit },
    { t: "Coached 1:1", d: "Technique work with a national-level coach.", photo: p.s.coaching },
  ];
  return (
    <section id="training" className="bg-[#0a0a0a] py-24 font-inter-tight text-[#f5f5f5]">
      <h2 className="px-5 font-anton text-7xl uppercase md:px-8 md:text-[11vw] md:leading-none">Training</h2>
      <div className="fx-panels mt-10 flex h-[120vh] flex-col gap-1 md:h-[80vh] md:flex-row" style={vars({ "--fx-open": 3 })}>
        {t.map((x, i) => (
          <article key={x.t} tabIndex={0} className="group relative overflow-hidden">
            <Photo photo={x.photo} sizes="(min-width:768px) 60vw, 100vw" frameClassName="absolute inset-0" className="grayscale transition duration-700 group-hover:grayscale-0 group-focus:grayscale-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/10" />
            <span className="absolute top-3 left-5 font-anton text-8xl leading-none text-[#e10600] md:text-[10rem]" aria-hidden>{i + 1}</span>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-anton text-4xl whitespace-nowrap uppercase md:text-4xl xl:text-5xl">{x.t}</h3>
              <p className="fx-open mt-2 max-w-sm text-lg text-white/90">{x.d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Floor() {
  return (
    <section id="floor" className="bg-[#f5f5f5] px-5 py-24 font-inter-tight text-[#0a0a0a] md:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-anton text-7xl leading-none uppercase">The floor</h2>
          <p className="mt-6 text-lg text-[#0a0a0a]/70">8,500 sq ft of rubber and steel in Andheri East. Built for lifters, by lifters.</p>
          <dl className="mt-10 grid grid-cols-2 gap-px bg-[#0a0a0a]">
            {[
              { n: 24, s: "", l: "Lifting platforms" },
              { n: 9000, s: " kg", l: "Calibrated plates" },
              { n: 31, s: "", l: "National medallists" },
              { n: 5, s: "am", l: "Doors open" },
            ].map((x) => (
              <div key={x.l} className="bg-[#f5f5f5] p-5">
                <dd><CountUp to={x.n} suffix={x.s} className="font-anton text-5xl text-[#e10600]" /></dd>
                <dt className="text-xs font-bold tracking-widest uppercase">{x.l}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-2 lg:col-span-7">
          <Reveal variant="clip" className="col-span-2">
            <Photo photo={p.about} sizes="(min-width:1024px) 58vw, 100vw" frameClassName="aspect-[16/9]" className="grayscale" />
          </Reveal>
          <Reveal variant="clip" delay={0.1}>
            <Photo photo={p.gallery[0]} sizes="30vw" frameClassName="aspect-square" className="grayscale" />
          </Reveal>
          <Reveal variant="clip" delay={0.2}>
            <Photo photo={p.gallery[1]} sizes="30vw" frameClassName="aspect-square" className="grayscale" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Membership() {
  const tiers = [
    { n: "Lifter", pr: "₹3,500", f: ["Open-gym access 5am–11pm", "Platform booking", "Monthly form check"] },
    { n: "Athlete", pr: "₹6,500", f: ["Everything in Lifter", "Programme from a coach", "Weekly technique session", "Meet handling"] },
    { n: "Pro", pr: "₹14,000", f: ["Everything in Athlete", "2× 1:1 sessions a week", "Nutrition planning", "Video analysis"] },
  ];
  return (
    <section id="membership" className="bg-[#0a0a0a] px-5 py-24 font-inter-tight text-[#f5f5f5] md:px-8">
      <h2 className="font-anton text-7xl uppercase md:text-9xl">Membership</h2>
      <div className="mt-12 divide-y divide-[#f5f5f5]/15 border-y border-[#f5f5f5]/15">
        {tiers.map((t, i) => (
          <Reveal key={t.n} variant="fade" className="group grid items-center gap-6 py-10 transition hover:bg-[#e10600] md:grid-cols-12 md:px-6">
            <p className="font-anton text-6xl uppercase md:col-span-4 md:text-8xl">{t.n}</p>
            <ul className="space-y-1 text-[#f5f5f5]/75 group-hover:text-[#f5f5f5] md:col-span-5">
              {t.f.map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="size-4" aria-hidden /> {f}</li>
              ))}
            </ul>
            <div className="md:col-span-3 md:text-right">
              <p className="font-anton text-5xl">{t.pr}<span className="font-inter-tight text-sm">/mo</span></p>
              <a href="#trial" className="mt-2 inline-block text-xs font-bold tracking-[0.25em] uppercase underline underline-offset-4">Join {t.n} {i === 1 && "· most popular"}</a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Trial() {
  return (
    <section id="trial" className="grid bg-[#e10600] font-inter-tight md:grid-cols-2">
      <Photo photo={p.cta} sizes="(min-width:768px) 50vw, 100vw" frameClassName="min-h-[420px]" className="grayscale contrast-125" />
      <div className="p-8 md:p-14">
        <h2 className="font-anton text-6xl leading-none text-[#0a0a0a] uppercase md:text-7xl">Book a free session</h2>
        <ContactForm
          className="mt-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "goal", label: "Goal", type: "select", options: ["Get stronger", "Compete in powerlifting", "Strongman", "Olympic lifting"], required: true },
            { name: "exp", label: "Experience", type: "select", options: ["Never lifted", "Under 1 year", "1–3 years", "3+ years"], required: true },
          ]}
          labelClassName="text-xs font-bold tracking-[0.25em] text-[#0a0a0a] uppercase"
          inputClassName="border-2 border-[#0a0a0a] bg-transparent px-4 py-3 text-[#0a0a0a] placeholder:text-[#0a0a0a]/50"
          buttonClassName="w-full bg-[#0a0a0a] py-5 font-anton text-2xl text-[#f5f5f5] uppercase hover:bg-[#f5f5f5] hover:text-[#0a0a0a]"
          successClassName="text-[#0a0a0a]"
          submitLabel="Claim session"
          successTitle="See you on the platform."
          successMessage="A coach will WhatsApp you to pick a time."
        />
      </div>
    </section>
  );
}

function Records() {
  const r = [
    ["Deadlift", 320, "Vikrant S. · 105 kg class"],
    ["Squat", 275, "Vikrant S. · 105 kg class"],
    ["Bench", 190, "Imran K. · 93 kg class"],
    ["Women's deadlift", 190, "Tanvi M. · 63 kg class"],
  ] as const;
  return (
    <section id="records" className="overflow-clip bg-[#e10600] py-24 font-inter-tight text-[#f5f5f5] md:py-32">
      <div className="px-5 md:px-8">
        <h2 className="font-anton text-7xl leading-none uppercase md:text-[11vw]">The board</h2>
        <p className="mt-4 max-w-md">Set on the gym&apos;s calibrated platforms, judged by two coaches. Updated every meet day.</p>
      </div>
      {/* each bar is loaded with exactly the plates needed for the record: 25s, then change */}
      <ul className="mt-14">
        {r.map(([lift, kg, who]) => {
          let side = (kg - 20) / 2;
          const load: [string, number][] = [];
          for (const [w, c, h] of [[25, "#a80400", 100], [20, "#1f4fd8", 100], [15, "#f2c500", 88], [10, "#1c9a4b", 74], [5, "#f5f5f5", 56], [2.5, "#111", 44]] as [number, string, number][]) while (side >= w) { load.push([c, h]); side -= w; }
          return (
            <li key={lift} className="border-t-2 border-[#0a0a0a] px-5 py-6 md:px-8">
              <div className="grid items-center gap-4 md:grid-cols-[15rem_1fr_auto] md:gap-8">
                <div>
                  <h3 className="font-anton text-3xl uppercase md:text-4xl">{lift}</h3>
                  <p>{who}</p>
                </div>
                <div className="relative flex h-24 items-center" aria-hidden>
                  <span className="fx-fill-x absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-[linear-gradient(#fff,#777)]" />
                  <span className="relative ml-[12%] h-10 w-3 bg-[#ddd]" />
                  {load.map(([c, h], i) => (
                    <Reveal key={i} as="span" variant="right" delay={0.15 + i * 0.09} className="relative ml-[3px] flex h-full items-center">
                      <span className="block w-4 rounded-[3px] border border-black/40 shadow-[inset_3px_0_4px_#fff4] md:w-7" style={{ background: c, height: `${h}%` }} />
                    </Reveal>
                  ))}
                </div>
                <p className="font-anton text-7xl leading-none text-[#0a0a0a] md:text-9xl"><CountUp to={kg} /><span className="ml-1 text-3xl">kg</span></p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5f5f5] px-5 py-24 font-inter-tight text-[#0a0a0a] md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <h2 className="font-anton text-6xl uppercase md:text-8xl">No fluff answers</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "I've never lifted. Can I still join?", content: "Yes. Every new member gets three coached sessions on the squat, bench and deadlift before training alone. Strong is a skill, not a starting point." },
              { title: "Do I need my own belt and shoes?", content: "No. We have belts, wrist wraps and chalk on the floor. Most members buy their own shoes after the first month." },
              { title: "Can I pause my membership?", content: "Up to 60 days a year for travel, exams or injury, with no fee." },
              { title: "Do you host meets?", content: "Four in-house meets a year, plus a team that travels to state and national federation events." },
            ]}
            itemClassName="border-b-2 border-[#0a0a0a]"
            buttonClassName="py-5 font-anton text-2xl uppercase"
            panelClassName="pb-5 text-[#0a0a0a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] px-5 pt-12 pb-6 font-inter-tight text-[#f5f5f5]/60 md:px-8">
      <div className="flex flex-col justify-between gap-6 text-sm md:flex-row">
        <p className="flex items-center gap-2"><MapPin className="size-4 text-[#e10600]" aria-hidden /> Unit 4, Marol Industrial Estate, Andheri East, Mumbai</p>
        <p className="flex items-center gap-2"><Clock className="size-4 text-[#e10600]" aria-hidden /> 5am – 11pm · 7 days</p>
        <a href="tel:+919930011220" className="hover:text-[#e10600]">99300 11220</a>
      </div>
      <p aria-hidden className="mt-8 font-anton text-[24vw] leading-[0.8] text-[#e10600] uppercase">Ironclad</p>
    </footer>
  );
}

export default function Gym01() {
  return (
    <div className="bg-[#0a0a0a]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Training />
        <Floor />
        <Membership />
        <Records />
        <Faq />
        <Trial />
      </main>
      <Footer />
    </div>
  );
}
