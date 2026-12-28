import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import { Spotlight } from "@/components/fx/Spotlight";
/* Ohm & Co. — "Craftsman Editorial": paper, copper accents, magazine-style serif storytelling. */

const p = getPhotos("plumber-10");
const links = [
  { label: "Craft", href: "#craft" },
  { label: "Journal", href: "#journal" },
  { label: "Commissions", href: "#commissions" },
  { label: "Studio", href: "#studio" },
];

function Header() {
  return (
    <header className="border-b border-[#1c1a17]/20 bg-[#f3efe9] font-hanken">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 text-xs tracking-[0.2em] text-[#1c1a17]/60 uppercase">
        <span>Est. 2009 · Goa</span>
        <span className="hidden md:inline">Lighting & electrical craftsmen</span>
        <span>Vol. XVII</span>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-[#1c1a17]/20 px-5 py-6">
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#1c1a17] lg:flex">
          {links.slice(0, 2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#b4652d]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#top" className="font-newsreader text-4xl text-[#1c1a17] italic md:text-5xl">
          Ohm <span className="text-[#b4652d]">&amp;</span> Co.
        </a>
        <nav aria-label="Secondary" className="hidden gap-8 text-sm text-[#1c1a17] lg:flex">
          {links.slice(2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#b4652d]">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu
          links={links}
          variant="fullscreen"
          buttonClassName="text-[#1c1a17]"
          panelClassName="bg-[#f3efe9] text-[#1c1a17]"
          linkClassName="font-newsreader text-5xl italic"
        />
      </div>
    </header>
  );
}

function Hero() {
  /* The room is dark. A single pendant (your cursor) lights the work. */
  return (
    <section id="top" className="relative overflow-clip bg-[#14110d] text-[#f3efe9]">
      <Spotlight className="relative min-h-[100svh]">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="brightness-[0.22] saturate-50" />
        <div className="fx-spot-layer absolute inset-0" style={vars({ "--fx-r": "clamp(11rem,26vw,27rem)" })} aria-hidden>
          <Photo photo={p.hero} alt="" sizes="100vw" frameClassName="absolute inset-0" className="brightness-105 sepia-[0.25]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mx)_var(--my),#ffb65c99,transparent_24rem)] mix-blend-soft-light" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14110d] via-transparent to-[#14110d]/40" />
        {/* the pendant */}
        <div className="fx-sway pointer-events-none absolute top-0 right-[14%] h-[46%] w-24 md:right-[18%]" style={vars({ "--fx-t": "4.6s", "--fx-deg": "3deg" })} aria-hidden>
          <span className="mx-auto block h-[72%] w-[3px] bg-[repeating-linear-gradient(45deg,#d99a6c_0_4px,#7a4a22_4px_8px)]" />
          <svg viewBox="0 0 96 130" className="block w-full">
            <path d="M38 0h20v22H38Z" fill="#c88a4a" /><path d="M34 22h28l4 14H30Z" fill="#8a5a2b" />
            <path d="M34 36c-14 14-22 26-22 44a36 36 0 0 0 72 0c0-18-8-30-22-44Z" fill="#ffcf8a" fillOpacity="0.35" stroke="#ffe1b3" strokeWidth="1.5" />
            <path className="fx-blink" style={vars({ "--fx-t": "7s" })} d="M40 40 36 84l6-14 6 16 6-16 6 14-4-44" stroke="#ffd48a" strokeWidth="2.5" fill="none" />
          </svg>
          <span className="absolute -bottom-10 left-1/2 size-72 -translate-x-1/2 rounded-full bg-[#ffb65c]/25 blur-3xl" />
        </div>
        <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pt-40 pb-14">
          <h1 className="max-w-6xl font-newsreader text-[clamp(3.1rem,9.4vw,9.4rem)] leading-[0.86] font-light tracking-[-0.045em]">
            <SplitWords text="Light, wired with the" />{" "}
            <SplitWords text="patience of a cabinetmaker." delay={0.25} wordClassName="italic text-[#f0b47c]" />
          </h1>
          <div className="mt-9 flex flex-col justify-between gap-5 border-t border-[#f3efe9]/25 pt-5 font-hanken md:flex-row">
            <p className="max-w-xl text-lg text-[#f3efe9]/85">
              A small studio of electricians and lighting makers restoring heritage homes and wiring new ones — slowly,
              carefully, and built to outlast us.
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-[#f3efe9]/70"><span className="text-[#f0b47c]">The workshop, Goa.</span> Move the light around; everything here still gets used.</p>
          </div>
        </div>
      </Spotlight>
    </section>
  );
}

function Craft() {
  const c = [
    { n: "I", t: "Heritage rewiring", d: "Surface-run conduit in brass and copper, ceramic rose fittings and cloth flex — compliant wiring that respects old walls.", photo: p.s.wiring },
    { n: "II", t: "Bespoke lighting", d: "Pendants and sconces turned in our workshop from reclaimed teak, spun copper and hand-blown glass.", photo: p.s.lights },
    { n: "III", t: "Thoughtful panels", d: "Neatly dressed distribution boards with hand-lettered circuit charts. Beautiful, because someone will open it one day.", photo: p.s.panel },
  ];
  return (
    <section id="craft" className="border-t border-[#1c1a17]/20 bg-[#f3efe9] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-baseline justify-between border-b border-[#1c1a17]/20 pb-6">
          <h2 className="font-newsreader text-5xl text-[#1c1a17] italic">The craft</h2>
          <p className="font-hanken text-sm tracking-widest text-[#1c1a17]/50 uppercase">Three disciplines</p>
        </div>
        <div className="divide-y divide-[#1c1a17]/20">
          {c.map((x, i) => (
            <Reveal key={x.n} variant="fade" className="grid items-center gap-8 py-12 md:grid-cols-12">
              <p className="font-newsreader text-6xl text-[#b4652d] md:col-span-1">{x.n}</p>
              <div className={`md:col-span-5 ${i % 2 ? "md:order-last" : ""}`}>
                <h3 className="font-newsreader text-4xl text-[#1c1a17]">{x.t}</h3>
                <p className="mt-4 font-hanken text-lg leading-relaxed text-[#1c1a17]/70">{x.d}</p>
              </div>
              <Photo photo={x.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[3/2] md:col-span-6" className="sepia-[0.15]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="relative overflow-hidden bg-[#1c1a17] px-5 py-32 text-[#f3efe9]">
      <Parallax offset={80} className="absolute inset-0 opacity-30">
        <Photo photo={p.cta} sizes="100vw" frameClassName="absolute inset-0" />
      </Parallax>
      <Reveal variant="up" className="relative mx-auto max-w-4xl text-center">
        <p className="font-newsreader text-[clamp(2rem,4.5vw,3.6rem)] leading-tight font-light italic">
          &ldquo;Anyone can make a light turn on. We care about how the switch feels under your thumb, forty years from now.&rdquo;
        </p>
        <p className="mt-8 font-hanken text-sm tracking-[0.25em] text-[#d99a6c] uppercase">— Anselm D&apos;Souza, founder</p>
      </Reveal>
    </section>
  );
}

function Journal() {
  const posts = [
    { k: "Restoration", t: "Rewiring a 140-year-old Portuguese villa without chasing a single wall", d: "12 min read", photo: p.about },
    { k: "Workshop", t: "Why we still spin copper shades by hand", d: "6 min read", photo: p.gallery[0] },
    { k: "Field notes", t: "The case for warm-dim: lighting that follows the sun", d: "8 min read", photo: p.gallery[1] },
  ];
  return (
    <section id="journal" className="bg-[#f3efe9] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="border-b border-[#1c1a17]/20 pb-6 font-newsreader text-5xl text-[#1c1a17] italic">From the journal</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-12">
          {posts.map((x, i) => (
            <Reveal key={x.t} as="article" delay={i * 0.1} className={i === 0 ? "md:col-span-6" : "md:col-span-3"}>
              <a href="#commissions" className="group block">
                <Photo photo={x.photo} sizes={i === 0 ? "50vw" : "25vw"} frameClassName={i === 0 ? "aspect-[4/3]" : "aspect-[3/4]"} className="transition duration-700 group-hover:scale-105" />
                <p className="mt-4 font-hanken text-xs tracking-widest text-[#b4652d] uppercase">{x.k}</p>
                <h3 className={`mt-2 font-newsreader text-[#1c1a17] group-hover:underline ${i === 0 ? "text-3xl" : "text-xl"}`}>{x.t}</h3>
                <p className="mt-2 font-hanken text-sm text-[#1c1a17]/50">{x.d}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Commissions() {
  return (
    <section id="commissions" className="border-t border-[#1c1a17]/20 bg-[#ebe4da] px-5 py-24">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="font-newsreader text-5xl leading-tight text-[#1c1a17]">Begin a commission</h2>
          <p className="mt-6 font-hanken text-lg text-[#1c1a17]/70">
            We take on around fourteen projects a year across Goa and the Konkan coast. Tell us about your home; we
            reply personally to every letter.
          </p>
          <ul className="mt-8 space-y-3 font-hanken text-[#1c1a17]">
            {["Heritage & period homes", "New-build lighting design", "Bespoke fixtures, shipped India-wide"].map((x) => (
              <li key={x} className="flex items-center gap-3 border-b border-[#1c1a17]/15 pb-3">
                <ArrowRight className="size-4 text-[#b4652d]" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </div>
        <ContactForm
          className="font-hanken md:col-span-7"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "kind", label: "Project", type: "select", options: ["Heritage rewiring", "Lighting design", "Bespoke fixture", "Something else"], required: true, half: true },
            { name: "where", label: "Location", type: "text", required: true, half: true },
            { name: "letter", label: "Tell us about the house", type: "textarea", rows: 5, required: true },
          ]}
          inputClassName="border-0 border-b border-[#1c1a17]/30 bg-transparent px-0 py-3 text-[#1c1a17] focus:border-[#b4652d]"
          labelClassName="font-newsreader text-lg italic text-[#1c1a17]"
          buttonClassName="bg-[#1c1a17] px-10 py-4 text-sm tracking-[0.2em] text-[#f3efe9] uppercase hover:bg-[#b4652d]"
          submitLabel="Send letter"
          successTitle="Thank you for writing."
          successMessage="Anselm or Lina will reply personally within a week."
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["I.", "The visit", "We walk the house with you, listening to how you live in each room."],
    ["II.", "The drawing", "A hand-annotated lighting and circuit plan, revised until it's right."],
    ["III.", "The work", "Chased, wired and made good by the same two craftsmen, start to finish."],
    ["IV.", "The switch-on", "Every circuit tested and certified, then the first lamp lit together."],
  ];
  const drop = ["md:pt-28", "md:pt-12", "md:pt-36", "md:pt-4"];
  return (
    <section id="process" className="overflow-clip bg-[#f3efe9] pt-24 text-[#1c1a17]">
      <h2 className="px-5 text-center font-newsreader text-5xl tracking-[-0.03em] italic md:text-8xl">How a commission unfolds</h2>
      {/* four lamps on one cable, each a little brighter */}
      <div className="relative mx-auto mt-16 max-w-7xl px-5 pb-28">
        <span className="absolute inset-x-[-50vw] top-0 hidden h-[3px] bg-[#1c1a17] md:block" aria-hidden />
        <ol className="grid gap-14 md:grid-cols-4 md:gap-8">
          {s.map(([n, t, d], i) => (
            <li key={n} className="relative">
              <div className={`fx-sway hidden md:block ${drop[i]}`} style={vars({ "--fx-t": `${4 + i * 0.6}s`, "--fx-deg": "1.8deg" })} aria-hidden>
                <span className="absolute top-0 left-1/2 h-full w-0.5 -translate-x-1/2 bg-[#1c1a17]" />
              </div>
              <Reveal variant="fade" delay={i * 0.18} className="relative text-center">
                <svg viewBox="0 0 120 150" className="mx-auto w-28 md:w-36" aria-hidden>
                  <circle cx="60" cy="84" r="58" fill="#f0a548" fillOpacity={0.1 + i * 0.2} />
                  <path d="M48 10h24v20H48Z" fill="#b4652d" />
                  <path d="M46 30c-18 14-28 30-28 50a42 42 0 0 0 84 0c0-20-10-36-28-50Z" fill="#ffd28c" fillOpacity={0.25 + i * 0.24} stroke="#1c1a17" strokeWidth="2.5" />
                  <text x="60" y="96" textAnchor="middle" fontSize="30" className="font-newsreader" fontStyle="italic" fill="#1c1a17">{n.replace(".", "")}</text>
                </svg>
                <h3 className="mt-5 font-newsreader text-3xl">{t}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] font-hanken text-sm leading-relaxed text-[#1c1a17]/75">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Materials() {
  const m = [
    ["Switches", "Solid brass toggles, hand-finished in antique, satin or polished.", "bg-[linear-gradient(120deg,#5d3f18,#d9a758_30%,#8c6227_46%,#f3d08c_62%,#7d551f)]"],
    ["Flex", "Cloth-braided twisted flex in linen, rust or graphite.", "bg-[repeating-linear-gradient(45deg,#9c4a22_0_10px,#c97a4a_10px_20px,#7a3516_20px_30px)]"],
    ["Fittings", "Porcelain ceiling roses and bakelite-style lampholders.", "bg-[radial-gradient(circle_at_30%_30%,#fff,#e7e0d4_45%,#bdb3a2)]"],
    ["Cable", "Low-smoke, zero-halogen copper throughout, sized generously.", "bg-[repeating-linear-gradient(90deg,#8a3d1a_0_3px,#e08c56_3px_7px,#b85c2c_7px_12px)]"],
  ];
  return (
    <section id="materials" className="overflow-clip bg-[#1c1a17] px-5 py-24 text-[#f3efe9] md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="font-newsreader text-6xl tracking-[-0.03em] italic md:text-8xl">The materials</h2>
          <p className="max-w-md font-hanken text-[#f3efe9]/75">Things you touch every day should feel good in the hand and outlast the paint on the walls.</p>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {m.map(([k, v, tex], i) => (
            <div key={k} className={i % 2 ? "md:mt-16" : ""}>
              <Reveal variant="clip" delay={i * 0.1}>
                <div className={`fx-sheen aspect-[3/4] ${tex}`} style={vars({ "--fx-t": `${5 + i}s`, "--fx-o": 0.3 })} aria-hidden />
              </Reveal>
              <dt className="mt-5 font-newsreader text-3xl text-[#f0b47c] italic">{k}</dt>
              <dd className="mt-2 font-hanken text-sm leading-relaxed text-[#f3efe9]/80">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="studio" className="bg-[#1c1a17] px-5 pt-20 pb-10 font-hanken text-[#f3efe9]/60">
      <div className="mx-auto max-w-7xl">
        <p className="font-newsreader text-[clamp(3rem,10vw,9rem)] leading-none text-[#f3efe9] italic">
          Ohm <span className="text-[#b4652d]">&amp;</span> Co.
        </p>
        <div className="mt-12 grid gap-8 border-t border-[#f3efe9]/15 pt-8 text-sm md:grid-cols-4">
          <p>
            <span className="block text-xs tracking-widest text-[#d99a6c] uppercase">Studio</span>
            House 212, Rua de Ourém, Fontainhas, Panaji, Goa 403001
          </p>
          <p>
            <span className="block text-xs tracking-widest text-[#d99a6c] uppercase">Visits</span>
            Workshop open Thu–Sat, 10am–5pm, by appointment
          </p>
          <p>
            <span className="block text-xs tracking-widest text-[#d99a6c] uppercase">Write</span>
            <a href="mailto:studio@ohmandco.in" className="hover:text-[#f3efe9]">studio@ohmandco.in</a>
          </p>
          <p className="md:text-right">© 2026 Ohm &amp; Co. Electrical Craftsmen</p>
        </div>
      </div>
    </footer>
  );
}

export default function Plumber10() {
  return (
    <div className="bg-[#f3efe9]">
      <Header />
      <main>
        <Hero />
        <Craft />
        <Quote />
        <Journal />
        <Process />
        <Materials />
        <Commissions />
      </main>
      <Footer />
    </div>
  );
}
