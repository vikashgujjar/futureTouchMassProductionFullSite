import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Rang Mahal Textiles — "Vibrant Bazaar": saffron, rani pink & teal colour blocks, Abril Fatface + Poppins. */

const p = getPhotos("boutique-10");
const links = [
  { label: "Weaves", href: "#weaves" },
  { label: "Weavers", href: "#weavers" },
  { label: "Bulk orders", href: "#bulk" },
];
const blocks = ["#ff9f1c", "#e6007e", "#0b5563", "#ffd23f"];

function Header() {
  return (
    <header className="sticky top-0 z-40 font-poppins">
      <div className="flex h-2" aria-hidden>
        {blocks.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}
      </div>
      <div className="bg-[#fff3e0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-abril text-3xl text-[#e6007e]">Rang Mahal</a>
          <nav aria-label="Primary" className="hidden gap-8 text-sm font-semibold text-[#0b5563] md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#e6007e]">{l.label}</a>
            ))}
          </nav>
          <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0b5563]" panelClassName="bg-[#0b5563] text-white" linkClassName="font-abril text-3xl" />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  /* Bolts of cloth drop from the ceiling and billow. */
  const b = ["#e6007e", "#ff9f1c", "#0b5563", "#ffd23f", "#e6007e", "#1b8a5a", "#ff9f1c", "#4b1d7a"];
  const w = ["radial-gradient(#fff 0 3px,transparent 4px) 0 0/22px 22px", "repeating-linear-gradient(0deg,#fff6 0 3px,transparent 3px 20px)", "repeating-conic-gradient(from 45deg,#fff3 0 25%,transparent 0 50%) 0 0/40px 40px", "repeating-linear-gradient(45deg,#e6007e 0 6px,transparent 6px 24px)"];
  return (
    <section id="top" className="relative overflow-clip bg-[#fff3e0] text-[#0b0b0b]">
      <div className="relative flex min-h-[92svh] flex-col">
        <div className="absolute inset-x-0 top-0 flex h-[78%]" aria-hidden>
          {b.map((c, i) => (
            <span key={i} className={`relative flex-1 origin-top animate-[unroll_1.6s_cubic-bezier(.2,.8,.2,1)_both] ${i > 4 ? "max-md:hidden" : ""}`} style={{ height: `${[92, 70, 100, 62, 84, 100, 66, 90][i]}%`, animationDelay: `${i * 0.1}s` }}>
              <span className="fx-sway absolute inset-0 rounded-b-md" style={{ background: `linear-gradient(90deg,#0005,transparent 22%,#fff3 38%,transparent 56%,#0004), ${w[i % 4]}, ${c}`, ...vars({ "--fx-deg": "1.2deg", "--fx-t": `${4 + (i % 3)}s`, "--fx-o": "50% 0%" }) }} />
            </span>
          ))}
        </div>
        <div className="relative mx-auto mt-auto grid w-full max-w-[1500px] items-end gap-6 px-5 pt-[34vh] pb-24 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative bg-[#fff3e0] p-6 shadow-[14px_14px_0_#0b5563] md:p-10">
            <p className="font-poppins font-semibold">Handloom · Since 1958 · Ahmedabad</p>
            <h1 className="mt-3 font-abril text-[clamp(3.4rem,9.4vw,9.4rem)] leading-[0.82] tracking-[-0.045em]">A riot of <span className="text-[#e6007e]">colour,</span> woven by hand.</h1>
            <p className="mt-6 max-w-lg font-poppins text-lg">Ikat, ajrakh, bandhani, kalamkari and khadi — over 4,000 bolts by the metre, straight from the looms of Gujarat, Telangana and Andhra.</p>
            <div className="mt-6 flex flex-wrap gap-3 font-poppins font-semibold">
              <a href="#weaves" className="bg-[#e6007e] px-7 py-4 text-white transition hover:bg-[#0b5563]">Explore weaves</a>
              <a href="#bulk" className="border-2 border-[#0b5563] px-7 py-4 text-[#0b5563] transition hover:bg-[#0b5563] hover:text-white">Bulk &amp; designers</a>
            </div>
          </div>
          <div className="relative"><Photo photo={p.hero} priority sizes="(min-width:1024px) 38vw, 100vw" frameClassName="aspect-[4/5] border-[10px] border-[#ffd23f]" /><p className="absolute -bottom-6 -left-4 -rotate-3 bg-[#e6007e] px-5 py-3 font-abril text-3xl text-white">4,000+ bolts in stock</p></div>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <Marquee className="bg-[#ff9f1c] py-4 font-abril text-4xl text-[#0b5563]" speed={35}>
      {["Ikat", "Ajrakh", "Bandhani", "Kalamkari", "Khadi", "Patola", "Jamdani", "Leheriya"].map((t, i) => (
        <span key={t} className="mx-8" style={{ color: i % 2 ? "#e6007e" : "#0b5563" }}>{t} ✺</span>
      ))}
    </Marquee>
  );
}

function Weaves() {
  const w = [
    { t: "Ikat", r: "Pochampally, Telangana", pr: "₹680/m", photo: p.gallery[4] },
    { t: "Ajrakh", r: "Kutch, Gujarat", pr: "₹540/m", photo: p.gallery[5] },
    { t: "Bandhani", r: "Jamnagar, Gujarat", pr: "₹420/m", photo: p.s.ethnic },
    { t: "Khadi", r: "Ponduru, Andhra", pr: "₹380/m", photo: p.gallery[2] },
    { t: "Patola", r: "Rajkot, Gujarat", pr: "₹2,400/m", photo: p.s.bridal },
    { t: "Ready sarees", r: "All regions", pr: "from ₹2,900", photo: p.tall },
  ];
  return (
    <section id="weaves" className="fx-rail bg-[#0b5563] text-white" style={vars({ "--fx-len": "340vh" })}>
      <div className="fx-rail-pin flex flex-col py-14 md:justify-start md:pt-28">
        {/* lengths of cloth pegged along a rail */}
        <div className="fx-rail-track items-start gap-5 px-5 md:gap-10 md:px-10" tabIndex={0} aria-label="Weaves, scroll sideways">
          <h2 className="w-[60vw] shrink-0 self-center font-abril text-7xl leading-[0.84] tracking-[-0.04em] md:w-[26vw] md:text-9xl">The <span className="text-[#ffd23f]">weaves</span></h2>
          {w.map((x, i) => (
            <article key={x.t} className="relative w-[70vw] shrink-0 pt-6 md:w-[23rem]">
              <span className="absolute -inset-x-10 top-6 h-3 bg-[linear-gradient(#e7b57a,#8a5a2b)]" aria-hidden />
              <div className="fx-sway relative" style={vars({ "--fx-deg": "1.3deg", "--fx-t": `${4 + (i % 3) * 0.7}s`, "--fx-o": "50% 0%" })}>
                <Photo photo={x.photo} sizes="(min-width:768px) 23rem, 70vw" frameClassName={i % 2 ? "h-[42vh]" : "h-[52vh]"} />
                <div className="h-6 bg-[repeating-linear-gradient(90deg,var(--c)_0_3px,transparent_3px_9px)]" style={vars({ "--c": blocks[i % 4] })} aria-hidden />
              </div>
              <h3 className="mt-3 font-abril text-5xl">{x.t}</h3>
              <p className="font-poppins">{x.r} · <strong className="text-[#ffd23f]">{x.pr}</strong></p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Weavers() {
  return (
    <section id="weavers" className="bg-[#0b5563] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          <Reveal variant="clip" className="col-span-2">
            <Photo photo={p.gallery[3]} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[16/9]" />
          </Reveal>
          <Reveal variant="clip" delay={0.1}><Photo photo={p.gallery[0]} sizes="25vw" frameClassName="aspect-square" /></Reveal>
          <div className="flex flex-col justify-center bg-[#ffd23f] p-6 text-[#0b5563]">
            <p className="font-abril text-5xl">312</p>
            <p className="font-poppins text-sm font-semibold">weaver families we buy from directly</p>
          </div>
        </div>
        <div>
          <h2 className="font-abril text-5xl">Meet the hands behind the cloth</h2>
          <p className="mt-6 font-poppins leading-relaxed text-white/80">Founded by Hiralal Patel in Manek Chowk in 1958, Rang Mahal still buys every bolt directly from weaving clusters. Each tag names the village, the weaver and the days it took on the loom.</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 font-poppins text-sm font-semibold">
            {["Every bolt tagged to its village", "Natural & AZO-free dyes", "No power-loom copies", "Direct-to-weaver payment"].map((x, i) => (
              <li key={x} className="px-4 py-3 text-[#0b5563]" style={{ background: i % 2 ? "#ffd23f" : "#fff3e0" }}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Bulk() {
  return (
    <section id="bulk" className="bg-[#ffd23f] px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-abril text-5xl text-[#0b5563]">Designers & bulk buyers</h2>
          <p className="mt-4 font-poppins text-[#0b5563]/80">Swatch books couriered in 48 hours. Trade pricing from 50 metres. Custom colourways from 200 metres.</p>
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="mt-8 aspect-[16/10]" />
        </div>
        <ContactForm
          className="bg-white p-8 font-poppins"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "company", label: "Label / company", type: "text", half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "weave", label: "Weave", type: "select", options: ["Ikat", "Ajrakh", "Bandhani", "Khadi", "Patola", "Mixed"], required: true, half: true },
            { name: "metres", label: "Quantity (metres)", type: "number", required: true, half: true },
            { name: "notes", label: "Colours / notes", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#0b5563]"
          inputClassName="border-2 border-[#0b5563]/20 px-4 py-3 text-[#0b5563] focus:border-[#e6007e]"
          buttonClassName="w-full bg-[#e6007e] py-4 font-semibold text-white hover:bg-[#0b5563]"
          submitLabel="Request swatch book"
          successTitle="Swatches on the way!"
          successMessage="Our trade desk will confirm courier details within a day."
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["Spin", "Cotton and silk yarn hand-spun on the charkha.", "#ff9f1c", "#0b0b0b"],
    ["Dye", "Natural dyes: indigo, madder, turmeric and pomegranate.", "#e6007e", "#fff"],
    ["Weave", "Pit looms in Kutch, Rajkot and Pochampally.", "#0b5563", "#fff"],
    ["Finish", "Washed, sun-dried and checked metre by metre.", "#ffd23f", "#0b0b0b"],
  ];
  return (
    <section id="process" className="overflow-clip bg-[#fff3e0] py-24 font-poppins">
      <h2 className="px-5 font-abril text-7xl leading-[0.84] tracking-[-0.04em] text-[#0b5563] md:px-10 md:text-[11vw]">From yarn to bolt</h2>
      {/* one cloth, unrolled across the page four times */}
      <ol className="mt-12 space-y-3">
        {s.map(([t, d, c, fg], i) => (
          <li key={t} className="fx-wipe-x relative" style={{ background: `linear-gradient(180deg,#fff3,transparent 18%,transparent 80%,#0003), ${c}`, color: fg, marginRight: `${[22, 14, 7, 0][i]}%` }}>
            <div className="flex flex-col gap-2 px-5 py-7 md:flex-row md:items-center md:gap-12 md:px-10 md:py-8">
              <h3 className="font-abril text-6xl leading-none tracking-[-0.04em] md:text-[8vw]">{t}</h3>
              <p className="max-w-sm text-lg md:pr-16">{d}</p>
            </div>
            <span className="absolute inset-y-[-6px] right-0 w-9 rounded-full" style={{ background: `linear-gradient(90deg,#0004,#fff4 40%,#0005), ${c}` }} aria-hidden />
          </li>
        ))}
      </ol>
    </section>
  );
}

function Prices() {
  const t = [
    ["10–49 m", "List price"],
    ["50–199 m", "12% off"],
    ["200–499 m", "20% off"],
    ["500 m +", "Quoted per order"],
  ];
  return (
    <section id="trade-prices" className="bg-[#0b5563] px-5 py-24 font-poppins text-white">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-abril text-6xl">Trade pricing</h2>
          <p className="mt-4 max-w-md text-white/75">For boutiques, designers and interior studios. Mix weaves within one order; the discount applies to the total metres.</p>
        </div>
        <div className="overflow-hidden rounded-3xl border-2 border-[#ffd23f]">
          {t.map(([q, d], i) => (
            <Reveal key={q} variant="right" delay={i * 0.07} className={`flex justify-between px-6 py-5 ${i % 2 ? "bg-white/5" : ""}`}>
              <span className="font-semibold">{q}</span>
              <span className="text-[#ffd23f]">{d}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#fff3e0] px-5 py-24 font-poppins">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-abril text-6xl text-[#e6007e]">Good to know</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Can I order swatches first?", content: "Yes. A swatch card of up to 12 weaves costs ₹600, refunded on your first bulk order." },
              { title: "How long does a bulk order take?", content: "In-stock weaves ship in 5 days. Custom colours take 4–6 weeks on the loom." },
              { title: "Will colours match between batches?", content: "Natural dyes vary slightly. Order everything you need in one batch for a perfect match." },
            ]}
            itemClassName="mb-3 rounded-2xl border-2 border-[#0b5563] bg-white"
            buttonClassName="px-6 py-4 font-semibold text-[#0b5563]"
            panelClassName="px-6 pb-5 text-[#0b5563]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b5563] font-poppins text-sm text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-12 md:flex-row md:items-center">
        <p className="font-abril text-4xl text-[#ffd23f]">Rang Mahal</p>
        <p>Manek Chowk, Old City, Ahmedabad 380001</p>
        <a href="tel:+917922143958" className="hover:text-white">079 2214 3958</a>
        <p>© 2026 Rang Mahal Textiles</p>
      </div>
      <div className="flex h-3" aria-hidden>
        {blocks.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}
      </div>
    </footer>
  );
}

export default function Boutique10() {
  return (
    <div className="bg-[#fff3e0]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Weaves />
        <Weavers />
        <Process />
        <Prices />
        <Faq />
        <Bulk />
      </main>
      <Footer />
    </div>
  );
}
