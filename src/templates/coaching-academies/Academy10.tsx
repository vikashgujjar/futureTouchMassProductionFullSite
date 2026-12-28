import { ArrowRight, BookOpenCheck, FileSignature, Plane, Search, Stamp } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { BandCalc } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Elevate IELTS & Careers — "Career Pathway": soft violet, deep indigo, a five-step route line, band calculator. Sora + Newsreader. */

const p = getPhotos("academy-10");
const links = [
  { label: "Pathway", href: "#pathway" },
  { label: "Band calculator", href: "#bands" },
  { label: "Destinations", href: "#destinations" },
  { label: "Free counselling", href: "#counsel" },
];

const steps = [
  [BookOpenCheck, "IELTS prep", "6-week batches, 12 full mocks."],
  [Search, "Shortlist", "Courses and universities that fit your profile."],
  [FileSignature, "Apply", "SOPs, LORs and application tracking."],
  [Stamp, "Visa", "Financial documents and mock interviews."],
  [Plane, "Fly", "Pre-departure briefing and housing help."],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#f8f6ff]/90 font-sora backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold text-[#170f3a]">
          <span className="grid size-9 place-items-center rounded-xl bg-[#5b2be0] text-white"><ArrowRight className="size-5 -rotate-45" aria-hidden /></span> Elevate
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-[#170f3a]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#5b2be0]">{l.label}</a>)}
          <a href="#counsel" className="rounded-full bg-[#5b2be0] px-5 py-2.5 font-semibold text-white hover:bg-[#170f3a]">Free counselling</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#170f3a]" panelClassName="rounded-t-[2rem] bg-white text-[#170f3a]" linkClassName="text-2xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#5b2be0] px-3 pt-8 pb-14 text-[#170f3a] md:px-10 md:pt-12 md:pb-20">
      <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-full w-full" aria-hidden><path d="M-20 470C300 60 900 -60 1480 220" fill="none" stroke="#a98cff" strokeWidth="3" strokeDasharray="4 14" strokeLinecap="round" /></svg>
      {/* your boarding pass, printed before you have even sat the test */}
      <div className="relative mx-auto grid max-w-[96rem] animate-[pass-in_1s_cubic-bezier(.16,1,.3,1)_both] font-sora lg:grid-cols-[1fr_24rem]">
        <div className="rounded-3xl bg-white max-lg:rounded-b-none lg:rounded-r-none">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-3xl bg-[#ffd84d] px-5 py-4 text-lg font-semibold md:px-10"><span>Boarding pass</span><span className="flex items-center gap-2"><Plane className="size-6" aria-hidden /> IELTS, study abroad, careers</span></div>
          <h1 className="px-5 pt-8 text-[clamp(2.6rem,6.9vw,8rem)] leading-[0.9] font-semibold tracking-[-0.06em] md:px-10 md:pt-10">Your band score is the <span className="font-newsreader font-normal tracking-[-0.04em] text-[#5b2be0] italic">first step</span> of a much bigger journey.</h1>
          <div className="mt-8 grid items-center gap-x-8 gap-y-5 border-t-2 border-dashed border-[#170f3a]/40 px-5 py-7 md:mt-10 md:grid-cols-[auto_1fr_auto_2fr] md:px-10">
            <p className="text-lg leading-tight">From<span className="block text-5xl font-semibold tracking-[-0.05em] md:text-5xl">Mock 1</span></p>
            <span className="relative hidden h-1 bg-[#5b2be0] md:block" aria-hidden><Plane className="absolute -top-4 left-0 size-9 animate-[fly-x_5s_ease-in-out_infinite_alternate] fill-[#5b2be0] text-[#5b2be0]" /></span>
            <p className="text-lg leading-tight">To<span className="block text-5xl font-semibold tracking-[-0.05em] md:text-5xl">Campus</span></p>
            <p className="text-lg leading-snug">Coaching and end-to-end admissions support for the UK, Canada, Australia and Ireland, from your first mock test to your first day on campus.</p>
          </div>
        </div>
        <div className="relative flex flex-col border-[#5b2be0] bg-white max-lg:rounded-b-3xl max-lg:border-t-4 max-lg:border-dashed lg:rounded-r-3xl lg:border-l-4 lg:border-dashed">
          <span className="absolute -top-5 -left-5 size-10 rounded-full bg-[#5b2be0]" aria-hidden /><span className="absolute -bottom-5 -left-5 size-10 rounded-full bg-[#5b2be0] max-lg:-top-5 max-lg:-right-5 max-lg:bottom-auto max-lg:left-auto" aria-hidden />
          <div className="relative min-h-60 flex-1 overflow-hidden lg:rounded-tr-3xl"><Photo photo={p.hero} priority sizes="(min-width:1024px) 24rem, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <div className="p-6">
            <p className="text-lg leading-tight">Average upgrade<span className="block text-5xl font-semibold tracking-[-0.05em] text-[#5b2be0]">+1.5 bands</span></p>
            <span className="mt-5 block h-16 bg-[repeating-linear-gradient(90deg,#170f3a_0_3px,transparent_3px_5px,#170f3a_5px_6px,transparent_6px_10px,#170f3a_10px_15px,transparent_15px_17px)]" aria-hidden />
          </div>
        </div>
      </div>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3 font-sora text-lg font-semibold">
        <a href="#counsel" className="rounded-full bg-[#ffd84d] px-8 py-5 hover:bg-white">Book free counselling</a>
        <a href="#bands" className="rounded-full border-2 border-white px-8 py-5 text-white hover:bg-white hover:text-[#170f3a]">Check my band</a>
      </div>
    </section>
  );
}

function Pathway() {
  const status = ["Now boarding", "Gate open", "On time", "On time", "Clear skies"];
  return (
    <section id="pathway" className="bg-[#120c2c] px-3 py-20 font-sora text-white md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="px-2 text-[clamp(2.8rem,8vw,9rem)] leading-[0.88] font-semibold tracking-[-0.06em]">One pathway, five steps</h2>
        {/* the departures board */}
        <ol className="mt-12 border-[10px] border-[#2b2250] bg-[#0a0719]">
          {steps.map(([Icon, t, d], i) => (
            <li key={t} className="grid items-center gap-x-8 gap-y-2 border-b-2 border-[#2b2250] px-4 py-5 last:border-b-0 md:grid-cols-[3.5rem_1.5fr_1.3fr_9rem] md:px-8">
              <Icon className="size-9 text-[#ffd84d] max-md:hidden" aria-hidden />
              <h3 className="flex flex-wrap gap-1" aria-label={t}>{t.toUpperCase().split("").map((c, k) => <span key={k} className={`grid h-10 w-[1.55rem] place-items-center rounded-[4px] text-2xl leading-none font-semibold text-[#ffd84d] md:h-16 md:w-10 md:text-4xl ${c === " " ? "" : "bg-[linear-gradient(#2a2440_0_49%,#000_49%_51%,#1f1a33_51%)]"}`} aria-hidden>{c}</span>)}</h3>
              <p className="text-lg leading-snug md:text-xl">{d}</p>
              <p className={`text-lg font-semibold ${i ? "text-[#8ff0b5]" : "fx-blink text-[#ffd84d]"}`}>{status[i]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Bands() {
  return (
    <section id="bands" className="bg-[#f8f6ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 text-center">
          <h2 className="font-sora text-4xl font-semibold text-[#170f3a] md:text-5xl">IELTS band calculator</h2>
          <p className="mt-3 font-newsreader text-xl text-[#170f3a]/60 italic">Enter your section bands to see your overall score and which goals you meet.</p>
        </Reveal>
        <BandCalc />
      </div>
    </section>
  );
}

function Destinations() {
  const d = [[p.gallery[0], "United Kingdom", "1-year master's · Graduate Route visa"], [p.gallery[3], "Ireland", "Tech & pharma hub · 2-year stay-back"], [p.gallery[1], "Canada", "Co-op diplomas & degrees"], [p.about, "Australia", "Post-study work up to 4 years"]] as const;
  return (
    <section id="destinations" className="overflow-clip bg-[#e9e5f3] pt-20 font-sora text-[#170f3a] md:pt-28">
      <h2 className="px-5 text-[clamp(2.8rem,8vw,9rem)] leading-[0.88] font-semibold tracking-[-0.06em] md:px-10">Where our students go</h2>
      {/* four window seats, blinds going up */}
      <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 px-5 md:gap-x-[3vw] md:px-10 lg:grid-cols-4">
        {d.map(([ph, n, t], i) => (
          <article key={n} className="group">
            <div className="rounded-[42%/32%] bg-[linear-gradient(135deg,#fff,#cfc8e0)] p-[9%] shadow-[0_18px_40px_-18px_#170f3a80]">
              <div className="relative aspect-[3/4.3] overflow-clip rounded-[42%/30%] shadow-[inset_0_0_0_6px_#b9b0d0]">
                <Photo photo={ph} sizes="(min-width:1024px) 21vw, 45vw" className="object-cover transition duration-1000 group-hover:scale-110" frameClassName="absolute inset-0" />
                <span className="fx-blind absolute inset-0 bg-[linear-gradient(#efeaf8,#d8d0e8)]" style={vars({ "--d": `${i * 4}%` })} aria-hidden><span className="absolute bottom-[4%] left-1/2 h-2 w-1/4 -translate-x-1/2 rounded-full bg-[#a79dc2]" /></span>
              </div>
            </div>
            <h3 className="mt-7 text-2xl leading-none font-semibold tracking-[-0.04em] md:text-4xl">{n}</h3>
            <p className="mt-2 text-base leading-snug md:text-lg">{t}</p>
          </article>
        ))}
      </div>
      <div className="mt-16 grid grid-cols-2 bg-[#5b2be0] text-white md:grid-cols-4">
        {[[4200, "+", "students placed"], [97, "%", "visa success"], [7.0, "", "average IELTS band"], [380, "+", "partner universities"]].map(([n, s, l]) => (
          <div key={l as string} className="px-5 py-10 md:px-10"><CountUp to={n as number} suffix={s as string} className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl" /><p className="mt-1 text-lg">{l as string}</p></div>
        ))}
      </div>
    </section>
  );
}

function Counsel() {
  return (
    <section id="counsel" className="relative overflow-hidden bg-[#5b2be0] px-5 py-24 md:px-10">
      <Parallax offset={50} className="absolute inset-0 opacity-15"><Photo photo={p.gallery[4]} sizes="100vw" className="object-cover" frameClassName="absolute -inset-16" /></Parallax>
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-sora text-4xl font-semibold text-white md:text-5xl">Free 30-minute counselling</h2>
          <p className="mt-4 font-newsreader text-xl text-white/85 italic">Honest advice on courses, costs and timelines — before you spend a rupee.</p>
          <div className="mt-8 flex items-center gap-4 font-sora">
            <span className="relative size-16 overflow-hidden rounded-full ring-4 ring-white/30"><Photo photo={p.team[0]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="text-sm text-white/80"><span className="block font-semibold text-white">Rohan Kapoor</span>Senior counsellor · 11 years, 1,900 students</p>
          </div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-sora md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "country", label: "Preferred country", type: "select", options: ["United Kingdom", "Canada", "Australia", "Ireland", "Not sure yet"], required: true, half: true },
            { name: "intake", label: "Intake", type: "select", options: ["Jan 2027", "May 2027", "Sep 2027"], required: true, half: true },
            { name: "ielts", label: "IELTS status", type: "select", options: ["Not taken yet", "Booked my test", "Have my score"] },
          ]}
          labelClassName="text-sm font-medium text-[#170f3a]"
          inputClassName="rounded-xl border border-[#170f3a]/15 bg-[#f8f6ff] px-4 py-3 text-[#170f3a] focus:border-[#5b2be0]"
          buttonClassName="w-full rounded-full bg-[#5b2be0] py-4 font-semibold text-white hover:bg-[#170f3a]"
          submitLabel="Book my session"
          successClassName="text-[#170f3a]"
          successTitle="You're booked ✈️"
          successMessage="Your counsellor will call at the time you choose from the link we send."
        />
      </div>
    </section>
  );
}

function Batches() {
  const b = [
    ["Weekday morning", "Mon–Fri · 7:00–9:00", "6 weeks", "₹14,500"],
    ["Weekday evening", "Mon–Fri · 19:00–21:00", "6 weeks", "₹14,500"],
    ["Weekend intensive", "Sat–Sun · 10:00–14:00", "5 weekends", "₹16,000"],
    ["1-to-1 online", "Flexible", "20 hours", "₹22,000"],
  ];
  return (
    <section id="batches" className="bg-white px-5 py-24 font-sora md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-sora text-4xl font-semibold text-[#170f3a] md:text-5xl">
          IELTS batches <span className="font-newsreader font-normal text-[#5b2be0] italic">this month</span>
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {b.map(([t, w, d, p], i) => (
            <Reveal key={t} variant="up" delay={i * 0.08} className="rounded-3xl bg-[#f8f6ff] p-6">
              <h3 className="text-lg font-semibold text-[#170f3a]">{t}</h3>
              <p className="mt-2 text-sm text-[#170f3a]/65">{w}</p>
              <p className="text-sm text-[#170f3a]/65">{d}</p>
              <p className="mt-4 text-2xl font-semibold text-[#5b2be0]">{p}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#170f3a]/55">Includes 12 full mock tests with band-score feedback. Exam fee paid separately.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f8f6ff] px-5 py-24 font-sora md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-sora text-4xl font-semibold text-[#170f3a] md:text-5xl">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Academic or General Training?", content: "Academic for university admissions; General Training for work visas and most permanent-residence applications. We'll confirm in your counselling session." },
              { title: "How long is an IELTS score valid?", content: "Two years from the test date for most universities and immigration authorities." },
              { title: "Do you help with university applications?", content: "Yes. Our counsellors shortlist universities, review your SOP and guide you through visa documentation." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-white"
            buttonClassName="px-6 py-5 font-semibold text-[#170f3a]"
            panelClassName="px-6 pb-5 text-[#170f3a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#170f3a] px-5 py-10 font-sora text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-semibold text-white">Elevate IELTS &amp; Careers</p>
        <p>Sector 17, Chandigarh · Model Town, Ludhiana</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy10() {
  return (
    <div className="bg-[#f8f6ff]">
      <Header />
      <main>
        <Hero />
        <Pathway />
        <Bands />
        <Destinations />
        <Batches />
        <Faq />
        <Counsel />
      </main>
      <Footer />
    </div>
  );
}
