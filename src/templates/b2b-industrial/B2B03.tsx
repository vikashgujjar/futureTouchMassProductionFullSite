import type { ReactNode } from "react";
import { Package, Printer, Recycle, Ruler } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
/* PackRight Packaging — "Packaging Kraft": kraft paper, ink stamps, dashed die-lines, rust accent. Bricolage Grotesque + Space Grotesk. */

const p = getPhotos("b2b-03");
const links = [
  { label: "Box styles", href: "#styles" },
  { label: "Board grades", href: "#grades" },
  { label: "Sustainability", href: "#green" },
  { label: "Sample kit", href: "#samples" },
];
const kraft = "[background-image:radial-gradient(#1f1f1f10_1px,transparent_1px)] [background-size:6px_6px]";

function Stamp({ children, className = "" }: { children: string; className?: string }) {
  return <span className={`inline-block border-2 border-current px-3 py-1 font-space-grotesk text-xs font-bold tracking-[0.25em] uppercase ${className}`}>{children}</span>;
}

function Header() {
  return (
    <header className={`bg-[#e8d9c0] font-space-grotesk ${kraft}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b-2 border-dashed border-[#1f1f1f]/40 px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-bricolage text-2xl font-extrabold text-[#1f1f1f]">
          <Package className="size-7 text-[#b5441b]" aria-hidden /> PackRight
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1f1f1f]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#b5441b]">{l.label}</a>)}
          <a href="#samples" className="border-2 border-[#1f1f1f] bg-[#1f1f1f] px-5 py-2.5 text-[#e8d9c0] hover:bg-transparent hover:text-[#1f1f1f]">Free sample kit</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#1f1f1f]" panelClassName="bg-[#e8d9c0] text-[#1f1f1f]" linkClassName="font-bricolage text-3xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`relative overflow-hidden bg-[#f3ead9] pt-8 text-[#1f1f1f] ${kraft}`}>
      <div className="mx-auto max-w-[96rem] px-5 md:px-10">
        {/* the headline arrives as a delivery */}
        <h1 className="flex flex-wrap items-end justify-center gap-[0.05em] font-bricolage text-[clamp(3.4rem,12vw,12rem)] leading-none font-extrabold tracking-[-0.06em]">
          <Carton delay={0.75} className="w-[calc(60%-0.03em)] rotate-[0.6deg] pt-[0.3em] pb-[0.16em] text-center">Boxes{" "}</Carton>
          <Carton delay={0.6} className="w-[calc(38%-0.03em)] pt-[0.44em] pb-[0.2em] text-center text-[0.72em]">built{" "}</Carton>
          <Carton delay={0.3} className="w-[calc(34%-0.03em)] -rotate-1 pt-[0.44em] pb-[0.2em] text-center text-[0.72em]">for the{" "}</Carton>
          <Carton delay={0} className="w-[calc(64%-0.03em)] pt-[0.3em] pb-[0.2em] text-center">journey.</Carton>
        </h1>
      </div>
      {/* the belt underneath */}
      <div className="relative mt-0 h-12 overflow-hidden bg-[#1f1f1f] md:h-16" aria-hidden><div className="absolute inset-0 animate-[belt_1.4s_linear_infinite] bg-[radial-gradient(circle_at_50%_50%,#6b6b6b_0_26%,#3a3a3a_27%_44%,transparent_45%)] bg-[length:64px_100%]" /></div>
      <div className="mx-auto grid max-w-[96rem] items-center gap-12 px-5 py-14 md:grid-cols-[1fr_1.1fr] md:px-10 md:py-20">
        <div>
          <p className="font-space-grotesk text-xl leading-snug font-medium md:text-2xl">Custom corrugated cartons, mailers and die-cut packaging for e-commerce, FMCG and export. 120 tonnes a day from our Sanand plant.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-space-grotesk text-lg font-bold">
            <a href="#samples" className="bg-[#a13a14] px-7 py-4 text-white hover:bg-[#1f1f1f]">Order a sample kit</a>
            <a href="#styles" className="border-2 border-[#1f1f1f] px-7 py-4 hover:bg-[#1f1f1f] hover:text-[#f3ead9]">See box styles</a>
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-[16/10] overflow-hidden border-[14px] border-[#c99b62]"><Photo photo={p.hero} priority sizes="(min-width:768px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <Stamp className="absolute -bottom-5 left-6 -rotate-3 bg-[#f3ead9] text-base text-[#a13a14]">Min. order 500 pcs</Stamp>
        </div>
      </div>
    </section>
  );
}

function Styles() {
  const s = [
    [p.gallery[0], "RSC shipper", "The everyday regular slotted carton. 3, 5 or 7-ply.", "FEFCO 0201"],
    [p.gallery[3], "Mailer box", "Self-locking, tear-strip opening, printed inside and out.", "FEFCO 0427"],
    [p.gallery[1], "Retail display", "Shelf-ready trays and counter displays in full colour.", "Custom die-cut"],
    [p.gallery[5], "Export cartons", "Double-wall BC flute for containers and long-haul sea freight.", "ISPM-ready"],
  ] as const;
  return (
    <section id="styles" className="bg-[#f3ead9] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-bricolage text-5xl font-extrabold text-[#1f1f1f]">Box styles</h2>
          <Stamp className="rotate-2 text-[#b5441b]">Handle with care</Stamp>
        </Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([ph, t, d, code], i) => (
            <StaggerItem key={t}>
              <Tilt className={i % 2 ? "rotate-1" : "-rotate-1"}>
                <article className="border-2 border-dashed border-[#1f1f1f]/50 bg-[#e8d9c0] p-3">
                  <div className="relative aspect-square"><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
                  <div className="p-2 pt-4 font-space-grotesk">
                    <p className="text-xs font-bold tracking-widest text-[#b5441b] uppercase">{code}</p>
                    <h3 className="mt-1 font-bricolage text-2xl font-bold text-[#1f1f1f]">{t}</h3>
                    <p className="mt-1 text-sm text-[#1f1f1f]/65">{d}</p>
                  </div>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Grades() {
  const g = [
    ["E flute", "1.5 mm", "Retail & mailers", "Fine print surface", 15, 7],
    ["B flute", "3 mm", "Inner cartons", "Good crush resistance", 26, 14],
    ["C flute", "4 mm", "Shipping boxes", "Best cushioning", 34, 19],
    ["BC double wall", "7 mm", "Export & heavy goods", "Stacks 6 high in containers", 30, 16],
  ] as const;
  const wave = (w: number, a: number, y: number) => `M0 ${y}${Array.from({ length: Math.ceil(1400 / w) }, () => `q${w / 4} ${-a * 2} ${w / 2} 0t${w / 2} 0`).join("")}`;
  return (
    <section id="grades" className="overflow-hidden bg-[#1f1f1f] py-24 text-[#f3ead9] md:py-32">
      <div className="mx-auto max-w-[96rem] px-5 md:px-10">
        <div className="grid items-end gap-6 md:grid-cols-[1.4fr_1fr]">
          <h2 className="font-bricolage text-6xl leading-[0.88] font-extrabold tracking-[-0.055em] md:text-9xl">Board grades, explained.</h2>
          <p className="font-space-grotesk text-xl">Every box is tested in our in-house lab for bursting strength, edge crush (ECT) and box compression (BCT) before dispatch.</p>
        </div>
      </div>
      {/* the board, seen edge-on and to scale */}
      <ul className="mt-16 space-y-12 md:space-y-14">
        {g.map(([n, th, use, note, w, a], i) => {
          const h = i === 3 ? a * 4 + 16 : a * 2 + 10;
          return (
            <li key={n}>
              <Reveal variant="clip-x" delay={i * 0.05}>
                <svg viewBox={`0 0 1400 ${h}`} preserveAspectRatio="xMinYMid slice" className="block w-full" style={{ height: `${h * 1.7}px` }} aria-hidden>
                  <g fill="none" stroke="#d9ab71">
                    <path d={`M0 3H1400M0 ${h - 3}H1400${i === 3 ? `M0 ${h / 2}H1400` : ""}`} strokeWidth="5" />
                    {i === 3 ? <><path d={wave(w, a, h / 4)} strokeWidth="4" /><path d={wave(22, 12, (h * 3) / 4)} strokeWidth="4" /></> : <path d={wave(w, a, h / 2)} strokeWidth="4" />}
                  </g>
                </svg>
              </Reveal>
              <div className="mx-auto mt-4 grid max-w-[96rem] items-baseline gap-x-8 gap-y-1 px-5 md:grid-cols-[1.4fr_0.6fr_1fr_1fr] md:px-10">
                <h3 className="font-bricolage text-4xl font-extrabold tracking-tight md:text-5xl">{n}</h3>
                <p className="font-space-grotesk text-3xl font-bold text-[#ff9a6b]">{th}</p>
                <p className="font-space-grotesk text-xl">{use}</p><p className="font-space-grotesk text-xl">{note}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Green() {
  const f = [
    [Recycle, "92% recycled fibre", "FSC-certified kraft liners, fully kerbside recyclable."],
    [Printer, "Water-based inks", "Up to 4-colour flexo with no solvent emissions."],
    [Ruler, "Right-sized design", "Our designers cut void fill by 30% on average."],
  ] as const;
  return (
    <section id="green" className={`bg-[#e8d9c0] px-5 py-24 md:px-10 ${kraft}`}>
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center"><Stamp className="-rotate-1 text-[#1f1f1f]">Packaging that comes back around</Stamp></Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {f.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="text-center font-space-grotesk">
              <span className="mx-auto grid size-16 place-items-center rounded-full border-2 border-dashed border-[#b5441b] text-[#b5441b]"><Icon className="size-7" aria-hidden /></span>
              <h3 className="mt-4 font-bricolage text-2xl font-bold text-[#1f1f1f]">{t}</h3>
              <p className="mt-2 text-[#1f1f1f]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Samples() {
  return (
    <section id="samples" className="bg-[#b5441b] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-bricolage text-5xl font-extrabold text-white">Get a free sample kit</h2>
          <p className="mt-4 font-space-grotesk text-lg text-white/85">Eight box styles and every flute grade, couriered to your desk in 3 days. Then let&apos;s talk about your product.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden border-8 border-[#e8d9c0]"><Photo photo={p.tall} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className={`border-2 border-dashed border-[#1f1f1f] bg-[#e8d9c0] p-6 font-space-grotesk md:p-8 ${kraft}`}
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "volume", label: "Monthly volume", type: "select", options: ["500 – 5,000 boxes", "5,000 – 50,000", "50,000+"], required: true },
            { name: "address", label: "Courier address", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="text-xs font-bold tracking-widest text-[#1f1f1f] uppercase"
          inputClassName="border-2 border-[#1f1f1f]/30 bg-[#f3ead9] px-3.5 py-2.5 text-[#1f1f1f] focus:border-[#b5441b]"
          buttonClassName="w-full bg-[#1f1f1f] py-4 font-bold tracking-wider text-[#e8d9c0] uppercase hover:bg-[#b5441b] hover:text-white"
          submitLabel="Ship my sample kit"
          successClassName="text-[#1f1f1f]"
          successTitle="Kit packed 📦"
          successMessage="Your sample kit ships within 24 hours. Tracking will follow by email."
        />
      </div>
    </section>
  );
}

function Moq() {
  const r = [["Plain RSC boxes", "500 pcs", "5 days", 1], ["1-colour printed", "1,000 pcs", "8 days", 2], ["Full-colour mailer", "2,000 pcs", "12 days", 4], ["Custom die-cut", "3,000 pcs", "15 days", 6]] as const;
  return (
    <section id="moq" className="overflow-hidden bg-[#f3ead9] px-5 py-24 font-space-grotesk text-[#1f1f1f] md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="max-w-4xl font-bricolage text-5xl leading-[0.9] font-extrabold tracking-[-0.055em] md:text-8xl">Minimum orders &amp; lead times</h2>
        {/* one carton on the pallet for every 500 pieces */}
        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
          {r.map(([t, m, l, n], i) => (
            <li key={t}>
              <div className="mx-auto flex max-w-64 flex-col items-center" aria-hidden>
                <div className="flex w-full flex-wrap-reverse justify-center gap-1">{Array.from({ length: n }, (_, k) => <Reveal key={k} variant="down" delay={i * 0.1 + k * 0.07} className="relative h-24 w-[48%] bg-[#c99b62] shadow-[inset_0_-8px_0_#0002]"><span className="absolute top-0 left-1/2 h-6 w-8 -translate-x-1/2 bg-[#efe0c2]" /></Reveal>)}</div>
                <span className="mt-1 h-4 w-full bg-[#7c5228]" /><span className="flex w-full justify-between">{[0, 1, 2].map((k) => <span key={k} className="h-5 w-9 bg-[#7c5228]" />)}</span>
              </div>
              <h3 className="mt-7 border-t-[5px] border-[#1f1f1f] pt-4 text-xl font-bold">{t}</h3>
              <p className="font-bricolage text-5xl font-extrabold tracking-tight">{m}</p>
              <p className="mt-1 text-xl font-medium text-[#a13a14]">Lead time {l}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#e8d9c0] px-5 py-24 font-space-grotesk md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-bricolage text-5xl font-extrabold text-[#1f1f1f]">Packing questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Can you print my logo?", content: "Yes, flexo printing in up to 4 colours, or digital full-colour for short runs. We send a dieline and proof before printing." },
              { title: "Which board should I choose?", content: "3-ply for light e-commerce, 5-ply for heavier goods and export, 7-ply for machinery. Send product weight and we'll recommend." },
              { title: "Is your board recyclable?", content: "All our corrugated board is fully recyclable and made with recycled kraft liners." },
            ]}
            itemClassName="mb-3 border-2 border-dashed border-[#1f1f1f] bg-[#f3ead9]"
            buttonClassName="px-5 py-4 font-bold"
            panelClassName="px-5 pb-5 text-[#1f1f1f]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Carton({ children, className, delay }: { children: ReactNode; className: string; delay: number }) {
  return (
    <span className={`relative block animate-[drop-in_0.9s_cubic-bezier(0.4,0,0.4,1.25)_both] bg-[#c99b62] shadow-[inset_0_-0.12em_0_#0000001f,inset_0_0_0_2px_#00000024] ${className}`} style={{ animationDelay: `${delay}s` }}>
      <span className="absolute top-0 left-1/2 h-[0.34em] w-[1.1em] -translate-x-1/2 bg-[#efe0c2]/80" aria-hidden />
      <span className="absolute inset-x-0 top-[0.17em] h-px bg-black/30" aria-hidden />
      {children}
    </span>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f1f1f] px-5 py-10 font-space-grotesk text-sm text-[#e8d9c0]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-bricolage text-xl font-extrabold text-[#e8d9c0]">PackRight Packaging</p>
        <p>Sanand GIDC, Ahmedabad 382110 · <a href="mailto:sales@packright.in" className="hover:text-white">sales@packright.in</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B03() {
  return (
    <div className="bg-[#e8d9c0]">
      <Header />
      <main>
        <Hero />
        <Styles />
        <Grades />
        <Green />
        <Moq />
        <Faq />
        <Samples />
      </main>
      <Footer />
    </div>
  );
}
