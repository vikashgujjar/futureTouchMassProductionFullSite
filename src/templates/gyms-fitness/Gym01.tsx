import { Check, Clock, MapPin, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { getPhotos } from "@/lib/images";
/* Ironclad — a realistic strength-gym landing page: real photos of the floor, membership prices, timetable, coaches by
   name and a free-session form, with the address, hours and phone up front. Barlow Condensed + DM Sans, charcoal and
   amber, almost no animation. */

const p = getPhotos("gym-01");
const g3 = getPhotos("gym-03");
const links = [
  { label: "Training", href: "#training" },
  { label: "Prices", href: "#prices" },
  { label: "Timetable", href: "#timetable" },
  { label: "FAQ", href: "#faq" },
];
const phone = "+91 99300 11220";
const tel = "tel:+919930011220";
const wa = "https://wa.me/919930011220";
const address = "Unit 4, Marol Industrial Estate, Andheri East, Mumbai 400059";
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Ironclad Strength Club, ${address}`)}`;
const amber = "#f2a900";

const training = [
  { name: "Powerlifting", line: "Squat, bench and deadlift. Programmes for meet prep or raw strength.", price: "From ₹6,500/mo", photo: p.s.strength },
  { name: "Olympic lifting", line: "Snatch and clean & jerk, coached from the first PVC pipe.", price: "From ₹6,500/mo", photo: p.hero },
  { name: "Strongman", line: "Stones, yokes, logs and sleds every Saturday morning.", price: "₹1,200 / Saturday", photo: g3.gallery[1] },
  { name: "Coached 1:1", line: "Two sessions a week with your coach, plus nutrition and video review.", price: "From ₹14,000/mo", photo: p.s.coaching },
];
const plans = [
  { n: "Lifter", pr: "₹3,500", f: ["Open gym, 5 am – 11 pm", "Platform booking", "Monthly form check"] },
  { n: "Athlete", pr: "₹6,500", f: ["Everything in Lifter", "Programme from a coach", "Weekly technique session", "Meet handling"], hot: true },
  { n: "Pro", pr: "₹14,000", f: ["Everything in Athlete", "2 × 1:1 sessions a week", "Nutrition planning", "Video analysis"] },
];
const timetable: [string, string, string][] = [
  ["Monday – Friday", "5 am – 11 pm", "6 – 10 am, 5 – 10 pm"],
  ["Saturday", "5 am – 11 pm", "6 am – 12 pm (strongman 8 – 12)"],
  ["Sunday", "5 am – 11 pm", "6 – 10 am"],
];
const faq: [string, string][] = [
  ["I've never lifted. Can I still join?", "Yes. Every new member gets three free coached sessions on the squat, bench and deadlift before training alone."],
  ["Do I need my own belt and shoes?", "No. Belts, wrist wraps and chalk are on the floor. Bring flat shoes."],
  ["Can I pause my membership?", "Yes, up to 60 days a year for travel, exams or injury, at no cost."],
  ["How do I cancel?", "Monthly memberships can be cancelled with 30 days' notice."],
];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#1b1b1b] font-dm-sans text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a href="#top" className="font-barlow-condensed text-[28px] leading-none font-bold tracking-wide uppercase">Iron<span style={{ color: amber }}>clad</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-[15px] text-white/80 md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-white">{l.label}</a>)}
          <a href={tel} className="text-white/80 hover:text-white">{phone}</a>
          <a href="#free" className="rounded bg-[#f2a900] px-5 py-2.5 font-semibold text-[#1b1b1b] hover:bg-[#ffbf2e]">Free session</a>
        </nav>
        <MobileMenu
          links={[...links, { label: "Book a free session", href: "#free" }]}
          variant="dropdown"
          buttonClassName="text-white"
          panelClassName="bg-[#1b1b1b] text-white border-t border-white/10"
          linkClassName="font-barlow-condensed text-3xl font-semibold uppercase"
          footer={<a href={tel} className="block rounded bg-[#f2a900] py-3 text-center font-semibold text-[#1b1b1b]">Call {phone}</a>}
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#1b1b1b] font-dm-sans text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 pb-16 md:grid-cols-2 md:px-8 md:pt-12 md:pb-20">
        <div>
          <p className="font-medium" style={{ color: amber }}>Strength gym · Andheri East, Mumbai</p>
          <h1 className="mt-3 font-barlow-condensed text-[clamp(3rem,7vw,5.4rem)] leading-[0.95] font-bold uppercase">Lift heavy. Lift well. Get coached.</h1>
          <p className="mt-5 max-w-md text-lg text-white/75">Powerlifting, Olympic lifting and strongman on 24 platforms, with coaches on the floor every morning and evening. Beginners start with three free coached sessions.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#free" className="rounded bg-[#f2a900] px-6 py-3.5 font-semibold text-[#1b1b1b] hover:bg-[#ffbf2e]">Book a free session</a>
            <a href="#prices" className="rounded border border-white/30 px-6 py-3.5 font-semibold hover:border-white">See prices</a>
          </div>
        </div>
        <Photo photo={p.about} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-md" />
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-5 text-[15px] text-white/80 sm:grid-cols-3 md:px-8">
          <p className="flex items-center gap-3"><Clock className="size-5 shrink-0" style={{ color: amber }} aria-hidden />Open 7 days, 5 am – 11 pm</p>
          <a href={maps} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white"><MapPin className="size-5 shrink-0" style={{ color: amber }} aria-hidden />Marol Industrial Estate, Andheri East</a>
          <p className="flex items-center gap-3"><Check className="size-5 shrink-0" style={{ color: amber }} aria-hidden />No joining fee · free parking</p>
        </div>
      </div>
    </section>
  );
}

function Training() {
  return (
    <section id="training" className="scroll-mt-16 bg-[#f6f5f2] px-5 py-20 font-dm-sans md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-barlow-condensed text-5xl font-bold text-[#1b1b1b] uppercase">Training</h2>
        <p className="mt-2 text-[#1b1b1b]/65">Every programme is coached and open to beginners.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {training.map((t) => (
            <article key={t.name} className="grid overflow-hidden rounded-md bg-white sm:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr]">
              <Photo photo={t.photo} sizes="(min-width:640px) 220px, 100vw" frameClassName="aspect-[3/2] sm:aspect-auto sm:h-full" />
              <div className="p-5">
                <h3 className="font-barlow-condensed text-2xl font-bold text-[#1b1b1b] uppercase">{t.name}</h3>
                <p className="mt-1 text-[#1b1b1b]/70">{t.line}</p>
                <p className="mt-4 text-sm font-semibold text-[#1b1b1b]">{t.price}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Floor() {
  return (
    <section className="bg-white px-5 py-20 font-dm-sans md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          <Photo photo={g3.gallery[3]} sizes="(min-width:768px) 25vw, 50vw" frameClassName="aspect-[3/4] rounded-md" />
          <Photo photo={p.gallery[0]} sizes="(min-width:768px) 25vw, 50vw" frameClassName="mt-10 aspect-[3/4] rounded-md" />
        </div>
        <div>
          <h2 className="font-barlow-condensed text-5xl font-bold text-[#1b1b1b] uppercase">The gym floor</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#1b1b1b]/75">8,500 sq ft in Marol, built for lifting. No mirrors on every wall and no music you can&apos;t talk over.</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 text-[#1b1b1b]/85">
            {["24 lifting platforms", "Calibrated plates", "Strongman yard", "Belts & chalk provided", "Lockers & showers", "Free parking"].map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-[#c98c00]" aria-hidden />{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section id="prices" className="scroll-mt-16 bg-[#f6f5f2] px-5 py-20 font-dm-sans md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-barlow-condensed text-5xl font-bold text-[#1b1b1b] uppercase">Membership prices</h2>
        <p className="mt-2 text-[#1b1b1b]/65">Paid monthly. No joining fee. Pause up to 60 days a year.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((pl) => (
            <div key={pl.n} className={`rounded-md border-2 bg-white p-7 ${pl.hot ? "border-[#f2a900]" : "border-[#1b1b1b]/10"}`}>
              <p className="flex items-center justify-between font-barlow-condensed text-2xl font-bold text-[#1b1b1b] uppercase">{pl.n}{pl.hot && <span className="rounded bg-[#f2a900] px-2 py-0.5 font-dm-sans text-xs font-semibold normal-case">Most popular</span>}</p>
              <p className="mt-3 text-[#1b1b1b]"><span className="text-4xl font-bold">{pl.pr}</span> <span className="text-[#1b1b1b]/55">/ month</span></p>
              <ul className="mt-6 space-y-2.5 text-[#1b1b1b]/85">{pl.f.map((f) => <li key={f} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-[#c98c00]" aria-hidden />{f}</li>)}</ul>
              <a href="#free" className={`mt-7 block rounded py-3 text-center font-semibold ${pl.hot ? "bg-[#f2a900] text-[#1b1b1b] hover:bg-[#ffbf2e]" : "bg-[#1b1b1b] text-white hover:bg-black"}`}>Try a free session</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timetable() {
  return (
    <section id="timetable" className="scroll-mt-16 bg-white px-5 py-20 font-dm-sans md:px-8">
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="font-barlow-condensed text-5xl font-bold text-[#1b1b1b] uppercase">Opening hours</h2>
          <div className="mt-8 overflow-x-auto rounded-md border border-[#1b1b1b]/10 bg-white">
            <table className="w-full min-w-[460px] text-left text-[#1b1b1b]">
              <thead className="border-b border-[#1b1b1b]/10 text-sm"><tr><th className="px-5 py-3 font-semibold">Day</th><th className="px-5 py-3 font-semibold">Open gym</th><th className="px-5 py-3 font-semibold">Coaches on the floor</th></tr></thead>
              <tbody>{timetable.map(([d, o, c]) => <tr key={d} className="border-t border-[#1b1b1b]/10"><td className="px-5 py-3.5 font-semibold">{d}</td><td className="px-5 py-3.5 text-[#1b1b1b]/75">{o}</td><td className="px-5 py-3.5 text-[#1b1b1b]/75">{c}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
        <div>
          <h2 className="font-barlow-condensed text-5xl font-bold text-[#1b1b1b] uppercase">Coaches</h2>
          <ul className="mt-8 space-y-4">
            {[{ n: "Rohan Mehta", r: "Head coach, powerlifting", ph: p.team[0] }, { n: "Kunal Desai", r: "Strongman & Olympic lifting", ph: p.team[1] }].map((c) => (
              <li key={c.n} className="flex items-center gap-4 rounded-md border border-[#1b1b1b]/10 bg-white p-3"><Photo photo={c.ph} sizes="88px" frameClassName="size-[88px] shrink-0 rounded" /><span><span className="block text-lg font-semibold text-[#1b1b1b]">{c.n}</span><span className="text-[#1b1b1b]/60">{c.r}</span></span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Free() {
  return (
    <section id="free" className="scroll-mt-16 bg-[#1b1b1b] px-5 py-20 font-dm-sans text-white md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-barlow-condensed text-5xl font-bold uppercase">Book a free session</h2>
          <p className="mt-4 text-lg text-white/75">One hour with a coach: the squat, bench and deadlift, and a look around. No joining fee, no pressure to sign up.</p>
          <ul className="mt-6 space-y-3 text-white/85">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0" style={{ color: amber }} aria-hidden /><span>{address}<br /><a href={maps} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4">Get directions</a></span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0" style={{ color: amber }} aria-hidden /><span><a href={tel} className="hover:underline">{phone}</a> · <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp</a></span></li>
          </ul>
        </div>
        <div className="rounded-md bg-white p-6 text-[#1b1b1b] md:p-8">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Mobile number", type: "tel", required: true, half: true },
              { name: "interest", label: "Interested in", type: "select", options: ["Getting started", ...training.map((t) => t.name)], half: true },
              { name: "time", label: "Best time", type: "select", options: ["Morning", "Evening", "Saturday"], half: true },
              { name: "notes", label: "Injuries or anything we should know (optional)", type: "textarea", rows: 3 },
            ]}
            labelClassName="text-sm font-medium text-[#1b1b1b]"
            inputClassName="rounded border border-[#1b1b1b]/20 bg-white px-3 py-2.5 text-[#1b1b1b] focus:border-[#c98c00]"
            buttonClassName="w-full rounded bg-[#f2a900] py-3.5 font-semibold text-[#1b1b1b] hover:bg-[#ffbf2e]"
            submitLabel="Book my free session"
            successTitle="You're booked in!"
            successMessage="A coach will WhatsApp you today to confirm the time."
            successClassName="text-[#1b1b1b]"
          />
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 bg-white px-5 py-20 font-dm-sans md:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-barlow-condensed text-5xl font-bold text-[#1b1b1b] uppercase">Questions</h2>
        <div className="mt-8 divide-y divide-[#1b1b1b]/10 border-y border-[#1b1b1b]/10">
          {faq.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-[#1b1b1b]">{q}<span aria-hidden className="text-2xl text-[#c98c00] transition group-open:rotate-45">+</span></summary>
              <p className="mt-2 leading-relaxed text-[#1b1b1b]/70">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111] px-5 py-10 font-dm-sans text-sm text-white/60 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row md:items-center">
        <p><span className="font-barlow-condensed text-2xl font-bold text-white uppercase">Ironclad</span><br />{address}</p>
        <p>Open 7 days, 5 am – 11 pm · <a href={tel} className="text-white hover:underline">{phone}</a></p>
        <p>© 2026 Ironclad Strength Club</p>
      </div>
    </footer>
  );
}

export default function Gym01() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Training />
        <Floor />
        <Prices />
        <Timetable />
        <Free />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
