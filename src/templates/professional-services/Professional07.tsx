import { ArrowRight, Mail, Mic } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Clarity Business Coaching — "Personal Brand": warm beige, burnt orange, editorial serif, first-person voice. Instrument Serif + Figtree. */

const p = getPhotos("professional-07");
const links = [
  { label: "About", href: "#about" },
  { label: "Programmes", href: "#programmes" },
  { label: "Stories", href: "#stories" },
  { label: "Discovery call", href: "#call" },
];

function Header() {
  return (
    <header className="bg-[#f3ece2] font-figtree">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <a href="#top" className="font-instrument-serif text-3xl text-[#1c1714]">Anaya Kapoor<span className="text-[#e2582c]">.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#1c1714]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#e2582c]">{l.label}</a>)}
          <a href="#call" className="rounded-full bg-[#1c1714] px-5 py-2.5 text-[#f3ece2] hover:bg-[#e2582c]">Book a discovery call</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#1c1714]" panelClassName="bg-[#f3ece2] text-[#1c1714]" linkClassName="font-instrument-serif text-5xl" />
      </div>
    </header>
  );
}

function Hero() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  // hours that stay in the diary once she is done with it
  const keep = [3, 10, 17, 24, 23, 9];
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#f3ece2]">
      {/* a founder's week, 90 hours of it, clearing itself */}
      <div className="absolute inset-0 -z-10 grid grid-cols-7 grid-rows-[3rem_repeat(9,1fr)] gap-px bg-[#1c1714]/20 pt-px" aria-hidden>
        {days.map((d) => <span key={d} className="grid place-items-center bg-[#f3ece2] font-figtree text-sm font-semibold text-[#1c1714] md:text-base">{d}</span>)}
        {Array.from({ length: 63 }, (_, i) => (
          <span key={i} className="bg-[#f3ece2] p-[3px]"><span className={`block size-full rounded-md bg-[#e2582c] ${keep.includes(i) ? "opacity-25" : "animate-[hour-off_.7s_ease-in_both]"}`} style={{ animationDelay: `${0.5 + ((i * 37) % 63) * 0.045}s` }} /></span>
        ))}
      </div>
      <div className="grid md:grid-cols-7">
        <div className="px-5 pt-20 pb-10 md:col-span-5 md:px-8 md:pt-24 md:pb-16">
          <h1 className="font-instrument-serif text-[clamp(3.6rem,10.2vw,11.5rem)] leading-[0.83] tracking-[-0.045em] [word-spacing:0.08em] text-[#1c1714]"><SplitWords text="Build a business that doesn't need you every hour." /></h1>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap items-end gap-x-12 gap-y-6 font-figtree">
            <p className="max-w-md bg-[#f3ece2] text-xl leading-snug text-[#1c1714]">I help founders of ₹5–100 crore companies hire leaders, set a clear strategy and get their weekends back. Twelve years, 210 founders.</p>
            <a href="#call" className="group inline-flex items-center gap-3 rounded-full bg-[#1c1714] py-2 pr-7 pl-2 text-lg font-semibold text-[#f3ece2]"><span className="grid size-12 place-items-center rounded-full bg-[#e2582c] text-white transition group-hover:translate-x-1"><ArrowRight className="size-5" aria-hidden /></span>Book a free discovery call</a>
          </Reveal>
        </div>
        {/* Saturday and Sunday are taken */}
        <div className="relative max-md:mx-5 max-md:mb-10 md:col-span-2 md:mt-12">
          <div className="relative h-[32rem] overflow-hidden max-md:rounded-t-full md:h-full"><Photo photo={p.tall} priority sizes="(min-width:768px) 29vw, 92vw" className="object-cover object-[50%_20%]" frameClassName="absolute inset-0" /></div>
          <p className="absolute bottom-6 -left-3 -rotate-6 rounded-full bg-[#e2582c] px-6 py-2.5 font-instrument-serif text-2xl text-[#1c1714] italic md:-left-14 md:text-4xl">hi, I&apos;m Anaya</p>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-[#1c1714] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal className="relative aspect-[4/5] overflow-hidden"><Parallax offset={30} className="absolute inset-0"><Photo photo={p.about} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute -inset-8" /></Parallax></Reveal>
        <Reveal delay={0.1} className="self-center font-figtree text-lg leading-relaxed text-[#f3ece2]/80">
          <p className="font-instrument-serif text-4xl leading-tight text-[#f3ece2]">I&apos;ve been the founder working 90-hour weeks. <em className="text-[#e2582c]">It isn&apos;t a strategy.</em></p>
          <p className="mt-6">I built and sold a logistics company in my thirties, and only learned how to step back after nearly burning out. Since 2014 I&apos;ve coached founders through the same transition: from doing everything to designing the business.</p>
          <p className="mt-4">My work is practical. We set a one-page plan, build your leadership team and install a weekly rhythm that keeps everyone accountable — including you.</p>
          <p className="mt-6 text-sm text-[#f3ece2]/50">ICF Professional Certified Coach · EO Mumbai forum facilitator</p>
        </Reveal>
      </div>
    </section>
  );
}

function Programmes() {
  const pr = [
    ["1:1 Founder Coaching", "Fortnightly sessions for six months, with WhatsApp access between calls.", "₹1,80,000", "6 months"],
    ["Leadership Team Offsite", "A two-day facilitated offsite to set annual priorities and owners.", "₹2,40,000", "offsite"],
    ["The Founder Circle", "Eight founders, one evening a month, a year of peer accountability.", "₹96,000", "year"],
  ];
  const rhythm = [
    <div key="0" className="grid grid-cols-[repeat(13,1fr)] gap-1.5">{Array.from({ length: 26 }, (_, i) => <span key={i} className={`aspect-square rounded-full ${i % 2 ? "border-2 border-[#1c1714]/30" : "bg-[#e2582c]"}`} />)}</div>,
    <div key="1" className="flex h-24 gap-2"><span className="flex-1 bg-[#e2582c]" /><span className="flex-1 bg-[#e2582c]" /><span className="w-[34%] border-2 border-[#1c1714]/30" /></div>,
    <div key="2" className="mx-auto w-44"><svg viewBox="-60 -60 120 120" className="fx-orbit w-full" style={vars({ "--fx-t": "60s" })}>{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={(48 * Math.cos((i * Math.PI) / 6)).toFixed(2)} cy={(48 * Math.sin((i * Math.PI) / 6)).toFixed(2)} r="8.5" fill="#e2582c" />)}{Array.from({ length: 8 }, (_, i) => <circle key={`s${i}`} cx={(21 * Math.cos((i * Math.PI) / 4)).toFixed(2)} cy={(21 * Math.sin((i * Math.PI) / 4)).toFixed(2)} r="5" fill="#1c1714" />)}</svg></div>,
  ];
  const note = ["Every second week, half a year", "Two days, away from the office", "Eight people, twelve evenings"];
  return (
    <section id="programmes" className="bg-[#f3ece2] px-5 py-20 text-[#1c1714] md:px-8 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <Reveal><h2 className="font-instrument-serif text-[clamp(3.4rem,9.4vw,10rem)] leading-[0.85] tracking-[-0.045em] [word-spacing:0.08em]">Ways we can work together</h2></Reveal>
        <div className="mt-14 border-t-2 border-[#1c1714]">
          {pr.map(([t, d, price, per], i) => (
            <article key={t} className="group grid gap-x-10 gap-y-6 border-b-2 border-[#1c1714] py-10 font-figtree md:grid-cols-[1.5fr_1fr_0.9fr] md:items-center">
              <div><h3 className="font-instrument-serif text-[clamp(2.8rem,5.4vw,5.8rem)] leading-[0.88] tracking-[-0.035em] transition group-hover:italic">{t}</h3><p className="mt-4 max-w-lg text-lg">{d}</p></div>
              <div><div aria-hidden>{rhythm[i]}</div><p className="mt-3 text-base">{note[i]}</p></div>
              <p className="font-instrument-serif text-5xl leading-none tracking-[-0.03em] md:text-right md:text-6xl">{price}<span className="mt-1 block font-figtree text-lg tracking-normal">per {per}</span></p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories() {
  const s = [
    [p.team[0], "Vikram, CEO of a 140-person SaaS company", "In eight months I went from approving every hire to having a leadership team that runs the weekly meeting without me.", "bg-[#1c1714] text-[#f3ece2]"],
    [p.team[1], "Shreya, founder of a D2C home brand", "Revenue grew 2.4× and I took my first two-week holiday in six years. The one-page plan is still on my wall.", "bg-[#e2582c] text-[#1c1714]"],
    [p.team[2], "Arvind, MD of a family manufacturing business", "Anaya helped my father and me agree on succession, something three consultants before her could not.", "bg-[#f3ece2] text-[#1c1714]"],
  ] as const;
  return (
    <section id="stories" className="bg-white px-3 py-20 md:px-8 md:py-28">
      <Reveal className="px-2"><h2 className="font-instrument-serif text-[clamp(3.4rem,9.4vw,10rem)] leading-[0.85] tracking-[-0.045em] [word-spacing:0.08em] text-[#1c1714]">Founders, in their words</h2></Reveal>
      <div className="fx-stack mt-12 space-y-5" style={vars({ "--fx-top": "5.5rem", "--fx-step": "1.2rem" })}>
        {s.map(([ph, who, q, c], i) => (
          <figure key={who} className={`grid overflow-hidden rounded-[2rem] md:min-h-[72vh] md:grid-cols-[1.9fr_1fr] ${c}`} style={vars({ "--i": i })}>
            <blockquote className="flex items-center p-6 font-instrument-serif text-[clamp(2.1rem,4.9vw,5.2rem)] leading-[0.96] tracking-[-0.03em] [word-spacing:0.06em] md:p-14">“{q}”</blockquote>
            <div className="relative min-h-80 overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 34vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /><figcaption className="absolute inset-x-0 bottom-0 bg-white px-5 py-4 font-figtree text-lg leading-tight text-[#1c1714]">{who}</figcaption></div>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Media() {
  return (
    <section className="bg-[#e2582c] px-5 py-16 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <Reveal className="flex items-start gap-4 rounded-3xl bg-[#1c1714] p-7 font-figtree text-[#f3ece2]">
          <Mic className="size-8 shrink-0 text-[#e2582c]" aria-hidden />
          <div><h3 className="font-instrument-serif text-3xl">The Unbusy Founder podcast</h3><p className="mt-1 text-sm text-[#f3ece2]/65">Weekly, 30 minutes. 118 episodes with founders who learned to delegate.</p></div>
        </Reveal>
        <Reveal delay={0.1} className="flex items-start gap-4 rounded-3xl bg-[#f3ece2] p-7 font-figtree text-[#1c1714]">
          <Mail className="size-8 shrink-0 text-[#e2582c]" aria-hidden />
          <div><h3 className="font-instrument-serif text-3xl">Sunday Clarity letter</h3><p className="mt-1 text-sm text-[#1c1714]/65">One idea every Sunday, read by 9,400 founders. Sign up in the form below.</p></div>
        </Reveal>
      </div>
    </section>
  );
}

function Call() {
  return (
    <section id="call" className="bg-[#f3ece2] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-instrument-serif text-6xl leading-none text-[#1c1714]">Let&apos;s talk for <em className="text-[#e2582c]">30 minutes.</em></h2>
          <p className="mt-6 font-figtree text-lg text-[#1c1714]/70">No pitch. We&apos;ll look at where you are, where you want to be, and whether coaching is the right next step.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl"><Photo photo={p.gallery[5]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-white p-6 font-figtree md:p-8"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "size", label: "Team size", type: "select", options: ["Under 20", "20 – 100", "100 – 500", "500+"], required: true, half: true },
            { name: "goal", label: "What would change if this year went brilliantly?", type: "textarea", rows: 4 },
            { name: "letter", label: "Newsletter", type: "select", options: ["Yes, send me the Sunday letter", "No thanks"] },
          ]}
          labelClassName="text-sm font-medium text-[#1c1714]"
          inputClassName="rounded-xl border border-[#1c1714]/15 bg-[#f3ece2]/50 px-4 py-3 text-[#1c1714] focus:border-[#e2582c]"
          buttonClassName="w-full rounded-full bg-[#e2582c] py-4 font-semibold text-white hover:bg-[#1c1714]"
          submitLabel="Request my call"
          successClassName="text-[#1c1714]"
          successTitle="Talk soon ✨"
          successMessage="You'll get a calendar link to pick a time that suits you."
        />
      </div>
    </section>
  );
}

function Fit() {
  const yes = ["You run a business with 10 to 200 people", "You've hit a ceiling and know it's you, not the market", "You're ready to be challenged, every fortnight"];
  const no = ["You want someone to tell you you're doing great", "You're looking for a quick hack or a script", "You won't make time for the work between sessions"];
  return (
    <section id="fit" className="grid font-instrument-serif text-[#1c1714] md:grid-cols-[1.6fr_1fr]">
      <h2 className="sr-only">Is this for you?</h2>
      <div className="bg-[#e2582c] px-5 py-16 md:px-10 md:py-28">
        <h3 className="text-[clamp(4rem,11vw,12rem)] leading-[0.8] tracking-[-0.05em] [word-spacing:0.1em]">It&apos;s a fit if</h3>
        <ul className="mt-12">{yes.map((x) => <li key={x} className="border-t-2 border-[#1c1714] py-5 text-3xl leading-[1.02] tracking-[-0.02em] md:text-5xl">{x}</li>)}</ul>
      </div>
      <div className="bg-[#1c1714] px-5 py-16 text-[#f3ece2] md:px-10 md:py-28">
        <h3 className="text-5xl leading-[0.9] tracking-[-0.03em] md:text-7xl">It&apos;s not, if</h3>
        <ul className="mt-12 space-y-8">{no.map((x) => <li key={x} className="text-2xl leading-tight line-through decoration-[#e2582c] decoration-2 md:text-3xl">{x}</li>)}</ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1c1714] px-5 py-10 font-figtree text-sm text-[#f3ece2]/55 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-instrument-serif text-2xl text-[#f3ece2]">Clarity Business Coaching</p>
        <a href="mailto:anaya@claritycoaching.in" className="hover:text-[#e2582c]">anaya@claritycoaching.in</a>
        <p>© 2026 · Mumbai</p>
      </div>
    </footer>
  );
}

export default function Professional07() {
  return (
    <div className="bg-[#f3ece2]">
      <Header />
      <main>
        <Hero />
        <About />
        <Programmes />
        <Stories />
        <Media />
        <Fit />
        <Call />
      </main>
      <Footer />
    </div>
  );
}
