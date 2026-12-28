import { Activity, AlertTriangle, CalendarClock, CheckCircle2, Gauge, MapPin, Truck, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* FleetCare Workshop — "Fleet Ops Dashboard": dark ops console, lime status, IBM Plex Sans + Mono. */

const p = getPhotos("auto-workshop-09");
const links = [
  { label: "Overview", href: "#top" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contracts", href: "#contracts" },
  { label: "Onboard fleet", href: "#onboard" },
];

function Panel({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-lg border border-white/10 bg-[#161b21] ${className ?? ""}`}>
      <p className="border-b border-white/10 px-4 py-2 font-plex-mono text-[11px] tracking-widest text-[#e6ebef]/50 uppercase">{title}</p>
      <div className="p-4">{children}</div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#101418]/95 font-plex-sans backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2 font-semibold text-[#e6ebef]">
          <span className="grid size-8 place-items-center rounded bg-[#b7f34a] text-[#101418]">
            <Truck className="size-4" aria-hidden />
          </span>
          FleetCare <span className="font-plex-mono text-xs text-[#b7f34a]">/ops</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-1 text-sm md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded px-3 py-1.5 text-[#e6ebef]/70 hover:bg-white/5 hover:text-[#e6ebef]">
              {l.label}
            </a>
          ))}
        </nav>
        <span className="hidden items-center gap-2 font-plex-mono text-xs text-[#b7f34a] lg:flex">
          <span className="size-2 animate-pulse rounded-full bg-[#b7f34a]" /> 24/7 bays online
        </span>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#e6ebef]" panelClassName="bg-[#101418] text-[#e6ebef] border-l border-white/10" linkClassName="font-plex-sans text-2xl" />
      </div>
    </header>
  );
}

function Hero() {
  const routes = [
    "M-20 470H210L300 380V240L420 120H760L860 220H1240",
    "M120 620V420L240 300H560L700 440H980L1100 320V-20",
    "M-20 180H160L340 360H640L760 240V-20",
    "M480 620V480L620 340H900L1240 500",
  ];
  return (
    <section id="top" className="relative overflow-clip bg-[#101418] font-plex-sans text-[#e6ebef]">
      {/* a live operations map: every dot is a vehicle on a route */}
      <svg viewBox="0 0 1220 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none" aria-hidden>
        <defs><pattern id="fc-grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" stroke="#ffffff" strokeOpacity="0.05" /></pattern></defs>
        <rect width="1220" height="600" fill="url(#fc-grid)" />
        {routes.map((r, i) => (
          <g key={r}>
            <path d={r} stroke="#b7f34a" strokeOpacity="0.16" strokeWidth="10" strokeLinejoin="round" />
            <path d={r} stroke="#b7f34a" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="3 8" />
            {[0, 1, 2].map((k) => (
              <g key={k} className="animate-[lap_16s_linear_infinite]" style={{ offsetPath: `path("${r}")`, animationDelay: `${-k * 5.3 - i * 1.7}s`, animationDuration: `${15 + i * 3}s` }}>
                <rect x="-13" y="-6" width="26" height="12" rx="3" fill={k === 1 && i === 2 ? "#ffb13d" : "#b7f34a"} /><rect x="5" y="-4" width="5" height="8" fill="#101418" />
              </g>
            ))}
          </g>
        ))}
        {[[300, 240], [760, 240], [560, 300], [860, 220], [980, 440]].map(([x, y], i) => (
          <g key={x}><circle cx={x} cy={y} r="9" fill="#101418" stroke="#e6ebef" strokeWidth="3" /><circle className="fx-pulse" style={vars({ "--fx-d": `${i * 0.5}s` })} cx={x} cy={y} r="16" stroke="#b7f34a" /></g>
        ))}
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#101418f2_20%,#101418b0_55%,#10141822)]" />
      <div className="relative mx-auto flex min-h-[88svh] max-w-[1500px] flex-col justify-between px-5 py-14">
        <div className="max-w-5xl">
          <p className="font-plex-mono text-xs text-[#b7f34a]">{"> fleet_maintenance --mode=commercial"}<span className="fx-blink">▌</span></p>
          <h1 className="mt-4 text-[clamp(2.8rem,8.4vw,8rem)] leading-[0.88] font-semibold tracking-[-0.06em]">
            Keep every vehicle <span className="text-[#b7f34a]">earning.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-[#e6ebef]/85">We&apos;ll keep them running. Preventive maintenance, breakdown recovery and compliance for logistics, cab and school-bus fleets — with a live dashboard that shows every vehicle&apos;s status.</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
          <div className="rounded-lg border border-[#b7f34a]/40 bg-[#101418]/85 p-5 backdrop-blur">
            <p className="font-plex-mono text-xs text-[#e6ebef]/75">Fleet uptime · 12 months</p>
            <CountUp to={98.6} suffix="%" className="mt-2 block text-6xl font-semibold tracking-tight text-[#b7f34a]" />
          </div>
          <div className="rounded-lg border border-white/15 bg-[#101418]/85 p-5 backdrop-blur"><p className="font-plex-mono text-xs text-[#e6ebef]/75">Vehicles under contract</p><CountUp to={1840} className="mt-2 block text-5xl font-semibold tracking-tight" /></div>
          <div className="rounded-lg border border-white/15 bg-[#101418]/85 p-5 backdrop-blur"><p className="font-plex-mono text-xs text-[#e6ebef]/75">Avg. turnaround</p><p className="mt-2 text-5xl font-semibold tracking-tight">6.4<span className="text-lg"> hrs</span></p></div>
          <div className="relative min-h-[150px] overflow-hidden rounded-lg border border-white/15">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 28vw, 100vw" frameClassName="absolute inset-0" />
            <span className="absolute top-3 left-3 flex items-center gap-2 rounded bg-[#101418]/90 px-2 py-1 font-plex-mono text-[11px] text-[#b7f34a]"><span className="fx-blink size-2 rounded-full bg-[#ff4a4a]" />BAY 04 · LIVE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Status() {
  const rows = [
    ["MH-04-KL-2231", "Tata Ultra T.7", "PM service", "ok", "Ready 14:30"],
    ["MH-04-JR-0918", "Ashok Leyland Dost", "Clutch replace", "wip", "Bay 02"],
    ["MH-43-BG-5520", "Force Traveller", "Brake overhaul", "wip", "Bay 06"],
    ["MH-04-HX-7741", "Eicher Pro 2049", "Breakdown tow", "alert", "En route"],
    ["MH-12-QT-3392", "Maruti Eeco Cargo", "Fitness cert.", "ok", "Passed"],
  ];
  const tone = { ok: "text-[#b7f34a]", wip: "text-amber-300", alert: "text-red-400" } as const;
  const Icon = { ok: CheckCircle2, wip: Wrench, alert: AlertTriangle } as const;
  return (
    <section className="bg-[#101418] px-5 pb-20 font-plex-sans text-[#e6ebef]">
      <div className="mx-auto max-w-7xl">
        <Panel title="Live job board · sample client view">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="font-plex-mono text-[11px] tracking-widest text-[#e6ebef]/40 uppercase">
                <tr>
                  {["Reg. no.", "Vehicle", "Job", "Status", "ETA"].map((h) => (
                    <th key={h} scope="col" className="py-2 pr-4 font-normal">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {rows.map((r) => {
                  const k = r[3] as keyof typeof tone;
                  const I = Icon[k];
                  return (
                    <tr key={r[0]}>
                      <td className="py-3 pr-4 font-plex-mono">{r[0]}</td>
                      <td className="py-3 pr-4 text-[#e6ebef]/70">{r[1]}</td>
                      <td className="py-3 pr-4 text-[#e6ebef]/70">{r[2]}</td>
                      <td className={`py-3 pr-4 ${tone[k]}`}>
                        <span className="inline-flex items-center gap-1.5 font-plex-mono text-xs uppercase">
                          <I className="size-3.5" aria-hidden /> {k === "ok" ? "Done" : k === "wip" ? "In bay" : "Recovery"}
                        </span>
                      </td>
                      <td className="py-3 font-plex-mono text-xs text-[#e6ebef]/60">{r[4]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </section>
  );
}

function Capabilities() {
  const c = [
    { icon: CalendarClock, t: "Preventive maintenance", d: "Km- and engine-hour-based PM schedules synced with your telematics.", photo: p.s.oil },
    { icon: Truck, t: "24/7 breakdown recovery", d: "Mobile vans and tow trucks on the Mumbai–Pune and Mumbai–Nashik corridors.", photo: p.s.repair },
    { icon: Gauge, t: "Diagnostics & DPF", d: "BS-VI emission systems, DEF/SCR faults and DPF regeneration.", photo: p.s.diagnostics },
    { icon: Activity, t: "Compliance & fitness", d: "RTO fitness, PUC, speed governors and AIS-140 tracking.", photo: p.s.tyres },
  ];
  return (
    <section id="capabilities" className="bg-[#e6ebef] px-5 py-24 font-plex-sans text-[#101418]">
      <div className="mx-auto max-w-7xl">
        <p className="font-plex-mono text-xs text-[#101418]/50">{"// capabilities"}</p>
        <h2 className="mt-2 text-4xl font-semibold tracking-tight">Built for vehicles that work for a living</h2>
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
          {c.map((x) => (
            <StaggerItem key={x.t} className="grid grid-cols-5 overflow-hidden rounded-lg border border-[#101418]/10 bg-white">
              <Photo photo={x.photo} sizes="20vw" frameClassName="col-span-2 min-h-[180px]" />
              <div className="col-span-3 p-5">
                <x.icon className="size-5 text-[#101418]" aria-hidden />
                <h3 className="mt-3 text-lg font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-[#101418]/60">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Contracts() {
  const t = [
    { n: "Starter", v: "10–49 vehicles", f: ["Scheduled PM", "Monthly report", "Business-hours recovery"] },
    { n: "Ops", v: "50–249 vehicles", f: ["Everything in Starter", "24/7 recovery", "Live dashboard & API", "Dedicated advisor"], hot: true },
    { n: "Enterprise", v: "250+ vehicles", f: ["On-site depot technicians", "Parts inventory management", "SLA-backed uptime", "Telematics integration"] },
  ];
  return (
    <section id="contracts" className="bg-[#101418] px-5 py-24 font-plex-sans text-[#e6ebef]">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-semibold tracking-tight">Maintenance contracts</h2>
        <p className="mt-2 text-[#e6ebef]/55">Per-vehicle monthly pricing. No lock-in beyond 90 days.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {t.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className={`rounded-lg border p-6 ${x.hot ? "border-[#b7f34a] bg-[#b7f34a]/5" : "border-white/10 bg-[#161b21]"}`}>
              <p className="font-plex-mono text-xs text-[#b7f34a]">{x.v}</p>
              <h3 className="mt-2 text-2xl font-semibold">{x.n}</h3>
              <ul className="mt-6 space-y-2 text-sm text-[#e6ebef]/75">
                {x.f.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-[#b7f34a]" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
              <a href="#onboard" className={`mt-8 block rounded py-2.5 text-center text-sm font-medium ${x.hot ? "bg-[#b7f34a] text-[#101418]" : "border border-white/15 hover:border-[#b7f34a]"}`}>
                Request pricing
              </a>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[p.about, p.gallery[0], p.gallery[1]].map((ph, i) => (
            <Reveal key={ph.id || i} variant="clip" delay={i * 0.08}>
              <Photo photo={ph} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[16/10] rounded-lg" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Onboard() {
  return (
    <section id="onboard" className="bg-[#e6ebef] px-5 py-24 font-plex-sans">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="text-4xl font-semibold tracking-tight text-[#101418]">Onboard your fleet</h2>
          <p className="mt-4 text-[#101418]/65">A fleet engineer will audit 5 vehicles free and share a cost-per-km benchmark.</p>
          <p className="mt-8 flex items-start gap-2 text-sm text-[#101418]/70">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> Plot C-17, TTC Industrial Area, MIDC Turbhe, Navi Mumbai 400705
          </p>
        </div>
        <ContactForm
          className="rounded-lg bg-white p-8 md:col-span-3"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "size", label: "Fleet size", type: "select", options: ["10–49", "50–249", "250–999", "1,000+"], required: true, half: true },
            { name: "type", label: "Vehicle type", type: "select", options: ["LCV / cargo", "HCV / trucks", "Buses", "Cabs", "Mixed"], required: true, half: true },
          ]}
          labelClassName="font-plex-mono text-xs tracking-widest text-[#101418]/60 uppercase"
          inputClassName="rounded border border-[#101418]/15 px-3 py-2.5 text-[#101418] focus:border-[#101418]"
          buttonClassName="w-full rounded bg-[#101418] py-3.5 font-medium text-[#b7f34a] hover:bg-[#1d242b]"
          submitLabel="Request fleet audit"
          successTitle="Request queued ✓"
          successMessage="Ticket FC-ONB created. A fleet engineer will contact you within 1 business day."
        />
      </div>
    </section>
  );
}

function Sla() {
  const rows = [
    ["Breakdown response (city)", "≤ 90 min", "97.8", 0.978],
    ["Scheduled service turnaround", "≤ 8 hr", "99.1", 0.991],
    ["Parts availability (top 200 SKUs)", "≥ 95%", "96.4", 0.964],
    ["Repeat-repair rate", "≤ 2%", "1.3", 0.13],
  ] as const;
  return (
    <section id="sla" className="overflow-clip bg-[#b7f34a] px-5 py-24 font-plex-sans text-[#101418] md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-plex-mono text-xs">{"// service_levels.contract"}</p>
        <h2 className="mt-3 text-5xl leading-[0.9] font-semibold tracking-[-0.05em] md:text-8xl">What we commit to</h2>
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map(([m, t, a, f]) => (
            <li key={m}>
              <div className="relative">
                <svg viewBox="0 0 200 200" className="w-full -rotate-90" fill="none" aria-hidden>
                  <circle cx="100" cy="100" r="86" stroke="#101418" strokeOpacity="0.15" strokeWidth="22" />
                  <circle className="fx-draw" cx="100" cy="100" r="86" pathLength={1 / f} stroke="#101418" strokeWidth="22" style={{ strokeDasharray: `1 ${1 / f}` }} />
                </svg>
                <p className="absolute inset-0 grid place-content-center text-center text-5xl font-semibold tracking-[-0.05em] md:text-6xl">{a}<span className="font-plex-mono text-xs tracking-normal">% · last 12 mo</span></p>
              </div>
              <h3 className="mt-5 text-lg leading-tight font-semibold">{m}</h3>
              <p className="mt-1 font-plex-mono text-sm">target {t}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Case() {
  const k = [
    ["-31%", "maintenance cost / km"],
    ["+6.2 pts", "fleet uptime"],
    ["2.1 days", "avg time off-road → 0.7"],
  ];
  return (
    <section id="case" className="bg-[#101418] px-5 py-24 font-plex-sans text-[#e6ebef]">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="font-plex-mono text-xs text-[#b7f34a]">CASE_STUDY · LAST-MILE LOGISTICS</p>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight">180 delivery vans, one year</h2>
          <p className="mt-4 text-[#e6ebef]/65">A regional logistics operator moved its light-commercial fleet to a FleetCare contract with predictive maintenance from telematics data.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {k.map(([v, l], i) => (
            <Reveal key={l} delay={i * 0.08} className="flex items-baseline justify-between gap-4 rounded-lg bg-[#161b21] p-5 ring-1 ring-white/5 sm:block lg:flex">
              <span className="font-plex-mono text-3xl text-[#b7f34a]">{v}</span>
              <span className="text-sm text-[#e6ebef]/60">{l}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101418] px-5 py-10 font-plex-mono text-xs text-[#e6ebef]/45">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <p className="text-[#e6ebef]">FleetCare Workshop Pvt. Ltd.</p>
        <p>
          Recovery hotline <a href="tel:+919167000247" className="text-[#b7f34a]">91670 00247</a>
        </p>
        <p>ops@fleetcare.co.in</p>
        <p>© 2026 · v4.2 status: all systems normal</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop09() {
  return (
    <div className="bg-[#101418]">
      <Header />
      <main>
        <Hero />
        <Status />
        <Capabilities />
        <Contracts />
        <Sla />
        <Case />
        <Onboard />
      </main>
      <Footer />
    </div>
  );
}
