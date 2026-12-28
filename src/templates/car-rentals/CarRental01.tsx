import { Gauge, KeyRound, Users, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
/* DriveLux — "Luxury Showroom": black stage, silver type, spotlight cones over the fleet, Syncopate + Manrope. */

const p = getPhotos("car-rental-01");
const links = [
  { label: "Fleet", href: "#fleet" },
  { label: "Experience", href: "#experience" },
  { label: "Membership", href: "#membership" },
  { label: "Reserve", href: "#reserve" },
];

const fleet = [
  { n: "Aston Martin DB11 Volante", cls: "Grand tourer", hp: "503 hp", seats: "2+2", pr: "₹1,45,000", ph: p.gallery[1] },
  { n: "Ferrari Roma", cls: "Coupé", hp: "612 hp", seats: "2+2", pr: "₹1,80,000", ph: p.s.luxury },
  { n: "BMW M8 Gran Coupé", cls: "Performance saloon", hp: "617 hp", seats: "4", pr: "₹95,000", ph: p.gallery[4] },
  { n: "Ford Explorer Platinum", cls: "Luxury SUV", hp: "400 hp", seats: "7", pr: "₹45,000", ph: p.s.suv },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-manrope">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-7 md:px-10">
        <a href="#top" className="font-syncopate text-xl font-bold tracking-[0.3em] text-[#f5f5f5]">DRIVELUX</a>
        <nav aria-label="Primary" className="hidden items-center gap-10 text-[11px] tracking-[0.35em] text-[#c9ccd1] uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-white">{l.label}</a>)}
          <a href="#reserve" className="border border-[#c9ccd1]/60 px-6 py-3 text-white hover:bg-white hover:text-[#060606]">Reserve</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f5f5f5]" panelClassName="bg-[#060606] text-[#f5f5f5]" linkClassName="font-syncopate text-2xl tracking-[0.2em]" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#060606] px-5 pt-28 pb-24 md:px-10">
      <Photo photo={p.hero} priority sizes="100vw" className="animate-[step-in_4s_cubic-bezier(0.16,1,0.3,1)_both] object-cover" frameClassName="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(#060606e6,transparent_38%_52%,#060606_96%)]" aria-hidden />
      {/* the silk cover slides off the car */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-y-0 -left-[10%] w-[130%] animate-[silk-off_3.4s_cubic-bezier(0.7,0,0.2,1)_0.5s_both] bg-[repeating-linear-gradient(96deg,#0b0b0d_0,#232428_3%,#6d7078_4.5%,#1a1b1e_7%,#0b0b0d_11%),#101113] [clip-path:polygon(0_0,97%_0,94%_12%,98%_26%,93%_40%,97%_56%,92%_71%,96%_86%,93%_100%,0_100%)]" />
      </div>
      <h1 className="relative font-syncopate text-[clamp(2.1rem,7.1vw,7.4rem)] leading-[0.95] font-bold tracking-[-0.06em] text-white uppercase md:whitespace-nowrap">
        <span className="block">Drive the car</span>
        <span className="block text-right text-transparent [-webkit-text-stroke:1.5px_#fff]">you&apos;ve only</span>
      </h1>
      <div className="relative flex flex-wrap items-end justify-between gap-8 lg:flex-nowrap">
        <div>
          <p className="font-manrope text-xs tracking-[0.25em] text-white uppercase">Luxury &amp; exotic rentals · Mumbai · Delhi · Goa</p>
          <p className="mt-4 font-syncopate text-[clamp(1.9rem,6vw,6rem)] leading-none font-bold tracking-[-0.06em] text-white uppercase md:whitespace-nowrap" aria-label="dreamed about">Dreamed about</p>
        </div>
        <div className="flex items-center gap-6 font-manrope">
          <a href="#reserve" className="border-b border-white pb-1 text-sm font-semibold text-white">Private viewing</a>
          {/* start button */}
          <a href="#fleet" className="group relative grid size-32 shrink-0 place-items-center rounded-full bg-[conic-gradient(#f5f5f5,#6d7078,#f5f5f5,#6d7078,#f5f5f5)] p-2 md:size-40">
            <span className="absolute -inset-3 rounded-full border border-white/60 fx-pulse" aria-hidden />
            <span className="grid size-full place-items-center rounded-full bg-[radial-gradient(circle_at_50%_30%,#3a3b40,#0b0b0d)] text-center text-sm leading-tight font-bold text-white shadow-[inset_0_-6px_14px_#000] transition group-hover:bg-[#8f1218]">
              <span><span className="mx-auto mb-2 block h-1 w-6 rounded-full bg-[#ff3b3b] shadow-[0_0_10px_#ff3b3b]" />View the<br />fleet</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Fleet() {
  return (
    <section id="fleet" className="bg-[#060606] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-[#c9ccd1]/20 pb-8">
          <h2 className="font-syncopate text-3xl font-bold tracking-[0.15em] text-[#f5f5f5] uppercase md:text-5xl">The showroom</h2>
          <p className="font-manrope text-sm text-[#c9ccd1]/70">Per-day rates · 250 km included · Delivered to your door</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-px bg-[#c9ccd1]/15 md:grid-cols-2">
          {fleet.map((c) => (
            <StaggerItem key={c.n} as="article" className="group relative bg-[#060606] p-6 md:p-10">
              <div className="pointer-events-none absolute inset-x-10 top-0 h-48 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.14),transparent_70%)] opacity-0 transition duration-700 group-hover:opacity-100" aria-hidden />
              <div className="relative aspect-[16/10] overflow-hidden">
                <Photo photo={c.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" frameClassName="absolute inset-0" />
              </div>
              <p className="mt-6 font-manrope text-[11px] tracking-[0.35em] text-[#c9ccd1]/60 uppercase">{c.cls}</p>
              <h3 className="mt-2 font-syncopate text-lg font-bold tracking-wider text-[#f5f5f5] uppercase">{c.n}</h3>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 font-manrope text-sm text-[#c9ccd1]">
                <span className="flex gap-5">
                  <span className="flex items-center gap-1.5"><Gauge className="size-4" aria-hidden />{c.hp}</span>
                  <span className="flex items-center gap-1.5"><Users className="size-4" aria-hidden />{c.seats}</span>
                </span>
                <span className="text-lg font-bold text-white">{c.pr}<span className="text-xs font-normal text-[#c9ccd1]/60"> /day</span></span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Experience() {
  const steps = [
    [KeyRound, "Delivered, not collected", "A DriveLux concierge brings the car to your home, hotel or hangar, fully detailed."],
    [Zap, "Instant approval", "Verified members are approved in minutes — no paperwork at handover."],
    [Gauge, "Track-day add-on", "Book a lapping session at the Buddh circuit with an instructor."],
  ] as const;
  return (
    <section id="experience" className="bg-[#0e0e0f] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden">
          <Photo photo={p.s.interior} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-syncopate text-3xl font-bold tracking-[0.12em] text-[#f5f5f5] uppercase md:text-4xl">White-glove from key to kerb</h2></Reveal>
          <div className="mt-12 space-y-10">
            {steps.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 0.1} className="flex gap-6">
                <Icon className="mt-1 size-6 shrink-0 text-[#c9ccd1]" aria-hidden />
                <div>
                  <h3 className="font-manrope text-lg font-bold text-white">{t}</h3>
                  <p className="mt-1 font-manrope text-[#c9ccd1]/70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Membership() {
  const tiers = [
    ["Silver", "₹0", "Pay per rental", ["Standard fleet", "48-hour booking", "Mumbai only"], "linear-gradient(115deg,#8f949c,#e6e8eb 30%,#a3a8b0 55%,#f1f2f4 75%,#8f949c)", "#0b0b0d"],
    ["Platinum", "₹1,20,000/yr", "Most chosen", ["Full fleet incl. Ferrari", "Same-day delivery", "All three cities", "2 track days"], "linear-gradient(115deg,#cfd4da,#ffffff 30%,#dfe3e8 50%,#ffffff 70%,#b9bfc7)", "#0b0b0d"],
    ["Black", "By invitation", "Concierge", ["Guaranteed availability", "Airport tarmac handover", "International partners"], "linear-gradient(115deg,#050506,#2c2d31 35%,#0d0d0f 55%,#38393e 78%,#050506)", "#ffffff"],
  ] as const;
  return (
    <section id="membership" className="overflow-clip bg-[#060606] px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-syncopate text-[clamp(2rem,7vw,7rem)] leading-none font-bold tracking-[-0.06em] text-[#f5f5f5] uppercase">Membership</h2>
        {/* metal cards */}
        <div className="mt-16 grid gap-14 font-manrope md:grid-cols-3 md:gap-8">
          {tiers.map(([n, pr, tag, feats, bg, ink], i) => (
            <div key={n} className="group [perspective:1200px]">
              <div className="relative aspect-[1.586] overflow-hidden rounded-2xl p-6 shadow-[0_40px_60px_-20px_#000,inset_0_0_0_1px_#ffffff55] transition-transform duration-700 [transform:rotateX(24deg)_rotateZ(-6deg)] group-hover:[transform:rotateX(0)_rotateZ(0)] motion-reduce:[transform:none]" style={{ background: bg, color: ink }}>
                <span className="fx-sheen absolute inset-0 bg-[linear-gradient(100deg,transparent_40%,#ffffff88_50%,transparent_60%)]" style={{ animationDelay: `${i * 0.7}s` }} aria-hidden />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between text-xs font-bold tracking-[0.2em] uppercase"><span>DriveLux</span><span>{tag}</span></div>
                  <span className="h-8 w-11 rounded-md bg-[linear-gradient(135deg,#e8cf8a,#a8843a)] shadow-[inset_0_0_0_1px_#6b5220]" aria-hidden />
                  <h3 className="font-syncopate text-2xl font-bold tracking-tight uppercase lg:text-3xl">{n}</h3>
                </div>
              </div>
              <p className="mt-8 text-2xl font-bold text-white">{pr}</p>
              <ul className="mt-4 text-[#c9ccd1]">
                {feats.map((f) => <li key={f} className="border-t border-[#c9ccd1]/25 py-3">{f}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reserve() {
  return (
    <section id="reserve" className="relative isolate overflow-hidden bg-[#060606] px-5 py-24 md:px-10">
      <Photo photo={p.about} sizes="100vw" className="object-cover opacity-25" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-syncopate text-3xl font-bold tracking-[0.12em] text-white uppercase md:text-5xl">Reserve or book a private viewing</h2>
          <p className="mt-6 font-manrope text-[#c9ccd1]/80">Showroom: Worli Sea Face, Mumbai — by appointment.<br />Requires a valid licence held for 3+ years and a refundable security deposit.</p>
        </Reveal>
        <ContactForm
          className="border border-[#c9ccd1]/20 bg-[#060606]/85 p-6 font-manrope backdrop-blur md:p-8"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "car", label: "Car", type: "select", options: fleet.map((f) => f.n), required: true },
            { name: "from", label: "From", type: "date", required: true, half: true },
            { name: "to", label: "To", type: "date", required: true, half: true },
          ]}
          labelClassName="text-[11px] tracking-[0.3em] text-[#c9ccd1]/70 uppercase"
          inputClassName="border-0 border-b border-[#c9ccd1]/30 bg-transparent px-0 py-3 text-white focus:border-white [&_option]:text-black"
          buttonClassName="w-full bg-[#f5f5f5] py-4 text-xs font-bold tracking-[0.35em] text-[#060606] uppercase hover:bg-[#c9ccd1]"
          submitLabel="Request reservation"
          successClassName="text-white"
          successTitle="Request received"
          successMessage="Your DriveLux concierge will call within 30 minutes."
        />
      </div>
    </section>
  );
}

function Included() {
  const inc = [
    ["Doorstep delivery", "Delivered detailed and fuelled to your home, hotel or airport gate."],
    ["Comprehensive cover", "Zero-depreciation insurance with a ₹25,000 maximum liability."],
    ["24/7 concierge", "One number for route plans, restaurant bookings and roadside help."],
    ["Unlimited kilometres", "On every rental of three days or more within the state."],
  ];
  return (
    <section id="included" className="bg-[#e4e6e9] px-5 py-24 font-manrope text-[#060606] md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-syncopate text-sm font-bold tracking-[0.1em] uppercase">Always included</h2>
        <ul className="mt-8 border-t-2 border-[#060606]">
          {inc.map(([t, d]) => (
            <li key={t} className="group relative grid items-center gap-2 overflow-hidden border-b-2 border-[#060606] py-7 md:grid-cols-[1.7fr_1fr] md:py-9">
              <span className="absolute inset-0 origin-left scale-x-0 bg-[#060606] transition-transform duration-500 ease-out group-hover:scale-x-100" aria-hidden />
              <h3 className="relative font-syncopate text-[clamp(1.3rem,3.6vw,3.4rem)] leading-tight font-bold tracking-[-0.05em] uppercase transition-all duration-500 group-hover:translate-x-6 group-hover:text-white">{t}</h3>
              <p className="relative text-lg transition-colors duration-500 group-hover:text-white">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#060606] px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-syncopate text-3xl font-bold tracking-[0.15em] text-[#f5f5f5] uppercase md:text-5xl">Questions</h2>
        <Reveal className="mt-12">
          <Accordion
            items={[
              { title: "What do I need to rent?", content: "A valid driving licence held for at least three years, a government ID and a credit card for the security deposit. Minimum age is 25." },
              { title: "How much is the security deposit?", content: "From ₹1 lakh to ₹3 lakh depending on the car, held on your card and released within 48 hours of return." },
              { title: "Can I add a second driver?", content: "Yes, free of charge, as long as they meet the same licence and age requirements." },
            ]}
            itemClassName="border-b border-[#c9ccd1]/20"
            buttonClassName="py-5 text-lg text-[#f5f5f5]"
            panelClassName="pb-5 text-[#c9ccd1]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#c9ccd1]/15 bg-[#060606] px-5 py-10 font-manrope text-[11px] tracking-[0.3em] text-[#c9ccd1]/50 uppercase md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-syncopate font-bold tracking-[0.3em] text-white">DRIVELUX</p>
        <a href="tel:+912266112200" className="hover:text-white">+91 22 6611 2200</a>
        <p>© 2026 DriveLux Mobility</p>
      </div>
    </footer>
  );
}

export default function CarRental01() {
  return (
    <div className="bg-[#060606]">
      <Header />
      <main>
        <Hero />
        <Fleet />
        <Experience />
        <Membership />
        <Included />
        <Faq />
        <Reserve />
      </main>
      <Footer />
    </div>
  );
}
