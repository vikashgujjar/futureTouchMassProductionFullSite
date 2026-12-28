import { HeartPulse, Medal, Timer, Video } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Champions Sports Academy — "Sports Academy": pitch green, chalk lines, condensed athletic numerals. Teko + Kanit. */

const p = getPhotos("academy-07");
const links = [
  { label: "Programmes", href: "#programmes" },
  { label: "Coaches", href: "#coaches" },
  { label: "Fees", href: "#fees" },
  { label: "Trials", href: "#trials" },
];
const pitch = "[background-image:repeating-linear-gradient(90deg,#0c8a3e_0,#0c8a3e_80px,#0a7a37_80px,#0a7a37_160px)]";

const programmes = [
  [p.gallery[2], "Football", "U-6 to U-17", "Licensed coaches, league fixtures every month."],
  [p.gallery[1], "Cricket", "U-10 to U-19", "Turf wickets, bowling machine and video analysis."],
  [p.gallery[5], "Athletics", "Ages 8+", "Sprints, middle distance and jumps on a 400 m track."],
  [p.s.sports, "Little Kickers", "Ages 3 – 5", "Balance, coordination and team games."],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#0d1f14] font-kanit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-teko text-3xl leading-none font-semibold tracking-wide text-white uppercase">
          <Medal className="size-7 text-[#0c8a3e]" aria-hidden /> Champions
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-white/75 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#4ade80]">{l.label}</a>)}
          <a href="#trials" className="skew-x-[-10deg] bg-[#0c8a3e] px-5 py-2.5 font-semibold text-white hover:bg-white hover:text-[#0d1f14]">Book a free trial</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-white" panelClassName="bg-[#0d1f14] text-white" linkClassName="font-teko text-5xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  const line = { fill: "none", stroke: "#fff", strokeWidth: 5 } as const;
  const run = "M210 640C330 560 330 420 470 430S640 600 790 540S980 300 1180 190";
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0c8a3e] text-white">
      <div className={`absolute inset-0 -z-20 ${pitch}`} aria-hidden />
      {/* the coach's board: watch the ball */}
      <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full" aria-hidden>
        <g opacity="0.55"><path {...line} d="M36 36H1404V784H36ZM720 36V784" /><circle {...line} cx="720" cy="410" r="130" /><path {...line} d="M36 200H250V620H36M1404 200H1190V620H1404" /></g>
        <path pathLength={1} className="fx-draw-in" style={vars({ "--fx-t": "3s" })} d={run} fill="none" stroke="#ffe14d" strokeWidth="6" />
        <path d="M1158 178L1186 187L1166 210" fill="none" stroke="#ffe14d" strokeWidth="6" />
        {[[210, 640], [470, 430], [790, 540]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="26" fill="#0d1f14" stroke="#ffe14d" strokeWidth="6" />)}
        {[[350, 520], [610, 460], [930, 420], [1080, 330], [600, 680]].map(([x, y]) => <path key={x} d={`M${x - 20} ${y - 20}L${x + 20} ${y + 20}M${x + 20} ${y - 20}L${x - 20} ${y + 20}`} stroke="#fff" strokeWidth="8" />)}
        <g className="animate-[lap_5s_ease-in-out_infinite]" style={{ offsetPath: `path("${run}")` }}><circle r="17" fill="#fff" stroke="#0d1f14" strokeWidth="4" /><path d="M0 -8L7 -2L4 7H-4L-7 -2Z" fill="#0d1f14" /></g>
      </svg>
      <div className="px-5 pt-10 md:px-10 md:pt-12">
        <h1 className="font-teko text-[clamp(6rem,24vw,30rem)] leading-[0.68] font-semibold tracking-[-0.035em] uppercase [text-shadow:0_6px_0_#0d1f14] md:text-[clamp(6rem,21vw,27rem)]"><span className="block pt-[0.1em]">Train like</span> <span className="block pt-[0.08em] md:text-right">a champion.</span></h1>
      </div>
      <div className="mt-10 grid items-end gap-6 md:-mt-4 md:grid-cols-[1.1fr_1fr]">
        <div className="px-5 md:px-10 md:pb-14">
          <p className="max-w-xl bg-[#0d1f14] p-6 font-kanit text-xl leading-snug md:text-2xl">Professional football, cricket and athletics coaching for kids and teens in Hyderabad. Full-size floodlit pitches, turf wickets and a synthetic track.</p>
          <a href="#trials" className="mt-4 inline-block bg-[#ffe14d] px-9 pt-5 pb-3.5 font-teko text-3xl leading-none font-semibold text-[#0d1f14] uppercase hover:bg-white">Book a free trial session</a>
        </div>
        <div className="relative h-[24rem] overflow-hidden border-white max-md:border-t-8 md:h-[26rem] md:border-t-8 md:border-l-8"><Photo photo={p.hero} priority sizes="(min-width:768px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-[#0d1f14] px-5 py-14 md:px-10 md:py-20">
      {/* the scoreboard */}
      <div className="mx-auto grid max-w-[96rem] grid-cols-2 gap-1.5 border-[10px] border-[#25382c] bg-[#25382c] md:grid-cols-4">
        {[[1200, "+", "athletes training"], [46, "", "state-level players"], [9, "", "national medals, 2025"], [18, "", "certified coaches"]].map(([n, s, l]) => (
          <div key={l as string} className="bg-black px-2 pt-6 pb-4 text-center">
            <CountUp to={n as number} suffix={s as string} className="bg-[radial-gradient(circle,#ffe14d_38%,#ffe14d99_60%)] bg-[length:7px_7px] bg-clip-text font-teko text-[clamp(5rem,11vw,12rem)] leading-[0.75] font-semibold text-transparent" />
            <p className="font-kanit text-lg text-white">{l as string}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Programmes() {
  return (
    <section id="programmes" className="overflow-hidden bg-[#b8432a] text-white">
      <h2 className="px-5 pt-20 pb-6 font-teko text-[clamp(4rem,16vw,19rem)] leading-[0.74] font-semibold tracking-[-0.03em] uppercase md:px-10 md:pt-28">Programmes</h2>
      {/* four lanes, staggered start */}
      <div className="border-t-4 border-white">
        {programmes.map(([ph, t, age, d], i) => (
          <article key={t} className="group relative border-b-4 border-white md:h-60">
            <Reveal variant="left" delay={i * 0.08} className={`grid h-full items-center gap-x-8 gap-y-3 px-5 py-6 md:grid-cols-[auto_1fr_32vw] md:py-0 md:pr-0 ${["md:pl-10", "md:pl-20", "md:pl-32", "md:pl-44"][i]}`}>
              <span className="font-teko text-[9rem] leading-[0.7] font-semibold text-white/45 max-md:absolute max-md:top-8 max-md:right-5 md:text-[15rem]" aria-hidden>{i + 1}</span>
              <div><h3 className="font-teko text-7xl leading-[0.78] font-semibold tracking-[-0.02em] uppercase md:text-8xl">{t}</h3><p className="font-kanit text-xl"><strong className="font-semibold text-[#ffe14d]">{age}</strong> · {d}</p></div>
              <div className="relative h-56 overflow-hidden md:h-full md:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]"><Photo photo={ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" frameClassName="absolute inset-0" /></div>
            </Reveal>
          </article>
        ))}
      </div>
      <ul className="grid gap-4 px-5 py-10 font-kanit text-xl md:grid-cols-3 md:px-10">
        {([[Timer, "Fitness testing every term"], [Video, "Match video analysis"], [HeartPulse, "Physio & injury care on site"]] as const).map(([Icon, t]) => <li key={t} className="flex items-center gap-3"><Icon className="size-7 text-[#ffe14d]" aria-hidden />{t}</li>)}
      </ul>
    </section>
  );
}

function Coaches() {
  const c = [[p.team[1], "Coach Sameer Ali", "Head of football · former pro midfielder"], [p.gallery[4], "Coach Prakash Rao", "Head of cricket · former first-class batsman"], [p.team[2], "Coach Daniel Thomas", "Youth football · match-day lead"]] as const;
  return (
    <section id="coaches" className="bg-[#0d1f14] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-teko text-7xl leading-none font-semibold text-white uppercase">Coaches</h2></Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {c.map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.1} className="font-kanit">
              <div className="relative aspect-[4/5] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /><div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0d1f14]" /></div>
              <h3 className="-mt-10 relative font-teko text-4xl leading-none font-semibold text-white uppercase">{n}</h3>
              <p className="mt-1 text-sm font-light text-[#4ade80]">{r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fees() {
  const f = [["2 sessions / week", "₹3,500", "per month"], ["3 sessions / week", "₹4,800", "per month"], ["Elite squad (5 / week)", "₹7,500", "by selection"], ["Summer camp (4 weeks)", "₹9,000", "April – May"]];
  return (
    <section id="fees" className="bg-[#f3f8f2] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden"><Photo photo={p.gallery[3]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div>
          <Reveal><h2 className="font-teko text-7xl leading-none font-semibold text-[#0d1f14] uppercase">Fees</h2></Reveal>
          <ul className="mt-8 divide-y-2 divide-dashed divide-[#0d1f14]/15 border-y-4 border-[#0d1f14] font-kanit">
            {f.map(([t, pr, n]) => (
              <Reveal as="li" key={t} className="flex items-baseline justify-between gap-4 py-5">
                <span className="text-lg text-[#0d1f14]">{t}</span>
                <span className="text-right"><span className="font-teko text-4xl leading-none font-semibold text-[#0c8a3e]">{pr}</span><span className="block text-xs text-[#0d1f14]/55">{n}</span></span>
              </Reveal>
            ))}
          </ul>
          <p className="mt-4 font-kanit text-sm font-light text-[#0d1f14]/60">Kit, insurance and league registration included. 10% sibling discount.</p>
        </div>
      </div>
    </section>
  );
}

function Trials() {
  return (
    <section id="trials" className={`${pitch} px-5 py-24 md:px-10`}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-teko text-[clamp(4rem,9vw,7rem)] leading-[0.85] font-semibold text-white uppercase">Free trial.<br />Show us what you&apos;ve got.</h2>
          <p className="mt-5 font-kanit text-lg font-light text-white/85">Trials every Saturday, 7 am, at our Gachibowli ground.</p>
        </Reveal>
        <ContactForm
          className="bg-white p-6 font-kanit md:p-8"
          fields={[
            { name: "athlete", label: "Athlete's name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "number", required: true, half: true },
            { name: "sport", label: "Sport", type: "select", options: programmes.map((x) => x[1]), required: true, half: true },
            { name: "phone", label: "Parent's phone", type: "tel", required: true, half: true },
            { name: "date", label: "Trial Saturday", type: "date", required: true },
          ]}
          labelClassName="text-sm font-medium text-[#0d1f14] uppercase"
          inputClassName="border-2 border-[#0d1f14]/15 bg-[#f3f8f2] px-3.5 py-2.5 text-[#0d1f14] focus:border-[#0c8a3e]"
          buttonClassName="w-full skew-x-[-6deg] bg-[#0d1f14] py-4 font-teko text-2xl tracking-wide text-white uppercase hover:bg-[#0c8a3e]"
          submitLabel="Book my trial"
          successClassName="text-[#0d1f14]"
          successTitle="You're on the team sheet!"
          successMessage="We'll SMS the reporting time and what to bring."
        />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#0d1f14] px-5 py-24 font-kanit text-[#f3f8f2] md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-teko text-7xl leading-none font-semibold uppercase">
          Sideline <span className="text-[#4ade80]">questions</span>
        </h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What age groups do you coach?", content: "U-8 to U-18 in football and cricket, and from age 6 in swimming and tennis. Adult leagues run on weekends." },
              { title: "Is kit included in the fees?", content: "The academy jersey and training bib are included. Boots, pads and rackets are the player's own." },
              { title: "What happens when it rains?", content: "Sessions move to our covered turf and fitness hall, so training never stops in the monsoon." },
              { title: "Do players get selected for tournaments?", content: "Squads are picked every term from training performance. Every player gets match time in the inter-academy league." },
            ]}
            itemClassName="border-b-2 border-dashed border-[#f3f8f2]/25"
            buttonClassName="py-5 font-teko text-3xl uppercase"
            panelClassName="pb-5 text-[#f3f8f2]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d1f14] px-5 py-10 font-kanit text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-teko text-3xl leading-none font-semibold text-white uppercase">Champions Sports Academy</p>
        <p>Gachibowli, Hyderabad · 040 4020 1188</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy07() {
  return (
    <div className="bg-[#f3f8f2]">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Programmes />
        <Coaches />
        <Fees />
        <Faq />
        <Trials />
      </main>
      <Footer />
    </div>
  );
}
