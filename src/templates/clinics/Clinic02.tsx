import { Award, FileCheck2, Home, Microscope, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { TestFinder } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* PathLab Diagnostics — "Lab Precision": clinical white, cobalt, monospace data labels, grid lines. IBM Plex Sans + Plex Mono. */

const p = getPhotos("clinic-02");
const links = [
  { label: "Find a test", href: "#tests" },
  { label: "Packages", href: "#packages" },
  { label: "Quality", href: "#quality" },
  { label: "Home collection", href: "#book" },
];

const grid = "[background-image:linear-gradient(#1554e50d_1px,transparent_1px),linear-gradient(90deg,#1554e50d_1px,transparent_1px)] [background-size:32px_32px]";

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0a1a3a]/10 bg-white/95 font-plex-sans backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-semibold text-[#0a1a3a]">
          <Microscope className="size-6 text-[#1554e5]" aria-hidden /> PathLab<span className="font-plex-mono text-xs text-[#1554e5]">DIAGNOSTICS</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-[#0a1a3a]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#1554e5]">{l.label}</a>)}
          <a href="#book" className="flex items-center gap-2 rounded-md bg-[#1554e5] px-4 py-2 font-medium text-white hover:bg-[#0a1a3a]"><Home className="size-4" aria-hidden /> Home collection</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0a1a3a]" panelClassName="bg-white text-[#0a1a3a] border-b border-[#0a1a3a]/10" linkClassName="text-xl font-medium" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`relative overflow-hidden bg-white px-5 pt-12 pb-20 md:px-10 ${grid}`}>
      <div className="mx-auto max-w-[92rem]">
        <p className="font-plex-mono text-xs text-[#1554e5] uppercase">NABL accredited · ISO 15189:2022 · 42 collection centres</p>
        <div className="mt-4 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="font-plex-sans text-[clamp(3rem,8.4vw,8.4rem)] leading-[0.88] font-semibold tracking-[-0.055em] text-[#0a1a3a]">Accurate reports. On time. <span className="text-[#1554e5]">Every time.</span></h1>
            <p className="mt-6 max-w-lg font-plex-sans text-lg text-[#0a1a3a]">Book 1,200+ tests online, get a phlebotomist at your door by 7am, and your reports on WhatsApp the same day.</p>
          </div>
          {/* the field of view down a microscope */}
          <div className="relative mx-auto aspect-square w-full max-w-[36rem]">
            <div className="absolute inset-0 overflow-hidden rounded-full bg-[#0a1a3a] shadow-[inset_0_0_0_18px_#0a1a3a,0_40px_80px_-30px_#0a1a3a]">
              <div className="absolute inset-[18px] overflow-hidden rounded-full">
                <Photo photo={p.hero} priority sizes="(min-width:1024px) 36rem, 90vw" className="animate-[refocus_4s_ease-in-out_both] object-cover" frameClassName="absolute inset-0" />
                <svg viewBox="0 0 400 400" className="absolute inset-0 size-full mix-blend-multiply" aria-hidden>
                  {[[70, 110, 20], [130, 300, 26], [250, 70, 17], [320, 190, 24], [280, 320, 19], [190, 200, 15], [60, 220, 16], [345, 280, 14]].map(([x, y, r], i) => (
                    <g key={i} className="fx-bob" style={vars({ "--fx-y": `${i % 2 ? -26 : 22}px`, "--fx-t": `${4 + (i % 4)}s` })}><circle cx={x} cy={y} r={r} fill="#ef8aa0" fillOpacity="0.75" stroke="#c23a58" strokeWidth="2" /><circle cx={x} cy={y} r={r! * 0.4} fill="#c23a58" fillOpacity="0.4" /></g>
                  ))}
                </svg>
                <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden>
                  <path d="M200 0V400M0 200H400" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.2" />
                  {Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${i * 20} ${i % 5 ? 195 : 189}V${i % 5 ? 205 : 211}`} stroke="#fff" strokeWidth="1.2" />)}
                  <circle cx="200" cy="200" r="70" fill="none" stroke="#fff" strokeWidth="1.6" strokeDasharray="6 8" className="fx-orbit" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
                </svg>
              </div>
            </div>
            <p className="absolute bottom-2 left-0 rounded bg-[#1554e5] px-3 py-2 font-plex-mono text-xs text-white">SAMPLE ID · PL-24-0918-A</p>
          </div>
        </div>
        {/* three tubes in the rack */}
        <dl className="mt-14 grid gap-5 font-plex-sans md:grid-cols-3">
          {[["99.7%", "on-time reports", "99.7%", "#1554e5"], ["18 lakh", "tests a year", "72%", "#e8475f"], ["6 hr", "median turnaround", "38%", "#f2a93b"]].map(([n, l, w, c]) => (
            <div key={l} className="flex items-center">
              <span className="h-24 w-6 rounded-md bg-[#0a1a3a]" aria-hidden />
              <div className="relative h-20 flex-1 overflow-hidden rounded-r-full border-[3px] border-l-0 border-[#0a1a3a] bg-white">
                <span className="absolute inset-y-0 left-0 origin-left animate-[charge-up_2s_cubic-bezier(0.16,1,0.3,1)_0.4s_both] opacity-30" style={{ width: w, background: c }} aria-hidden />
                <div className="relative flex h-full items-center gap-3 px-5 text-[#0a1a3a]"><dd className="text-3xl font-semibold tracking-tight whitespace-nowrap md:text-4xl">{n}</dd><dt className="text-sm leading-tight">{l}</dt></div>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Tests() {
  return (
    <section id="tests" className="bg-[#f5f8ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10">
          <h2 className="font-plex-sans text-4xl font-semibold text-[#0a1a3a]">Find a test</h2>
          <p className="mt-2 font-plex-sans text-[#0a1a3a]/60">Search by name or test code, add to your list and book a home collection.</p>
        </Reveal>
        <TestFinder />
      </div>
    </section>
  );
}

function Packages() {
  const pk = [
    ["Essential", "38 tests", "₹999", ["CBC, sugar, lipid", "Liver & kidney", "Urine routine"]],
    ["Comprehensive", "72 tests", "₹1,999", ["Everything in Essential", "Thyroid, HbA1c", "Vitamin D & B12", "Iron studies"]],
    ["Heart Plus", "54 tests", "₹2,799", ["Lipid with ratios", "hs-CRP, homocysteine", "ECG at home", "Cardiologist review"]],
  ] as const;
  return (
    <section id="packages" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-plex-sans text-4xl font-semibold text-[#0a1a3a]">Health packages</h2></Reveal>
        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {pk.map(([n, c, pr, items], i) => (
            <StaggerItem key={n} as="article" className={`rounded-lg border p-6 font-plex-sans ${i === 1 ? "border-[#1554e5] ring-1 ring-[#1554e5]" : "border-[#0a1a3a]/10"}`}>
              <p className="font-plex-mono text-xs text-[#1554e5] uppercase">{c}</p>
              <h3 className="mt-2 text-2xl font-semibold text-[#0a1a3a]">{n}</h3>
              <p className="mt-1 text-3xl font-semibold text-[#0a1a3a]">{pr}</p>
              <ul className="mt-6 space-y-2 text-sm text-[#0a1a3a]/70">
                {items.map((x) => <li key={x} className="flex gap-2"><FileCheck2 className="size-4 shrink-0 text-[#1554e5]" aria-hidden />{x}</li>)}
              </ul>
              <a href="#book" className={`mt-6 block rounded-md py-3 text-center text-sm font-medium ${i === 1 ? "bg-[#1554e5] text-white hover:bg-[#0a1a3a]" : "border border-[#0a1a3a]/15 text-[#0a1a3a] hover:border-[#1554e5]"}`}>Book package</a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Quality() {
  return (
    <section id="quality" className="bg-[#0a1a3a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
        <Reveal className="md:col-span-2">
          <h2 className="font-plex-sans text-4xl font-semibold text-white">Quality you can audit</h2>
          <p className="mt-4 max-w-md font-plex-sans text-white/65">Every analyser is calibrated daily and every batch runs with internal controls. We publish our external quality scores each quarter.</p>
          <ul className="mt-8 space-y-3 font-plex-mono text-sm text-white/80">
            <li className="flex gap-3"><Award className="size-4 text-[#7ea6ff]" aria-hidden /> NABL · MC-4721</li>
            <li className="flex gap-3"><ShieldCheck className="size-4 text-[#7ea6ff]" aria-hidden /> CAP proficiency testing participant</li>
            <li className="flex gap-3"><FileCheck2 className="size-4 text-[#7ea6ff]" aria-hidden /> Pathologist-signed reports</li>
          </ul>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[3/4] overflow-hidden rounded-lg">
          <Photo photo={p.s.lab} sizes="(min-width:768px) 24vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal variant="clip" delay={0.1} className="relative aspect-[3/4] overflow-hidden rounded-lg md:mt-12">
          <Photo photo={p.gallery[1]} sizes="(min-width:768px) 24vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className={`bg-white px-5 py-24 md:px-10 ${grid}`}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-plex-sans text-4xl font-semibold text-[#0a1a3a]">Book a home collection</h2>
          <ol className="mt-8 space-y-5 font-plex-sans">
            {["Pick a slot between 6am and 11am", "A certified phlebotomist arrives with sealed kits", "Reports on WhatsApp & email, usually by evening"].map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="font-plex-mono text-sm text-[#1554e5]">0{i + 1}</span>
                <span className="text-[#0a1a3a]/80">{s}</span>
              </li>
            ))}
          </ol>
          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-lg">
            <Photo photo={p.cta} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-lg border border-[#0a1a3a]/10 bg-white p-6 font-plex-sans shadow-sm md:p-8"
          fields={[
            { name: "name", label: "Patient name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "tests", label: "Tests or package", type: "text", required: true, placeholder: "e.g. Comprehensive package, Vitamin D" },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "slot", label: "Slot", type: "select", options: ["6:00 – 7:00am", "7:00 – 8:00am", "8:00 – 9:00am", "9:00 – 11:00am"], required: true, half: true },
            { name: "address", label: "Collection address", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="font-plex-mono text-xs text-[#0a1a3a]/60 uppercase"
          inputClassName="rounded-md border border-[#0a1a3a]/15 bg-[#f5f8ff] px-3.5 py-2.5 text-[#0a1a3a] focus:border-[#1554e5]"
          buttonClassName="w-full rounded-md bg-[#1554e5] py-3.5 font-medium text-white hover:bg-[#0a1a3a]"
          submitLabel="Confirm collection"
          successClassName="text-[#0a1a3a]"
          successTitle="Collection booked"
          successMessage="Booking ID PL-HC-77812. Your phlebotomist's details will arrive by SMS."
        />
      </div>
    </section>
  );
}

function Journey() {
  const s = [
    ["T+0", "Collection", "Phlebotomist at your door in a 30-minute slot."],
    ["T+1h", "Cold chain", "Barcoded tubes in a 2–8 °C box, GPS-tracked to the lab."],
    ["T+4h", "Analysis", "Automated analysers with two-level quality control on every run."],
    ["T+8h", "Report", "Pathologist-signed PDF on WhatsApp and email."],
  ];
  return (
    <section id="sample-journey" className="overflow-clip bg-[#1554e5] px-5 py-24 font-plex-sans text-white md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-semibold tracking-[-0.045em] md:text-8xl">Your sample&apos;s journey</h2>
        {/* eight hours, inside one very long tube */}
        <div className="relative mt-14 md:mt-20">
          <div className="hidden items-center md:flex" aria-hidden>
            <span className="h-32 w-12 rounded-lg bg-[#0a1a3a]" />
            <div className="relative h-24 flex-1 overflow-clip rounded-r-full border-4 border-l-0 border-white bg-white/10">
              <span className="fx-fill-x absolute inset-0 origin-left bg-[linear-gradient(#ff8296,#e02d4b_40%,#b81c38)]" />
              <span className="absolute inset-x-6 top-3 h-2 rounded-full bg-white/60" />
              {[12.5, 50].map((x) => <span key={x} className="absolute inset-y-0 w-1 bg-white" style={{ left: `${x}%` }} />)}
              <span className="absolute top-1/2 left-[62%] flex h-12 -translate-y-1/2 items-stretch gap-[3px] rounded bg-white p-2">{Array.from({ length: 26 }, (_, i) => <span key={i} className="bg-[#0a1a3a]" style={{ width: `${1 + ((i * 7) % 4)}px` }} />)}</span>
            </div>
          </div>
          <ol className="grid gap-10 md:mt-8 md:grid-cols-4 md:gap-6">
            {s.map(([t, h, d]) => (
              <li key={t} className="border-l-4 border-white pl-5">
                <p className="font-plex-mono text-5xl font-semibold tracking-[-0.05em] md:text-6xl">{t}</p>
                <h3 className="mt-3 text-2xl font-semibold">{h}</h3>
                <p className="mt-1 text-lg">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Prep() {
  return (
    <section id="prep" className="bg-[#f5f8ff] px-5 py-24 font-plex-sans md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-plex-mono text-xs tracking-widest text-[#1554e5] uppercase">Before your test</p>
          <h2 className="mt-3 font-plex-sans text-4xl font-semibold text-[#0a1a3a]">How to prepare</h2>
        </div>
        <Reveal>
          <Accordion
            items={[
              { title: "Fasting tests (glucose, lipid profile)", content: "No food for 10–12 hours before collection. Plain water is fine and helps the draw." },
              { title: "Thyroid profile", content: "Morning collection is best. Take your thyroid tablet after the sample is drawn, unless your doctor says otherwise." },
              { title: "Urine culture", content: "Collect a mid-stream first-morning sample in the sterile container we provide." },
              { title: "On regular medication?", content: "Continue as usual unless your doctor has asked you to pause. Tell the phlebotomist what you take." },
            ]}
            itemClassName="border-b border-[#0a1a3a]/15"
            buttonClassName="py-5 text-left text-lg font-medium text-[#0a1a3a]"
            panelClassName="pb-5 text-[#0a1a3a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#0a1a3a]/10 bg-white px-5 py-10 font-plex-mono text-xs text-[#0a1a3a]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-plex-sans text-base font-semibold text-[#0a1a3a]">PathLab Diagnostics</p>
        <p>Central lab: Andheri East, Mumbai · 1800 210 4455 (toll-free)</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Clinic02() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Tests />
        <Packages />
        <Quality />
        <Journey />
        <Prep />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
