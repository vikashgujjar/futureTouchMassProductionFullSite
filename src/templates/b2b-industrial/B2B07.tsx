import { BadgeCheck, Factory, Leaf, Ship, Sprout, Wheat } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* AgroPure Foods — "Agri Wholesale": fresh green, harvest yellow, wavy field lines, farm-to-pack chain. Young Serif + Rubik. */

const p = getPhotos("b2b-07");
const links = [
  { label: "Products", href: "#products" },
  { label: "Farm to pack", href: "#chain" },
  { label: "Calendar", href: "#calendar" },
  { label: "Bulk enquiry", href: "#enquiry" },
];

const products = [
  ["Basmati rice", "1121 Sella, Pusa, Traditional", "25 t", "#e9c46a"],
  ["Wheat & atta", "MP Sharbati, Lokwan, chakki atta", "20 t", "#d4a373"],
  ["Pulses", "Toor, moong, chana, masoor dal", "10 t", "#f4a261"],
  ["Whole spices", "Cumin, coriander, turmeric fingers", "5 t", "#bc6c25"],
  ["Maize", "Feed and starch grade, < 14% moisture", "50 t", "#ffd166"],
  ["Oilseeds", "Mustard, soybean, groundnut", "20 t", "#8a9a5b"],
];
const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const crops: [string, number[]][] = [["Wheat", [2, 3, 4]], ["Basmati", [9, 10, 11]], ["Maize", [8, 9, 10]], ["Chana", [1, 2, 3]], ["Mustard", [1, 2]], ["Turmeric", [0, 1, 2]]];

function Header() {
  return (
    <header className="bg-[#f6f8ee] font-rubik">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-young-serif text-2xl text-[#1d2a14]">
          <span className="grid size-10 place-items-center rounded-full bg-[#3f7d20] text-[#f6f8ee]"><Sprout className="size-5" aria-hidden /></span> AgroPure
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-[#1d2a14]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#3f7d20]">{l.label}</a>)}
          <a href="#enquiry" className="rounded-full bg-[#3f7d20] px-5 py-2.5 text-white hover:bg-[#1d2a14]">Bulk enquiry</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#1d2a14]" panelClassName="rounded-t-[2rem] bg-[#f6f8ee] text-[#1d2a14]" linkClassName="font-young-serif text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  const plots = [
    ["M0 0H420L360 210 0 250Z", "#d9a441", 12], ["M420 0H760L720 180 360 210Z", "#7fa650", -34], ["M760 0H1120L1150 220 720 180Z", "#c98a3c", 70], ["M1120 0H1440V190L1150 220Z", "#4f8a34", 8],
    ["M0 250 360 210 300 520 0 560Z", "#5c9440", 62], ["M1150 220 1440 190V500L1190 540Z", "#e3bf58", -20], ["M0 560 300 520 340 860H0Z", "#e8c765", -8], ["M1190 540 1440 500V860H1120Z", "#8a5a2c", 36],
    ["M300 520 740 560 720 860H340Z", "#3f7d20", 80], ["M740 560 1190 540 1120 860H720Z", "#d9a441", 20],
  ] as const;
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#1d2a14]">
      {/* the country from the air, one crop to a field */}
      <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full" aria-hidden>
        <defs>{plots.map(([, , a], i) => <pattern key={i} id={`b7-${i}`} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><path d="M0 0H22" stroke="#1d2a14" strokeOpacity="0.32" strokeWidth="9" /></pattern>)}</defs>
        {plots.map(([d, c], i) => <g key={d} className="fx-pop" style={{ ...vars({ "--fx-d": `${i * 0.06}s` }), transformBox: "fill-box", transformOrigin: "center" }}><path d={d} fill={c} /><path d={d} fill={`url(#b7-${i})`} stroke="#f6f0d8" strokeWidth="7" /></g>)}
        <g className="animate-[lap_26s_linear_infinite]" style={{ offsetPath: 'path("M-40 236 360 208 722 180 1152 220 1192 540 1120 880 1500 880 1500 -60 1120 -40 1152 220 1192 540 740 560 300 520 0 560 -60 560")' }}>
          <ellipse cx="-34" rx="50" ry="12" fill="#f6f0d8" fillOpacity="0.4" /><rect x="-30" y="-13" width="44" height="26" rx="5" fill="#c0291d" /><rect x="-22" y="-10" width="20" height="20" rx="3" fill="#7c1710" /><g fill="#141b0e"><rect x="-32" y="-22" width="24" height="9" rx="3" /><rect x="-32" y="13" width="24" height="9" rx="3" /><rect x="4" y="-18" width="13" height="6" rx="2" /><rect x="4" y="12" width="13" height="6" rx="2" /></g>
        </g>
      </svg>
      <div className="mx-auto grid max-w-[96rem] gap-6 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-[1.6fr_1fr] lg:items-end">
        <div className="bg-[#1d2a14] p-7 text-[#f6f8ee] md:p-12">
          <p className="flex items-center gap-2 font-rubik text-lg font-medium text-[#ffd166]"><Wheat className="size-5" aria-hidden /> Rabi 2026 wheat arrivals open</p>
          <h1 className="mt-5 font-young-serif text-[clamp(3rem,8vw,8.2rem)] leading-[0.88] tracking-[-0.045em]">From 9,000 farms to your factory floor.</h1>
          <p className="mt-7 max-w-xl font-rubik text-xl">Cleaned, graded and sortexed grains, pulses and spices for food processors, exporters and institutional buyers.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-rubik text-lg font-medium">
            <a href="#products" className="rounded-full bg-[#ffd166] px-8 py-4 text-[#1d2a14] hover:bg-white">View products</a>
            <a href="#enquiry" className="rounded-full border-2 border-[#f6f8ee] px-8 py-4 hover:bg-[#f6f8ee] hover:text-[#1d2a14]">Request samples</a>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden border-[7px] border-[#f6f0d8] max-lg:hidden"><Photo photo={p.gallery[5]} priority sizes="34vw" className="object-cover" frameClassName="absolute inset-0" /></div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="overflow-hidden bg-[#f6f8ee] px-5 py-24 text-[#1d2a14] md:px-10 md:py-32">
      <div className="mx-auto max-w-[96rem]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-young-serif text-6xl leading-[0.88] tracking-[-0.045em] md:text-9xl">What we supply</h2>
          <p className="font-rubik text-lg">Minimum order shown per lot · ex-Indore warehouse</p>
        </div>
        {/* open sacks, heaped to the top */}
        <ul className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(([n, d, moq, c], i) => (
            <li key={n} className="group relative">
              <Reveal delay={(i % 3) * 0.08}>
                <div className="relative mx-[9%] -mb-7 h-28 rounded-[50%_50%_0_0/100%_100%_0_0] transition-transform duration-500 group-hover:-translate-y-3 group-hover:scale-y-110" style={{ backgroundColor: c, backgroundImage: "radial-gradient(ellipse 5px 9px at 30% 30%,#ffffff88 40%,transparent 42%),radial-gradient(ellipse 5px 9px at 75% 70%,#00000030 40%,transparent 42%)", backgroundSize: "18px 22px" }} aria-hidden />
                <div className="relative rounded-[1.2rem_1.2rem_3rem_3rem] bg-[#c8a472] px-7 pt-14 pb-10 text-[#2a1b0a] [background-image:repeating-linear-gradient(0deg,#0000000e_0_2px,transparent_2px_6px),repeating-linear-gradient(90deg,#0000000e_0_2px,transparent_2px_6px)]">
                  <span className="absolute inset-x-[-2%] top-0 h-9 rounded-full bg-[#b58f5c] shadow-[0_6px_0_#0002]" aria-hidden />
                  <h3 className="font-young-serif text-4xl tracking-tight md:text-5xl">{n}</h3>
                  <p className="mt-2 font-rubik text-lg">{d}</p>
                  <p className="mt-6 w-fit border-y-4 border-[#2a1b0a] py-1 font-rubik text-2xl font-semibold">MOQ {moq}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Chain() {
  const c = [
    [Sprout, "Sourced", "Direct from 9,000 farmers via 42 FPOs in MP and Rajasthan.", p.gallery[3]],
    [Wheat, "Harvested", "Moisture-checked at the farm gate; paid within 48 hours.", p.gallery[2]],
    [Factory, "Processed", "Destoned, sortexed and graded in our Indore plant.", p.hero],
    [Ship, "Shipped", "Bagged in 25–50 kg PP or jumbo bags, by rail, road or container.", p.cta],
  ] as const;
  return (
    <section id="chain" className="bg-[#3f7d20] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-young-serif text-5xl text-[#f6f8ee]">Farm to pack, fully traced</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {c.map(([Icon, t, d, ph], i) => (
            <Reveal key={t} delay={i * 0.08} className="font-rubik">
              <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo photo={ph} sizes="(min-width:768px) 24vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <p className="mt-5 flex items-center gap-2 text-sm font-medium text-[#ffd166]"><Icon className="size-4" aria-hidden /> Step {i + 1}</p>
              <h3 className="mt-1 font-young-serif text-2xl text-[#f6f8ee]">{t}</h3>
              <p className="mt-1 text-sm text-[#f6f8ee]/75">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Calendar() {
  return (
    <section id="calendar" className="bg-[#f6f8ee] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <h2 className="font-young-serif text-5xl text-[#1d2a14]">Harvest calendar</h2>
          <p className="mt-4 font-rubik text-[#1d2a14]/65">Fresh-crop arrival windows. Book forward contracts 60 days ahead for the best rates.</p>
          <ul className="mt-8 space-y-3 font-rubik text-sm">
            {[[BadgeCheck, "FSSAI licensed · APEDA registered"], [Leaf, "India Organic & NPOP certified lots"], [BadgeCheck, "Lab reports for aflatoxin & pesticide residue"]].map(([Icon, t]) => {
              const I = Icon as typeof Leaf;
              return <li key={t as string} className="flex items-center gap-3 text-[#1d2a14]"><I className="size-5 text-[#3f7d20]" aria-hidden />{t as string}</li>;
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="overflow-x-auto rounded-3xl bg-white p-5 shadow-sm">
          <table className="w-full min-w-[520px] font-rubik text-sm">
            <thead><tr><th className="py-2 text-left font-medium text-[#1d2a14]/60">Crop</th>{months.map((m, i) => <th key={i} className="w-8 py-2 text-center font-medium text-[#1d2a14]/60">{m}</th>)}</tr></thead>
            <tbody>
              {crops.map(([c, on]) => (
                <tr key={c} className="border-t border-[#1d2a14]/5">
                  <td className="py-3 font-medium text-[#1d2a14]">{c}</td>
                  {months.map((_, i) => <td key={i} className="py-3"><span className={`mx-auto block h-4 rounded-full ${on.includes(i) ? "bg-[#3f7d20]" : "bg-[#1d2a14]/5"}`} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

function Enquiry() {
  return (
    <section id="enquiry" className="bg-[#ffd166] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-young-serif text-5xl text-[#1d2a14]">Bulk enquiry & samples</h2>
          <p className="mt-4 font-rubik text-[#1d2a14]/75">1 kg samples couriered free to registered buyers. Daily rate sheet by WhatsApp.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem]"><Photo photo={p.s.warehouse} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-[#f6f8ee] p-6 font-rubik md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "phone", label: "WhatsApp number", type: "tel", required: true, half: true },
            { name: "product", label: "Product", type: "select", options: products.map((x) => x[0]), required: true, half: true },
            { name: "qty", label: "Monthly quantity (t)", type: "number", required: true, half: true },
            { name: "buyer", label: "You are a", type: "select", options: ["Food processor", "Exporter", "Wholesaler", "Institution / caterer"] },
            { name: "spec", label: "Grade, packing & delivery", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-medium text-[#1d2a14]"
          inputClassName="rounded-xl border border-[#1d2a14]/15 bg-white px-4 py-3 text-[#1d2a14] focus:border-[#3f7d20]"
          buttonClassName="w-full rounded-full bg-[#3f7d20] py-4 font-medium text-white hover:bg-[#1d2a14]"
          submitLabel="Send enquiry"
          successClassName="text-[#1d2a14]"
          successTitle="Thank you 🌾"
          successMessage="Our trade desk will WhatsApp today's rates and arrange samples."
        />
      </div>
    </section>
  );
}

function Quality() {
  const q = [
    ["Moisture tested", "Every lot checked below 12% before packing.", "md:w-full"],
    ["Sortex cleaned", "Optical sorting removes stones, husk and discoloured grain.", "md:w-[86%]"],
    ["Pesticide screened", "Residue testing at an accredited third-party lab.", "md:w-[72%]"],
    ["Lot traceability", "Batch code links each bag to its farm cluster and harvest date.", "md:w-[58%]"],
  ];
  return (
    <section id="quality" className="overflow-hidden bg-[#ffd166] px-5 py-24 text-[#1d2a14] md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-young-serif text-6xl leading-[0.88] tracking-[-0.045em] md:text-9xl">Quality you can trace</h2>
        {/* four sieves: each catches what the last let through */}
        <ol className="mt-20 flex flex-col items-center gap-14">
          {q.map(([t, d, w], i) => (
            <li key={t} className={`relative w-full ${w}`}>
              <div className="absolute inset-x-[12%] -top-12 h-14" aria-hidden>{Array.from({ length: 14 - i * 3 }, (_, k) => <span key={k} className="absolute top-0 h-3.5 w-2 animate-[drip-fall_1.5s_ease-in_infinite] rounded-full bg-[#8a5a2c]" style={{ left: `${(k * 100) / (14 - i * 3)}%`, animationDelay: `${(k * 0.37) % 1.5}s` }} />)}</div>
              <div className="border-x-[10px] border-t-[10px] border-[#7a4a1e] bg-[#fff6dc] px-6 py-7 md:flex md:items-center md:justify-between md:gap-8 md:px-10"><h3 className="font-young-serif text-3xl whitespace-nowrap md:text-4xl">{t}</h3><p className="mt-1 max-w-sm font-rubik text-lg md:mt-0">{d}</p></div>
              <div className="h-5 bg-[#7a4a1e]" style={{ backgroundImage: `radial-gradient(circle,#ffd166 0 ${5 - i}px,transparent ${5.5 - i}px)`, backgroundSize: `${20 - i * 4}px 20px` }} aria-hidden />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#3f7d20] px-5 py-24 font-rubik text-[#f6f8ee] md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-young-serif text-5xl">Buyer questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What's the minimum order?", content: "One tonne per product for domestic buyers, and one 20-ft container for export." },
              { title: "Do you offer private labelling?", content: "Yes. We pack in your branded bags from 1 kg to 50 kg, with FSSAI labelling handled by us." },
              { title: "Can I get a sample first?", content: "Free 1 kg samples of up to three products, couriered within two days." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-[#f6f8ee]/10"
            buttonClassName="px-6 py-5 font-semibold"
            panelClassName="px-6 pb-5 text-[#f6f8ee]/80"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1d2a14] px-5 py-10 font-rubik text-sm text-[#f6f8ee]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-young-serif text-xl text-[#f6f8ee]">AgroPure Foods Pvt. Ltd.</p>
        <p>Sanwer Road Industrial Area, Indore 452015</p>
        <p>FSSAI Lic. 11425998000312</p>
      </div>
    </footer>
  );
}

export default function B2B07() {
  return (
    <div className="bg-[#f6f8ee]">
      <Header />
      <main>
        <Hero />
        <Products />
        <Chain />
        <Calendar />
        <Quality />
        <Faq />
        <Enquiry />
      </main>
      <Footer />
    </div>
  );
}
