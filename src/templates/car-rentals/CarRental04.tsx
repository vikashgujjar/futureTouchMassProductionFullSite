import { Briefcase, Plane, ShieldCheck, Wine } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
/* Elite Chauffeurs — "Black Tie Chauffeur": black, champagne gold hairlines, concierge request card. Cormorant Garamond + Montserrat. */

const p = getPhotos("car-rental-04");
const links = [
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "Chauffeurs", href: "#chauffeurs" },
  { label: "Concierge", href: "#concierge" },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-montserrat">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#c8a55a]/25 px-5 py-6 md:px-10">
        <a href="#top" className="font-cormorant text-2xl text-[#f3eee4]">
          Elite <span className="italic text-[#c8a55a]">Chauffeurs</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-9 text-[11px] tracking-[0.3em] text-[#f3eee4]/75 uppercase md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#c8a55a]">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#c8a55a]" panelClassName="bg-[#0b0b0b] text-[#f3eee4]" linkClassName="font-cormorant text-5xl italic hover:text-[#c8a55a]" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[linear-gradient(#0b0b0b,#1b1712_60%,#0b0b0b)] px-4 pt-28 pb-20 md:px-10">
      {/* you are in the back seat; the glass is coming down */}
      <div className="relative mx-auto aspect-[4/5] max-w-7xl overflow-hidden rounded-[2.5rem_6rem_2.5rem_2.5rem] border-[10px] border-[#050505] shadow-[0_0_0_2px_#c8a55a,0_50px_90px_#000] md:aspect-[2.15/1] md:rounded-[4rem_18rem_3rem_4rem] md:border-[16px]">
        <Photo photo={p.hero} priority sizes="(min-width:1280px) 1280px, 100vw" className="animate-[step-in_4s_cubic-bezier(0.16,1,0.3,1)_both] object-cover" frameClassName="absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#0b0b0bee,#0b0b0b66_45%,transparent)]" aria-hidden />
        <div className="absolute inset-0 animate-[glass-down_3.6s_cubic-bezier(0.6,0,0.2,1)_0.5s_both] border-t-4 border-[#6e7b80] bg-[linear-gradient(115deg,transparent_20%,#ffffff1f_28%,transparent_36%_60%,#ffffff14_66%,transparent_72%),#0a0d0ef2]" aria-hidden />
        <h1 className="absolute inset-x-0 bottom-0 p-6 font-cormorant text-[clamp(3.2rem,9.2vw,9rem)] leading-[0.86] font-light text-[#f3eee4] md:p-12">
          <SplitWords text="Arrive as though it were effortless." />
        </h1>
      </div>
      {/* door trim: switches and stitched leather */}
      <div className="mx-auto mt-8 flex max-w-7xl flex-wrap items-center justify-between gap-6 rounded-full bg-[linear-gradient(#2a2119,#17120d)] px-6 py-5 shadow-[inset_0_2px_0_#ffffff1f,0_20px_40px_#000] outline-2 -outline-offset-8 outline-[#c8a55a]/50 outline-dashed md:px-12">
        <p className="font-montserrat text-xs tracking-[0.25em] text-[#dcbd78] uppercase">Chauffeur-driven · New Delhi &amp; NCR</p>
        <div className="flex flex-wrap items-center gap-6 font-montserrat text-xs tracking-[0.15em] uppercase">
          <a href="tel:+911141009900" className="border-b border-[#c8a55a] pb-1 text-[#f3eee4]">+91 11 4100 9900 · 24 hrs</a>
          <a href="#concierge" className="rounded-full bg-[#c8a55a] px-8 py-4 font-semibold text-[#0b0b0b] hover:bg-[#f3eee4]">Request a chauffeur</a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const list = [
    [Plane, "Airport transfers", "Meet-and-greet at IGI arrivals with a name card; flight tracked live."],
    [Briefcase, "Corporate roadshows", "One car, one chauffeur, a full day of investor meetings across Gurugram & Delhi."],
    [Wine, "Evenings & events", "Weddings, galas and dinners — your chauffeur waits, however late."],
    [ShieldCheck, "Close protection", "Ex-armed-forces drivers with armoured vehicles on request."],
  ] as const;
  return (
    <section id="services" className="overflow-hidden bg-[#0b0b0b] px-5 pt-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-cormorant text-6xl text-[#f3eee4] md:text-9xl">At your discretion</h2>
        {/* name boards, held up by white gloves */}
        <div className="mt-20 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {list.map(([Icon, t, d], i) => (
            <div key={t} className={`group flex flex-col transition-transform duration-700 lg:translate-y-14 lg:hover:translate-y-2 ${i % 2 ? "lg:mt-10" : ""}`}>
              <div className="relative z-10 flex min-h-72 flex-1 flex-col items-center justify-center bg-[#f7f2e7] px-6 py-10 text-center text-[#0b0b0b] shadow-[0_30px_50px_#000] outline-1 -outline-offset-8 outline-[#c8a55a]">
                <Icon className="size-7 text-[#8a6a22]" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-5 font-cormorant text-4xl leading-none">{t}</h3>
                <p className="mt-4 font-montserrat text-sm leading-relaxed">{d}</p>
              </div>
              <div className="relative flex justify-center gap-16" aria-hidden>
                {[0, 1].map((k) => (
                  <svg key={k} viewBox="0 0 70 120" className={`-mt-9 w-16 ${k ? "-scale-x-100" : ""}`}>
                    <path d="M8 120V58C6 40 14 22 28 22h28c8 0 8 12 0 12h8c8 1 8 13 0 13s8 0 7 7-7 6-10 6 5 1 4 6-8 6-12 6l-9 48Z" fill="#fff" stroke="#c9c2b4" strokeWidth="1.5" className="relative" />
                    <path d="M8 96H45V120H8Z" fill="#0b0b0b" stroke="#c8a55a" strokeWidth="1.5" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative z-10 -mx-10 h-16 border-t border-[#c8a55a]/60 bg-[#0b0b0b]" aria-hidden />
    </section>
  );
}

function Fleet() {
  const cars = [
    [p.s.interior, "Mercedes-Benz S-Class", "Executive · up to 3 guests", "₹18,000 / 8 hrs"],
    [p.gallery[0], "Porsche Panamera", "Sport saloon · up to 3 guests", "₹24,000 / 8 hrs"],
    [p.gallery[1], "Stretch limousine", "Celebrations · up to 8 guests", "₹42,000 / 6 hrs"],
    [p.gallery[4], "Vintage 1950s limousine", "Weddings · bride & groom", "₹55,000 / event"],
  ] as const;
  return (
    <section id="fleet" className="bg-[#f3eee4] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-[#0b0b0b]/15 pb-8">
          <h2 className="font-cormorant text-5xl text-[#0b0b0b] md:text-6xl">The fleet</h2>
          <p className="font-montserrat text-xs tracking-[0.25em] text-[#0b0b0b]/55 uppercase">Chauffeur, fuel and tolls included</p>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {cars.map(([ph, n, d, pr], i) => (
            <Reveal key={n} delay={(i % 2) * 0.1} className={i % 2 ? "md:mt-16" : ""}>
              <div className="relative aspect-[3/2] overflow-hidden">
                <Photo photo={ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-cormorant text-3xl text-[#0b0b0b]">{n}</h3>
                <p className="font-montserrat text-sm font-semibold text-[#8a6d2f]">{pr}</p>
              </div>
              <p className="font-montserrat text-sm text-[#0b0b0b]/55">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Chauffeurs() {
  return (
    <section id="chauffeurs" className="bg-[#0b0b0b] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden">
          <Photo photo={p.gallery[2]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <div className="absolute inset-4 border border-[#c8a55a]/50" aria-hidden />
        </Reveal>
        <Reveal>
          <p className="font-montserrat text-[11px] tracking-[0.45em] text-[#c8a55a] uppercase">Our chauffeurs</p>
          <h2 className="mt-4 font-cormorant text-5xl text-[#f3eee4]">Trained to be noticed only when needed.</h2>
          <ul className="mt-10 space-y-5 font-montserrat text-sm text-[#f3eee4]/70">
            {["Average 11 years behind the wheel", "Police-verified, uniformed, multilingual", "Defensive-driving certified every year", "Signed NDA for every corporate client"].map((x) => (
              <li key={x} className="flex gap-4 border-b border-[#c8a55a]/15 pb-5"><span className="text-[#c8a55a]">—</span>{x}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Concierge() {
  return (
    <section id="concierge" className="relative isolate overflow-hidden bg-[#0b0b0b] px-5 py-24 md:px-10">
      <Photo photo={p.about} sizes="100vw" className="object-cover opacity-20" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto max-w-3xl border border-[#c8a55a]/60 bg-[#0b0b0b]/90 p-8 outline outline-1 outline-offset-8 outline-[#c8a55a]/30 md:p-14">
        <Reveal className="text-center">
          <h2 className="font-cormorant text-5xl text-[#f3eee4]">Concierge request</h2>
          <p className="mt-3 font-montserrat text-sm text-[#f3eee4]/55">A duty manager confirms every request personally within 15 minutes.</p>
        </Reveal>
        <ContactForm
          className="mt-10 font-montserrat"
          fields={[
            { name: "name", label: "Guest name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: ["Airport transfer", "Hourly (8 hrs)", "Corporate roadshow", "Wedding / event", "Outstation"], required: true, half: true },
            { name: "car", label: "Vehicle", type: "select", options: ["Mercedes-Benz S-Class", "Porsche Panamera", "Stretch limousine", "Vintage limousine", "No preference"], half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Pickup time", type: "time", required: true, half: true },
            { name: "notes", label: "Pickup address, flight number or special requests", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-[10px] tracking-[0.3em] text-[#c8a55a] uppercase"
          inputClassName="border-0 border-b border-[#c8a55a]/30 bg-transparent px-0 py-3 text-[#f3eee4] focus:border-[#c8a55a] [&_option]:text-black"
          buttonClassName="w-full bg-[#c8a55a] py-4 text-[11px] font-semibold tracking-[0.35em] text-[#0b0b0b] uppercase hover:bg-[#f3eee4]"
          submitLabel="Send request"
          successClassName="text-center text-[#f3eee4]"
          successTitle="With pleasure."
          successMessage="Your duty manager will call to confirm shortly."
        />
      </div>
    </section>
  );
}

function Standards() {
  const s = [
    ["Punctuality", "Your chauffeur arrives 15 minutes early, every time."],
    ["Discretion", "Every chauffeur signs a confidentiality agreement."],
    ["Presentation", "Black suit, polished shoes and a car detailed before every trip."],
    ["Comfort", "Chilled water, Wi-Fi, chargers and today's papers in the back seat."],
  ];
  return (
    <section id="standards" className="overflow-clip bg-[#141210] px-5 py-24 font-montserrat text-[#f3eee4] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        {/* a clock set fifteen minutes fast */}
        <div className="text-center">
          <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md" role="img" aria-label="A clock face with the quarter hour before the appointment marked in gold">
            <circle cx="200" cy="200" r="192" fill="#0b0b0b" stroke="#c8a55a" strokeWidth="3" />
            <path d="M200 200 200 28A172 172 0 0 0 28 200Z" fill="#c8a55a" opacity="0.9" />
            {Array.from({ length: 60 }, (_, i) => <path key={i} d={i % 5 ? "M200 18v8" : "M200 18v20"} stroke="#f3eee4" strokeWidth={i % 5 ? 1 : 3} transform={`rotate(${i * 6} 200 200)`} />)}
            <path d="M200 214V92" stroke="#f3eee4" strokeWidth="6" strokeLinecap="round" transform="rotate(-37 200 200)" />
            <g className="animate-[tick-early_3s_cubic-bezier(0.6,0,0.2,1)_infinite_alternate]" style={{ transformBox: "view-box", transformOrigin: "200px 200px" }}><path d="M200 220V44" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" /></g>
            <circle cx="200" cy="200" r="8" fill="#c8a55a" />
          </svg>
          <p className="mt-6 font-cormorant text-3xl text-[#dcbd78] italic">fifteen minutes early</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] text-[#dcbd78] uppercase">The Elite standard</p>
          <h2 className="mt-4 font-cormorant text-6xl md:text-8xl">Four promises</h2>
          <ol className="mt-10">
            {s.map(([t, d], i) => (
              <li key={t} className="group flex items-baseline gap-6 border-t border-[#c8a55a]/50 py-6">
                <span className="w-12 font-cormorant text-5xl text-[#dcbd78] italic transition-transform duration-500 group-hover:-translate-y-2">{["i", "ii", "iii", "iv"][i]}</span>
                <div><h3 className="font-cormorant text-4xl">{t}</h3><p className="mt-1 text-[#f3eee4]/90">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Rates() {
  const r = [
    ["Airport transfer", "Sedan", "₹3,500"],
    ["Half day · 4 hrs / 40 km", "Sedan", "₹6,000"],
    ["Full day · 8 hrs / 80 km", "Sedan", "₹10,500"],
    ["Full day · 8 hrs / 80 km", "Luxury SUV", "₹16,000"],
  ];
  return (
    <section id="rates" className="bg-[#f3eee4] px-5 py-24 font-montserrat md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="mt-4 text-center font-cormorant text-5xl text-[#0b0b0b] md:text-6xl">Indicative rates</h2>
        <div className="mt-12 border-t border-[#8a6d2f]/50">
          {r.map(([s, c, p], i) => (
            <Reveal key={s + c} delay={i * 0.07} className="grid grid-cols-[1fr_auto] gap-4 border-b border-[#8a6d2f]/30 py-5 sm:grid-cols-[2fr_1fr_auto]">
              <span className="font-cormorant text-xl text-[#0b0b0b]">{s}</span>
              <span className="hidden text-sm text-[#0b0b0b]/60 sm:block">{c}</span>
              <span className="text-[#8a6d2f]">{p}</span>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-[#0b0b0b]/50">Including chauffeur, fuel and taxes. Tolls and parking billed at cost.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#c8a55a]/20 bg-[#0b0b0b] px-5 py-12 text-center font-montserrat text-[10px] tracking-[0.35em] text-[#f3eee4]/45 uppercase md:px-10">
      <p className="font-cormorant text-3xl tracking-normal text-[#f3eee4] normal-case">Elite <span className="italic text-[#c8a55a]">Chauffeurs</span></p>
      <p className="mt-4">The Aman Arcade, Lodhi Road, New Delhi · concierge@elitechauffeurs.in</p>
      <p className="mt-2">© 2026</p>
    </footer>
  );
}

export default function CarRental04() {
  return (
    <div className="bg-[#0b0b0b]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Fleet />
        <Chauffeurs />
        <Standards />
        <Rates />
        <Concierge />
      </main>
      <Footer />
    </div>
  );
}
