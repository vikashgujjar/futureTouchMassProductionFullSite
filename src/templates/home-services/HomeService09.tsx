import { Droplets, Paintbrush, Shield, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { SwatchWall } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
/* PaintPerfect — "Colour Swatch": off-white canvas, a living swatch palette, paint-chip cards, Syne + Figtree. */

const p = getPhotos("home-service-09");
const links = [
  { label: "Colours", href: "#colours" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Quote", href: "#quote" },
];
const chips = ["#ef476f", "#ffd166", "#06d6a0", "#118ab2", "#073b4c", "#f78c6b", "#b388eb", "#8ac926"];

function Header() {
  return (
    <header className="bg-[#fbfaf7] font-figtree">
      <div className="flex h-2" aria-hidden>{chips.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="font-syne text-2xl font-extrabold text-[#1a1a2e]">Paint<span className="text-[#ef476f]">Perfect</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1a1a2e]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ef476f]">{l.label}</a>)}
          <a href="#quote" className="rounded-full bg-[#1a1a2e] px-5 py-2.5 text-white hover:bg-[#ef476f]">Free colour consult</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#1a1a2e]" panelClassName="bg-[#fbfaf7] text-[#1a1a2e]" linkClassName="font-syne text-5xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  const wall = [
    ["pp-coral", "Coral", "#ef476f"], ["pp-sun", "Sun", "#ffd166"], ["pp-mint", "Mint", "#06d6a0"],
    ["pp-peach", "Peach", "#f78c6b"], ["pp-lilac", "Lilac", "#b388eb"], ["pp-lime", "Lime", "#8ac926"],
  ];
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#fbfaf7] text-[#1a1a2e] [--wall:#ffd166] has-[#pp-coral:checked]:[--wall:#ef476f] has-[#pp-lilac:checked]:[--wall:#b388eb] has-[#pp-lime:checked]:[--wall:#8ac926] has-[#pp-mint:checked]:[--wall:#06d6a0] has-[#pp-peach:checked]:[--wall:#f78c6b]">
      {/* three passes of the roller, in whichever colour you choose */}
      <div className="absolute inset-0 -z-10 flex flex-col" aria-hidden>
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative flex-1">
            <span className="absolute -inset-y-px left-0 w-[104%] origin-left animate-[roll-on_1.5s_cubic-bezier(0.5,0,0.3,1)_both] bg-[var(--wall)] transition-colors duration-700 [mask-image:linear-gradient(90deg,#000_96%,transparent)]" style={{ animationDelay: `${0.2 + i * 0.55}s` }} />
            <span className="absolute inset-y-0 left-0 w-full animate-[squeegee_1.5s_cubic-bezier(0.5,0,0.3,1)_both]" style={{ animationDelay: `${0.2 + i * 0.55}s` }}><span className="absolute inset-y-1 left-0 w-10 rounded-lg bg-[#1a1a2e]/80 md:w-16" /></span>
          </div>
        ))}
      </div>
      <div className="mx-auto grid max-w-[96rem] items-end gap-12 px-5 pt-10 pb-16 md:px-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h1 className="font-syne text-[clamp(2.7rem,6.6vw,7rem)] leading-[0.88] font-extrabold tracking-[-0.055em]">Your walls, in any colour you dream up.</h1>
          <p className="mt-8 max-w-lg font-figtree text-xl font-medium">Interior and exterior painting for homes and offices in Kochi — with dust-free sanding, furniture covering and a colour consultant who visits first.</p>
          <fieldset className="mt-8">
            <legend className="font-figtree text-lg font-bold">Roll it in another colour</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {wall.map(([id, n, c]) => (
                <label key={id} className="group relative block w-16 cursor-pointer bg-white p-1.5 pb-1 shadow-lg transition hover:-translate-y-1 has-checked:-translate-y-2 has-checked:ring-4 has-checked:ring-[#1a1a2e] has-focus-visible:outline-4 has-focus-visible:outline-offset-4 has-focus-visible:outline-[#1a1a2e] md:w-20">
                  <input type="radio" name="hero-wall" id={id} defaultChecked={id === "pp-sun"} className="sr-only" />
                  <span className="block h-14 md:h-16" style={{ background: c }} /><span className="block pt-1 font-figtree text-sm font-semibold">{n}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <a href="#colours" className="mt-9 inline-block rounded-full bg-[#1a1a2e] px-8 py-5 font-figtree text-lg font-bold text-white hover:bg-white hover:text-[#1a1a2e]">Try colours on a wall</a>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] rotate-2 overflow-hidden border-[14px] border-white shadow-[0_40px_70px_-30px_#1a1a2e]">
          <Photo photo={p.tall} priority sizes="(min-width:1024px) 36vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </div>
      </div>
    </section>
  );
}

function Colours() {
  return (
    <section id="colours" className="bg-[#f1eee8] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-syne text-5xl font-extrabold text-[#1a1a2e]">Paint the room before we do</h2>
          <p className="mt-3 font-figtree text-[#1a1a2e]/65">Tap a swatch to see it on the wall. Our consultant will bring real samples to test in your light.</p>
        </Reveal>
        <SwatchWall />
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="bg-[#1a1a2e] py-4">
      <Marquee speed={30}>
        {chips.map((c, i) => (
          <span key={c} className="mx-6 flex items-center gap-3 font-syne text-2xl font-extrabold text-white">
            <span className="size-6 rounded-full" style={{ background: c }} />
            {["Interiors", "Exteriors", "Textures", "Waterproofing", "Wood polish", "Wallpaper", "Stencils", "Metal enamel"][i]}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

function Services() {
  const s = [
    [Paintbrush, "Interior painting", "Putty, primer and two coats. Low-VOC, odour-free paints.", "₹22 / sq ft", "#ef476f", p.about],
    [Droplets, "Exterior & waterproofing", "Elastomeric coatings rated for Kerala monsoons.", "₹34 / sq ft", "#4cc3e8", p.cta],
    [Sparkles, "Textures & accent walls", "Lime plaster, Venetian and stencilled feature walls.", "₹90 / sq ft", "#ffd166", p.gallery[1]],
    [Shield, "Wood & metal finishes", "PU polish for doors, enamel for grilles and gates.", "₹45 / sq ft", "#06d6a0", p.gallery[3]],
  ] as const;
  return (
    <section id="services" className="overflow-hidden bg-[#fbfaf7] px-5 py-24 text-[#1a1a2e] md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="font-syne text-5xl leading-[0.9] font-extrabold tracking-[-0.055em] sm:text-7xl md:text-9xl">Services</h2>
        {/* a colour fan deck, opened on the table */}
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:flex lg:justify-center lg:gap-0 lg:pt-10 lg:pb-16">
          {s.map(([Icon, t, d, pr, c, ph], i) => (
            <li key={t} className={`relative overflow-hidden rounded-2xl shadow-[0_24px_50px_-24px_#1a1a2e] transition duration-500 lg:w-[24.5%] lg:origin-bottom lg:hover:z-10 lg:hover:-translate-y-8 lg:hover:rotate-0 ${["lg:-rotate-6 lg:translate-y-8", "lg:-ml-6 lg:-rotate-2", "lg:-ml-6 lg:rotate-2", "lg:-ml-6 lg:rotate-6 lg:translate-y-8"][i]}`} style={{ background: c }}>
              <div className="relative aspect-[4/3]"><Photo photo={ph} sizes="(min-width:1024px) 26vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <div className="p-7 lg:min-h-[21rem]">
                <Icon className="size-9" aria-hidden />
                <h3 className="mt-4 font-syne text-3xl leading-[0.95] font-extrabold tracking-tight lg:text-[clamp(1.2rem,1.7vw,1.8rem)]">{t}</h3>
                <p className="mt-3 font-figtree text-lg font-medium">{d}</p>
                <p className="mt-5 font-figtree text-2xl font-extrabold">{pr}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["Colour consult", "A consultant visits with 40 sample pots and tests your shortlist on the wall.", "#ef476f"],
    ["Prep & protect", "Furniture moved and wrapped, floors covered, cracks filled and sanded dust-free.", "#ffd166"],
    ["Paint", "Primer plus two finish coats by a trained crew, with a daily supervisor check.", "#06d6a0"],
    ["Clean & inspect", "We clean up, put furniture back and walk the rooms with you before we leave.", "#118ab2"],
  ];
  return (
    <section id="process" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <Reveal><h2 className="font-syne text-3xl font-extrabold break-words text-[#1a1a2e] sm:text-5xl">The PaintPerfect way</h2></Reveal>
          <ol className="mt-10 space-y-5">
            {s.map(([t, d, c], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="flex gap-5 font-figtree">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl font-syne text-xl font-extrabold text-[#1a1a2e]" style={{ background: c }}>{i + 1}</span>
                <div><h3 className="font-syne text-xl font-bold text-[#1a1a2e]">{t}</h3><p className="text-[#1a1a2e]/65">{d}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative aspect-[3/4] overflow-hidden rounded-3xl"><Photo photo={p.hero} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <Reveal variant="clip" delay={0.1} className="relative mt-12 aspect-[3/4] overflow-hidden rounded-3xl"><Photo photo={p.gallery[2]} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section id="quote" className="bg-[#1a1a2e] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-syne text-5xl font-extrabold text-white">Book a free colour consult</h2>
          <p className="mt-4 font-figtree text-white/70">Fixed quote after the visit. 1-year warranty on interiors, 5 years on exterior waterproofing.</p>
          <div className="mt-8 flex flex-wrap gap-2">{chips.map((c) => <span key={c} className="size-10 rounded-full" style={{ background: c }} />)}</div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-[#fbfaf7] p-6 font-figtree md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "job", label: "Job", type: "select", options: ["Full home interior", "A few rooms", "Exterior & waterproofing", "Accent / texture wall", "Office or shop"], required: true, half: true },
            { name: "bhk", label: "Home size", type: "select", options: ["1 BHK", "2 BHK", "3 BHK", "4 BHK+", "Villa"], half: true },
            { name: "colours", label: "Colours you love (from the swatch wall or anywhere)", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#1a1a2e]"
          inputClassName="rounded-2xl border-2 border-[#1a1a2e]/10 bg-white px-4 py-3 text-[#1a1a2e] focus:border-[#ef476f]"
          buttonClassName="w-full rounded-full bg-[#ef476f] py-4 font-bold text-white hover:bg-[#1a1a2e]"
          submitLabel="Book consult"
          successClassName="text-[#1a1a2e]"
          successTitle="Colour us excited 🎨"
          successMessage="Your consultant will call to fix a visit within 24 hours."
        />
      </div>
    </section>
  );
}

function Finishes() {
  const f = [
    ["Matte", "Hides wall flaws, perfect for bedrooms.", "₹18 / sq ft", "#ef476f", "none"],
    ["Eggshell", "Soft sheen that wipes clean easily.", "₹22 / sq ft", "#ffd166", "radial-gradient(ellipse at 34% 28%,#ffffff77,transparent 52%)"],
    ["Satin", "Durable for kitchens and kids' rooms.", "₹26 / sq ft", "#06d6a0", "radial-gradient(ellipse 30% 16% at 34% 26%,#fff,transparent),linear-gradient(130deg,#ffffff66 18%,transparent 42%,#00000022 90%)"],
    ["Texture", "Hand-trowelled feature walls.", "₹90 / sq ft", "#4cc3e8", "repeating-conic-gradient(from 20deg at 40% 60%,#ffffff44 0 7deg,transparent 7deg 15deg,#00000018 15deg 20deg)"],
  ];
  return (
    <section id="finishes" className="overflow-hidden bg-[#1a1a2e] px-5 py-24 font-figtree text-white md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="font-syne text-5xl leading-[0.9] font-extrabold tracking-[-0.055em] sm:text-7xl md:text-9xl">Pick your finish</h2>
        {/* four open tins, seen from above; only the sheen changes */}
        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {f.map(([t, d, pr, c, sheen], i) => (
            <li key={t} className="group">
              <Reveal variant="scale" delay={i * 0.08}>
                <div className="relative mx-auto aspect-square w-full max-w-[24rem] rounded-full bg-[conic-gradient(#f4f4f6,#8d8f9a,#fff,#9a9ca8,#f4f4f6)] p-[7%] shadow-[0_40px_60px_-30px_#000]">
                  <div className="size-full rounded-full shadow-[inset_0_14px_22px_#0006] transition-transform duration-700 group-hover:rotate-45" style={{ backgroundColor: c, backgroundImage: sheen }} />
                </div>
              </Reveal>
              <div className="mt-6 flex items-baseline justify-between gap-3"><h3 className="font-syne text-3xl font-extrabold">{t}</h3><p className="font-bold whitespace-nowrap" style={{ color: c }}>{pr}</p></div>
              <p className="mt-1 text-lg">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-base">Labour and two coats of premium emulsion, with putty touch-ups. Furniture covering included.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#fbfaf7] px-5 py-24 font-figtree md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-syne text-4xl sm:text-5xl font-extrabold text-[#1a1a2e]">Paint questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How long does a 2BHK repaint take?", content: "Four to five days, including masking, putty, primer and two coats." },
              { title: "Is the paint low-odour?", content: "Yes. We use low-VOC emulsions, so most families stay home during the work." },
              { title: "Can I see colours on my wall first?", content: "Our team paints free sample patches of up to three shades before you decide." },
            ]}
            itemClassName="mb-3 rounded-2xl border border-[#1a1a2e]/10 bg-white"
            buttonClassName="px-6 py-5 font-syne font-bold text-[#1a1a2e]"
            panelClassName="px-6 pb-5 text-[#1a1a2e]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#fbfaf7] px-5 py-10 font-figtree text-sm text-[#1a1a2e]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-syne text-xl font-extrabold text-[#1a1a2e]">Paint<span className="text-[#ef476f]">Perfect</span></p>
        <p>MG Road, Ernakulam, Kochi · <a href="tel:+914843005566" className="hover:text-[#ef476f]">0484 300 5566</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function HomeService09() {
  return (
    <div className="bg-[#fbfaf7]">
      <Header />
      <main>
        <Hero />
        <Colours />
        <Ticker />
        <Services />
        <Process />
        <Finishes />
        <Faq />
        <Quote />
      </main>
      <Footer />
    </div>
  );
}
