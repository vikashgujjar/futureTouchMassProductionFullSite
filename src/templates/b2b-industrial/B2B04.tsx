import { Atom, Car, HeartPulse, Package } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Nova Polymers — "Material Science": white, violet, molecule dots, property tables. Sora. */

const p = getPhotos("b2b-04");
const links = [
  { label: "Grades", href: "#grades" },
  { label: "Applications", href: "#applications" },
  { label: "R&D lab", href: "#lab" },
  { label: "Request TDS", href: "#tds" },
];

const families = [
  { label: "PP compounds", rows: [["NP-PP 20GF", "20% glass-filled PP", "4.0", "78", "145"], ["NP-PP T30", "30% talc-filled PP", "12", "32", "118"], ["NP-PP IM", "Impact-modified PP", "18", "22", "95"]] },
  { label: "Engineering nylons", rows: [["NP-PA6 30GF", "30% GF Nylon 6", "—", "175", "210"], ["NP-PA66 FR", "Halogen-free FR PA66", "—", "85", "200"], ["NP-PA6 HS", "Heat-stabilised PA6", "—", "80", "180"]] },
  { label: "ABS & blends", rows: [["NP-ABS HG", "High-gloss ABS", "22", "45", "98"], ["NP-PC/ABS", "PC/ABS alloy", "16", "55", "118"], ["NP-ABS FR", "V-0 flame retardant ABS", "28", "40", "85"]] },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#6b2bd9]/10 bg-[#fbfaff]/90 font-sora backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold text-[#150b33]">
          <Atom className="size-7 text-[#6b2bd9]" aria-hidden /> nova<span className="font-light">polymers</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#150b33]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#6b2bd9]">{l.label}</a>)}
          <a href="#tds" className="rounded-full bg-[#6b2bd9] px-5 py-2.5 font-semibold text-white hover:bg-[#150b33]">Request TDS</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#150b33]" panelClassName="bg-white text-[#150b33] border-b border-[#6b2bd9]/10" linkClassName="text-xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  const hex = (x: number, y: number, r: number) => `M${[0, 1, 2, 3, 4, 5].map((k) => `${(x + r * Math.cos((Math.PI / 3) * k - Math.PI / 2)).toFixed(1)} ${(y + r * Math.sin((Math.PI / 3) * k - Math.PI / 2)).toFixed(1)}`).join("L")}Z`;
  const chain = [[60, 720], [190, 645], [320, 720], [450, 645], [580, 720], [710, 645], [840, 720], [970, 645], [1100, 720], [1230, 645], [1360, 720]];
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#e6dcff] font-sora text-[#150b33]">
      {/* a polymer chain, link after link */}
      <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 -z-10 size-full" aria-hidden>
        <g fill="none" stroke="#6b2bd9" strokeWidth="9" strokeLinejoin="round">
          {chain.map(([x, y], i) => <path key={x} pathLength={1} d={hex(x, y, 75)} className="fx-draw-in" style={vars({ "--fx-d": `${i * 0.12}s`, "--fx-t": "0.9s" })} />)}
          {chain.map(([x, y], i) => (i % 2 === 0 || i > 4) && <path key={x} d={`M${x} ${i % 2 ? y - 75 : y + 75}v${i % 2 ? -70 : 70}`} strokeOpacity="0.5" />)}
        </g>
        {chain.map(([x, y], i) => (i % 2 === 0 || i > 4) && <circle key={x} cx={x} cy={i % 2 ? y - 150 : y + 150} r="22" fill={["#ff7a59", "#6b2bd9", "#22c3a6"][i % 3]} className="fx-pop" style={{ ...vars({ "--fx-d": `${0.6 + i * 0.12}s` }), transformBox: "fill-box", transformOrigin: "center" }} />)}
      </svg>
      <div className="mx-auto grid max-w-[96rem] items-start gap-8 px-5 pt-12 pb-64 md:px-10 md:pt-16 lg:grid-cols-[1.35fr_1fr] lg:pb-80">
        <div>
          <p className="font-semibold text-[#5a1fc0]">Polymer compounding · Vapi, Gujarat</p>
          <h1 className="mt-5 text-[clamp(2.7rem,7.2vw,7.4rem)] leading-[0.9] font-semibold tracking-[-0.065em]">Engineered plastics, tuned <span className="text-[#6b2bd9]">molecule by molecule.</span></h1>
          <p className="mt-7 max-w-lg text-lg md:text-xl">Custom PP, nylon and ABS compounds for automotive, electrical and medical moulders. 60,000 TPA capacity across 9 twin-screw lines.</p>
          <a href="#grades" className="mt-8 inline-block rounded-full bg-[#150b33] px-8 py-5 text-lg font-semibold text-white hover:bg-[#6b2bd9]">Explore grades</a>
        </div>
        <div className="fx-bob relative mx-auto aspect-[0.866] w-[88%] max-w-[36rem]" style={vars({ "--fx-y": "-16px", "--fx-t": "6s" })}>
          <div className="absolute inset-0 bg-[#6b2bd9] [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
          <div className="absolute inset-[3%] overflow-hidden [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]"><Photo photo={p.gallery[2]} priority sizes="(min-width:1024px) 36rem, 88vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <p className="absolute bottom-[14%] -left-2 bg-white px-5 py-3 text-2xl font-semibold shadow-xl"><span className="block text-sm font-normal">Batch consistency</span>Cpk 1.67</p>
        </div>
      </div>
    </section>
  );
}

function Grades() {
  return (
    <section id="grades" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-sora text-4xl font-semibold text-[#150b33] md:text-5xl">Grade finder</h2></Reveal>
        <Tabs
          listClassName="mt-8 inline-flex flex-wrap gap-1 rounded-full bg-[#f1ecff] p-1 font-sora"
          tabClassName="rounded-full px-5 py-2.5 text-sm font-medium text-[#150b33]/70"
          activeClassName="text-white!"
          indicatorClassName="rounded-full bg-[#6b2bd9]"
          panelClassName="mt-8"
          tabs={families.map((f) => ({
            label: f.label,
            content: (
              <div className="overflow-x-auto rounded-3xl border border-[#6b2bd9]/15">
                <table className="w-full min-w-[620px] text-left font-sora text-sm">
                  <thead className="bg-[#fbfaff] text-xs tracking-wider text-[#150b33]/55 uppercase">
                    <tr><th className="px-5 py-4 font-medium">Grade</th><th className="px-5 py-4 font-medium">Description</th><th className="px-5 py-4 font-medium">MFI (g/10 min)</th><th className="px-5 py-4 font-medium">Tensile (MPa)</th><th className="px-5 py-4 font-medium">HDT (°C)</th></tr>
                  </thead>
                  <tbody>
                    {f.rows.map(([g, d, mfi, ts, hdt]) => (
                      <tr key={g} className="border-t border-[#6b2bd9]/10">
                        <td className="px-5 py-4 font-semibold text-[#6b2bd9]">{g}</td><td className="px-5 py-4 text-[#150b33]">{d}</td><td className="px-5 py-4 tabular-nums">{mfi}</td><td className="px-5 py-4 tabular-nums">{ts}</td><td className="px-5 py-4 tabular-nums">{hdt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Applications() {
  const a = [
    [Car, "Automotive", "Bumper fascia, door trims and under-hood brackets.", p.s.production, "lg:mt-0"],
    [Package, "Consumer goods", "Crates, appliance housings and FR parts to UL 94 V-0.", p.s.warehouse, "lg:mt-44"],
    [HeartPulse, "Medical", "USP Class VI grades for device housings.", p.gallery[1], "lg:mt-0"],
  ] as const;
  return (
    <section id="applications" className="overflow-hidden bg-[#150b33] px-5 py-24 font-sora text-white md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="max-w-4xl text-5xl leading-[0.92] font-semibold tracking-[-0.06em] md:text-8xl">Where our compounds go</h2>
        <ul className="mt-14 grid gap-y-12 lg:grid-cols-3">
          {a.map(([Icon, t, d, ph, c], i) => (
            <li key={t} className={`group relative mx-auto aspect-[0.866] w-full max-w-[31rem] lg:-mx-[1%] lg:w-[102%] ${c}`}>
              <Reveal variant="scale" delay={i * 0.12} className="absolute inset-0 overflow-hidden [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]">
                <Photo photo={ph} sizes="(min-width:1024px) 32vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" frameClassName="absolute inset-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#150b33] via-[#150b33]/60 to-transparent" />
                <div className="absolute inset-x-[14%] bottom-[23%] text-center"><Icon className="mx-auto size-10 text-[#c9b0ff]" aria-hidden /><h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t}</h3><p className="mt-2 text-base md:text-lg">{d}</p></div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Lab() {
  const steps = [["Brief & target properties", 0], ["Lab formulation (3 iterations)", 1], ["Pilot batch, 500 kg", 2], ["Your moulding trial", 3], ["Commercial supply", 4]] as const;
  const tone = ["#6b2bd9", "#a97bff", "#22c3a6", "#ff7a59", "#150b33"];
  return (
    <section id="lab" className="overflow-hidden bg-[#fbfaff] px-5 py-24 font-sora text-[#150b33] md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <div className="grid items-end gap-10 md:grid-cols-[1.4fr_1fr]">
          <h2 className="text-6xl leading-[0.9] font-semibold tracking-[-0.065em] md:text-9xl">A custom grade in 21 days.</h2>
          <p className="text-lg md:text-xl">NABL-accredited lab with 40+ test methods. Send your part requirements; our formulators match colour, flow and mechanicals, then run a trial lot on your tool.</p>
        </div>
        {/* twenty-one pellets, one for each day */}
        <div className="mt-14 grid grid-cols-7 gap-2 lg:grid-cols-[repeat(21,minmax(0,1fr))]" aria-hidden>
          {Array.from({ length: 21 }, (_, i) => <Reveal key={i} variant="down" delay={i * 0.035}><span className="grid aspect-[0.8] place-items-center rounded-[45%] text-lg font-semibold text-white shadow-[inset_-6px_-10px_0_#0002,inset_6px_8px_0_#fff4]" style={{ background: tone[Math.min(4, Math.floor(i / 4.3))] }}>{i + 1}</span></Reveal>)}
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <ol className="grid content-start border-t-2 border-[#150b33]">
            {steps.map(([s, i]) => (
              <li key={s} className="flex items-center gap-5 border-b-2 border-[#150b33] py-4 text-2xl font-semibold tracking-tight md:text-4xl"><span className="h-9 w-7 shrink-0 rounded-[45%]" style={{ background: tone[i] }} aria-hidden />{s}</li>
            ))}
          </ol>
          <div className="relative min-h-72 overflow-hidden rounded-[2.5rem]"><Photo photo={p.gallery[5]} sizes="(min-width:1024px) 38vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </div>
      </div>
    </section>
  );
}

function Tds() {
  return (
    <section id="tds" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-gradient-to-br from-[#6b2bd9] to-[#150b33] p-8 md:p-14">
        <Reveal className="text-center">
          <h2 className="font-sora text-4xl font-semibold text-white">Request a datasheet or sample</h2>
          <p className="mt-3 font-sora font-light text-white/75">TDS and MSDS by email within one working day. Samples of 5 kg dispatched free for qualified moulders.</p>
        </Reveal>
        <ContactForm
          className="mt-10 rounded-3xl bg-white p-6 font-sora md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "grade", label: "Grade of interest", type: "select", options: families.flatMap((f) => f.rows.map((r) => r[0])).concat("Custom development"), required: true, half: true },
            { name: "need", label: "I need", type: "select", options: ["TDS & MSDS", "5 kg sample", "Custom grade discussion"], required: true, half: true },
            { name: "app", label: "Application & annual volume", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-medium text-[#150b33]"
          inputClassName="rounded-xl border border-[#6b2bd9]/20 bg-[#fbfaff] px-4 py-3 text-[#150b33] focus:border-[#6b2bd9]"
          buttonClassName="w-full rounded-full bg-[#6b2bd9] py-4 font-semibold text-white hover:bg-[#150b33]"
          submitLabel="Send request"
          successClassName="text-[#150b33]"
          successTitle="Request received"
          successMessage="A technical sales engineer will email the documents within one working day."
        />
      </div>
    </section>
  );
}

function Capacity() {
  const s = [
    { to: 60000, suffix: "", label: "tonnes per year compounding capacity" },
    { to: 9, suffix: "", label: "twin-screw extrusion lines" },
    { to: 120, suffix: "+", label: "custom grades in production" },
    { to: 72, suffix: " hr", label: "colour-match turnaround" },
  ];
  return (
    <section id="capacity" className="bg-[#150b33] px-5 py-24 font-sora text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-sora text-4xl font-semibold md:text-5xl">Built to scale</h2>
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {s.map((x, i) => (
            <Reveal key={x.label} variant="scale" delay={i * 0.08} className="rounded-2xl border border-[#b794ff]/30 bg-white/5 p-6">
              <p className="text-3xl font-semibold text-[#b794ff] md:text-4xl">
                <CountUp to={x.to} suffix={x.suffix} />
              </p>
              <p className="mt-2 text-sm text-white/65">{x.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#fbfaff] px-5 py-24 font-sora md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-sora text-4xl font-semibold text-[#150b33] md:text-5xl">Technical FAQ</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Can you develop a custom grade?", content: "Yes. Share the target properties and processing method, and our lab sends trial samples within three weeks." },
              { title: "What's the minimum order?", content: "One tonne for standard grades, and five tonnes for custom compounds and colour masterbatches." },
              { title: "Do you provide food-contact grades?", content: "Selected PP and HDPE grades are compliant for food contact, with a declaration of conformity on request." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-white ring-1 ring-[#c4b0f5]/50"
            buttonClassName="px-6 py-5 font-semibold text-[#150b33]"
            panelClassName="px-6 pb-5 text-[#150b33]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#150b33] px-5 py-10 font-sora text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-semibold text-white">Nova Polymers Ltd.</p>
        <p>GIDC Phase III, Vapi 396195 · ISO 9001 · IATF 16949</p>
        <a href="mailto:tech@novapolymers.in" className="hover:text-white">tech@novapolymers.in</a>
      </div>
    </footer>
  );
}

export default function B2B04() {
  return (
    <div className="bg-[#fbfaff]">
      <Header />
      <main>
        <Hero />
        <Grades />
        <Applications />
        <Lab />
        <Capacity />
        <Faq />
        <Tds />
      </main>
      <Footer />
    </div>
  );
}
