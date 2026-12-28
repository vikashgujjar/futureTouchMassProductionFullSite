import { ArrowUpRight, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { Float, Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Pixel & Pine — "Creative Agency": off-black, neon lime, stickers, playful tilted case cards. Bricolage Grotesque + Space Grotesk. */

const p = getPhotos("professional-08");
const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Say hi", href: "#hi" },
];

const cases = [
  [p.gallery[0], "Kulfi Collective", "Brand identity", "Hand-lettered logotype and packaging for 24 flavours.", "+180% shelf pick-up", "-rotate-2"],
  [p.gallery[4], "Leafline Studio", "Website", "A plant-care subscription site that sells while you sleep.", "3.1% conversion", "rotate-1"],
  [p.gallery[5], "Tint Paints", "Campaign", "A colour-naming contest that drew 40,000 entries.", "12M impressions", "rotate-2"],
  [p.gallery[3], "Moodboard Mag", "Editorial design", "A quarterly print magazine and its digital twin.", "Sold out issue #1", "-rotate-1"],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#101010]/90 font-space-grotesk backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="font-bricolage text-2xl font-extrabold text-[#f7f7f2]">pixel<span className="text-[#c6ff00]">&amp;</span>pine</a>
        <nav aria-label="Primary" className="hidden items-center gap-2 text-sm md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[#f7f7f2]/75 hover:bg-[#f7f7f2]/10 hover:text-[#f7f7f2]">{l.label}</a>)}
          <a href="#hi" className="rounded-full bg-[#c6ff00] px-5 py-2.5 font-bold text-[#101010] hover:rotate-[-3deg]">Say hi 👋</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#c6ff00]" panelClassName="bg-[#c6ff00] text-[#101010]" linkClassName="font-bricolage text-6xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  const faces = ["font-bricolage font-extrabold", "font-instrument-serif italic tracking-[-0.02em]", "font-six-caps uppercase tracking-[0.02em]", "font-syne font-bold tracking-[-0.07em] text-[0.8em]"];
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#101010] bg-[radial-gradient(#3a3a3a_1.4px,transparent_1.5px)] bg-[length:28px_28px] pt-10 text-[#f7f7f2] md:pt-14">
      {/* the headline is an open file, and the team is in it */}
      <div className="relative px-5 md:px-10">
        <h1 className="relative font-bricolage text-[clamp(3.3rem,11.9vw,14.5rem)] leading-[0.86] font-extrabold tracking-[-0.055em]">
          We make{" "}
          <span className="relative inline-block max-md:my-2">
            <span className="sr-only">brands</span>
            <span className="grid h-[1.02em] w-[3.55em] place-items-center bg-[#c6ff00] text-[#101010]" aria-hidden>
              {faces.map((f, i) => <span key={f} className={`col-start-1 row-start-1 animate-[swap4_7.2s_linear_infinite] leading-none ${f} ${i ? "opacity-0" : ""}`} style={{ animationDelay: `${i * 1.8 - (i ? 7.2 : 0)}s` }}>brands</span>)}
            </span>
            <span className="absolute -inset-1 border-[3px] border-[#ff5ac8] md:-inset-2" aria-hidden>{["-top-2 -left-2", "-top-2 -right-2", "-bottom-2 -left-2", "-bottom-2 -right-2"].map((c) => <span key={c} className={`absolute size-4 border-[3px] border-[#ff5ac8] bg-white ${c}`} />)}</span>
          </span><br />
          people <em className="font-space-grotesk font-normal text-[#c6ff00]">actually</em> remember.
        </h1>
        <Cursor name="Nisha" c="#ff5ac8" className="top-[24%] right-[4%] md:right-[12%]" anim="animate-[cur-a_9s_ease-in-out_infinite]" />
        <Cursor name="Leela" c="#7cc4ff" className="top-[66%] right-[14%] md:right-[6%]" anim="animate-[cur-b_11s_ease-in-out_infinite]" />
        <Cursor name="Dev" c="#ffb224" className="bottom-[-12%] left-[40%] md:left-[55%]" anim="animate-[cur-a_12s_ease-in-out_-4s_infinite]" />
      </div>
      <div className="mt-14 grid gap-8 md:mt-16 md:grid-cols-[1fr_2fr] md:items-end">
        <div className="px-5 pb-6 font-space-grotesk md:px-10 md:pb-16">
          <p className="text-xl leading-snug md:text-2xl">A 14-person design studio in Bengaluru. Identity, websites and campaigns for brave consumer brands.</p>
          <a href="#work" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#c6ff00] px-7 py-4 text-lg font-bold text-[#101010] hover:bg-white">See the work <ArrowUpRight className="size-5" aria-hidden /></a>
          <p className="mt-6 flex items-center gap-2 text-lg"><Sparkles className="size-5 text-[#c6ff00]" aria-hidden />Now booking Q3</p>
        </div>
        <div className="relative">
          <p className="bg-[#7cc4ff] px-4 py-1 font-space-grotesk text-base font-bold text-[#101010] md:w-fit">Studio, 1920 × 900</p>
          <div className="relative h-[60vw] overflow-hidden border-4 border-r-0 border-[#7cc4ff] md:h-[31rem]"><Photo photo={p.hero} priority sizes="(min-width:768px) 66vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <Float className="absolute right-6 bottom-6 grid size-32 rotate-12 place-items-center rounded-full bg-[#c6ff00] text-center font-bricolage text-xl leading-none font-extrabold text-[#101010] md:size-40 md:text-2xl">10 yrs of<br />good taste</Float>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="-rotate-1 bg-[#c6ff00] py-4">
      <Marquee speed={35}>
        {["Brand identity", "Websites", "Packaging", "Campaigns", "Motion", "Type design", "Social"].map((t) => (
          <span key={t} className="mx-6 font-bricolage text-4xl font-extrabold text-[#101010]">{t} ✺</span>
        ))}
      </Marquee>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="bg-[#101010] px-5 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-bricolage text-6xl font-extrabold text-[#f7f7f2] md:text-8xl">Recent work</h2>
          <p className="font-space-grotesk text-[#f7f7f2]/50">4 of 120+ projects</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-2">
          {cases.map(([ph, n, type, d, res, rot]) => (
            <StaggerItem key={n}>
              <Tilt className={rot}>
                <article className="group rounded-[2rem] bg-[#f7f7f2] p-4 font-space-grotesk">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]"><Photo photo={ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
                  <div className="flex items-start justify-between gap-4 p-3 pt-5">
                    <div>
                      <span className="rounded-full bg-[#101010] px-3 py-1 text-xs font-bold text-[#c6ff00]">{type}</span>
                      <h3 className="mt-3 font-bricolage text-3xl font-extrabold text-[#101010]">{n}</h3>
                      <p className="mt-1 text-sm text-[#101010]/65">{d}</p>
                    </div>
                    <span className="shrink-0 rotate-3 rounded-xl bg-[#c6ff00] px-3 py-2 text-center text-xs font-bold text-[#101010]">{res}</span>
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

function Services() {
  const s = [
    ["Brand", "Strategy, naming, identity systems, guidelines.", "bg-[#c6ff00] text-[#101010]"],
    ["Digital", "Websites, Shopify stores, product UI, design systems.", "bg-[#7cc4ff] text-[#101010]"],
    ["Campaigns", "Concepts, art direction, social and OOH.", "bg-[#ff5ac8] text-[#101010]"],
    ["Motion", "Logo animation, explainers and social video.", "bg-[#101010] text-[#f7f7f2]"],
  ];
  return (
    <section id="services" className="bg-[#f7f7f2] pt-20 pb-24 md:pt-28">
      <Reveal className="px-5 md:px-10"><h2 className="font-bricolage text-5xl font-extrabold tracking-[-0.04em] text-[#101010] md:text-7xl">What we do</h2></Reveal>
      <div className="fx-stack mt-10" style={vars({ "--fx-top": "5rem", "--fx-step": "clamp(3rem,6vw,5.5rem)" })}>
        {s.map(([t, d, c], i) => (
          <article key={t} className={`flex flex-col justify-between gap-6 rounded-t-[2.5rem] px-5 pt-5 pb-10 md:min-h-[27rem] md:px-10 md:pt-6 ${c}`} style={vars({ "--i": i })}>
            <h3 className="font-bricolage text-[clamp(4.4rem,18.5vw,20rem)] leading-[0.8] font-extrabold tracking-[-0.075em]">{t}</h3>
            <p className="max-w-xl font-space-grotesk text-xl leading-snug font-medium md:ml-auto md:text-3xl">{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" className="bg-[#f7f7f2] px-5 pb-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-bricolage text-5xl font-extrabold text-[#101010]">The humans</h2></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {([[p.team[0], "Nisha", "Founder & CD"], [p.team[1], "Leela", "Design lead"], [p.team[2], "Dev", "Tech lead"], [p.gallery[2], "Our studio", "Indiranagar"]] as const).map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.06} className="group font-space-grotesk">
              <div className={`relative aspect-square overflow-hidden rounded-[2rem] transition group-hover:rotate-2 ${i === 3 ? "rounded-full" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <p className="mt-3 font-bricolage text-2xl font-extrabold text-[#101010]">{n}</p>
              <p className="text-sm text-[#101010]/60">{r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hi() {
  return (
    <section id="hi" className="bg-[#c6ff00] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-bricolage text-[clamp(3.5rem,8vw,7rem)] leading-[0.9] font-extrabold text-[#101010]">Got a brave idea?</h2>
          <p className="mt-6 font-space-grotesk text-lg text-[#101010]/75">Projects start at ₹4 lakh. We reply to every message within two working days, even if it&apos;s a no.</p>
          <p className="mt-6 font-space-grotesk font-bold text-[#101010]">hello@pixelandpine.studio</p>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-[#101010] p-6 font-space-grotesk md:p-8"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "need", label: "We need", type: "select", options: ["A brand", "A website", "A campaign", "All of it"], required: true, half: true },
            { name: "budget", label: "Budget", type: "select", options: ["₹4 – 8 lakh", "₹8 – 20 lakh", "₹20 lakh +"], required: true, half: true },
            { name: "idea", label: "Tell us the idea", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-sm text-[#f7f7f2]/70"
          inputClassName="rounded-xl border-2 border-[#f7f7f2]/15 bg-[#1b1b1b] px-4 py-3 text-[#f7f7f2] focus:border-[#c6ff00]"
          buttonClassName="w-full rounded-full bg-[#c6ff00] py-4 font-bold text-[#101010] hover:rotate-[-1deg]"
          submitLabel="Send it ✺"
          successClassName="text-[#f7f7f2]"
          successTitle="Yay, got it!"
          successMessage="Nisha will reply personally within two working days."
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["Sprint 0", "Discover", "Workshops, audits and a one-page brief we both sign."],
    ["Sprints 1–2", "Make", "Design and build in weekly demos. No big reveal."],
    ["Sprint 3", "Launch", "QA, launch day and a party, obviously."],
    ["After", "Grow", "Monthly reports, tests and tweaks."],
  ];
  const pips = [[[50, 50]], [[28, 28], [72, 72]], [[26, 26], [50, 50], [74, 74]], [[28, 28], [72, 28], [28, 72], [72, 72]]];
  return (
    <section id="process" className="overflow-clip bg-[#101010] px-5 py-20 font-space-grotesk text-[#f7f7f2] md:px-10 md:py-28">
      <h2 className="font-bricolage text-[clamp(4.4rem,15vw,17rem)] leading-[0.82] font-extrabold tracking-[-0.07em]">How we <span className="inline-block -rotate-3 bg-[#c6ff00] px-[0.1em] text-[#101010]">roll</span></h2>
      <ol className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {s.map(([w, t, d], i) => (
          <li key={t}>
            {/* one die, rolled four times */}
            <div className="fx-turn w-32 md:w-44" style={vars({ "--fx-from": `${-260 - i * 40}deg`, "--fx-to": `${190 + i * 30}deg` })} aria-hidden><svg viewBox="0 0 100 100" className="w-full"><rect x="4" y="4" width="92" height="92" rx="20" fill={["#c6ff00", "#7cc4ff", "#ff5ac8", "#f7f7f2"][i]} />{pips[i].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="9.5" fill="#101010" />)}</svg></div>
            <h3 className="mt-8 font-bricolage text-5xl leading-none font-extrabold tracking-[-0.05em] md:text-6xl">{t}</h3>
            <p className="mt-2 text-lg font-bold text-[#c6ff00]">{w}</p>
            <p className="mt-2 max-w-xs text-lg leading-snug">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7f7f2] px-5 py-24 font-space-grotesk md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-bricolage text-6xl font-extrabold text-[#101010] md:text-8xl">FAQ</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What's your minimum budget?", content: "Projects start at ₹6 lakh for a brand identity and ₹12 lakh for a website. Retainers from ₹2.5 lakh a month." },
              { title: "How long does a website take?", content: "Usually 8 to 12 weeks from kickoff to launch, depending on content and integrations." },
              { title: "Do you work with startups?", content: "Love to. We keep two slots each quarter for early-stage founders, with flexible payment terms." },
            ]}
            itemClassName="mb-3 rounded-2xl border-2 border-[#101010] bg-white"
            buttonClassName="px-6 py-5 font-bricolage text-xl font-bold text-[#101010]"
            panelClassName="px-6 pb-5 text-[#101010]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Cursor({ name, c, className, anim }: { name: string; c: string; className: string; anim: string }) {
  return (
    <span className={`absolute z-20 max-md:scale-75 ${className}`} aria-hidden>
      <span className={`block ${anim}`}>
        <svg viewBox="0 0 24 24" className="size-8 drop-shadow-lg"><path d="M3 2L21 12L12.5 13.6L9 22Z" fill={c} stroke="#101010" strokeWidth="1.4" /></svg>
        <span className="ml-5 inline-block rounded-md px-3 py-1 font-space-grotesk text-lg font-bold text-[#101010]" style={{ background: c }}>{name}</span>
      </span>
    </span>
  );
}

function Footer() {
  return (
    <footer className="bg-[#101010] px-5 py-10 font-space-grotesk text-sm text-[#f7f7f2]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-bricolage text-2xl font-extrabold text-[#f7f7f2]">pixel<span className="text-[#c6ff00]">&amp;</span>pine</p>
        <p>Indiranagar, Bengaluru</p>
        <p>© 2026 · made with too much chai</p>
      </div>
    </footer>
  );
}

export default function Professional08() {
  return (
    <div className="bg-[#101010]">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Work />
        <Services />
        <Team />
        <Process />
        <Faq />
        <Hi />
      </main>
      <Footer />
    </div>
  );
}
