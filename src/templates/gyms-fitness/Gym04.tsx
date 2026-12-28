import { Activity, FlaskConical, HeartPulse, TrendingUp, Wind } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Peak Performance Lab — "Sports Science": clinical white, signal blue, Sora + Plex Mono metric cards. */

const p = getPhotos("gym-04");
const links = [
  { label: "Testing", href: "#testing" },
  { label: "Protocols", href: "#protocols" },
  { label: "Athletes", href: "#athletes" },
  { label: "Book a test", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#0b1a33]/10 bg-white/90 font-sora backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 font-semibold text-[#0b1a33]">
          <TrendingUp className="size-5 text-[#1f6bff]" aria-hidden /> Peak<span className="font-light">Performance Lab</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#0b1a33]/65 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#1f6bff]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#0b1a33]" panelClassName="bg-white text-[#0b1a33]" linkClassName="font-sora text-2xl" />
      </div>
    </header>
  );
}

function Hero() {
  /* Motion-capture view: markers and joint lines drawn over the athlete, with a live trace below. */
  return (
    <section id="top" className="relative overflow-clip bg-[#0b1a33] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(#ffffff0d_1px,transparent_1px),linear-gradient(90deg,#ffffff0d_1px,transparent_1px)] bg-[size:48px_48px]" aria-hidden />
      <div className="relative mx-auto grid max-w-[1500px] gap-10 px-5 pt-12 pb-8 lg:grid-cols-[1.15fr_1fr] lg:items-end">
        <div>
          <p className="font-plex-mono text-xs text-[#8db4ff]">SPORTS SCIENCE · HYDERABAD</p>
          <h1 className="mt-4 font-sora text-[clamp(2.8rem,6.6vw,6.8rem)] leading-[0.92] font-semibold tracking-[-0.065em]">
            <SplitWords text="Train on data," className="block" />
            <SplitWords text="not guesswork." className="block text-[#5b93ff]" delay={0.2} />
          </h1>
          <p className="mt-6 max-w-lg font-sora text-lg font-light text-white/85">VO₂max, lactate threshold, force-plate and body-composition testing — turned into a programme by sports scientists who&apos;ve worked with competitive athletes.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-sora">
            <a href="#book" className="rounded-lg bg-[#1f6bff] px-6 py-3.5 transition hover:bg-white hover:text-[#0b1a33]">Book a baseline test</a>
            <a href="#protocols" className="rounded-lg border border-white/35 px-6 py-3.5 transition hover:border-white">View protocols</a>
          </div>
        </div>
        <div className="relative">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 46vw, 100vw" frameClassName="aspect-[5/4] rounded-2xl" className="contrast-110 saturate-50" />
          <div className="absolute inset-0 rounded-2xl bg-[#0b1a33]/25" />
          <span className="absolute inset-y-0 left-0 w-1 animate-[scan-x_5s_ease-in-out_infinite_alternate] bg-[#5b93ff] shadow-[0_0_24px_6px_#1f6bff]" aria-hidden />
          {[["-top-3 -left-3", "border-t-2 border-l-2"], ["-top-3 -right-3", "border-t-2 border-r-2"], ["-bottom-3 -left-3", "border-b-2 border-l-2"], ["-right-3 -bottom-3", "border-r-2 border-b-2"]].map(([a, b]) => (<span key={a} className={`absolute size-10 border-[#5b93ff] ${a} ${b}`} aria-hidden />))}
          <span className="absolute top-4 left-4 rounded bg-[#0b1a33]/85 px-2 py-1 font-plex-mono text-[11px]"><span className="fx-blink text-[#ff5a5a]">●</span> 240 fps · hip 142°</span>
        </div>
      </div>
      <div className="relative mt-4 border-t border-white/15">
        <svg viewBox="0 0 1440 170" preserveAspectRatio="none" className="h-32 w-full md:h-44" fill="none" aria-hidden>
          <path className="fx-draw-in" pathLength={1} style={vars({ "--fx-d": "0.4s" })} d="M0 150C120 148 170 140 250 128S400 120 480 100 640 88 720 72 880 66 960 44 1140 30 1220 22 1360 20 1440 18" stroke="#5b93ff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          <path className="fx-draw-in" pathLength={1} style={vars({ "--fx-d": "0.8s" })} d="M0 158C200 157 420 154 620 148S900 134 1040 104 1260 40 1440 8" stroke="#ff8a5b" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          <path d="M935 0V170" stroke="#fff" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
        </svg>
        <dl className="mx-auto grid max-w-[1500px] grid-cols-3 gap-3 px-5 pt-4 pb-24 font-plex-mono">
          {[["VO₂max", "58.4", "ml/kg", "▲ 6.1 in 12 wk"], ["LT2 pace", "4:12", "/km", "▲ 18 s"], ["CMJ", "41", "cm", "▲ 4 cm"]].map(([l, v, u, d]) => (
            <div key={l}><dt className="text-xs text-white/80">{l}</dt><dd className="font-sora text-3xl font-semibold tracking-tight md:text-6xl">{v} <span className="text-xs font-normal md:text-base">{u}</span></dd><dd className="mt-1 text-[11px] text-[#7dffb0] md:text-sm">{d}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Testing() {
  const t = [
    { icon: Wind, t: "VO₂max & ventilatory thresholds", d: "Metabolic cart on treadmill or bike.", photo: p.s.cardio },
    { icon: FlaskConical, t: "Blood lactate profiling", d: "Step tests to find your real training zones.", photo: p.s.coaching },
    { icon: Activity, t: "Force-plate & jump analysis", d: "CMJ, drop jump and asymmetry scores.", photo: p.s.strength },
    { icon: HeartPulse, t: "Body composition (DEXA)", d: "Lean mass, fat mass and bone density.", photo: p.s.yoga },
  ];
  return (
    <section id="testing" className="bg-white px-5 pt-28 pb-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-sora text-4xl font-semibold tracking-tight text-[#0b1a33]">Lab testing suite</h2>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {t.map((x, i) => (
            <StaggerItem key={x.t} className="overflow-hidden rounded-2xl border border-[#0b1a33]/10">
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[4/3]" />
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <x.icon className="size-5 text-[#1f6bff]" aria-hidden />
                  <span className="font-plex-mono text-xs text-[#0b1a33]/40">T-0{i + 1}</span>
                </div>
                <h3 className="mt-3 font-sora font-semibold text-[#0b1a33]">{x.t}</h3>
                <p className="mt-1 font-sora text-sm text-[#0b1a33]/60">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Protocols() {
  return (
    <section id="protocols" className="bg-[#0b1a33] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <p className="font-plex-mono text-xs text-[#6fa0ff]">{"// PROTOCOLS"}</p>
          <h2 className="mt-3 font-sora text-4xl font-semibold tracking-tight">Every test, published and repeatable.</h2>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { n: 1840, s: "", l: "Athletes tested" },
              { n: 97, s: "%", l: "Re-test accuracy" },
              { n: 14, s: "", l: "Sports served" },
            ].map((x) => (
              <div key={x.l} className="border-t border-white/15 pt-3">
                <CountUp to={x.n} suffix={x.s} className="font-sora text-3xl font-semibold text-[#6fa0ff]" />
                <p className="font-plex-mono text-[11px] text-white/50">{x.l}</p>
              </div>
            ))}
          </div>
        </div>
        <Accordion
          defaultOpen={0}
          items={[
            { title: "Ramp VO₂max test", meta: "~25 min", content: "Speed or power increases every minute until volitional exhaustion. Breath-by-breath gas analysis on a metabolic cart." },
            { title: "Lactate step test", meta: "~45 min", content: "4-minute stages with a capillary blood sample between each stage to map LT1 and LT2." },
            { title: "Jump & strength battery", meta: "~30 min", content: "Countermovement jump, drop jump, IMTP and single-leg hop for asymmetry on dual force plates." },
            { title: "Re-test cycle", meta: "Every 8–12 wk", content: "Identical conditions, time of day and warm-up so changes reflect training, not noise." },
          ]}
          itemClassName="border-b border-white/10"
          buttonClassName="py-5 text-left font-sora text-lg"
          panelClassName="pb-5 font-sora text-sm text-white/65"
        />
      </div>
    </section>
  );
}

function Athletes() {
  const a = [
    { n: "Sprinting", m: "100 m PB", from: "10.62", to: "10.41", photo: p.gallery[0] },
    { n: "Cycling", m: "FTP", from: "262 W", to: "301 W", photo: p.gallery[1] },
    { n: "Badminton", m: "Agility T-test", from: "", to: "−0.6 s", photo: p.gallery[2] },
  ];
  return (
    <section id="athletes" className="overflow-clip bg-[#f4f7fb] py-24 text-[#0b1a33]">
      <h2 className="px-5 text-center font-sora text-4xl font-semibold tracking-[-0.05em] md:text-7xl">Results our athletes posted</h2>
      {/* running lanes */}
      <ul className="mt-14 border-y-4 border-white bg-[#c4472d] text-white">
        {a.map((x, i) => (
          <li key={x.n} className="relative flex items-center gap-4 overflow-clip border-b-4 border-white p-3 last:border-0 md:gap-10 md:p-5">
            <span className="font-sora text-5xl font-semibold text-white/90 md:text-9xl" aria-hidden>{i + 1}</span>
            <div className="fx-drift shrink-0" style={vars({ "--fx-from": `${-30 - i * 20}px`, "--fx-to": `${40 + i * 40}px` })}>
              <Photo photo={x.photo} sizes="(min-width:768px) 30vw, 40vw" frameClassName="aspect-[16/9] w-[38vw] -skew-x-12 md:w-[30vw]" />
            </div>
            <div className="ml-auto text-right">
              <h3 className="font-sora text-lg md:text-3xl">{x.n} <span className="block font-plex-mono text-xs md:inline md:text-base">{x.m}</span></h3>
              <p className="font-sora text-2xl font-semibold tracking-[-0.05em] tabular-nums md:text-7xl">{x.from && <span className="mr-3 text-[0.55em] line-through decoration-2">{x.from}</span>}{x.to}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-sora text-4xl font-semibold tracking-tight text-[#0b1a33]">Book a baseline</h2>
        <p className="mt-2 font-sora text-[#0b1a33]/60">Baseline from ₹6,500 · results report in 48 hours</p>
        <ContactForm
          className="mt-8 font-sora"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "sport", label: "Sport", type: "text", required: true, half: true },
            { name: "test", label: "Test", type: "select", options: ["Full battery", "VO₂max only", "Lactate only", "Jump & strength", "DEXA"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true },
          ]}
          labelClassName="font-plex-mono text-xs tracking-widest text-[#0b1a33]/60 uppercase"
          inputClassName="rounded-lg border border-[#0b1a33]/15 px-4 py-3 text-[#0b1a33] focus:border-[#1f6bff]"
          buttonClassName="rounded-lg bg-[#1f6bff] px-8 py-4 text-white hover:bg-[#0b1a33]"
          submitLabel="Request test slot"
          successTitle="Slot requested"
          successMessage="You'll get a pre-test checklist (sleep, food, caffeine) by email."
        />
      </div>
    </section>
  );
}

function Report() {
  const rows = [
    ["VO₂ max", "52.4", "ml/kg/min", 78, 0],
    ["Lactate threshold", "164", "bpm", 66, 1],
    ["Countermovement jump", "48.1", "cm", 84, 2],
    ["Left/right force balance", "96", "%", 92, 3],
  ] as const;
  const pt = (pct: number, i: number) => { const r = pct * 1.6; return [200 + [0, 1, 0, -1][i] * r, 200 + [-1, 0, 1, 0][i] * r].join(" "); };
  return (
    <section id="report" className="overflow-clip bg-[#1f6bff] px-5 py-24 text-white md:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="font-sora text-4xl leading-[0.95] font-semibold tracking-[-0.06em] md:text-7xl">What your report looks like</h2>
          <p className="mt-6 max-w-md text-lg">Every test ends with a plain-language report, percentile bands for your sport and a 12-week focus list from your physiologist.</p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7">
            {rows.map(([k, v, u, pct]) => (
              <div key={k} className="border-t-2 border-white pt-3"><dt className="text-sm">{k}</dt><dd className="font-sora text-4xl font-semibold tracking-tight">{v} <span className="text-sm font-normal">{u}</span></dd><dd className="font-plex-mono text-xs">{pct}th percentile</dd></div>
            ))}
          </dl>
        </div>
        <div className="relative rounded-full bg-[#0b1a33] p-4">
          <svg viewBox="0 0 400 400" className="w-full" fill="none" aria-hidden>
            {[25, 50, 75, 100].map((v) => (<circle key={v} cx="200" cy="200" r={v * 1.6} stroke="#fff" strokeOpacity="0.25" />))}
            <path d="M200 30V370M30 200H370" stroke="#fff" strokeOpacity="0.25" />
            <g className="fx-orbit" style={{ ...vars({ "--fx-t": "7s" }), transformBox: "view-box" }}><path d="M200 200V40A160 160 0 0 1 313 87Z" fill="#5b93ff" fillOpacity="0.25" /></g>
            <path d={`M${rows.map((r, i) => pt(r[3], i)).join("L")}Z`} fill="#5b93ff" fillOpacity="0.5" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
            {rows.map((r, i) => { const [x, y] = pt(r[3], i).split(" ").map(Number); return <circle key={r[0]} cx={x} cy={y} r="7" fill="#ff8a5b" stroke="#fff" strokeWidth="2" />; })}
          </svg>
          {["left-1/2 -top-3 -translate-x-1/2", "top-1/2 right-0 -translate-y-1/2", "left-1/2 -bottom-3 -translate-x-1/2", "top-1/2 left-0 -translate-y-1/2"].map((c, i) => (<span key={c} className={`absolute rounded bg-white px-2 py-1 font-plex-mono text-[11px] font-medium text-[#0b1a33] ${c}`}>{["VO₂", "LT2", "CMJ", "L/R"][i]} {rows[i][3]}</span>))}
        </div>
      </div>
    </section>
  );
}

function Packages() {
  const p = [
    ["Baseline", "₹6,500", ["VO₂ max test", "Body composition scan", "45-min debrief"]],
    ["Season prep", "₹18,000", ["Everything in Baseline", "Force-plate jump profile", "Retest after 8 weeks"]],
    ["Team", "On request", ["Squad testing days", "Coach dashboard", "Return-to-play screening"]],
  ] as const;
  return (
    <section id="packages" className="bg-[#f4f7fb] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-sora text-4xl font-semibold tracking-tight text-[#0b1a33]">Testing packages</h2>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {p.map(([name, price, items], i) => (
            <StaggerItem key={name} className={`rounded-2xl p-8 ${i === 1 ? "bg-[#1f6bff] text-white" : "bg-white text-[#0b1a33]"}`}>
              <p className="font-plex-mono text-xs tracking-widest uppercase opacity-70">{name}</p>
              <p className="mt-3 font-sora text-3xl font-semibold">{price}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {items.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="font-plex-mono opacity-60">+</span>
                    {x}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#0b1a33]/10 bg-[#f4f7fb] px-5 py-10 font-plex-mono text-xs text-[#0b1a33]/55">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-sora text-sm font-semibold text-[#0b1a33]">Peak Performance Lab</p>
        <p>Gachibowli Stadium Road, Hyderabad 500032</p>
        <p>lab@peakperformancelab.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Gym04() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Testing />
        <Protocols />
        <Athletes />
        <Report />
        <Packages />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
