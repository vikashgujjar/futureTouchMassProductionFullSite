import { BedDouble, KeyRound, Landmark, LineChart, MapPin, Maximize } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Keystone Realty Advisors — "Real Estate Premium": black, champagne gold, high-contrast Didone, slow reveals. Bodoni Moda + Manrope. */

const p = getPhotos("professional-09");
const links = [
  { label: "Residences", href: "#residences" },
  { label: "Advisory", href: "#advisory" },
  { label: "Partners", href: "#partners" },
  { label: "Private viewing", href: "#viewing" },
];

const homes = [
  [p.gallery[0], "Villa Serein", "Alibaug", "5 bed", "9,200 sq ft", "₹28 Cr"],
  [p.gallery[3], "The Glass House", "Lonavala", "4 bed", "6,800 sq ft", "₹16.5 Cr"],
  [p.gallery[2], "Casa Azul", "Assagao, Goa", "4 bed", "7,400 sq ft", "₹19 Cr"],
  [p.gallery[5], "Malabar Heights Duplex", "Mumbai", "5 bed", "6,100 sq ft", "₹64 Cr"],
] as const;

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-manrope">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="text-center leading-none">
          <span className="block font-bodoni text-2xl tracking-[0.25em] text-[#f4efe6]">KEYSTONE</span>
          <span className="block text-[9px] tracking-[0.5em] text-[#cfae6e] uppercase">Realty Advisors</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-9 text-xs tracking-[0.2em] text-[#f4efe6]/80 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#cfae6e]">{l.label}</a>)}
          <a href="#viewing" className="border border-[#cfae6e] px-5 py-3 text-[#cfae6e] hover:bg-[#cfae6e] hover:text-[#0f0e0c]">Private viewing</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#cfae6e]" panelClassName="bg-[#0f0e0c] text-[#f4efe6]" linkClassName="font-bodoni text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  const key = "M50 4C68 4 82 18 82 36C82 48 75 58 66 63L79 146H21L34 63C25 58 18 48 18 36C18 18 32 4 50 4Z";
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0f0e0c] pb-16 text-[#f4efe6]">
      {/* you are looking through the lock */}
      <div className="relative mx-auto aspect-[2/3] h-[74svh] min-h-[30rem] max-w-none animate-[keyhole_1.8s_cubic-bezier(.16,1,.3,1)_both] max-md:left-1/2 max-md:-ml-[max(24.7svh,10rem)] md:h-[92svh] md:min-h-[42rem]">
        <div className="absolute inset-0" style={{ clipPath: "url(#p09-key)" }}><Photo photo={p.hero} priority sizes="(min-width:768px) 65vh, 100vw" className="object-cover object-[42%_60%]" frameClassName="absolute inset-0" /></div>
        <svg viewBox="0 0 100 150" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <defs><clipPath id="p09-key" clipPathUnits="objectBoundingBox"><path d={key} transform="scale(0.01 0.0066667)" /></clipPath></defs>
          <path d={key} fill="none" stroke="#cfae6e" strokeWidth="0.9" />
          <path d={key} fill="none" stroke="#cfae6e" strokeWidth="0.25" transform="translate(-2.5 -3.4) scale(1.05)" />
        </svg>
      </div>
      <h1 className="absolute inset-x-0 top-[27%] z-10 font-bodoni text-[clamp(3.3rem,12vw,13.5rem)] leading-[0.86] tracking-[-0.05em] [text-shadow:0_2px_30px_#0f0e0cb0] md:top-[24%]">
        <span className="block px-5 md:px-10">Homes that</span> <span className="block px-5 text-right md:px-10">are rarely</span> <em className="block text-center text-[#f0d08e] md:mt-[0.12em]">listed.</em>
      </h1>
      <div className="relative mx-auto mt-8 grid max-w-[96rem] gap-5 px-5 font-manrope text-lg md:absolute md:inset-x-0 md:bottom-14 md:mt-0 md:grid-cols-2 md:gap-[42vw] md:px-10">
        <p className="leading-relaxed">We represent buyers and sellers of exceptional residences in Mumbai, Alibaug, Lonavala and Goa.</p>
        <p className="leading-relaxed md:text-right">Most are sold off-market, by introduction. Private property advisory since 2006.</p>
      </div>
    </section>
  );
}

function Residences() {
  return (
    <section id="residences" className="fx-rail bg-[#0f0e0c] text-[#f4efe6]" style={vars({ "--fx-len": 3.4 })}>
      <div className="fx-rail-pin flex flex-col justify-center max-md:py-20">
        <div className="fx-rail-track scroll-px-5 gap-5 px-5 md:gap-0 md:px-0" tabIndex={0} aria-label="Selected residences, scroll sideways">
          <div className="flex w-[72vw] flex-col justify-center md:justify-end md:h-screen md:w-[40vw] md:px-10 md:pb-24"><h2 className="font-bodoni text-[clamp(3.6rem,8vw,8.6rem)] leading-[0.86] tracking-[-0.045em]">Selected residences</h2><p className="mt-6 font-manrope text-lg text-[#cfae6e]">Details on request</p></div>
          {homes.map(([ph, n, loc, bed, area, price], i) => (
            <article key={n} className={`group relative w-[84vw] md:h-screen md:w-[58vw] ${i % 2 ? "md:pt-0 md:pb-[26vh]" : "md:pt-[26vh]"}`}>
              <div className="relative h-[56vh] overflow-hidden md:h-full"><Photo photo={ph} sizes="(min-width:768px) 58vw, 84vw" className="object-cover transition duration-[1.4s] group-hover:scale-105" frameClassName="absolute inset-0" /></div>
              <div className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-3 py-6 font-manrope md:absolute md:inset-x-0 md:h-[26vh] md:px-8 ${i % 2 ? "md:bottom-0 md:content-start md:items-start" : "md:top-0 md:content-end"}`}>
                <div><h3 className="font-bodoni text-4xl leading-none tracking-[-0.03em] md:text-6xl">{n}</h3><p className="mt-3 flex flex-wrap gap-x-5 text-base"><span className="flex items-center gap-1.5"><MapPin className="size-4" aria-hidden />{loc}</span><span className="flex items-center gap-1.5"><BedDouble className="size-4" aria-hidden />{bed}</span><span className="flex items-center gap-1.5"><Maximize className="size-4" aria-hidden />{area}</span></p></div>
                <p className="font-bodoni text-4xl leading-none text-[#cfae6e] md:text-6xl">{price}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Interlude() {
  return (
    <section className="relative h-[70vh] overflow-hidden">
      <Parallax offset={80} className="absolute inset-0"><Photo photo={p.gallery[4]} sizes="100vw" className="object-cover" frameClassName="absolute -inset-24" /></Parallax>
      <div className="absolute inset-0 bg-[#0f0e0c]/45" />
      <Reveal className="relative flex h-full items-center justify-center px-5 text-center">
        <p className="max-w-3xl font-bodoni text-[clamp(2rem,4.5vw,3.8rem)] leading-tight text-[#f4efe6] italic">“The best homes change hands quietly. Our job is to make sure you&apos;re in the room.”</p>
      </Reveal>
    </section>
  );
}

function Advisory() {
  const a = [
    [KeyRound, "Buyer representation", "Off-market search, due diligence and negotiation on your behalf."],
    [Landmark, "Discreet sales", "Private marketing to a vetted circle of 1,800 qualified buyers."],
    [LineChart, "Portfolio advisory", "Yield analysis and exits for family offices and NRIs."],
  ] as const;
  return (
    <section id="advisory" className="bg-[#f4efe6] px-5 py-28 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <h2 className="font-bodoni text-5xl text-[#0f0e0c] md:text-6xl">Advisory, not brokerage.</h2>
          <p className="mt-6 font-manrope text-[#0f0e0c]/65">One advisor, one client, one side of the table. Fees are agreed up front, never split with the other party.</p>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden"><Photo photo={p.tall} sizes="(min-width:1024px) 38vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <div className="space-y-10 self-center">
          {a.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="flex gap-6 border-t border-[#0f0e0c]/15 pt-8 font-manrope">
              <Icon className="size-8 shrink-0 text-[#a88848]" aria-hidden />
              <div><h3 className="font-bodoni text-3xl text-[#0f0e0c]">{t}</h3><p className="mt-2 text-[#0f0e0c]/65">{d}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section id="partners" className="bg-[#0f0e0c] px-5 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center"><h2 className="font-bodoni text-5xl text-[#f4efe6]">Your advisors</h2></Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {([[p.team[0], "Raghav Malhotra", "Founding Partner"], [p.team[1], "Karan Shetty", "Partner, Goa & Alibaug"], [p.team[2], "Imran Kazi", "Partner, NRI Desk"]] as const).map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.1} className="text-center font-manrope">
              <div className="relative mx-auto aspect-[3/4] max-w-xs overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 25vw, 80vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
              <h3 className="mt-6 font-bodoni text-2xl text-[#f4efe6]">{n}</h3>
              <p className="mt-1 text-xs tracking-[0.25em] text-[#cfae6e] uppercase">{r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Viewing() {
  return (
    <section id="viewing" className="border-t border-[#cfae6e]/25 bg-[#0f0e0c] px-5 py-28 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-bodoni text-5xl text-[#f4efe6] md:text-6xl">Arrange a private viewing</h2>
          <p className="mt-6 font-manrope text-[#f4efe6]/65">All enquiries are handled in confidence by a partner. Viewings are by appointment only.</p>
          <p className="mt-10 font-manrope text-sm leading-7 text-[#f4efe6]/70">Keystone House, Nepean Sea Road, Mumbai<br />+91 22 6655 4400 · private@keystone.in</p>
        </Reveal>
        <ContactForm
          className="font-manrope"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "interest", label: "Interest", type: "select", options: [...homes.map((h) => h[1] as string), "Buying — off-market search", "Selling my residence"], required: true, half: true },
            { name: "budget", label: "Budget", type: "select", options: ["₹10 – 20 Cr", "₹20 – 50 Cr", "₹50 Cr +"], half: true },
            { name: "note", label: "Note", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-[11px] tracking-[0.25em] text-[#cfae6e] uppercase"
          inputClassName="border-b border-[#f4efe6]/20 bg-transparent px-0 py-3 text-[#f4efe6] focus:border-[#cfae6e]"
          buttonClassName="w-full border border-[#cfae6e] py-4 text-xs tracking-[0.3em] text-[#cfae6e] uppercase hover:bg-[#cfae6e] hover:text-[#0f0e0c]"
          submitLabel="Request appointment"
          successClassName="text-[#f4efe6]"
          successTitle="Thank you"
          successMessage="A partner will contact you personally within one business day."
        />
      </div>
    </section>
  );
}

function Market() {
  const m: [string, string, string, number][] = [["Worli", "₹62,000", "+8.4%", 62], ["Bandra West", "₹58,500", "+6.1%", 58.5], ["Juhu", "₹54,000", "+5.7%", 54], ["Lower Parel", "₹47,200", "+9.2%", 47.2]];
  return (
    <section id="market" className="overflow-hidden bg-[#1d2a44] pt-20 font-manrope text-[#f4efe6] md:pt-28">
      <div className="mx-auto max-w-[96rem] px-5 md:px-10">
        <h2 className="max-w-[8em] font-bodoni text-[clamp(3rem,8vw,8.6rem)] leading-[0.88] tracking-[-0.045em]">Prime residential, this quarter</h2>
        <p className="mt-6 max-w-md text-lg">Each tower is as tall as its average price per square foot.</p>
      </div>
      {/* a skyline drawn to the price list */}
      <div className="mt-16 flex items-end gap-[2vw] border-b-8 border-[#0f0e0c] px-3 md:gap-[4vw] md:px-[5vw]">
        {m.map(([a, price, c, h], i) => (
          <div key={a} className="min-w-0 flex-1">
            <p className="font-bodoni text-[clamp(1.05rem,3.9vw,4.4rem)] leading-none tracking-[-0.04em]">{price}</p>
            <p className="mt-2 mb-4 text-sm leading-tight md:text-xl">{a} <span className="block text-[#f0d08e]">{c} year on year</span></p>
            <div className="relative overflow-hidden bg-[#0f0e0c]" style={{ height: `${h * 0.62}vh` }}>
              <Reveal variant="clip" duration={1.4} delay={i * 0.12} className="absolute inset-x-[8%] top-[4%] bottom-0"><span className="block size-full bg-[radial-gradient(circle_at_30%_20%,#ffe3a0,transparent_34%),radial-gradient(circle_at_80%_45%,#ffe3a0,transparent_30%),radial-gradient(circle_at_40%_78%,#ffe3a0,transparent_36%),linear-gradient(#5b4a2a,#5b4a2a)] [mask-image:repeating-linear-gradient(90deg,#000_0_66%,transparent_66%_100%),repeating-linear-gradient(#000_0_16px,transparent_16px_28px)] [mask-size:clamp(14px,2vw,30px)_100%,auto] [mask-composite:intersect]" /></Reveal>
            </div>
          </div>
        ))}
      </div>
      <p className="bg-[#0f0e0c] px-5 py-6 text-base md:px-10">Indicative carpet-area figures from our own transactions and listings. Not investment advice.</p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f0e0c] px-5 py-10 font-manrope text-xs text-[#f4efe6]/45 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#f4efe6]/10 pt-8 md:flex-row">
        <p className="font-bodoni text-lg tracking-[0.25em] text-[#f4efe6]">KEYSTONE</p>
        <p>MahaRERA Agent Reg. No. A51900014422</p>
        <p>© 2026 Keystone Realty Advisors LLP</p>
      </div>
    </footer>
  );
}

export default function Professional09() {
  return (
    <div className="bg-[#0f0e0c]">
      <Header />
      <main>
        <Hero />
        <Residences />
        <Interlude />
        <Advisory />
        <Partners />
        <Market />
        <Viewing />
      </main>
      <Footer />
    </div>
  );
}
