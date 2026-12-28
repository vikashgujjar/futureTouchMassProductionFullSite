import { Clock, Flame, MapPin } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Ember & Oak — "Wood-fire Dark": charcoal, ember orange glow, DM Serif Display + Inter Tight, smoky parallax. */

const p = getPhotos("restaurant-01");
const links = [
  { label: "The Fire", href: "#fire" },
  { label: "Menu", href: "#menu" },
  { label: "Room", href: "#room" },
  { label: "Reserve", href: "#reserve" },
];

const menu = [
  { sec: "From the embers", items: [["Coal-roasted beetroot, whipped feta, burnt honey", "₹540"], ["Oak-smoked burrata, charred peach, basil oil", "₹690"], ["Ember-baked sourdough, cultured butter", "₹260"]] },
  { sec: "Over the oak", items: [["Dry-aged ribeye 350g, bone-marrow jus", "₹2,450"], ["Whole grilled seabass, salsa verde", "₹1,680"], ["Smoked lamb shoulder, pomegranate, flatbread", "₹1,890"]] },
  { sec: "To finish", items: [["Fire-toasted marshmallow tart", "₹480"], ["Smoked chocolate, sea salt, crème fraîche", "₹520"]] },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-inter-tight">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-dm-serif text-2xl text-[#f3ebe1]">
          <Flame className="size-6 text-[#e8743b]" aria-hidden /> Ember <span className="text-[#e8743b]">&amp;</span> Oak
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-9 text-sm text-[#f3ebe1]/80 md:flex">
          {links.slice(0, 3).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#e8743b]">{l.label}</a>
          ))}
          <a href="#reserve" className="rounded-full bg-[#e8743b] px-6 py-2.5 font-semibold text-[#141110] shadow-[0_0_30px_rgba(232,116,59,0.45)] hover:bg-[#f3ebe1]">Book a table</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#f3ebe1]" panelClassName="bg-[#141110] text-[#f3ebe1]" linkClassName="font-dm-serif text-3xl hover:text-[#e8743b]" />
      </div>
    </header>
  );
}

function Hero() {
  const tongues = [
    ["M60 300C10 220 70 170 60 90 130 150 150 220 120 300Z", 90, 2.1],
    ["M150 300C90 200 190 150 170 30 270 130 290 220 230 300Z", 190, 2.6],
    ["M270 300C220 210 300 170 300 70 380 160 390 230 340 300Z", 300, 1.9],
    ["M370 300C320 230 400 190 390 120 460 180 470 250 430 300Z", 400, 2.4],
  ] as const;
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#141110]">
      <Photo photo={p.hero} priority sizes="100vw" className="object-cover opacity-35" frameClassName="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(232,116,59,0.6),transparent_70%),linear-gradient(to_top,#141110_4%,transparent_60%,#141110cc)]" />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pt-28 pb-64 text-center md:pb-72">
        <p className="font-inter-tight text-xs tracking-[0.4em] text-[#f4a06f] uppercase">Live fire · Bandra West, Mumbai</p>
        <h1 className="mt-6 font-dm-serif text-[clamp(3.2rem,10.5vw,10.5rem)] leading-[0.86] text-[#f3ebe1]">
          Cooked slow over{" "}
          <em className="block animate-[glow-in_2.4s_ease-out_both] bg-[linear-gradient(to_top,#ffd27a,#e8743b_55%,#a83a14)] bg-clip-text pb-[0.14em] text-transparent drop-shadow-[0_0_40px_rgba(232,116,59,0.6)]">seasoned oak.</em>
        </h1>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 font-inter-tight text-sm text-[#f3ebe1]/85">
          <a href="#menu" className="rounded-full bg-[#e8743b] px-7 py-3.5 font-semibold text-[#141110] hover:bg-[#f3ebe1]">See tonight&apos;s menu</a>
          <span className="flex items-center gap-2"><Clock className="size-4" aria-hidden /> Dinner 7pm – 12:30am, closed Mon</span>
        </div>
      </div>
      {/* the hearth, burning along the bottom of the screen */}
      <svg viewBox="0 0 1600 340" preserveAspectRatio="xMidYMax slice" className="pointer-events-none absolute inset-x-0 bottom-0 h-64 w-full md:h-80" aria-hidden>
        <defs>
          <linearGradient id="r1-fl" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ffd98a" />
            <stop offset="0.45" stopColor="#f0803c" />
            <stop offset="1" stopColor="#b32d0c" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[-40, 330, 570, 810, 1180].map((x, k) => (
          <g key={x} transform={`translate(${x - 60} ${k % 2 ? -60 : -95}) scale(1.4 1.3)`} style={{ mixBlendMode: "screen" }}>
            {tongues.map(([d, ox, t], i) => (
              <path key={i} d={d} fill="url(#r1-fl)" opacity={i % 2 ? 0.85 : 0.6} className="animate-[flame_2s_ease-in-out_infinite_alternate]" style={{ transformOrigin: `${ox}px 300px`, animationDuration: `${t + k * 0.13}s`, animationDelay: `-${i * 0.7 + k * 0.4}s` }} />
            ))}
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={`rotate(${i % 2 ? 3 : -2.5} ${i * 290 + 80} 310)`}>
            <rect x={i * 290 - 50} y={284} width="320" height="46" rx="23" fill="#241711" />
            <rect x={i * 290 - 20} y={288} width="240" height="5" rx="2" fill="#f0803c" className="fx-blink" style={{ animationDuration: "3.4s", animationDelay: `-${i * 0.6}s` }} />
            <circle cx={i * 290 + 247} cy={307} r="22" fill="#6d4226" />
            <circle cx={i * 290 + 247} cy={307} r="13" fill="none" stroke="#3c2314" strokeWidth="3" />
          </g>
        ))}
      </svg>
      {[8, 17, 26, 38, 47, 55, 64, 73, 82, 91].map((x, i) => (
        <span key={x} className="pointer-events-none absolute bottom-24 size-1.5 animate-[ember_6s_linear_infinite] rounded-full bg-[#ffb15e] shadow-[0_0_10px_3px_#e8743b]" style={{ left: `${x}%`, animationDuration: `${4 + (i % 4) * 1.1}s`, animationDelay: `-${i * 0.9}s` }} aria-hidden />
      ))}
    </section>
  );
}

function Fire() {
  const facts = [
    ["14 hrs", "our lamb shoulder spends over smouldering oak"],
    ["800°C", "the heart of the hearth at full service"],
    ["0 gas", "everything is cooked on wood and charcoal"],
  ];
  return (
    <section id="fire" className="bg-[#141110] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <ScrollZoom className="absolute inset-0">
            <Photo photo={p.s.chef} sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </ScrollZoom>
        </Reveal>
        <div>
          <Reveal>
            <h2 className="font-dm-serif text-5xl leading-tight text-[#f3ebe1] md:text-6xl">The hearth is the whole kitchen.</h2>
            <p className="mt-6 max-w-lg font-inter-tight leading-relaxed text-[#f3ebe1]/65">
              Chef Kabir Mehta built a six-metre hearth from reclaimed brick and fed it oak, mango wood and coconut husk. Every plate here meets the fire — some for seconds, some overnight.
            </p>
          </Reveal>
          <Stagger className="mt-12 divide-y divide-[#f3ebe1]/10 border-y border-[#f3ebe1]/10">
            {facts.map(([n, t]) => (
              <StaggerItem key={n} className="flex items-baseline gap-6 py-5">
                <span className="w-28 shrink-0 font-dm-serif text-4xl text-[#e8743b]">{n}</span>
                <span className="font-inter-tight text-[#f3ebe1]/70">{t}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="relative bg-[#1c1714] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="font-inter-tight text-xs tracking-[0.4em] text-[#e8743b] uppercase">Tonight</p>
          <h2 className="mt-3 font-dm-serif text-5xl text-[#f3ebe1] md:text-7xl">The menu</h2>
        </Reveal>
        <div className="mt-16 grid gap-14 md:grid-cols-[1fr_1px_1fr]">
          <div className="space-y-14">
            {menu.slice(0, 2).map((m) => <Course key={m.sec} {...m} />)}
          </div>
          <div className="hidden bg-[#f3ebe1]/10 md:block" />
          <div className="space-y-10">
            <Course {...menu[2]} />
            <Reveal variant="scale" className="relative aspect-square overflow-hidden rounded-full border-4 border-[#e8743b]/40 shadow-[0_0_80px_rgba(232,116,59,0.25)]">
              <Photo photo={p.gallery[1]} sizes="(min-width:768px) 40vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Course({ sec, items }: { sec: string; items: string[][] }) {
  return (
    <Reveal>
      <h3 className="font-inter-tight text-xs tracking-[0.35em] text-[#e8743b] uppercase">{sec}</h3>
      <ul className="mt-5 space-y-5">
        {items.map(([d, pr]) => (
          <li key={d} className="flex items-baseline gap-3 font-inter-tight text-[#f3ebe1]">
            <span>{d}</span>
            <span className="flex-1 border-b border-dotted border-[#f3ebe1]/25" aria-hidden />
            <span className="font-dm-serif text-lg text-[#e8743b]">{pr}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function Room() {
  return (
    <section id="room" className="bg-[#141110] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3 md:grid-rows-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden md:col-span-2 md:row-span-2 md:aspect-auto">
          <Photo photo={p.s.interior} sizes="(min-width:768px) 66vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141110] p-8">
            <p className="font-dm-serif text-3xl text-[#f3ebe1]">48 seats. One fire.</p>
          </div>
        </Reveal>
        <Reveal variant="clip" delay={0.1} className="relative aspect-[4/3] overflow-hidden">
          <Photo photo={p.s.drinks} sizes="(min-width:768px) 33vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <p className="absolute bottom-4 left-4 rounded-full bg-[#141110]/80 px-4 py-1.5 font-inter-tight text-xs text-[#f3ebe1]">Smoked old fashioned</p>
        </Reveal>
        <Reveal variant="clip" delay={0.2} className="relative aspect-[4/3] overflow-hidden">
          <Photo photo={p.s.mains} sizes="(min-width:768px) 33vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <p className="absolute bottom-4 left-4 rounded-full bg-[#141110]/80 px-4 py-1.5 font-inter-tight text-xs text-[#f3ebe1]">Jus, finished at the pass</p>
        </Reveal>
      </div>
    </section>
  );
}

function Reserve() {
  return (
    <section id="reserve" className="relative isolate overflow-hidden bg-[#141110] px-5 py-24 md:px-10 md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_80%,rgba(232,116,59,0.25),transparent_50%)]" />
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-dm-serif text-5xl text-[#f3ebe1] md:text-6xl">Pull up a chair by the fire.</h2>
          <ul className="mt-8 space-y-4 font-inter-tight text-[#f3ebe1]/70">
            <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-[#e8743b]" aria-hidden /> 22 Chapel Road, Bandra West, Mumbai 400050</li>
            <li className="flex gap-3"><Clock className="size-5 shrink-0 text-[#e8743b]" aria-hidden /> Tue – Sun · 7pm – 12:30am · Last order 11:30pm</li>
            <li className="flex gap-3"><Flame className="size-5 shrink-0 text-[#e8743b]" aria-hidden /> Hearth-side counter seats are released at 4pm daily</li>
          </ul>
        </Reveal>
        <ContactForm
          className="rounded-sm border border-[#f3ebe1]/10 bg-[#1c1714] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Time", type: "time", required: true, half: true },
            { name: "guests", label: "Guests", type: "select", options: ["2", "3", "4", "5", "6", "7–10 (call us)"], required: true },
            { name: "notes", label: "Allergies or occasion", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-xs text-[#f3ebe1]/60"
          inputClassName="rounded-sm border border-[#f3ebe1]/15 bg-[#141110] px-4 py-3 text-[#f3ebe1] focus:border-[#e8743b]"
          buttonClassName="w-full rounded-full bg-[#e8743b] py-4 font-semibold text-[#141110] hover:bg-[#f3ebe1]"
          submitLabel="Request table"
          successClassName="text-[#f3ebe1]"
          successTitle="Table requested"
          successMessage="We'll confirm by SMS within the hour."
        />
      </div>
    </section>
  );
}

function Woods() {
  const w = [
    ["Oak", "Long, steady heat for the 14-hour brisket and lamb shoulder.", "#b98552", "#7c4d2a", 6, "Steady"],
    ["Mango wood", "Sweet, mellow smoke that suits fish and vegetables.", "#d9a05f", "#9a5b2c", 4, "Mellow"],
    ["Coconut husk", "Fierce, fast flame for flatbreads and charred greens.", "#8a5a38", "#4d2c18", 9, "Fierce"],
  ] as const;
  return (
    <section id="woods" className="overflow-clip bg-[#1c1714] px-5 py-24 font-inter-tight md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-dm-serif text-5xl leading-tight text-[#f3ebe1] md:text-8xl">Three woods, <em className="text-[#e8743b]">one fire</em></h2>
          <p className="text-xs tracking-[0.35em] text-[#e8743b] uppercase">What we burn</p>
        </div>
        <div className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8">
          {w.map(([t, d, c, r, heat, word], i) => (
            <div key={t} className={i === 1 ? "md:mt-16" : ""}>
              {/* the cut end of a log */}
              <div className="relative mx-auto aspect-square max-w-sm">
                <svg viewBox="0 0 300 300" className="fx-turn size-full" style={vars({ "--fx-from": `${-40 + i * 20}deg`, "--fx-to": `${50 - i * 30}deg` })} aria-hidden>
                  <path d="M150 6c44-4 86 20 112 54s36 78 24 118-44 80-84 102-92 14-130-12S10 196 8 152 28 64 62 34 116 8 150 6Z" fill={r} />
                  <path d="M150 20c40-3 76 18 100 48s32 68 22 104-40 70-76 90-80 12-114-10S24 194 22 154 40 74 70 46s50-24 80-26Z" fill={c} />
                  {[112, 97, 84, 70, 58, 45, 33, 22, 12].map((q, k) => (
                    <ellipse key={q} cx={148 + (k % 3) * 2} cy={150 + (k % 2) * 3} rx={q} ry={q * 0.95} fill="none" stroke={r} strokeOpacity="0.65" strokeWidth={k % 3 ? 1.6 : 3} />
                  ))}
                  <path d="M150 150 210 60M150 150l-96 54M150 150l70 92" stroke={r} strokeWidth="2.5" strokeOpacity="0.8" />
                </svg>
                <span className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full bg-[#141110] px-5 py-2 font-dm-serif text-2xl whitespace-nowrap text-[#f3ebe1]">{t}</span>
              </div>
              <div className="mt-8 flex items-end gap-1.5" role="img" aria-label={`Flame: ${word.toLowerCase()}`}>
                {Array.from({ length: 10 }, (_, k) => (
                  <span key={k} className="flex-1 rounded-t-full" style={{ height: `${10 + k * 3}px`, background: k < heat ? "#e8743b" : "#f3ebe11a" }} />
                ))}
                <span className="ml-3 text-sm font-semibold text-[#e8743b]">{word}</span>
              </div>
              <p className="mt-5 text-lg text-[#f3ebe1]/80">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const q = [
    ["The smoked pork belly with burnt honey is the best thing I've eaten this year.", "Ritika · guest", "Table 4"],
    ["Sit at the counter and watch the fire. It's dinner and theatre.", "Dev · guest", "Counter 2"],
    ["Proper wood-fire cooking, no shortcuts. The bread alone is worth the trip.", "Ankur · guest", "Table 11"],
  ];
  return (
    <section id="reviews" className="overflow-hidden bg-[#141110] py-24 font-inter-tight md:py-32">
      <h2 className="px-5 text-center font-dm-serif text-5xl leading-tight text-[#f3ebe1] md:text-7xl">Fresh off the pass</h2>
      {/* order tickets on the kitchen rail */}
      <div className="relative mt-14">
        <div className="h-5 bg-[linear-gradient(#e9e4dc,#8d877e_60%,#5d5851)] shadow-[0_10px_20px_#000]" aria-hidden />
        <div className="mx-auto grid max-w-6xl gap-10 px-8 md:grid-cols-3">
          {q.map(([t, n, tb], i) => (
            <figure key={n} className="fx-sway relative -mt-2 origin-top bg-[#f3ebe1] px-6 pt-8 pb-10 text-[#1c1714] shadow-2xl [clip-path:polygon(0_0,100%_0,100%_96%,92%_100%,84%_96%,76%_100%,68%_96%,60%_100%,52%_96%,44%_100%,36%_96%,28%_100%,20%_96%,12%_100%,4%_96%,0_100%)]" style={vars({ "--fx-deg": `${1 + i * 0.4}deg`, "--fx-t": `${3.4 + i * 0.7}s`, "--fx-o": "50% 0%" })}>
              <div className="flex justify-between border-b-2 border-dashed border-[#1c1714]/40 pb-3 text-xs font-bold tracking-widest uppercase"><span>{tb}</span><span className="text-[#b3471a]">Served</span></div>
              <blockquote className="mt-5 font-dm-serif text-2xl leading-snug">&ldquo;{t}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm font-semibold">{n}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#f3ebe1]/10 bg-[#0c0a09] px-5 py-10 font-inter-tight text-sm text-[#f3ebe1]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-dm-serif text-xl text-[#f3ebe1]">Ember &amp; Oak</p>
        <a href="tel:+912226401122" className="hover:text-[#e8743b]">+91 22 2640 1122</a>
        <p>© 2026 Ember &amp; Oak Hospitality</p>
      </div>
    </footer>
  );
}

export default function Restaurant01() {
  return (
    <div className="bg-[#141110]">
      <Header />
      <main>
        <Hero />
        <Fire />
        <Menu />
        <Room />
        <Woods />
        <Reviews />
        <Reserve />
      </main>
      <Footer />
    </div>
  );
}
