import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { Lightbox } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import type { LightboxItem } from "./Lightbox";

/* Frame & Light — "Photo Portfolio": black box, ultra-condensed giant type, greyscale-to-colour grid with lightbox. Six Caps + Inter Tight. */

const p = getPhotos("professional-05");
const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Book", href: "#book" },
];

const work: LightboxItem[] = [
  { photo: p.gallery[3], title: "Noor", series: "Portraits", span: "row-span-2" },
  { photo: p.gallery[5], title: "Direction", series: "Behind the scenes", span: "md:col-span-2" },
  { photo: p.gallery[0], title: "Reach", series: "Editorial" },
  { photo: p.gallery[2], title: "Set 14", series: "Studio" },
  { photo: p.gallery[1], title: "Body", series: "Still life" },
  { photo: p.gallery[4], title: "Archive", series: "Still life" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 mix-blend-difference">
      <div className="flex items-center justify-between px-5 py-5 font-inter-tight text-sm text-[#f2f2f2] md:px-10">
        <a href="#top" className="font-six-caps text-4xl leading-none tracking-wide">FRAME&amp;LIGHT</a>
        <nav aria-label="Primary" className="hidden gap-8 uppercase md:flex">
          {links.map((l, i) => <a key={l.href} href={l.href} className="hover:opacity-60"><span className="text-[#7a7a7a]">0{i + 1}</span> {l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f2f2f2]" panelClassName="bg-[#0a0a0a] text-[#f2f2f2]" linkClassName="font-six-caps text-7xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate h-svh min-h-[40rem] overflow-hidden bg-[#0a0a0a]">
      <Photo photo={p.hero} priority sizes="100vw" className="animate-[expose_2.2s_ease-out_.5s_both] object-cover" frameClassName="absolute inset-0 -z-20" />
      {/* the iris opens */}
      <svg viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full" aria-hidden>
        <defs><linearGradient id="p05-blade" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#3a3a3a" /><stop offset="0.25" stopColor="#151515" /><stop offset="1" stopColor="#050505" /></linearGradient></defs>
        <g className="animate-[iris-spin_2.2s_cubic-bezier(.65,0,.2,1)_.3s_both]">
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 40})`}><path d="M0 -190L190 -190V60L0 190Z" fill="url(#p05-blade)" stroke="#5a5a5a" strokeWidth="0.35" className="animate-[iris_2.2s_cubic-bezier(.65,0,.2,1)_.3s_both]" style={{ transform: "translateX(51px)" }} /></g>
          ))}
        </g>
      </svg>
      <h1 className="absolute inset-x-0 top-1/2 -translate-y-[48%] text-center font-six-caps text-[clamp(11rem,38.5vw,46rem)] leading-[0.74] whitespace-nowrap text-white mix-blend-difference max-md:text-[62vw]"><span className="max-md:block">FRAME</span><span className="max-md:hidden">&amp;</span><span className="max-md:block"><span className="md:hidden">&amp;</span>LIGHT</span></h1>
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 px-5 pb-24 font-inter-tight text-lg text-white md:px-10 md:pb-8">
        <p className="max-w-xs leading-tight">Portrait, editorial and commercial photography. Studio in Bandra West, Mumbai.</p>
        <a href="#work" className="border-b-2 border-white pb-1 font-semibold hover:opacity-70">See the work</a>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="bg-[#0a0a0a] px-2 py-24 md:px-4">
      <Reveal className="mb-8 flex items-end justify-between px-3 md:px-6">
        <h2 className="font-six-caps text-8xl leading-none text-[#f2f2f2] md:text-[10rem]">SELECTED WORK</h2>
        <p className="font-inter-tight text-sm text-[#7a7a7a]">(6) · click to view</p>
      </Reveal>
      <Lightbox items={work} />
    </section>
  );
}

function Services() {
  const s = [
    ["Portraits", "Personal branding, actors' headshots, family portraits.", "from ₹18,000", p.gallery[3]],
    ["Editorial", "Magazine features and lookbooks, with styling and HMU team.", "from ₹65,000 / day", p.gallery[0]],
    ["Commercial", "Campaigns and product imagery, usage licensed per channel.", "on proposal", p.gallery[1]],
    ["Studio hire", "1,800 sq ft daylight studio with cyc wall and Profoto kit.", "₹4,500 / hour", p.gallery[5]],
  ] as const;
  const holes = "h-7 bg-[radial-gradient(ellipse_9px_7px_at_50%_50%,#f2f2f2_98%,transparent)] bg-[length:32px_100%] md:h-9";
  return (
    <section id="services" className="overflow-hidden bg-[#f2f2f2] py-20 font-inter-tight text-[#0a0a0a] md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4 px-5 md:px-10">
        <h2 className="font-six-caps text-[clamp(8rem,20vw,20rem)] leading-[0.78]">SERVICES</h2>
        <p className="max-w-xs pb-2 text-lg leading-snug">Four frames, still in negative. Hover or tap one to develop it.</p>
      </div>
      {/* a strip of 35 mm */}
      <div className="mt-10 bg-[#1a100a] sm:-rotate-[1.5deg] md:-mx-6">
        <div className={holes} aria-hidden />
        <div className="grid gap-2 px-5 sm:grid-cols-2 md:px-14 lg:grid-cols-4">
          {s.map(([t, d, pr, ph], i) => (
            <article key={t} tabIndex={0} className="group relative text-[#f2f2f2] outline-none">
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
                <Photo photo={ph} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover grayscale transition duration-1000 group-hover:filter-none group-focus:filter-none [filter:grayscale(1)_invert(1)_sepia(0.7)_saturate(1.6)_hue-rotate(-12deg)_brightness(0.8)]" frameClassName="absolute inset-0" />
              </div>
              <p className="flex justify-between py-1.5 text-sm font-semibold text-[#f0a030]" aria-hidden><span>▸ {21 + i}</span><span>{21 + i}A</span></p>
              <h3 className="font-six-caps text-8xl leading-[0.8] md:text-9xl">{t.toUpperCase()}</h3>
              <p className="mt-3 max-w-xs text-lg leading-snug">{d}</p>
              <p className="mt-2 pb-5 text-lg font-semibold text-[#f0a030]">{pr}</p>
            </article>
          ))}
        </div>
        <div className={holes} aria-hidden />
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-[#0a0a0a] py-24">
      <div className="border-y border-[#f2f2f2]/15 py-6">
        <Marquee speed={40}>
          {["Portraits", "Editorial", "Campaigns", "Lookbooks", "Headshots", "Still life"].map((t) => (
            <span key={t} className="mx-10 font-six-caps text-6xl text-[#7a7a7a]">{t.toUpperCase()} ✦</span>
          ))}
        </Marquee>
      </div>
      <div className="mx-auto mt-20 grid max-w-7xl gap-10 px-5 md:grid-cols-3 md:px-10">
        {([[p.team[0], "Ritika Sen", "Founder · portraits"], [p.team[1], "Zoya Merchant", "Editorial & fashion"], [p.team[2], "Arjun Pillai", "Commercial & still life"]] as const).map(([ph, n, r], i) => (
          <Reveal key={n} delay={i * 0.1} className="font-inter-tight">
            <div className="relative aspect-[3/4] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover grayscale transition duration-700 hover:grayscale-0" frameClassName="absolute inset-0" /></div>
            <h3 className="mt-4 font-six-caps text-5xl leading-none text-[#f2f2f2]">{n.toUpperCase()}</h3>
            <p className="text-sm text-[#7a7a7a]">{r}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#0a0a0a] px-5 pb-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 border-t border-[#f2f2f2]/15 pt-20 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-six-caps text-[9rem] leading-[0.8] text-[#f2f2f2] md:text-[12rem]">BOOK A<br />SHOOT</h2>
          <p className="mt-6 font-inter-tight text-sm text-[#7a7a7a]">hello@frameandlight.in · +91 98190 44120</p>
        </Reveal>
        <ContactForm
          className="font-inter-tight"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "type", label: "Shoot type", type: "select", options: ["Portrait", "Editorial", "Commercial", "Studio hire"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", half: true },
            { name: "brief", label: "Brief / mood references", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-xs tracking-widest text-[#7a7a7a] uppercase"
          inputClassName="border-b border-[#f2f2f2]/25 bg-transparent px-0 py-2.5 text-[#f2f2f2] focus:border-[#f2f2f2]"
          buttonClassName="w-full bg-[#f2f2f2] py-4 text-sm tracking-widest text-[#0a0a0a] uppercase hover:bg-[#7a7a7a]"
          submitLabel="Send enquiry"
          successClassName="text-[#f2f2f2]"
          successTitle="Got it."
          successMessage="We'll reply with availability and a quote within 24 hours."
        />
      </div>
    </section>
  );
}

function Rates() {
  const r = [
    ["Portrait", "₹18,000", "2 hrs · 1 location · 25 edited images", 25],
    ["Brand day", "₹65,000", "Full day · team, product and space · 80 images", 80],
    ["Editorial", "On request", "Concept, styling, crew and usage rights", 0],
  ] as const;
  return (
    <section id="rates" className="bg-[#0a0a0a] px-5 py-20 font-inter-tight text-[#f2f2f2] md:px-10 md:py-28">
      <h2 className="font-six-caps text-[clamp(8rem,20vw,20rem)] leading-[0.78]">RATES</h2>
      <div className="mt-10 border-t border-[#f2f2f2]/40">
        {r.map(([t, price, d, n]) => (
          <div key={t} className="grid items-center gap-x-10 gap-y-4 border-b border-[#f2f2f2]/40 py-8 md:grid-cols-[1.1fr_1fr_1.2fr]">
            <h3 className="font-six-caps text-[clamp(6rem,12vw,12rem)] leading-[0.78]">{t.toUpperCase()}</h3>
            <div><p className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">{price}</p><p className="mt-2 text-lg text-[#c9c9c9]">{d}</p></div>
            {/* one tile for every picture you take home */}
            <Reveal variant="clip-x"><div className="flex flex-wrap gap-1.5" aria-hidden={n > 0}>{n ? Array.from({ length: n }, (_, i) => <span key={i} className="h-3.5 w-5 bg-[#f2f2f2] md:h-4 md:w-6" />) : <span className="text-lg text-[#c9c9c9]">As many frames as the story needs.</span>}</div></Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f2f2f2] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-six-caps text-8xl leading-none text-[#0a0a0a] md:text-[10rem]">FAQ</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "When will I get my photos?", content: "A preview gallery within 48 hours, and final edited images within 10 working days." },
              { title: "Do you travel?", content: "Yes, anywhere in India and abroad. Travel and stay are billed at cost." },
              { title: "Who owns the images?", content: "You get a perpetual licence for the agreed use. Wider commercial or advertising use is quoted separately." },
            ]}
            itemClassName="border-b border-[#0a0a0a]/20"
            buttonClassName="py-5 text-lg text-[#0a0a0a]"
            panelClassName="pb-5 text-[#0a0a0a]/65"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] px-5 py-8 font-inter-tight text-xs text-[#7a7a7a] md:px-10">
      <div className="flex flex-col justify-between gap-2 border-t border-[#f2f2f2]/15 pt-6 md:flex-row">
        <p>© 2026 Frame &amp; Light Studio</p>
        <p>All images © their photographers. Do not reproduce without permission.</p>
      </div>
    </footer>
  );
}

export default function Professional05() {
  return (
    <div className="bg-[#0a0a0a]">
      <Header />
      <main>
        <Hero />
        <Work />
        <Services />
        <Studio />
        <Rates />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
