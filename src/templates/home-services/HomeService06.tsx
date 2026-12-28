import { ArrowRight, ClipboardCheck, Hammer, HardHat, KeyRound, Paintbrush, Ruler } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* BuildRight Renovations — "Construction Bold": charcoal, caution yellow, hazard stripes, project timeline. Oswald + Work Sans. */

const p = getPhotos("home-service-06");
const links = [
  { label: "Services", href: "#services" },
  { label: "Timeline", href: "#timeline" },
  { label: "Projects", href: "#projects" },
  { label: "Estimate", href: "#estimate" },
];

const hazard = "[background-image:repeating-linear-gradient(-45deg,#ffc400_0,#ffc400_18px,#1c1c1c_18px,#1c1c1c_36px)]";

const timeline = [
  [Ruler, "Week 1", "Site survey & drawings", "Laser-measured survey, structural check and a 3D layout you sign off."],
  [ClipboardCheck, "Week 2", "Fixed-price contract", "Line-item BOQ, material brands named, payment linked to milestones."],
  [Hammer, "Week 3 – 8", "Demolition & civil", "Walls, waterproofing, plumbing and electrical — photographed before closing."],
  [Paintbrush, "Week 9 – 11", "Finishes", "Tiling, false ceiling, carpentry and painting, with daily WhatsApp updates."],
  [KeyRound, "Week 12", "Handover", "Deep clean, snag walk-through and a 2-year workmanship warranty."],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#1c1c1c] font-work-sans">
      <div className={`h-2 ${hazard}`} aria-hidden />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-oswald text-2xl font-bold tracking-wide text-[#f5f5f5] uppercase">
          <HardHat className="size-7 text-[#ffc400]" aria-hidden /> BuildRight
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 font-oswald text-sm tracking-[0.15em] text-[#f5f5f5]/75 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ffc400]">{l.label}</a>)}
          <a href="#estimate" className="bg-[#ffc400] px-5 py-2.5 font-bold text-[#1c1c1c] hover:bg-white">Free estimate</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#ffc400]" panelClassName="bg-[#1c1c1c] text-[#f5f5f5]" linkClassName="font-oswald text-4xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#ffc400] text-[#1c1c1c]">
      {/* a tower crane lowers the job into place */}
      <div className="relative mx-auto min-h-[56rem] max-w-[96rem] px-5 pt-10 pb-16 md:min-h-[52rem] md:px-10">
        <svg viewBox="0 0 1440 300" preserveAspectRatio="xMaxYMin slice" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 w-full md:h-72" aria-hidden>
          <path d="M0 74H1440M0 118H1440" stroke="#1c1c1c" strokeWidth="9" />
          <path d={Array.from({ length: 25 }, (_, i) => `M${i * 60} 118l30-44 30 44`).join("")} fill="none" stroke="#1c1c1c" strokeWidth="5" />
          <path d="M930 118h110v26H930Z" fill="#1c1c1c" />
        </svg>
        <div className="grid gap-10 pt-32 md:grid-cols-[1.25fr_1fr] md:pt-36">
          <div className="relative z-10">
            <p className="font-work-sans text-lg font-semibold">Renovation contractors · Gurugram &amp; Delhi</p>
            <h1 className="mt-4 font-oswald text-[clamp(4.6rem,14vw,13.5rem)] leading-[0.86] font-bold tracking-[-0.045em] uppercase">
              {["Built right.", "On time.", "On budget."].map((w, i) => <span key={w} className="block animate-[drop-in_0.8s_cubic-bezier(0.5,0,0.3,1.3)_both] whitespace-nowrap" style={{ animationDelay: `${0.9 - i * 0.35}s` }}>{w}{" "}</span>)}
            </h1>
            <p className="mt-8 max-w-lg font-work-sans text-xl font-medium">Full-home and kitchen renovations with a fixed price, a written timeline and one project manager from demolition to handover.</p>
            <a href="#estimate" className="mt-8 inline-flex items-center gap-3 bg-[#1c1c1c] px-8 py-5 font-oswald text-xl font-bold tracking-wide text-[#ffc400] uppercase hover:bg-white hover:text-[#1c1c1c]">Get a site visit <ArrowRight className="size-5" aria-hidden /></a>
          </div>
          <div className="fx-sway relative -mt-2 md:-mt-10" style={vars({ "--fx-deg": "2.2deg", "--fx-t": "4.5s", "--fx-o": "50% -8rem" })}>
            <svg viewBox="0 0 400 160" className="mx-auto h-28 w-full md:h-40" aria-hidden><path d="M200-200V40M200 40 30 160M200 40l170 120" stroke="#1c1c1c" strokeWidth="6" fill="none" /><circle cx="200" cy="40" r="13" fill="#1c1c1c" /></svg>
            <div className="relative aspect-square overflow-hidden border-[12px] border-[#1c1c1c]">
              <Photo photo={p.hero} priority sizes="(min-width:768px) 42vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              <p className="absolute right-0 bottom-0 bg-[#1c1c1c] px-5 py-4 font-oswald text-[#ffc400] uppercase"><span className="block text-5xl leading-none font-bold">Day 23</span><span className="text-lg">of 84 · DLF Phase 4</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tape() {
  return (
    <div className="bg-[#ffc400] py-3">
      <Marquee speed={30}>
        {["Kitchens", "Bathrooms", "Full-home", "Waterproofing", "False ceilings", "Flooring", "Electrical rewiring"].map((t) => (
          <span key={t} className="mx-6 flex items-center gap-6 font-oswald text-2xl font-bold tracking-wide text-[#1c1c1c] uppercase">{t} <HardHat className="size-5" aria-hidden /></span>
        ))}
      </Marquee>
    </div>
  );
}

function Services() {
  const s = [
    [p.about, "Modular kitchens", "from ₹3.8 lakh"],
    [p.s.interior, "Full-home renovation", "from ₹1,450 / sq ft"],
    [p.gallery[3], "Bathroom remodels", "from ₹1.6 lakh"],
    [p.gallery[0], "Custom carpentry", "from ₹1,850 / sq ft"],
  ] as const;
  return (
    <section id="services" className="overflow-hidden bg-[#f5f5f5] px-5 py-24 text-[#1c1c1c] md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="font-oswald text-7xl leading-[0.88] font-bold tracking-[-0.04em] uppercase md:text-[11rem]">What we build</h2>
        {/* laid like brickwork */}
        <ul className="mt-12 grid gap-3 md:grid-cols-10">
          {s.map(([ph, t, pr], i) => (
            <li key={t} className={["md:col-span-6", "md:col-span-4", "md:col-span-4", "md:col-span-6"][i]}>
              <Reveal variant={i % 2 ? "right" : "left"}>
                <div className="group relative h-72 overflow-hidden md:h-[26rem]">
                  <Photo photo={ph} sizes="(min-width:768px) 58vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" frameClassName="absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-6 bg-[#1c1c1c] px-6 py-4 text-white transition-colors group-hover:bg-[#ffc400] group-hover:text-[#1c1c1c]">
                    <h3 className="font-oswald text-3xl font-bold tracking-tight uppercase md:text-4xl">{t}</h3>
                    <p className="font-work-sans text-lg font-semibold">{pr}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Timeline() {
  const at = ["md:col-start-1 md:col-span-2", "md:col-start-3 md:col-span-2", "md:col-start-5 md:col-span-3", "md:col-start-8 md:col-span-3", "md:col-start-11 md:col-span-2"];
  return (
    <section id="timeline" className="overflow-clip bg-[#1c1c1c] px-5 py-24 text-[#f5f5f5] md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="font-oswald text-6xl leading-[0.9] font-bold tracking-[-0.03em] uppercase md:text-9xl">12-week project timeline</h2>
        {/* twelve weeks on a tape measure */}
        <div className="relative mt-16 hidden h-32 items-stretch md:flex" aria-hidden>
          <span className="relative z-10 grid w-32 shrink-0 place-items-center rounded-[1.6rem_1.6rem_0.4rem_1.6rem] bg-[#e5342b] font-oswald text-2xl font-bold shadow-[0_16px_30px_#000]">12 wk</span>
          <div className="fx-wipe-x -ml-3 flex flex-1 self-end border-y-4 border-[#1c1c1c] bg-[#ffc400] text-[#1c1c1c]">
            {Array.from({ length: 12 }, (_, i) => <span key={i} className="relative h-20 flex-1 border-r-4 border-[#1c1c1c] bg-[repeating-linear-gradient(90deg,transparent_0_calc(20%_-_2px),#1c1c1c_calc(20%_-_2px)_20%)] bg-[length:100%_35%] bg-bottom bg-no-repeat pr-2 text-right font-oswald text-4xl font-bold">{i + 1}</span>)}
          </div>
        </div>
        <ol className="mt-10 grid gap-x-5 gap-y-10 md:mt-8 md:ml-28 md:grid-cols-12">
          {timeline.map(([Icon, w, t, d], i) => (
            <li key={t} className={`border-l-4 border-[#ffc400] pl-5 ${at[i]}`}>
              <Reveal delay={i * 0.07}>
                <Icon className="size-9 text-[#ffc400]" aria-hidden />
                <p className="mt-4 font-oswald text-xl font-semibold text-[#ffc400] uppercase">{w}</p>
                <h3 className="mt-1 font-oswald text-3xl leading-[0.95] font-bold uppercase">{t}</h3>
                <p className="mt-3 font-work-sans text-base">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="overflow-clip bg-[#f5f5f5] px-5 py-24 text-[#1c1c1c] md:px-10 md:py-32">
      <div className="relative mx-auto max-w-[96rem]">
        <h2 className="relative z-10 font-oswald text-7xl leading-[0.86] font-bold tracking-[-0.04em] uppercase md:text-[13rem]">On site<br />right now</h2>
        <div className="mt-8 grid gap-4 md:-mt-16 md:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden md:col-span-8 md:col-start-5 md:aspect-[16/9]"><Photo photo={p.gallery[1]} sizes="(min-width:768px) 66vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <div className="relative aspect-square overflow-hidden md:col-span-5 md:-mt-28 md:border-[12px] md:border-[#f5f5f5]"><Photo photo={p.gallery[4]} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <div className="relative aspect-[4/3] overflow-hidden md:col-span-5 md:col-start-7 md:mt-4"><Photo photo={p.s.renovation} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </div>
      </div>
    </section>
  );
}

function Estimate() {
  return (
    <section id="estimate" className="bg-[#1c1c1c] px-5 pb-24 md:px-10">
      <div className={`mb-24 h-4 ${hazard}`} aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-oswald text-6xl font-bold text-[#f5f5f5] uppercase">Free site visit &amp; estimate</h2>
          <p className="mt-5 font-work-sans text-lg text-[#f5f5f5]/65">A project manager visits within 48 hours with a tablet full of material samples. Written estimate in 5 days.</p>
        </Reveal>
        <ContactForm
          className="bg-[#f5f5f5] p-6 font-work-sans md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "scope", label: "Project", type: "select", options: ["Kitchen", "Bathroom", "Full home", "Office", "Waterproofing only"], required: true, half: true },
            { name: "size", label: "Carpet area (sq ft)", type: "number", half: true },
            { name: "address", label: "Site location", type: "text", required: true },
            { name: "when", label: "Ideal start month", type: "text", placeholder: "e.g. August 2026" },
          ]}
          labelClassName="font-oswald text-sm tracking-widest text-[#1c1c1c] uppercase"
          inputClassName="border-2 border-[#1c1c1c] bg-white px-4 py-3 text-[#1c1c1c] focus:border-[#ffc400]"
          buttonClassName="w-full bg-[#ffc400] py-4 font-oswald text-xl font-bold tracking-wide text-[#1c1c1c] uppercase hover:bg-[#1c1c1c] hover:text-[#ffc400]"
          submitLabel="Book site visit"
          successClassName="text-[#1c1c1c]"
          successTitle="Site visit booked"
          successMessage="Your project manager will call to confirm a time within 24 hours."
        />
      </div>
    </section>
  );
}

function Numbers() {
  const s = [
    { to: 640, suffix: "+", label: "homes renovated" },
    { to: 92, suffix: "%", label: "projects handed over on time" },
    { to: 10, suffix: " yr", label: "waterproofing warranty" },
    { to: 0, suffix: "", label: "hidden charges" },
  ];
  return (
    <section id="numbers" className="bg-[#ffc400] px-5 py-20 font-work-sans text-[#1c1c1c] md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
        {s.map((x, i) => (
          <Reveal key={x.label} variant="up" delay={i * 0.08} className="border-l-4 border-[#1c1c1c] pl-4">
            <p className="font-oswald text-5xl font-bold md:text-6xl">
              <CountUp to={x.to} suffix={x.suffix} />
            </p>
            <p className="mt-1 text-sm font-semibold uppercase">{x.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5f5f5] px-5 py-24 font-work-sans md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-oswald text-5xl font-bold text-[#1c1c1c] uppercase md:text-7xl">Site questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Can we live at home during the renovation?", content: "For single-room jobs, yes. For full-home work we phase rooms or recommend 4 to 6 weeks away during demolition." },
              { title: "Who handles society permissions?", content: "We do: the NOC application, work-hour rules and debris removal permits." },
              { title: "How are payments structured?", content: "Milestone-based: 10% booking, then payments tied to demolition, civil, finishing and handover." },
            ]}
            itemClassName="mb-3 border-l-8 border-[#ffc400] bg-white"
            buttonClassName="px-5 py-4 font-oswald text-xl font-bold uppercase"
            panelClassName="px-5 pb-5 text-[#1c1c1c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111] px-5 py-10 font-work-sans text-sm text-[#f5f5f5]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="flex items-center gap-2 font-oswald text-xl font-bold text-[#f5f5f5] uppercase"><HardHat className="size-5 text-[#ffc400]" aria-hidden /> BuildRight</p>
        <a href="tel:+911244117700" className="hover:text-[#ffc400]">0124 411 7700</a>
        <p>© 2026 BuildRight Renovations Pvt. Ltd.</p>
      </div>
    </footer>
  );
}

export default function HomeService06() {
  return (
    <div className="bg-[#1c1c1c]">
      <Header />
      <main>
        <Hero />
        <Tape />
        <Services />
        <Timeline />
        <Projects />
        <Numbers />
        <Faq />
        <Estimate />
      </main>
      <Footer />
    </div>
  );
}
