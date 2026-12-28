import { Building2, CheckCircle2, FileText, Gauge, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { LeaseCalculator } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* FleetLease Corporate — "Corporate Lease": navy + sky, data tables, SLA grid, enterprise calm. IBM Plex Sans. */

const p = getPhotos("car-rental-09");
const links = [
  { label: "Solutions", href: "#solutions" },
  { label: "Calculator", href: "#calculator" },
  { label: "SLAs", href: "#sla" },
  { label: "Proposal", href: "#proposal" },
];

const sla = [
  ["Breakdown response (metro)", "≤ 60 min", "≤ 90 min", "≤ 45 min"],
  ["Replacement vehicle", "≤ 24 hrs", "≤ 8 hrs", "≤ 4 hrs"],
  ["Scheduled service pickup", "—", "Yes", "Yes, at your office"],
  ["Dedicated account manager", "Shared", "Yes", "Yes + quarterly review"],
  ["Telematics dashboard", "Basic", "Full", "Full + API"],
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0b1b33]/10 bg-white font-plex-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2.5 text-lg font-semibold text-[#0b1b33]">
          <span className="grid size-8 place-items-center rounded bg-[#0a3d91] text-white"><Building2 className="size-4" aria-hidden /></span>
          FleetLease <span className="font-normal text-[#0b1b33]/50">Corporate</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#0b1b33]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#0a3d91]">{l.label}</a>)}
          <a href="#proposal" className="rounded bg-[#0a3d91] px-4 py-2 font-medium text-white hover:bg-[#0b1b33]">Request proposal</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0b1b33]" panelClassName="bg-white text-[#0b1b33] border-b border-[#0b1b33]/10" linkClassName="text-xl font-medium" />
      </div>
    </header>
  );
}

function Hero() {
  const cars = Array.from({ length: 60 }, (_, i) => i);
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0a3d91] px-5 pt-14 pb-20 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="max-w-6xl font-plex-sans text-[clamp(2.7rem,7.4vw,7rem)] leading-[0.95] font-semibold tracking-[-0.045em]">One monthly invoice for your entire corporate fleet.</h1>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-end">
          {/* sixty cars, one line, one invoice */}
          <div className="relative">
            <div className="grid max-w-lg gap-6 pb-10 font-plex-sans">
              <p className="text-lg">Vehicles, insurance, maintenance and replacement cars — bundled into a fixed rental with contractual SLAs. From 5 to 5,000 vehicles.</p>
              <div className="flex flex-wrap gap-3 text-sm font-medium">
                <a href="#calculator" className="rounded bg-white px-6 py-3.5 text-[#0a3d91] hover:bg-[#cfe0ff]">Estimate your fleet cost</a>
                <a href="#sla" className="rounded border border-white px-6 py-3.5 hover:bg-white/10">View SLAs</a>
              </div>
            </div>
            <div className="grid grid-cols-10 gap-x-2 gap-y-3 border-y-2 border-dashed border-white/40 py-5 md:grid-cols-[repeat(15,1fr)] md:gap-x-3" aria-hidden>
              {cars.map((i) => (
                <svg key={i} viewBox="0 0 30 56" className="w-full animate-[park-in_0.7s_cubic-bezier(0.16,1,0.3,1)_both]" style={{ animationDelay: `${(i % 15) * 0.05 + Math.floor(i / 15) * 0.12}s` }}>
                  <rect x="3" y="2" width="24" height="52" rx="8" fill={["#ffffff", "#9cc0ff", "#0b1b33", "#cfe0ff", "#5b93f5"][(i * 7) % 5]} />
                  <path d="M6 17q9-6 18 0l-2 8H8ZM8 42h14l2 6q-9 4-18 0Z" fill="#0b1b33" fillOpacity={(i * 7) % 5 === 2 ? 0 : 0.75} stroke="#9cc0ff" strokeOpacity={(i * 7) % 5 === 2 ? 1 : 0} />
                </svg>
              ))}
            </div>
            <svg viewBox="0 0 200 60" className="absolute right-[-7rem] bottom-16 hidden w-48 lg:block" aria-hidden><path d="M0 10C80 10 60 50 190 40M0 30C70 30 80 45 190 40M0 54C80 54 90 40 190 40" fill="none" stroke="#fff" strokeWidth="2.5" className="fx-dash" style={vars({ "--fx-dash": "8 10" })} /></svg>
          </div>
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-t-md pt-3">
            <span className="absolute inset-x-0 top-0 z-10 h-4 rounded-full bg-[#0b1b33]" aria-hidden />
            <div className="animate-[ticket-print_2.6s_cubic-bezier(0.3,0,0.2,1)_0.7s_both] bg-white px-6 pt-8 pb-10 font-plex-sans text-[#0b1b33] [clip-path:polygon(0_0,100%_0,100%_97%,95%_100%,90%_97%,85%_100%,80%_97%,75%_100%,70%_97%,65%_100%,60%_97%,55%_100%,50%_97%,45%_100%,40%_97%,35%_100%,30%_97%,25%_100%,20%_97%,15%_100%,10%_97%,5%_100%,0_97%)]">
              <div className="flex items-baseline justify-between"><p className="text-2xl font-semibold">Invoice</p><p className="text-sm">1 of 1</p></div>
              <div className="relative mt-4 aspect-[16/6] overflow-hidden rounded">
                <Photo photo={p.hero} priority sizes="(min-width:1024px) 26rem, 90vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <ul className="mt-4 text-sm">
                {["Vehicle rental", "Insurance", "Maintenance & tyres", "Replacement cars", "Telematics"].map((x) => <li key={x} className="flex justify-between border-b border-dashed border-[#0b1b33]/40 py-2.5"><span>{x}</span><span className="font-semibold text-[#0a3d91]">Included</span></li>)}
              </ul>
              <p className="mt-5 flex items-end justify-between"><span className="text-sm">Due monthly</span><span className="text-3xl font-semibold tracking-tight">One amount</span></p>
            </div>
          </div>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-8 border-t-2 border-white pt-8 font-plex-sans md:grid-cols-4">
          {[["11,400", "vehicles under management"], ["320+", "corporate clients"], ["98.6%", "fleet uptime, FY25"], ["42", "cities with service hubs"]].map(([n, l]) => (
            <div key={l}><dd className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">{n}</dd><dt className="mt-1 text-sm">{l}</dt></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Solutions() {
  const items = [
    [p.s.luxury, "Leadership cars", "Premium sedans and SUVs for CXOs with chauffeur option."],
    [p.gallery[2], "Employee car scheme", "Tax-efficient leases via salary restructuring under Rule 3(2)."],
    [p.gallery[5], "Pool & site fleets", "SUVs and pickups for plants, project sites and field sales."],
  ] as const;
  return (
    <section id="solutions" className="bg-white px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-plex-sans text-5xl font-semibold tracking-[-0.045em] text-[#0b1b33] md:text-8xl">Solutions</h2>
        <div className="fx-panels mt-12 h-[125vh] flex-col gap-3 [--fx-open:1] md:h-[34rem] md:flex-row md:[--fx-open:2.6]">
          {items.map(([ph, t, d], i) => (
            <article key={t} tabIndex={0} className="relative isolate min-h-0 overflow-hidden rounded-lg font-plex-sans text-white outline-offset-4">
              <Photo photo={ph} sizes="(min-width:768px) 60vw, 100vw" className="object-cover" frameClassName="absolute inset-0 -z-10" />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0b1b33_8%,#0b1b3344_50%,transparent)]" />
              <span className="absolute top-6 left-6 grid size-12 place-items-center rounded-full bg-white font-semibold text-[#0a3d91]">{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{t}</h3>
                <p className="fx-open mt-2 text-lg md:h-14 md:w-96">{d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Calculator() {
  return (
    <section id="calculator" className="bg-[#f3f7fb] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10">
          <h2 className="font-plex-sans text-4xl font-semibold text-[#0b1b33]">Fleet cost calculator</h2>
          <p className="mt-2 font-plex-sans text-[#0b1b33]/60">Indicative pricing. Your proposal will reflect credit terms and exact specifications.</p>
        </Reveal>
        <Reveal delay={0.1}><LeaseCalculator /></Reveal>
      </div>
    </section>
  );
}

function Sla() {
  return (
    <section id="sla" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-plex-sans text-4xl font-semibold text-[#0b1b33]">Service levels, in writing</h2>
          <p className="flex items-center gap-2 font-plex-sans text-sm text-[#0b1b33]/60"><FileText className="size-4" aria-hidden /> Penalties credited automatically if missed</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 overflow-x-auto rounded-lg border border-[#0b1b33]/10">
          <table className="w-full min-w-[640px] font-plex-sans text-sm">
            <thead className="bg-[#0b1b33] text-left text-white">
              <tr>
                <th className="px-5 py-4 font-medium">Commitment</th>
                <th className="px-5 py-4 font-medium">Essential</th>
                <th className="px-5 py-4 font-medium">Business</th>
                <th className="bg-[#0a3d91] px-5 py-4 font-medium">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {sla.map(([k, ...v], i) => (
                <tr key={k} className={i % 2 ? "bg-[#f3f7fb]" : "bg-white"}>
                  <td className="px-5 py-4 font-medium text-[#0b1b33]">{k}</td>
                  {v.map((x, j) => <td key={j} className={`px-5 py-4 ${j === 2 ? "font-semibold text-[#0a3d91]" : "text-[#0b1b33]/70"}`}>{x}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            [Gauge, "Telematics", "Live location, fuel and driver-score data per vehicle."],
            [Wrench, "Doorstep servicing", "Pickup and drop from your office car park."],
            [CheckCircle2, "Audit-ready", "GST-compliant invoices and ESG reporting for BRSR."],
          ].map(([Icon, t, d], i) => {
            const I = Icon as typeof Gauge;
            return (
              <Reveal key={t as string} delay={i * 0.08} className="flex gap-4 font-plex-sans">
                <I className="size-6 shrink-0 text-[#0a3d91]" aria-hidden />
                <div><h3 className="font-semibold text-[#0b1b33]">{t as string}</h3><p className="text-sm text-[#0b1b33]/60">{d as string}</p></div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Proposal() {
  return (
    <section id="proposal" className="bg-[#0b1b33] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-plex-sans text-4xl font-semibold text-white">Request a formal proposal</h2>
          <p className="mt-4 font-plex-sans text-white/65">A fleet consultant will review your requirement and send a priced proposal within 3 business days.</p>
          <figure className="mt-10 rounded-lg border border-white/10 p-6 font-plex-sans">
            <blockquote className="text-white/85">“FleetLease took 140 cars off our balance sheet and our breakdown complaints dropped to almost zero.”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="relative size-11 overflow-hidden rounded-full">
                <Photo photo={p.team[0]} sizes="44px" className="object-cover" frameClassName="absolute inset-0" />
              </span>
              <span className="text-sm text-white/60"><span className="block font-medium text-white">Rakesh Menon</span>Head of Admin, a Pune-based IT services firm</span>
            </figcaption>
          </figure>
        </Reveal>
        <ContactForm
          className="rounded-lg bg-white p-6 font-plex-sans md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "size", label: "Fleet size", type: "select", options: ["5–20", "21–100", "101–500", "500+"], required: true, half: true },
            { name: "cities", label: "Cities", type: "text", half: true },
            { name: "notes", label: "Requirements", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-medium text-[#0b1b33]"
          inputClassName="rounded border border-[#0b1b33]/20 bg-white px-3.5 py-2.5 text-[#0b1b33] focus:border-[#0a3d91]"
          buttonClassName="w-full rounded bg-[#0a3d91] py-3.5 font-medium text-white hover:bg-[#0b1b33]"
          submitLabel="Submit request"
          successClassName="text-[#0b1b33]"
          successTitle="Request received"
          successMessage="Reference FL-2026-0418. A consultant will contact you within one business day."
        />
      </div>
    </section>
  );
}

function Onboarding() {
  const s = [
    ["Week 1", "Fleet audit", "We review your current vehicles, costs and employee policy.", "md:col-[1/3]", "#9cc0ff"],
    ["Week 2", "Proposal", "Car classes, lease terms and a fixed monthly cost per vehicle.", "md:col-[2/4]", "#5b93f5"],
    ["Weeks 3–5", "Delivery", "Vehicles registered, insured and delivered to each employee.", "md:col-[3/6]", "#0a3d91"],
    ["Ongoing", "Account manager", "One contact, monthly reports and quarterly reviews.", "md:col-[4/7]", "#0b1b33"],
  ];
  return (
    <section id="onboarding" className="overflow-clip bg-white px-5 py-24 font-plex-sans md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-semibold tracking-[-0.045em] text-[#0b1b33] md:text-8xl">From first call to keys</h2>
        {/* the plan, as a chart you could put in a board pack */}
        <div className="relative mt-14">
          <div className="absolute inset-0 hidden grid-cols-6 md:grid" aria-hidden>
            {["W1", "W2", "W3", "W4", "W5", "→"].map((w) => <span key={w} className="border-l border-[#0b1b33]/20 pl-2 text-sm font-semibold text-[#0b1b33]">{w}</span>)}
          </div>
          <ol className="relative grid gap-5 md:pt-14">
            {s.map(([w, t, d, col, c], i) => (
              <li key={t} className="grid md:grid-cols-6">
                <div className={`fx-wipe-x rounded-r-full rounded-l-lg px-6 py-5 md:pr-14 ${col} ${i > 1 ? "text-white" : "text-[#0b1b33]"}`} style={{ background: c }}>
                  <p className="text-sm font-semibold">{w}</p>
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{t}</h3>
                  <p className="mt-1 max-w-md max-md:pr-6">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f3f7fb] px-5 py-24 font-plex-sans md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-plex-sans text-4xl font-semibold text-[#0b1b33]">Procurement FAQ</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Is leasing GST-efficient?", content: "Lease rentals for business use are typically eligible for input tax credit. Your tax adviser can confirm for your company." },
              { title: "What's the minimum fleet size?", content: "Five vehicles. Fleets of 50 or more get a dedicated account manager and volume pricing." },
              { title: "What happens at the end of the term?", content: "Return, extend or replace with a new model. You can also buy the vehicle at a pre-agreed residual value." },
              { title: "Can employees choose their car?", content: "Yes. You set the allowed classes and budget, and employees pick from the approved list." },
            ]}
            itemClassName="border-b border-[#0b1b33]/15"
            buttonClassName="py-5 text-lg font-medium text-[#0b1b33]"
            panelClassName="pb-5 text-[#0b1b33]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b1b33] px-5 py-10 font-plex-sans text-sm text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-semibold text-white">FleetLease Corporate Mobility Ltd.</p>
        <p>CIN U74999MH2012PLC000000 · BKC, Mumbai</p>
        <a href="mailto:enterprise@fleetlease.in" className="hover:text-white">enterprise@fleetlease.in</a>
      </div>
    </footer>
  );
}

export default function CarRental09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Calculator />
        <Sla />
        <Onboarding />
        <Faq />
        <Proposal />
      </main>
      <Footer />
    </div>
  );
}
