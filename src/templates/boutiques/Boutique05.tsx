import { Leaf, MapPin, Recycle, Sprout } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { CountUp } from "@/components/animations/Motion";
import { vars } from "@/lib/utils";
/* Linen Loom — "Slow Fashion Natural": oat & olive journal, Newsreader + Instrument Sans, provenance stories. */

const p = getPhotos("boutique-05");
const links = [
  { label: "Shop", href: "#shop" },
  { label: "Provenance", href: "#provenance" },
  { label: "Journal", href: "#journal" },
  { label: "Newsletter", href: "#letter" },
];

function Header() {
  return (
    <header className="border-b border-[#2a2720]/15 bg-[#efe9dd] font-instrument-sans">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" className="flex items-center gap-2 font-newsreader text-2xl text-[#2a2720]">
          <Sprout className="size-5 text-[#5c6b3a]" aria-hidden /> Linen Loom
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#2a2720]/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#5c6b3a]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#2a2720]" panelClassName="bg-[#efe9dd] text-[#2a2720]" linkClassName="font-newsreader text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  /* Two photographs woven together: warp strips over weft strips. */
  return (
    <section id="top" className="relative overflow-clip bg-[#efe9dd] text-[#2a2720]">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 pt-10 pb-20 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:pt-6">
        <div className="relative z-10">
          <p className="font-instrument-sans text-sm text-[#4c5a2e]">Issue 09 — The Monsoon Weave</p>
          <h1 className="mt-4 font-newsreader text-[clamp(3.3rem,8.6vw,8.8rem)] leading-[0.86] font-light tracking-[-0.06em] lg:-mr-[14vw]">
            <span className="block">Clothes that</span><em className="block text-[#4c5a2e]">get better</em><span className="block">the longer</span><span className="block">you wear them.</span>
          </h1>
          <p className="mt-7 max-w-md font-instrument-sans text-lg text-[#2a2720]/85">Handwoven linen and khadi from Bhagalpur, Phulia and Ponduru — naturally dyed, stitched in Goa, traceable to the loom.</p>
          <a href="#shop" className="mt-7 inline-block rounded-full bg-[#4c5a2e] px-7 py-3.5 font-instrument-sans text-[#efe9dd] transition hover:bg-[#2a2720]">Shop the monsoon edit</a>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[40rem] lg:max-h-[82svh]">
          <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="!absolute inset-0" />
          <div className="absolute inset-0 animate-[glow-in_1.8s_ease-out_0.3s_both] [mask-image:repeating-conic-gradient(#000_0_25%,transparent_0_50%)] [mask-size:33.34%_33.34%]">
            <Photo photo={p.tall} priority sizes="(min-width:1024px) 50vw, 100vw" frameClassName="!absolute inset-0" />
          </div>
          {/* the over-and-under shading of a plain weave */}
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,#0006_0,transparent_1.6%,transparent_15%,#0006_16.67%),repeating-linear-gradient(0deg,#0006_0,transparent_1.6%,transparent_15%,#0006_16.67%)]" aria-hidden />
          <p className="absolute -bottom-8 left-0 font-newsreader text-sm italic">Fig. 2 — Plain weave: over one, under one.</p>
        </div>
      </div>
    </section>
  );
}

function Shop() {
  const items = [
    { t: "Ponduru khadi shirt", c: "Indigo · natural dye", pr: "₹4,200", photo: p.gallery[0] },
    { t: "Phulia linen dress", c: "Oat · undyed", pr: "₹6,800", photo: p.s.dresses },
    { t: "Wide-leg trousers", c: "Olive · harda", pr: "₹4,900", photo: p.gallery[1] },
    { t: "Market tote", c: "Handwoven jute", pr: "₹1,800", photo: p.gallery[5] },
  ];
  return (
    <section id="shop" className="bg-[#f6f2ea] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between border-b border-[#2a2720]/20 pb-4">
          <h2 className="font-newsreader text-4xl text-[#2a2720]">The monsoon edit</h2>
          <p className="font-instrument-sans text-sm text-[#2a2720]/60">Made in runs of 40</p>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((x, i) => (
            <Reveal key={x.t} as="article" delay={i * 0.08}>
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[3/4]" />
              <h3 className="mt-4 font-newsreader text-xl text-[#2a2720]">{x.t}</h3>
              <p className="font-instrument-sans text-sm text-[#2a2720]/55">{x.c}</p>
              <p className="mt-1 font-instrument-sans text-sm text-[#5c6b3a]">{x.pr}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Provenance() {
  const steps = [
    { icon: Sprout, t: "Grown", d: "Rain-fed flax and desi cotton, West Bengal & Gujarat", c: "#e4d9b8" },
    { icon: MapPin, t: "Woven", d: "Handlooms in Phulia, Ponduru and Bhagalpur", c: "#cfb98a" },
    { icon: Leaf, t: "Dyed", d: "Indigo, harda, madder and pomegranate rind", c: "#8fa3b8" },
    { icon: Recycle, t: "Returned", d: "Send back worn pieces for repair or 20% credit", c: "#c98d6b" },
  ];
  return (
    <section id="provenance" className="bg-[#4c5a2e] px-3 py-24 text-[#efe9dd] md:px-6">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="px-2">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-newsreader text-6xl leading-[0.88] font-light tracking-[-0.05em] md:text-8xl">From field <em>to fold</em></h2>
            <p className="mt-6 max-w-sm font-instrument-sans text-lg">Scan the tag on any piece to meet the weaver who made its cloth.</p>
            <Photo photo={p.team[2]} sizes="(min-width:1024px) 34vw, 100vw" frameClassName="mt-8 aspect-[4/3] max-w-md" />
            <p className="mt-3 max-w-md font-newsreader text-sm italic">Pieces are cut and finished by hand in our Assagao workshop.</p>
          </div>
        </div>
        {/* folded cloth, stacked on a shelf */}
        <ol className="fx-stack" style={vars({ "--fx-top": "7rem", "--fx-step": "5rem" })}>
          {steps.map((s, i) => (
            <li key={s.t} style={vars({ "--i": i })} className="pb-8">
              <div className="flex min-h-[22rem] flex-col justify-between rounded-[2.2rem_2.2rem_0.6rem_0.6rem] bg-[repeating-linear-gradient(0deg,#0000000d_0_1px,transparent_1px_4px),repeating-linear-gradient(90deg,#0000000d_0_1px,transparent_1px_4px)] p-7 text-[#2a2720] shadow-[0_-14px_30px_-14px_#0006,inset_0_-10px_0_#0001] md:p-10" style={{ backgroundColor: s.c }}>
                <h3 className="flex items-center justify-between font-newsreader text-5xl leading-none font-light tracking-[-0.04em] md:text-6xl">{s.t}<s.icon className="size-10" strokeWidth={1.3} aria-hidden /></h3>
                <p className="max-w-sm font-newsreader text-2xl md:text-3xl">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Journal() {
  const posts = [
    { t: "Why handloom linen softens with every wash", d: "5 min read", photo: p.gallery[2] },
    { t: "A day with the indigo dyers of Ponduru", d: "9 min read", photo: p.about },
    { t: "How to mend, not replace", d: "4 min read", photo: p.cta },
  ];
  return (
    <section id="journal" className="bg-[#efe9dd] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-newsreader text-4xl text-[#2a2720]">From the journal</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {posts.map((x, i) => (
            <Reveal key={x.t} as="article" delay={i * 0.1}>
              <a href="#letter" className="group block">
                <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" />
                <h3 className="mt-4 font-newsreader text-2xl leading-snug text-[#2a2720] group-hover:underline">{x.t}</h3>
                <p className="mt-1 font-instrument-sans text-sm text-[#2a2720]/55">{x.d}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Letter() {
  return (
    <section id="letter" className="bg-[#f6f2ea] px-5 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-newsreader text-4xl text-[#2a2720]">Letters from the loom</h2>
        <p className="mt-3 font-instrument-sans text-[#2a2720]/65">One slow email a month. New runs, weaver stories, no discounts-every-day nonsense.</p>
        <ContactForm
          className="mt-8 text-left font-instrument-sans"
          fields={[
            { name: "name", label: "First name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
          ]}
          inputClassName="rounded-full border border-[#2a2720]/20 bg-white px-5 py-3 text-[#2a2720] focus:border-[#5c6b3a]"
          labelClassName="text-sm text-[#2a2720]/70"
          buttonClassName="w-full rounded-full bg-[#2a2720] py-3.5 text-[#efe9dd] hover:bg-[#5c6b3a]"
          submitLabel="Subscribe"
          successTitle="Welcome to the loom 🌿"
          successMessage="Your first letter arrives on the first Sunday of the month."
        />
      </div>
    </section>
  );
}

function Footprint() {
  const s = [
    { to: 0, suffix: "", label: "synthetic fibres in any garment" },
    { to: 85, suffix: "%", label: "of our fibre is rain-fed, not irrigated" },
    { to: 42, suffix: "", label: "weaving families we buy from directly" },
    { to: 100, suffix: "%", label: "plastic-free packaging" },
  ];
  return (
    <section id="footprint" className="bg-[#efe9dd] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-instrument-sans text-xs tracking-[0.3em] text-[#5c6b3a] uppercase">Field notes</p>
        <h2 className="mt-3 font-newsreader text-4xl text-[#2a2720]">Our footprint, honestly</h2>
        <div className="mt-12 grid gap-px bg-[#2a2720]/15 sm:grid-cols-2 lg:grid-cols-4">
          {s.map((x, i) => (
            <Reveal key={x.label} variant="fade" delay={i * 0.08} className="bg-[#efe9dd] p-6">
              <p className="font-newsreader text-6xl text-[#5c6b3a]">
                <CountUp to={x.to} suffix={x.suffix} />
              </p>
              <p className="mt-3 font-instrument-sans text-sm text-[#2a2720]/75">{x.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Mending() {
  const st = ["Book a mend in your account", "Send it with the prepaid label", "Get it back within 14 days"];
  return (
    <section id="mending" className="overflow-clip bg-[#27415c] bg-[repeating-linear-gradient(0deg,#ffffff08_0_1px,transparent_1px_4px),repeating-linear-gradient(90deg,#ffffff08_0_1px,transparent_1px_4px)] px-5 py-24 text-[#efe9dd] md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 className="font-newsreader text-6xl leading-[0.88] font-light tracking-[-0.05em] md:text-8xl">Free mending, <em>for life</em></h2>
          <p className="mt-6 max-w-md font-instrument-sans text-lg">Loose seam, worn elbow, missing button? Post it back or drop it at the studio and we&apos;ll repair it by hand, free, for as long as you own it.</p>
        </div>
        {/* sashiko patches, sewn on as you scroll */}
        <ol className="grid gap-5">
          {st.map((s, i) => (
            <li key={s} className="relative flex items-center gap-6 p-8 text-[#2a2720]" style={{ background: ["#efe9dd", "#d9a35f", "#b8c4a0"][i], rotate: `${[-1.5, 1.2, -0.6][i]}deg`, marginLeft: `${i * 5}%` }}>
              <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="absolute inset-2 size-[calc(100%-1rem)]" fill="none" aria-hidden><rect x="2" y="2" width="596" height="126" stroke="#27415c" strokeWidth="3" strokeDasharray="14 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
              <span className="font-newsreader text-7xl leading-none italic">{i + 1}</span>
              <span className="font-newsreader text-2xl leading-tight md:text-3xl">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#2a2720]/15 bg-[#efe9dd] px-5 py-10 font-instrument-sans text-sm text-[#2a2720]/60">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-newsreader text-xl text-[#2a2720]">Linen Loom</p>
        <p>Studio: Assagao, North Goa · Store: Indiranagar, Bengaluru</p>
        <a href="mailto:hello@linenloom.in" className="hover:text-[#5c6b3a]">hello@linenloom.in</a>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Boutique05() {
  return (
    <div className="bg-[#efe9dd]">
      <Header />
      <main>
        <Hero />
        <Shop />
        <Provenance />
        <Journal />
        <Footprint />
        <Mending />
        <Letter />
      </main>
      <Footer />
    </div>
  );
}
