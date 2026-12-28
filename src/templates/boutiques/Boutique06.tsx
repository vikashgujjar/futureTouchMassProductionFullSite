import { Ruler, Scissors, Shirt, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Marquee } from "@/components/animations/Marquee";
import { vars } from "@/lib/utils";
/* Monochrome Men — "Tailored Menswear": charcoal & camel, Gloock + Inter Tight, made-to-measure process. */

const p = getPhotos("boutique-06");
const links = [
  { label: "Suiting", href: "#suiting" },
  { label: "Made to measure", href: "#mtm" },
  { label: "Fabrics", href: "#fabrics" },
  { label: "Book a fitting", href: "#fitting" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#c19a6b]/25 bg-[#1b1b1d]/95 font-inter-tight backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-gloock text-2xl text-[#f2efe9]">Monochrome<span className="text-[#c19a6b]">.</span></a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#f2efe9]/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c19a6b]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#f2efe9]" panelClassName="bg-[#1b1b1d] text-[#f2efe9]" linkClassName="font-gloock text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  /* On the cutting table: chalk lines and a running tape measure over the finished suit. */
  return (
    <section id="top" className="relative overflow-clip bg-[#1b1b1d] text-[#f2efe9]">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_46px,#ffffff0e_46px_47px)]" aria-hidden />
      <div className="relative mx-auto grid max-w-[1600px] lg:min-h-[88svh] lg:grid-cols-[1.25fr_1fr]">
        <div className="relative z-10 flex flex-col justify-center px-5 pt-14 pb-8 md:px-10">
          <p className="font-inter-tight text-sm tracking-[0.2em] text-[#d9b283] uppercase">Tailors since 1986 · Mumbai</p>
          <h1 className="mt-5 font-gloock text-[clamp(3.8rem,11.4vw,11.6rem)] leading-[0.84] tracking-[-0.05em] lg:-mr-[16vw]">
            <SplitWords text="Cut for you." className="block" />
            <span className="mt-4 block text-[0.5em] leading-[0.95] tracking-[-0.03em] text-[#d9b283] italic">Not for a size chart.</span>
          </h1>
          <p className="mt-7 max-w-md font-inter-tight text-lg text-[#f2efe9]/85">Made-to-measure suits, shirts and bandhgalas — 28 measurements, two fittings, Italian and English cloth.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-inter-tight text-sm">
            <a href="#fitting" className="bg-[#c19a6b] px-7 py-4 font-semibold text-[#1b1b1d] transition hover:bg-[#f2efe9]">Book a fitting</a>
            <a href="#mtm" className="border border-[#f2efe9]/45 px-7 py-4 transition hover:border-[#c19a6b]">How it works</a>
          </div>
        </div>
        <div className="relative min-h-[70vh]">
          <Photo photo={p.tall} priority sizes="(min-width:1024px) 46vw, 100vw" frameClassName="absolute inset-0" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#1b1b1d,transparent_28%)] max-lg:hidden" />
          <svg viewBox="0 0 500 700" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="9 7" aria-hidden>
            {["M110 210C180 180 320 180 390 210", "M250 190V690", "M120 215C90 330 90 480 110 600", "M385 215C415 330 415 480 392 600", "M150 420H350"].map((d) => (<path key={d} d={d} vectorEffect="non-scaling-stroke" strokeOpacity="0.8" />))}
          </svg>
          {[["28 cm", "left-[46%] top-[40%]"], ["104 cm", "left-[43%] top-[57%]"], ["64 cm", "right-[8%] top-[46%]"]].map(([t, c], i) => (<span key={t} className={`fx-pop absolute bg-[#f2efe9] px-2 py-1 font-inter-tight text-xs font-semibold text-[#1b1b1d] ${c}`} style={vars({ "--fx-d": `${0.9 + i * 0.25}s` })} aria-hidden>{t}</span>))}
        </div>
      </div>
      {/* tape measure */}
      <div className="relative h-14 overflow-hidden border-y border-[#8a6a1c] bg-[#f0c64b]" aria-hidden>
        <Marquee speed={60} className="h-full">
          {Array.from({ length: 40 }).map((_, i) => (<span key={i} className="relative block h-14 w-20 shrink-0 bg-[repeating-linear-gradient(90deg,#1b1b1d_0_1.5px,transparent_1.5px_8px)] bg-[length:100%_14px] bg-no-repeat"><span className="absolute top-0 left-0 h-9 w-0.5 bg-[#1b1b1d]" /><span className="absolute top-4 left-2 font-inter-tight text-xl font-bold text-[#1b1b1d]">{i + 1}</span></span>))}
        </Marquee>
      </div>
    </section>
  );
}

function Suiting() {
  const s = [
    { t: "Two-piece suit", pr: "from ₹48,000", photo: p.s.menswear },
    { t: "Bandhgala", pr: "from ₹38,000", photo: p.gallery[4] },
    { t: "Overshirt & jacket", pr: "from ₹18,500", photo: p.gallery[2] },
    { t: "Dress shoes", pr: "from ₹14,000", photo: p.gallery[5] },
  ];
  return (
    <section id="suiting" className="bg-[#f2efe9] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between">
          <h2 className="font-gloock text-5xl text-[#1b1b1d]">The wardrobe</h2>
          <p className="hidden font-inter-tight text-sm text-[#1b1b1d]/55 md:block">All made to measure in 3–4 weeks</p>
        </div>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map((x) => (
            <StaggerItem key={x.t} className="group">
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[3/4]" className="grayscale-[0.4] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
              <div className="mt-4 flex items-baseline justify-between border-t border-[#1b1b1d] pt-3">
                <h3 className="font-gloock text-xl text-[#1b1b1d]">{x.t}</h3>
                <p className="font-inter-tight text-sm text-[#1b1b1d]/60">{x.pr}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Mtm() {
  const steps = [
    { icon: Ruler, t: "Measure", d: "28 measurements and posture notes, at our store or your office." },
    { icon: Shirt, t: "Choose", d: "Cloth, lining, lapel, buttons, monogram. 400+ swatches." },
    { icon: Scissors, t: "Cut & baste", d: "Your own paper pattern, hand-cut and basted for the first fitting." },
    { icon: Truck, t: "Final fit", d: "Second fitting, final pressing and delivery in 3–4 weeks." },
  ];
  return (
    <section id="mtm" className="bg-[#1b1b1d] px-5 py-24 text-[#f2efe9]">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-gloock text-5xl">Made to measure, in four steps of patience.</h2>
          <div className="mt-10 grid grid-cols-2 gap-3">
            <Reveal variant="clip"><Photo photo={p.gallery[0]} sizes="20vw" frameClassName="aspect-square" /></Reveal>
            <Reveal variant="clip" delay={0.1}><Photo photo={p.gallery[3]} sizes="20vw" frameClassName="aspect-square" /></Reveal>
          </div>
        </div>
        <ol className="grid gap-px bg-[#c19a6b]/25 sm:grid-cols-2 lg:col-span-7">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.08} className="bg-[#1b1b1d] p-8">
              <p className="font-gloock text-6xl text-[#c19a6b]/40">0{i + 1}</p>
              <s.icon className="mt-4 size-6 text-[#c19a6b]" aria-hidden />
              <h3 className="mt-3 font-gloock text-2xl">{s.t}</h3>
              <p className="mt-2 font-inter-tight text-sm text-[#f2efe9]/60">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Fabrics() {
  const f = [
    ["Biella mill", "Super 130s wool", "Italy", "#3a3d44", "repeating-linear-gradient(135deg,#fff1 0 2px,transparent 2px 5px)"],
    ["Huddersfield mill", "Open-weave travel cloth", "England", "#5b4a3a", "repeating-linear-gradient(90deg,#fff2 0 1px,transparent 1px 26px),repeating-linear-gradient(0deg,#fff2 0 1px,transparent 1px 26px)"],
    ["Prato mill", "Tasmanian wool", "Italy", "#28303d", "repeating-linear-gradient(90deg,#fff3 0 1px,transparent 1px 18px)"],
    ["Indian mill", "Linen-wool", "India", "#8a6f50", "repeating-linear-gradient(0deg,#0002 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,#0002 0 1px,transparent 1px 4px)"],
    ["Yorkshire mill", "Year-round twill", "England", "#1f1f22", "repeating-linear-gradient(45deg,#fff2 0 2px,transparent 2px 8px),repeating-linear-gradient(-45deg,#fff1 0 2px,transparent 2px 8px)"],
  ];
  return (
    <section id="fabrics" className="bg-[#f2efe9] pt-24 text-[#f2efe9]">
      <h2 className="px-5 pb-12 font-gloock text-6xl tracking-[-0.045em] text-[#1b1b1d] md:px-10 md:text-9xl">The cloth room</h2>
      {/* bolts on the shelf: pull one out */}
      <ul className="fx-panels flex h-[120vh] flex-col md:h-[72vh] md:flex-row" style={vars({ "--fx-open": 3 })}>
        {f.map(([mill, cloth, origin, c, weave]) => (
          <li key={mill} tabIndex={0} className="relative overflow-hidden shadow-[inset_18px_0_30px_-14px_#0009]" style={{ backgroundColor: c, backgroundImage: weave }}>
            <div className="flex h-full flex-col justify-between p-6 md:p-8">
              <p className="fx-open font-inter-tight text-lg">{cloth}<br />{origin}</p>
              <h3 className="font-gloock text-3xl leading-none md:text-4xl md:whitespace-nowrap md:[writing-mode:vertical-rl]">{mill}</h3>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Fitting() {
  return (
    <section id="fitting" className="grid bg-[#1b1b1d] text-[#f2efe9] lg:grid-cols-2">
      <Photo photo={p.gallery[1]} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="min-h-[420px]" />
      <div className="px-5 py-16 md:px-14">
        <h2 className="font-gloock text-5xl">Book a fitting</h2>
        <p className="mt-3 font-inter-tight text-[#f2efe9]/60">Store, office or home visit across Mumbai.</p>
        <ContactForm
          className="mt-8 font-inter-tight"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "garment", label: "Garment", type: "select", options: ["Suit", "Bandhgala", "Shirts", "Wedding wardrobe", "Alterations"], required: true, half: true },
            { name: "where", label: "Where", type: "select", options: ["Colaba store", "My office", "My home"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true },
          ]}
          labelClassName="text-xs tracking-[0.25em] text-[#f2efe9]/50 uppercase"
          inputClassName="border-0 border-b border-[#f2efe9]/25 bg-transparent px-0 py-3 text-[#f2efe9] focus:border-[#c19a6b]"
          buttonClassName="bg-[#c19a6b] px-10 py-4 text-sm font-semibold text-[#1b1b1d] hover:bg-[#f2efe9]"
          submitLabel="Request fitting"
          successTitle="Appointment noted."
          successMessage="Your tailor will call to confirm the time and address."
        />
      </div>
    </section>
  );
}

function Guide() {
  const g = [
    ["Shoulders", "The seam should sit where your shoulder ends, with no dimple below it.", "M150 118h120"],
    ["Sleeve", "Show a quarter to half an inch of shirt cuff when your arms hang.", ""],
    ["Jacket length", "Covers the seat of your trousers, ending around the knuckles.", ""],
    ["Trouser break", "A slight or no break for a clean line; more for a classic look.", ""],
  ];
  return (
    <section id="fit-guide" className="overflow-clip bg-[#c19a6b] px-5 py-24 font-inter-tight text-[#1b1b1d] md:px-10">
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <h2 className="font-gloock text-6xl leading-[0.9] tracking-[-0.045em] md:text-8xl">How a suit should fit</h2>
          <ol className="mt-10">
            {g.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[4rem_1fr] border-t border-[#1b1b1d]/40 py-5">
                <span className="grid size-10 place-items-center rounded-full bg-[#1b1b1d] font-gloock text-lg text-[#f2efe9]">{i + 1}</span>
                <div><h3 className="font-gloock text-3xl">{t}</h3><p className="mt-1 text-lg">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
        {/* the paper pattern, drawn as you scroll, with the four checks marked */}
        <svg viewBox="0 0 420 640" className="mx-auto max-h-[88vh] w-full" fill="none" stroke="#1b1b1d" strokeWidth="2.5" strokeLinejoin="round" role="img" aria-label="Suit pattern with shoulders, sleeve, jacket length and trouser break marked">
          <g fill="#f2efe9">
            <path d="M162 70 210 96l48-26 62 26 14 60-6 172H92l-6-172 14-60Z" />
            <path d="M86 122 58 190 44 316l38 6 16-120Z" /><path d="M334 122l28 68 14 126-38 6-16-120Z" />
            <path d="M104 336h212l10 268h-92l-24-190-24 190H94Z" />
          </g>
          <g className="fx-draw" >
            <path className="fx-draw" pathLength={1} d="M162 70 210 230l48-160M210 230V328M162 70l-22 60 34 14-10 20 46 66M258 70l22 60-34 14 10 20-46 66" />
          </g>
          <path d="M122 250h44M254 250h44M232 168h30" />
          <g strokeDasharray="6 5" strokeWidth="1.5"><path d="M92 108 60 250M328 108l32 142M150 340l-10 262M270 340l10 262" /></g>
          {[[322, 98, 1], [58, 312, 2], [328, 328, 3], [142, 596, 4]].map(([x, y, n]) => (<g key={n}><circle className="fx-pulse" cx={x} cy={y} r="18" stroke="#a02f1e" /><circle cx={x} cy={y} r="16" fill="#1b1b1d" stroke="none" /><text x={x} y={y + 6} textAnchor="middle" fontSize="17" fill="#f2efe9" stroke="none" className="font-gloock">{n}</text></g>))}
        </svg>
      </div>
    </section>
  );
}

function Clients() {
  const q = [
    ["Three suits in, and they still remember I stand with one shoulder lower. That's what tailoring means.", "Karthik, Bengaluru"],
    ["My wedding bandhgala was finished in five weeks and fit perfectly at the last fitting.", "Nikhil, Mumbai"],
  ];
  return (
    <section id="clients" className="bg-[#1b1b1d] px-5 py-24 font-inter-tight text-[#f2efe9]">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
        {q.map(([t, n], i) => (
          <Reveal key={n} variant="fade" delay={i * 0.12}>
            <p className="font-gloock text-3xl leading-snug">&ldquo;{t}&rdquo;</p>
            <p className="mt-6 text-sm tracking-widest text-[#c19a6b] uppercase">{n}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#c19a6b]/25 bg-[#141416] px-5 py-12 font-inter-tight text-sm text-[#f2efe9]/55">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-gloock text-2xl text-[#f2efe9]">Monochrome<span className="text-[#c19a6b]">.</span></p>
        <p>4 Mereweather Road, Colaba, Mumbai 400001</p>
        <a href="tel:+912222875500" className="hover:text-[#c19a6b]">022 2287 5500</a>
        <p>© 2026 Monochrome Men</p>
      </div>
    </footer>
  );
}

export default function Boutique06() {
  return (
    <div className="bg-[#1b1b1d]">
      <Header />
      <main>
        <Hero />
        <Suiting />
        <Mtm />
        <Fabrics />
        <Guide />
        <Clients />
        <Fitting />
      </main>
      <Footer />
    </div>
  );
}
