import { Bug, Home, Shield, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* PestShield — "Protection Bold": near-black, shield green, heavy type, treatment plans per pest. Archivo Black + Inter Tight. */

const p = getPhotos("home-service-02");
const links = [
  { label: "Pests", href: "#pests" },
  { label: "Process", href: "#process" },
  { label: "Plans", href: "#plans" },
  { label: "Inspection", href: "#inspect" },
];

const pests = [
  { label: "Ants", ph: p.gallery[5], t: "Ant gel baiting", d: "Colony-targeting gel placed in entry points. Workers carry it back and the nest collapses within 7–10 days.", warranty: "90-day warranty", price: "₹1,299" },
  { label: "Flies & mosquitoes", ph: p.gallery[3], t: "Fly & mosquito control", d: "Larvicide in drains and stagnant water, residual spray on resting surfaces and UV traps for kitchens.", warranty: "30-day warranty", price: "₹1,599" },
  { label: "Cockroaches", ph: p.about, t: "Odourless cockroach gel", d: "No need to empty cupboards. Gel spots in hinges and appliance backs, plus a follow-up visit at day 15.", warranty: "90-day warranty", price: "₹1,199" },
  { label: "Termites", ph: p.s.pest, t: "Drill-fill-seal termite barrier", d: "Chemical barrier injected along walls and woodwork. Ideal before monsoon or during renovation.", warranty: "5-year warranty", price: "from ₹6,500" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#5dd62c]/20 bg-[#0f1a12] font-inter-tight">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-archivo-black text-xl text-[#f4f7f2] uppercase">
          <Shield className="size-7 fill-[#5dd62c] text-[#5dd62c]" aria-hidden /> PestShield
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#f4f7f2]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#5dd62c]">{l.label}</a>)}
          <a href="#inspect" className="bg-[#5dd62c] px-5 py-2.5 font-bold text-[#0f1a12] hover:bg-white">Free inspection</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#5dd62c]" panelClassName="bg-[#0f1a12] text-[#f4f7f2]" linkClassName="font-archivo-black text-3xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0f1a12] pt-10 pb-20 text-[#f4f7f2]">
      <h1 className="px-5 font-archivo-black text-[clamp(3rem,12.2vw,13rem)] leading-[0.86] tracking-[-0.05em] uppercase md:px-10">
        <span className="block">Pests out.</span>
        {/* and there they go */}
        <span className="relative -mx-5 my-2 block h-14 bg-[#f4f7f2] text-[#0f1a12] md:-mx-10 md:h-24" aria-hidden>
          <svg viewBox="0 0 1440 96" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
            {Array.from({ length: 12 }, (_, i) => (
              <g key={i} className="animate-[lap_16s_linear_infinite]" style={{ offsetPath: 'path("M-60 50C140 20 260 78 460 48S820 24 1000 52 1300 70 1500 44")', animationDelay: `${-i * 1.333}s` }}><Ant /></g>
            ))}
          </svg>
        </span>
        <span className="block text-right text-[#5dd62c]">Peace in.</span>
      </h1>
      <div className="mx-auto mt-10 grid max-w-[92rem] items-center gap-12 px-5 md:grid-cols-[1fr_1fr] md:px-10">
        <div className="font-inter-tight">
          <p className="flex items-center gap-2 font-semibold text-[#5dd62c]"><ShieldCheck className="size-5" aria-hidden /> Govt. licensed · CIB&amp;RC approved chemicals</p>
          <p className="mt-5 max-w-lg text-2xl leading-snug">Odourless, child- and pet-safe treatments for homes, restaurants and offices across Chennai. Backed by written warranties.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-bold">
            <a href="#inspect" className="bg-[#5dd62c] px-7 py-4 text-[#0f1a12] hover:bg-white">Book free inspection</a>
            <a href="#pests" className="border-2 border-[#f4f7f2] px-7 py-4 hover:border-[#5dd62c] hover:text-[#5dd62c]">Find your pest</a>
          </div>
        </div>
        {/* caught under the magnifying glass */}
        <div className="fx-sway relative mx-auto w-[82%] max-w-[34rem] md:-mt-4" style={vars({ "--fx-deg": "3deg", "--fx-t": "6s", "--fx-o": "100% 100%" })}>
          <span className="absolute top-[82%] left-[78%] h-14 w-[46%] origin-left rotate-45 rounded-full bg-[#5dd62c] md:h-20" aria-hidden />
          <div className="relative aspect-square overflow-hidden rounded-full border-[14px] border-[#5dd62c] md:border-[24px]">
            <Photo photo={p.gallery[2]} priority sizes="(min-width:768px) 34rem, 82vw" className="scale-125 object-cover" frameClassName="absolute inset-0" />
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_28%_22%,#ffffff88_0_7%,transparent_22%)] shadow-[inset_0_0_60px_#000a]" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

function Pests() {
  return (
    <section id="pests" className="bg-[#f4f7f2] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-archivo-black text-4xl text-[#0f1a12] uppercase md:text-6xl">Pick your pest</h2></Reveal>
        <Tabs
          listClassName="mt-10 flex flex-wrap gap-2 font-inter-tight"
          tabClassName="border-2 border-[#0f1a12] px-5 py-2.5 text-sm font-bold text-[#0f1a12] uppercase"
          activeClassName="text-[#0f1a12]!"
          indicatorClassName="bg-[#5dd62c]"
          panelClassName="mt-10"
          tabs={pests.map((x) => ({
            label: x.label,
            content: (
              <div className="grid items-stretch gap-0 border-2 border-[#0f1a12] bg-white md:grid-cols-2">
                <div className="relative min-h-[280px]">
                  <Photo photo={x.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
                <div className="p-8 font-inter-tight">
                  <Bug className="size-8 text-[#3fa11a]" aria-hidden />
                  <h3 className="mt-4 font-archivo-black text-3xl text-[#0f1a12] uppercase">{x.t}</h3>
                  <p className="mt-3 text-[#0f1a12]/70">{x.d}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <span className="bg-[#0f1a12] px-4 py-2 font-bold text-[#5dd62c]">{x.price}</span>
                    <span className="border-2 border-[#0f1a12] px-4 py-2 font-bold text-[#0f1a12]">{x.warranty}</span>
                  </div>
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["30 min", "Inspect", "A certified technician finds entry points and nests — free, 30 minutes."],
    ["1 visit", "Treat", "Targeted gel, spray or barrier treatment with odourless chemicals."],
    ["2 hrs", "Safe again", "Kids and pets back in the room two hours after treatment."],
    ["Free", "Follow up", "A free check visit, plus a warranty you can call on anytime."],
  ] as const;
  return (
    <section id="process" className="bg-[#5dd62c] px-5 py-24 text-[#0f1a12] md:px-10 md:py-32">
      <div className="mx-auto max-w-[92rem]">
        <h2 className="font-archivo-black text-5xl leading-[0.9] tracking-[-0.04em] uppercase md:text-8xl">How it works</h2>
        <ol className="mt-12 border-t-[6px] border-[#0f1a12]">
          {steps.map(([n, t, d], i) => (
            <li key={t} className="group grid items-center gap-x-10 gap-y-2 border-b-[6px] border-[#0f1a12] py-6 transition-colors hover:bg-[#0f1a12] hover:text-[#5dd62c] md:grid-cols-[1.3fr_1fr_1.2fr]">
              <Reveal variant="left" delay={i * 0.05}><p className="font-archivo-black text-[clamp(3.6rem,9.5vw,9.5rem)] leading-[0.85] tracking-[-0.06em] whitespace-nowrap uppercase transition-transform duration-500 group-hover:translate-x-4">{n}</p></Reveal>
              <h3 className="font-archivo-black text-2xl uppercase md:text-4xl">{t}</h3>
              <p className="max-w-sm font-inter-tight text-lg font-medium md:pr-6">{d}</p>
            </li>
          ))}
        </ol>
        <dl className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {[[41000, "+", "homes protected"], [12, "", "years in Chennai"], [98, "%", "no re-infestation"], [1200, "+", "restaurants on AMC"]].map(([n, s, l]) => (
            <div key={l as string} className="flex flex-col-reverse">
              <dt className="font-inter-tight font-semibold">{l as string}</dt>
              <dd><CountUp to={n as number} suffix={s as string} className="font-archivo-black text-4xl md:text-5xl" /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Plans() {
  const plans = [
    ["Home Guard", "₹3,999/yr", ["4 general pest visits", "Cockroach & ant gel", "Mosquito drain treatment"], "#ffffff", "#0f1a12", "md:h-[34rem]"],
    ["Home Guard+", "₹7,499/yr", ["Everything in Home Guard", "Rodent control", "Termite inspection", "Unlimited emergency callouts"], "#5dd62c", "#0f1a12", "md:h-[39rem]"],
    ["Commercial", "from ₹2,500/mo", ["Monthly visits for kitchens", "FSSAI audit documentation", "Fly-catcher units installed"], "#0f1a12", "#f4f7f2", "md:h-[34rem]"],
  ] as const;
  return (
    <section id="plans" className="overflow-hidden bg-[#dfe8db] px-5 pt-24 md:px-10 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-archivo-black text-5xl leading-[0.9] tracking-[-0.04em] text-[#0f1a12] uppercase md:text-8xl">Annual protection plans</h2>
        {/* three cans on the shelf */}
        <ul className="mt-20 grid items-end gap-x-8 gap-y-20 md:grid-cols-3">
          {plans.map(([n, pr, f, bg, ink, h], i) => (
            <li key={n} className="group relative mx-auto w-full max-w-[21rem]">
              <span className="absolute -top-14 left-1/2 size-28 -translate-x-[120%] rounded-full bg-white opacity-0 blur-xl transition duration-500 group-hover:-translate-x-[190%] group-hover:scale-150 group-hover:opacity-100" aria-hidden />
              <span className="mx-auto block h-9 w-14 rounded-t-lg border-b-4 border-[#0f1a12]/20 bg-[#f4f7f2] transition-transform duration-200 group-hover:translate-y-1.5" aria-hidden />
              <span className="mx-auto block h-10 w-[62%] rounded-t-[2.5rem]" style={{ background: i === 1 ? "#0f1a12" : "#5dd62c" }} aria-hidden />
              <div className={`relative flex flex-col overflow-hidden rounded-t-[2.2rem] p-8 font-inter-tight ${h}`} style={{ background: bg, color: ink }}>
                <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#0004,transparent_18%,#fff5_30%,transparent_44%,transparent_74%,#0004)]" aria-hidden />
                <h3 className="font-archivo-black text-4xl leading-[0.9] tracking-tight uppercase">{n}</h3>
                <p className="mt-4 text-3xl font-bold">{pr}</p>
                <ul className="mt-6 space-y-3 border-t-4 border-current pt-6 text-lg font-medium">
                  {f.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <svg viewBox="-40 -20 90 40" className="mt-auto w-28 pt-8 max-md:hidden" aria-hidden><Ant /><path d="M-34 16 44-16" stroke="#e5342b" strokeWidth="6" /></svg>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="-mx-10 h-8 bg-[#0f1a12]" aria-hidden />
    </section>
  );
}

function Inspect() {
  return (
    <section id="inspect" className="bg-[#5dd62c] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-archivo-black text-5xl leading-none text-[#0f1a12] uppercase md:text-6xl">Free inspection, same week.</h2>
          <p className="mt-5 font-inter-tight text-lg text-[#0f1a12]/80">A technician visits, identifies the pest and gives a fixed written quote. No obligation, no pressure.</p>
          <div className="mt-8 flex items-center gap-4">
            <span className="relative size-16 overflow-hidden rounded-full border-4 border-[#0f1a12]">
              <Photo photo={p.team[1]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" />
            </span>
            <p className="font-inter-tight text-sm text-[#0f1a12]"><b className="block">Senthil Kumar, lead technician</b>14 years · certified by NPMA</p>
          </div>
        </Reveal>
        <ContactForm
          className="border-2 border-[#0f1a12] bg-white p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "pest", label: "Problem", type: "select", options: ["Cockroaches", "Ants", "Termites", "Rodents", "Mosquitoes / flies", "Bed bugs", "Not sure"], required: true, half: true },
            { name: "property", label: "Property", type: "select", options: ["Apartment", "Independent house", "Restaurant", "Office", "Warehouse"], required: true, half: true },
            { name: "area", label: "Area in Chennai", type: "text", required: true },
          ]}
          labelClassName="text-xs font-bold tracking-wider text-[#0f1a12] uppercase"
          inputClassName="border-2 border-[#0f1a12]/20 bg-[#f4f7f2] px-4 py-3 text-[#0f1a12] focus:border-[#0f1a12]"
          buttonClassName="w-full bg-[#0f1a12] py-4 font-archivo-black text-lg text-[#5dd62c] uppercase hover:bg-[#1d2e21]"
          submitLabel="Book inspection"
          successClassName="text-[#0f1a12]"
          successTitle="Inspection booked"
          successMessage="Our technician will call to fix a time within 2 hours."
        />
      </div>
    </section>
  );
}

function Safety() {
  const s = [
    ["Licensed chemicals", "Only government-approved, low-odour formulations."],
    ["Child & pet safe", "Gel baits and targeted sprays; re-enter rooms in two hours."],
    ["Trained technicians", "Certified in safe handling, in full protective gear."],
    ["Free re-service", "Pests back within the warranty? We return at no cost."],
  ];
  return (
    <section id="safety" className="overflow-hidden bg-[#0f1a12] px-5 py-24 font-inter-tight text-[#f4f7f2] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[92rem] items-center gap-14 md:grid-cols-2">
        {/* four rings of protection around one home */}
        <svg viewBox="0 0 600 600" className="w-full max-w-[42rem]" aria-hidden>
          {[285, 230, 175, 120].map((r, i) => (
            <g key={r}>
              <circle cx="300" cy="300" r={r} fill="#5dd62c" fillOpacity={0.1 + i * 0.05} />
              <circle cx="300" cy="300" r={r} fill="none" stroke="#5dd62c" strokeWidth="4" className="fx-dash" style={vars({ "--fx-dash": "14 10", "--fx-t": `${1.6 + i * 0.5}s` })} />
              <circle cx={300 + r * 0.707} cy={300 - r * 0.707} r="22" fill="#f4f7f2" /><text x={300 + r * 0.707} y={308 - r * 0.707} textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f1a12">{i + 1}</text>
            </g>
          ))}
          <path d="M300 232 372 292H354v62H246v-62h-18Z" fill="#f4f7f2" /><path d="M286 354v-34h28v34Z" fill="#5dd62c" />
        </svg>
        <div>
          <h2 className="font-archivo-black text-5xl leading-[0.9] tracking-[-0.04em] uppercase md:text-7xl">Safe for <span className="text-[#5dd62c]">your family</span></h2>
          <ol className="mt-10">
            {s.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.06} className="grid grid-cols-[3rem_1fr] border-t border-[#f4f7f2]/40 py-5">
                <span className="font-archivo-black text-2xl text-[#5dd62c]">{i + 1}</span>
                <div><h3 className="font-archivo-black text-xl uppercase md:text-2xl">{t}</h3><p className="mt-1 text-lg">{d}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f4f7f2] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-archivo-black text-4xl text-[#0f1a12] uppercase md:text-6xl">Straight answers</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need to leave the house?", content: "For cockroach gel and ant treatments, no. For general spray and termite drilling, leave the treated rooms for 2 to 4 hours." },
              { title: "How soon will I see results?", content: "Cockroach activity drops within 3 to 5 days. Termite treatment protects your home for up to five years." },
              { title: "Do you treat societies and offices?", content: "Yes, with monthly contracts, logbooks and compliance certificates for audits." },
            ]}
            itemClassName="mb-3 border-2 border-[#0f1a12] bg-white"
            buttonClassName="px-5 py-4 font-archivo-black text-left uppercase"
            panelClassName="px-5 pb-5 text-[#0f1a12]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Ant() {
  return (
    <g>
      <g className="animate-[ant-legs_0.28s_linear_infinite_alternate]" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" style={{ transformBox: "fill-box", transformOrigin: "center" }}><path d="M-6-4-12-14M0-4 1-15M6-4 14-13M-6 4-12 14M0 4 1 15M6 4 14 13" /></g>
      <path d="M22-3q8-9 13-7M22 3q8 9 13 7" stroke="currentColor" strokeWidth="2" fill="none" />
      <ellipse cx="-15" rx="12" ry="8" fill="currentColor" /><ellipse cx="2" rx="8" ry="5.5" fill="currentColor" /><circle cx="17" r="7" fill="currentColor" />
    </g>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f1a12] px-5 py-10 font-inter-tight text-sm text-[#f4f7f2]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="flex items-center gap-2 font-archivo-black text-[#f4f7f2] uppercase"><Shield className="size-5 fill-[#5dd62c] text-[#5dd62c]" aria-hidden /> PestShield</p>
        <p>Licence No. TN/PC/2014/0381 · <a href="tel:+914442110099" className="hover:text-[#5dd62c]">044 4211 0099</a></p>
        <p>© 2026 · Chennai</p>
      </div>
    </footer>
  );
}

export default function HomeService02() {
  return (
    <div className="bg-[#0f1a12]">
      <Header />
      <main>
        <Hero />
        <Pests />
        <Process />
        <Plans />
        <Safety />
        <Faq />
        <Inspect />
      </main>
      <Footer />
    </div>
  );
}
