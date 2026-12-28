import { Flame, MapPin, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import type { ReactNode } from "react";

/* Smoke Street BBQ — "Street Food Loud": mustard yellow, black, red stickers, chunky borders, Anton + Rubik. */

const p = getPhotos("restaurant-09");
const links = [
  { label: "Combos", href: "#combos" },
  { label: "The pit", href: "#pit" },
  { label: "Find the truck", href: "#truck" },
  { label: "Catering", href: "#catering" },
];

const combos = [
  { n: "The Pitmaster", d: "Half rack pork ribs + brisket + 2 sides + soda", pr: "₹899", was: "₹1,140", ph: p.gallery[3], tag: "BEST SELLER", rot: "-rotate-2" },
  { n: "Burger Bros", d: "2 smash burgers + loaded fries + 2 cold drinks", pr: "₹649", was: "₹820", ph: p.gallery[1], tag: "FOR TWO", rot: "rotate-1" },
  { n: "Rib Riot", d: "Full rack ribs, slaw, pickles, cornbread", pr: "₹1,099", was: "₹1,350", ph: p.gallery[0], tag: "FEEDS 3", rot: "-rotate-1" },
];

function Sticker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`inline-block border-[3px] border-[#111111] px-3 py-1 font-anton tracking-wider shadow-[4px_4px_0_#111111] ${className}`}>{children}</span>;
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-[#111111] bg-[#ffcb2f] font-rubik">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="font-anton text-3xl tracking-wide text-[#111111] uppercase">Smoke<span className="text-[#d7261e]">Street</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-bold text-[#111111] uppercase md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#d7261e]">{l.label}</a>)}
          <a href="#combos" className="border-[3px] border-[#111111] bg-[#d7261e] px-4 py-2 text-white shadow-[4px_4px_0_#111111] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#111111]">Order now</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#111111]" panelClassName="bg-[#d7261e] text-white" linkClassName="font-anton text-6xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  const puffs = [[60, 20, 130], [180, 0, 170], [340, 30, 150], [470, 0, 190], [640, 24, 150], [760, 4, 160]];
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#ffcb2f] px-5 pt-12 pb-40 md:px-10 md:pt-14" style={{ backgroundImage: "repeating-conic-gradient(from 0deg at 72% 58%, #ffcb2f 0 7.5deg, #ffb91a 7.5deg 15deg)" }}>
      <div className="relative mx-auto max-w-7xl">
        <h1 className="relative font-anton leading-[0.88] text-[#111111] uppercase">
          <span className="relative z-20 block text-[clamp(5rem,20vw,19rem)]">
            Smoke.
          </span>
          <span className="relative z-20 inline-block text-[clamp(4rem,14.5vw,13.5rem)] text-[#d7261e]">
            Sauce.
            {/* drips off the letters */}
            {[["8%", "0.5em", 0], ["23%", "0.8em", 0.3], ["41%", "0.35em", 0.6], ["63%", "0.62em", 0.15], ["80%", "0.42em", 0.45]].map(([l, h, d], i) => (
              <span key={i} className="absolute top-[84%] w-[0.055em] origin-top animate-[paint-drip_2.4s_cubic-bezier(0.3,0,0.2,1)_both] rounded-b-full bg-[#d7261e]" style={{ left: l, height: h, animationDelay: `${0.5 + Number(d)}s` }} aria-hidden />
            ))}
          </span>
          <span className="relative z-20 mt-10 block w-fit -rotate-2 bg-[#111111] px-5 py-3 text-[clamp(2.4rem,6.4vw,5.6rem)] text-[#ffcb2f] md:mt-16">Sticky fingers.</span>
        </h1>
        {/* the grill, in a comic burst */}
        <div className="relative z-10 mx-auto mt-10 aspect-square w-full max-w-md md:absolute md:top-24 md:right-0 md:mt-0 md:w-[46%] md:max-w-[36rem]">
          <svg viewBox="0 0 400 400" className="absolute -inset-[9%] size-[118%]" aria-hidden>
            <path className="fx-orbit" style={{ ...vars({ "--fx-t": "60s" }), transformBox: "fill-box", transformOrigin: "center" }} d={Array.from({ length: 36 }, (_, i) => { const r = i % 2 ? 158 : 196; const a = (i * Math.PI) / 18; return `${i ? "L" : "M"}${(200 + r * Math.cos(a)).toFixed(1)} ${(200 + r * Math.sin(a)).toFixed(1)}`; }).join("") + "Z"} fill="#d7261e" stroke="#111" strokeWidth="6" />
          </svg>
          <div className="absolute inset-[8%] overflow-hidden rounded-full border-[7px] border-[#111111]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 38vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <span className="fx-sway absolute right-0 bottom-2 grid size-28 place-items-center rounded-full border-4 border-[#111111] bg-white text-center font-anton text-xl leading-tight text-[#111111] md:size-36 md:text-3xl" style={vars({ "--fx-deg": "9deg" })}>14 HRS<br />SMOKED</span>
        </div>
        <div className="relative z-20 mt-10 grid max-w-2xl gap-6">
          <p className="font-rubik text-lg font-medium text-[#111111]">Loud, smoky BBQ in Hyderabad. Meat smoked for 14 hours over hickory and tamarind wood, served from a red truck and a tiny counter.</p>
          <div className="flex flex-wrap gap-4 font-rubik font-black uppercase">
            <a href="#combos" className="border-4 border-[#111111] bg-[#111111] px-7 py-4 text-[#ffcb2f] shadow-[6px_6px_0_#d7261e] hover:translate-x-1 hover:translate-y-1 hover:shadow-none">Grab a combo</a>
            <a href="#truck" className="border-4 border-[#111111] bg-white px-7 py-4 text-[#111111] shadow-[6px_6px_0_#111111] hover:translate-x-1 hover:translate-y-1 hover:shadow-none">Where&apos;s the truck?</a>
          </div>
        </div>
      </div>
      {/* a bank of cartoon smoke rolling along the floor */}
      <svg viewBox="0 0 900 150" preserveAspectRatio="xMidYMax slice" className="pointer-events-none absolute inset-x-0 -bottom-6 z-0 h-36 w-full md:h-44" aria-hidden>
        {puffs.map(([x, y, r], i) => <circle key={x} cx={x + 40} cy={y + 110} r={r / 2} fill="#fff" stroke="#111" strokeWidth="5" className="animate-[breathe_5s_ease-in-out_infinite]" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animationDelay: `-${i * 0.8}s` }} />)}
        <rect x="-300" y="118" width="1500" height="40" fill="#fff" />
      </svg>
    </section>
  );
}

function Strip() {
  return (
    <div className="-rotate-1 border-y-4 border-[#111111] bg-[#d7261e] py-3 text-white">
      <Marquee speed={25}>
        {["BRISKET", "PULLED PORK", "SMASH BURGERS", "BURNT ENDS", "MAC & CHEESE", "PICKLES", "HOT LINKS", "CORNBREAD"].map((t) => (
          <span key={t} className="mx-6 flex items-center gap-6 font-anton text-3xl tracking-wider">{t} <Flame className="size-6 text-[#ffcb2f]" aria-hidden /></span>
        ))}
      </Marquee>
    </div>
  );
}

function Combos() {
  return (
    <section id="combos" className="bg-[#fff4cc] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h2 className="font-anton text-6xl text-[#111111] uppercase md:text-8xl">Combo <span className="text-[#d7261e]">deals</span></h2>
          <p className="mt-2 font-rubik font-semibold text-[#111111]/70">Save about 20% vs ordering à la carte. All day, every day.</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-3">
          {combos.map((c) => (
            <StaggerItem key={c.n}>
              <Tilt className={c.rot}>
                <article className="relative border-4 border-[#111111] bg-white shadow-[8px_8px_0_#111111]">
                  <Sticker className="absolute -top-4 left-4 z-10 rotate-[-4deg] bg-[#ffcb2f] text-sm text-[#111111]">{c.tag}</Sticker>
                  <div className="relative aspect-[4/3] border-b-4 border-[#111111]">
                    <Photo photo={c.ph} sizes="(min-width:768px) 30vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-anton text-3xl text-[#111111] uppercase">{c.n}</h3>
                    <p className="mt-2 font-rubik text-sm text-[#111111]/70">{c.d}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="font-anton text-4xl text-[#d7261e]">{c.pr} <s className="font-rubik text-base text-[#111111]/40">{c.was}</s></p>
                      <a href="#catering" className="border-[3px] border-[#111111] bg-[#111111] px-4 py-2 font-rubik text-sm font-black text-[#ffcb2f] uppercase hover:bg-[#d7261e] hover:text-white">Add</a>
                    </div>
                  </div>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Pit() {
  return (
    <section id="pit" className="overflow-clip bg-[#111111] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_9rem_1fr]">
        <div>
          <h2 className="font-anton text-7xl leading-[0.9] text-[#ffcb2f] uppercase md:text-9xl">Inside<br />the pit</h2>
          <p className="mt-6 max-w-lg font-rubik text-lg text-white/90">Our 1,000-gallon offset smoker, “Big Bertha”, was welded in Secunderabad from an old propane tank. She runs 24/7 on hickory and tamarind.</p>
          <dl className="mt-10 font-rubik text-white">
            {[["Brisket", "14h", 100], ["Ribs", "6h", 43]].map(([l, n, w]) => (
              <div key={l} className="mt-5">
                <div className="flex justify-between font-anton text-3xl uppercase"><dt>{l}</dt><dd>{n}</dd></div>
                <div className="mt-2 h-8 border-4 border-white"><span className="fx-fill-x block h-full origin-left bg-[repeating-linear-gradient(115deg,#d7261e_0_16px,#ff6b2c_16px_32px)]" style={{ width: `${w}%` }} /></div>
              </div>
            ))}
          </dl>
        </div>
        {/* pit thermometer */}
        <div className="mx-auto flex h-[24rem] flex-col items-center font-anton md:h-[34rem]">
          <p className="pb-3 text-4xl text-[#ffcb2f]">110°C</p>
          <div className="relative w-16 flex-1 overflow-clip rounded-t-full border-[6px] border-b-0 border-white bg-[#2a2a2a]">
            <span className="fx-fill-y absolute inset-x-2 bottom-0 h-[86%] origin-bottom rounded-t-full bg-[#d7261e]" />
            {Array.from({ length: 11 }, (_, i) => <span key={i} className="absolute right-0 h-1 bg-white" style={{ bottom: `${i * 8.6}%`, width: i % 5 ? "35%" : "60%" }} />)}
          </div>
          <span className="-mt-3 grid size-28 place-items-center rounded-full border-[6px] border-white bg-[#d7261e] text-center text-lg leading-none text-white uppercase">Pit<br />temp</span>
        </div>
        <div className="relative mx-auto h-[30rem] w-full max-w-md md:h-[38rem]">
          <div className="absolute top-0 left-0 h-[62%] w-[72%] -rotate-3 overflow-hidden border-[6px] border-[#ffcb2f]">
            <Photo photo={p.gallery[2]} sizes="(min-width:1024px) 28vw, 70vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <div className="absolute right-0 bottom-0 h-[58%] w-[66%] rotate-3 overflow-hidden border-[6px] border-[#d7261e]">
            <Photo photo={p.tall} sizes="(min-width:1024px) 26vw, 66vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TruckSection() {
  const stops = [
    ["Mon – Wed", "Jubilee Hills Rd No. 36", "6pm – 11pm"],
    ["Thu – Fri", "HITEC City, Cyber Towers lane", "12pm – 3pm, 7pm – 11pm"],
    ["Sat – Sun", "Gachibowli Stadium gate 2", "1pm – midnight"],
  ];
  return (
    <section id="truck" className="bg-[#ffcb2f] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-5xl">
        <Reveal className="flex items-center gap-4">
          <Truck className="size-14 text-[#d7261e]" aria-hidden />
          <h2 className="font-anton text-6xl text-[#111111] uppercase md:text-7xl">Find the truck</h2>
        </Reveal>
        <div className="mt-10 grid gap-4">
          {stops.map(([d, w, t], i) => (
            <Reveal key={d} delay={i * 0.08} className="flex flex-col gap-2 border-4 border-[#111111] bg-white p-5 shadow-[6px_6px_0_#111111] sm:flex-row sm:items-center sm:justify-between">
              <span className="font-anton text-2xl text-[#d7261e] uppercase">{d}</span>
              <span className="flex items-center gap-2 font-rubik font-bold text-[#111111]"><MapPin className="size-5" aria-hidden /> {w}</span>
              <span className="font-rubik text-sm font-semibold text-[#111111]/70">{t}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Catering() {
  return (
    <section id="catering" className="border-t-4 border-[#111111] bg-[#d7261e] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-anton text-6xl text-white uppercase md:text-7xl">Order ahead or book the truck</h2>
          <p className="mt-5 font-rubik text-lg text-white/85">Pre-order a combo for pickup, or bring Big Bertha to your office party, wedding sangeet or society event (40 – 400 guests).</p>
        </Reveal>
        <ContactForm
          className="border-4 border-[#111111] bg-white p-6 font-rubik shadow-[10px_10px_0_#111111] md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "What do you need?", type: "select", options: ["Pickup order", "Truck catering", "Bulk office order"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "details", label: "Combos, guest count, location", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="text-sm font-black text-[#111111] uppercase"
          inputClassName="border-[3px] border-[#111111] bg-[#fff4cc] px-4 py-3 font-semibold text-[#111111] focus:bg-white"
          buttonClassName="w-full border-4 border-[#111111] bg-[#ffcb2f] py-4 font-anton text-2xl tracking-wider text-[#111111] uppercase shadow-[6px_6px_0_#111111] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
          submitLabel="Send it"
          successClassName="text-[#111111]"
          successTitle="BOOM. Got it."
          successMessage="We'll call you back within 30 minutes."
        />
      </div>
    </section>
  );
}

function Sauces() {
  const s = [
    ["Sweet heat", "Jaggery, tamarind and Kashmiri chilli", 2, "#c2410c"],
    ["Smoke bomb", "Chipotle, cumin and burnt onion", 3, "#5b2a1a"],
    ["Ghost town", "Bhut jolokia and charred lime", 5, "#d7261e"],
    ["Mustard gold", "Kasundi and wildflower honey", 1, "#e0a100"],
  ] as const;
  return (
    <section id="sauces" className="overflow-hidden bg-[#fff4cc] px-5 pt-24 font-rubik md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-anton text-7xl text-[#111111] uppercase md:text-[11rem] md:leading-none">Sauce wall</h2>
        {/* squeeze bottles; give one a squeeze */}
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-8">
          {s.map(([t, d, heat, c]) => (
            <article key={t} className="group flex flex-col items-center">
              <span className="h-20 w-9 border-x-4 border-t-4 border-[#111111] transition-transform duration-300 [clip-path:polygon(38%_0,62%_0,100%_100%,0_100%)] group-hover:-translate-y-2" style={{ background: c }} aria-hidden />
              <span className="h-9 w-[70%] rounded-t-xl border-4 border-[#111111] transition-transform duration-300 group-hover:-translate-y-1" style={{ background: c }} aria-hidden />
              <div className="relative -mt-1 flex w-full flex-1 flex-col rounded-t-[2.5rem] border-4 border-b-0 border-[#111111] px-4 pt-10 pb-10 text-center transition-transform duration-300 group-hover:scale-x-[0.94] md:px-6" style={{ background: `linear-gradient(90deg, #fff6 6%, transparent 7% 12%, #fff4 13% 17%, transparent 18%), ${c}` }}>
                <div className="flex-1 border-4 border-[#111111] bg-[#fff4cc] px-3 py-6 text-[#111111]">
                  <h3 className="font-anton text-2xl uppercase md:text-4xl">{t}</h3>
                  <p className="mt-2 text-sm font-medium">{d}</p>
                </div>
                <p className="mt-5 flex justify-center gap-1" aria-label={`Heat ${heat} of 5`}>
                  {[0, 1, 2, 3, 4].map((n) => <Flame key={n} className={`size-5 md:size-7 ${n < heat ? "fill-white text-white" : "text-white/50"}`} />)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="-mx-10 h-6 border-y-4 border-[#111111] bg-[#d7261e]" aria-hidden />
    </section>
  );
}

function Challenge() {
  return (
    <section id="challenge" className="overflow-hidden bg-[#111111] px-5 py-24 font-rubik text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="inline-block -rotate-2 bg-[#d7261e] px-3 py-1 font-anton text-xl uppercase">Are you brave?</p>
          <h2 className="mt-4 font-anton text-7xl leading-[0.9] text-[#ffcb2f] uppercase md:text-[10rem]">The 2&nbsp;kg platter</h2>
          <p className="mt-6 max-w-lg text-lg text-white/90">Brisket, ribs, pulled pork, wings and fries. Finish it in 30 minutes and it&apos;s free, plus your photo on the wall of fame.</p>
          <p className="mt-6 font-anton text-2xl uppercase"><span className="text-[#ffcb2f]">₹2,499</span> if you fail</p>
          <div className="mt-6 flex max-w-lg flex-wrap items-center gap-1.5">
            {Array.from({ length: 17 }, (_, i) => <span key={i} className="grid size-9 place-items-center bg-[#ffcb2f] font-anton text-[#111111]" style={{ rotate: `${((i * 7) % 9) - 4}deg` }} aria-hidden>★</span>)}
            <p className="ml-3 font-bold">17 winners so far</p>
          </div>
        </div>
        {/* thirty minutes on the clock */}
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <svg viewBox="0 0 400 400" className="size-full" role="img" aria-label="A kitchen timer set to 30 minutes">
            <circle cx="200" cy="200" r="190" fill="#d7261e" stroke="#fff" strokeWidth="8" />
            <path d="M200 200V28A172 172 0 0 1 200 372Z" fill="#ffcb2f" />
            {Array.from({ length: 60 }, (_, i) => <path key={i} d={i % 5 ? "M200 22v12" : "M200 22v26"} stroke="#fff" strokeWidth={i % 5 ? 3 : 6} transform={`rotate(${i * 6} 200 200)`} />)}
            <g className="animate-[spin_12s_linear_infinite]" style={{ transformBox: "view-box", transformOrigin: "200px 200px" }}><path d="M192 230 197 50h6l5 180Z" fill="#111" /></g>
            <circle cx="200" cy="200" r="66" fill="#111" />
          </svg>
          <p className="absolute inset-0 grid place-content-center text-center font-anton text-5xl leading-none">30<span className="text-base uppercase">minutes</span></p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111111] px-5 py-10 font-rubik text-sm font-bold text-white/60 uppercase md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-anton text-4xl text-[#ffcb2f]">SMOKE<span className="text-[#d7261e]">STREET</span></p>
        <a href="tel:+914049001234" className="hover:text-[#ffcb2f]">+91 40 4900 1234</a>
        <p>© 2026 · Hyderabad</p>
      </div>
    </footer>
  );
}

export default function Restaurant09() {
  return (
    <div className="bg-[#ffcb2f]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Combos />
        <Pit />
        <TruckSection />
        <Sauces />
        <Challenge />
        <Catering />
      </main>
      <Footer />
    </div>
  );
}
