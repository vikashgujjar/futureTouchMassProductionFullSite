import { Crown } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Masala Darbar — "Royal Indian": deep teal, antique gold, jali arches, Cormorant Garamond + Mulish. */

const p = getPhotos("restaurant-02");
const links = [
  { label: "Darbar", href: "#darbar" },
  { label: "Menu", href: "#menu" },
  { label: "Thali", href: "#thali" },
  { label: "Reserve", href: "#reserve" },
];

const courses: Record<string, [string, string, string][]> = {
  Shuruaat: [
    ["Galouti kebab", "Lucknowi minced lamb, ulte tawe ka paratha", "₹695"],
    ["Paneer tikka Darbari", "saffron marinade, smoked in clay", "₹545"],
    ["Dahi ke kebab", "hung curd, rose petal, mint", "₹495"],
  ],
  "Shahi mains": [
    ["Nalli nihari", "slow-braised shank, eight-hour gravy", "₹1,195"],
    ["Murgh makhani", "our family recipe since 1987", "₹845"],
    ["Dal Darbar", "black lentils simmered overnight on coal", "₹595"],
  ],
  Meetha: [
    ["Shahi tukda", "saffron rabdi, silver leaf", "₹445"],
    ["Gulab-e-gulkand kulfi", "rose, betel, pistachio", "₹395"],
  ],
};

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#d6aa55]/30 bg-[#0e2f33]/95 font-mulish backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <nav aria-label="Primary" className="hidden gap-8 text-xs tracking-[0.25em] text-[#f7efe0]/80 uppercase md:flex">
          {links.slice(0, 2).map((l) => <a key={l.href} href={l.href} className="hover:text-[#d6aa55]">{l.label}</a>)}
        </nav>
        <a href="#top" className="text-center font-cormorant text-[#f7efe0]">
          <Crown className="mx-auto size-5 text-[#d6aa55]" aria-hidden />
          <span className="block text-2xl tracking-[0.2em]">MASALA DARBAR</span>
        </a>
        <nav aria-label="Secondary" className="hidden gap-8 text-xs tracking-[0.25em] text-[#f7efe0]/80 uppercase md:flex">
          {links.slice(2).map((l) => <a key={l.href} href={l.href} className="hover:text-[#d6aa55]">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#d6aa55]" panelClassName="bg-[#0e2f33] text-[#f7efe0]" linkClassName="font-cormorant text-5xl hover:text-[#d6aa55]" />
      </div>
    </header>
  );
}

function Hero() {
  const arch = "M410 900V470C410 400 430 372 470 352 470 300 500 262 548 244 556 196 598 160 650 150 676 112 706 92 720 60 734 92 764 112 790 150 842 160 884 196 892 244 940 262 970 300 970 352 1010 372 1030 400 1030 470V900Z";
  return (
    <section id="top" className="relative isolate min-h-[92svh] overflow-hidden bg-[#0e2f33]">
      <Photo photo={p.s.interior} priority sizes="100vw" className="animate-[step-in_3.5s_cubic-bezier(0.16,1,0.3,1)_both] object-cover" frameClassName="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0a2225_10%,#0a2225cc_45%,transparent_80%)]" />
      {/* carved jali wall with a cusped arch cut through it */}
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 -z-10 size-full" aria-hidden>
        <defs>
          <pattern id="r2-jali" width="60" height="60" patternUnits="userSpaceOnUse">
            <rect width="60" height="60" fill="#fff" />
            <path d="M30 6 37 23 54 30 37 37 30 54 23 37 6 30 23 23Z" fill="#000" />
            <path d="M0-9 9 0 0 9-9 0ZM60-9l9 9-9 9-9-9ZM0 51l9 9-9 9-9-9ZM60 51l9 9-9 9-9-9Z" fill="#000" />
          </pattern>
          <mask id="r2-m">
            <rect width="1440" height="900" fill="#fff" />
            <rect x="30" y="120" width="300" height="780" fill="url(#r2-jali)" />
            <rect x="1110" y="120" width="300" height="780" fill="url(#r2-jali)" />
            <path d={arch} fill="#000" />
          </mask>
        </defs>
        <path d="M30 120H330V900H30ZM1110 120H1410V900H1110Z" fill="#e2ab52" opacity="0.75" /><rect width="1440" height="900" fill="#0e2f33" mask="url(#r2-m)" />
        <path d={arch} fill="none" stroke="#d6aa55" strokeWidth="5" pathLength={1} className="fx-draw-in" />
        <path d={arch} fill="none" stroke="#d6aa55" strokeWidth="1.5" transform="translate(-34 -26) scale(1.047)" opacity="0.8" />
        <path d="M30 120H330V900M30 120V900M1110 900V120H1410V900" fill="none" stroke="#d6aa55" strokeWidth="2.5" />
        {[[370, 190], [1070, 190]].map(([x, y], i) => (
          <g key={x} className="fx-sway" style={{ ...vars({ "--fx-deg": "2.5deg", "--fx-t": `${4 + i}s` }), transformOrigin: `${x}px 0px` }}>
            <path d={`M${x} 0V${y}`} stroke="#d6aa55" strokeWidth="1.5" />
            <circle cx={x} cy={y + 34} r="60" fill="#d6aa55" opacity="0.16" />
            <path d={`M${x} ${y}l20 18-8 34h-24l-8-34Z`} fill="#ffe3a0" stroke="#d6aa55" strokeWidth="3" />
          </g>
        ))}
      </svg>
      <div className="mx-auto flex min-h-[92svh] max-w-[34rem] flex-col items-center justify-end px-5 pt-72 pb-24 text-center">
        <p className="max-w-64 font-mulish text-xs leading-6 tracking-[0.2em] text-[#f0cd86] uppercase">Since 1987 · Connaught Place, New Delhi</p>
        <h1 className="mt-4 font-cormorant text-[clamp(3rem,5.4vw,5rem)] leading-[0.92] font-light text-[#f7efe0]">
          Recipes from the <span className="text-[#f0cd86] italic">royal kitchens</span> of Awadh.
        </h1>
        <p className="mt-5 max-w-md font-mulish leading-relaxed text-[#f7efe0]/90">Dum-cooked biryanis, kebabs that melt on the tongue and gravies simmered through the night, served beneath hand-carved jali.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-4 font-mulish text-sm">
          <a href="#reserve" className="bg-[#d6aa55] px-8 py-3.5 font-bold tracking-wider text-[#0e2f33] uppercase hover:bg-[#f7efe0]">Reserve</a>
          <a href="#menu" className="border border-[#d6aa55] px-8 py-3.5 tracking-wider text-[#f0cd86] uppercase hover:bg-[#d6aa55]/20">Menu</a>
        </div>
      </div>
    </section>
  );
}

function Darbar() {
  return (
    <section id="darbar" className="bg-[#f7efe0] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal>
          <p className="font-mulish text-xs tracking-[0.4em] text-[#0e2f33]/60 uppercase">Our court of cooks</p>
          <h2 className="mt-3 font-cormorant text-5xl text-[#0e2f33] md:text-6xl">Three generations of <em>khansamas</em></h2>
        </Reveal>
        <Stagger className="mt-16 grid gap-8 md:grid-cols-3">
          {[
            [p.s.chef, "Ustad Rafiq Qureshi", "Head khansama, dum & kebabs"],
            [p.s.mains, "The tandoor", "Clay ovens fired with charcoal from 4pm"],
            [p.s.drinks, "The sharbat bar", "Rose, kokum and saffron coolers"],
          ].map(([ph, t, d]) => (
            <StaggerItem key={t as string}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] border-2 border-[#d6aa55]">
                <Photo photo={ph as typeof p.hero} sizes="(min-width:768px) 30vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-cormorant text-2xl text-[#0e2f33]">{t as string}</h3>
              <p className="font-mulish text-sm text-[#0e2f33]/60">{d as string}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function MenuSection() {
  return (
    <section id="menu" className="bg-[#0e2f33] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <h2 className="font-cormorant text-5xl text-[#f7efe0] md:text-6xl">The Darbar menu</h2>
          <div className="mx-auto mt-4 h-px w-24 bg-[#d6aa55]" />
        </Reveal>
        <Tabs
          listClassName="mt-12 flex justify-center gap-2 font-mulish"
          tabClassName="px-5 py-2.5 text-xs tracking-[0.25em] uppercase text-[#f7efe0]/60"
          activeClassName="text-[#0e2f33]!"
          indicatorClassName="bg-[#d6aa55]"
          panelClassName="mt-10"
          tabs={Object.entries(courses).map(([label, items]) => ({
            label,
            content: (
              <ul className="divide-y divide-[#d6aa55]/20">
                {items.map(([n, d, pr]) => (
                  <li key={n} className="flex items-start justify-between gap-6 py-6">
                    <div>
                      <p className="font-cormorant text-2xl text-[#f7efe0]">{n}</p>
                      <p className="font-mulish text-sm text-[#f7efe0]/55">{d}</p>
                    </div>
                    <span className="font-cormorant text-2xl text-[#d6aa55]">{pr}</span>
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

function Thali() {
  return (
    <section id="thali" className="bg-[#f7efe0] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-square overflow-hidden rounded-full border-8 border-[#d6aa55]/60">
          <Photo photo={p.gallery[3]} sizes="(min-width:768px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal>
          <p className="font-mulish text-xs tracking-[0.4em] text-[#0e2f33]/60 uppercase">Sunday lunch</p>
          <h2 className="mt-3 font-cormorant text-5xl text-[#0e2f33]">The Nawabi thali</h2>
          <p className="mt-5 font-mulish leading-relaxed text-[#0e2f33]/70">Fourteen small bowls on a beaten-brass platter: two kebabs, three curries, dal, raita, biryani, breads and two sweets. Refilled until you wave the khansama away.</p>
          <p className="mt-8 font-cormorant text-4xl text-[#0e2f33]">₹1,850 <span className="font-mulish text-sm text-[#0e2f33]/60">per guest · Sundays 12 – 4pm</span></p>
        </Reveal>
      </div>
    </section>
  );
}

function Reserve() {
  return (
    <section id="reserve" className="relative isolate overflow-hidden bg-[#0e2f33] px-5 py-24 md:px-10">
      <Photo photo={p.about} sizes="100vw" className="object-cover opacity-20" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto max-w-2xl border border-[#d6aa55] bg-[#0e2f33]/90 p-8 md:p-12">
        <Reveal className="text-center">
          <Crown className="mx-auto size-6 text-[#d6aa55]" aria-hidden />
          <h2 className="mt-3 font-cormorant text-5xl text-[#f7efe0]">Reserve your seat at court</h2>
          <p className="mt-3 font-mulish text-sm text-[#f7efe0]/60">N-14 Connaught Place, New Delhi · 12 – 3:30pm, 7 – 11:30pm</p>
        </Reveal>
        <ContactForm
          className="mt-10 font-mulish"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "sitting", label: "Sitting", type: "select", options: ["Lunch", "Early dinner (7pm)", "Late dinner (9:30pm)"], required: true, half: true },
            { name: "guests", label: "Guests", type: "number", required: true },
          ]}
          labelClassName="text-xs tracking-[0.2em] text-[#d6aa55] uppercase"
          inputClassName="border-0 border-b border-[#d6aa55]/40 bg-transparent px-0 py-3 text-[#f7efe0] focus:border-[#d6aa55]"
          buttonClassName="w-full bg-[#d6aa55] py-4 font-bold tracking-[0.3em] text-[#0e2f33] uppercase hover:bg-[#f7efe0]"
          submitLabel="Reserve"
          successClassName="text-center text-[#f7efe0]"
          successTitle="Shukriya!"
          successMessage="Your table is held. A confirmation is on its way by SMS."
        />
      </div>
    </section>
  );
}

function Spices() {
  const s = [
    ["Kashmiri chilli", "Colour and gentle warmth in our rogan josh.", "#b3261a"],
    ["Green cardamom", "Hand-cracked for the biryani and kulfi.", "#7f9a48"],
    ["Saffron", "From Pampore, steeped overnight in warm milk.", "#e98a1c"],
    ["Black stone flower", "The secret earthiness in our Chettinad masala.", "#4a4440"],
  ];
  const bowls = ["#e0b23a", "#b3261a", "#8a5a33", "#7f9a48", "#e98a1c", "#d9c7a0", "#4a4440"];
  return (
    <section id="spices" className="overflow-clip bg-[#0e2f33] px-5 py-24 font-mulish text-[#f7efe0] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        {/* masala dabba, seen from above */}
        <div className="relative mx-auto aspect-square w-full max-w-lg rounded-full bg-[conic-gradient(from_40deg,#f4e3b8,#a87d31,#f0d28e,#8f6826,#f4e3b8,#a87d31,#f4e3b8)] p-4 shadow-[0_40px_80px_#0008]" aria-hidden>
          <div className="fx-turn relative size-full rounded-full bg-[radial-gradient(circle,#c39a4e,#7d5a20)] shadow-[inset_0_0_40px_#0009]" style={vars({ "--fx-from": "-70deg", "--fx-to": "70deg" })}>
            {bowls.map((c, i) => {
              const a = ((i - 1) * Math.PI) / 3;
              const x = i ? 50 + 32.5 * Math.cos(a) : 50;
              const y = i ? 50 + 32.5 * Math.sin(a) : 50;
              return (
                <span key={c} className="absolute size-[30%] -translate-1/2 rounded-full border-[6px] border-[#ecd293] shadow-[0_6px_14px_#0007]" style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%`, background: `radial-gradient(circle at 35% 30%, #fff5, transparent 45%), radial-gradient(#0003 1.2px, transparent 1.6px) 0 0/7px 7px, ${c}` }} />
              );
            })}
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.35em] text-[#d6aa55] uppercase">The spice room</p>
          <h2 className="mt-3 font-cormorant text-5xl leading-none text-[#f7efe0] md:text-7xl">Ground fresh every morning</h2>
          <ul className="mt-10">
            {s.map(([t, d, c]) => (
              <li key={t} className="group flex items-center gap-6 border-t border-[#d6aa55]/40 py-5">
                <span className="size-12 shrink-0 rounded-full border-4 border-[#d6aa55] transition-transform duration-500 group-hover:scale-125" style={{ background: c }} aria-hidden />
                <div>
                  <h3 className="font-cormorant text-3xl leading-none text-[#f0cd86]">{t}</h3>
                  <p className="mt-2 text-[#f7efe0]/85">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Events() {
  const e = [
    ["Private dining", "The Durbar room seats 24 under hand-painted ceilings, with a set royal feast."],
    ["Weddings & sangeets", "Full-service catering for 50 to 800 guests, with live tandoor counters."],
    ["Corporate lunches", "Thali boxes delivered warm across the city, 20 boxes minimum."],
  ];
  return (
    <section id="events" className="bg-[#f7efe0] px-5 py-24 font-mulish md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.35em] text-[#d6aa55] uppercase">Celebrate with us</p>
        <h2 className="mt-3 font-cormorant text-5xl text-[#0e2f33] md:text-6xl">Feasts &amp; occasions</h2>
        <div className="mt-12 divide-y divide-[#0e2f33]/15 border-y border-[#0e2f33]/15">
          {e.map(([t, d], i) => (
            <Reveal key={t} variant="left" delay={i * 0.08} className="grid gap-3 py-8 md:grid-cols-[1fr_2fr]">
              <h3 className="font-cormorant text-3xl text-[#0e2f33]">{t}</h3>
              <p className="self-center text-[#0e2f33]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#d6aa55]/30 bg-[#0a2427] px-5 py-12 text-center font-mulish text-xs tracking-[0.2em] text-[#f7efe0]/50 uppercase md:px-10">
      <p className="font-cormorant text-3xl tracking-[0.2em] text-[#d6aa55] normal-case">Masala Darbar</p>
      <p className="mt-4">N-14 Connaught Place · <a href="tel:+911123415566" className="hover:text-[#d6aa55]">+91 11 2341 5566</a></p>
      <p className="mt-2">© 2026 Masala Darbar</p>
    </footer>
  );
}

export default function Restaurant02() {
  return (
    <div className="bg-[#0e2f33]">
      <Header />
      <main>
        <Hero />
        <Darbar />
        <MenuSection />
        <Thali />
        <Spices />
        <Events />
        <Reserve />
      </main>
      <Footer />
    </div>
  );
}
