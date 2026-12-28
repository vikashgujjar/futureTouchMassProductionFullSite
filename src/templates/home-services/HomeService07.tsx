import { Clock, DoorOpen, Droplet, Frame, Lightbulb, Smile, Tv, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Handy Hero — "Friendly Handyman": cream, bright orange, royal blue, sticker price tags, chunky cards. Bricolage Grotesque. */

const p = getPhotos("home-service-07");
const links = [
  { label: "Price list", href: "#prices" },
  { label: "How it works", href: "#how" },
  { label: "Heroes", href: "#heroes" },
  { label: "Book", href: "#book" },
];

const jobs = [
  [Frame, "Hang pictures or mirrors", "Up to 4 items", "₹399"],
  [Tv, "Wall-mount a TV", "Up to 55\", bracket extra", "₹699"],
  [Lightbulb, "Install a light or fan", "Per fitting", "₹349"],
  [Droplet, "Fix a leaking tap", "Washer or cartridge", "₹299"],
  [DoorOpen, "Door that won't close", "Hinge, lock or planing", "₹449"],
  [Wrench, "Assemble flat-pack", "Wardrobe, bed or desk", "₹799"],
] as const;

function Header() {
  return (
    <header className="bg-[#fff8f0] font-bricolage">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#top" className="flex items-center gap-2 text-2xl font-extrabold text-[#1d3a8a]">
          <span className="grid size-11 -rotate-6 place-items-center rounded-2xl bg-[#ff6b00] text-white shadow-[3px_3px_0_#1d3a8a]"><Wrench className="size-6" aria-hidden /></span>
          Handy Hero
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 font-semibold text-[#1d3a8a] md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff6b00]">{l.label}</a>)}
          <a href="#book" className="rounded-full bg-[#1d3a8a] px-6 py-3 text-white shadow-[4px_4px_0_#ff6b00] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#ff6b00]">Book a hero</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#1d3a8a]" panelClassName="rounded-t-[2rem] bg-[#fff8f0] text-[#1d3a8a]" linkClassName="text-3xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#ffd9b8] px-5 pt-8 pb-24 font-bricolage text-[#1d3a8a] md:px-8 md:pt-12">
      <div className="mx-auto grid max-w-[92rem] items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="text-[clamp(3.4rem,9.4vw,9.4rem)] leading-[0.84] font-extrabold tracking-[-0.06em]">That little job you keep <span className="text-[#c94f00]">putting off?</span> Sorted.</h1>
          <p className="mt-8 max-w-lg text-xl font-medium md:text-2xl">Fixed prices for 60+ odd jobs. A friendly, verified handyman at your door in Pune, often the same day.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#prices" className="rounded-full bg-[#1d3a8a] px-8 py-5 text-xl font-bold text-white shadow-[5px_5px_0_#ff6b00] hover:translate-1 hover:shadow-[1px_1px_0_#ff6b00]">See the price list</a>
            <span className="flex items-center gap-2 text-lg font-semibold"><Clock className="size-5" aria-hidden /> Slots from 8am</span>
          </div>
        </div>
        {/* the crooked picture finally gets straightened */}
        <div className="relative mx-auto w-full max-w-[34rem] pt-24">
          <svg viewBox="0 0 400 110" className="absolute top-0 left-0 w-full" aria-hidden><circle cx="200" cy="16" r="9" fill="#1d3a8a" /></svg>
          <div className="origin-[50%_-4.5rem] animate-[straighten_4.2s_cubic-bezier(0.4,0,0.2,1)_0.5s_both]">
            <svg viewBox="0 0 400 90" className="absolute bottom-full left-0 w-full" aria-hidden><path d="M60 92 200 4 340 92" stroke="#1d3a8a" strokeWidth="5" fill="none" /></svg>
            <div className="relative aspect-[4/5] overflow-hidden border-[16px] border-[#1d3a8a] bg-white shadow-[0_40px_60px_-30px_#1d3a8a] md:border-[24px]"><Photo photo={p.hero} priority sizes="(min-width:1024px) 34rem, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          </div>
          <p className="fx-pop absolute -bottom-7 -left-2 rounded-full bg-[#ff6b00] px-7 py-4 text-2xl font-extrabold text-[#0f2460] md:-left-10" style={vars({ "--fx-d": "4.2s" })}>from ₹299</p>
        </div>
      </div>
    </section>
  );
}

function Prices() {
  const tone = ["bg-[#ffe27a]", "bg-[#ffb1c1]", "bg-[#b6ecc0]", "bg-[#a9dcff]", "bg-[#ffd0a1]", "bg-[#d9c8ff]"];
  return (
    <section id="prices" className="overflow-hidden bg-[#1d3a8a] px-5 py-24 font-bricolage md:px-8 md:py-32">
      <div className="mx-auto max-w-[92rem]">
        <div className="grid items-end gap-6 text-white md:grid-cols-[1.6fr_1fr]">
          <h2 className="text-6xl leading-[0.86] font-extrabold tracking-[-0.055em] md:text-9xl">Fixed prices. No surprises.</h2>
          <p className="text-xl font-medium">Includes labour and a 30-day guarantee. Parts billed at MRP. Tap a note to cross it off.</p>
        </div>
        {/* sticky notes from the fridge door: tick one and it's done */}
        <ul className="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map(([Icon, t, d, pr], i) => (
            <li key={t} className={["-rotate-2", "rotate-1 lg:mt-8", "-rotate-1", "rotate-2", "-rotate-1 lg:mt-8", "rotate-1"][i % 6]}>
              <label className={`group relative flex min-h-72 cursor-pointer flex-col justify-between p-7 text-[#0f2460] shadow-[0_24px_30px_-16px_#0009] transition duration-300 hover:-translate-y-2 has-checked:rotate-3 has-checked:opacity-95 has-focus-visible:outline-4 has-focus-visible:outline-offset-4 has-focus-visible:outline-white md:p-9 ${tone[i % 6]}`}>
                <input type="checkbox" className="peer sr-only" />
                <span className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 -rotate-2 bg-white/60" aria-hidden />
                <span className="flex items-start justify-between"><Icon className="size-12" aria-hidden /><span className="text-5xl font-extrabold tracking-tight">{pr}</span></span>
                <span><span className="block w-fit bg-[linear-gradient(#e5342b,#e5342b)] bg-[length:0%_6px] bg-[left_55%] bg-no-repeat text-4xl leading-[0.95] font-extrabold tracking-tight transition-[background-size] duration-500 group-has-checked:bg-[length:100%_6px]">{t}</span><span className="mt-2 block text-lg font-medium">{d}</span></span>
                <span className="pointer-events-none absolute right-6 bottom-6 scale-150 -rotate-12 rounded-lg border-4 border-[#a81616] px-3 text-2xl font-extrabold text-[#a81616] opacity-0 transition duration-300 group-has-checked:scale-100 group-has-checked:opacity-100" aria-hidden>Done!</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="mt-14 text-center"><a href="#book" className="inline-block rounded-full bg-white px-8 py-5 text-xl font-bold text-[#1d3a8a] hover:bg-[#ff6b00] hover:text-[#0f2460]">Not listed? Describe your job →</a></p>
      </div>
    </section>
  );
}

function How() {
  return (
    <section id="how" className="bg-[#fff8f0] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative aspect-[3/4] overflow-hidden rounded-3xl border-4 border-[#1d3a8a]"><Photo photo={p.gallery[2]} sizes="(min-width:768px) 22vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <Reveal variant="clip" delay={0.1} className="relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl border-4 border-[#1d3a8a]"><Photo photo={p.gallery[3]} sizes="(min-width:768px) 22vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        </div>
        <div>
          <Reveal><h2 className="font-bricolage text-5xl font-extrabold text-[#1d3a8a]">Easy as 1-2-3</h2></Reveal>
          <ol className="mt-8 space-y-5">
            {[["Pick your jobs", "Choose from the list or describe it — add photos if you like."], ["Choose a 2-hour slot", "Morning, afternoon or evening, 7 days a week."], ["Your hero arrives", "Tools, ladder and drop-sheets included. Pay by UPI when done."]].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="flex gap-4 rounded-3xl bg-white p-5 font-bricolage shadow-[4px_4px_0_#1d3a8a]">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#ff6b00] text-2xl font-extrabold text-white">{i + 1}</span>
                <div><h3 className="text-xl font-bold text-[#1d3a8a]">{t}</h3><p className="text-[#1d3a8a]/65">{d}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Heroes() {
  const h = [
    [p.team[1], "Ramesh", "Carpentry & doors · 19 yrs", "4.9"],
    [p.team[2], "Imran", "Electrical & fittings · 12 yrs", "4.8"],
  ] as const;
  return (
    <section id="heroes" className="bg-[#ffe8d6] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-bricolage text-5xl font-extrabold text-[#1d3a8a]">Meet a couple of our heroes</h2></Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {h.map(([ph, n, d, r], i) => (
            <Reveal key={n} delay={i * 0.1} className="flex items-center gap-5 rounded-[2rem] bg-white p-5 font-bricolage shadow-[6px_6px_0_#1d3a8a]">
              <span className="relative size-28 shrink-0 overflow-hidden rounded-3xl">
                <Photo photo={ph} sizes="112px" className="object-cover" frameClassName="absolute inset-0" />
              </span>
              <div>
                <h3 className="text-2xl font-extrabold text-[#1d3a8a]">{n}</h3>
                <p className="text-[#1d3a8a]/65">{d}</p>
                <p className="mt-2 flex items-center gap-1 font-bold text-[#ff6b00]"><Smile className="size-5" aria-hidden /> {r} from 600+ jobs</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#ff6b00] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-bricolage text-5xl font-extrabold text-white">Book a hero</h2>
          <p className="mt-4 font-bricolage text-xl text-white/90">Minimum visit ₹299. Pune city, PCMC and Hinjewadi.</p>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] border-4 border-[#1d3a8a] bg-[#fff8f0] p-6 font-bricolage shadow-[8px_8px_0_#1d3a8a] md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "jobs", label: "What needs fixing?", type: "textarea", rows: 3, required: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "slot", label: "Slot", type: "select", options: ["8 – 10am", "10am – 12pm", "12 – 2pm", "2 – 4pm", "4 – 6pm", "6 – 8pm"], required: true, half: true },
          ]}
          labelClassName="font-semibold text-[#1d3a8a]"
          inputClassName="rounded-2xl border-2 border-[#1d3a8a]/20 bg-white px-4 py-3 text-[#1d3a8a] focus:border-[#ff6b00]"
          buttonClassName="w-full rounded-full bg-[#1d3a8a] py-4 text-lg font-bold text-white hover:bg-[#ff6b00]"
          submitLabel="Send my hero!"
          successClassName="text-[#1d3a8a]"
          successTitle="Hero dispatched 🦸"
          successMessage="We'll confirm the slot and your handyman's name by WhatsApp."
        />
      </div>
    </section>
  );
}

function Guarantee() {
  const g = [
    ["On time, or ₹100 off", "If your Hero is late, we take it off the bill.", "bg-[#ff6b00] text-[#0f2460]"],
    ["Fixed price, upfront", "You approve the price before any work starts.", "bg-[#1d3a8a] text-white"],
    ["30-day fix warranty", "Same problem comes back? We fix it free.", "bg-[#0f2460] text-white"],
  ];
  return (
    <section id="guarantee" className="overflow-clip bg-[#ffe8d6] px-5 py-24 font-bricolage text-[#1d3a8a] md:px-8 md:py-32">
      <div className="mx-auto max-w-[92rem]">
        <h2 className="text-6xl leading-[0.86] font-extrabold tracking-[-0.055em] md:text-9xl">The Hero guarantee</h2>
        {/* three screws, driven home as you scroll */}
        <ul className="mt-16 grid gap-10 md:grid-cols-3">
          {g.map(([t, d, c], i) => (
            <li key={t} className="text-center">
              <div className={`relative mx-auto grid aspect-square w-full max-w-[25rem] place-items-center rounded-full p-10 shadow-[inset_0_-14px_0_#0003,0_24px_40px_-20px_#1d3a8a] ${c}`}>
                <div className="fx-turn absolute inset-[7%]" style={vars({ "--fx-from": `${-200 - i * 60}deg`, "--fx-to": "45deg" })} aria-hidden><span className="absolute top-1/2 left-0 h-[16%] w-full -translate-y-1/2 rounded-full bg-black/20" /><span className="absolute top-0 left-1/2 h-full w-[16%] -translate-x-1/2 rounded-full bg-black/20" /></div>
                <h3 className="relative text-4xl leading-[0.92] font-extrabold tracking-tight md:text-5xl">{t}</h3>
              </div>
              <p className="mx-auto mt-7 max-w-xs text-xl font-medium">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reviews() {
  const q = [
    ["Mounted the TV, fixed two leaky taps and hung 12 frames in one visit. Legend.", "Rohit"],
    ["The fixed price was exactly what I paid. No 'extra parts' story.", "Megha"],
    ["Assembled a wardrobe that defeated me for two weekends, in 90 minutes.", "Kabir"],
  ];
  return (
    <section id="reviews" className="bg-[#fff8f0] px-5 py-24 font-bricolage md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-bricolage text-5xl font-extrabold text-[#1d3a8a]">Happy homes</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {q.map(([t, n], i) => (
            <Reveal key={n} delay={i * 0.1} className="rounded-3xl bg-white p-7 shadow-[0_8px_0_#ffb27a]">
              <p className="text-[#ff6b00]">★★★★★</p>
              <p className="mt-3 text-lg text-[#0f2460]">&ldquo;{t}&rdquo;</p>
              <p className="mt-4 font-bold text-[#ff6b00]">— {n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1d3a8a] px-5 py-10 font-bricolage text-white/70 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-xl font-extrabold text-white">Handy Hero</p>
        <a href="tel:+919822011223" className="hover:text-[#ffb27a]">98220 11223</a>
        <p>© 2026 · Pune</p>
      </div>
    </footer>
  );
}

export default function HomeService07() {
  return (
    <div className="bg-[#fff8f0]">
      <Header />
      <main>
        <Hero />
        <Prices />
        <How />
        <Heroes />
        <Guarantee />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
