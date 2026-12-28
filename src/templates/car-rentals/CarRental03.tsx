import { Clock, Download, ShieldCheck, Smartphone, Star } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { InstantQuote } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* CityHop — "App-like Booking": lavender canvas, violet UI, rounded cards, a live booking widget. Plus Jakarta Sans. */

const p = getPhotos("car-rental-03");
const links = [
  { label: "Book", href: "#top" },
  { label: "How it works", href: "#how" },
  { label: "Fleet", href: "#fleet" },
  { label: "FAQ", href: "#faq" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#16123a]/5 bg-[#f6f5ff]/85 font-jakarta backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-extrabold text-[#16123a]">
          <span className="grid size-9 place-items-center rounded-xl bg-[#6d4aff] text-sm text-white">CH</span> CityHop
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 text-sm font-semibold text-[#16123a]/70 md:flex">
          {links.slice(1).map((l) => <a key={l.href} href={l.href} className="rounded-full px-4 py-2 hover:bg-white hover:text-[#16123a]">{l.label}</a>)}
          <a href="#app" className="ml-2 flex items-center gap-2 rounded-full bg-[#16123a] px-5 py-2.5 text-white hover:bg-[#6d4aff]"><Download className="size-4" aria-hidden /> Get the app</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#16123a]" panelClassName="rounded-t-3xl bg-white text-[#16123a]" linkClassName="text-2xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#6d4aff] px-5 pt-12 pb-24 md:px-10">
      <div className="fx-aurora absolute inset-0 -z-10 opacity-80" style={vars({ "--c1": "#a08bff", "--c2": "#ff7ac3", "--c3": "#4a24f0" })} aria-hidden />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-jakarta text-sm font-semibold text-[#16123a]">
            <Star className="size-4 fill-[#ffb800] text-[#ffb800]" aria-hidden /> 4.8 · 52,000 rentals in Bengaluru
          </span>
          <h1 className="mt-6 font-jakarta font-extrabold tracking-tight">
            <span className="block text-[clamp(2.4rem,5vw,4.4rem)] leading-none">A car in</span>
            {/* a sixty-second dial that is always running */}
            <span className="relative my-2 flex items-center gap-4">
              <span className="relative grid size-[clamp(11rem,24vw,21rem)] shrink-0 place-items-center">
                <svg viewBox="0 0 300 300" className="absolute inset-0 size-full" aria-hidden>
                  {Array.from({ length: 60 }, (_, i) => <path key={i} d="M150 8v22" stroke="#fff" strokeWidth="5" strokeLinecap="round" transform={`rotate(${i * 6} 150 150)`} className="animate-[tick-60_60s_linear_infinite]" style={{ animationDelay: `${i - 60}s` }} />)}
                </svg>
                <span className="text-[clamp(5.5rem,13vw,11.5rem)] leading-none tracking-[-0.08em]">60</span>
              </span>
              <span className="text-[clamp(1.8rem,4.4vw,4rem)] leading-none">seconds.</span>
            </span>
            <span className="block text-[clamp(1.9rem,3.6vw,3.2rem)] leading-tight">No counters, no queues.</span>
          </h1>
          <p className="mt-4 max-w-lg font-jakarta text-lg">Pick a car, see the exact price, unlock it with your phone. Hourly, daily or weekly — fuel and insurance sorted.</p>
          <div className="relative mt-8 aspect-[16/8] max-w-xl overflow-hidden rounded-[2rem] border-4 border-white">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 36rem, 100vw" className="object-cover" frameClassName="absolute inset-0" />
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 font-jakarta shadow-lg">
              <span className="relative grid size-10 place-items-center rounded-xl bg-[#0b7a53] text-white"><span className="fx-pulse absolute inset-0 rounded-xl border-2 border-[#0b7a53]" aria-hidden /><Smartphone className="size-5" aria-hidden /></span>
              <span><span className="block text-xs text-[#16123a]">Unlocked via app</span><span className="font-bold text-[#16123a]">KA 03 · Honda City</span></span>
            </div>
          </div>
        </div>
        {/* the quote lives in a phone */}
        <div className="relative rounded-[3.4rem] bg-[#16123a] p-3 shadow-[0_60px_100px_-30px_#16123a] lg:rotate-2 lg:transition-transform lg:duration-700 lg:hover:rotate-0">
          <span className="absolute top-6 left-1/2 z-10 h-6 w-28 -translate-x-1/2 rounded-full bg-[#16123a]" aria-hidden />
          <div className="overflow-hidden rounded-[2.7rem] bg-[#f6f5ff] px-2 pt-14 pb-3 [&>*]:shadow-none">
            <InstantQuote />
          </div>
        </div>
      </div>
    </section>
  );
}

function How() {
  const steps = [
    [Smartphone, "Pick & pay", "Choose a car and hub, pay by UPI or card. Your licence is verified once."],
    [Clock, "Walk up & unlock", "Find the car at your hub. Tap Unlock — the key is inside."],
    [ShieldCheck, "Drive & drop", "Fuel and cover included. Park back at any CityHop hub."],
  ] as const;
  return (
    <section id="how" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center"><h2 className="font-jakarta text-4xl font-extrabold text-[#16123a] md:text-5xl">How it works</h2></Reveal>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map(([Icon, t, d], i) => (
            <StaggerItem key={t} className="rounded-3xl bg-[#f6f5ff] p-8 font-jakarta">
              <div className="flex items-center justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-[#6d4aff] text-white"><Icon className="size-7" aria-hidden /></span>
                <span className="text-5xl font-extrabold text-[#6d4aff]/15">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#16123a]">{t}</h3>
              <p className="mt-2 text-[#16123a]/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Fleet() {
  const items = [
    [p.s.sedan, "Sedans", "from ₹2,199/day"],
    [p.s.suv, "SUVs", "from ₹2,899/day"],
    [p.tall, "Premium", "from ₹6,500/day"],
    [p.gallery[5], "Weekend coupés", "from ₹9,900/day"],
  ] as const;
  return (
    <section id="fleet" className="bg-[#f6f5ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-jakarta text-4xl font-extrabold text-[#16123a] md:text-5xl">1,200 cars across 38 hubs</h2>
          <p className="font-jakarta text-[#16123a]/60"><CountUp to={38} className="font-bold text-[#6d4aff]" /> hubs · open 24/7</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map(([ph, t, pr], i) => (
            <Reveal key={t} delay={i * 0.08} className="group overflow-hidden rounded-3xl bg-white p-3 font-jakarta">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" />
              </div>
              <p className="mt-3 px-1 font-bold text-[#16123a]">{t}</p>
              <p className="px-1 pb-1 text-sm text-[#6d4aff]">{pr}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-[#16123a]">Questions, answered</h2>
          <p className="mt-3 font-jakarta text-[#16123a]/60">Still stuck? Chat with us in the app — median reply 2 minutes.</p>
        </Reveal>
        <Accordion
          className="font-jakarta"
          itemClassName="mb-3 rounded-2xl bg-[#f6f5ff] px-5"
          buttonClassName="py-5 text-left font-bold text-[#16123a]"
          panelClassName="pb-5 text-[#16123a]/65"
          defaultOpen={0}
          items={[
            { title: "What documents do I need?", content: "A valid Indian driving licence (held 1+ year) and Aadhaar or passport. Verification takes about 3 minutes in the app." },
            { title: "Is fuel included?", content: "Yes on daily and weekly plans. Return with at least the same level, or we top up at pump price plus ₹100." },
            { title: "Is there a security deposit?", content: "₹2,000 for hatchbacks and sedans, ₹5,000 for SUVs — refunded to source within 48 hours." },
            { title: "Can I take the car out of Karnataka?", content: "Yes. Interstate permits are paid by you at the border; we'll show the amount in the app." },
          ]}
        />
      </div>
    </section>
  );
}

function App() {
  return (
    <section id="app" className="bg-[#f6f5ff] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-[#16123a] p-8 md:grid-cols-2 md:p-14">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-white md:text-5xl">Get ₹500 off your first trip</h2>
          <p className="mt-4 font-jakarta text-white/65">Leave your number and we&apos;ll text you the app link plus a first-ride code.</p>
        </Reveal>
        <ContactForm
          className="font-jakarta"
          hideLabels
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true, placeholder: "Your name" },
            { name: "phone", label: "Mobile number", type: "tel", required: true, half: true, placeholder: "Mobile number" },
          ]}
          inputClassName="rounded-2xl border-0 bg-white/10 px-5 py-4 text-white placeholder:text-white/40 focus:bg-white/15"
          buttonClassName="w-full rounded-2xl bg-[#6d4aff] py-4 font-bold text-white hover:bg-white hover:text-[#16123a]"
          submitLabel="Text me the link"
          successClassName="text-white"
          successTitle="Check your phone"
          successMessage="Your code CITYHOP500 is on its way."
        />
      </div>
    </section>
  );
}

function Cities() {
  const c = [
    ["Bengaluru", 420, "Koramangala, Whitefield, HSR", "#6d4aff", "#fff"],
    ["Mumbai", 380, "Andheri, Powai, Lower Parel", "#ff7ac3", "#16123a"],
    ["Delhi NCR", 340, "Gurugram, Noida, Saket", "#16123a", "#fff"],
    ["Hyderabad", 260, "HITEC City, Gachibowli", "#ffb800", "#16123a"],
    ["Pune", 210, "Baner, Kharadi, Viman Nagar", "#0b7a53", "#fff"],
    ["Chennai", 150, "OMR, Anna Nagar, T. Nagar", "#c9bdff", "#16123a"],
  ] as const;
  return (
    <section id="cities" className="overflow-hidden bg-white py-24 font-jakarta md:py-32">
      <h2 className="mx-auto max-w-7xl px-5 text-5xl font-extrabold tracking-tight text-[#16123a] md:px-10 md:text-8xl">Hop in, in 6 cities</h2>
      {/* bubble size = number of cars */}
      <ul className="mx-auto mt-12 flex max-w-[100rem] flex-wrap items-center justify-center px-3">
        {c.map(([city, cars, areas, bg, ink], i) => (
          <li key={city} className={`fx-bob -m-1.5 ${i % 2 ? "md:mt-20" : ""}`} style={vars({ "--fx-y": `${i % 2 ? -16 : 12}px`, "--fx-t": `${3 + i * 0.4}s` })}>
            <div className="grid aspect-square place-content-center rounded-full p-4 text-center transition-transform duration-500 hover:scale-105" style={{ width: `clamp(${Math.round(9 + cars / 60)}rem, ${(Math.sqrt(cars) * 1.18).toFixed(1)}vw, ${(Math.sqrt(cars) * 1.2).toFixed(1)}rem)`, background: bg, color: ink }}>
              <span className="text-3xl font-extrabold md:text-5xl">{cars}+</span>
              <h3 className="text-lg font-bold md:text-2xl">{city}</h3>
              <p className="mx-auto mt-1 max-w-44 text-xs md:text-sm">{areas}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Reviews() {
  const q = [
    ["Unlocked the car with the app in 20 seconds. No counter, no paperwork.", "Divya · App Store", "now"],
    ["Hourly pricing is perfect for IKEA runs. ₹249 and done.", "Kunal · Play Store", "2m"],
    ["Fuel's included and the cars are always clean. My go-to for weekend trips.", "Aisha · App Store", "9m"],
  ];
  return (
    <section id="reviews" className="overflow-clip bg-[#16123a] px-5 py-24 font-jakarta text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="text-[clamp(8rem,22vw,19rem)] leading-[0.8] font-extrabold tracking-[-0.08em] text-[#ffb800]">4.8</p>
          <h2 className="mt-6 text-4xl font-extrabold md:text-6xl">from 52,000 riders</h2>
          <p className="mt-3 text-white/85">Rated on the app stores</p>
        </div>
        {/* notifications landing one after another */}
        <div className="relative space-y-4 rounded-[3rem] border-2 border-white/25 bg-[linear-gradient(160deg,#3b2a9c,#7a4be0_60%,#ff7ac3)] p-4 pt-10 pb-24 md:p-8 md:pt-14">
          {q.map(([t, n, w], i) => (
            <Reveal key={n} variant="up" delay={0.2 + i * 0.35}>
              <figure className="rounded-3xl bg-white p-5 text-[#16123a] shadow-xl md:p-6">
                <p className="flex items-center gap-2 text-sm font-bold"><span className="grid size-6 place-items-center rounded-md bg-[#6d4aff] text-xs text-white">CH</span>CityHop<span className="ml-auto font-normal">{w}</span></p>
                <blockquote className="mt-3 text-lg font-semibold md:text-xl">&ldquo;{t}&rdquo;</blockquote>
                <figcaption className="mt-2 text-sm">{n} <span className="text-[#a86b00]">★★★★★</span></figcaption>
              </figure>
            </Reveal>
          ))}
          <span className="absolute bottom-6 left-1/2 h-1.5 w-32 -translate-x-1/2 rounded-full bg-white" aria-hidden />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f6f5ff] px-5 pb-10 font-jakarta text-sm text-[#16123a]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#16123a]/10 pt-8 md:flex-row">
        <p className="font-extrabold text-[#16123a]">CityHop Mobility Pvt. Ltd.</p>
        <a href="mailto:support@cityhop.in" className="hover:text-[#6d4aff]">support@cityhop.in</a>
        <p>© 2026 · Bengaluru</p>
      </div>
    </footer>
  );
}

export default function CarRental03() {
  return (
    <div className="bg-[#f6f5ff]">
      <Header />
      <main>
        <Hero />
        <How />
        <Fleet />
        <Cities />
        <Reviews />
        <Faq />
        <App />
      </main>
      <Footer />
    </div>
  );
}
