import { BookOpen, Check, Landmark, LineChart, Receipt } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Ledger & Co. — "Finance Trust": cream, forest green, ruled-ledger lines, soft serif. Fraunces + Manrope. */

const p = getPhotos("professional-03");
const links = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Team", href: "#team" },
  { label: "Book a call", href: "#call" },
];
const ruled = "[background-image:repeating-linear-gradient(transparent_0,transparent_31px,#1f4d3b14_31px,#1f4d3b14_32px)]";

const plans = [
  { n: "Starter", price: "4,500", for: "Freelancers & sole proprietors", f: ["Monthly bookkeeping (≤ 80 entries)", "GST returns (GSTR-1, 3B)", "Annual ITR filing", "Email support"] },
  { n: "Growth", price: "12,000", for: "Startups & SMEs up to ₹10 Cr", f: ["Bookkeeping on Zoho / Tally", "GST, TDS & PF filings", "Monthly MIS & cash-flow report", "Payroll for up to 25 staff", "Dedicated accountant"], pop: true },
  { n: "Virtual CFO", price: "35,000", for: "Funded & scaling companies", f: ["Everything in Growth", "Board-ready monthly pack", "Budgeting & forecasting", "Investor & audit liaison", "Quarterly CA review meeting"] },
];

function Header() {
  return (
    <header className="relative bg-[#f5f1e6] font-manrope">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="font-fraunces text-2xl font-semibold text-[#1f4d3b]">Ledger <span className="font-normal italic">&amp; Co.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium text-[#16211c]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#1f4d3b]">{l.label}</a>)}
          <a href="#call" className="rounded-full bg-[#1f4d3b] px-5 py-2.5 text-[#f5f1e6] hover:bg-[#16211c]">Book a free call</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#1f4d3b]" panelClassName="bg-[#f5f1e6] text-[#16211c] border-b border-[#1f4d3b]/15" linkClassName="font-fraunces text-2xl" />
      </div>
    </header>
  );
}

function Hero() {
  const day = ["Bank reconciled", "GST and TDS filed", "March closed on day 4"];
  const night = ["No month-end panic", "No notices in a drawer", "No 2 a.m. spreadsheets"];
  return (
    <section id="top" className="relative overflow-hidden bg-[#f5f1e6]">
      {/* a T-account: what goes in on the left, what you get on the right */}
      <div className="relative z-10 h-3 origin-center animate-[t-bar_1s_cubic-bezier(.16,1,.3,1)_both] bg-[#1f4d3b] md:h-4" aria-hidden />
      <h1 className="grid font-fraunces text-[clamp(3.1rem,7.2vw,8.4rem)] leading-[0.9] font-medium tracking-[-0.045em] md:grid-cols-2">
        <span className={`relative flex min-h-[46vw] flex-col justify-between px-5 pt-10 pb-8 text-[#16211c] md:min-h-[34rem] md:px-10 md:pt-14 ${ruled}`}>
          <span className="block">Books that balance.</span>{" "}
          <span className="mt-10 block font-manrope text-lg leading-none font-semibold tracking-normal md:text-2xl">
            {day.map((t, i) => <span key={t} className="flex animate-[write-x_.9s_ease-out_both] items-center justify-between border-b border-[#1f4d3b]/30 py-3.5" style={{ animationDelay: `${0.7 + i * 0.35}s` }}>{t}<Check className="size-6 text-[#1f4d3b]" aria-hidden /></span>)}
          </span>
        </span>{" "}
        <span className="relative flex min-h-[46vw] flex-col justify-between overflow-hidden border-[#1f4d3b] bg-[#10201a] px-5 pt-10 pb-8 text-[#f5f1e6] md:min-h-[34rem] md:border-l-[1rem] md:px-10 md:pt-14">
          <span className="absolute top-[8%] right-[7%] size-20 rounded-full shadow-[inset_-1.1rem_-0.5rem_0_0_#f4e2a1] md:size-28 md:shadow-[inset_-1.7rem_-0.7rem_0_0_#f4e2a1]" aria-hidden />
          {[[12, 60], [28, 48], [46, 66], [63, 52], [80, 60], [92, 40], [70, 22], [55, 8]].map(([x, y], i) => <span key={x} className="fx-blink absolute size-1.5 rounded-full bg-[#f4e2a1]" style={{ ...vars({ "--fx-t": `${3 + (i % 4)}s`, "--fx-d": `${-i}s` }), left: `${x}%`, top: `${y}%` }} aria-hidden />)}
          <span className="relative block max-w-[7.4em]"><em className="text-[#a7d7b8]">Sleep</em> that doesn&apos;t get interrupted.</span>{" "}
          <span className="relative mt-10 block font-manrope text-lg leading-none font-semibold tracking-normal md:text-2xl">
            {night.map((t, i) => <span key={t} className="flex animate-[write-x_.9s_ease-out_both] items-center justify-between border-b border-[#f5f1e6]/30 py-3.5" style={{ animationDelay: `${0.9 + i * 0.35}s` }}>{t}<Check className="size-6 text-[#a7d7b8]" aria-hidden /></span>)}
          </span>
        </span>
      </h1>
      <div className="grid border-t-8 border-double border-[#1f4d3b] md:grid-cols-2">
        <div className="px-5 py-12 font-manrope md:px-10 md:py-16">
          <p className="max-w-xl text-lg leading-relaxed text-[#16211c]/85 md:text-xl">Chartered accountants for founders and family businesses: bookkeeping, GST, tax and a CFO&apos;s eye on your numbers, for a fixed monthly fee.</p>
          <div className="mt-8 flex flex-wrap gap-3 text-lg font-semibold">
            <a href="#pricing" className="rounded-full bg-[#1f4d3b] px-7 py-4 text-[#f5f1e6] hover:bg-[#16211c]">See fixed-fee plans</a>
            <a href="#call" className="rounded-full border-2 border-[#1f4d3b] px-7 py-4 text-[#1f4d3b] hover:bg-[#1f4d3b] hover:text-[#f5f1e6]">Talk to a CA</a>
          </div>
          <p className="mt-8 text-base text-[#1f4d3b]">ICAI-registered firm · FRN 128451W</p>
        </div>
        <div className="relative min-h-80 overflow-hidden"><Photo photo={p.hero} priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-[50%_35%]" frameClassName="absolute inset-0" /></div>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    [BookOpen, "Bookkeeping", "Clean books on Zoho, Tally or QuickBooks, reconciled every month.", p.s.accounting],
    [Receipt, "GST & TDS", "Filings, reconciliations with GSTR-2B and notices handled.", p.gallery[4]],
    [Landmark, "Income tax", "Business and personal returns, advance tax and scrutiny support.", p.gallery[1]],
    [LineChart, "Virtual CFO", "MIS, forecasting and fundraising support for growing companies.", p.gallery[3]],
  ] as const;
  return (
    <section id="services" className="overflow-hidden bg-[#cfe3d4] px-3 pt-16 text-[#16211c] md:px-10 md:pt-24">
      {/* quite literally under one roof */}
      <div className="mx-auto max-w-[92rem]">
        <div className="relative">
          <svg viewBox="0 0 1400 400" className="block w-full max-md:h-72" preserveAspectRatio="none" aria-hidden>
            <path d="M1030 210V40H1120V260Z" fill="#8a3d2a" /><path d="M1016 40H1134V20H1016Z" fill="#6d2e1f" />
            <path d="M0 400L700 14L1400 400Z" fill="#1f4d3b" />
            <path d="M0 400L700 14L1400 400" fill="none" stroke="#16211c" strokeWidth="22" strokeLinejoin="round" />
          </svg>
          <span className="absolute top-0 left-[76.4%] size-8 animate-[steam_5s_ease-out_infinite] rounded-full bg-white/70 blur-md" aria-hidden />
          <h2 className="absolute inset-x-0 bottom-[7%] mx-auto max-w-[9em] text-center font-fraunces text-[clamp(2.1rem,6vw,6.4rem)] leading-[0.92] font-medium tracking-[-0.04em] text-[#f5f1e6]">Everything finance, under one roof.</h2>
        </div>
        <div className="mx-[3%] grid grid-cols-2 border-x-[10px] border-t-[10px] border-[#16211c] bg-[#16211c] gap-[10px] lg:grid-cols-4">
          {s.map(([Icon, t, d, ph], i) => (
            <Reveal key={t} as="article" variant="fade" delay={i * 0.15} className="group flex flex-col bg-[#f5f1e6]">
              <div className="relative aspect-[4/3] overflow-hidden border-b-[10px] border-[#16211c]"><Photo photo={ph} sizes="(min-width:1024px) 23vw, 48vw" className="object-cover transition duration-700 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
              <div className="p-4 pb-10 md:p-6 md:pb-12">
                <Icon className="size-7 text-[#1f4d3b]" aria-hidden />
                <h3 className="mt-3 font-fraunces text-xl leading-none md:text-4xl">{t}</h3>
                <p className="mt-3 font-manrope text-base text-[#16211c]/85">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="-mx-10 h-6 bg-[#1f4d3b]" aria-hidden />
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className={`bg-[#f5f1e6] px-5 py-24 md:px-10 ${ruled}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-fraunces text-5xl font-medium text-[#16211c]">Fixed monthly fees</h2>
          <p className="mt-3 font-manrope text-[#16211c]/65">No hourly billing. No surprise invoices. GST extra.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((pl, i) => (
            <Reveal key={pl.n} delay={i * 0.08} className={`flex flex-col rounded-[2rem] p-8 font-manrope ${pl.pop ? "bg-[#1f4d3b] text-[#f5f1e6] shadow-2xl md:-translate-y-4" : "bg-white text-[#16211c]"}`}>
              {pl.pop && <span className="self-start rounded-full bg-[#f5f1e6] px-3 py-1 text-xs font-semibold text-[#1f4d3b]">Most chosen</span>}
              <h3 className="mt-3 font-fraunces text-3xl">{pl.n}</h3>
              <p className={`text-sm ${pl.pop ? "text-[#f5f1e6]/70" : "text-[#16211c]/60"}`}>{pl.for}</p>
              <p className="mt-6 font-fraunces text-5xl">₹{pl.price}<span className="font-manrope text-base opacity-60">/mo</span></p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {pl.f.map((f) => <li key={f} className="flex gap-2"><Check className={`size-4 shrink-0 ${pl.pop ? "text-[#a7d7b8]" : "text-[#1f4d3b]"}`} aria-hidden />{f}</li>)}
              </ul>
              <a href="#call" className={`mt-8 rounded-full py-3 text-center font-semibold ${pl.pop ? "bg-[#f5f1e6] text-[#1f4d3b] hover:bg-white" : "bg-[#1f4d3b] text-[#f5f1e6] hover:bg-[#16211c]"}`}>Choose {pl.n}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  const t = [[p.team[0], "CA Nandini Iyer", "Founding partner · 18 yrs"], [p.team[2], "CA Rohan Bhat", "Partner, tax & advisory"], [p.tall, "CA Sara Thomas", "Head of Virtual CFO"]] as const;
  return (
    <section id="team" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-fraunces text-5xl font-medium text-[#16211c]">The people behind your numbers</h2></Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {t.map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.1} className="flex items-center gap-5 rounded-3xl border border-[#1f4d3b]/15 p-4 font-manrope">
              <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl"><Photo photo={ph} sizes="96px" className="object-cover" frameClassName="absolute inset-0" /></span>
              <div><h3 className="font-fraunces text-xl text-[#16211c]">{n}</h3><p className="text-sm text-[#16211c]/60">{r}</p></div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 rounded-[2rem] bg-[#f5f1e6] p-8 md:p-12">
          <p className="font-fraunces text-3xl leading-snug text-[#16211c] italic">“We closed our seed round in six weeks. The data room Ledger built had every investor question answered before it was asked.”</p>
          <p className="mt-5 font-manrope text-sm text-[#16211c]/60">— Founder, D2C skincare brand, Bengaluru</p>
        </Reveal>
      </div>
    </section>
  );
}

function Call() {
  return (
    <section id="call" className="bg-[#1f4d3b] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl font-medium text-[#f5f1e6]">Book a free 30-minute call</h2>
          <p className="mt-4 font-manrope text-[#f5f1e6]/75">We&apos;ll review your current books and compliance and tell you honestly which plan you need, if any.</p>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-[#f5f1e6] p-6 font-manrope md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "company", label: "Business name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "turnover", label: "Annual turnover", type: "select", options: ["Under ₹50 L", "₹50 L – ₹2 Cr", "₹2 – 10 Cr", "Above ₹10 Cr"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", half: true },
          ]}
          labelClassName="text-sm font-medium text-[#16211c]"
          inputClassName="rounded-xl border border-[#1f4d3b]/20 bg-white px-4 py-3 text-[#16211c] focus:border-[#1f4d3b]"
          buttonClassName="w-full rounded-full bg-[#1f4d3b] py-4 font-semibold text-[#f5f1e6] hover:bg-[#16211c]"
          submitLabel="Book my call"
          successClassName="text-[#16211c]"
          successTitle="You're booked"
          successMessage="A calendar invite with a video link is on its way."
        />
      </div>
    </section>
  );
}

function Deadlines() {
  const d: [string, string, string][] = [
    ["11", "GSTR-1", "Outward supplies for the previous month"],
    ["15", "TDS payment & PF", "Deposit deducted tax and provident fund"],
    ["20", "GSTR-3B", "Monthly summary return and tax payment"],
  ];
  const ring: Record<number, string> = { 11: "#c2412d", 15: "#1f4d3b", 20: "#c2412d" };
  return (
    <section id="deadlines" className="bg-[#f5f1e6] px-5 py-20 font-manrope text-[#16211c] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <Reveal><h2 className="font-fraunces text-[clamp(3.2rem,8.6vw,8.6rem)] leading-[0.88] font-medium tracking-[-0.045em]">Dates we never miss</h2></Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          {/* every month looks like this on our wall */}
          <div className="relative bg-white p-4 pt-12 shadow-[0_24px_60px_-30px_#16211c] md:p-8 md:pt-16">
            <div className="absolute inset-x-8 top-4 flex justify-between" aria-hidden>{Array.from({ length: 13 }, (_, i) => <span key={i} className="h-7 w-1.5 -translate-y-6 rounded-full bg-[#16211c]" />)}</div>
            <div className="grid grid-cols-7 border-t border-l border-[#1f4d3b]/25" aria-hidden>
              {Array.from({ length: 35 }, (_, i) => i + 1).map((n) => (
                <span key={n} className={`relative flex aspect-square items-center justify-center border-r border-b border-[#1f4d3b]/25 font-fraunces text-xl md:text-4xl ${ring[n] ? "font-semibold" : "text-[#16211c]/45"}`}>
                  {n <= 31 ? n : ""}
                  {ring[n] && <svg viewBox="0 0 100 100" className="absolute -inset-[6%] size-[112%]"><path pathLength={1} className="fx-draw" d="M72 14C40 2 8 22 10 54C12 86 50 98 76 82C100 66 96 26 62 12C52 8 40 10 30 16" fill="none" stroke={ring[n]} strokeWidth="5" strokeLinecap="round" /></svg>}
                </span>
              ))}
            </div>
          </div>
          <ul className="self-center">
            {d.map(([dt, t, s]) => (
              <li key={t} className="flex items-center gap-6 border-b border-[#1f4d3b]/30 py-6">
                <span className="w-24 font-fraunces text-7xl leading-none tracking-[-0.05em] text-[#1f4d3b]">{dt}</span>
                <span><span className="block text-xl font-bold">{t}</span><span className="text-base text-[#16211c]/80">{s}</span></span>
              </li>
            ))}
            <li className="mt-8 rotate-[-1.5deg] bg-[#ffe28a] p-6 shadow-lg"><span className="block text-xl font-bold">Advance tax: 15 Jun, Sep, Dec, Mar</span><span className="text-base">Quarterly instalments for businesses. We remind you a week ahead of every date here.</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-fraunces text-5xl font-medium text-[#16211c]">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Which accounting software do you work with?", content: "We work in whatever you already use, and can migrate you to cloud accounting if spreadsheets are holding you back." },
              { title: "Do I need to send paper bills?", content: "No. Snap a photo or forward the email to your dedicated inbox and we book it within two working days." },
              { title: "Can you help with a tax notice?", content: "Yes. Send us the notice and we'll draft the response and represent you before the department if needed." },
            ]}
            itemClassName="border-b border-[#16211c]/15"
            buttonClassName="py-5 font-fraunces text-xl text-[#16211c]"
            panelClassName="pb-5 text-[#16211c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#16211c] px-5 py-10 font-manrope text-sm text-[#f5f1e6]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-fraunces text-xl text-[#f5f1e6]">Ledger &amp; Co. Chartered Accountants</p>
        <p>Koregaon Park, Pune · hello@ledgerco.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Professional03() {
  return (
    <div className="bg-[#f5f1e6]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Team />
        <Deadlines />
        <Faq />
        <Call />
      </main>
      <Footer />
    </div>
  );
}
