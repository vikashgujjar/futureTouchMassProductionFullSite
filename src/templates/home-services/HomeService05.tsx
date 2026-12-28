import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Studio Nest Interiors — "Interior Editorial": warm white, terracotta, room-by-room tabs, oversized serif. Gloock + Hanken Grotesk. */

const p = getPhotos("home-service-05");
const links = [
  { label: "Rooms", href: "#rooms" },
  { label: "Process", href: "#process" },
  { label: "Studio", href: "#studio" },
  { label: "Start a project", href: "#start" },
];

const rooms = [
  { label: "Living", ph: p.gallery[1], t: "The Bandra living room", d: "Lime-washed walls, a sunken reading nook and a cane-and-teak sofa we designed for the space.", meta: ["1,450 sq ft apartment", "Budget ₹28L", "14 weeks"] },
  { label: "Bedroom", ph: p.gallery[2], t: "A quiet primary bedroom", d: "Upholstered headboard wall, layered linen and hidden storage under a window seat.", meta: ["Juhu", "Budget ₹9L", "8 weeks"] },
  { label: "Dining", ph: p.gallery[3], t: "Ten-seater dining for a joint family", d: "Solid sheesham table, pendant cluster and a crockery wall in fluted oak.", meta: ["Powai", "Budget ₹6L", "6 weeks"] },
  { label: "Kitchen", ph: p.s.cleaning, t: "An island kitchen that hides the mess", d: "Quartz island, tall pantry pull-outs and a separate wet kitchen behind a pocket door.", meta: ["Worli", "Budget ₹14L", "10 weeks"] },
];

function Header() {
  return (
    <header className="bg-[#f7f3ee] font-hanken">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="font-gloock text-2xl text-[#2a211c]">Studio Nest<span className="text-[#c2643f]">.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#2a211c]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#c2643f]">{l.label}</a>)}
          <a href="#start" className="flex items-center gap-1 rounded-full border border-[#2a211c] px-5 py-2.5 text-[#2a211c] hover:bg-[#2a211c] hover:text-[#f7f3ee]">Start a project <ArrowUpRight className="size-4" aria-hidden /></a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#2a211c]" panelClassName="bg-[#f7f3ee] text-[#2a211c]" linkClassName="font-gloock text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#f7f3ee] text-[#2a211c]">
      {/* a room drawn to a single vanishing point; the photo is the far wall */}
      <div className="relative h-[46rem] md:h-[calc(100svh-5rem)] md:min-h-[48rem]">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          <path d="M0 0H1000L760 300H240Z" fill="#fbf8f4" /><path d="M0 0 240 300V640L0 1000Z" fill="#e2d3c4" /><path d="M1000 0 760 300V640L1000 1000Z" fill="#d6c2b0" /><path d="M0 1000 240 640H760L1000 1000Z" fill="#c2643f" />
          <g stroke="#2a211c" strokeOpacity="0.28" strokeWidth="1" fill="none">
            {[125, 250, 375, 500, 625, 750, 875].map((x, i) => <path key={x} pathLength={1} d={`M${240 + (x / 1000) * 520} 640 ${x} 1000`} vectorEffect="non-scaling-stroke" className="fx-draw-in" style={vars({ "--fx-d": `${i * 0.08}s` })} />)}
            {[690, 760, 860].map((y) => { const k = (y - 640) / 360; return <path key={y} pathLength={1} d={`M${240 - 240 * k} ${y}H${760 + 240 * k}`} vectorEffect="non-scaling-stroke" className="fx-draw-in" />; })}
          </g>
        </svg>
        <div className="absolute top-[30%] left-[24%] h-[34%] w-[52%] overflow-hidden">
          <ScrollZoom from={1.15} to={1} className="absolute inset-0"><Photo photo={p.about} priority sizes="52vw" className="object-cover" frameClassName="absolute inset-0" /></ScrollZoom>
        </div>
        {/* pictures on the side walls, in the same perspective */}
        <div className="absolute top-[24%] left-[5%] hidden h-[46%] w-[13%] [clip-path:polygon(0_0,100%_24%,100%_80%,0_100%)] md:block"><Photo photo={p.hero} sizes="14vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        <div className="fx-sway absolute top-0 left-1/2 z-10 -ml-16 hidden w-32 md:block" style={vars({ "--fx-deg": "2.5deg", "--fx-t": "5s" })} aria-hidden>
          <span className="mx-auto block h-[31vh] w-[3px] bg-[#2a211c]" /><span className="block h-16 rounded-t-full bg-[#2a211c]" /><span className="mx-auto -mt-1 block h-4 w-24 rounded-b-full bg-[#ffe2ad] shadow-[0_30px_80px_30px_#ffe2adaa]" />
        </div>
        <h1 className="absolute inset-0 text-center font-gloock text-[clamp(3.2rem,11.4vw,11.6rem)] leading-[0.84] tracking-[-0.035em] [word-spacing:0.12em]">
          <span className="absolute inset-x-0 top-[6%] md:top-[5%]">Homes with a </span>
          <span className="absolute inset-x-0 bottom-[14%] text-white md:bottom-[9%]">point of view.</span>
        </h1>
      </div>
      <p className="mx-auto max-w-4xl px-5 py-14 text-center font-hanken text-xl leading-relaxed md:text-3xl">A Mumbai interior studio designing warm, livable homes — from a single room to a whole villa — with furniture we make ourselves.</p>
    </section>
  );
}

function Rooms() {
  return (
    <section id="rooms" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-gloock text-5xl text-[#2a211c] md:text-6xl">Room by room</h2>
          <p className="font-hanken text-sm text-[#2a211c]/60">Recent projects, 2024 – 26</p>
        </Reveal>
        <Tabs
          listClassName="mt-10 flex flex-wrap gap-6 border-b border-[#2a211c]/15 font-hanken"
          tabClassName="pb-3 text-lg text-[#2a211c]/55"
          activeClassName="text-[#2a211c]!"
          indicatorClassName="top-auto! h-0.5 bg-[#c2643f]"
          panelClassName="mt-10"
          tabs={rooms.map((r) => ({
            label: r.label,
            content: (
              <div className="grid items-end gap-10 md:grid-cols-[1.6fr_1fr]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
                  <Photo photo={r.ph} sizes="(min-width:768px) 60vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
                <div className="font-hanken">
                  <h3 className="font-gloock text-4xl text-[#2a211c]">{r.t}</h3>
                  <p className="mt-4 text-[#2a211c]/70">{r.d}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {r.meta.map((m) => <li key={m} className="rounded-full bg-[#f7f3ee] px-3 py-1.5 text-sm text-[#2a211c]">{m}</li>)}
                  </ul>
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["Brief & measure", "A two-hour home visit, a mood conversation and a full measured survey.", "bg-[#efe6da] text-[#2a211c] md:-rotate-2"],
    ["Concept", "Layouts, a material board and 3D views of every room. Two rounds of revisions.", "bg-[#8d9b82] text-[#1a1f16] md:rotate-1 md:mt-14"],
    ["Make", "Our workshop in Bhiwandi builds the joinery; we manage every contractor on site.", "bg-[repeating-linear-gradient(94deg,#a9703f_0_7px,#9c6536_7px_10px,#b27a48_10px_22px)] text-white md:-rotate-1 md:mt-4"],
    ["Style & hand over", "Art, lamps, linen and plants on the day you move in. Snag list closed in 30 days.", "bg-[#c2643f] text-white md:rotate-2 md:mt-20"],
  ];
  return (
    <section id="process" className="overflow-hidden bg-[#2a211c] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[92rem]">
        <h2 className="font-gloock text-6xl leading-[0.9] tracking-[-0.035em] [word-spacing:0.12em] text-[#f7f3ee] md:text-9xl">How we work</h2>
        {/* samples laid out on the table */}
        <ol className="mt-16 grid gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-0">
          {s.map(([t, d, c], i) => (
            <li key={t} className={`relative flex min-h-[22rem] flex-col justify-between p-7 shadow-[0_30px_50px_-20px_#000] transition duration-500 hover:z-10 hover:-translate-y-5 hover:rotate-0 md:min-h-[30rem] md:p-9 ${c}`}>
              <span className="grid size-11 place-items-center rounded-full bg-[#2a211c] font-hanken font-semibold text-[#f7f3ee]">{i + 1}</span>
              <div className={i === 2 ? "-mx-3 bg-[#2a211c]/85 p-3" : ""}><h3 className="font-gloock text-4xl leading-[0.95] tracking-tight md:text-5xl">{t}</h3><p className="mt-4 font-hanken text-lg">{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-[#f7f3ee] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative aspect-[3/4] overflow-hidden rounded-sm">
            <Photo photo={p.tall} sizes="(min-width:768px) 22vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
          <Reveal variant="clip" delay={0.1} className="relative mt-16 aspect-[3/4] overflow-hidden rounded-sm">
            <Photo photo={p.s.interior} sizes="(min-width:768px) 22vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
        </div>
        <Reveal>
          <p className="font-hanken text-sm tracking-[0.2em] text-[#c2643f] uppercase">The studio</p>
          <h2 className="mt-4 font-gloock text-5xl text-[#2a211c]">We make the furniture too.</h2>
          <p className="mt-5 font-hanken leading-relaxed text-[#2a211c]/70">Founded by architects Rhea Kapoor and Aditya Menon in 2015, Studio Nest has designed 180 homes. Our own workshop means sofas, beds and joinery are built to fit — and to last.</p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#2a211c]/15 pt-6 font-hanken">
            {[["180", "homes"], ["11", "years"], ["32", "craftspeople"]].map(([n, l]) => (
              <div key={l}><dd className="font-gloock text-4xl text-[#2a211c]">{n}</dd><dt className="text-sm text-[#2a211c]/60">{l}</dt></div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Start() {
  return (
    <section id="start" className="bg-[#c2643f] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-gloock text-5xl text-[#f7f3ee] md:text-7xl">Let&apos;s talk about your home.</h2>
          <p className="mt-5 font-hanken text-[#f7f3ee]/85">Full-home projects from ₹15 lakh; single rooms from ₹4 lakh. Design fee is 8–10% of the project value.</p>
        </Reveal>
        <ContactForm
          className="rounded-sm bg-[#f7f3ee] p-6 font-hanken md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "scope", label: "Scope", type: "select", options: ["Full home", "Single room", "Kitchen only", "Furniture only"], required: true, half: true },
            { name: "budget", label: "Budget", type: "select", options: ["₹4 – 10 lakh", "₹10 – 25 lakh", "₹25 – 50 lakh", "₹50 lakh+"], required: true, half: true },
            { name: "notes", label: "Location, size and possession date", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm text-[#2a211c]/70"
          inputClassName="border-0 border-b border-[#2a211c]/25 bg-transparent px-0 py-3 text-[#2a211c] focus:border-[#c2643f]"
          buttonClassName="w-full rounded-full bg-[#2a211c] py-4 text-[#f7f3ee] hover:bg-[#c2643f]"
          submitLabel="Request a consultation"
          successClassName="text-[#2a211c]"
          successTitle="Lovely — thank you."
          successMessage="A designer will call within two working days to set up a home visit."
        />
      </div>
    </section>
  );
}

function Packages() {
  const rooms = [
    ["Single room", "from ₹2.5 L", "Concept, 3D render, furniture and styling for one room.", "M100 90H300V270H100ZM140 270a50 50 0 0 1 50-50v50M120 110h70v50h-70ZM230 120h50v90h-50Z"],
    ["2BHK", "from ₹9 L", "Full design, modular kitchen, wardrobes and site supervision.", "M40 60H360V300H40ZM190 60V170M40 170H140M190 170H360M250 170V300M190 300a45 45 0 0 1 45-45v45M60 80h70v45H60ZM280 80h60v60h-60ZM60 200h110v40H60ZM270 190h70v30h-70Z"],
    ["Villa", "On request", "Architecture tie-up, custom joinery and art curation.", "M20 40H250V130H380V340H130V260H20ZM130 40V130M250 130V220M20 170H130M130 220H250M250 260H380M170 340a45 45 0 0 1 45-45v45M36 56h70v46H36ZM150 56h80v46h-80ZM270 150h90v60h-90ZM36 190h70v46H36ZM280 280h80v44h-80Z"],
  ];
  return (
    <section id="packages" className="bg-white px-5 py-24 font-hanken text-[#2a211c] md:px-10 md:py-32">
      <div className="mx-auto max-w-[92rem]">
        <h2 className="font-gloock text-6xl leading-[0.9] tracking-[-0.035em] [word-spacing:0.12em] md:text-9xl">Design packages</h2>
        {/* floor plans that draw themselves, one size up each time */}
        <ul className="mt-16 grid gap-px bg-[#2a211c] md:grid-cols-3">
          {rooms.map(([t, pr, d, path]) => (
            <li key={t} className="group bg-white p-6 transition-colors duration-500 hover:bg-[#c2643f] hover:text-white md:p-9">
              <svg viewBox="0 0 400 380" className="w-full" aria-hidden><path pathLength={1} d={path} fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" className="fx-draw" /></svg>
              <h3 className="mt-4 font-gloock text-5xl tracking-tight">{t}</h3>
              <p className="mt-2 text-2xl font-semibold">{pr}</p>
              <p className="mt-4 text-lg">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-base">Indicative, excluding civil work. Final quote after a site visit.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7f3ee] px-5 py-24 font-hanken md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-gloock text-5xl text-[#2a211c] md:text-6xl">Questions</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "How long does a 2BHK take?", content: "About 10 weeks from design sign-off to handover, with modular furniture made in our factory in parallel." },
              { title: "Can I reuse my existing furniture?", content: "Yes. We often restore or reupholster pieces with sentimental value and design around them." },
              { title: "Is there a warranty?", content: "Ten years on modular kitchens and wardrobes, and one year on all site work." },
            ]}
            itemClassName="border-b border-[#2a211c]/15"
            buttonClassName="py-5 font-gloock text-xl text-[#2a211c]"
            panelClassName="pb-5 text-[#2a211c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2a211c] px-5 py-12 font-hanken text-sm text-[#f7f3ee]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-gloock text-2xl text-[#f7f3ee]">Studio Nest<span className="text-[#c2643f]">.</span></p>
        <p>Pali Hill, Bandra West, Mumbai · hello@studionest.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function HomeService05() {
  return (
    <div className="bg-[#f7f3ee]">
      <Header />
      <main>
        <Hero />
        <Rooms />
        <Process />
        <Studio />
        <Packages />
        <Faq />
        <Start />
      </main>
      <Footer />
    </div>
  );
}
