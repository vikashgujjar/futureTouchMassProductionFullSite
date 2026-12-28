import { Check, Droplets, Shield, Sparkles, Sun } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { BeforeAfter } from "@/templates/widgets";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Shine Lab Detailing — "Gloss Detailing": mirror black, chrome-blue glow, Syncopate + Outfit. */

const p = getPhotos("auto-workshop-03");
const links = [
  { label: "Results", href: "#results" },
  { label: "Packages", href: "#packages" },
  { label: "Process", href: "#process" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-[#050608]/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <a href="#top" className="font-syncopate text-sm font-bold tracking-[0.3em] text-white uppercase">
          Shine<span className="text-[#5fb4ff]">Lab</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-10 font-outfit text-sm text-white/60 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#5fb4ff]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#book" className="hidden rounded-full border border-[#5fb4ff]/50 px-5 py-2 font-outfit text-sm text-[#5fb4ff] shadow-[0_0_24px_rgba(95,180,255,0.25)] hover:bg-[#5fb4ff] hover:text-[#050608] md:inline-block">
          Book detail
        </a>
        <MobileMenu
          links={links}
          variant="fullscreen"
          buttonClassName="text-white"
          panelClassName="bg-[#050608] text-white"
          linkClassName="font-syncopate text-3xl uppercase tracking-widest"
        />
      </div>
    </header>
  );
}

function Hero() {
  /* An inspection tunnel: bars of light glide over the car and the headline mirrors in the floor. */
  return (
    <section id="top" className="relative overflow-clip bg-[#050608] text-white">
      <div className="relative min-h-svh">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-x-0 bottom-0 top-[22%] [mask-image:linear-gradient(transparent,#000_30%,#000_80%,transparent)]" className="object-[50%_60%]" />
        <div className="absolute inset-0 mix-blend-screen" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="absolute -top-1/4 left-0 h-[150%] w-10 animate-[light-tunnel_7s_linear_infinite] bg-[linear-gradient(90deg,transparent,#bfe0ff_45%,#fff_50%,#bfe0ff_55%,transparent)] opacity-60 blur-md md:w-24" style={{ animationDelay: `${i * -1.75}s` }} />
          ))}
        </div>
        <div className="relative mx-auto flex min-h-svh max-w-[1500px] flex-col justify-between px-5 pt-32 pb-24 text-center">
          <div>
            <p className="font-outfit text-sm tracking-[0.4em] text-[#8fcaff] uppercase">Paint correction · Ceramic · PPF</p>
            <h1 className="mt-6 font-syncopate text-[clamp(1.9rem,7.6vw,7.8rem)] leading-[0.98] font-bold tracking-[-0.05em] uppercase md:whitespace-nowrap">
              <SplitWords text="Better than" className="block" />
              <SplitWords text="the showroom." className="block" delay={0.15} />
            </h1>
            <p className="-mt-[0.1em] scale-y-[-1] font-syncopate text-[clamp(1.9rem,7.6vw,7.8rem)] leading-[0.98] font-bold tracking-[-0.05em] uppercase opacity-35 md:whitespace-nowrap blur-[2px] [mask-image:linear-gradient(transparent_35%,#000)]" aria-hidden>the showroom.</p>
          </div>
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-end md:justify-between md:text-left">
            <p className="max-w-md font-outfit text-lg text-white/85">Hyderabad&apos;s paint-correction studio. Multi-stage machine polishing, 9H ceramic coatings and self-healing paint protection film.</p>
            <a href="#book" className="fx-sheen rounded-full bg-[#5fb4ff] px-9 py-4 font-outfit font-semibold text-[#050608]">Reserve a bay</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section id="results" className="bg-[#050608] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-syncopate text-3xl font-bold uppercase">Drag to see the difference</h2>
          <p className="mt-4 font-outfit text-white/60">Two-stage correction removes 85–95% of swirls, holograms and oxidation before coating.</p>
          <ul className="mt-8 space-y-3 font-outfit">
            {["Paint depth measured panel by panel", "Iron & tar decontamination", "Clay bar & IPA wipe-down", "Gloss readings logged before/after"].map((x) => (
              <li key={x} className="flex items-center gap-3 text-white/80">
                <Check className="size-4 text-[#5fb4ff]" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </div>
        <BeforeAfter
          className="aspect-[16/10] rounded-3xl ring-1 ring-white/10 lg:col-span-8"
          before={<Photo photo={p.s.detailing} sizes="(min-width:1024px) 66vw, 100vw" frameClassName="h-full w-full" className="brightness-[0.6] contrast-75 saturate-[0.3] sepia-[0.25]" />}
          after={<Photo photo={p.s.detailing} sizes="(min-width:1024px) 66vw, 100vw" frameClassName="h-full w-full" className="contrast-110 saturate-125" />}
        />
      </div>
    </section>
  );
}

function Packages() {
  const k = [
    { icon: Sparkles, n: "Gloss Enhance", pr: "₹8,500", t: "1-day", f: ["Foam wash & decon", "Single-stage polish", "6-month sealant", "Interior vacuum & dress"] },
    { icon: Shield, n: "Ceramic 9H", pr: "₹32,000", t: "3-day", f: ["2-stage correction", "9H ceramic, 2 layers", "Wheels & glass coated", "3-year warranty"], hot: true },
    { icon: Sun, n: "PPF Full Body", pr: "₹1.6 L", t: "5-day", f: ["Self-healing TPU film", "Hydrophobic top coat", "Wrapped edges", "10-year warranty"] },
  ];
  return (
    <section id="packages" className="bg-[#0b0d11] px-5 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-syncopate text-3xl font-bold uppercase md:text-4xl">Packages</h2>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {k.map((x) => (
            <StaggerItem key={x.n} className={`relative rounded-3xl p-8 ${x.hot ? "bg-gradient-to-b from-[#5fb4ff]/25 to-transparent ring-1 ring-[#5fb4ff]/60 shadow-[0_0_60px_rgba(95,180,255,0.15)]" : "bg-white/[0.03] ring-1 ring-white/10"}`}>
              <x.icon className="size-7 text-[#5fb4ff]" aria-hidden />
              <h3 className="mt-6 font-syncopate text-lg font-bold uppercase">{x.n}</h3>
              <p className="mt-2 font-outfit text-sm text-white/50">{x.t} turnaround</p>
              <p className="mt-6 font-outfit text-5xl font-light">{x.pr}</p>
              <ul className="mt-6 space-y-3 font-outfit text-sm text-white/75">
                {x.f.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="size-4 text-[#5fb4ff]" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
              <a href="#book" className={`mt-8 block rounded-full py-3 text-center font-outfit text-sm ${x.hot ? "bg-[#5fb4ff] text-[#050608]" : "border border-white/20 hover:border-[#5fb4ff]"}`}>
                Reserve {x.n}
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { t: "Inspect", d: "Paint gauge and lighting inspection.", photo: p.gallery[0] },
    { t: "Decontaminate", d: "Snow foam, iron fallout, clay bar.", photo: p.s.oil },
    { t: "Correct", d: "Rotary and DA machine polishing.", photo: p.gallery[1] },
    { t: "Protect", d: "Ceramic or PPF in a dust-free bay.", photo: p.gallery[2] },
  ];
  return (
    <section id="process" className="overflow-clip bg-[#050608] py-24 text-white">
      <h2 className="px-5 text-center font-syncopate text-3xl font-bold uppercase md:text-6xl">Four passes to glass</h2>
      {/* the haze lifts step by step: each frame is sharper and glossier than the last */}
      <ol className="mt-14 grid gap-1 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.t} className="group relative h-[56vh] min-h-[380px] overflow-clip md:h-[78vh]">
            <Photo photo={s.photo} sizes="(min-width:768px) 25vw, 100vw" frameClassName="absolute inset-0" className={`transition duration-700 group-hover:scale-105 ${["blur-[3px] brightness-75 grayscale", "blur-[1.5px] brightness-90 grayscale-[0.6]", "grayscale-[0.2]", "contrast-110 saturate-125"][i]} group-hover:blur-none`} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-[#050608]/60" />
            <span className="text-outline absolute top-4 left-5 font-syncopate text-7xl font-bold text-[#8fcaff] md:text-8xl" aria-hidden>{i + 1}</span>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-syncopate text-xl font-bold uppercase">{s.t}</h3>
              <p className="mt-2 font-outfit text-white/85">{s.d}</p>
              <div className="mt-5 h-1 bg-white/20" aria-hidden><div className="fx-fill-x h-1 bg-[#5fb4ff]" style={{ width: `${(i + 1) * 25}%` }} /></div>
              <p className="mt-2 font-outfit text-xs text-[#8fcaff]">Gloss reading {[62, 74, 91, 98][i]} GU</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#0b0d11] px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-3xl ring-1 ring-white/10 md:grid-cols-2">
        <Photo photo={p.cta} sizes="(min-width:768px) 50vw, 100vw" frameClassName="min-h-[320px]" />
        <div className="p-8 md:p-10">
          <h2 className="flex items-center gap-3 font-syncopate text-2xl font-bold text-white uppercase">
            <Droplets className="size-6 text-[#5fb4ff]" aria-hidden /> Book a detail
          </h2>
          <ContactForm
            className="mt-8 font-outfit"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "car", label: "Car", type: "text", required: true, half: true },
              { name: "pkg", label: "Package", type: "select", options: ["Gloss Enhance", "Ceramic 9H", "PPF Full Body", "Not sure — advise me"], required: true, half: true },
            ]}
            labelClassName="text-xs tracking-widest text-white/50 uppercase"
            inputClassName="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-[#5fb4ff]"
            buttonClassName="w-full rounded-full bg-[#5fb4ff] py-4 font-semibold text-[#050608] shadow-[0_0_30px_rgba(95,180,255,0.4)]"
            submitLabel="Request slot"
            successTitle="You're on the list ✨"
            successMessage="We'll confirm your bay and drop-off time on WhatsApp."
          />
        </div>
      </div>
    </section>
  );
}

function Compare() {
  const rows = [
    ["Gloss boost", "Wax", "Sealant", "Ceramic"],
    ["Lasts", "4–6 weeks", "4–6 months", "2–5 years"],
    ["Water beading", "Good", "Very good", "Extreme"],
    ["Scratch resistance", "—", "Light", "9H hardness"],
    ["From", "₹1,499", "₹4,999", "₹18,999"],
  ];
  return (
    <section id="compare" className="bg-[#0b0d11] px-5 py-24 text-white">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-syncopate text-3xl font-bold uppercase">Wax vs sealant vs ceramic</h2>
        <Reveal className="mt-10 overflow-x-auto rounded-2xl border border-[#5fb4ff]/25 bg-white/[0.03] backdrop-blur">
          <table className="w-full min-w-[520px] font-outfit text-sm">
            <tbody>
              {rows.map((r, i) => (
                <tr key={r[0]} className={i === 0 ? "border-b border-[#5fb4ff]/25 text-xs tracking-widest text-[#5fb4ff] uppercase" : "border-b border-white/5 last:border-0"}>
                  {r.map((c, j) => (
                    <td key={j} className={`p-4 ${j === 0 ? "text-white/60" : ""} ${j === 3 && i > 0 ? "font-semibold text-[#5fb4ff]" : ""}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

function Aftercare() {
  return (
    <section id="aftercare" className="relative overflow-clip bg-[#0a1420] px-5 py-24 text-white md:py-32">
      {/* water beading on a coated panel */}
      <div className="absolute inset-0 opacity-70" aria-hidden>
        {[[6, 12, 46], [14, 62, 28], [22, 30, 18], [31, 78, 54], [44, 9, 22], [58, 84, 32], [69, 18, 60], [79, 58, 24], [88, 32, 40], [94, 76, 20], [51, 50, 14], [10, 88, 18]].map(([x, y, s], i) => (
          <span key={i} className="fx-bob absolute rounded-full bg-[radial-gradient(circle_at_32%_26%,#fff_0_7%,#8fcaff55_16%,#0a142000_58%,#cfe8ff80_96%)] shadow-[0_8px_14px_#000a]" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s * 0.94, ...vars({ "--fx-y": `${4 + (i % 4) * 5}px`, "--fx-t": `${4 + (i % 5)}s` }) }} />
        ))}
      </div>
      <div className="relative mx-auto max-w-3xl">
        <h2 className="text-center font-syncopate text-4xl font-bold uppercase md:text-6xl">Aftercare</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "When can I wash my car after a ceramic coat?", content: "Wait 7 days for the coating to fully cure. After that, use a pH-neutral shampoo and the two-bucket method." },
              { title: "Can I use an automatic car wash?", content: "Avoid brush washes; they cause swirls. Touchless washes are fine occasionally, but hand washing keeps the gloss longest." },
              { title: "Do you offer maintenance washes?", content: "Yes. Our monthly maintenance wash with a ceramic top-up spray is ₹1,299 and keeps your warranty active." },
            ]}
            itemClassName="mb-3 rounded-3xl border border-white/25 bg-[#0a1420]/75 px-6 backdrop-blur-md"
            buttonClassName="py-6 font-outfit text-lg"
            panelClassName="pb-6 font-outfit text-white/80"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#050608] px-5 py-12 font-outfit text-sm text-white/45">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center">
        <p className="font-syncopate text-2xl font-bold tracking-[0.3em] text-white uppercase">
          Shine<span className="text-[#5fb4ff]">Lab</span>
        </p>
        <p>Road No. 12, Banjara Hills, Hyderabad 500034 · <a href="tel:+919000111222" className="hover:text-white">90001 11222</a></p>
        <p>© 2026 Shine Lab Detailing Studio</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop03() {
  return (
    <div className="bg-[#050608]">
      <Header />
      <main>
        <Hero />
        <Results />
        <Packages />
        <Process />
        <Compare />
        <Aftercare />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
