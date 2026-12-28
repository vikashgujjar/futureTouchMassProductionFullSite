import { Palette, Sparkles, SprayCan } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Kolor Kustoms — "Spray Booth Colour": near-black, magenta/cyan clashes, paint-chip gallery. */

const p = getPhotos("auto-workshop-08");
const links = [
  { label: "Colours", href: "#chips" },
  { label: "Builds", href: "#builds" },
  { label: "Services", href: "#services" },
  { label: "Quote", href: "#quote" },
];
const chips = [
  { n: "Hot Magenta", c: "#ff2e93", code: "KK-101" },
  { n: "Cyber Cyan", c: "#00e5ff", code: "KK-114" },
  { n: "Acid Lime", c: "#c6ff00", code: "KK-122" },
  { n: "Sunset Orange", c: "#ff6b1a", code: "KK-137" },
  { n: "Ultra Violet", c: "#7b2cff", code: "KK-145" },
  { n: "Candy Apple", c: "#d3002c", code: "KK-150" },
  { n: "Midnight Pearl", c: "#1c2541", code: "KK-163" },
  { n: "Battleship Grey", c: "#8a8d8f", code: "KK-171" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#111014]/90 font-bricolage backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="text-2xl font-extrabold tracking-tight">
          <span className="text-[#ff2e93]">Kolor</span>
          <span className="text-[#00e5ff]">Kustoms</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-2 md:flex">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm font-semibold text-[#f6f1ff] transition hover:bg-[var(--h)] hover:text-[#111014]" style={{ ["--h" as string]: chips[i].c }}>
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f6f1ff]" panelClassName="bg-gradient-to-br from-[#ff2e93] to-[#7b2cff] text-white" linkClassName="font-bricolage text-5xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  /* Pick a can: the whole hero, including the car, is resprayed (blend mode + CSS :has). */
  const cans = [
    ["Hot Magenta", "#ff2e93"], ["Cyber Cyan", "#00b8d9"], ["Acid Lime", "#9bd600"], ["Sunset Orange", "#ff6b1a"], ["Ultra Violet", "#7b2cff"],
  ];
  return (
    <section
      id="top"
      className="relative overflow-clip bg-[var(--coat)] font-bricolage text-white transition-colors duration-700 [--coat:#ff2e93] has-[#can-1:checked]:[--coat:#00b8d9] has-[#can-2:checked]:[--coat:#9bd600] has-[#can-3:checked]:[--coat:#ff6b1a] has-[#can-4:checked]:[--coat:#7b2cff]"
    >
      <div className="absolute inset-0 isolate">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="contrast-125 grayscale" />
        <div className="absolute inset-0 bg-[var(--coat)] mix-blend-color transition-colors duration-700" />
        <div className="absolute inset-0 bg-[var(--coat)] mix-blend-multiply transition-colors duration-700" />
      </div>
      <div className="relative mx-auto flex min-h-[92svh] max-w-[1500px] flex-col justify-between px-5 pt-8 pb-28">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <p className="max-w-sm text-lg font-medium">Custom respray, candy &amp; chameleon finishes, satin wraps and full body restorations from Delhi&apos;s most colourful booth.</p>
          <fieldset className="flex items-end gap-3">
            <legend className="mb-3 w-full text-sm font-bold">Shake a can. Spray the page.</legend>
            {cans.map(([n, c], i) => (
              <label key={n} className="group cursor-pointer" title={n}>
                <input type="radio" name="can" id={`can-${i}`} defaultChecked={i === 0} className="peer sr-only" />
                <span className="sr-only">{n}</span>
                <span className="block w-10 transition duration-300 group-hover:-translate-y-2 group-hover:rotate-6 peer-checked:-translate-y-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 md:w-12" aria-hidden>
                  <span className="mx-auto block h-3 w-4 rounded-t bg-white" /><span className="mx-auto block h-3 w-8 rounded-t-lg bg-[#c9c9d4]" />
                  <span className="block h-20 rounded-md border-2 border-white shadow-xl md:h-24" style={{ background: `linear-gradient(90deg, #0004, transparent 30%, #fff8 45%, transparent 60%, #0004), ${c}` }} />
                </span>
              </label>
            ))}
          </fieldset>
        </div>
        <div>
          <h1 className="text-[clamp(4.4rem,22vw,22rem)] leading-[0.72] font-extrabold tracking-[-0.075em]">
            <span className="block text-[0.42em] leading-[0.95] tracking-[-0.05em]">Paint it</span>
            <Reveal as="span" variant="clip-x" duration={1.4} className="relative block w-fit">
              loud.
            </Reveal>
          </h1>
          {/* fresh paint always runs */}
          <div className="ml-[3vw] flex gap-[6.5vw]" aria-hidden>
            {[70, 130, 44, 100, 60].map((h, i) => (<span key={i} className="block w-2 origin-top animate-[paint-drip_3.4s_cubic-bezier(.3,0,.2,1)_both] rounded-b-full bg-white md:w-3" style={{ height: h, animationDelay: `${1.1 + i * 0.25}s` }} />))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#quote" className="rounded-full bg-white px-7 py-4 font-bold text-[#111014] transition hover:-rotate-2">Get a colour quote</a>
          <a href="#chips" className="rounded-full border-2 border-white px-7 py-4 font-bold transition hover:bg-white hover:text-[#111014]">Browse chips</a>
        </div>
      </div>
    </section>
  );
}

function Chips() {
  return (
    <section id="chips" className="bg-[#f6f1ff] px-5 py-24 font-bricolage">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-extrabold tracking-tight text-[#111014] md:text-6xl">The chip wall</h2>
        <p className="mt-3 max-w-lg text-[#111014]/60">2,400+ factory and custom codes mixed in-house. Here are this season&apos;s favourites.</p>
        <Stagger className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {chips.map((c, i) => (
            <StaggerItem key={c.code} className={`rounded-2xl bg-white p-3 shadow-sm transition hover:-translate-y-2 hover:rotate-[-2deg] hover:shadow-xl ${i % 2 ? "sm:mt-8" : ""}`}>
              <div className="aspect-[4/5] rounded-xl" style={{ background: `linear-gradient(135deg, ${c.c}, ${c.c}cc 60%, #ffffff55)` }} />
              <p className="mt-3 text-xs font-semibold text-[#111014]/50">{c.code}</p>
              <p className="font-bold text-[#111014]">{c.n}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Builds() {
  const b = [
    { t: "Golf Yellow BMW 2002", d: "Full nut-and-bolt respray", photo: p.s.paint, span: "md:col-span-7" },
    { t: "Liquid Black", d: "5-layer gloss clear + correction", photo: p.gallery[0], span: "md:col-span-5" },
    { t: "Camo-wrap Chrysler 300", d: "Custom printed vinyl wrap", photo: p.gallery[1], span: "md:col-span-4" },
    { t: "Pearl Silver Saloon", d: "Tri-coat pearl respray", photo: p.gallery[2], span: "md:col-span-8" },
  ];
  return (
    <section id="builds" className="bg-[#111014] px-5 py-24 font-bricolage text-[#f6f1ff]">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-extrabold tracking-tight md:text-6xl">
          Fresh out the <span className="text-[#00e5ff]">booth</span>
        </h2>
        <div className="mt-12 grid items-start gap-4 md:grid-cols-12">
          {b.map((x, i) => (
            <Reveal key={x.t} variant="clip" delay={i * 0.08} className={`group relative ${x.span}`}>
              <Photo photo={x.photo} sizes="(min-width:768px) 60vw, 100vw" frameClassName="aspect-[16/10] rounded-3xl" className="transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#111014]/80 p-4 backdrop-blur">
                <p className="font-bold">{x.t}</p>
                <p className="text-sm text-[#ff2e93]">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    { icon: SprayCan, t: "Full respray", d: "Strip, prime, base, clear. 7–12 days.", pr: "from ₹65,000", c: "#ff2e93" },
    { icon: Palette, t: "Vinyl wraps", d: "Gloss, satin, matte & chrome. 3–4 days.", pr: "from ₹65,000", c: "#00e5ff" },
    { icon: Sparkles, t: "Custom graphics", d: "Livery, pinstripes, airbrush art.", pr: "from ₹18,000", c: "#c6ff00" },
  ];
  return (
    <section id="services" className="bg-[#f6f1ff] px-5 py-24 font-bricolage">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {s.map((x, i) => (
          <Reveal key={x.t} delay={i * 0.1} className="text-[#111014]">
            <div className="rounded-3xl p-8" style={{ background: x.c }}>
              <x.icon className="size-9" aria-hidden />
              <h3 className="mt-10 text-3xl font-extrabold">{x.t}</h3>
              <p className="mt-2 text-[#111014]/75">{x.d}</p>
              <p className="mt-6 text-xl font-bold">{x.pr}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section id="quote" className="bg-[#111014] px-5 py-24 font-bricolage text-[#f6f1ff]">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-5xl font-extrabold tracking-tight">What colour are we thinking?</h2>
          <p className="mt-4 text-[#f6f1ff]/65">Send your car and a colour idea — we&apos;ll reply with a digital mock-up and a fixed quote within 48 hours.</p>
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="mt-8 aspect-[4/3] rounded-3xl" />
        </div>
        <ContactForm
          className="self-center rounded-3xl bg-[#1c1a22] p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "car", label: "Car / bike", type: "text", required: true },
            { name: "finish", label: "Finish", type: "select", options: ["Gloss respray", "Candy / chameleon", "Satin or matte wrap", "Chrome wrap", "Graphics & livery"], required: true },
            { name: "idea", label: "Colour idea", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#f6f1ff]/70"
          inputClassName="rounded-xl border-2 border-white/10 bg-[#111014] px-4 py-3 text-[#f6f1ff] focus:border-[#ff2e93]"
          buttonClassName="w-full rounded-full bg-gradient-to-r from-[#ff2e93] to-[#7b2cff] py-4 font-bold text-white"
          submitLabel="Get my mock-up"
          successTitle="Mixing it up 🎨"
          successMessage="Your mock-up and quote will land in your WhatsApp within 48 hours."
        />
      </div>
    </section>
  );
}

function Booth() {
  const s = [
    ["Strip", "#b9b9c4", "Panels off, old paint sanded or chemically stripped to bare metal where needed.", "text-[#111014]"],
    ["Prime", "#6d6d7c", "Epoxy primer and high-build filler, block-sanded dead flat.", "text-white"],
    ["Paint", "#ff2e93", "Base coats laid in our downdraft booth at a controlled 22°C.", "text-[#111014]"],
    ["Clear", "#c6ff00", "Three coats of clear, wet-sanded and polished to a mirror.", "text-[#111014]"],
  ];
  return (
    <section id="booth" className="bg-[#111014] px-3 py-24 font-bricolage text-[#f6f1ff] md:px-5">
      <h2 className="mx-auto max-w-[1400px] px-2 pb-12 text-6xl leading-[0.85] font-extrabold tracking-[-0.06em] md:text-9xl">Coat on coat on coat</h2>
      {/* every coat slides over the last one */}
      <ol className="fx-stack mx-auto max-w-[1400px]" style={vars({ "--fx-top": "5.5rem", "--fx-step": "4.6rem" })}>
        {s.map(([t, c, d, tx], i) => (
          <li key={t} style={vars({ "--i": i })} className="pb-6">
            <div className={`${i === 3 ? "fx-sheen" : "relative overflow-hidden"} flex min-h-[21rem] flex-col justify-between rounded-[2.5rem] p-6 md:min-h-[26rem] md:p-10 ${tx}`} style={{ background: i === 0 ? "repeating-linear-gradient(92deg,#c9c9d2 0 2px,#a5a5b2 2px 3px,#d4d4dc 3px 6px)" : c }}>
              <p className="flex items-center justify-between text-3xl leading-none font-extrabold tracking-tight md:text-5xl"><span>{t}</span><span>{i + 1}/4</span></p>
              <p className="max-w-lg text-2xl leading-tight font-semibold md:text-4xl">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Finishes() {
  const f = [
    ["Gloss", "₹65,000+", "radial-gradient(circle at 32% 24%, #fff 0 5%, #ffb3d8 9%, #ff2e93 34%, #8a0046 78%, #ff7dbb 100%)"],
    ["Satin", "₹78,000+", "radial-gradient(circle at 34% 28%, #d9d9e6, #7d7d92 42%, #2b2b38 88%)"],
    ["Matte", "₹82,000+", "radial-gradient(circle at 36% 30%, #55555f, #2f2f37 60%, #1b1b20)"],
    ["Colour-shift", "₹1,25,000+", "radial-gradient(circle at 32% 24%, #fff 0 4%, transparent 12%), conic-gradient(from 210deg at 60% 60%, #00e5ff, #7b2cff, #ff2e93, #c6ff00, #00e5ff)"],
  ];
  return (
    <section id="finishes" className="overflow-clip bg-[#f6f1ff] px-5 py-24 font-bricolage text-[#111014] md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-6xl leading-[0.85] font-extrabold tracking-[-0.06em] md:text-9xl">Pick a finish</h2>
          <p className="max-w-xs text-[#111014]/75">Full respray prices for a mid-size hatchback. SUVs and sedans quoted after inspection.</p>
        </div>
        <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {f.map(([t, pr, g], i) => (
            <li key={t} className={i % 2 ? "md:mt-20" : ""}>
              <div className="fx-bob" style={vars({ "--fx-t": `${3.6 + i * 0.5}s` })}>
                <div className={`aspect-square rounded-full ${i === 3 ? "animate-[hue-shift_8s_linear_infinite]" : ""}`} style={{ background: g }} aria-hidden />
              </div>
              <div className="mx-auto mt-6 h-4 w-2/3 rounded-[50%] bg-[#111014]/20 blur-md" aria-hidden />
              <h3 className="mt-5 text-center text-2xl font-extrabold md:text-3xl">{t}</h3>
              <p className="text-center text-[#111014]/75">{pr}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Crew() {
  return (
    <section id="crew" className="bg-[#111014] px-5 py-24 font-bricolage text-[#f6f1ff]">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {[
          ["Took my boring silver hatch to a chameleon purple. People stop me at signals now.", "Aditi", "#ff2e93"],
          ["Matched a 20-year-old factory colour perfectly. You can't see where the repair ends.", "Karan", "#00e5ff"],
          ["Matte black on the bike tank and fenders. Flawless, zero orange peel.", "Sid", "#c6ff00"],
        ].map(([q, n, c], i) => (
          <Reveal key={n} delay={i * 0.08}>
            <figure className="h-full rounded-3xl border-2 p-7" style={{ borderColor: c }}>
              <blockquote className="text-xl font-semibold leading-snug">“{q}”</blockquote>
              <figcaption className="mt-5 font-extrabold" style={{ color: c }}>— {n}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111014] font-bricolage text-[#f6f1ff]/60">
      <Marquee className="border-y border-white/10 py-6 text-6xl font-extrabold" speed={30}>
        {chips.map((c) => (
          <span key={c.code} className="mx-6" style={{ color: c.c }}>
            {c.n}
          </span>
        ))}
      </Marquee>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-10 text-sm md:flex-row">
        <p>B-48, Mayapuri Industrial Area Phase II, New Delhi 110064</p>
        <p>
          <a href="tel:+919811077099" className="hover:text-[#ff2e93]">98110 77099</a> · <a href="mailto:booth@kolorkustoms.in" className="hover:text-[#00e5ff]">booth@kolorkustoms.in</a>
        </p>
        <p>© 2026 Kolor Kustoms</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop08() {
  return (
    <div className="bg-[#111014]">
      <Header />
      <main>
        <Hero />
        <Chips />
        <Builds />
        <Services />
        <Booth />
        <Finishes />
        <Crew />
        <Quote />
      </main>
      <Footer />
    </div>
  );
}
