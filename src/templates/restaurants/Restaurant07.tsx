import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* The Saffron Table — "Tasting Menu Minimal": ivory, hairlines, gold accents, Instrument Serif + Inter Tight. */

const p = getPhotos("restaurant-07");
const links = [
  { label: "Menu", href: "#menu" },
  { label: "Kitchen", href: "#kitchen" },
  { label: "Pairing", href: "#pairing" },
  { label: "Reservations", href: "#reservations" },
];

const courses = [
  ["I", "Kashmiri saffron", "Saffron consommé, morel, toasted walnut"],
  ["II", "Coastal", "Kokum-cured kingfish, coconut, curry leaf ash"],
  ["III", "Garden", "Heirloom carrot, smoked yoghurt, nigella"],
  ["IV", "Clay", "Duck, black lime, jamun glaze, kohlrabi"],
  ["V", "Monsoon", "Rice kheer, jaggery foam, sea salt"],
  ["VI", "Mignardise", "Saffron pâte de fruit, cardamom truffle"],
];

function Header() {
  return (
    <header className="bg-[#faf8f4] font-inter-tight">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-5 py-8 md:px-10">
        <p className="hidden text-[11px] tracking-[0.3em] text-[#151412]/60 uppercase md:block">Est. 2021 · Mumbai</p>
        <a href="#top" className="col-start-2 font-instrument-serif text-3xl text-[#151412] italic md:text-4xl">The Saffron Table</a>
        <div className="col-start-3 flex justify-end">
          <nav aria-label="Primary" className="hidden gap-6 text-[11px] tracking-[0.3em] text-[#151412] uppercase md:flex">
            {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#b0852c]">{l.label}</a>)}
          </nav>
          <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#151412]" panelClassName="bg-[#faf8f4] text-[#151412]" linkClassName="font-instrument-serif text-5xl italic" />
        </div>
      </div>
      <div className="mx-auto h-px max-w-6xl bg-[#151412]/15" />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#faf8f4] px-5 pt-14 pb-24 md:px-10">
      <div className="relative mx-auto max-w-7xl">
        <p className="text-center font-inter-tight text-[11px] tracking-[0.4em] text-[#8a661b] uppercase">Six courses · Twenty guests · One sitting</p>
        <h1 className="relative z-10 mt-8 font-instrument-serif text-[clamp(3.6rem,13vw,13rem)] leading-[0.82] tracking-[-0.03em] text-[#151412]">
          <span className="block">An evening,</span>
          <span className="block md:text-right">told in <em className="text-[#b0852c]">six</em></span>
          <span className="block">chapters.</span>
        </h1>
        {/* the plate */}
        <div className="relative mx-auto -mt-6 aspect-square w-[88%] max-w-[34rem] md:absolute md:top-[50%] md:left-[52%] md:mt-0 md:w-[36rem] md:-translate-x-[38%] lg:max-w-[38rem]">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,#fff_62%,#ece6da_63%,#fff_67%,#fff_97%,#e2dccf)] shadow-[0_50px_90px_-30px_#15141266]" />
          <div className="absolute inset-[17%] overflow-hidden rounded-full">
            <Photo photo={p.s.mains} priority sizes="(min-width:768px) 26rem, 60vw" className="animate-[step-in_3s_cubic-bezier(0.16,1,0.3,1)_both] scale-110 object-cover" frameClassName="absolute inset-0" />
          </div>
          <svg viewBox="0 0 600 600" className="absolute inset-0 size-full overflow-visible" aria-hidden>
            {["I", "II", "III", "IV", "V", "VI"].map((n, i) => {
              const a = (i * Math.PI) / 3 - Math.PI / 2;
              return <text key={n} x={(300 + 243 * Math.cos(a)).toFixed(1)} y={(300 + 243 * Math.sin(a) + 8).toFixed(1)} textAnchor="middle" fontSize="26" className="fill-[#b0852c] font-instrument-serif italic">{n}</text>;
            })}
            <g className="fx-orbit" style={{ ...vars({ "--fx-t": "36s" }), transformBox: "view-box", transformOrigin: "300px 300px" }}><circle cx="300" cy="24" r="6" fill="#b0852c" /></g>
          </svg>
        </div>
        {/* a thread of saffron */}
        <svg viewBox="0 0 1200 700" className="pointer-events-none absolute inset-0 z-10 hidden size-full overflow-visible md:block" aria-hidden>
          <path d="M-120 640C120 520 160 700 330 610S420 330 620 470 700 700 900 600 1060 300 1360 420" fill="none" stroke="#d1571b" strokeWidth="3.5" strokeLinecap="round" pathLength={1} className="fx-draw-in" style={vars({ "--fx-d": "0.5s" })} />
        </svg>
      </div>
      <div className="relative z-10 mx-auto mt-14 flex max-w-7xl flex-wrap items-center justify-between gap-6 border-t border-[#151412]/25 pt-6 font-inter-tight text-sm text-[#151412] md:mt-80">
        <p>Winter menu · ₹7,500 per guest</p>
        <a href="#menu" className="border-b border-[#b0852c] pb-1">Read the chapters</a>
      </div>
    </section>
  );
}

function Menu() {
  const tone = ["#f3dfae", "#cfdcd6", "#dfe3bd", "#d9b79f", "#e9e4da", "#ecd2b0"];
  return (
    <section id="menu" className="fx-rail bg-[#faf8f4]" style={vars({ "--fx-len": "300vh" })}>
      <div className="fx-rail-pin flex flex-col justify-center py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 px-5 md:px-10">
          <h2 className="font-instrument-serif text-6xl text-[#151412] md:text-8xl">The menu</h2>
          <p className="max-w-xs font-inter-tight text-sm text-[#151412]/80">Vegetarian menu available with 48 hours&apos; notice.</p>
        </div>
        <ol className="fx-rail-track mt-8 gap-5 px-5 md:px-10" tabIndex={0} aria-label="Six courses, scroll sideways">
          {courses.map(([n, t, d], i) => (
            <li key={n} className="relative flex h-[58vh] min-h-[24rem] w-[78vw] shrink-0 flex-col justify-between overflow-hidden p-8 sm:w-[26rem]" style={{ background: tone[i] }}>
              <span className="absolute -right-6 -bottom-16 font-instrument-serif text-[17rem] leading-none text-white/60 italic" aria-hidden>{n}</span>
              <p className="font-inter-tight text-xs tracking-[0.3em] uppercase">Chapter {n}</p>
              <span className="absolute top-20 right-10 size-32 rounded-full bg-white shadow-[inset_0_0_0_10px_#fff,inset_0_0_0_12px_#15141222,0_20px_40px_-16px_#15141255]" aria-hidden>
                <span className="absolute inset-9 rounded-full" style={{ background: ["#e5992a", "#5f8a86", "#d97b2e", "#6b2a22", "#c98a3d", "#b0852c"][i] }} />
              </span>
              <div className="relative">
                <h3 className="font-instrument-serif text-5xl leading-none text-[#151412]">{t}</h3>
                <p className="mt-4 max-w-[17rem] font-inter-tight text-[#151412]">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="fx-rail-bar mx-5 mt-8 h-px bg-[#b0852c] md:mx-10" aria-hidden />
      </div>
    </section>
  );
}

function Kitchen() {
  return (
    <section id="kitchen" className="bg-[#151412] px-5 py-24 text-[#faf8f4] md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden">
          <Photo photo={p.s.chef} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal>
          <p className="font-inter-tight text-[11px] tracking-[0.4em] text-[#b0852c] uppercase">The kitchen</p>
          <blockquote className="mt-6 font-instrument-serif text-4xl leading-tight md:text-5xl">“I cook the India I remember from train windows — one region per course, nothing wasted.”</blockquote>
          <p className="mt-6 font-inter-tight text-sm text-[#faf8f4]/60">— Chef Meera Iyer, formerly of kitchens in Bangkok and Delhi</p>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#faf8f4]/15 pt-8 font-inter-tight">
            {[["20", "seats"], ["6", "courses"], ["1", "sitting, 8pm"]].map(([n, l]) => (
              <div key={l}><p className="font-instrument-serif text-4xl text-[#b0852c]">{n}</p><p className="text-xs text-[#faf8f4]/60">{l}</p></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Pairing() {
  return (
    <section id="pairing" className="bg-[#faf8f4] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1fr_1.2fr]">
        <div>
          <Reveal>
            <h2 className="font-instrument-serif text-5xl text-[#151412]">Pairings &amp; questions</h2>
          </Reveal>
          <Reveal variant="clip" delay={0.1} className="relative mt-10 aspect-[4/3] overflow-hidden">
            <Photo photo={p.gallery[4]} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
        </div>
        <Accordion
          className="font-inter-tight"
          itemClassName="border-b border-[#151412]/15"
          buttonClassName="py-6 text-left font-instrument-serif text-2xl text-[#151412]"
          panelClassName="pb-6 text-sm leading-relaxed text-[#151412]/65"
          defaultOpen={0}
          items={[
            { title: "Wine pairing", meta: "₹4,200", content: "Six pours from small Indian and Old World producers, chosen by our sommelier Rhea Fernandes." },
            { title: "Temperance pairing", meta: "₹2,400", content: "House ferments, cold-pressed juices and tea infusions — as considered as the wine." },
            { title: "Dietary requirements", content: "We adapt for vegetarian, pescatarian, gluten-free and nut allergies. Please tell us when booking." },
            { title: "Dress code & timing", content: "Smart casual. The single sitting begins at 8pm sharp and runs about two and a half hours." },
            { title: "Cancellation", content: "Tickets are refundable up to 72 hours before your date, or transferable to a friend anytime." },
          ]}
        />
      </div>
    </section>
  );
}

function Reservations() {
  return (
    <section id="reservations" className="border-t border-[#151412]/15 bg-[#f3efe6] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <h2 className="font-instrument-serif text-5xl text-[#151412] md:text-6xl">Request a seat</h2>
          <p className="mt-4 font-inter-tight text-sm text-[#151412]/60">Bookings open on the 1st for the following month. Wednesday – Sunday.</p>
        </Reveal>
        <ContactForm
          className="mt-12 text-left font-inter-tight"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "guests", label: "Guests", type: "select", options: ["1", "2", "3", "4"], required: true, half: true },
            { name: "pairing", label: "Pairing", type: "select", options: ["Wine pairing", "Temperance pairing", "Decide on the night"] },
          ]}
          labelClassName="text-[11px] tracking-[0.3em] text-[#151412]/60 uppercase"
          inputClassName="border-0 border-b border-[#151412]/30 bg-transparent px-0 py-3 text-[#151412] focus:border-[#b0852c]"
          buttonClassName="mx-auto block border border-[#151412] px-12 py-4 text-[11px] tracking-[0.35em] text-[#151412] uppercase hover:bg-[#151412] hover:text-[#faf8f4]"
          submitLabel="Request"
          successClassName="text-center text-[#151412]"
          successTitle="Thank you"
          successMessage="We'll email to confirm your seat and send a payment link."
        />
      </div>
    </section>
  );
}

function Producers() {
  const pr = [
    ["Saffron", "Pampore, Kashmir", "Picked by hand in a three-week autumn window.", 34.0, 60, 74],
    ["Heirloom rice", "Wayanad, Kerala", "Gandhakasala, grown by a farming co-operative.", 11.6, 118, 470],
    ["Goat cheese", "Kodaikanal hills", "From a two-person dairy, aged for six weeks.", 10.2, 168, 512],
    ["Sea salt", "Marakkanam", "Raked from pans on the Coromandel coast.", 12.2, 222, 452],
  ] as const;
  return (
    <section id="producers" className="overflow-clip bg-[#f1ece1] px-5 py-24 font-inter-tight md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.35em] text-[#8a661b] uppercase">Our producers</p>
        <h2 className="mt-3 max-w-3xl font-instrument-serif text-6xl leading-[0.95] text-[#151412] md:text-8xl">Where each course begins</h2>
        {/* latitude line: north at the top, south at the bottom */}
        <div className="relative mt-16 md:mt-24">
          <span className="absolute inset-y-0 left-3 w-px bg-[#151412]/20 md:left-1/2" aria-hidden />
          <span className="fx-fill-y absolute inset-y-0 left-3 w-px origin-top bg-[#d1571b] md:left-1/2" aria-hidden />
          <ol className="space-y-16 md:space-y-6">
            {[pr[0], pr[3], pr[1], pr[2]].map(([t, l, d, lat], i) => (
              <li key={t} className={`relative pl-12 md:w-1/2 ${i ? "" : "md:mb-56"} ${i % 2 ? "md:ml-[50%] md:pl-16" : "md:pr-16 md:pl-0 md:text-right"}`}>
                <span className={`absolute top-4 left-3 size-4 -translate-x-1/2 rounded-full bg-[#d1571b] ring-8 ring-[#f1ece1] ${i % 2 ? "md:left-0" : "md:left-full"}`} aria-hidden />
                <p className="font-inter-tight text-sm text-[#8a661b]">{lat.toFixed(1)}° N · {l}</p>
                <h3 className="mt-1 font-instrument-serif text-5xl text-[#151412] md:text-7xl">{t}</h3>
                <p className="mt-2 text-[#151412]/80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Notes() {
  const n = [
    ["Duration", "About 2 hours 30 minutes"],
    ["Dietary needs", "Vegetarian menu with 48 hours' notice; tell us of allergies when booking"],
    ["Dress", "Smart casual"],
    ["Children", "Guests aged 12 and over"],
  ];
  return (
    <section id="notes" className="bg-[#151412] px-5 py-24 font-inter-tight text-[#faf8f4] md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-instrument-serif text-5xl">Before you dine</h2>
        <dl className="mt-14 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {n.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.08} className="border-t border-[#b0852c]/40 pt-5">
              <dt className="text-xs tracking-[0.3em] text-[#b0852c] uppercase">{k}</dt>
              <dd className="mt-2 font-instrument-serif text-xl">{v}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#faf8f4] px-5 py-12 text-center font-inter-tight text-[11px] tracking-[0.3em] text-[#151412]/50 uppercase md:px-10">
      <p className="font-instrument-serif text-2xl tracking-normal text-[#151412] normal-case italic">The Saffron Table</p>
      <p className="mt-4">Khotachiwadi, Girgaon, Mumbai · <a href="mailto:table@saffrontable.in" className="hover:text-[#b0852c]">table@saffrontable.in</a></p>
    </footer>
  );
}

export default function Restaurant07() {
  return (
    <div className="bg-[#faf8f4]">
      <Header />
      <main>
        <Hero />
        <Menu />
        <Kitchen />
        <Pairing />
        <Producers />
        <Notes />
        <Reservations />
      </main>
      <Footer />
    </div>
  );
}
