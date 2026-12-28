import { Bath, Dumbbell, Leaf, Utensils, Waves } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Summit Fitness Club — "Members Club Luxe": deep green, brushed gold, Prata + Plus Jakarta Sans. */

const p = getPhotos("gym-10");
const links = [
  { label: "The club", href: "#club" },
  { label: "Facilities", href: "#facilities" },
  { label: "Membership", href: "#membership" },
  { label: "Private tour", href: "#tour" },
];
const gold = "bg-gradient-to-r from-[#a8874d] via-[#e2c98f] to-[#a8874d] bg-clip-text text-transparent";

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 font-jakarta">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#c8a96a]/25 px-6 py-6">
        <nav aria-label="Primary" className="hidden gap-8 text-xs tracking-[0.3em] text-[#f1ece1]/75 uppercase lg:flex">
          {links.slice(0, 2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c8a96a]">{l.label}</a>
          ))}
        </nav>
        <a href="#top" className="text-center font-prata text-2xl tracking-[0.2em] text-[#f1ece1] uppercase">
          Summit
          <span className="block text-[10px] tracking-[0.5em] text-[#c8a96a]">Fitness club · Est. 2008</span>
        </a>
        <nav aria-label="Secondary" className="hidden gap-8 text-xs tracking-[0.3em] text-[#f1ece1]/75 uppercase lg:flex">
          {links.slice(2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c8a96a]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#c8a96a]" panelClassName="bg-[#0f2a22] text-[#f1ece1]" linkClassName="font-prata text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  /* The club doors open on arrival. */
  return (
    <section id="top" className="relative h-svh min-h-[680px] overflow-clip bg-[#0f2a22] text-[#f1ece1] [perspective:1800px]">
      <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="animate-[step-in_3.4s_cubic-bezier(.2,.7,.2,1)_0.4s_both]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0f2a22d9,#0f2a2266_45%,#0f2a22)]" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 pt-16 text-center">
        <p className="font-jakarta text-xs tracking-[0.4em] text-[#e2c98f] uppercase">By invitation &amp; referral</p>
        <h1 className="mt-6 font-prata text-[clamp(2.8rem,9.2vw,9.2rem)] leading-[1.02] tracking-[-0.05em]">
          <SplitWords text="Where wellness" className="block" delay={1.1} />
          <span className="block">is a <span className={gold}>way of life.</span></span>
        </h1>
        <a href="#tour" className="mt-10 inline-block border border-[#e2c98f] bg-[#0f2a22]/50 px-10 py-4 font-jakarta text-xs tracking-[0.3em] text-[#e2c98f] uppercase transition hover:bg-[#e2c98f] hover:text-[#0f2a22]">Request a private tour</a>
      </div>
      {(["left", "right"] as const).map((s) => (
        <div key={s} className={`pointer-events-none absolute inset-y-0 z-20 w-1/2 bg-[#12352b] ${s === "left" ? "left-0 origin-left animate-[door-l_2.4s_cubic-bezier(.7,0,.2,1)_0.35s_both]" : "right-0 origin-right animate-[door-r_2.4s_cubic-bezier(.7,0,.2,1)_0.35s_both]"}`} aria-hidden>
          <div className="absolute inset-4 border border-[#c8a96a] md:inset-8" />
          <div className="absolute inset-x-8 top-8 h-[56%] border-2 border-[#c8a96a]/70 bg-[linear-gradient(135deg,#ffffff0a,transparent)] md:inset-x-14 md:top-14" />
          <div className="absolute inset-x-8 bottom-8 h-[26%] border-2 border-[#c8a96a]/70 md:inset-x-14 md:bottom-14" />
          <div className={`absolute top-1/2 h-40 w-3 -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,#a8874d,#f3e0b0,#a8874d)] ${s === "left" ? "right-3" : "left-3"}`} />
        </div>
      ))}
    </section>
  );
}

function Club() {
  return (
    <section id="club" className="bg-[#f1ece1] px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div>
          <p className="font-jakarta text-xs tracking-[0.4em] text-[#a8874d] uppercase">The club</p>
          <h2 className="mt-4 font-prata text-4xl leading-snug text-[#0f2a22] md:text-5xl">Forty thousand square feet, capped at 800 members.</h2>
          <p className="mt-6 font-jakarta leading-relaxed text-[#0f2a22]/70">Set amid the old trees of Jubilee Hills, Summit pairs a fully equipped training floor with a hydrotherapy spa, a 25-metre saline pool and a members&apos; kitchen — and never, ever a queue for a machine.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="mt-12">
            <Photo photo={p.about} sizes="25vw" frameClassName="aspect-[3/4]" />
          </Reveal>
          <Reveal variant="clip" delay={0.15}>
            <Photo photo={p.s.strength} sizes="25vw" frameClassName="aspect-[3/4]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Facilities() {
  const f = [
    { icon: Dumbbell, t: "Training floor", d: "Premium machines, lifting platforms, private PT studios.", photo: p.s.cardio },
    { icon: Waves, t: "Saline pool", d: "25 m heated lap pool & children's pool.", photo: p.gallery[1] },
    { icon: Bath, t: "Hydro spa", d: "Steam, sauna, cold plunge and treatment rooms.", photo: p.gallery[4] },
    { icon: Leaf, t: "Mind & movement", d: "Yoga, Pilates and breathwork studios.", photo: p.s.yoga },
    { icon: Utensils, t: "Members' lounge", d: "Nutritionist-designed menus, served all day.", photo: p.gallery[5] },
  ];
  return (
    <section id="facilities" className="fx-rail bg-[#0f2a22] text-[#f1ece1]" style={vars({ "--fx-len": "340vh" })}>
      <div className="fx-rail-pin flex flex-col justify-center py-16">
        <div className="fx-rail-track items-end gap-8 px-6 md:gap-16 md:px-16" tabIndex={0} aria-label="Facilities, scroll sideways">
          <h2 className="w-[70vw] shrink-0 self-center font-prata text-5xl leading-[1.05] tracking-[-0.04em] md:w-[34vw] md:text-8xl">Walk <span className={gold}>the house</span></h2>
          {f.map((x, i) => (
            <article key={x.t} className={`shrink-0 ${i % 2 ? "w-[72vw] md:w-[24vw]" : "w-[84vw] md:w-[42vw]"}`}>
              <div className="relative">
                <Photo photo={x.photo} sizes="(min-width:768px) 42vw, 84vw" frameClassName={`h-[52vh] min-h-[320px] ${i % 2 ? "rounded-t-full" : ""}`} />
                <span className={`pointer-events-none absolute inset-3 border border-[#e2c98f]/70 ${i % 2 ? "rounded-t-full" : ""}`} aria-hidden />
              </div>
              <div className="mt-5 flex items-start gap-3">
                <x.icon className="mt-2 size-5 shrink-0 text-[#e2c98f]" aria-hidden />
                <div><h3 className="font-prata text-3xl">{x.t}</h3><p className="mt-1 font-jakarta text-[#f1ece1]/80">{x.d}</p></div>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-16 mt-8 hidden h-px bg-[#f1ece1]/25 lg:block" aria-hidden><div className="fx-rail-bar h-px bg-[#e2c98f]" /></div>
      </div>
    </section>
  );
}

function Membership() {
  const m = [
    { n: "Individual", pr: "₹3.6 L", f: "Full club, spa & pool access, 4 PT sessions" },
    { n: "Couple", pr: "₹6.4 L", f: "Two members, 8 PT sessions, guest passes" },
    { n: "Family", pr: "₹8.2 L", f: "Two adults & two children under 18, swim school" },
  ];
  return (
    <section id="membership" className="bg-[#f1ece1] px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-prata text-4xl text-[#0f2a22] md:text-5xl">Membership</h2>
        <p className="mt-3 text-center font-jakarta text-sm text-[#0f2a22]/60">Annual subscription · one-time joining fee ₹1.5 L · subject to committee approval</p>
        <div className="mt-14 divide-y divide-[#0f2a22]/15 border-y border-[#0f2a22]/15">
          {m.map((x, i) => (
            <Reveal key={x.n} variant="fade" delay={i * 0.08} className="grid items-center gap-4 py-8 md:grid-cols-12">
              <h3 className="font-prata text-3xl text-[#0f2a22] md:col-span-4">{x.n}</h3>
              <p className="font-jakarta text-[#0f2a22]/65 md:col-span-5">{x.f}</p>
              <p className="font-prata text-3xl text-[#a8874d] md:col-span-3 md:text-right">{x.pr}<span className="font-jakarta text-xs text-[#0f2a22]/50"> /yr</span></p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tour() {
  return (
    <section id="tour" className="relative overflow-hidden bg-[#0f2a22] px-6 py-28 text-[#f1ece1]">
      <Photo photo={p.gallery[4]} sizes="100vw" frameClassName="absolute inset-0" className="opacity-25" />
      <div className="relative mx-auto max-w-3xl border border-[#c8a96a]/40 bg-[#0f2a22]/85 p-8 backdrop-blur md:p-14">
        <h2 className="text-center font-prata text-4xl">Request a private tour</h2>
        <p className="mt-3 text-center font-jakarta text-sm text-[#f1ece1]/60">Our membership director will host you personally.</p>
        <ContactForm
          className="mt-10 font-jakarta"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "Membership", type: "select", options: ["Individual", "Couple", "Family"], required: true, half: true },
            { name: "referral", label: "Referred by (member name, optional)", type: "text" },
          ]}
          labelClassName="text-[11px] tracking-[0.3em] text-[#c8a96a] uppercase"
          inputClassName="border-0 border-b border-[#f1ece1]/25 bg-transparent px-0 py-3 text-[#f1ece1] focus:border-[#c8a96a]"
          buttonClassName="mx-auto block bg-[#c8a96a] px-12 py-4 text-xs tracking-[0.35em] text-[#0f2a22] uppercase hover:bg-[#e2c98f]"
          submitLabel="Request tour"
          successTitle="Thank you."
          successMessage="Our membership director will contact you within one business day."
        />
      </div>
    </section>
  );
}

function Etiquette() {
  const e = [
    ["Dress", "Athletic wear on the floor; smart casual in the lounge and dining room."],
    ["Devices", "Phones on silent. Calls are taken in the library booths."],
    ["Guests", "Four guest visits a year, introduced by the member in person."],
    ["Courts", "Book up to seven days ahead; play in whites on grass weekends."],
  ];
  return (
    <section id="etiquette" className="bg-[#0f2a22] px-6 py-28 font-jakarta text-[#f1ece1]">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.4em] text-[#c8a96a] uppercase">The house</p>
        <h2 className="mt-4 font-prata text-4xl leading-snug md:text-5xl">Club etiquette</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {e.map(([t, d], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.1} className="border-t border-[#c8a96a]/40 pt-6">
              <h3 className="font-prata text-2xl text-[#e2c98f]">{t}</h3>
              <p className="mt-3 text-[#f1ece1]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hours() {
  const h = [
    ["Gym & pool", "5:30 – 23:00", "Daily", 5.5, 23, "#0f2a22"],
    ["Tennis & squash", "6:00 – 22:00", "Daily", 6, 22, "#a8874d"],
    ["Members' dining", "7:00 – 22:30", "Daily", 7, 22.5, "#4f7a68"],
    ["Spa & hammam", "8:00 – 21:00", "Tue – Sun", 8, 21, "#d8bd86"],
  ] as const;
  return (
    <section id="hours" className="overflow-clip bg-[#f1ece1] px-6 py-28 font-jakarta text-[#0f2a22]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* a 24-hour dial: midnight at the top, one ring per space */}
        <div className="relative">
          <svg viewBox="0 0 400 400" className="w-full" fill="none" aria-hidden>
            {Array.from({ length: 48 }).map((_, i) => (<path key={i} d={`M200 6v${i % 2 ? 6 : 14}`} stroke="#0f2a22" strokeWidth={i % 12 ? 1 : 3} transform={`rotate(${i * 7.5} 200 200)`} />))}
            {h.map(([n, , , a, b, c], i) => { const r = 168 - i * 24; const L = 2 * Math.PI * r; return (
              <g key={n} transform={`rotate(${(a / 24) * 360 - 90} 200 200)`}><circle cx="200" cy="200" r={r} stroke={c} strokeWidth="16" strokeDasharray={`${Math.round(((b - a) / 24) * L)} ${Math.round(L)}`} /></g>
            ); })}
            <g className="fx-orbit" style={{ ...vars({ "--fx-t": "60s" }), transformBox: "view-box" }}><path d="M200 200V22" stroke="#a02f1e" strokeWidth="2" /><circle cx="200" cy="22" r="5" fill="#a02f1e" /></g>
            <circle cx="200" cy="200" r="6" fill="#0f2a22" />
          </svg>
          {[["24", "top-[7%] left-1/2 -translate-x-1/2"], ["6", "top-1/2 right-[1%] -translate-y-1/2"], ["12", "bottom-[-7%] left-1/2 -translate-x-1/2"], ["18", "top-1/2 left-[-4%] -translate-y-1/2 max-md:left-0"]].slice(2, 3).map(([t, c]) => (<span key={t} className={`absolute font-prata text-xl ${c}`} aria-hidden>noon</span>))}
        </div>
        <div>
          <h2 className="font-prata text-5xl leading-[1.05] tracking-[-0.04em] md:text-7xl">When the club is yours</h2>
          <ul className="mt-10">
            {h.map(([n, t, d, , , c]) => (
              <li key={n} className="flex items-center gap-4 border-t border-[#0f2a22]/25 py-5">
                <span className="size-4 shrink-0 rounded-full" style={{ background: c }} aria-hidden />
                <span className="flex-1 font-prata text-2xl">{n}<span className="block font-jakarta text-sm">{d}</span></span>
                <span className="text-lg">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#c8a96a]/25 bg-[#0b2019] px-6 py-14 text-center font-jakarta text-xs tracking-[0.25em] text-[#f1ece1]/55 uppercase">
      <p className="font-prata text-3xl tracking-[0.2em] text-[#f1ece1]">Summit</p>
      <p className="mt-4">Road No. 45, Jubilee Hills, Hyderabad 500033</p>
      <p className="mt-2"><a href="tel:+914023541000" className="hover:text-[#c8a96a]">040 2354 1000</a> · <a href="mailto:membership@summitclub.in" className="hover:text-[#c8a96a]">membership@summitclub.in</a></p>
      <p className="mt-8 text-[10px]">© 2026 Summit Fitness Club · Members & guests only</p>
    </footer>
  );
}

export default function Gym10() {
  return (
    <div className="bg-[#0f2a22]">
      <Header />
      <main>
        <Hero />
        <Club />
        <Facilities />
        <Membership />
        <Etiquette />
        <Hours />
        <Tour />
      </main>
      <Footer />
    </div>
  );
}
