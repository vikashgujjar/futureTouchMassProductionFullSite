import { Gem, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { SplitWords, Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Kala Accessories — "Jewel Box": emerald velvet, gold leaf, Prata + Manrope. */

const p = getPhotos("boutique-07");
const links = [
  { label: "Jewellery", href: "#vault" },
  { label: "Handbags", href: "#vault" },
  { label: "Craft", href: "#craft" },
  { label: "Private viewing", href: "#viewing" },
];
const velvet = "bg-[#0d3b2e] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]";
const leaf = "bg-gradient-to-br from-[#b8913f] via-[#f3dc95] to-[#a77f32]";

function Header() {
  return (
    <header className={`${velvet} font-manrope`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <a href="#top" className="flex items-center gap-2 font-prata text-2xl text-[#f6f0e2]">
          <Gem className="size-5 text-[#e2c275]" aria-hidden /> Kala
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-xs tracking-[0.3em] text-[#f6f0e2]/70 uppercase md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-[#e2c275]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#e2c275]" panelClassName={`${velvet} text-[#f6f0e2]`} linkClassName="font-prata text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  /* The jewel box: its lid lifts, light spills out, sparkles catch. */
  return (
    <section id="top" className={`relative overflow-clip ${velvet} px-5 pt-6 pb-24 text-[#f6f0e2]`}>
      <div className="relative mx-auto max-w-[1500px] text-center">
        <p className="font-manrope text-sm tracking-[0.2em] text-[#ecd08a] uppercase">Fine jewellery &amp; leather · Kolkata</p>
        <h1 className="relative z-20 mt-4 font-prata text-[clamp(3rem,10.4vw,10.4rem)] leading-[0.92] tracking-[-0.055em]">
          <SplitWords text="Small things," className="block" />
          <span className={`${leaf} block bg-clip-text pb-[0.12em] text-transparent`}>kept forever.</span>
        </h1>
        <div className="relative z-10 mx-auto mt-4 max-w-4xl [perspective:1400px]">
          <div className="absolute -inset-x-40 -top-40 bottom-1/2 animate-[glow-in_2.6s_ease-out_0.5s_both] bg-[radial-gradient(ellipse_at_50%_100%,#f3dc95aa,transparent_62%)]" aria-hidden />
          {/* lid */}
          <div className="absolute inset-x-0 top-0 z-10 h-full origin-top animate-[lid_2.2s_cubic-bezier(.6,0,.2,1)_0.2s_both] border-[10px] border-[#c9a04d] bg-[#0a2d23] [backface-visibility:hidden]" aria-hidden><span className="absolute inset-4 grid place-items-center border border-[#e2c275]/70 font-prata text-7xl text-[#e2c275]">K</span></div>
          <div className={`relative ${leaf} p-2.5 shadow-[0_50px_90px_-20px_#000a]`}>
            <Photo photo={p.gallery[0]} priority sizes="(min-width:900px) 56rem, 100vw" frameClassName="aspect-[4/3] md:aspect-[2/1]" className="contrast-110" />
            {[[18, 30], [36, 62], [58, 26], [74, 55], [88, 22]].map(([x, y], i) => (<span key={x} className="absolute size-10 animate-[twinkle_2.8s_ease-in-out_infinite] bg-[radial-gradient(#fff,transparent_60%)] [clip-path:polygon(50%_0,56%_44%,100%_50%,56%_56%,50%_100%,44%_56%,0_50%,44%_44%)]" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.55}s` }} aria-hidden />))}
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-6 md:flex-row md:text-left">
          <p className="max-w-md font-manrope text-[#f6f0e2]/90">Polki, temple and contemporary gold alongside hand-stitched leather bags — chosen one piece at a time for our Park Street jewel box.</p>
          <a href="#vault" className={`shrink-0 ${leaf} fx-sheen px-8 py-4 font-manrope text-xs font-bold tracking-[0.2em] text-[#0d3b2e] uppercase`}>Open the vault</a>
        </div>
      </div>
    </section>
  );
}

function Piece({ t, pr, photo }: { t: string; pr: string; photo: typeof p.hero }) {
  return (
    <Tilt className="group bg-[#f6f0e2] p-3 shadow-xl">
      <Photo photo={photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-square" />
      <div className="flex items-baseline justify-between px-1 pt-4 pb-1">
        <p className="font-prata text-lg text-[#0d3b2e]">{t}</p>
        <p className="font-manrope text-sm text-[#0d3b2e]/60">{pr}</p>
      </div>
    </Tilt>
  );
}

function Vault() {
  return (
    <section id="vault" className="bg-[#f6f0e2] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-prata text-5xl text-[#0d3b2e]">The vault</h2>
        <Tabs
          listClassName="mt-10 mb-12 justify-center gap-2"
          tabClassName="px-6 py-2.5 font-manrope text-xs tracking-[0.3em] text-[#0d3b2e] uppercase"
          activeClassName="text-[#f6f0e2]!"
          indicatorClassName="bg-[#0d3b2e]"
          tabs={[
            {
              label: "Jewellery",
              content: (
                <div className="grid gap-6 md:grid-cols-3">
                  <Piece t="Ruby solitaire ring" pr="₹1,12,000" photo={p.gallery[3]} />
                  <Piece t="Sapphire drops" pr="₹68,500" photo={p.gallery[5]} />
                  <Piece t="Gold hoop trio" pr="₹42,000" photo={p.gallery[2]} />
                </div>
              ),
            },
            {
              label: "Handbags",
              content: (
                <div className="grid gap-6 md:grid-cols-3">
                  <Piece t="Quilted chain bag" pr="₹34,000" photo={p.gallery[1]} />
                  <Piece t="Tan doctor bag" pr="₹28,500" photo={p.gallery[4]} />
                  <Piece t="Gold-clasp clutch" pr="₹19,800" photo={p.s.accessories} />
                </div>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}

function Craft() {
  return (
    <section id="craft" className={`${velvet} px-5 py-24 text-[#f6f0e2]`}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.tall} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5]" />
        </Reveal>
        <div>
          <Sparkles className="size-8 text-[#e2c275]" aria-hidden />
          <h2 className="mt-6 font-prata text-4xl">Hallmarked. Certified. Explained.</h2>
          <p className="mt-6 font-manrope leading-relaxed text-[#f6f0e2]/75">Every diamond over 0.3 carat comes with an independent lab certificate, and every gold piece is hallmarked for purity. We&apos;ll sit with you under the loupe and explain exactly what you&apos;re buying — cut, clarity, carat and karat.</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 font-manrope text-sm">
            {["916 & 750 hallmarked gold", "Lab-certified diamonds", "Lifetime cleaning", "80% buy-back value"].map((x) => (
              <li key={x} className="border-l-2 border-[#e2c275] pl-3">{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Viewing() {
  return (
    <section id="viewing" className="bg-[#f6f0e2] px-5 py-24">
      <div className={`mx-auto max-w-3xl ${leaf} p-1`}>
        <div className="bg-[#f6f0e2] p-8 md:p-12">
          <h2 className="text-center font-prata text-4xl text-[#0d3b2e]">Private viewing</h2>
          <p className="mt-3 text-center font-manrope text-sm text-[#0d3b2e]/60">One-to-one in our salon, with champagne or chai.</p>
          <ContactForm
            className="mt-10 font-manrope"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "interest", label: "Interested in", type: "select", options: ["Engagement & bridal", "Everyday gold", "Handbags", "Gifting"], required: true, half: true },
              { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            ]}
            labelClassName="text-xs tracking-[0.3em] text-[#0d3b2e]/70 uppercase"
            inputClassName="border border-[#0d3b2e]/20 bg-white px-4 py-3 text-[#0d3b2e] focus:border-[#0d3b2e]"
            buttonClassName="w-full bg-[#0d3b2e] py-4 text-xs font-bold tracking-[0.35em] text-[#e2c275] uppercase"
            submitLabel="Reserve viewing"
            successTitle="Your viewing is reserved ✨"
            successMessage="We'll curate a tray before you arrive."
          />
        </div>
      </div>
    </section>
  );
}

function Gifting() {
  const g = [
    ["Engagement", "Solitaires and bands, sized after the proposal for free.", "#e9f6ff,#8fc4e8,#fff,#5a94bd,#d5eefd"],
    ["Anniversary", "Eternity rings and pendants engraved with your date.", "#ff9aa9,#b0122d,#ff5a72,#6d0719,#e23a55"],
    ["For her", "Everyday gold studs, chains and tennis bracelets.", "#fff3c0,#c9973a,#f7dd8c,#8a6118,#eac562"],
    ["For him", "Cufflinks, signet rings and leather card holders.", "#8db0ff,#142c86,#4b74e6,#0b1a55,#3557c4"],
  ];
  return (
    <section id="gifting" className="overflow-clip bg-[#082820] px-5 py-24 font-manrope text-[#f6f0e2] md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="text-center font-prata text-6xl tracking-[-0.045em] text-[#ecd08a] md:text-9xl">The gift guide</h2>
        {/* four cut stones */}
        <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
          {g.map(([t, d, c], i) => { const k = c.split(","); return (
            <li key={t} className="group text-center">
              <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-56 transition duration-1000 group-hover:rotate-[45deg] group-hover:drop-shadow-[0_0_40px_#f3dc9566]" aria-hidden>
                {i === 1 ? null : null}
                <g className="fx-sway" style={vars({ "--fx-deg": "6deg", "--fx-t": `${5 + i}s` })}>
                  <path d="M60 8h80l52 52v80l-52 52H60L8 140V60Z" fill={k[1]} />
                  {[["M60 8h80l-16 36H76Z", 0], ["M140 8l52 52-36 16-32-32Z", 1], ["M192 60v80l-36-16V76Z", 3], ["M192 140l-52 52-16-36 32-32Z", 4], ["M140 192H60l16-36h48Z", 1], ["M60 192 8 140l36-16 32 32Z", 3], ["M8 140V60l36 16v48Z", 4], ["M8 60 60 8l16 36-32 32Z", 2]].map(([pt, n]) => (<path key={pt as string} d={pt as string} fill={k[n as number]} stroke="#fff" strokeOpacity="0.45" />))}
                  <path d="M76 44h48l32 32v48l-32 32H76l-32-32V76Z" fill={k[4]} stroke="#fff" strokeOpacity="0.6" />
                  <path d="M76 44h48L44 124V76Z" fill="#fff" fillOpacity="0.38" /><path d="M156 76v48l-32 32H92Z" fill="#000" fillOpacity="0.14" />
                </g>
              </svg>
              <h3 className="mt-7 font-prata text-3xl text-[#f3dc95]">{t}</h3>
              <p className="mx-auto mt-3 max-w-56">{d}</p>
            </li>
          ); })}
        </ul>
        <p className="mt-14 text-center">Every gift arrives in our emerald box with a handwritten card.</p>
      </div>
    </section>
  );
}

function Care() {
  const c = [
    ["Last on, first off", "Put jewellery on after perfume and lotion, and take it off before bed."],
    ["Store apart", "Keep each piece in its own pouch so stones don't scratch gold."],
    ["Annual check", "Bring pieces in once a year for a free clean and prong check."],
  ];
  return (
    <section id="care" className="bg-[#f6f0e2] px-5 py-24 font-manrope">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-prata text-5xl text-[#0d3b2e]">Caring for your pieces</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {c.map(([t, d], i) => (
            <Reveal key={t} variant="up" delay={i * 0.1} className="text-center">
              <div className="mx-auto h-px w-16 bg-[#b8913f]" />
              <h3 className="mt-6 font-prata text-2xl text-[#0d3b2e]">{t}</h3>
              <p className="mt-3 text-[#0d3b2e]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#0d3b2e] px-5 py-24 font-manrope text-[#f6f0e2]">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-prata text-5xl text-[#e2c275]">Questions</h2>
        <Reveal className="mt-12">
          <Accordion
            items={[
              { title: "Is your gold hallmarked?", content: "Every gold piece carries a hallmark showing its purity and a unique ID." },
              { title: "Can I exchange or resize?", content: "Free resizing within 60 days, and lifetime exchange at the current gold rate." },
              { title: "Do diamonds come certified?", content: "Diamonds over 0.3 carat come with an independent lab certificate." },
            ]}
            itemClassName="border-b border-[#e2c275]/30"
            buttonClassName="py-5 font-prata text-xl text-[#f3dc95]"
            panelClassName="pb-5 text-[#f6f0e2]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={`${velvet} px-5 py-12 text-center font-manrope text-xs tracking-[0.25em] text-[#f6f0e2]/60 uppercase`}>
      <p className={`font-prata text-5xl tracking-normal normal-case ${leaf} bg-clip-text text-transparent`}>Kala</p>
      <p className="mt-4">22 Park Street, Kolkata 700016 · <a href="tel:+913340112233" className="hover:text-[#e2c275]">033 4011 2233</a></p>
      <p className="mt-6">© 2026 Kala Accessories</p>
    </footer>
  );
}

export default function Boutique07() {
  return (
    <div className="bg-[#0d3b2e]">
      <Header />
      <main>
        <Hero />
        <Vault />
        <Craft />
        <Gifting />
        <Care />
        <Faq />
        <Viewing />
      </main>
      <Footer />
    </div>
  );
}
