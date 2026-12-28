import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Gearhead Collective — "Garage Zine": photocopied concrete grey, red stamps, Archivo Black + JetBrains Mono. */

const p = getPhotos("auto-workshop-10");
const links = [
  { label: "Issue 23", href: "#issue" },
  { label: "The bays", href: "#bays" },
  { label: "Meetups", href: "#meetups" },
  { label: "Join", href: "#join" },
];
const xerox = "grayscale contrast-125";

function Stamp({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-block border-4 border-[#e0301e] px-3 py-1 font-archivo-black text-[#e0301e] uppercase opacity-90 mix-blend-multiply ${className ?? ""}`}>
      {children}
    </span>
  );
}

function Header() {
  return (
    <header className="border-b-4 border-[#151515] bg-[#d9d6d0] font-jetbrains">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-archivo-black text-2xl leading-none text-[#151515] uppercase">
          Gearhead
          <br />
          <span className="bg-[#151515] px-1 text-[#d9d6d0]">Collective</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-6 text-sm text-[#151515] uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="underline decoration-2 underline-offset-4 hover:bg-[#e0301e] hover:text-white hover:no-underline">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#151515]" panelClassName="bg-[#d9d6d0] text-[#151515] border-l-4 border-[#151515]" linkClassName="font-archivo-black text-4xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="grain relative overflow-clip bg-[#d9d6d0] px-5 pt-10 pb-20 font-jetbrains text-[#151515]">
      <div className="mx-auto max-w-[1500px]">
        <p className="border-y-2 border-[#151515] py-2 text-xs uppercase">Vol. 6 · Issue 23 · Free · Pune</p>
        <div className="relative mt-6 grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <h1 className="space-y-[0.1em] text-[clamp(2.7rem,8.6vw,8.8rem)] leading-none">
              <Ransom text="Wrench" /><Ransom text="Ride" /><Ransom text="Repeat" />
            </h1>
            <div className="mt-9 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
              <p className="max-w-md text-sm leading-relaxed">A members&apos; garage for people who&apos;d rather fix it themselves. Rent a bay by the hour, borrow 2,000+ tools, and get help from mechanics who actually like explaining things.</p>
              <div className="flex flex-wrap items-center gap-4">
                <a href="#join" className="-rotate-1 bg-[#e0301e] px-6 py-3 font-archivo-black text-white uppercase shadow-[5px_5px_0_#151515] transition hover:rotate-1">Get a bay pass</a>
              </div>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:mt-6">
            <Reveal variant="rotate">
              <div className="rotate-3 bg-white p-3 pb-12 shadow-[8px_8px_0_#151515]">
                <Photo photo={p.hero} priority sizes="(min-width:1024px) 30vw, 90vw" frameClassName="aspect-[4/5]" className={xerox} />
                <p className="mt-3 text-xs">fig. 1 — saturday night, bay 3</p>
              </div>
            </Reveal>
            <span aria-hidden className="absolute -top-4 left-1/3 h-9 w-32 -rotate-6 bg-[#f2e9a0]/90" />
            <Stamp className="absolute -right-2 -bottom-6 rotate-12 bg-[#d9d6d0] text-2xl">Members only</Stamp>
            <Stamp className="absolute top-1/2 -left-10 -rotate-12 bg-[#d9d6d0] text-sm">Est. 2017 · DIY or die</Stamp>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <Marquee className="border-y-4 border-[#151515] bg-[#e0301e] py-2 font-archivo-black text-2xl text-white uppercase" speed={25}>
      {["Bay hire ₹300/hr", "Tool library", "Welding nights", "Track days", "Swap meets", "Coffee's always on"].map((t) => (
        <span key={t} className="mx-6">
          ✕ {t}
        </span>
      ))}
    </Marquee>
  );
}

function Issue() {
  const items = [
    { n: "01", t: "How to rebuild a Bullet carb in 40 minutes", photo: p.s.repair },
    { n: "02", t: "Member build: Sahil's turbo Gypsy", photo: p.s.paint },
    { n: "03", t: "Oil, explained (without the marketing)", photo: p.s.oil },
  ];
  return (
    <section id="issue" className="bg-[#d9d6d0] px-5 py-20 font-jetbrains text-[#151515]">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between border-b-4 border-[#151515] pb-3">
          <h2 className="font-archivo-black text-5xl uppercase">In this issue</h2>
          <p className="text-xs uppercase">p. 01–36</p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {items.map((x, i) => (
            <Reveal key={x.n} as="article" delay={i * 0.1} className={i === 1 ? "md:translate-y-10" : ""}>
              <div className={`border-4 border-[#151515] bg-white p-2 ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
                <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" className={xerox} />
              </div>
              <p className="mt-4 font-archivo-black text-4xl text-[#e0301e]">{x.n}</p>
              <h3 className="mt-1 font-archivo-black text-xl leading-tight uppercase">{x.t}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bays() {
  const r = [
    ["Day pass", "₹300/hr", "Bay + hand tools, 2-hr minimum"],
    ["Wrench", "₹999/mo", "4 hrs/month + tool library"],
    ["Lifer", "₹4,999/mo", "Unlimited hours, lift access, locker"],
  ];
  return (
    <section id="bays" className="bg-[#151515] px-5 py-24 font-jetbrains text-[#d9d6d0]">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-archivo-black text-5xl uppercase">The bays</h2>
          <p className="mt-4 text-sm leading-relaxed text-[#d9d6d0]/70">Six bays. Two hydraulic lifts. A MIG welder, a lathe, a parts washer and a wall of sockets. Mechanics on the floor 4pm–11pm to help (or judge).</p>
          <ul className="mt-10 border-t-2 border-dashed border-[#d9d6d0]/30">
            {r.map(([n, pr, d]) => (
              <li key={n} className="flex items-baseline justify-between gap-4 border-b-2 border-dashed border-[#d9d6d0]/30 py-5">
                <span>
                  <span className="block font-archivo-black text-xl uppercase">{n}</span>
                  <span className="text-xs text-[#d9d6d0]/60">{d}</span>
                </span>
                <span className="font-archivo-black text-2xl text-[#e0301e]">{pr}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[p.about, p.s.diagnostics, p.gallery[0], p.s.tyres].map((ph, i) => (
            <Reveal key={ph.id || i} variant="clip" delay={i * 0.08}>
              <Photo photo={ph} sizes="25vw" frameClassName="aspect-square border-2 border-[#d9d6d0]" className={xerox} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Meetups() {
  const m = [
    ["SAT 09 JAN", "Cold-start breakfast run → Lavasa", "Meet 6am at the garage"],
    ["THU 14 JAN", "Welding 101 (bring gloves)", "7pm · 8 seats"],
    ["SUN 24 JAN", "Swap meet + chai", "10am–2pm · free"],
    ["SAT 13 FEB", "Track day — circuit announced on sign-up", "₹4,500 · 20 slots"],
  ];
  return (
    <section id="meetups" className="bg-[#d9d6d0] px-5 py-24 font-jetbrains text-[#151515]">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-archivo-black text-5xl uppercase">
          Meetups <Stamp className="ml-2 -rotate-3 align-middle text-base">Free for members</Stamp>
        </h2>
        <ol className="mt-10 space-y-4">
          {m.map(([d, t, n], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="grid items-center gap-2 border-4 border-[#151515] bg-white p-5 md:grid-cols-12">
              <span className="font-archivo-black text-lg text-[#e0301e] md:col-span-3">{d}</span>
              <span className="font-archivo-black text-xl uppercase md:col-span-6">{t}</span>
              <span className="text-xs md:col-span-3 md:text-right">{n}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="join" className="bg-[#e0301e] px-5 py-24 font-jetbrains">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div className="text-white">
          <h2 className="font-archivo-black text-6xl leading-[0.9] uppercase">Cut here. Join us.</h2>
          <p className="mt-6 text-sm">Fill this in and come by for a free first hour. Closed-toe shoes required. Opinions about carburettors optional.</p>
        </div>
        <ContactForm
          className="border-4 border-dashed border-[#151515] bg-[#d9d6d0] p-6 md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "ride", label: "What do you ride / drive?", type: "text", required: true },
            { name: "pass", label: "Pass", type: "select", options: ["Day pass", "Wrench", "Lifer", "Just curious"], required: true },
          ]}
          labelClassName="text-xs uppercase text-[#151515]"
          inputClassName="border-2 border-[#151515] bg-white px-3 py-2.5 text-[#151515]"
          buttonClassName="w-full bg-[#151515] py-4 font-archivo-black text-[#d9d6d0] uppercase hover:bg-white hover:text-[#151515]"
          submitLabel="Sign me up"
          successTitle="You're in. ✕"
          successMessage="See you in the bay. First hour's on us."
        />
      </div>
    </section>
  );
}

function Membership() {
  const t = [
    ["Lurker", "Free", ["Meetup invites", "Monthly zine (PDF)"], "#8aa29a", "NO GREASE · NO JUDGEMENT · NO GREASE · "],
    ["Wrench", "₹999/mo", ["Bay time, 4 hrs/month", "Tool library access", "Printed zine"], "#e0301e", "KNUCKLES BUSTED WEEKLY · SINCE 2017 · "],
    ["Lifer", "₹4,999/mo", ["Unlimited bay time", "Lift & welder sessions", "Club jacket + stickers"], "#f2e9a0", "OWNS MORE TOOLS THAN FRIENDS · LIFER · "],
  ] as const;
  return (
    <section id="membership" className="overflow-clip bg-[#151515] px-5 py-24 font-jetbrains text-[#d9d6d0] md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-archivo-black text-5xl leading-[0.9] tracking-[-0.04em] uppercase md:text-9xl">Pick your patch</h2>
        {/* embroidered patches: hover or focus to flip and read the back */}
        <ul className="mt-16 grid gap-12 md:grid-cols-3">
          {t.map(([n, pr, f, c, ring]) => (
            <li key={n} className="fx-flip mx-auto aspect-square w-full max-w-[26rem]" tabIndex={0}>
              <div className="fx-flip-in">
                <div className="relative rounded-full text-[#151515] shadow-2xl" style={{ background: `repeating-linear-gradient(115deg, #0000 0 3px, #0001 3px 4px), ${c}` }}>
                  <span className="absolute inset-3 rounded-full border-4 border-dashed border-[#151515]/70" aria-hidden />
                  <svg viewBox="0 0 200 200" className="fx-orbit absolute inset-0 size-full" style={vars({ "--fx-t": "30s" })} aria-hidden>
                    <defs><path id={`patch-${n}`} d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" /></defs>
                    <text fontSize="11.5" fontWeight="700" letterSpacing="1" fill="#151515" textLength="458"><textPath href={`#patch-${n}`}>{ring}</textPath></text>
                  </svg>
                  <div className="absolute inset-0 grid place-content-center text-center">
                    <h3 className="font-archivo-black text-4xl uppercase md:text-5xl">{n}</h3>
                    <p className="mt-1 text-xl font-bold">{pr}</p>
                  </div>
                </div>
                <div className="grid place-content-center rounded-full border-4 border-dashed bg-[#151515] p-12" style={{ borderColor: c }}>
                  <ul className="space-y-3 text-center">{f.map((x) => (<li key={x}>{x}</li>))}</ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-sm text-[#d9d6d0]/75">Turn a patch over to see what it gets you.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#d9d6d0] px-5 py-24 font-jetbrains text-[#151515]">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-archivo-black text-5xl uppercase">
          Q&amp;A <span className="text-[#e0301e]">(read before you show up)</span>
        </h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need to know how to wrench?", content: "Nope. Half our members started by changing their own oil here. Someone's always around to help." },
              { title: "Can I bring any vehicle?", content: "Bikes, cars, scooters, even lawnmowers. If it fits through the shutter and doesn't leak on the floor, it's welcome." },
              { title: "Is it safe?", content: "Lift and welding sessions need a short safety induction first. Fire extinguishers and first aid are on the wall by the door." },
            ]}
            itemClassName="border-b-2 border-dashed border-[#151515]/40"
            buttonClassName="py-5 text-left font-archivo-black text-lg uppercase"
            panelClassName="pb-5 text-[#151515]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Ransom({ text }: { text: string }) {
  /* Cut-out letters, each from a different "magazine". */
  const s = [
    "bg-[#151515] text-[#d9d6d0] font-archivo-black -rotate-3", "bg-white text-[#151515] font-playfair italic rotate-2", "bg-[#e0301e] text-white font-anton -rotate-1",
    "bg-[#f2e9a0] text-[#151515] font-jetbrains font-bold rotate-3", "bg-[#151515] text-[#f2e9a0] font-abril -rotate-2", "bg-[#8aa29a] text-[#151515] font-archivo-black rotate-1", "bg-white text-[#e0301e] font-anton rotate-[-4deg]",
  ];
  return (
    <span className="flex flex-wrap items-end" aria-label={text} role="text">
      {text.split("").map((c, i) => (
        <span key={i} className={`fx-pop mr-[0.03em] inline-block px-[0.09em] leading-[1.04] uppercase shadow-[3px_4px_0_#15151540] transition-transform hover:scale-110 ${s[(i * 3 + text.length) % s.length]}`} style={vars({ "--fx-d": `${i * 0.05}s` })} aria-hidden>{c}</span>
      ))}
    </span>
  );
}

function Footer() {
  return (
    <footer className="border-t-4 border-[#151515] bg-[#d9d6d0] px-5 py-10 font-jetbrains text-xs text-[#151515]">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
        <p className="font-archivo-black text-lg uppercase">Gearhead Collective</p>
        <p>Unit 9, Kumar Industrial Estate, Baner Road, Pune 411045</p>
        <p>
          Tue–Sun 10am–11pm
          <br />
          <a href="mailto:bay@gearheadcollective.in" className="underline">bay@gearheadcollective.in</a>
        </p>
        <p className="md:text-right">Printed on recycled pixels · © 2026</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop10() {
  return (
    <div className="bg-[#d9d6d0]">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Issue />
        <Bays />
        <Meetups />
        <Membership />
        <Faq />
        <Join />
      </main>
      <Footer />
    </div>
  );
}
