import { Droplets, Sprout, Sun, Trees } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Verdant Landscapes — "Garden Editorial": cream paper, forest green, magazine spreads, drop caps, plate numbers. Fraunces + Instrument Sans. */

const p = getPhotos("home-service-04");

const beds = [[60, 210, 0], [130, 300, 1], [205, 180, 2], [280, 340, 0], [370, 240, 3], [450, 150, 1], [545, 290, 2], [640, 200, 0], [720, 130, 3], [810, 230, 1], [900, 330, 2], [985, 190, 3], [1070, 280, 0], [1160, 360, 1], [1250, 220, 2], [1335, 310, 3], [1400, 170, 0]];
const links = [
  { label: "Gardens", href: "#gardens" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Seasons", href: "#seasons" },
  { label: "Commission", href: "#commission" },
];

function Header() {
  return (
    <header className="bg-[#f3efe2] font-instrument-sans">
      <div className="mx-auto flex max-w-6xl items-end justify-between border-b border-[#1b2a1e]/20 px-5 pt-8 pb-4 md:px-10">
        <a href="#top" className="font-fraunces text-3xl text-[#1b2a1e] italic">Verdant</a>
        <p className="hidden font-instrument-sans text-[11px] tracking-[0.3em] text-[#1b2a1e]/60 uppercase md:block">Landscape design · Issue Nº 12 · Monsoon</p>
        <nav aria-label="Primary" className="hidden gap-6 text-sm text-[#1b2a1e]/75 md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#2f5d3a]">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#1b2a1e]" panelClassName="bg-[#f3efe2] text-[#1b2a1e]" linkClassName="font-fraunces text-5xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#dfe6cf]">
      <h1 className="mx-auto max-w-[92rem] px-5 pt-12 text-center font-fraunces text-[clamp(3.3rem,9.6vw,10rem)] leading-[0.86] font-light tracking-[-0.05em] text-[#1b2a1e] md:px-2 md:pt-16 md:whitespace-nowrap">Gardens that grow <em className="text-[#2f5d3a]">more <br className="max-md:hidden" />beautiful</em> with time.</h1>
      <div className="relative mt-10 md:-mt-6">
        <div className="relative z-0 mx-auto aspect-[3/4] w-[82%] max-w-[44rem] overflow-hidden rounded-t-full md:aspect-[5/6] md:w-[46%]">
          <Photo photo={p.hero} priority sizes="(min-width:768px) 44vw, 82vw" className="object-cover" frameClassName="absolute inset-0" />
        </div>
        {/* the border comes up as you arrive */}
        <svg viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[26rem] w-full md:h-[34rem]" aria-hidden>
          {beds.map(([x, h, k], i) => (
            <g key={x} className="fx-sway" style={{ ...vars({ "--fx-deg": `${1.2 + (i % 3) * 0.6}deg`, "--fx-t": `${4 + (i % 4) * 0.7}s`, "--fx-o": "50% 100%" }), transformBox: "fill-box" }}>
              <path pathLength={1} d={`M${x} 460C${x - 16} ${460 - h * 0.4} ${x + 14} ${460 - h * 0.7} ${x} ${460 - h}`} fill="none" stroke="#2f5d3a" strokeWidth="5" className="fx-draw-in" style={vars({ "--fx-d": `${0.3 + (i % 6) * 0.15}s`, "--fx-t": "1.8s" })} />
              <g transform={`translate(${x} ${460 - h * 0.45})`}><path d="M0 0C24-6 42-26 46-48 20-46 2-26 0 0ZM0 20C-24 14-42-6-46-28-20-26-2-6 0 20Z" fill="#3f7a4c" className="fx-pop" style={{ ...vars({ "--fx-d": `${1 + (i % 6) * 0.15}s` }), transformBox: "fill-box", transformOrigin: "50% 100%" }} /></g>
              <g transform={`translate(${x} ${460 - h})`}><g className="fx-pop" style={{ ...vars({ "--fx-d": `${1.7 + (i % 7) * 0.14}s` }), transformBox: "fill-box", transformOrigin: "center" }}><Bloom kind={k} /></g></g>
            </g>
          ))}
          <path d="M0 460V436Q360 418 720 434T1440 430V460Z" fill="#1b2a1e" />
        </svg>
      </div>
      <div className="relative z-10 bg-[#1b2a1e] px-5 py-4 font-instrument-sans text-sm text-[#f3efe2] md:px-10">
        <div className="mx-auto flex max-w-[92rem] flex-wrap justify-between gap-2"><span>Plate I — A meadow lawn, Lonavala, 2024</span><span>Photographed in the third year after planting</span></div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section id="philosophy" className="bg-[#f3efe2] px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 border-t border-[#1b2a1e]/20 pt-16 md:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <p className="font-instrument-sans text-[11px] tracking-[0.3em] text-[#2f5d3a] uppercase">Philosophy</p>
          <h2 className="mt-4 font-fraunces text-4xl text-[#1b2a1e]">Native first, thirsty last.</h2>
        </Reveal>
        <Reveal className="columns-1 gap-10 font-instrument-sans leading-relaxed text-[#1b2a1e]/75 md:columns-2">
          <p className="first-letter:float-left first-letter:mr-3 first-letter:font-fraunces first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-[#2f5d3a]">We design for the Deccan, not for a catalogue. That means native grasses that survive April, monsoon-fed rain gardens that slow the run-off, and trees chosen for the shade they&apos;ll cast in fifteen years.</p>
          <p className="mt-4">Every Verdant garden begins with a soil test and a sun study across four seasons. We plant fewer species, in bigger drifts, and we stay on for the first two years to tend what we&apos;ve planted.</p>
          <p className="mt-4">The result is a garden that asks for less water each year — and gives back more birds, more butterflies and more quiet.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Gardens() {
  const g = [
    [p.gallery[0], "II", "Stone path through a courtyard garden", "Baner, Pune"],
    [p.gallery[4], "III", "Pollinator border in full bloom", "Alibaug"],
    [p.gallery[2], "IV", "Brick walk under frangipani", "Koregaon Park"],
    [p.s.landscaping, "V", "Client walk-through, flowering week", "Panchgani"],
  ] as const;
  return (
    <section id="gardens" className="bg-[#1b2a1e] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex items-end justify-between border-b border-[#f3efe2]/20 pb-6">
          <h2 className="font-fraunces text-5xl text-[#f3efe2] italic">Selected gardens</h2>
          <p className="font-instrument-sans text-xs tracking-[0.3em] text-[#f3efe2]/50 uppercase">Plates II – V</p>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {g.map(([ph, n, t, loc], i) => (
            <Reveal key={n} delay={(i % 2) * 0.1} className={i % 2 ? "md:mt-24" : ""}>
              <div className={`relative overflow-hidden ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                <Photo photo={ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="mt-4 flex gap-4 font-instrument-sans">
                <span className="font-fraunces text-xl text-[#a7c4a0] italic">{n}</span>
                <div>
                  <p className="text-[#f3efe2]">{t}</p>
                  <p className="text-sm text-[#f3efe2]/50">{loc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Seasons() {
  const s = [
    [Sprout, "Spring · Feb – Apr", "Mulching, pruning of flowering shrubs, first irrigation checks.", "#cfe0a8"],
    [Droplets, "Monsoon · Jun – Sep", "Rain-garden maintenance, planting of saplings, drainage clearing.", "#8fc0b4"],
    [Sun, "Autumn · Oct – Nov", "Seed collection, re-shaping of grasses, compost turning.", "#eab36a"],
    [Trees, "Winter · Dec – Jan", "Tree surgery, lawn aeration and planning for the year ahead.", "#c9cfd6"],
  ] as const;
  return (
    <section id="seasons" className="overflow-clip bg-[#f3efe2] px-5 py-24 text-[#1b2a1e] md:px-10 md:py-32">
      <div className="mx-auto max-w-[92rem]">
        <div className="grid items-end gap-8 md:grid-cols-[1.5fr_1fr]">
          <h2 className="font-fraunces text-6xl leading-[0.9] font-light tracking-[-0.045em] md:text-9xl">A gardener for every season</h2>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[50%]"><Photo photo={p.tall} sizes="(min-width:768px) 36vw, 100vw" className="object-cover object-[50%_35%]" frameClassName="absolute inset-0" /></div>
        </div>
        {/* the year, sliding over itself */}
        <ol className="fx-stack mt-16" style={vars({ "--fx-top": "6.5rem", "--fx-step": "1.2rem" })}>
          {s.map(([Icon, t, d, c], i) => (
            <li key={t} style={vars({ "--i": i })}>
              <div className="relative grid min-h-[20rem] items-end gap-6 overflow-hidden rounded-[2.5rem] p-8 md:min-h-[26rem] md:grid-cols-[1.4fr_1fr] md:p-14" style={{ background: c }}>
                <Icon className="absolute top-6 right-8 size-32 stroke-[0.8] md:size-64" aria-hidden />
                <h3 className="font-fraunces text-5xl leading-[0.92] font-light tracking-[-0.04em] md:text-8xl">{t.split(" · ")[0]}<span className="mt-3 block font-instrument-sans text-xl tracking-normal md:text-2xl">{t.split(" · ")[1]}</span></h3>
                <p className="max-w-sm font-instrument-sans text-xl">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Commission() {
  return (
    <section id="commission" className="relative isolate overflow-hidden bg-[#2f5d3a] px-5 py-24 md:px-10">
      <Photo photo={p.cta} sizes="100vw" className="object-cover opacity-20" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl text-[#f3efe2] italic md:text-6xl">Commission a garden</h2>
          <p className="mt-5 font-instrument-sans text-[#f3efe2]/80">Design fees start at ₹45,000 for gardens up to 2,000 sq ft. We take on twelve new gardens each year.</p>
        </Reveal>
        <ContactForm
          className="bg-[#f3efe2] p-6 font-instrument-sans md:p-10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "location", label: "Garden location", type: "text", required: true, half: true },
            { name: "size", label: "Approx. size", type: "select", options: ["Balcony / terrace", "Under 2,000 sq ft", "2,000 – 10,000 sq ft", "Farmhouse / estate"], required: true, half: true },
            { name: "vision", label: "Tell us about the garden you imagine", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-[11px] tracking-[0.25em] text-[#1b2a1e]/60 uppercase"
          inputClassName="border-0 border-b border-[#1b2a1e]/30 bg-transparent px-0 py-3 text-[#1b2a1e] focus:border-[#2f5d3a]"
          buttonClassName="w-full bg-[#1b2a1e] py-4 text-xs tracking-[0.3em] text-[#f3efe2] uppercase hover:bg-[#2f5d3a]"
          submitLabel="Send enquiry"
          successClassName="text-[#1b2a1e]"
          successTitle="Thank you."
          successMessage="Our design team will write back within three working days."
        />
      </div>
    </section>
  );
}

function Plants() {
  const list = [
    ["Frangipani", "Plumeria rubra", "Fragrant, drought-tolerant shade for courtyards.", "#f0cf7a", 0],
    ["Curry leaf", "Murraya koenigii", "A kitchen-garden essential that loves the sun.", "#c4d59a", 3],
    ["Vetiver", "Chrysopogon zizanioides", "Deep roots that hold soil through the monsoon.", "#d8c4e6", 2],
    ["Jasmine", "Jasminum sambac", "Evening scent along walls and pergolas.", "#9fc7b4", 0],
  ] as const;
  return (
    <section id="plants" className="overflow-hidden bg-[#f3efe2] px-5 py-24 text-[#1b2a1e] md:px-10 md:py-32">
      <div className="mx-auto max-w-[92rem]">
        <h2 className="font-fraunces text-6xl leading-[0.9] font-light tracking-[-0.045em] md:text-9xl">Native plants we love</h2>
        {/* seed packets, ready to tear */}
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map(([n, latin, d, c, k], i) => (
            <li key={n} className={`transition duration-500 hover:-translate-y-4 hover:rotate-0 ${["-rotate-2 lg:mt-6", "rotate-1", "-rotate-1 lg:mt-10", "rotate-2 lg:mt-3"][i]}`}>
              <Reveal delay={i * 0.08}>
                <div className="relative bg-[#fffdf6] shadow-[0_30px_50px_-30px_#1b2a1e]">
                  <div className="h-7 border-b-2 border-dashed border-[#1b2a1e]/50" style={{ background: c }} aria-hidden />
                  <div className="relative h-64 overflow-hidden" style={{ background: c }}>
                    <svg viewBox="-110 -100 220 230" className="absolute inset-0 size-full" aria-hidden>
                      {[[0, 10, 1.5], [-62, 40, 1], [60, 46, 1.1]].map(([x, y, z]) => <g key={x}><path d={`M${x} ${y}Q${x * 0.4} 90 0 140`} stroke="#2f5d3a" strokeWidth="4" fill="none" /><g transform={`translate(${x} ${y}) scale(${z})`}><Bloom kind={k} /></g></g>)}
                      <path d="M0 110C24 104 46 84 50 62 22 64 2 84 0 110ZM0 124C-24 118-46 98-50 76-22 78-2 98 0 124Z" fill="#3f7a4c" />
                    </svg>
                  </div>
                  <div className="p-6">
                    <h3 className="font-fraunces text-4xl tracking-tight">{n}</h3>
                    <p className="font-fraunces text-lg text-[#2f5d3a] italic">{latin}</p>
                    <p className="mt-4 font-instrument-sans text-base">{d}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Care() {
  const c = [
    ["Fortnightly visit", "₹4,500 / month", "Pruning, weeding, feeding and pest checks."],
    ["Weekly visit", "₹7,800 / month", "Everything fortnightly, plus lawn mowing and seasonal planting."],
    ["Estate care", "On request", "A resident gardener and monthly visits from our designer."],
  ];
  return (
    <section id="garden-care" className="bg-[#1b2a1e] px-5 py-24 font-instrument-sans text-[#f3efe2] md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.3em] text-[#a7c4a0] uppercase">After the build</p>
        <h2 className="mt-4 font-fraunces text-4xl">Garden care plans</h2>
        <div className="mt-12 divide-y divide-[#f3efe2]/15 border-y border-[#f3efe2]/15">
          {c.map(([t, p, d], i) => (
            <Reveal key={t} variant="left" delay={i * 0.08} className="grid gap-2 py-7 md:grid-cols-[1fr_1fr_2fr]">
              <h3 className="font-fraunces text-2xl">{t}</h3>
              <p className="text-[#a7c4a0]">{p}</p>
              <p className="text-[#f3efe2]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bloom({ kind }: { kind: number }) {
  if (kind === 0) return <g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-17" rx="11" ry="18" fill="#fffaf0" stroke="#e9b44c" strokeWidth="1.5" transform={`rotate(${a})`} />)}<circle r="8" fill="#e9b44c" /></g>;
  if (kind === 1) return <g>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <ellipse key={a} cy="-20" rx="7" ry="18" fill="#c2436a" transform={`rotate(${a})`} />)}<circle r="11" fill="#4c1d2b" /></g>;
  if (kind === 2) return <g fill="#8a6fc0">{[0, 1, 2, 3, 4, 5, 6].map((k) => <ellipse key={k} cx={k % 2 ? 7 : -7} cy={k * 11 - 40} rx="9" ry="7" />)}</g>;
  return <g>{[-40, 0, 40].map((a) => <path key={a} d="M0 0C-13-14-11-36 0-46 11-36 13-14 0 0Z" fill="#e2703a" transform={`rotate(${a})`} />)}</g>;
}

function Footer() {
  return (
    <footer className="bg-[#1b2a1e] px-5 py-12 font-instrument-sans text-xs tracking-[0.2em] text-[#f3efe2]/50 uppercase md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-fraunces text-2xl tracking-normal text-[#f3efe2] normal-case italic">Verdant</p>
        <p>Studio: Aundh, Pune · studio@verdant.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function HomeService04() {
  return (
    <div className="bg-[#f3efe2]">
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Gardens />
        <Seasons />
        <Plants />
        <Care />
        <Commission />
      </main>
      <Footer />
    </div>
  );
}
