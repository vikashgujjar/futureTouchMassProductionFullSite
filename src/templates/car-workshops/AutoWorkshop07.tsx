import { ArrowUp, CircleDot, Clock, MapPin, Phone, Ruler, ShieldCheck, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { TyreFinder } from "@/templates/widgets";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Highway Tyres & Alignment — "Utility Grid": blue & yellow retail grid, tyre-size finder, branches. */

const p = getPhotos("auto-workshop-07");
const links = [
  { label: "Tyre finder", href: "#finder" },
  { label: "Services", href: "#services" },
  { label: "Branches", href: "#branches" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 font-rubik">
      <div className="bg-[#ffc727] text-sm font-medium text-[#0b3d91]">
        <div className="mx-auto flex max-w-7xl justify-between px-5 py-1.5">
          <span>Free nitrogen top-up at all 6 branches</span>
          <a href="tel:18004199900" className="hidden md:inline">Toll-free 1800 419 9900</a>
        </div>
      </div>
      <div className="bg-[#0b3d91]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-oswald text-2xl font-bold text-white uppercase">
            <CircleDot className="size-7 text-[#ffc727]" aria-hidden /> Highway<span className="text-[#ffc727]">Tyres</span>
          </a>
          <nav aria-label="Primary" className="hidden gap-1 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="px-4 py-2 font-oswald tracking-wide text-white uppercase hover:bg-[#ffc727] hover:text-[#0b3d91]">
                {l.label}
              </a>
            ))}
          </nav>
          <MobileMenu links={links} variant="dropdown" buttonClassName="text-white" panelClassName="bg-[#0b3d91] text-white" linkClassName="font-oswald text-2xl uppercase" />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#0b3d91] font-rubik text-white">
      <div className="relative min-h-[88svh]">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-20 mix-blend-luminosity" />
        <div className="relative mx-auto max-w-[1500px] px-5 pt-14">
          <h1 className="font-oswald text-[clamp(3.6rem,11vw,11.4rem)] leading-[0.86] font-bold tracking-[-0.04em] uppercase">
            <Reveal as="span" variant="left" className="block">Right tyre.</Reveal>
            <Reveal as="span" variant="left" delay={0.1} className="block text-[#ffc727]">Right price.</Reveal>
            <Reveal as="span" variant="left" delay={0.2} className="block">Right now.</Reveal>
          </h1>
          <div className="relative z-20 mt-8 max-w-md pb-40">
            <p className="text-lg text-white/90">40+ brands in stock, 3D wheel alignment and balancing in 45 minutes across Tamil Nadu&apos;s highways.</p>
            <a href="#finder" className="mt-6 inline-flex items-center gap-2 bg-[#ffc727] px-7 py-4 font-oswald text-xl text-[#0b3d91] uppercase transition hover:bg-white"><Ruler className="size-5" aria-hidden /> Find my tyre size</a>
          </div>
        </div>
        {/* the tyre rolls in and settles, then turns with the scroll */}
        <div className="pointer-events-none absolute right-[-22vw] bottom-9 z-10 w-[74vw] animate-[tyre-in_1.8s_cubic-bezier(.2,.8,.2,1)_both] md:right-[-6vw] md:w-[min(46vw,42rem)]">
          <div className="fx-turn" style={vars({ "--fx-from": "-120deg", "--fx-to": "240deg" })}><Tyre className="w-full drop-shadow-2xl" /></div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-[#14181f]" aria-hidden><div className="mt-7 h-2 bg-[repeating-linear-gradient(90deg,#fff_0_80px,transparent_80px_150px)]" /></div>
      </div>
      <ul className="mx-auto grid max-w-[1500px] grid-cols-2 bg-[#ffc727] md:grid-cols-4">
        {[
          { I: Truck, t: "Free fitting on 4 tyres" }, { I: ShieldCheck, t: "Road-hazard warranty" }, { I: Clock, t: "45-min alignment" }, { I: MapPin, t: "6 highway branches" },
        ].map(({ I, t }) => (
          <li key={t} className="flex items-center gap-3 border-r border-[#0b3d91]/20 px-5 py-5 font-oswald text-lg text-[#0b3d91] uppercase last:border-r-0"><I className="size-6 shrink-0" aria-hidden /> {t}</li>
        ))}
      </ul>
    </section>
  );
}

function Finder() {
  return (
    <section id="finder" className="bg-[#eef2f9] px-5 py-20 font-rubik">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 font-oswald text-5xl font-bold text-[#0b3d91] uppercase">Tyre finder</h2>
        <TyreFinder />
      </div>
    </section>
  );
}

function Services() {
  const s = [
    { t: "3D wheel alignment", pr: "₹699", photo: p.s.tyres },
    { t: "Computerised balancing", pr: "₹399", photo: p.s.repair },
    { t: "Nitrogen filling", pr: "Free", photo: p.gallery[0] },
    { t: "Puncture & sidewall check", pr: "₹149", photo: p.s.diagnostics },
    { t: "Alloy wheel repair", pr: "₹1,800", photo: p.gallery[1] },
    { t: "Suspension check", pr: "₹299", photo: p.s.oil },
  ];
  return (
    <section id="services" className="bg-white px-5 py-20 font-rubik">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-oswald text-5xl font-bold text-[#0b3d91] uppercase">Workshop services</h2>
        <Stagger className="mt-10 grid grid-cols-2 gap-px bg-[#0b3d91]/15 md:grid-cols-3">
          {s.map((x) => (
            <StaggerItem key={x.t} className="group bg-white">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 50vw" frameClassName="aspect-[16/10]" />
              <div className="flex items-center justify-between gap-3 p-5">
                <h3 className="font-oswald text-xl text-[#0b3d91] uppercase">{x.t}</h3>
                <span className="shrink-0 bg-[#ffc727] px-2 py-1 font-oswald text-[#0b3d91]">{x.pr}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Branches() {
  const b = [
    ["Chennai — GST Road", "Tambaram, near Toll Plaza", "044 2226 1100"],
    ["Chennai — OMR", "Thoraipakkam, 200 ft Road", "044 2496 7700"],
    ["Chengalpattu", "NH-32, Paranur", "044 2742 3300"],
    ["Villupuram", "Trichy Highway bypass", "04146 22 4400"],
    ["Tiruchirappalli", "Madurai Road, Mannarpuram", "0431 241 8800"],
    ["Madurai", "Ring Road, Mattuthavani", "0452 258 5500"],
  ];
  return (
    <section id="branches" className="bg-[#0b3d91] px-5 py-20 font-rubik text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-oswald text-5xl font-bold uppercase">Branches</h2>
          <p className="text-white/70">Open 7am – 10pm, 365 days · NH-32 &amp; NH-38</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {b.map(([n, a, ph], i) => (
            <Reveal key={n} delay={(i % 3) * 0.08} className="border-2 border-white/15 p-6 hover:border-[#ffc727]">
              <p className="font-oswald text-sm text-[#ffc727]">BRANCH {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-oswald text-2xl uppercase">{n}</h3>
              <p className="mt-1 text-white/70">{a}</p>
              <a href={`tel:${ph.replace(/\s/g, "")}`} className="mt-4 inline-flex items-center gap-2 text-[#ffc727] hover:underline">
                <Phone className="size-4" aria-hidden /> {ph}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#ffc727] px-5 py-20 font-rubik">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-oswald text-5xl font-bold text-[#0b3d91] uppercase">Book a fitting</h2>
          <p className="mt-3 text-lg text-[#0b3d91]/80">Reserve tyres in stock and a bay at your nearest branch.</p>
          <Photo photo={p.about} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="mt-8 aspect-[16/9] border-4 border-[#0b3d91]" />
        </div>
        <ContactForm
          className="bg-white p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "size", label: "Tyre size (e.g. 185/65 R15)", type: "text", required: true, half: true },
            { name: "qty", label: "Quantity", type: "select", options: ["1", "2", "4", "5 (incl. spare)"], required: true, half: true },
            { name: "branch", label: "Branch", type: "select", options: ["Chennai — GST Road", "Chennai — OMR", "Chengalpattu", "Villupuram", "Tiruchirappalli", "Madurai"], required: true },
          ]}
          labelClassName="font-oswald tracking-wide text-[#0b3d91] uppercase"
          inputClassName="border-2 border-[#0b3d91]/20 px-4 py-3 text-[#0b3d91] focus:border-[#0b3d91]"
          buttonClassName="w-full bg-[#0b3d91] py-4 font-oswald text-xl text-white uppercase hover:bg-[#082c6a]"
          submitLabel="Reserve fitting"
          successTitle="Reserved!"
          successMessage="Your tyres are held for 48 hours. The branch will call to confirm a bay."
        />
      </div>
    </section>
  );
}

function Offers() {
  const o = [
    ["Buy 3, get 1 free", "On selected 15\" and 16\" tyres this month.", "TYRE4", "Exit 4"],
    ["Alignment + balancing", "₹999 instead of ₹1,400 with any tyre purchase.", "ALIGN999", "Ahead 999"],
    ["Free nitrogen for life", "On every tyre fitted at our branches.", "AUTO", "Straight on"],
  ];
  return (
    <section id="offers" className="overflow-clip bg-[linear-gradient(#9ec8f2,#e9f3fd_70%)] px-5 pt-20 font-rubik">
      <h2 className="text-center font-oswald text-5xl font-bold tracking-tight text-[#0b3d91] uppercase md:text-8xl">Offers ahead</h2>
      {/* an overhead highway gantry */}
      <div className="relative mx-auto mt-14 max-w-[1400px]">
        <div className="absolute inset-x-[-3rem] top-0 h-8 bg-[repeating-linear-gradient(60deg,#7a8699_0_5px,transparent_5px_26px),repeating-linear-gradient(-60deg,#7a8699_0_5px,transparent_5px_26px)] border-y-[6px] border-[#7a8699]" aria-hidden />
        <span className="absolute top-0 bottom-0 -left-2 hidden w-5 bg-[linear-gradient(90deg,#6b7789,#b7c1d0,#6b7789)] md:block" aria-hidden /><span className="absolute top-0 -right-2 bottom-0 hidden w-5 bg-[linear-gradient(90deg,#6b7789,#b7c1d0,#6b7789)] md:block" aria-hidden />
        <div className="relative grid gap-6 pt-6 pb-24 md:grid-cols-3 md:px-10 md:pb-44">
          {o.map(([t, d, c, ex], i) => (
            <div key={t} className="fx-sway" style={vars({ "--fx-deg": "0.7deg", "--fx-t": `${3 + i * 0.5}s` })}>
              <Reveal variant="down" delay={i * 0.12}>
                <div className="rounded-xl bg-[#0b6b3a] p-2 text-white shadow-[0_18px_30px_-12px_#082c6a88]">
                  <div className="flex min-h-[15rem] flex-col rounded-lg border-[3px] border-white p-5">
                    <p className="flex items-center justify-between font-oswald text-sm uppercase">{ex} <ArrowUp className="size-8" strokeWidth={3} aria-hidden /></p>
                    <h3 className="mt-2 font-oswald text-4xl leading-none font-bold uppercase">{t}</h3>
                    <p className="mt-3 flex-1">{d}</p>
                    <p className="mt-4 w-fit rounded bg-[#ffc727] px-3 py-1 font-bold text-[#082c6a]">Code: {c}</p>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
      <div className="-mx-5 h-20 bg-[#14181f]" aria-hidden><div className="translate-y-9 h-2 bg-[repeating-linear-gradient(90deg,#ffc727_0_80px,transparent_80px_150px)]" /></div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-20 font-rubik">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 font-oswald text-5xl font-bold text-[#0b3d91] uppercase">Tyre FAQ</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "How often should I get wheel alignment?", content: "Every 5,000 km, after fitting new tyres, or sooner if your steering pulls or the tyres wear unevenly." },
              { title: "When do tyres need replacing?", content: "At 1.6 mm tread depth (the legal minimum) or around 5–6 years of age, whichever comes first. We check both for free." },
              { title: "Do you fit tyres bought online?", content: "Yes. Fitting, balancing and valve replacement for tyres bought elsewhere is ₹250 per tyre." },
            ]}
            itemClassName="border-b-2 border-[#0b3d91]/15"
            buttonClassName="py-5 font-oswald text-xl font-bold text-[#0b3d91] uppercase"
            panelClassName="pb-5 text-[#082c6a]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Tyre({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <circle cx="200" cy="200" r="198" fill="#14181f" />
      {Array.from({ length: 48 }).map((_, i) => (<path key={i} d="M194 2h12l-3 26h-12Z" fill="#2d343f" transform={`rotate(${i * 7.5} 200 200)`} />))}
      <circle cx="200" cy="200" r="150" fill="none" stroke="#fff" strokeWidth="3" />
      <defs><path id="tyre-text" d="M200 200m-158 0a158 158 0 1 1 316 0a158 158 0 1 1-316 0" /></defs>
      <text className="font-oswald" fontSize="19" fontWeight="700" letterSpacing="5" fill="#fff"><textPath href="#tyre-text">HIGHWAY TYRES · 185/65 R15 · 88H · RADIAL TUBELESS · HIGHWAY TYRES · 205/55 R16 ·</textPath></text>
      <circle cx="200" cy="200" r="132" fill="#cfd6e2" />
      {Array.from({ length: 5 }).map((_, i) => (<path key={i} d="M188 200 172 76h56l-16 124Z" fill="#8b97ab" stroke="#5d6a80" strokeWidth="2" transform={`rotate(${i * 72} 200 200)`} />))}
      <circle cx="200" cy="200" r="34" fill="#ffc727" stroke="#0b3d91" strokeWidth="6" />
      {Array.from({ length: 5 }).map((_, i) => (<circle key={i} cx="200" cy="180" r="4" fill="#0b3d91" transform={`rotate(${i * 72} 200 200)`} />))}
    </svg>
  );
}

function Footer() {
  return (
    <footer className="bg-[#082c6a] px-5 py-12 font-rubik text-sm text-white/60">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <p className="font-oswald text-2xl text-white uppercase">
          Highway<span className="text-[#ffc727]">Tyres</span>
        </p>
        <p>Head office: 88 Anna Salai, Guindy, Chennai 600032</p>
        <p>
          <a href="tel:18004199900" className="hover:text-white">1800 419 9900</a>
          <br />
          <a href="mailto:care@highwaytyres.in" className="hover:text-white">care@highwaytyres.in</a>
        </p>
        <p>© 2026 Highway Tyres &amp; Alignment Pvt. Ltd.</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop07() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Finder />
        <Services />
        <Branches />
        <Offers />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
