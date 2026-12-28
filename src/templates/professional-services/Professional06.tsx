import { Building, Calculator as CalcIcon, CalendarDays, FileText, ShieldCheck, User } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { TaxCompare } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Verma Tax Advisory — "CA Practice": calm blue, white, compliance calendar, regime calculator. Lora + Rubik. */

const p = getPhotos("professional-06");
const links = [
  { label: "Calculator", href: "#calculator" },
  { label: "Calendar", href: "#calendar" },
  { label: "Services", href: "#services" },
  { label: "Consult", href: "#consult" },
];

const quarters: { label: string; items: [string, string, string][] }[] = [
  { label: "Apr – Jun", items: [["7 Apr", "TDS/TCS deposit for March", "TDS"], ["11 May", "GSTR-1 for April", "GST"], ["31 May", "TDS return (Q4, Form 24Q/26Q)", "TDS"], ["15 Jun", "Advance tax — 1st instalment (15%)", "Income tax"], ["20 Jun", "GSTR-3B for May", "GST"]] },
  { label: "Jul – Sep", items: [["31 Jul", "ITR for individuals (non-audit)", "Income tax"], ["31 Jul", "TDS return (Q1)", "TDS"], ["15 Sep", "Advance tax — 2nd instalment (45%)", "Income tax"], ["30 Sep", "Tax audit report (Form 3CA/3CD)", "Audit"]] },
  { label: "Oct – Dec", items: [["31 Oct", "ITR for audited businesses", "Income tax"], ["31 Oct", "TDS return (Q2)", "TDS"], ["15 Dec", "Advance tax — 3rd instalment (75%)", "Income tax"], ["31 Dec", "GSTR-9 annual return", "GST"]] },
  { label: "Jan – Mar", items: [["31 Jan", "TDS return (Q3)", "TDS"], ["15 Mar", "Advance tax — final instalment (100%)", "Income tax"], ["31 Mar", "Last date for 80C investments", "Planning"], ["31 Mar", "Updated return (ITR-U) for FY 2022-23", "Income tax"]] },
];
const tagColour: Record<string, string> = { GST: "bg-[#dbeafe] text-[#1d4ed8]", TDS: "bg-[#ede9fe] text-[#6d28d9]", "Income tax": "bg-[#dcfce7] text-[#15803d]", Audit: "bg-[#ffedd5] text-[#c2410c]", Planning: "bg-[#fce7f3] text-[#be185d]" };

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#1d4ed8]/10 bg-white/90 font-rubik backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-xl bg-[#1d4ed8] font-lora text-lg font-bold text-white">V</span>
          <span className="leading-tight"><span className="block font-lora text-lg font-semibold text-[#0b1a33]">Verma Tax Advisory</span><span className="text-xs text-[#0b1a33]/55">Chartered Accountants · Jaipur</span></span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-[#0b1a33]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#1d4ed8]">{l.label}</a>)}
          <a href="#consult" className="rounded-full bg-[#1d4ed8] px-5 py-2.5 font-medium text-white hover:bg-[#0b1a33]">Book a CA</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#0b1a33]" panelClassName="rounded-t-3xl bg-white text-[#0b1a33]" linkClassName="font-lora text-2xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#cfe0ff] px-3 pt-6 pb-14 text-[#0b1a33] md:px-10 md:pt-10 md:pb-20">
      {/* the whole hero is a tax form, already filled in */}
      <div className="relative mx-auto max-w-[92rem] border-2 border-[#0b1a33] bg-[#fbfdff] font-rubik shadow-[0.7rem_0.7rem_0_#1d4ed8]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#0b1a33] px-4 py-3 text-base md:px-8 md:text-lg"><span className="font-semibold">Your tax, this year</span><span className="flex items-center gap-2 text-[#1d4ed8]"><CalendarDays className="size-5" aria-hidden /> ITR season: filing opens 1 April</span></div>
        <h1 className="font-lora text-[clamp(2.8rem,8.4vw,9.2rem)] leading-[0.92] font-semibold tracking-[-0.055em]">
          <span className="block border-b-2 border-[#0b1a33]/30 px-4 pt-6 pb-5 md:px-8 md:pt-8 md:pb-8">Tax, handled calmly.</span>{" "}
          <span className="block border-b-2 border-[#0b1a33] px-4 pt-6 pb-5 text-[#1d4ed8] md:px-8 md:pt-8 md:pb-8">Every deadline, every year.</span>
        </h1>
        <div className="grid lg:grid-cols-[1fr_1fr_0.9fr]">
          <div className="border-[#0b1a33] p-4 max-lg:border-b-2 md:p-8 lg:border-r-2">
            <p className="text-lg leading-snug">Income tax, GST and TDS for:</p>
            <ul className="mt-4 space-y-2.5 text-xl font-medium">{["Salaried professionals", "NRIs", "Small businesses"].map((t, i) => <li key={t} className="flex items-center gap-3"><span className="grid size-8 place-items-center border-2 border-[#0b1a33] bg-white"><svg viewBox="0 0 24 24" className="size-7" aria-hidden><path pathLength={1} className="fx-draw-in" style={vars({ "--fx-d": `${0.5 + i * 0.25}s`, "--fx-t": "0.5s" })} d="M4 13L10 19L21 3" fill="none" stroke="#1d4ed8" strokeWidth="3.5" /></svg></span>{t}</li>)}</ul>
          </div>
          <div className="border-[#0b1a33] p-4 max-lg:border-b-2 md:p-8 lg:border-r-2">
            <p className="mb-2 text-lg">Returns filed last year</p><Digits v="3400" />
            <p className="mt-5 mb-2 text-lg">Late fees paid by our clients, ₹</p><Digits v="0000" />
          </div>
          <div className="relative min-h-64 overflow-hidden"><Photo photo={p.hero} priority sizes="(min-width:1024px) 32vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </div>
        <p className="absolute top-[41%] right-[3%] animate-[stamp_.55s_cubic-bezier(.3,0,.2,1)_1.5s_both] rounded-lg border-[6px] border-double border-[#c4252b] bg-[#fbfdff]/70 px-4 py-2 text-center text-2xl leading-none font-bold text-[#c4252b] uppercase max-md:top-auto max-md:right-3 max-md:bottom-4 max-md:bg-[#fbfdff] md:px-7 md:py-4 md:text-5xl" style={{ rotate: "-11deg" }}>Filed<span className="mt-1 block text-sm md:text-xl">on time</span></p>
      </div>
      <div className="mx-auto mt-10 flex max-w-[92rem] flex-wrap gap-3 font-rubik text-lg font-medium">
        <a href="#calculator" className="rounded-full bg-[#1d4ed8] px-8 py-4 text-white hover:bg-[#0b1a33]">Compare tax regimes</a>
        <a href="#consult" className="rounded-full bg-white px-8 py-4 hover:bg-[#0b1a33] hover:text-white">Book a consultation</a>
      </div>
    </section>
  );
}

function Calculator() {
  return (
    <section id="calculator" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 text-center">
          <h2 className="font-lora text-4xl font-semibold text-[#0b1a33] md:text-5xl">Old regime or new?</h2>
          <p className="mt-3 font-rubik text-[#0b1a33]/60">Move the sliders to see which regime costs you less this year.</p>
        </Reveal>
        <TaxCompare />
      </div>
    </section>
  );
}

function Calendar() {
  const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
  const full = ["April", "May", "June", "July", "August", "September", "October", "November", "December", "January", "February", "March"];
  const all = quarters.flatMap((q) => q.items);
  return (
    <section id="calendar" className="bg-[#1d4ed8] px-3 py-20 text-white md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <Reveal><h2 className="px-2 font-lora text-[clamp(2.6rem,7.6vw,7.8rem)] leading-[0.9] font-semibold tracking-[-0.05em]">Compliance calendar FY 2026-27</h2></Reveal>
        {/* a wall planner: the quiet months are part of the service */}
        <ol className="mt-12 grid gap-1.5 font-rubik sm:grid-cols-2 lg:grid-cols-4">
          {months.map((m, i) => {
            const due = all.filter(([d]) => d.endsWith(m));
            return (
              <li key={m} className={`flex min-h-52 flex-col p-5 ${due.length ? "bg-white text-[#0b1a33]" : "border-2 border-white/45"}`}>
                <h3 className="font-lora text-3xl leading-none font-semibold tracking-[-0.03em] md:text-4xl">{full[i]}</h3>
                {due.length ? (
                  <ul className="mt-5 space-y-3">
                    {due.map(([d, t, tag]) => (
                      <li key={d + t} className="grid grid-cols-[2.9rem_1fr] items-start gap-2">
                        <span className="font-lora text-4xl leading-[0.85] font-semibold tracking-[-0.05em] text-[#1d4ed8]">{d.split(" ")[0]}</span>
                        <span className="text-base leading-snug">{t} <span className={`ml-1 inline-block rounded-full px-2 text-sm font-medium ${tagColour[tag]}`}>{tag}</span></span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-auto text-xl">Nothing due. Breathe.</p>}
              </li>
            );
          })}
        </ol>
        <p className="mt-6 px-2 font-rubik text-base">GSTR-1 and GSTR-3B dates shown for monthly filers. Clients get WhatsApp reminders 7 days ahead.</p>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    [User, "Salaried & NRI returns", "ITR-1 to ITR-3, capital gains, foreign assets and DTAA relief.", "from ₹1,499"],
    [Building, "Business & GST", "GST registration and returns, e-invoicing and reconciliations.", "from ₹2,500/mo"],
    [FileText, "TDS compliance", "Quarterly returns, Form 16/16A and lower-deduction certificates.", "from ₹1,800/qtr"],
    [ShieldCheck, "Notices & scrutiny", "Replies to 143(1), 148 and GST notices, and appeals before CIT(A).", "on review"],
    [CalcIcon, "Tax planning", "Salary structuring, capital-gains harvesting and HUF planning.", "₹3,500/session"],
  ] as const;
  return (
    <section id="services" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <h2 className="font-lora text-4xl font-semibold text-[#0b1a33] md:text-5xl">Services &amp; fees</h2>
          <p className="mt-4 font-rubik text-[#0b1a33]/60">Fixed fees, quoted before we start. GST extra.</p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl"><Photo photo={p.gallery[0]} sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <Stagger as="ul" className="space-y-3">
          {s.map(([Icon, t, d, f]) => (
            <StaggerItem as="li" key={t} className="flex flex-wrap items-center gap-5 rounded-2xl border border-[#0b1a33]/10 p-5 font-rubik hover:border-[#1d4ed8]/40">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#f5f9ff] text-[#1d4ed8]"><Icon className="size-6" aria-hidden /></span>
              <div className="min-w-0 flex-1"><h3 className="font-lora text-xl font-semibold text-[#0b1a33]">{t}</h3><p className="text-sm text-[#0b1a33]/60">{d}</p></div>
              <span className="font-medium text-[#1d4ed8]">{f}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="bg-[#0b1a33] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-lora text-4xl font-semibold text-white md:text-5xl">Speak to a chartered accountant</h2>
          <p className="mt-4 font-rubik text-white/65">In person at C-Scheme, Jaipur, or by video call. 30 minutes, ₹750, adjusted against your filing fee.</p>
          <div className="mt-8 flex gap-4">
            {([[p.team[0], "CA Rajesh Verma", "FCA · 26 yrs"], [p.team[2], "CA Neha Verma", "DISA · GST lead"]] as const).map(([ph, n, r]) => (
              <div key={n} className="flex items-center gap-3 font-rubik">
                <span className="relative size-14 overflow-hidden rounded-full"><Photo photo={ph} sizes="56px" className="object-cover" frameClassName="absolute inset-0" /></span>
                <p className="text-sm text-white/70"><span className="block font-medium text-white">{n}</span>{r}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-white p-6 font-rubik md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "need", label: "I need help with", type: "select", options: ["Filing my ITR", "GST for my business", "A tax notice", "Tax planning", "NRI taxation"], required: true, half: true },
            { name: "mode", label: "Meeting", type: "select", options: ["Video call", "Office visit"], required: true, half: true },
          ]}
          labelClassName="text-sm font-medium text-[#0b1a33]"
          inputClassName="rounded-xl border border-[#0b1a33]/15 bg-[#f5f9ff] px-4 py-3 text-[#0b1a33] focus:border-[#1d4ed8]"
          buttonClassName="w-full rounded-full bg-[#1d4ed8] py-4 font-medium text-white hover:bg-[#0b1a33]"
          submitLabel="Request appointment"
          successClassName="text-[#0b1a33]"
          successTitle="Appointment requested"
          successMessage="We'll confirm a slot by SMS within a few working hours."
        />
      </div>
    </section>
  );
}

function Documents() {
  const d = [
    ["Salaried", ["Form 16 from each employer", "Bank interest certificates", "Rent receipts and landlord PAN", "Investment proofs (80C, 80D)"], "bg-[#ffd27a]", "bg-[#f3b94a]"],
    ["Business & freelance", ["Bank statements for the year", "GST returns, if registered", "Invoices and major expense bills", "Loan and asset details"], "bg-[#8fb4ff]", "bg-[#6e9aff]"],
    ["Investors", ["Capital gains statements", "Dividend and interest records", "Property sale or purchase deeds", "Foreign asset details"], "bg-[#ffb3a1]", "bg-[#f7927b]"],
  ] as const;
  return (
    <section id="documents" className="overflow-hidden bg-white px-5 py-20 font-rubik text-[#0b1a33] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="max-w-[9em] font-lora text-[clamp(2.6rem,7.6vw,7.8rem)] leading-[0.9] font-semibold tracking-[-0.05em]">What to keep ready for filing</h2>
        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6">
          {d.map(([t, items, front, back]) => (
            <article key={t} className="group relative">
              <div className={`absolute inset-x-0 top-6 bottom-0 rounded-2xl rounded-tl-none ${back}`} aria-hidden><span className={`absolute -top-6 left-0 h-7 w-2/5 rounded-t-xl ${back}`} /></div>
              {/* the papers, tucked in one behind the other */}
              <ul className="relative px-4 pt-12">
                {items.map((x, k) => (
                  <Reveal as="li" key={x} delay={k * 0.1} className="relative">
                    <span className="block rounded-t-md border border-[#0b1a33]/15 bg-white px-4 pt-4 pb-9 text-lg leading-tight font-medium shadow-[0_-6px_14px_-8px_#0b1a3366] transition duration-500 group-hover:-translate-y-1.5" style={{ marginTop: k ? "-1.2rem" : 0, marginInline: `${(3 - k) * 0.35}rem` }}>{x}</span>
                  </Reveal>
                ))}
              </ul>
              <div className={`relative -mt-4 flex min-h-40 items-end rounded-2xl p-6 shadow-[0_-10px_24px_-14px_#0b1a33] ${front}`}><h3 className="font-lora text-3xl leading-none font-semibold tracking-[-0.03em] md:text-5xl">{t}</h3></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5f9ff] px-5 py-24 font-rubik md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-lora text-4xl font-semibold text-[#0b1a33] md:text-5xl">Tax questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What if I miss the filing deadline?", content: "You can still file a belated return, with a late fee and interest on any tax due. Filing on time keeps you able to carry forward losses." },
              { title: "Can I switch tax regimes every year?", content: "Salaried individuals can choose each year when filing. Business owners have limited switches, so plan before deciding." },
              { title: "How much do you charge for ITR filing?", content: "From ₹1,499 for salaried returns. Business and capital-gains returns are quoted after a quick review." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-white ring-1 ring-[#dbeafe]"
            buttonClassName="px-6 py-5 font-medium text-[#0b1a33]"
            panelClassName="px-6 pb-5 text-[#0b1a33]/70"
          />
        </Reveal>
        <p className="mt-6 text-center text-xs text-[#0b1a33]/50">General information only, not tax advice for your situation.</p>
      </div>
    </section>
  );
}

function Digits({ v }: { v: string }) {
  return <span className="flex" aria-label={v}>{v.split("").map((c, i) => <span key={i} className="-ml-0.5 grid size-11 place-items-center border-2 border-[#0b1a33] bg-white font-lora text-3xl font-semibold first:ml-0 md:size-16 md:text-5xl" aria-hidden>{c}</span>)}</span>;
}

function Footer() {
  return (
    <footer className="bg-[#0b1a33] px-5 pb-10 font-rubik text-sm text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 md:flex-row">
        <p className="font-lora text-white">Verma Tax Advisory · FRN 014782C</p>
        <p>C-Scheme, Jaipur 302001 · <a href="mailto:file@vermatax.in" className="hover:text-white">file@vermatax.in</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Professional06() {
  return (
    <div className="bg-[#f5f9ff]">
      <Header />
      <main>
        <Hero />
        <Calculator />
        <Calendar />
        <Services />
        <Documents />
        <Faq />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
