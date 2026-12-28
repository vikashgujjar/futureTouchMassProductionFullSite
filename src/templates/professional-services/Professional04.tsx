import { Cpu, Factory, HeartPulse, ShoppingBag, TrendingUp } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Northstar Consulting — "Consulting Corporate": navy, teal, metric-led case studies, insights grid. Plus Jakarta Sans. */

const p = getPhotos("professional-04");
const links = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Case studies", href: "#cases" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

const cases = [
  { label: "Manufacturing", icon: Factory, client: "Auto-components group, ₹4,200 Cr revenue", ch: "Margins eroding across 9 plants as steel prices rose.", res: [["+4.1 pts", "EBITDA margin"], ["₹186 Cr", "annual savings"], ["7 mo", "to full run-rate"]] },
  { label: "Retail", icon: ShoppingBag, client: "Fashion retailer, 320 stores", ch: "Online growth cannibalising stores with no shared inventory.", res: [["+22%", "full-price sell-through"], ["−31%", "dead stock"], ["2.3×", "omnichannel orders"]] },
  { label: "Healthcare", icon: HeartPulse, client: "Hospital chain, 14 hospitals", ch: "Bed occupancy below 65% despite long OPD queues.", res: [["+11 pts", "occupancy"], ["−38%", "discharge time"], ["₹92 Cr", "added revenue"]] },
  { label: "Technology", icon: Cpu, client: "B2B SaaS, Series C", ch: "Sales cycles lengthening; CAC payback above 30 months.", res: [["−40%", "CAC payback"], ["+18%", "net revenue retention"], ["3", "new verticals launched"]] },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0b1f33]/10 bg-white/90 font-jakarta backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-extrabold text-[#0b1f33]">
          <svg viewBox="0 0 24 24" className="size-7 text-[#0f8b8d]" aria-hidden><path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
          Northstar
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium text-[#0b1f33]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#0f8b8d]">{l.label}</a>)}
          <a href="#contact" className="rounded-lg bg-[#0b1f33] px-5 py-2.5 text-white hover:bg-[#0f8b8d]">Talk to a partner</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0b1f33]" panelClassName="bg-white text-[#0b1f33] border-b border-[#0b1f33]/10" linkClassName="text-xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  const bars = [
    ["28%", "#1d3b57", "−31%", "dead stock, fashion retailer"],
    ["46%", "#0f8b8d", "+11 pts", "occupancy, hospital chain"],
    ["68%", "#5fd4d6", "+18%", "net revenue retention, B2B SaaS"],
    ["100%", "", "₹186 Cr", "annual savings, auto-components group"],
  ];
  return (
    <section id="top" className="relative overflow-hidden bg-[#0b1f33] pt-12 font-jakarta text-white md:pt-16">
      <div className="relative z-10 px-5 md:px-10">
        <h1 className="max-w-[12em] text-[clamp(2.9rem,7.6vw,8.6rem)] leading-[0.92] font-extrabold tracking-[-0.055em] [word-spacing:0.06em]">We measure our work in your P&amp;L, not in{" "}
          {/* the slide falls off the wall */}
          <span className="ml-[0.08em] inline-block origin-[0%_0%] animate-[slide-off_1.6s_cubic-bezier(.34,1.3,.64,1)_1.1s_both] rounded-[0.08em] border-b-[0.09em] border-[#5fd4d6] bg-white px-[0.16em] pt-[0.04em] pb-[0.1em] text-[#0b1f33] shadow-2xl">slides.</span>
        </h1>
      </div>
      <div className="relative mt-10 flex h-[27rem] items-end md:mt-4 md:h-[30rem]">
        {bars.map(([h, c, n, l], i) => (
          <div key={l} className="relative min-w-0 flex-1 origin-bottom animate-[bar-rise_1s_cubic-bezier(.16,1,.3,1)_both] overflow-hidden" style={{ height: h, background: c || "#0f8b8d", animationDelay: `${0.2 + i * 0.14}s` }}>
            {i === 3 && <><Photo photo={p.s.consulting} priority sizes="25vw" className="object-cover" frameClassName="absolute inset-0" /><span className="absolute inset-0 bg-gradient-to-b from-[#0b1f33]/85 via-[#0b1f33]/25 to-[#0b1f33]/60" /></>}
            <p className={`relative p-3 md:p-6 ${i === 2 ? "text-[#0b1f33]" : ""}`}><span className="block text-[clamp(1.05rem,3.6vw,4rem)] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap">{n}</span><span className="mt-2 block text-xs leading-tight font-medium md:text-lg">{l}</span></p>
          </div>
        ))}
      </div>
      <div className="grid gap-10 bg-white px-5 py-12 text-[#0b1f33] md:grid-cols-[1.2fr_1fr] md:items-center md:px-10">
        <div>
          <p className="max-w-xl text-xl leading-snug font-medium md:text-2xl">Management consultants for India&apos;s mid-market leaders. 60% of our fees are tied to the outcomes we agree up front.</p>
          <div className="mt-7 flex flex-wrap gap-3 text-lg font-bold">
            <a href="#cases" className="rounded-lg bg-[#0b1f33] px-7 py-4 text-white hover:bg-[#0c6f71]">See case studies</a>
            <a href="#contact" className="rounded-lg border-2 border-[#0b1f33] px-7 py-4 hover:bg-[#0b1f33] hover:text-white">Talk to a partner</a>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[[140, "+", "engagements"], [2.4, "×", "average ROI on fees"], [86, "%", "repeat clients"]].map(([n, s, l]) => (
            <div key={l as string}><CountUp to={n as number} suffix={s as string} className="text-4xl font-extrabold tracking-[-0.05em] md:text-6xl" /><p className="mt-1 text-sm md:text-base">{l as string}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const c = [
    [p.gallery[4], "Organisation & people", "Operating models, spans and layers, leadership."],
    [p.gallery[0], "Growth strategy", "Market entry, portfolio choices and M&A screening."],
    [p.about, "Operations excellence", "Lean, procurement and supply-chain redesign."],
    [p.s.office, "Digital & analytics", "Pricing engines, demand forecasting and dashboards."],
  ] as const;
  return (
    <section id="capabilities" className="bg-[#f4f7fa] px-5 py-20 font-jakarta text-[#0b1f33] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <div className="grid items-end gap-6 md:grid-cols-[1.6fr_1fr]">
          <Reveal><h2 className="text-[clamp(2.6rem,7vw,7.4rem)] leading-[0.9] font-extrabold tracking-[-0.055em]">Yes, we drew a two-by-two</h2></Reveal>
          <p className="max-w-md text-lg md:text-xl">Senior-led teams of 3–6. Partners on the ground every week.</p>
        </div>
        <div className="mt-12 grid grid-cols-[2rem_1fr] grid-rows-[auto_2.5rem] md:grid-cols-[3.5rem_1fr]">
          <div className="flex rotate-180 items-center justify-between border-r-2 border-[#0b1f33] py-2 text-base font-bold [writing-mode:vertical-rl] md:text-lg" aria-hidden><span>Systems</span><span>People →</span></div>
          <div className="grid grid-cols-1 gap-2 bg-[#0b1f33] p-2 sm:grid-cols-2">
            {c.map(([ph, t, d]) => (
              <article key={t} className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden p-5 text-white md:min-h-[25rem] md:p-8">
                <Photo photo={ph} sizes="(min-width:640px) 48vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" frameClassName="absolute inset-0 -z-20" />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1f33] via-[#0b1f33]/45 to-transparent transition group-hover:bg-[#0c6f71]/80" />
                <h3 className="text-3xl leading-none font-extrabold tracking-[-0.04em] md:text-5xl">{t}</h3>
                <p className="mt-3 max-w-sm text-lg">{d}</p>
              </article>
            ))}
          </div>
          <div className="col-start-2 flex items-end justify-between border-t-2 border-[#0b1f33] text-base font-bold md:text-lg" aria-hidden><span>Run</span><span>Grow →</span></div>
        </div>
      </div>
    </section>
  );
}

function Cases() {
  return (
    <section id="cases" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-jakarta text-4xl font-extrabold text-[#0b1f33] md:text-5xl">Case studies</h2></Reveal>
        <Tabs
          listClassName="mt-8 flex flex-wrap gap-2 font-jakarta"
          tabClassName="rounded-lg border border-[#0b1f33]/15 px-4 py-2.5 text-sm font-semibold text-[#0b1f33]/70"
          activeClassName="text-white! border-transparent"
          indicatorClassName="rounded-lg bg-[#0f8b8d]"
          panelClassName="mt-10"
          tabs={cases.map((c) => ({
            label: c.label,
            content: (
              <div className="grid gap-8 rounded-3xl bg-[#f4f7fa] p-6 font-jakarta md:grid-cols-[1fr_1.4fr] md:p-10">
                <div>
                  <c.icon className="size-9 text-[#0f8b8d]" aria-hidden />
                  <p className="mt-4 text-sm font-semibold text-[#0f8b8d]">{c.client}</p>
                  <h3 className="mt-2 text-2xl font-bold text-[#0b1f33]">{c.ch}</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {c.res.map(([n, l]) => (
                    <div key={l} className="rounded-2xl bg-white p-5">
                      <TrendingUp className="size-5 text-[#0f8b8d]" aria-hidden />
                      <p className="mt-3 text-3xl font-extrabold text-[#0b1f33]">{n}</p>
                      <p className="text-sm text-[#0b1f33]/60">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Insights() {
  const a = [
    [p.gallery[5], "Pricing", "Why India's mid-market leaves 3% of revenue on the table", "8 min read"],
    [p.gallery[1], "Supply chain", "China+1 in practice: what 40 CXOs told us", "12 min read"],
    [p.s.accounting, "Finance", "Zero-based budgeting without the trauma", "6 min read"],
  ] as const;
  return (
    <section id="insights" className="bg-[#f4f7fa] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-jakarta text-4xl font-extrabold text-[#0b1f33] md:text-5xl">Insights</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {a.map(([ph, tag, t, r], i) => (
            <Reveal key={t} delay={i * 0.08} className="group font-jakarta">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl"><Photo photo={ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
              <p className="mt-4 text-xs font-bold tracking-wider text-[#0f8b8d] uppercase">{tag} · {r}</p>
              <h3 className="mt-2 text-xl font-bold text-[#0b1f33] group-hover:underline">{t}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[#0b1f33] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-white md:text-5xl">Talk to a partner</h2>
          <p className="mt-4 font-jakarta text-white/65">A 45-minute conversation about your biggest problem. No pitch deck, no junior analysts.</p>
          <div className="mt-8 flex items-center gap-4 font-jakarta">
            <span className="relative size-16 overflow-hidden rounded-full"><Photo photo={p.team[1]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="text-sm text-white/70"><span className="block font-semibold text-white">Aditi Narang</span>Managing Partner, Mumbai</p>
          </div>
        </Reveal>
        <ContactForm
          className="rounded-2xl bg-white p-6 font-jakarta md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "title", label: "Title", type: "text", required: true, half: true },
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "topic", label: "Topic", type: "select", options: ["Growth strategy", "Operations", "Organisation", "Digital & analytics", "Something else"], required: true },
            { name: "msg", label: "What's on your mind?", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-sm font-semibold text-[#0b1f33]"
          inputClassName="rounded-lg border border-[#0b1f33]/15 bg-[#f4f7fa] px-4 py-3 text-[#0b1f33] focus:border-[#0f8b8d]"
          buttonClassName="w-full rounded-lg bg-[#0f8b8d] py-4 font-bold text-white hover:bg-[#0b1f33]"
          submitLabel="Request a conversation"
          successClassName="text-[#0b1f33]"
          successTitle="Thank you"
          successMessage="A partner's office will be in touch within two business days."
        />
      </div>
    </section>
  );
}

function Industries() {
  const i = [
    ["Manufacturing", 34, "Plant footprint, procurement and working capital.", "bg-[#0b1f33] text-white"],
    ["Consumer & retail", 22, "Pricing, assortment and D2C growth.", "bg-[#5fd4d6] text-[#0b1f33]"],
    ["Financial services", 28, "Digital lending, risk and branch network design.", "bg-[#0c6f71] text-white"],
    ["Healthcare", 15, "Hospital operations and payer strategy.", "bg-[#dbe6ef] text-[#0b1f33]"],
  ] as const;
  const tile = (k: number) => {
    const [t, n, d, c] = i[k];
    return (
      <Reveal key={t} variant="scale" className={`flex min-h-56 flex-col justify-between p-5 md:min-h-0 md:p-8 ${c}`}>
        <p className="text-[clamp(4rem,8vw,9rem)] leading-[0.75] font-extrabold tracking-[-0.07em]">{n}<span className="ml-3 text-base font-semibold tracking-normal md:text-lg">engagements</span></p>
        <div className="mt-8"><h3 className="text-2xl leading-none font-extrabold tracking-[-0.03em] md:text-4xl">{t}</h3><p className="mt-2 max-w-sm text-base md:text-lg">{d}</p></div>
      </Reveal>
    );
  };
  return (
    <section id="industries" className="bg-white px-5 py-20 font-jakarta text-[#0b1f33] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="text-[clamp(2.6rem,7vw,7.4rem)] leading-[0.9] font-extrabold tracking-[-0.055em]">Industries we know deeply</h2>
        {/* tile area is the number of engagements */}
        <div className="mt-12 grid gap-2 md:h-[44rem] md:grid-cols-[62fr_37fr]">
          <div className="grid gap-2 md:grid-rows-[34fr_28fr]">{tile(0)}{tile(2)}</div>
          <div className="grid gap-2 md:grid-rows-[22fr_15fr]">{tile(1)}{tile(3)}</div>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  const s = [
    ["Weeks 1–2", "Diagnose", "Data deep-dive and 40+ stakeholder interviews.", 0, 12.5],
    ["Weeks 3–6", "Design", "Options tested with your leadership, not presented to them.", 12.5, 25],
    ["Weeks 7–12", "Deliver", "Pilots with clear KPIs, owned by your teams.", 37.5, 37.5],
    ["Month 4+", "Sustain", "Quarterly check-ins until targets are met.", 75, 25],
  ] as const;
  return (
    <section id="approach" className="overflow-clip bg-[#0b1f33] py-20 font-jakarta text-white md:py-28">
      <div className="px-5 md:px-10"><h2 className="text-[clamp(2.6rem,7vw,7.4rem)] leading-[0.9] font-extrabold tracking-[-0.055em]">How an engagement runs</h2></div>
      {/* a plan drawn to scale: sixteen weeks across */}
      <ol className="relative mt-14 border-t border-white/25 bg-[repeating-linear-gradient(90deg,#ffffff1f_0_1px,transparent_1px_6.25%)] pb-6">
        {s.map(([w, t, d, x, len], i) => (
          <li key={t} className="pt-8" style={vars({ "--x": `${x}%`, "--w": `${len}%`, "--tx": `${Math.min(x, 58)}%` })}>
            <span className={`fx-fill-x ml-(--x) block h-14 w-(--w) md:h-20 ${i === 3 ? "bg-[linear-gradient(90deg,#5fd4d6,transparent)]" : i === 2 ? "bg-white" : "bg-[#0f8b8d]"}`} aria-hidden />
            <div className="mt-4 px-5 md:ml-(--tx) md:max-w-lg md:px-3">
              <h3 className="text-4xl leading-none font-extrabold tracking-[-0.05em] md:text-6xl">{t} <span className="text-lg font-semibold tracking-normal text-[#5fd4d6] md:text-xl">{w}</span></h3>
              <p className="mt-2 text-lg text-white/85">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b1f33] px-5 py-10 font-jakarta text-sm text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-extrabold text-white">Northstar Consulting</p>
        <p>Mumbai · Bengaluru · Gurugram · Singapore</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Professional04() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <Cases />
        <Insights />
        <Industries />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
