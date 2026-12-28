import { Droplet, Leaf, ReceiptText, ShieldCheck, Sparkles, Timer, Waves } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* AquaFix Pro — "Clean Water": airy aqua, wave dividers, rounded bubble shapes, Sora throughout. */

const p = getPhotos("plumber-05");
const links = [
  { label: "Services", href: "#services" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
  { label: "Book", href: "#book" },
];

function Wave({ fill, flip }: { fill: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-12 w-full md:h-20 ${flip ? "rotate-180" : ""}`}>
      <path fill={fill} d="M0,48 C240,90 480,0 720,32 C960,64 1200,16 1440,40 L1440,80 L0,80 Z" />
    </svg>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/85 px-5 py-3 font-sora shadow-lg shadow-[#00a6d6]/10 backdrop-blur">
        <a href="#top" className="flex items-center gap-2 font-bold text-[#06344a]">
          <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#5fd8f7] to-[#00a6d6] text-white">
            <Droplet className="size-5 fill-white" aria-hidden />
          </span>
          AquaFix<span className="font-light text-[#00a6d6]">Pro</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#06344a]/75 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#00a6d6]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#book" className="hidden rounded-full bg-[#00a6d6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06344a] md:inline-block">
          Book a visit
        </a>
        <MobileMenu
          links={links}
          variant="dropdown"
          buttonClassName="text-[#06344a]"
          panelClassName="bg-white text-[#06344a] rounded-3xl shadow-xl"
          linkClassName="font-sora text-xl"
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-gradient-to-b from-[#f4fcff] to-[#d9f5ff] font-sora">
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center px-5 pt-32 text-center md:pt-36">
        <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm text-[#007ba3] shadow-sm">
          <Leaf className="size-4" aria-hidden /> Water-saving repairs, Chennai
        </p>
        <h1 className="mt-6 text-[clamp(2.9rem,9.4vw,8.6rem)] leading-[0.92] font-semibold tracking-[-0.05em] text-[#06344a]">
          Every drop counts.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-[#06344a]/80">
          A dripping tap wastes 5,500 litres a year. Our acoustic leak detection finds hidden leaks fast — and fixes
          them without tearing up your floors.
        </p>
        {/* the tap that never stops */}
        <svg viewBox="0 0 160 230" className="mt-4 h-40 md:h-52" aria-hidden>
          <path d="M20 54h64c30 0 44 16 44 44v18h-30v-16c0-10-5-15-16-15H20Z" fill="#06344a" />
          <rect x="4" y="40" width="20" height="60" rx="5" fill="#06344a" />
          <rect x="52" y="30" width="14" height="28" fill="#06344a" /><rect x="30" y="18" width="58" height="14" rx="7" fill="#00a6d6" />
          <rect x="94" y="112" width="38" height="10" rx="4" fill="#00a6d6" />
          <path className="animate-[tap-drop_2.2s_ease-in_infinite]" d="M113 124c8 14 12 20 12 27a12 12 0 0 1-24 0c0-7 4-13 12-27Z" fill="#00a6d6" />
        </svg>
        <div className="flex-1" />
      </div>
      {/* rising water with the submerged half of the message */}
      <div className="relative -mt-10 bg-[#00a6d6] pb-28 text-white">
        <svg viewBox="0 0 2880 90" preserveAspectRatio="none" className="absolute bottom-full left-0 h-14 w-[200%] animate-marquee md:h-24" style={{ animationDuration: "14s" }} aria-hidden>
          <path fill="#7fdcf5" fillOpacity="0.7" d="M0 50C240 90 480 0 720 40S1200 90 1440 50 1920 0 2160 40 2640 90 2880 50V90H0Z" />
        </svg>
        <svg viewBox="0 0 2880 90" preserveAspectRatio="none" className="absolute bottom-full left-0 h-10 w-[200%] translate-y-px animate-marquee-rev md:h-16" style={{ animationDuration: "10s" }} aria-hidden>
          <path fill="#00a6d6" d="M0 40C240 80 480 0 720 40S1200 80 1440 40 1920 0 2160 40 2640 80 2880 40V90H0Z" />
        </svg>
        {[8, 21, 37, 58, 74, 90].map((x, i) => (
          <span key={x} className="absolute bottom-0 animate-[bubble_7s_ease-in_infinite] rounded-full border border-white/70 bg-white/20" style={{ left: `${x}%`, width: 10 + (i % 3) * 9, height: 10 + (i % 3) * 9, animationDelay: `${i * -1.3}s` }} aria-hidden />
        ))}
        <div className="relative mx-auto max-w-7xl px-5 pt-8 text-center">
          <p className="text-[clamp(2.6rem,8.6vw,7.8rem)] leading-[0.92] font-semibold tracking-[-0.05em]">So does every leak.</p>
          <div className="mt-10 grid items-center gap-10 text-left md:grid-cols-[1.2fr_1fr]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[16/10] rounded-[3rem] ring-8 ring-white/25" />
            <div>
              <p className="text-6xl font-semibold tracking-tight md:text-8xl">1.2M L</p>
              <p className="mt-2 text-lg">water saved for customers in 2025</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#book" className="rounded-full bg-white px-7 py-4 font-semibold text-[#06344a] transition hover:bg-[#06344a] hover:text-white">Book leak detection</a>
                <a href="#plans" className="rounded-full border-2 border-white px-7 py-4 font-semibold transition hover:bg-white/20">See care plans</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#00a6d6]"><Wave fill="#ffffff" /></div>
    </section>
  );
}

function Services() {
  const s = [
    { icon: Waves, t: "Acoustic leak detection", d: "Pinpoint hidden leaks in walls and floors to within 10 cm.", photo: p.s.pipes },
    { icon: Droplet, t: "Tap & mixer repair", d: "Cartridges, washers and aerators — low-flow upgrades on request.", photo: p.s.fixtures },
    { icon: ShieldCheck, t: "Bathroom waterproofing", d: "Crystalline treatments that stop seepage for good.", photo: p.s.bath },
    { icon: Timer, t: "Water-tank cleaning", d: "6-stage mechanised cleaning with UV disinfection.", photo: p.gallery[0] },
  ];
  return (
    <section id="services" className="bg-white px-5 py-20 font-sora">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold text-[#06344a] md:text-5xl">Gentle fixes, lasting results</h2>
          <p className="mt-4 font-light text-[#06344a]/65">Non-invasive diagnostics first. Only open what needs opening.</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {s.map((x) => (
            <StaggerItem key={x.t} className="flex gap-5 rounded-[2rem] bg-[#effaff] p-5 transition hover:bg-[#d9f5ff]">
              <Photo photo={x.photo} sizes="160px" frameClassName="size-32 shrink-0 rounded-[1.5rem] md:size-40" />
              <div className="py-2">
                <x.icon className="size-6 text-[#00a6d6]" aria-hidden />
                <h3 className="mt-3 text-xl font-semibold text-[#06344a]">{x.t}</h3>
                <p className="mt-2 text-sm font-light text-[#06344a]/70">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Plans() {
  const plans = [
    { n: "Drop", pr: "₹1,499", per: "/year", f: ["1 inspection visit", "Tap & flush tune-up", "10% off repairs"] },
    { n: "Stream", pr: "₹3,999", per: "/year", f: ["2 inspection visits", "Tank cleaning ×1", "Leak scan of 2 bathrooms", "20% off repairs"], hot: true },
    { n: "Ocean", pr: "₹7,499", per: "/year", f: ["4 inspection visits", "Tank cleaning ×2", "Whole-home leak scan", "Free minor parts", "Priority 4-hour response"] },
  ];
  return (
    <section id="plans" className="bg-white font-sora">
      <Wave fill="#06344a" />
      <div className="bg-[#06344a] px-5 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-semibold md:text-5xl">Home water care plans</h2>
          <div className="mt-14 grid items-center gap-6 md:grid-cols-3">
            {plans.map((x, i) => (
              <Reveal key={x.n} delay={i * 0.1} className={`rounded-[2rem] p-8 ${x.hot ? "bg-gradient-to-br from-[#00a6d6] to-[#45c9b0] md:py-12" : "bg-white/5 ring-1 ring-white/15"}`}>
                {x.hot && <p className="mb-3 inline-block rounded-full bg-white/25 px-3 py-1 text-xs">Most popular</p>}
                <h3 className="text-2xl font-semibold">{x.n}</h3>
                <p className="mt-4">
                  <span className="text-5xl font-semibold">{x.pr}</span>
                  <span className="text-white/70">{x.per}</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm font-light">
                  {x.f.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Droplet className="size-4 shrink-0 fill-current" aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
                <a href="#book" className={`mt-8 block rounded-full py-3 text-center font-semibold ${x.hot ? "bg-white text-[#06344a]" : "bg-[#00a6d6] text-white"}`}>
                  Choose {x.n}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      <Wave fill="#06344a" flip />
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-20 font-sora">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="text-4xl font-semibold text-[#06344a]">Questions, answered</h2>
          <Reveal variant="clip" className="mt-8">
            <Photo photo={p.about} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[4/3] rounded-[2rem]" />
          </Reveal>
        </div>
        <div className="md:col-span-3">
          <Accordion
            items={[
              { title: "How does acoustic leak detection work?", content: "Sensitive ground microphones and thermal cameras pick up the sound and temperature signature of escaping water, so we can mark the leak before opening anything." },
              { title: "Will you break my tiles?", content: "Usually only one or two tiles directly over the leak. We carry matching grout and offer tile-matching from our partner store." },
              { title: "How long does tank cleaning take?", content: "About 2–3 hours for a typical 1,000–2,000 litre overhead tank, including UV disinfection." },
              { title: "Do you serve apartments and gated communities?", content: "Yes — we hold annual contracts with 40+ Chennai RWAs and handle building-wide riser leak audits." },
            ]}
            itemClassName="border-b border-[#06344a]/10"
            buttonClassName="py-5 text-left text-lg font-medium text-[#06344a]"
            panelClassName="pb-5 font-light text-[#06344a]/70"
            defaultOpen={0}
          />
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-gradient-to-b from-white to-[#d9f5ff] px-5 py-20 font-sora">
      <div className="mx-auto max-w-3xl rounded-[2.5rem] bg-white p-8 shadow-2xl shadow-[#00a6d6]/15 md:p-12">
        <h2 className="text-center text-3xl font-semibold text-[#06344a] md:text-4xl">Book a visit</h2>
        <p className="mt-2 text-center font-light text-[#06344a]/60">Slots available today across Chennai.</p>
        <ContactForm
          className="mt-8"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: ["Leak detection", "Tap & mixer repair", "Waterproofing", "Tank cleaning", "Care plan enquiry"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "notes", label: "Anything we should know?", type: "textarea", rows: 3 },
          ]}
          inputClassName="rounded-2xl border border-[#06344a]/10 bg-[#effaff] px-4 py-3 text-[#06344a] focus:border-[#00a6d6]"
          labelClassName="text-sm text-[#06344a]/70"
          buttonClassName="w-full rounded-full bg-[#00a6d6] py-4 font-semibold text-white hover:bg-[#06344a]"
          submitLabel="Confirm booking"
          successTitle="You're booked in 💧"
          successMessage="We'll send a WhatsApp confirmation with your technician's name and arrival window."
        />
      </div>
    </section>
  );
}

function AquaPromise() {
  const items = [
    { icon: Timer, t: "On time or ₹200 off", d: "If we're more than 15 minutes late, it comes off your bill.", s: "md:mt-0" },
    { icon: ReceiptText, t: "Price before work", d: "A fixed quote you approve on your phone before we start.", s: "md:mt-24" },
    { icon: Sparkles, t: "Clean as we found it", d: "Shoe covers, drop sheets and a wipe-down after every job.", s: "md:mt-8" },
    { icon: ShieldCheck, t: "90-day guarantee", d: "If the same fault comes back, we fix it free.", s: "md:mt-32" },
  ];
  return (
    <section id="promise" className="overflow-clip bg-white px-5 py-24 font-sora text-[#06344a] md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-5xl font-semibold tracking-tight md:text-7xl">Four drops of trust</h2>
        <ul className="mt-20 grid gap-x-6 gap-y-16 sm:grid-cols-2 md:grid-cols-4">
          {items.map((x, i) => (
            <li key={x.t} className={x.s}>
              <Reveal variant="down" delay={i * 0.14}>
                <div className="relative mx-auto aspect-square w-full max-w-[17rem] rotate-45 bg-gradient-to-br from-[#c9f3ff] via-[#5fd8f7] to-[#00a6d6] shadow-[0_30px_60px_-20px_#00a6d6aa] [border-radius:0_50%_50%_50%]">
                  <div className="absolute inset-0 grid -rotate-45 place-content-center p-9 pt-14 text-center">
                    <x.icon className="mx-auto size-8" aria-hidden />
                    <h3 className="mt-3 text-lg leading-tight font-semibold">{x.t}</h3>
                    <p className="mt-2 text-[13px] leading-snug">{x.d}</p>
                  </div>
                </div>
                <svg viewBox="0 0 200 40" className="mx-auto mt-6 w-44" fill="none" stroke="#00a6d6" aria-hidden>
                  <ellipse cx="100" cy="20" rx="30" ry="6" className="fx-pulse" />
                  <ellipse cx="100" cy="20" rx="46" ry="9" className="fx-pulse" style={vars({ "--fx-d": "0.8s" })} />
                </svg>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    ["The geyser was fixed in under an hour and they explained exactly what had failed.", "Pooja N.", "Indiranagar"],
    ["Booked the annual care plan after the first visit. Two tank cleanings and a leak fix, no extra cost.", "Harish R.", "HSR Layout"],
    ["Polite, quick and the price on the app was exactly what I paid.", "Leena D.", "Koramangala"],
  ];
  return (
    <section id="reviews" className="bg-gradient-to-b from-[#d9f5ff] to-white px-5 py-20 font-sora">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold text-[#06344a] md:text-5xl">Happy taps, happy homes</h2>
        <p className="mt-2 text-[#06344a]/65">4.8 ★ from 1,900 verified bookings</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {r.map(([q, n, a], i) => (
            <Reveal key={n} delay={i * 0.08} as="figure" className="rounded-[2rem] bg-white p-7 shadow-[0_20px_40px_-20px_rgba(6,52,74,0.25)]">
              <p className="text-[#00a6d6]" aria-label="5 out of 5 stars">★★★★★</p>
              <blockquote className="mt-3 text-[#06344a]">“{q}”</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-[#06344a]">
                {n} <span className="font-normal text-[#06344a]/55">· {a}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#d9f5ff] font-sora">
      <Wave fill="#06344a" />
      <div className="bg-[#06344a] px-5 pt-6 pb-10 text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-lg font-semibold text-white">
            AquaFix<span className="font-light text-[#5fd8f7]">Pro</span>
          </p>
          <p className="text-sm">42, 3rd Main Road, Besant Nagar, Chennai 600090</p>
          <div className="flex gap-6 text-sm">
            <a href="tel:+914442113300" className="hover:text-white">044 4211 3300</a>
            <a href="mailto:care@aquafixpro.in" className="hover:text-white">care@aquafixpro.in</a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-xs text-white/40">© 2026 AquaFix Pro Services. Saving water, one fix at a time.</p>
      </div>
    </footer>
  );
}

export default function Plumber05() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Plans />
        <Faq />
        <AquaPromise />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
