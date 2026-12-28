import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Nritya Dance Academy — "Dance Motion": black, hot magenta, motion-blur ghost type, skewed cards. Syne + Outfit. */

const p = getPhotos("academy-04");
const links = [
  { label: "Styles", href: "#styles" },
  { label: "Timetable", href: "#timetable" },
  { label: "Showcase", href: "#showcase" },
  { label: "Trial", href: "#trial" },
];

const styles = [
  [p.gallery[4], "Bharatanatyam", "Classical", "Adavus to full margam with live nattuvangam."],
  [p.gallery[3], "Contemporary", "Expressive", "Floor work, release technique and choreography labs."],
  [p.s.dance, "Hip-hop", "Street", "Grooves, popping and freestyle cyphers every Friday."],
  [p.gallery[5], "Ballet", "Foundations", "RAD-based grades for ages 5 and up."],
] as const;

const timetable: Record<string, [string, string, string][]> = {
  Weekdays: [["6:30 – 7:30 am", "Contemporary (adults)", "Studio A"], ["4:00 – 5:00 pm", "Ballet Grade 1–2", "Studio B"], ["5:30 – 7:00 pm", "Bharatanatyam (intermediate)", "Studio A"], ["7:30 – 9:00 pm", "Hip-hop open level", "Studio C"]],
  Saturday: [["9:00 – 10:30 am", "Bharatanatyam (beginners)", "Studio A"], ["11:00 am – 12:30 pm", "Kids' hip-hop (7–12)", "Studio C"], ["4:00 – 6:00 pm", "Contemporary choreography lab", "Studio B"]],
  Sunday: [["10:00 am – 1:00 pm", "Showcase rehearsals", "Main stage"], ["5:00 – 6:30 pm", "Freestyle cypher", "Studio C"]],
};

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 font-outfit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="font-syne text-2xl font-extrabold text-[#f7f1f5]">NRITYA<span className="text-[#ff2d87]">●</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full bg-[#0d0a0f]/70 p-1 text-sm backdrop-blur md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[#f7f1f5]/80 hover:bg-[#ff2d87] hover:text-white">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f7f1f5]" panelClassName="bg-[#ff2d87] text-[#0d0a0f]" linkClassName="font-syne text-6xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-[#0d0a0f]">
      <Photo photo={p.gallery[2]} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0d0a0f] via-[#0d0a0f]/35 to-[#0d0a0f]/20" />
      {/* follow spots */}
      {[["12%", "#ff2d87", "7s", "14deg"], ["48%", "#ffe14d", "9s", "18deg"], ["82%", "#3df0ff", "8s", "16deg"]].map(([x, c, t, d]) => <span key={x} className="fx-sway absolute -top-10 -z-10 h-[120%] w-[26vw] -translate-x-1/2 mix-blend-screen [clip-path:polygon(47%_0,53%_0,100%_100%,0_100%)]" style={{ ...vars({ "--fx-t": t, "--fx-deg": d }), left: x, background: `linear-gradient(${c}cc, ${c}22 75%, transparent)` }} aria-hidden />)}
      {/* the headline cannot keep still */}
      <h1 className="px-3 font-syne text-[15.4vw] leading-[0.76] font-extrabold tracking-[-0.06em] text-[#f7f1f5] uppercase md:px-8"><Dance text="Move" />{" "}<Dance text="loud." from={2} className="text-right text-[#ff2d87] italic" /></h1>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-6 bg-[#ff2d87] px-5 py-6 pb-24 text-[#0d0a0f] md:px-10 md:pb-6">
        <p className="max-w-2xl font-outfit text-xl leading-snug font-medium md:text-2xl">Bharatanatyam, contemporary, hip-hop and ballet for ages 5 to 55, in three sprung-floor studios in Indiranagar.</p>
        <a href="#trial" className="-skew-x-6 bg-[#0d0a0f] px-8 py-5 font-syne text-lg font-bold text-white hover:bg-white hover:text-[#0d0a0f]">Book a ₹0 trial class</a>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="border-y border-[#ff2d87]/40 bg-[#0d0a0f] py-5">
      <Marquee speed={30}>
        {["Bharatanatyam", "Contemporary", "Hip-hop", "Ballet", "Bollywood", "Freestyle"].map((t) => (
          <span key={t} className="mx-8 font-syne text-5xl font-extrabold text-transparent uppercase italic [-webkit-text-stroke:1px_#ff2d87]">{t}</span>
        ))}
      </Marquee>
    </div>
  );
}

function Styles() {
  return (
    <section id="styles" className="overflow-hidden bg-[#0d0a0f] py-20 text-[#f7f1f5] md:py-28">
      <h2 className="px-5 font-syne text-[clamp(2.5rem,8.4vw,9.4rem)] leading-[0.86] font-extrabold tracking-[-0.06em] uppercase md:px-10">Pick your style</h2>
      <div className="fx-panels mt-12 h-[150vh] flex-col gap-1.5 [--fx-open:1.5] md:h-[44rem] md:-skew-x-6 md:scale-x-[1.09] md:flex-row md:[--fx-open:2.6]">
        {styles.map(([ph, t, tag, d]) => (
          <article key={t} tabIndex={0} className="group relative min-h-0 overflow-hidden outline-none">
            <Photo photo={ph} sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-1000 md:skew-x-6 md:scale-125" frameClassName="absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a0f] via-transparent to-transparent" />
            <span className="fx-shut absolute bottom-10 left-1/2 hidden rotate-180 font-syne text-[2.6vw] leading-none font-extrabold tracking-[-0.05em] [writing-mode:vertical-rl] md:block" aria-hidden>{t}</span>
            <div className="absolute inset-x-0 bottom-0 p-5 font-outfit md:skew-x-6 md:pr-10 md:pb-10 md:pl-24">
              <h3 className="fx-open font-syne text-[7.4vw] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap md:text-[2.9vw]">{t}</h3>
              <p className="fx-open mt-2 text-lg text-[#ff7db6]">{tag}</p>
              <p className="fx-open mt-2 w-[min(24rem,80vw)] text-xl leading-snug">{d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Timetable() {
  return (
    <section id="timetable" className="bg-[#f7f1f5] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-5xl">
        <Reveal><h2 className="font-syne text-[9vw] font-extrabold text-[#0d0a0f] uppercase md:text-7xl">Timetable</h2></Reveal>
        <Tabs
          listClassName="mt-8 flex gap-2 font-outfit"
          tabClassName="-skew-x-6 px-5 py-2.5 text-sm font-semibold text-[#0d0a0f]/70"
          activeClassName="text-white!"
          indicatorClassName="-skew-x-6 bg-[#ff2d87]"
          panelClassName="mt-8"
          tabs={Object.entries(timetable).map(([label, rows]) => ({
            label,
            content: (
              <ul className="divide-y divide-[#0d0a0f]/10 border-y-2 border-[#0d0a0f] font-outfit">
                {rows.map(([t, c, s]) => (
                  <li key={t + c} className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[12rem_1fr_auto] sm:items-center">
                    <span className="font-syne font-bold text-[#ff2d87]">{t}</span>
                    <span className="text-lg font-semibold text-[#0d0a0f]">{c}</span>
                    <span className="text-sm text-[#0d0a0f]/55">{s}</span>
                  </li>
                ))}
              </ul>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="bg-[#0d0a0f] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1.4fr_1fr]">
        <Reveal variant="clip" className="relative aspect-[16/10] overflow-hidden"><Photo photo={p.gallery[1]} sizes="(min-width:768px) 55vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div className="flex flex-col justify-between gap-6">
          <Reveal>
            <p className="font-outfit text-sm font-semibold tracking-widest text-[#ff2d87] uppercase">Annual showcase · 14 Dec</p>
            <h2 className="mt-3 font-syne text-4xl font-extrabold text-[#f7f1f5] uppercase">“Pulse” — 220 dancers, one night.</h2>
            <p className="mt-4 font-outfit text-[#f7f1f5]/65">Every student who completes a term performs at Chowdiah Memorial Hall. Tickets open in November.</p>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[16/10] overflow-hidden"><Photo photo={p.gallery[0]} sizes="(min-width:768px) 35vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Trial() {
  return (
    <section id="trial" className="bg-[#ff2d87] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-syne text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold text-[#0d0a0f] uppercase">First class free.</h2>
          <p className="mt-5 font-outfit text-lg text-[#0d0a0f]/80">Wear something you can move in. Bring water. Leave your nerves at the door.</p>
        </Reveal>
        <ContactForm
          className="bg-[#0d0a0f] p-6 font-outfit md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "style", label: "Style", type: "select", options: styles.map((s) => s[1]), required: true, half: true },
            { name: "age", label: "Age group", type: "select", options: ["5–8", "9–14", "15–18", "Adult"], required: true, half: true },
            { name: "day", label: "Preferred day", type: "select", options: ["Weekday", "Saturday", "Sunday"] },
          ]}
          labelClassName="text-sm text-[#f7f1f5]/70"
          inputClassName="border-b-2 border-[#f7f1f5]/20 bg-transparent px-1 py-2.5 text-[#f7f1f5] focus:border-[#ff2d87]"
          buttonClassName="w-full -skew-x-6 bg-[#ff2d87] py-4 font-syne text-lg font-bold text-white hover:bg-[#f7f1f5] hover:text-[#0d0a0f]"
          submitLabel="Book my trial"
          successClassName="text-[#f7f1f5]"
          successTitle="See you on the floor 💃"
          successMessage="We'll WhatsApp your trial slot within a few hours."
        />
      </div>
    </section>
  );
}

function Levels() {
  const l: [string, string, string, [number, number, number][], string][] = [
    ["Level 1", "Groove", "Basic footwork, rhythm and counting to the beat.", [[80, 200, -8], [130, 200, 8], [80, 110, -8], [130, 110, 8]], "M80 172V140M130 172V140"],
    ["Level 2", "Flow", "Combinations, turns and your first full routine.", [[50, 210, -10], [95, 175, 40], [150, 150, 70], [185, 95, 10], [140, 55, -60]], "M64 190L82 182M116 164L132 158M168 138Q184 128 186 118M176 72Q168 60 158 56"],
    ["Level 3", "Stage", "Choreography, expression and performance practice.", [[45, 215, -10], [95, 215, 10], [45, 130, -30], [120, 105, 100], [185, 140, 170], [170, 215, 200], [110, 45, 0]], "M44 188V156M66 118Q84 100 98 100M142 112Q168 116 178 124M184 166V190M118 82V68"],
    ["Level 4", "Company", "Audition-only. Competitions and the annual showcase.", [[35, 220, -10], [80, 225, 10], [30, 145, -40], [70, 85, 30], [130, 55, 90], [185, 85, 150], [195, 155, 190], [150, 210, 230], [110, 140, 0], [140, 140, 0]], "M34 196V170M38 122Q46 100 56 94M88 68Q104 56 112 54M150 58Q170 64 178 72M192 108V130M190 178Q180 198 168 204M136 194Q122 180 114 168"],
  ];
  return (
    <section id="levels" className="overflow-hidden bg-[#ffe14d] px-5 py-20 font-outfit text-[#0d0a0f] md:px-10 md:py-28">
      <h2 className="font-syne text-[clamp(3.2rem,12vw,14rem)] leading-[0.8] font-extrabold tracking-[-0.065em] uppercase">Level up</h2>
      {/* the steps get harder as you go */}
      <ol className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {l.map(([n, t, d, feet, path]) => (
          <li key={n}>
            <svg viewBox="0 0 230 260" className="w-full max-w-sm" aria-hidden>
              <path d={path} fill="none" stroke="#ff2d87" strokeWidth="4" strokeLinecap="round" className="fx-dash" style={vars({ "--fx-dash": "7 8" })} />
              {feet.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><g className="animate-[tread_3.6s_ease-in-out_infinite]" style={{ ...vars({}), animationDelay: `${i * 0.3}s` }}><path d="M-10 -14C-12 -28 12 -30 11 -14C10 -4 7 0 7 6H-7C-7 0 -9 -4 -10 -14Z" fill="#0d0a0f" /><path d="M-7 11H7V18C7 26 -7 26 -7 18Z" fill="#0d0a0f" /></g></g>)}
            </svg>
            <h3 className="mt-4 font-syne text-4xl leading-none font-extrabold tracking-[-0.06em] uppercase sm:text-[2.6vw]">{t}</h3>
            <p className="mt-3 text-lg font-bold">{n}</p>
            <p className="max-w-xs text-lg leading-snug">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#0d0a0f] px-5 py-24 font-outfit text-[#f7f1f5] md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-syne text-5xl font-extrabold uppercase md:text-7xl">FAQ</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "I've never danced. Where do I start?", content: "Book a free trial in any Level 1 class. Your instructor will suggest the right style and batch after." },
              { title: "What should I wear?", content: "Comfortable clothes you can move in. Sneakers for hip-hop, bare feet for contemporary and Kathak." },
              { title: "Can I switch styles?", content: "Yes. Your monthly pass works across styles at the same level." },
            ]}
            itemClassName="mb-3 border-l-4 border-[#ff2d87] bg-white/5"
            buttonClassName="px-5 py-4 font-syne font-bold uppercase"
            panelClassName="px-5 pb-5 text-[#f7f1f5]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Dance({ text, from = 0, className = "" }: { text: string; from?: number; className?: string }) {
  return <span className={`block whitespace-nowrap ${className}`}><span className="sr-only">{text}</span><span aria-hidden>{text.split("").map((c, i) => <span key={i} className={`inline-block origin-bottom ${(i + from) % 2 ? "animate-[groove-a_1.1s_ease-in-out_infinite]" : "animate-[groove-b_1.1s_ease-in-out_infinite]"}`} style={{ animationDelay: `${-(i + from) * 0.14}s` }}>{c}</span>)}</span></span>;
}

function Footer() {
  return (
    <footer className="bg-[#0d0a0f] px-5 py-10 font-outfit text-sm text-[#f7f1f5]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-syne text-xl font-extrabold text-[#f7f1f5]">NRITYA<span className="text-[#ff2d87]">●</span> Dance Academy</p>
        <p>100 Ft Road, Indiranagar, Bengaluru</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy04() {
  return (
    <div className="bg-[#0d0a0f]">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Styles />
        <Timetable />
        <Showcase />
        <Levels />
        <Faq />
        <Trial />
      </main>
      <Footer />
    </div>
  );
}
