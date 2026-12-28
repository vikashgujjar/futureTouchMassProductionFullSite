import { CheckCircle2, Clock, HeartHandshake, MapPin, Phone, Sparkles, Star } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Sharma & Sons Plumbing — "Family Trust": warm cream, teal and a friendly serif. */

const p = getPhotos("plumber-03");
const links = [
  { label: "Our story", href: "#story" },
  { label: "Services", href: "#services" },
  { label: "The family", href: "#family" },
  { label: "Neighbours", href: "#neighbours" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1f2a2a]/10 bg-[#f8f1e4]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-[#0f766e] text-center font-young-serif text-[10px] leading-tight text-[#f8f1e4]">
            S&amp;S
            <br />
            1979
          </span>
          <span className="font-young-serif text-xl text-[#1f2a2a]">Sharma &amp; Sons</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-7 font-nunito font-semibold text-[#1f2a2a]/80 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#0f766e]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="tel:+911126543210" className="hidden items-center gap-2 rounded-full bg-[#0f766e] px-5 py-2.5 font-nunito font-bold text-white hover:bg-[#1f2a2a] lg:inline-flex">
          <Phone className="size-4" aria-hidden /> 011 2654 3210
        </a>
        <MobileMenu
          links={[...links, { label: "Book a visit", href: "#book" }]}
          variant="sheet"
          buttonClassName="text-[#1f2a2a]"
          panelClassName="bg-[#f8f1e4] text-[#1f2a2a]"
          linkClassName="font-young-serif text-2xl"
          footer={<a href="tel:+911126543210" className="block rounded-full bg-[#0f766e] py-3 text-center font-nunito font-bold text-white">Call 011 2654 3210</a>}
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#f8f1e4] px-5 pt-12 pb-20 text-[#1f2a2a] md:pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-nunito text-sm font-semibold shadow-sm">
            <Star className="size-4 fill-[#f5b301] text-[#f5b301]" aria-hidden /> 4.9 · 1,640 Google reviews
          </p>
          <h1 className="mx-auto mt-6 max-w-5xl font-young-serif text-[clamp(2.8rem,8.6vw,8rem)] leading-[0.94] tracking-[-0.02em]">
            Your family&apos;s plumber{" "}
            <span className="relative inline-block text-[#0f766e]">
              since 1979.
              <svg viewBox="0 0 300 24" className="absolute inset-x-0 -bottom-3 h-4 w-full md:h-6" fill="none" aria-hidden>
                <path className="fx-draw-in" style={vars({ "--fx-d": "0.6s" })} pathLength={1} d="M4 14C60 2 90 24 150 12S250 4 296 14" stroke="#f5b301" strokeWidth="7" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
        </div>
        {/* the album page: photos taped over each other */}
        <div className="relative mt-14 grid items-center gap-10 md:grid-cols-[1.25fr_1fr]">
          <div className="relative mx-auto w-full max-w-xl pb-10">
            <div className="relative w-[78%] -rotate-2 bg-white p-3 pb-14 shadow-xl">
              <Photo photo={p.hero} priority sizes="(min-width:768px) 460px, 80vw" frameClassName="aspect-[4/5]" />
              <p className="absolute bottom-3 left-5 font-caveat text-2xl">Still our favourite sound: no drip.</p>
              <span className="absolute -top-4 left-1/3 h-8 w-28 -rotate-3 bg-[#0f766e]/25" aria-hidden />
            </div>
            <div className="absolute right-0 bottom-0 w-[44%] rotate-6 bg-white p-2 pb-10 shadow-2xl transition-transform duration-500 hover:rotate-1">
              <Photo photo={p.tall} sizes="240px" frameClassName="aspect-square" className="sepia-[0.35]" />
              <p className="absolute bottom-1.5 left-3 font-caveat text-xl">Dadaji&apos;s tools</p>
            </div>
            <div className="fx-sway absolute top-10 right-0 w-44 rounded-sm bg-[#fff2a0] p-4 font-caveat text-xl leading-tight shadow-lg md:-right-4 md:w-52" style={vars({ "--fx-deg": "3deg" })}>
              3 generations, 1 promise: “Fix it like it&apos;s our own home.”
              <span className="mt-1 block text-right text-lg">— Dadaji, 1979</span>
            </div>
          </div>
          <div>
            <p className="font-nunito text-xl leading-relaxed text-[#1f2a2a]/80">
              From a cycle and a toolbag in Lajpat Nagar to twelve vans across South Delhi — we&apos;re still the
              plumbers your parents trusted, just a little faster.
            </p>
            <ul className="mt-8 grid gap-3 font-nunito sm:grid-cols-2">
              {["Same-day visits", "No hidden charges", "Shoe covers, always", "Senior-citizen discount"].map((x) => (
                <li key={x} className="flex items-center gap-2"><CheckCircle2 className="size-5 text-[#0f766e]" aria-hidden /> {x}</li>
              ))}
            </ul>
            <a href="#book" className="mt-9 inline-block rounded-full bg-[#1f2a2a] px-8 py-4 font-nunito font-bold text-[#f8f1e4] transition hover:bg-[#0f766e]">Book a family visit</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Story() {
  const years = [
    { y: "1979", t: "Ram Prakash Sharma starts out with a bicycle and a toolbag in Lajpat Nagar.", photo: p.tall, r: "-rotate-3" },
    { y: "1998", t: "Sons Vinod and Sunil join; the first shop opens on Ring Road.", photo: p.about, r: "rotate-2" },
    { y: "2015", t: "Granddaughter Pooja brings online booking and our first four vans.", photo: p.gallery[0], r: "-rotate-1" },
    { y: "Today", t: "Twelve vans, 34 plumbers, and still answering the phone ourselves.", photo: p.gallery[1], r: "rotate-3" },
  ];
  return (
    <section id="story" className="fx-rail bg-[#0f766e] text-[#f8f1e4]" style={vars({ "--fx-len": 2.8 })}>
      <div className="fx-rail-pin relative py-20 lg:py-0">
        <h2 className="max-w-2xl px-5 font-young-serif text-4xl leading-tight md:px-10 md:text-6xl">Our story, one decade at a time</h2>
        <ol className="fx-rail-track mt-10 items-center gap-10 px-5 pb-4 md:gap-24 md:px-10 md:pr-[20vw]" tabIndex={0} aria-label="Family timeline">
          {years.map((y) => (
            <li key={y.y} className="flex w-[80vw] flex-col gap-6 md:w-auto md:flex-row md:items-center md:gap-10">
              <div className={`w-full shrink-0 bg-white p-3 pb-10 shadow-2xl md:w-[21rem] ${y.r}`}>
                <Photo photo={y.photo} sizes="(min-width:768px) 340px, 80vw" frameClassName="aspect-square" className="sepia-[0.35]" />
              </div>
              <div className="md:w-72">
                <p className="font-young-serif text-6xl text-[#ffd66b] md:text-8xl">{y.y}</p>
                <p className="mt-3 font-nunito text-lg leading-relaxed">{y.t}</p>
              </div>
            </li>
          ))}
        </ol>
        {/* the bicycle that started it rides along the road */}
        <div className="relative mx-5 mt-8 hidden h-20 border-b-2 border-dashed border-[#f8f1e4]/50 md:mx-10 lg:block" aria-hidden>
          <div className="story-bike absolute bottom-0 left-0 w-full">
            <svg viewBox="0 0 120 74" className="h-16" fill="none" stroke="#ffd66b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              {[24, 96].map((x) => (
                <g key={x} className="fx-orbit" style={vars({ "--fx-t": "2.4s" })}>
                  <circle cx={x} cy="52" r="19" /><path strokeWidth="1.5" d={`M${x} 33v38M${x - 19} 52h38`} />
                </g>
              ))}
              <path d="M24 52 42 24H80L56 52ZM56 52 38 16M30 16h16M96 52 78 14h10" />
              <rect x="6" y="14" width="22" height="13" rx="2" fill="#ffd66b" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const list = ["Leaking taps & pipes", "Blocked drains & sinks", "Geyser installation", "Bathroom renovation", "RO & water purifier fitting", "Overhead tank cleaning", "Motor & pump repair", "Kitchen sink & dishwasher", "Concealed pipeline", "Annual home check-up"];
  return (
    <section id="services" className="bg-[#0f766e] px-5 py-24 text-[#f8f1e4]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal variant="left">
          <h2 className="font-young-serif text-4xl md:text-5xl">Everything water, under one roof</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-4 font-nunito text-lg sm:grid-cols-2">
            {list.map((x) => (
              <li key={x} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 size-5 shrink-0 text-[#fff7b8]" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="up" className="row-span-2">
            <Photo photo={p.s.pipes} sizes="25vw" frameClassName="h-full min-h-[360px] rounded-3xl" />
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <Photo photo={p.s.bath} sizes="25vw" frameClassName="aspect-square rounded-3xl" />
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <Photo photo={p.s.fixtures} sizes="25vw" frameClassName="aspect-square rounded-3xl" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Pledge() {
  const pr = [
    { icon: Clock, t: "On time, or ₹200 off", d: "If we're late beyond our 30-minute window, your visit gets cheaper. Simple." },
    { icon: Sparkles, t: "We leave it cleaner", d: "Shoe covers, drop sheets and a full clean-up before we go." },
    { icon: HeartHandshake, t: "Price before work", d: "You approve a written quote first. No surprises on the bill." },
  ];
  return (
    <section className="overflow-clip bg-[#f8f1e4] px-5 py-24 text-[#1f2a2a] md:py-32">
      {/* a letter from the family, on ruled paper */}
      <div className="fx-tip mx-auto max-w-4xl" style={vars({ "--fx-deg": "22deg" })}>
        <div className="relative -rotate-1 bg-[#fffdf6] bg-[repeating-linear-gradient(transparent_0_43px,#0f766e2b_43px_44px)] px-6 py-12 shadow-[0_40px_80px_-30px_rgb(31_42_42/.45)] md:px-20 md:py-16">
          <span className="absolute inset-y-0 left-3 w-px bg-[#d9534f]/50 md:left-12" aria-hidden />
          <h2 className="font-young-serif text-4xl md:text-6xl">The Sharma promise</h2>
          <ol className="mt-8 space-y-8">
            {pr.map((x) => (
              <li key={x.t} className="grid gap-1 md:grid-cols-[3rem_1fr] md:gap-5">
                <x.icon className="mt-1 size-9 text-[#0f766e]" aria-hidden />
                <div>
                  <h3 className="font-caveat text-4xl leading-none text-[#0f766e]">{x.t}</h3>
                  <p className="mt-2 font-nunito text-lg text-[#1f2a2a]/80">{x.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-right font-caveat text-4xl">— Vinod, Sunil &amp; Pooja</p>
          <div className="absolute -top-8 right-6 grid size-28 rotate-12 place-items-center rounded-full border-4 border-double border-[#d9534f] text-center font-young-serif text-sm leading-tight text-[#d9534f] md:-right-8 md:size-36 md:text-lg" aria-hidden>
            Family<br />Approved<br />1979
          </div>
        </div>
      </div>
    </section>
  );
}

function Family() {
  const f = [
    { n: "Vinod Sharma", r: "Second generation · 28 years" },
    { n: "Rahul Sharma", r: "Third generation · Operations" },
    { n: "Sunil Sharma", r: "Second generation · Head plumber" },
  ];
  return (
    <section id="family" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-young-serif text-4xl text-[#1f2a2a] md:text-5xl">Meet the family</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {f.map((m, i) => (
            <Reveal key={m.n} variant="up" delay={i * 0.12} className="text-center">
              <Photo photo={p.team[i]} sizes="(min-width:768px) 30vw, 80vw" frameClassName="mx-auto aspect-square w-4/5 rounded-full border-8 border-[#f8f1e4]" />
              <h3 className="mt-5 font-young-serif text-2xl text-[#1f2a2a]">{m.n}</h3>
              <p className="font-nunito text-[#1f2a2a]/60">{m.r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Neighbours() {
  const q = [
    { n: "Mrs. Kapoor, Defence Colony", t: "Three generations of Sharmas have fixed three generations of our bathrooms. Wouldn't call anyone else." },
    { n: "Arjun M., Greater Kailash", t: "Pooja sorted a booking on WhatsApp at 9pm and Sunil-ji was here by 10am. Polite, neat and fair." },
  ];
  return (
    <section id="neighbours" className="bg-[#f8f1e4] px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {q.map((x, i) => (
          <Reveal key={x.n} variant={i ? "right" : "left"} className="rounded-[2rem] bg-white p-10 shadow-sm">
            <p className="font-young-serif text-6xl leading-none text-[#0f766e]">&ldquo;</p>
            <p className="font-young-serif text-2xl leading-snug text-[#1f2a2a]">{x.t}</p>
            <p className="mt-6 font-nunito font-semibold text-[#1f2a2a]/60">{x.n}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-[2.5rem] bg-[#1f2a2a] p-8 text-[#f8f1e4] md:grid-cols-2 md:p-14">
        <div>
          <h2 className="font-young-serif text-4xl">Book a visit</h2>
          <p className="mt-4 font-nunito text-[#f8f1e4]/75">Tell us what&apos;s wrong and when suits you. We&apos;ll call back within 30 minutes (8am–9pm).</p>
          <div className="mt-8 rounded-2xl bg-[#f8f1e4]/10 p-6 font-nunito">
            <p className="flex items-center gap-2 font-bold">
              <MapPin className="size-5 text-[#fff7b8]" aria-hidden /> Our shop
            </p>
            <p className="mt-2 text-[#f8f1e4]/75">B-14, Ring Road Market, Lajpat Nagar IV, New Delhi 110024</p>
            <p className="mt-2 text-[#f8f1e4]/75">Mon – Sun · 8:00 am – 9:00 pm</p>
          </div>
        </div>
        <ContactForm
          className="font-nunito"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true },
            { name: "phone", label: "Phone number", type: "tel", required: true, half: true },
            { name: "area", label: "Colony / area", type: "text", required: true, half: true },
            { name: "problem", label: "What needs fixing?", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="font-semibold"
          inputClassName="rounded-xl border border-[#f8f1e4]/20 bg-[#f8f1e4]/5 px-4 py-3 text-[#f8f1e4]"
          buttonClassName="rounded-full bg-[#fff7b8] px-8 py-4 font-bold text-[#1f2a2a] hover:bg-white"
          submitLabel="Request a call-back"
          successTitle="Thank you! 🙏"
          successMessage="Pooja will call you back within 30 minutes to fix a time."
        />
      </div>
    </section>
  );
}

function Areas() {
  const areas = ["Lajpat Nagar", "Defence Colony", "Greater Kailash", "Malviya Nagar", "Hauz Khas", "Saket", "Kalkaji", "Green Park", "Jangpura", "South Extension"];
  return (
    <section id="areas" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-young-serif text-4xl text-[#1f2a2a] md:text-5xl">Where we work</h2>
        <p className="mt-3 text-center font-caveat text-2xl text-[#0f766e]">same neighbourhoods since 1992!</p>
        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {areas.map((a) => (
            <span key={a} className="rounded-full border-2 border-[#0f766e]/20 bg-[#f8f1e4] px-5 py-2 font-nunito font-semibold text-[#1f2a2a]">
              {a}
            </span>
          ))}
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            ["Mon – Sat", "8 am – 8 pm", "Regular visits and fittings"],
            ["Sunday", "9 am – 2 pm", "Repairs only"],
            ["Emergencies", "Any time", "Leaks, bursts and blockages"],
          ].map(([d, h, n], i) => (
            <Reveal key={d} delay={i * 0.08} className="rounded-3xl bg-[#f8f1e4] p-6 text-center font-nunito">
              <p className="font-young-serif text-2xl text-[#1f2a2a]">{d}</p>
              <p className="mt-1 text-xl font-bold text-[#0f766e]">{h}</p>
              <p className="mt-1 text-sm text-[#1f2a2a]/65">{n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f8f1e4] px-5 py-14 font-nunito text-[#1f2a2a]/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="font-young-serif text-2xl text-[#1f2a2a]">Sharma &amp; Sons Plumbing</p>
          <p className="mt-1 text-sm">Serving South Delhi families since 1979</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-5 text-sm font-semibold">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#0f766e]">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="font-caveat text-2xl text-[#0f766e]">With love, the Sharmas</p>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-center text-xs md:text-left">© 2026 Sharma &amp; Sons Sanitary Works · GSTIN 07ABCDS1979F1Z5</p>
    </footer>
  );
}

export default function Plumber03() {
  return (
    <div className="bg-[#f8f1e4]">
      <Header />
      <main>
        <Hero />
        <Story />
        <Services />
        <Pledge />
        <Family />
        <Neighbours />
        <Areas />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
