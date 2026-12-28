import { Feather, Leaf, Lock, Video } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* MindSpace Therapy — "Calm Wellbeing": lavender, sage, soft blobs, slow fades, gentle serif. Newsreader + DM Sans. */

const p = getPhotos("clinic-10");
const links = [
  { label: "How we help", href: "#help" },
  { label: "Approach", href: "#approach" },
  { label: "Fees", href: "#fees" },
  { label: "Reach out", href: "#reach" },
];

function Header() {
  return (
    <header className="bg-[#f3f0f8] font-dm-sans">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-newsreader text-2xl text-[#2d2838] italic">
          <Leaf className="size-5 text-[#7d9b76]" aria-hidden /> MindSpace
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#2d2838]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#7d9b76]">{l.label}</a>)}
          <a href="#reach" className="rounded-full bg-[#7d9b76] px-5 py-2.5 text-white hover:bg-[#2d2838]">Book a first session</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#2d2838]" panelClassName="rounded-t-[2rem] bg-[#f3f0f8] text-[#2d2838]" linkClassName="font-newsreader text-4xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  const knot = Array.from({ length: 220 }, (_, i) => {
    const a = i * 0.41;
    const r = 118 * Math.abs(Math.sin(i * 0.137)) + 34 * Math.sin(i * 0.61);
    return `${i ? "L" : "M"}${(1090 + r * 1.25 * Math.cos(a)).toFixed(1)} ${(210 + r * Math.sin(a * 1.07)).toFixed(1)}`;
  }).join("");
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#f3f0f8] px-5 pt-10 pb-24 md:px-10">
      <div className="fx-aurora absolute inset-0 -z-20 opacity-70" style={vars({ "--c1": "#d9d0ea", "--c2": "#cfe0cb", "--c3": "#f6dfd4" })} aria-hidden />
      <div className="relative mx-auto max-w-[88rem]">
        {/* a knot of thoughts, let out into one quiet line */}
        <svg viewBox="0 0 1408 760" className="pointer-events-none absolute inset-x-0 top-0 -z-10 w-full overflow-visible max-md:hidden" aria-hidden>
          <path d={`${knot}C1180 330 1260 470 1130 560S820 610 640 640 240 700 -160 640`} fill="none" stroke="#5e7d57" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="fx-draw-in" style={{ animationDuration: "7s" }} />
        </svg>
        <h1 className="max-w-5xl pt-6 font-newsreader text-[clamp(3.5rem,9vw,9rem)] leading-[0.92] font-light tracking-[-0.045em] text-[#2d2838] md:pt-14">
          A gentle place to <em className="text-[#4f6f49]">put things down</em> for a while.
        </h1>
        <div className="mt-12 grid items-end gap-10 md:mt-20 md:grid-cols-[1fr_26rem]">
          <div className="max-w-md">
            <p className="font-dm-sans text-lg leading-relaxed text-[#2d2838]">Individual and couples therapy with licensed clinical psychologists — in our Pune studio or online, in English, Hindi and Marathi.</p>
            <a href="#reach" className="mt-8 inline-block rounded-full bg-[#2d2838] px-8 py-4 font-dm-sans text-white hover:bg-[#4f6f49]">Find a time that suits you</a>
          </div>
          <div className="relative aspect-[5/4] animate-[breathe_9s_ease-in-out_infinite] overflow-hidden rounded-[48%_52%_44%_56%/40%_40%_60%_60%]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 26rem, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Help() {
  const areas = ["Anxiety & overthinking", "Low mood & depression", "Relationships & couples", "Grief and loss", "Burnout & work stress", "Life transitions"];
  return (
    <section id="help" className="overflow-clip bg-white px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-10 md:grid-cols-[1.5fr_1fr]">
          <h2 className="font-newsreader text-5xl leading-[0.98] font-light tracking-[-0.035em] text-[#2d2838] md:text-8xl">You don&apos;t need a reason that feels <em>big enough.</em></h2>
          <p className="font-dm-sans text-lg leading-relaxed text-[#2d2838]">People come to us for all sorts of things — and sometimes for no single thing at all. Here are some of the places we often start.</p>
        </div>
        {/* thoughts drifting by like clouds */}
        <ul className="mt-14 space-y-3">
          {[0, 1, 2].map((row) => (
            <li key={row} className="fx-drift" style={vars({ "--fx-from": row % 2 ? "-12%" : "10%", "--fx-to": row % 2 ? "12%" : "-10%" })}>
              <ul className={`flex flex-wrap gap-3 md:flex-nowrap ${row === 1 ? "md:justify-center" : ""}`}>
                {areas.slice(row * 2, row * 2 + 2).map((a, i) => <li key={a} className={`rounded-full px-8 py-5 font-newsreader text-3xl text-[#2d2838] md:px-14 md:py-7 md:text-[clamp(2.2rem,3.5vw,3.5rem)] md:whitespace-nowrap ${(i + row) % 2 ? "bg-[#dbe7d6]" : "bg-[#e4dcf2]"}`}>{a}</li>)}
              </ul>
            </li>
          ))}
        </ul>
        <div className="relative mt-14 aspect-[4/3] overflow-hidden rounded-[3rem] md:aspect-[21/8]">
          <Photo photo={p.gallery[1]} sizes="(min-width:1280px) 1280px, 100vw" className="object-cover object-[50%_25%]" frameClassName="absolute inset-0" />
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="bg-[#e7eee4] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal variant="fade" duration={1.2} className="max-w-2xl">
          <h2 className="font-newsreader text-5xl font-light text-[#2d2838]">How it works</h2>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {[
            [Feather, "A free 15-minute call", "Tell us a little about what's going on. We'll match you with the therapist who fits best."],
            [Leaf, "Your first session", "50 minutes, at your pace. You don't have to know where to begin — that's our job."],
            [Lock, "Ongoing, confidential", "Usually weekly to begin with. Everything stays between you and your therapist."],
          ].map(([Icon, t, d], i) => {
            const I = Icon as typeof Leaf;
            return (
              <Reveal key={t as string} variant="fade" duration={1.2} delay={i * 0.15} className="rounded-[2rem] bg-white/70 p-8">
                <I className="size-7 text-[#7d9b76]" aria-hidden />
                <h3 className="mt-6 font-newsreader text-2xl text-[#2d2838]">{t as string}</h3>
                <p className="mt-3 font-dm-sans text-[#2d2838]/65">{d as string}</p>
              </Reveal>
            );
          })}
        </div>
        <Reveal variant="fade" duration={1.4} className="relative mt-14 aspect-[21/9] overflow-hidden rounded-[2rem]">
          <Photo photo={p.gallery[3]} sizes="(min-width:1152px) 1152px, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <p className="absolute bottom-5 left-5 rounded-full bg-white/85 px-5 py-2 font-dm-sans text-sm text-[#2d2838]">Our therapy room in Aundh — soft light, no clinic smell.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Fees() {
  return (
    <section id="fees" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <Reveal variant="fade" duration={1.2}>
          <h2 className="font-newsreader text-5xl font-light text-[#2d2838]">Fees &amp; gentle answers</h2>
          <dl className="mt-10 space-y-4 font-dm-sans">
            {[["Individual session · 50 min", "₹2,200"], ["Couples session · 75 min", "₹3,400"], ["Online session", "₹2,000"], ["Sliding scale (students, NGO staff)", "from ₹900"]].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-[#2d2838]/10 pb-4">
                <dt className="text-[#2d2838]/75">{k}</dt>
                <dd className="font-newsreader text-xl text-[#2d2838]">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex items-center gap-2 font-dm-sans text-sm text-[#2d2838]/60"><Video className="size-4" aria-hidden /> Online sessions run on an encrypted, no-download video link.</p>
        </Reveal>
        <Accordion
          className="font-dm-sans"
          itemClassName="mb-3 rounded-3xl bg-[#f3f0f8] px-6"
          buttonClassName="py-5 text-left font-newsreader text-xl text-[#2d2838]"
          panelClassName="pb-5 text-[#2d2838]/70"
          items={[
            { title: "Is therapy confidential?", content: "Yes. We only break confidentiality if there's a serious risk to your safety or someone else's — and we'd talk with you first wherever possible." },
            { title: "How many sessions will I need?", content: "It varies. Some people find 6–8 sessions enough; others prefer longer-term work. You can stop whenever you like." },
            { title: "What if my therapist isn't the right fit?", content: "Tell us — no awkwardness. We'll match you with someone else at no extra cost." },
            { title: "Is this a crisis service?", content: "No. If you're in immediate danger, please call 112 or the Tele-MANAS helpline 14416, available 24×7." },
          ]}
        />
      </div>
    </section>
  );
}

function Reach() {
  return (
    <section id="reach" className="bg-[#f3f0f8] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal variant="fade" duration={1.2}>
          <h2 className="font-newsreader text-5xl font-light text-[#2d2838]">Reach out, whenever you&apos;re ready.</h2>
          <p className="mt-4 font-dm-sans text-[#2d2838]/65">Share only what feels comfortable. We reply within one working day.</p>
        </Reveal>
        <ContactForm
          className="mt-12 rounded-[2.5rem] bg-white p-6 text-left font-dm-sans md:p-10"
          fields={[
            { name: "name", label: "First name (or a name you'd like us to use)", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone (optional)", type: "tel", half: true },
            { name: "format", label: "Preferred format", type: "select", options: ["In person — Aundh, Pune", "Online", "Either is fine"], required: true, half: true },
            { name: "type", label: "Session type", type: "select", options: ["Individual", "Couples", "Not sure"], half: true },
            { name: "note", label: "Anything you'd like us to know (optional)", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-sm text-[#2d2838]/70"
          inputClassName="rounded-2xl border border-[#2d2838]/10 bg-[#f3f0f8]/60 px-4 py-3 text-[#2d2838] focus:border-[#7d9b76]"
          buttonClassName="w-full rounded-full bg-[#7d9b76] py-4 text-white hover:bg-[#2d2838]"
          submitLabel="Send gently"
          successClassName="text-center text-[#2d2838]"
          successTitle="Thank you for reaching out."
          successMessage="That took courage. We'll be in touch within one working day."
        />
      </div>
    </section>
  );
}

function FirstSession() {
  const s = [
    ["Before", "A short form about what's bringing you here. Share only what you're comfortable with.", "md:max-w-lg", "#cbbfdf"],
    ["During", "Fifty minutes to talk, at your pace. Your therapist listens more than they speak.", "md:max-w-2xl", "#b9ccb3"],
    ["After", "Together you decide whether to continue, how often, and what you'd like to work on.", "md:max-w-4xl", "#e9cdbd"],
  ];
  return (
    <section id="first-session" className="overflow-clip bg-[#f3f0f8] px-5 pt-24 font-dm-sans text-[#2d2838] md:px-10 md:pt-32">
      <h2 className="mx-auto max-w-4xl text-center font-newsreader text-5xl leading-none font-light tracking-[-0.035em] md:text-8xl">What a first session feels like</h2>
      {/* three stones, balanced */}
      <div className="mt-16 flex flex-col items-center">
        {s.map(([t, d, w, c], i) => (
          <Reveal key={t} variant="down" duration={1.4} delay={(2 - i) * 0.25} className={`-mt-1 w-full ${w}`}>
            <div className={`px-12 py-12 text-center shadow-[inset_0_-22px_40px_#2d283824,inset_0_16px_30px_#ffffff80] md:px-24 ${["rounded-[48%_52%_50%_50%/56%_60%_40%_44%] rotate-1", "rounded-[52%_48%_49%_51%/52%_48%_52%_48%] -rotate-1", "rounded-[46%_54%_50%_50%/60%_56%_44%_40%]"][i]}`} style={{ background: c }}>
              <h3 className="font-newsreader text-4xl italic md:text-6xl">{t}</h3>
              <p className="mx-auto mt-3 max-w-md md:text-lg">{d}</p>
            </div>
          </Reveal>
        ))}
        <div className="mt-2 h-3 w-full max-w-5xl rounded-[50%] bg-[#2d2838]/20 blur-sm" aria-hidden />
        <svg viewBox="0 0 1200 90" className="w-full max-w-6xl" aria-hidden>{[0, 1, 2].map((i) => <ellipse key={i} cx="600" cy="18" rx={300 + i * 130} ry={14 + i * 14} fill="none" stroke="#2d2838" strokeOpacity={0.35 - i * 0.1} strokeWidth="1.5" />)}</svg>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#e7eee4] px-5 py-24 font-dm-sans md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-newsreader text-5xl font-light text-[#2d2838]">Gentle answers</h2>
        <Reveal variant="fade" duration={1.2} className="mt-10">
          <Accordion
            items={[
              { title: "Is what I share confidential?", content: "Yes. Everything stays between you and your therapist, except in the rare case of a serious risk to your safety or someone else's, which we'd discuss with you first." },
              { title: "Online or in person?", content: "Both. Many clients start online and visit the studio when they feel ready." },
              { title: "How do I know therapy is working?", content: "We check in every few sessions about how you're feeling and what's changed. You're always free to pause or switch therapists." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white/70"
            buttonClassName="px-6 py-5 font-newsreader text-xl text-[#2d2838]"
            panelClassName="px-6 pb-5 text-[#2d2838]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2d2838] px-5 py-12 font-dm-sans text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <p className="font-newsreader text-2xl text-white italic">MindSpace Therapy</p>
        <p>In crisis? Call Tele-MANAS <a href="tel:14416" className="font-semibold text-[#cfe0cb]">14416</a> (24×7, free)</p>
        <p>© 2026 · Aundh, Pune</p>
      </div>
    </footer>
  );
}

export default function Clinic10() {
  return (
    <div className="bg-[#f3f0f8]">
      <Header />
      <main>
        <Hero />
        <Help />
        <Approach />
        <Fees />
        <FirstSession />
        <Faq />
        <Reach />
      </main>
      <Footer />
    </div>
  );
}
