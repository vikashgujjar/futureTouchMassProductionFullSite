import { ArrowRight, Clock, Cog, Flame, Gauge, MapPin, Phone, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Torque Garage — "Industrial Grit": black steel, spark orange, Anton + Barlow Condensed. */

const p = getPhotos("auto-workshop-01");
const links = [
  { label: "Services", href: "#services" },
  { label: "Workshop", href: "#workshop" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book", href: "#book" },
];

const services = [
  { icon: Gauge, t: "Engine diagnostics", d: "OBD-II scan, compression and leak-down tests on every make.", photo: p.s.diagnostics },
  { icon: Wrench, t: "Mechanical repair", d: "Clutch, suspension, timing belts, gearbox overhauls.", photo: p.s.repair },
  { icon: Cog, t: "Periodic service", d: "Oil, filters, plugs and a 60-point check in a single visit.", photo: p.s.oil },
  { icon: Flame, t: "Fabrication & welding", d: "Exhaust work, chassis repair and custom brackets.", photo: p.s.paint },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-[#ff6a13] bg-[#0f0f10] font-barlow-condensed">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-11 place-items-center bg-[#ff6a13] font-anton text-xl text-[#0f0f10]">TG</span>
          <span className="font-anton text-2xl tracking-wide text-[#f3f3f3] uppercase">Torque Garage</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-lg font-semibold tracking-widest text-[#f3f3f3]/75 uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ff6a13]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="tel:+919845012345" className="hidden items-center gap-2 text-lg font-bold text-[#ff6a13] md:flex">
          <Phone className="size-4" aria-hidden /> 98450 12345
        </a>
        <MobileMenu
          links={links}
          variant="fullscreen"
          buttonClassName="text-[#ff6a13]"
          panelClassName="bg-[#0f0f10] text-[#f3f3f3]"
          linkClassName="font-anton text-6xl uppercase"
        />
      </div>
    </header>
  );
}

function Hero() {
  /* The workshop shutter rolls up on load to reveal the floor behind the headline. */
  return (
    <section id="top" className="relative overflow-clip bg-[#0f0f10] text-[#f3f3f3]">
      <div className="relative flex min-h-[94svh] flex-col justify-end">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="contrast-110 saturate-[0.85]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(15_15_16/.35),transparent_30%,rgb(15_15_16/.55)_60%,#0f0f10)]" />
        <div className="absolute inset-0 animate-[shutter-up_1.9s_cubic-bezier(0.7,0,0.2,1)_0.25s_both] bg-[repeating-linear-gradient(180deg,#2b2b2e_0_4px,#1b1b1d_4px_30px,#3a3a3e_30px_34px)]" aria-hidden>
          <div className="absolute inset-x-0 bottom-0 h-10 bg-[repeating-linear-gradient(-45deg,#ff6a13_0_26px,#0f0f10_26px_52px)]" />
          <div className="absolute bottom-10 left-1/2 h-6 w-40 -translate-x-1/2 rounded-t-lg bg-[#4a4a4f]" />
        </div>
        <div className="relative mx-auto w-full max-w-[1500px] px-5 pt-32 pb-12">
          <p className="font-barlow-condensed text-lg font-semibold tracking-[0.2em] text-white uppercase [text-shadow:0_1px_12px_#000] md:tracking-[0.35em]">Independent workshop · Bengaluru · Since 2004</p>
          <h1 className="mt-3 font-anton text-[clamp(4.4rem,16.4vw,16rem)] leading-[0.86] tracking-[-0.02em] uppercase">
            <Reveal as="span" variant="up" delay={0.9} className="block">Built tough.</Reveal>
            <Reveal as="span" variant="up" delay={1.05} className="block text-[#ff6a13]">Fixed right.</Reveal>
          </h1>
          <div className="mt-8 flex flex-col justify-between gap-6 border-t-4 border-[#ff6a13] pt-5 font-barlow-condensed md:flex-row md:items-end">
            <p className="max-w-lg text-xl text-[#f3f3f3]/85">Dealer-level diagnostics without dealer-level bills. 14 bays, 22 mechanics and a straight answer on what your car actually needs.</p>
            <a href="#book" className="group inline-flex w-fit items-center gap-3 bg-[#ff6a13] px-8 py-4 text-xl font-bold tracking-widest text-[#0f0f10] uppercase transition hover:bg-white">
              Book a slot <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <Marquee className="bg-[#ff6a13] py-3 font-anton text-3xl text-[#0f0f10] uppercase" speed={35}>
      {["Maruti", "Hyundai", "Honda", "Toyota", "Mahindra", "Tata", "Kia", "Skoda", "VW", "Ford"].map((b) => (
        <span key={b} className="mx-8 flex items-center gap-8">
          {b} <span aria-hidden>✱</span>
        </span>
      ))}
    </Marquee>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#161618] px-5 py-24 font-barlow-condensed text-[#f3f3f3]">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-anton text-6xl uppercase md:text-8xl">
          What we <span className="text-outline text-[#ff6a13] [-webkit-text-stroke-width:2px]">fix</span>
        </h2>
        <Stagger className="mt-12 grid gap-1 md:grid-cols-2">
          {services.map((s, i) => (
            <StaggerItem key={s.t} className="group relative min-h-[320px] overflow-hidden">
              <Photo photo={s.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName="absolute inset-0" className="opacity-50 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-70 group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f10] to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-8">
                <span className="font-anton text-6xl text-[#ff6a13]/40">0{i + 1}</span>
                <s.icon className="mt-2 size-8 text-[#ff6a13]" aria-hidden />
                <h3 className="mt-3 font-anton text-4xl uppercase">{s.t}</h3>
                <p className="mt-1 max-w-sm text-lg text-[#f3f3f3]/70">{s.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Workshop() {
  return (
    <section id="workshop" className="bg-[#0f0f10] px-5 py-24 font-barlow-condensed text-[#f3f3f3]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-7">
          <Reveal variant="clip" className="col-span-2">
            <Photo photo={p.about} sizes="(min-width:1024px) 58vw, 100vw" frameClassName="aspect-[16/9]" />
          </Reveal>
          <Reveal variant="clip" delay={0.1}>
            <Photo photo={p.gallery[0]} sizes="30vw" frameClassName="aspect-[4/3]" />
          </Reveal>
          <Reveal variant="clip" delay={0.2}>
            <Photo photo={p.gallery[1]} sizes="30vw" frameClassName="aspect-[4/3]" />
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <h2 className="font-anton text-5xl uppercase md:text-6xl">The shop floor</h2>
          <p className="mt-4 text-xl text-[#f3f3f3]/70">
            12,000 sq ft in Peenya with 4 hydraulic lifts, a full diagnostic suite and a paint booth. You&apos;re welcome to stand next to your car while we work.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-px bg-[#f3f3f3]/10">
            {[
              { n: 41000, s: "+", l: "Cars serviced" },
              { n: 22, s: "", l: "Certified mechanics" },
              { n: 14, s: "", l: "Service bays" },
              { n: 4.8, s: "★", l: "Google rating" },
            ].map((x) => (
              <div key={x.l} className="bg-[#0f0f10] p-5">
                <dd>
                  <CountUp to={x.n} suffix={x.s} className="font-anton text-5xl text-[#ff6a13]" />
                </dd>
                <dt className="text-sm tracking-widest text-[#f3f3f3]/50 uppercase">{x.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const rows = [
    ["Basic service", "Hatchback", "₹2,899"],
    ["Comprehensive service", "Sedan", "₹5,499"],
    ["Clutch overhaul", "Hatchback / sedan", "₹7,800+"],
    ["Full diagnostic scan", "All cars", "₹999"],
    ["Brake pad replacement", "Front axle", "₹2,450"],
  ];
  return (
    <section id="pricing" className="bg-[#f3f3f3] px-5 py-24 font-barlow-condensed text-[#0f0f10]">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-anton text-6xl uppercase">No-nonsense pricing</h2>
        <p className="mt-2 text-xl text-[#0f0f10]/60">Labour + genuine parts. GST extra. Written estimate before any spanner turns.</p>
        <ul className="mt-10 border-t-4 border-[#0f0f10]">
          {rows.map(([s, c, pr], i) => (
            <Reveal as="li" key={s} delay={i * 0.05} className="flex items-baseline justify-between gap-4 border-b-2 border-[#0f0f10]/15 py-5">
              <span className="font-anton text-2xl uppercase md:text-3xl">{s}</span>
              <span className="hidden flex-1 border-b-2 border-dotted border-[#0f0f10]/25 md:block" aria-hidden />
              <span className="hidden text-lg text-[#0f0f10]/50 md:inline">{c}</span>
              <span className="font-anton text-3xl text-[#ff6a13]">{pr}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="relative overflow-hidden bg-[#0f0f10] px-5 py-24 text-[#f3f3f3]">
      <Photo photo={p.cta} sizes="100vw" frameClassName="absolute inset-0" className="opacity-20" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div className="font-barlow-condensed">
          <h2 className="font-anton text-6xl uppercase md:text-7xl">
            Book a <span className="text-[#ff6a13]">bay</span>
          </h2>
          <ul className="mt-8 space-y-4 text-xl">
            <li className="flex items-center gap-3"><Clock className="size-5 text-[#ff6a13]" aria-hidden /> Mon–Sat 8:30am – 8pm · Sun 9am – 2pm</li>
            <li className="flex items-center gap-3"><MapPin className="size-5 text-[#ff6a13]" aria-hidden /> 41, 2nd Stage, Peenya Industrial Area, Bengaluru 560058</li>
            <li className="flex items-center gap-3"><Phone className="size-5 text-[#ff6a13]" aria-hidden /> 98450 12345 · Free pickup within 10 km</li>
          </ul>
        </div>
        <ContactForm
          className="border-2 border-[#ff6a13] bg-[#0f0f10]/90 p-8 font-barlow-condensed"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "car", label: "Make & model", type: "text", required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: services.map((s) => s.t), required: true },
          ]}
          labelClassName="text-sm tracking-widest text-[#f3f3f3]/60 uppercase"
          inputClassName="border-2 border-[#f3f3f3]/20 bg-[#161618] px-4 py-3 text-lg text-[#f3f3f3] focus:border-[#ff6a13]"
          buttonClassName="w-full bg-[#ff6a13] py-4 font-anton text-2xl text-[#0f0f10] uppercase hover:bg-[#f3f3f3]"
          submitLabel="Lock it in"
          successTitle="Bay booked."
          successMessage="Our service advisor will call to confirm the slot and pickup."
        />
      </div>
    </section>
  );
}

function Guarantee() {
  const n = [
    [12, " mo", "Warranty on every repair", 0.5],
    [48, " hr", "Average turnaround", 0.35],
    [41000, "+", "Cars serviced", 0.86],
    [4.8, "★", "Google rating", 0.95],
  ] as const;
  return (
    <section id="guarantee" className="overflow-clip bg-[#ff6a13] px-5 py-24 font-barlow-condensed text-[#0f0f10] md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="font-anton text-6xl leading-[0.9] uppercase md:text-9xl">Read the dials</h2>
        {/* an instrument cluster */}
        <div className="mt-14 grid grid-cols-2 gap-4 rounded-[3rem] bg-[#0f0f10] p-5 text-[#f3f3f3] md:gap-10 md:rounded-[999px] md:p-10 lg:grid-cols-4">
          {n.map(([v, s, l, f]) => (
            <div key={l} className="relative aspect-square">
              <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" fill="none" aria-hidden>
                <circle cx="100" cy="100" r="96" fill="#161618" stroke="#3a3a3e" strokeWidth="5" />
                <path d="M43 157A80 80 0 1 1 157 157" stroke="#333" strokeWidth="10" />
                <path className="fx-draw" d="M43 157A80 80 0 1 1 157 157" pathLength={1} style={{ clipPath: `inset(0 ${(1 - Math.min(1, f * 1.15)) * 40}% 0 0)` }} stroke="#ff6a13" strokeWidth="10" />
                {Array.from({ length: 13 }).map((_, i) => (
                  <path key={i} d="M100 32v10" stroke="#f3f3f3" strokeWidth={i % 3 ? 1.5 : 4} transform={`rotate(${-135 + i * 22.5} 100 100)`} />
                ))}
                <g style={{ transform: `rotate(${-135 + f * 270}deg)`, transformOrigin: "100px 100px" }}>
                  <path className="fx-sway" style={vars({ "--fx-deg": "1.4deg", "--fx-t": "0.35s", "--fx-o": "50% 100%" })} d="M97 100 100 36l3 64Z" fill="#ff6a13" />
                </g>
                <circle cx="100" cy="100" r="8" fill="#f3f3f3" />
              </svg>
              <div className="absolute inset-x-0 bottom-[8%] text-center">
                <CountUp to={v} suffix={s} className="font-anton text-3xl md:text-4xl xl:text-5xl" />
                <p className="mx-auto max-w-[8rem] text-xs leading-tight uppercase md:max-w-[9rem] md:text-sm">{l}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    ["Clutch replaced, diagnosed a dodgy engine mount nobody else caught. Fair price, no upsell.", "Vikram — Polo GT", "bg-[#1d7a43] text-white border-white", "md:mt-0", "-1.5deg"],
    ["They sent videos of every worn part before touching anything. That's how you earn trust.", "Neha — Creta", "bg-[#ff6a13] text-[#0f0f10] border-[#0f0f10]", "md:mt-24", "1deg"],
    ["Third car I've brought here. Wouldn't take it anywhere else in the city.", "Rahul — Thar", "bg-[#0b57b7] text-white border-white", "md:mt-8", "-0.8deg"],
  ];
  return (
    <section id="reviews" className="overflow-clip bg-[#161618] px-5 pt-24 font-barlow-condensed text-[#f3f3f3]">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="font-anton text-6xl leading-[0.9] uppercase md:text-9xl">Word on <span className="text-[#ff6a13]">the street</span></h2>
        {/* road signs planted along the verge */}
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {r.map(([q, n, c, mt, rot]) => (
            <figure key={n} className={`flex flex-col ${mt}`}>
              <div style={{ rotate: rot }} className={`relative z-10 rounded-2xl p-2 ${c.split(" ")[0]} ${c.split(" ")[1]}`}>
                <div className={`rounded-xl border-4 p-6 ${c.split(" ")[2]}`}>
                  <blockquote className="text-3xl leading-[1.08] font-semibold">“{q}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 text-xl font-bold tracking-wide uppercase"><ArrowRight className="size-6" aria-hidden /> {n}</figcaption>
                </div>
              </div>
              <span className="mx-auto block w-5 flex-1 bg-[linear-gradient(90deg,#555,#bbb_40%,#666)] max-md:h-16 md:min-h-40" aria-hidden />
            </figure>
          ))}
        </div>
      </div>
      <div className="relative -mx-5 h-24 bg-[#26262a]" aria-hidden>
        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#f3f3f3_0_70px,transparent_70px_130px)]" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-4 border-[#ff6a13] bg-[#0f0f10] px-5 pt-14 pb-8 font-barlow-condensed text-[#f3f3f3]/60">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
        <p className="font-anton text-5xl text-[#f3f3f3] uppercase">
          Torque<span className="text-[#ff6a13]">.</span>
        </p>
        <nav aria-label="Footer" className="flex gap-8 text-lg tracking-widest uppercase">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ff6a13]">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-sm">© 2026 Torque Garage Automotive Pvt. Ltd. · Peenya, Bengaluru</p>
    </footer>
  );
}

export default function AutoWorkshop01() {
  return (
    <div className="bg-[#0f0f10]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Services />
        <Workshop />
        <Pricing />
        <Guarantee />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
