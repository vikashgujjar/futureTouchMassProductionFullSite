import { Baby, Gift, Shirt, Star } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Petite Pastel — "Playful Pastel": bubbly pastel blocks, rounded Fredoka + Nunito, kids' boutique. */

const p = getPhotos("boutique-08");
const links = [
  { label: "Shop by age", href: "#ages" },
  { label: "Gift boxes", href: "#gifts" },
  { label: "Visit us", href: "#visit" },
];
const blobs = ["#ffd6e0", "#cdeefe", "#fff1b8", "#d9f5d0"];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#fff4ea]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-fredoka text-2xl font-semibold text-[#33334d]">
          petite<span className="text-[#7fc8f8]">pastel</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-3 font-nunito font-bold md:flex">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[#33334d] transition hover:-translate-y-0.5" style={{ background: blobs[i] }}>{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#33334d]" panelClassName="bg-[#fff4ea] text-[#33334d] rounded-t-[2rem]" linkClassName="font-fredoka text-3xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  /* Washing day: photos and letters are pegged to a line that sways in the breeze. */
  const pegs = [
    { photo: p.gallery[5], w: "w-[44%] md:w-[24%]", c: "#ffd6e0" },
    { photo: p.hero, w: "w-[44%] md:w-[24%]", c: "#fff1b8" },
    { photo: p.team[1], w: "max-md:hidden md:w-[24%]", c: "#d9f5d0" },
  ];
  return (
    <section id="top" className="relative overflow-clip bg-[linear-gradient(#aee0ff,#e8f7ff_55%,#fff4ea)] px-5 pt-8 pb-20 text-[#33334d]">
      {[[6, 6, 11], [58, 3, 14], [80, 15, 12]].map(([x, y, t], i) => (<svg key={x} viewBox="0 0 200 90" className="fx-bob absolute w-36 md:w-64" style={{ left: `${x}%`, top: `${y}%`, ...vars({ "--fx-t": `${t}s`, "--fx-y": `${10 + i * 4}px` }) }} aria-hidden><path d="M30 80a28 28 0 0 1 6-55 42 42 0 0 1 78-6 34 34 0 0 1 56 28 18 18 0 0 1-6 33Z" fill="#fff" /></svg>))}
      <div className="relative mx-auto max-w-[1400px]">
        <h1 className="text-center font-fredoka text-[clamp(3.3rem,11.5vw,11.4rem)] leading-[0.84] font-semibold tracking-[-0.045em]">
          <span className="block">Soft clothes for</span>
          <span className="block">{"BIG".split("").map((c, i) => (<span key={i} className="fx-bob mx-[0.03em] inline-block text-[1.25em] text-white [-webkit-text-stroke:0.05em_#33334d] [paint-order:stroke_fill]" style={{ color: ["#ff9fb6", "#ffd76a", "#8fd98f"][i], ...vars({ "--fx-y": "12px", "--fx-t": "2.4s", "--fx-d": `${i * 0.25}s` }) }}>{c.toLowerCase()}</span>))} little</span>
          <span className="block">adventures.</span>
        </h1>
        <div className="relative mt-6">
          <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className="absolute inset-x-[-10vw] top-0 h-16 w-[calc(100%+20vw)]" fill="none" aria-hidden><path d="M0 6Q600 84 1200 6" stroke="#33334d" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg>
          <ul className="relative flex items-start justify-center gap-4 md:gap-8">
            {pegs.map((x, i) => (
              <li key={i} className={`${x.w} ${i === 1 ? "mt-9" : "mt-6"}`}>
                <div className="fx-sway" style={vars({ "--fx-deg": `${2.4 + i}deg`, "--fx-t": `${3.4 + i * 0.6}s`, "--fx-o": "50% 0%" })}>
                  <span className="absolute -top-5 left-[22%] z-10 h-10 w-3 rounded bg-[#d79b5b] shadow" aria-hidden /><span className="absolute -top-5 right-[22%] z-10 h-10 w-3 rounded bg-[#d79b5b] shadow" aria-hidden />
                  <div className="rounded-3xl p-3 shadow-xl" style={{ background: x.c }}><Photo photo={x.photo} priority={i === 0} sizes="(min-width:768px) 24vw, 44vw" frameClassName="aspect-[4/5] rounded-2xl" /></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 flex flex-col items-center gap-6 text-center">
          <p className="max-w-lg font-nunito text-lg font-semibold">Organic cotton, nickel-free snaps and prints our kids actually picked. Newborn to 8 years. Made in Tiruppur.</p>
          <div className="flex flex-wrap justify-center gap-3 font-nunito font-bold">
            <a href="#ages" className="rounded-full bg-[#7fc8f8] px-7 py-4 shadow-[0_6px_0_#4ea6dc] transition active:translate-y-1 active:shadow-none">Shop by age</a>
            <a href="#gifts" className="rounded-full bg-[#ffd6e0] px-7 py-4 shadow-[0_6px_0_#f2a8bb] transition active:translate-y-1 active:shadow-none">Gift boxes</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ages() {
  const a = [
    { icon: Baby, t: "0–12 months", d: "Onesies, swaddles & sleep suits", photo: p.gallery[2] },
    { icon: Shirt, t: "1–3 years", d: "Dungarees, rompers & play sets", photo: p.team[0] },
    { icon: Star, t: "4–8 years", d: "Jackets, dresses & everyday tees", photo: p.gallery[3] },
  ];
  return (
    <section id="ages" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#33334d]">Shop by age</h2>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {a.map((x, i) => (
            <StaggerItem key={x.t} className="transition hover:-translate-y-2 hover:rotate-1">
              <div className="rounded-[2rem] p-4" style={{ background: blobs[i] }}>
                <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-square rounded-[1.5rem]" />
                <div className="flex items-center gap-3 p-3">
                  <span className="grid size-11 place-items-center rounded-full bg-white"><x.icon className="size-5 text-[#33334d]" aria-hidden /></span>
                  <div>
                    <h3 className="font-fredoka text-2xl font-semibold text-[#33334d]">{x.t}</h3>
                    <p className="font-nunito text-sm text-[#33334d]/70">{x.d}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Pledge() {
  const items = [["Organic cotton", "#ffd6e0"], ["Azo-free dyes", "#fff1b8"], ["Nickel-free snaps", "#d9f5d0"], ["Tag-free necklines", "#fff"], ["Free exchanges for growth spurts", "#ffd6e0"], ["Made in Tiruppur", "#fff1b8"]];
  return (
    <section className="overflow-clip bg-[#7fc8f8] px-5 pt-24 pb-6 text-[#33334d]">
      <h2 className="sr-only">Our cotton pledge</h2>
      {/* toy blocks, tumbled into a pile */}
      <ul className="mx-auto flex max-w-6xl flex-wrap items-end justify-center gap-x-2 gap-y-1">
        {items.map(([x, c], i) => (
          <li key={x} style={{ rotate: `${[-7, 4, -3, 8, -4, 6][i]}deg`, marginBottom: `${[0, 14, 4, 0, 18, 6][i]}px` }}>
            <Reveal variant="down" delay={i * 0.09}>
              <p className="grid min-h-32 max-w-48 place-items-center rounded-3xl border-4 border-[#33334d] px-5 text-center font-fredoka text-2xl leading-tight font-semibold shadow-[7px_7px_0_#33334d] transition hover:-translate-y-3 md:min-h-44 md:max-w-60 md:px-7 md:text-3xl" style={{ background: c }}>{x}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Gifts() {
  const g = [
    { n: "Hello, baby!", pr: "₹2,499", d: "Onesie, swaddle, cap & booties", c: "#ffd6e0" },
    { n: "First birthday", pr: "₹3,299", d: "Party romper, bib & soft toy", c: "#fff1b8" },
    { n: "Big sibling", pr: "₹2,899", d: "Matching tees for both kids", c: "#d9f5d0" },
  ];
  return (
    <section id="gifts" className="bg-[#fff4ea] px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-fredoka text-5xl font-semibold text-[#33334d]">Gift boxes, wrapped with a bow</h2>
          <div className="mt-8 space-y-4">
            {g.map((x, i) => (
              <Reveal key={x.n} delay={i * 0.08}>
                <div className="flex w-full items-center justify-between rounded-3xl p-5" style={{ background: x.c }}>
                  <div className="flex items-center gap-3">
                    <Gift className="size-6 text-[#33334d]" aria-hidden />
                    <div>
                      <p className="font-fredoka text-xl font-semibold text-[#33334d]">{x.n}</p>
                      <p className="font-nunito text-sm text-[#33334d]/70">{x.d}</p>
                    </div>
                  </div>
                  <p className="font-fredoka text-2xl font-semibold text-[#33334d]">{x.pr}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal variant="rotate">
          <Photo photo={p.team[1]} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5] rounded-[3rem] border-8 border-white shadow-xl" />
        </Reveal>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-3xl rounded-[3rem] bg-[#cdeefe] p-8 md:p-12">
        <h2 className="text-center font-fredoka text-4xl font-semibold text-[#33334d]">Book a play-and-shop visit</h2>
        <p className="mt-2 text-center font-nunito text-[#33334d]/70">Our store has a reading nook and a slide. Yes, really.</p>
        <ContactForm
          className="mt-8 font-nunito"
          fields={[
            { name: "name", label: "Parent's name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "age", label: "Child's age", type: "select", options: ["Expecting!", "0–12 months", "1–3 years", "4–8 years"], required: true, half: true },
            { name: "date", label: "Visit date", type: "date", required: true, half: true },
          ]}
          labelClassName="font-bold text-[#33334d]"
          inputClassName="rounded-2xl border-2 border-white bg-white px-4 py-3 text-[#33334d] focus:border-[#7fc8f8]"
          buttonClassName="w-full rounded-full bg-[#33334d] py-4 font-fredoka text-lg font-semibold text-white"
          submitLabel="See you soon!"
          successTitle="Yay! 🎈"
          successMessage="We'll text you a reminder (and save the slide for you)."
        />
      </div>
    </section>
  );
}

function Sizes() {
  const s = [
    ["0–6 m", "Up to 67 cm", "#ffb3c6", 67],
    ["6–12 m", "67–76 cm", "#8fd0f8", 76],
    ["1–2 y", "76–92 cm", "#ffd76a", 92],
    ["3–4 y", "92–104 cm", "#a8e0a0", 104],
    ["5–6 y", "104–116 cm", "#ffb3c6", 116],
    ["7–8 y", "116–128 cm", "#8fd0f8", 128],
  ] as const;
  return (
    <section id="sizes" className="overflow-clip bg-white px-5 pt-24 font-nunito text-[#33334d]">
      <div className="mx-auto max-w-[1300px]">
        <h2 className="text-center font-fredoka text-6xl leading-[0.9] font-semibold tracking-[-0.04em] md:text-9xl">Find their size</h2>
        <p className="mx-auto mt-4 max-w-lg text-center text-lg font-semibold">Go by height, not age. Between sizes? Size up, they grow fast!</p>
        {/* a growth chart with crayons for kids */}
        <div className="relative mt-14 flex items-end gap-1.5 border-b-8 border-[#33334d] pl-10 md:h-[34rem] md:gap-6 md:pl-24">
          <span className="absolute bottom-0 left-0 h-full w-7 rounded-t-lg border-4 border-b-0 border-[#33334d] bg-[repeating-linear-gradient(0deg,#33334d_0_2px,#fff1b8_2px_14px)] md:w-14" aria-hidden />
          {s.map(([a, h, c, n]) => (
            <div key={a} className="flex h-[var(--hm)] flex-1 flex-col md:h-[var(--h)]" style={vars({ "--h": `${(n / 128) * 100}%`, "--hm": `${(n / 128) * 20}rem` })}>
              <span className="mx-auto block w-1/2 border-x-[1.2vw] border-b-[2.4vw] border-x-transparent" style={{ borderBottomColor: c }} aria-hidden />
              <div className="flex flex-1 flex-col items-center justify-between rounded-t-xl px-0.5 pt-4 pb-5 text-center shadow-[inset_-10px_0_0_#0000000f]" style={{ background: c }}>
                <p className="font-fredoka text-lg leading-none font-semibold whitespace-nowrap max-md:[writing-mode:vertical-rl] md:text-4xl">{a}</p>
                <p className="text-sm font-extrabold max-md:[writing-mode:vertical-rl] md:text-base">{h}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Parents() {
  const q = [
    ["The organic cotton rompers survived 50 washes and still look new. My daughter refuses to wear anything else.", "Sneha, mum of 2"],
    ["Their gift box arrived wrapped like a present from a fairy tale. The new parents loved it.", "Arjun, uncle"],
    ["Snap buttons that actually line up at 3 a.m. Thank you!", "Kavya, new mum"],
  ];
  return (
    <section id="parents" className="bg-[#fff4ea] px-5 py-24 font-nunito">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#33334d]">Happy parents</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {q.map(([t, n], i) => (
            <Reveal key={n} variant="scale" delay={i * 0.1} className="rounded-[2rem] border-4 border-[#33334d] bg-white p-7 shadow-[6px_6px_0_#7fc8f8]">
              <p className="text-2xl">★★★★★</p>
              <p className="mt-3 text-[#33334d]">&ldquo;{t}&rdquo;</p>
              <p className="mt-4 font-fredoka font-semibold text-[#33334d]/70">{n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#33334d] px-5 py-12 text-center font-nunito text-sm text-white/70">
      <p className="font-fredoka text-4xl font-semibold text-white">petite<span className="text-[#7fc8f8]">pastel</span></p>
      <p className="mt-3">Shop 6, Ground floor, Velachery Main Road, Velachery, Chennai · <a href="tel:+914442223344" className="hover:text-white">044 4222 3344</a></p>
      <p className="mt-4 text-xs">© 2026 Petite Pastel Kidswear</p>
    </footer>
  );
}

export default function Boutique08() {
  return (
    <div className="bg-[#fff4ea]">
      <Header />
      <main>
        <Hero />
        <Ages />
        <Pledge />
        <Gifts />
        <Sizes />
        <Parents />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
