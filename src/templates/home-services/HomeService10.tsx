import { Bug, CalendarCheck, Droplets, Smartphone, Snowflake, Sparkles, Wrench, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { PlanPicker } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* TotalHome Care — "Subscription Plans": indigo, peach, app-style cards, billing toggle. Plus Jakarta Sans. */

const p = getPhotos("home-service-10");

const moons = [["AC", Snowflake, "#a5d8ff"], ["Plumbing", Droplets, "#b8f0d4"], ["Electrical", Zap, "#ffe08a"], ["Pests", Bug, "#ffc2d4"], ["Cleaning", Sparkles, "#ffb48a"], ["Carpentry", Wrench, "#d6ccff"]] as const;
const links = [
  { label: "What's covered", href: "#covered" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
  { label: "Join", href: "#join" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#f6f5ff]/85 font-jakarta backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-extrabold text-[#1b1846]">
          <span className="grid size-9 place-items-center rounded-xl bg-[#4f46e5] text-white">T</span> TotalHome
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1b1846]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#4f46e5]">{l.label}</a>)}
          <a href="#plans" className="rounded-full bg-[#4f46e5] px-5 py-2.5 text-white hover:bg-[#1b1846]">See plans</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#1b1846]" panelClassName="rounded-t-[2rem] bg-white text-[#1b1846]" linkClassName="text-2xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#4f46e5] px-5 pt-10 pb-20 font-jakarta text-white md:px-10">
      <div className="mx-auto grid max-w-[96rem] items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-lg font-semibold text-[#ffcfb0]">One plan. Every home chore covered.</p>
          <h1 className="mt-5 text-[clamp(3.3rem,8.4vw,8.6rem)] leading-[0.88] font-extrabold tracking-[-0.055em] [word-spacing:0.08em]">Home maintenance, on <span className="text-[#ffb48a]">autopilot.</span></h1>
          <p className="mt-8 max-w-xl text-xl font-medium">AC servicing, plumbing, electrical, pest control and deep cleans — scheduled for you, done by vetted pros, for one monthly fee.</p>
          <div className="mt-9 flex flex-wrap gap-3 text-lg font-bold">
            <a href="#plans" className="rounded-full bg-[#ffb48a] px-8 py-4 text-[#1b1846] hover:bg-white">Pick a plan</a>
            <a href="#covered" className="rounded-full border-2 border-white px-8 py-4 hover:bg-white hover:text-[#1b1846]">What&apos;s covered?</a>
          </div>
        </div>
        {/* the chores circle the house by themselves */}
        <div className="relative mx-auto aspect-square w-full max-w-[44rem]">
          <span className="absolute inset-[7%] rounded-full border-2 border-dashed border-white/50" aria-hidden />
          <div className="absolute inset-[20%] overflow-hidden bg-[#1b1846] [clip-path:polygon(50%_0,100%_38%,100%_100%,0_100%,0_38%)]"><Photo photo={p.hero} priority sizes="(min-width:1024px) 28vw, 62vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <div className="fx-orbit absolute inset-0" style={vars({ "--fx-t": "48s" })} aria-hidden>
            {moons.map(([t, Icon, c], i) => (
              <div key={t} className="absolute inset-0" style={{ transform: `rotate(${i * 60}deg)` }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2"><div style={{ transform: `rotate(${-i * 60}deg)` }}><div className="fx-orbit-rev grid size-20 place-items-center rounded-full text-[#1b1846] shadow-xl sm:size-28" style={{ background: c, ...vars({ "--fx-t": "48s" }) }}><span className="grid place-items-center gap-1 text-xs font-bold sm:text-sm"><Icon className="size-6 sm:size-8" />{t}</span></div></div></div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-[12%] left-1/2 w-60 -translate-x-1/2 rounded-3xl bg-white p-4 text-[#1b1846] shadow-2xl">
            <p className="flex items-center gap-2 text-sm font-bold text-[#4f46e5]"><CalendarCheck className="size-4" aria-hidden /> Next visit · Sat 10am</p>
            <p className="mt-1 text-lg font-bold">AC service (2 units)</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Covered() {
  const c = [
    [Snowflake, "AC servicing", p.s.hvac],
    [Droplets, "Plumbing", p.gallery[3]],
    [Zap, "Electrical", p.tall],
    [Bug, "Pest control", p.gallery[0]],
    [Sparkles, "Deep cleaning", p.s.cleaning],
    [Wrench, "Carpentry", p.s.renovation],
  ] as const;
  return (
    <section id="covered" className="overflow-hidden bg-[#ffb48a] px-5 py-24 font-jakarta text-[#1b1846] md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <div className="grid items-end gap-6 md:grid-cols-[1.7fr_1fr]">
          <h2 className="text-6xl leading-[0.88] font-extrabold tracking-[-0.055em] [word-spacing:0.08em] md:text-9xl">Everything your home needs</h2>
          <p className="text-xl font-medium">Book from the app; we remind you before anything is due.</p>
        </div>
        {/* a home screen for your home */}
        <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-12 lg:grid-cols-6 lg:gap-x-7">
          {c.map(([Icon, t, ph], i) => (
            <li key={t} className="group text-center">
              <Reveal variant="scale" delay={i * 0.06}>
                <div className="relative transition duration-300 group-hover:-translate-y-3 group-hover:rotate-3">
                  <div className="relative aspect-square overflow-hidden rounded-[27%] shadow-[0_24px_40px_-18px_#1b1846]"><Photo photo={ph} sizes="(min-width:1024px) 16vw, (min-width:768px) 32vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></div>
                  <span className="absolute -top-3 -right-2 grid size-14 place-items-center rounded-full bg-[#4f46e5] text-white ring-4 ring-[#ffb48a]"><Icon className="size-6" aria-hidden /></span>
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{t}</h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section id="plans" className="bg-[#f6f5ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 text-center">
          <h2 className="font-jakarta text-4xl font-extrabold text-[#1b1846] md:text-5xl">Simple plans</h2>
          <p className="mt-3 font-jakarta text-[#1b1846]/60">Parts at cost price. Pause or switch plans anytime.</p>
        </Reveal>
        <PlanPicker />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-[#1b1846]">Questions?</h2>
          <div className="mt-8 flex items-center gap-4 rounded-3xl bg-[#f6f5ff] p-5 font-jakarta">
            <Smartphone className="size-8 text-[#4f46e5]" aria-hidden />
            <p className="text-sm text-[#1b1846]/70">Chat with a home manager in the app, 8am – 10pm daily.</p>
          </div>
        </Reveal>
        <Accordion
          className="font-jakarta"
          itemClassName="mb-3 rounded-2xl bg-[#f6f5ff] px-5"
          buttonClassName="py-5 text-left font-bold text-[#1b1846]"
          panelClassName="pb-5 text-[#1b1846]/65"
          defaultOpen={0}
          items={[
            { title: "Is there a lock-in?", content: "Monthly plans have no lock-in. Yearly plans can be cancelled with a pro-rata refund after 3 months." },
            { title: "What if something breaks between visits?", content: "Raise a request in the app — callouts are included on every plan, with response times by plan." },
            { title: "Are parts and materials included?", content: "Consumables like gas top-ups and pest chemicals are included. Replacement parts are billed at cost, with the invoice shown." },
            { title: "Which cities?", content: "Bengaluru, Pune and Hyderabad today; Chennai from August 2026." },
          ]}
        />
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="join" className="bg-[#1b1846] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-white md:text-5xl">Start with a free home check</h2>
          <p className="mt-4 font-jakarta text-white/65">A technician inspects your AC, plumbing and wiring, then recommends the right plan. No obligation.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem]"><Photo photo={p.about} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-jakarta md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "city", label: "City", type: "select", options: ["Bengaluru", "Pune", "Hyderabad"], required: true, half: true },
            { name: "home", label: "Home type", type: "select", options: ["Apartment", "Independent house", "Villa"], required: true, half: true },
            { name: "plan", label: "Interested in", type: "select", options: ["Essentials", "Complete", "Villa", "Not sure yet"] },
          ]}
          labelClassName="text-sm font-bold text-[#1b1846]"
          inputClassName="rounded-2xl border-2 border-[#1b1846]/10 bg-[#f6f5ff] px-4 py-3 text-[#1b1846] focus:border-[#4f46e5]"
          buttonClassName="w-full rounded-full bg-[#4f46e5] py-4 font-bold text-white hover:bg-[#1b1846]"
          submitLabel="Book free home check"
          successClassName="text-[#1b1846]"
          successTitle="You're on the list 🏡"
          successMessage="We'll call within a day to schedule your free home check."
        />
      </div>
    </section>
  );
}

function AppSteps() {
  const s = [
    ["Pick a plan", "Choose Essentials, Complete or Villa, monthly or yearly."],
    ["Free home check", "A technician inspects plumbing, electrics and appliances."],
    ["Book in a tap", "Repairs and routine visits from the app, usually within 24 hours."],
    ["Track everything", "Service history, invoices and reminders in one place."],
  ];
  const screens = [
    <div key="a" className="space-y-2.5">{["w-full", "w-full bg-[#4f46e5]!", "w-full"].map((c, i) => <span key={i} className={`block h-16 rounded-2xl bg-[#e2dfff] ${c}`} />)}</div>,
    <div key="b" className="space-y-4 pt-1">{[0, 1, 2, 3].map((i) => <span key={i} className="flex items-center gap-3"><span className="fx-pulse grid size-8 place-items-center rounded-full bg-[#0f9d6c] text-white" style={{ animationDelay: `${i * 0.4}s` }}>✓</span><span className="h-3 flex-1 rounded-full bg-[#e2dfff]" /></span>)}</div>,
    <div key="c" className="grid grid-cols-4 gap-2">{Array.from({ length: 16 }, (_, i) => <span key={i} className={`aspect-square rounded-lg ${i === 9 ? "fx-pulse bg-[#ffb48a]" : "bg-[#e2dfff]"}`} />)}</div>,
    <div key="d" className="flex h-44 items-end gap-2">{[45, 62, 38, 80, 55, 100].map((x, i) => <span key={i} className={`flex-1 rounded-t-lg ${i === 5 ? "bg-[#4f46e5]" : "bg-[#c9c4ff]"}`} style={{ height: `${x}%` }} />)}</div>,
  ];
  return (
    <section id="app-steps" className="overflow-clip bg-[#1b1846] px-5 pt-24 font-jakarta text-white md:px-10 md:pt-32">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="text-6xl leading-[0.88] font-extrabold tracking-[-0.055em] [word-spacing:0.08em] md:text-9xl">How membership works</h2>
        <ol className="mt-16 grid gap-x-7 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d], i) => (
            <li key={t} className="flex flex-col">
              <h3 className="text-2xl font-bold md:text-3xl"><span className="text-[#ffb48a]">{i + 1}</span> {t}</h3>
              <p className="mt-2 text-lg">{d}</p>
              <div className={`fx-rise mx-auto mt-auto w-full max-w-[19rem] pt-9`} style={vars({ "--fx-y": `${60 + i * 34}px` })} aria-hidden>
                <div className="h-80 rounded-t-[2.6rem] border-x-[9px] border-t-[9px] border-[#8b84ff] bg-white px-5 pt-10"><span className="mx-auto -mt-6 mb-7 block h-4 w-20 rounded-full bg-[#1b1846]" />{screens[i]}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Members() {
  const q = [
    ["Our geyser, AC and washing machine are all covered. One app, no more searching for a repairman.", "Ananya · Complete member"],
    ["They noticed a loose earthing wire during the home check. That alone was worth the year.", "Vivek · Villa member"],
  ];
  return (
    <section id="members" className="overflow-hidden bg-[#f6f5ff] px-5 py-24 font-jakarta text-[#1b1846] md:px-10 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <h2 className="sr-only">What members say</h2>
        {q.map(([t, n], i) => (
          <Reveal key={n} variant={i ? "right" : "left"} className={`max-w-4xl ${i ? "self-end" : ""}`}>
            <blockquote className={`p-8 text-3xl leading-[1.08] font-bold tracking-[-0.035em] md:p-12 md:text-5xl ${i ? "rounded-[3rem_3rem_0.6rem_3rem] bg-[#4f46e5] text-white" : "rounded-[3rem_3rem_3rem_0.6rem] bg-[#ffb48a]"}`}>{t}</blockquote>
            <p className={`mt-3 text-lg font-semibold ${i ? "text-right" : ""}`}>{n}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1b1846] px-5 pb-10 font-jakarta text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 md:flex-row">
        <p className="font-extrabold text-white">TotalHome Care</p>
        <a href="mailto:care@totalhome.in" className="hover:text-white">care@totalhome.in</a>
        <p>© 2026 TotalHome Services Pvt. Ltd.</p>
      </div>
    </footer>
  );
}

export default function HomeService10() {
  return (
    <div className="bg-[#f6f5ff]">
      <Header />
      <main>
        <Hero />
        <Covered />
        <Plans />
        <AppSteps />
        <Members />
        <Faq />
        <Join />
      </main>
      <Footer />
    </div>
  );
}
