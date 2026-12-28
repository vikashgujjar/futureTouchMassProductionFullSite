import { AlertTriangle, CheckCircle2, Clock, Phone, Siren, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* DrainPro Rapid Response — "Service Ticket": white, alarm red, ticket stubs and dispatch-board UI. */

const p = getPhotos("plumber-09");
const links = [
  { label: "Emergencies", href: "#emergencies" },
  { label: "Pricing", href: "#pricing" },
  { label: "Live board", href: "#board" },
  { label: "Raise ticket", href: "#ticket" },
];

function Perf() {
  return <div aria-hidden className="h-0 border-t-2 border-dashed border-[#141414]/20" />;
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#141414] bg-white font-rajdhani">
      <div className="mx-auto flex max-w-7xl items-stretch justify-between">
        <a href="#top" className="flex items-center gap-2 bg-[#e11d2e] px-5 py-3 text-2xl font-bold text-white uppercase">
          <Siren className="size-6" aria-hidden /> DrainPro
        </a>
        <nav aria-label="Primary" className="hidden flex-1 items-stretch md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="flex items-center border-l-2 border-[#141414] px-6 text-lg font-semibold text-[#141414] uppercase hover:bg-[#141414] hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="tel:+918888112112" className="hidden items-center gap-2 border-l-2 border-[#141414] bg-[#141414] px-6 text-xl font-bold text-white md:flex">
          <Phone className="size-5 text-[#e11d2e]" aria-hidden /> 88881 12112
        </a>
        <MobileMenu
          links={links}
          variant="drawer"
          buttonClassName="mr-4 text-[#141414]"
          panelClassName="bg-white text-[#141414] border-l-4 border-[#e11d2e]"
          linkClassName="font-rajdhani text-3xl font-bold uppercase"
          footer={<a href="tel:+918888112112" className="block bg-[#e11d2e] py-4 text-center font-rajdhani text-xl font-bold text-white">CALL 88881 12112</a>}
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#e11d2e] font-rubik text-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="py-14 lg:py-20">
          <p className="inline-flex items-center gap-2 bg-white px-3 py-1 font-rajdhani font-bold text-[#e11d2e] uppercase">
            <span className="size-2 animate-pulse rounded-full bg-[#e11d2e]" /> 9 crews on call · Kolkata
          </p>
          <h1 className="mt-6 font-rajdhani text-[clamp(3rem,7.1vw,7rem)] leading-[0.84] font-bold tracking-[-0.04em] uppercase">
            <Reveal as="span" variant="clip-x" className="block">Blocked drain?</Reveal>
            <Reveal as="span" variant="clip-x" delay={0.35} className="block text-[#141414]">Ticket raised.</Reveal>
            <Reveal as="span" variant="clip-x" delay={0.7} className="block">Crew dispatched.</Reveal>
          </h1>
          <p className="mt-8 max-w-lg text-lg">
            Drain unblocking, sewer jetting and CCTV pipe inspection — 24 hours a day, 365 days a year. Live tracking
            from dispatch to done.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 font-rajdhani text-xl font-bold uppercase">
            <a href="#ticket" className="bg-[#141414] px-8 py-4 transition hover:bg-white hover:text-[#141414]">Raise a ticket</a>
            <a href="tel:+918888112112" className="border-2 border-white px-8 py-4 transition hover:bg-white hover:text-[#e11d2e]">Call dispatch</a>
          </div>
        </div>
        {/* the ticket prints out of a slot in the top of the page */}
        <div className="relative mx-auto w-full max-w-md max-lg:pb-14">
          <div className="absolute inset-x-[-1.2rem] top-0 z-10 h-7 rounded-b-xl bg-[#141414] shadow-[0_12px_24px_rgb(0_0_0/.35)]"><span className="absolute inset-x-6 bottom-2 h-1.5 rounded-full bg-black" /></div>
          <div className="overflow-clip pt-3">
            <div className="animate-[ticket-print_2.6s_steps(14)_0.3s_both] bg-white text-[#141414] shadow-2xl">
              <div className="flex items-center justify-between border-b-2 border-dashed border-[#141414]/30 px-6 pt-10 pb-4 font-rajdhani text-lg uppercase">
                <span className="font-bold">Service ticket</span>
                <span>#DP-48211</span>
              </div>
              <Photo photo={p.hero} priority sizes="(min-width:1024px) 450px, 100vw" frameClassName="aspect-[4/3]" className="contrast-110 grayscale" />
              <dl className="space-y-3 p-6 text-sm">
                {[["Issue", "Kitchen main line blocked"], ["Location", "Salt Lake, Sector V"], ["Crew ETA", "24 min"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-[#141414]/10 pb-3"><dt className="text-[#141414]/65">{k}</dt><dd className="font-bold">{v}</dd></div>
                ))}
              </dl>
              <div className="mx-6 h-14 bg-[repeating-linear-gradient(90deg,#141414_0_2px,transparent_2px_5px,#141414_5px_9px,transparent_9px_11px,#141414_11px_12px,transparent_12px_16px)]" aria-hidden />
              <p className="flex items-center gap-2 p-6 font-rajdhani text-2xl font-bold text-green-700 uppercase"><CheckCircle2 className="size-6" aria-hidden /> Resolved in 41 min</p>
              <div className="h-4 bg-[#e11d2e] [clip-path:polygon(0_100%,0_50%,2.5%_0,5%_50%,7.5%_0,10%_50%,12.5%_0,15%_50%,17.5%_0,20%_50%,22.5%_0,25%_50%,27.5%_0,30%_50%,32.5%_0,35%_50%,37.5%_0,40%_50%,42.5%_0,45%_50%,47.5%_0,50%_50%,52.5%_0,55%_50%,57.5%_0,60%_50%,62.5%_0,65%_50%,67.5%_0,70%_50%,72.5%_0,75%_50%,77.5%_0,80%_50%,82.5%_0,85%_50%,87.5%_0,90%_50%,92.5%_0,95%_50%,97.5%_0,100%_50%,100%_100%)]" aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <Marquee className="border-y-2 border-[#141414] bg-[#e11d2e] py-3 font-rajdhani text-2xl font-bold text-white uppercase" speed={28}>
      {["Blocked sinks", "Sewer jetting", "CCTV inspection", "Overflowing chambers", "Root removal", "Grease traps", "Septic tanks"].map((t) => (
        <span key={t} className="mx-6 flex items-center gap-6">
          {t} <AlertTriangle className="size-5" aria-hidden />
        </span>
      ))}
    </Marquee>
  );
}

function Emergencies() {
  const e = [
    { code: "P1", t: "Sewage backflow", eta: "30 min", photo: p.s.pipes },
    { code: "P1", t: "Overflowing chamber", eta: "30 min", photo: p.s.fixtures },
    { code: "P2", t: "Blocked toilet / WC", eta: "60 min", photo: p.s.bath },
    { code: "P2", t: "Kitchen sink clogged", eta: "60 min", photo: p.gallery[0] },
    { code: "P3", t: "Slow drains", eta: "Same day", photo: p.gallery[1] },
    { code: "P3", t: "CCTV drain survey", eta: "Next day", photo: p.gallery[2] },
  ];
  return (
    <section id="emergencies" className="bg-[#f5f5f5] px-5 py-24 font-rubik">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-rajdhani text-5xl font-bold text-[#141414] uppercase">Priority levels</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {e.map((x, i) => (
            <Reveal key={x.t} delay={(i % 3) * 0.08} className="border-2 border-[#141414] bg-white">
              <div className="flex items-center justify-between px-4 py-2 font-rajdhani font-bold uppercase">
                <span className={`px-2 ${x.code === "P1" ? "bg-[#e11d2e] text-white" : x.code === "P2" ? "bg-[#141414] text-white" : "bg-[#141414]/10"}`}>{x.code}</span>
                <span className="flex items-center gap-1 text-[#141414]/60">
                  <Clock className="size-4" aria-hidden /> {x.eta}
                </span>
              </div>
              <Photo photo={x.photo} sizes="(min-width:1024px) 33vw, 50vw" frameClassName="aspect-[16/9]" />
              <Perf />
              <h3 className="p-4 font-rajdhani text-2xl font-bold text-[#141414] uppercase">{x.t}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const rows = [
    ["Call-out & diagnosis", "₹299", "Waived if job booked"],
    ["Sink / basin unblock", "₹699", "Manual & spring rod"],
    ["WC unblock", "₹899", "Incl. pan re-seal if needed"],
    ["Main line jetting", "₹2,499", "Up to 30 m, 3,000 PSI"],
    ["CCTV inspection + report", "₹3,499", "Video & PDF report"],
    ["Night surcharge (11pm–6am)", "+₹400", "Flat, no hourly rates"],
  ];
  return (
    <section id="pricing" className="bg-white px-5 py-24 font-rubik">
      <div className="mx-auto max-w-4xl border-2 border-[#141414]">
        <div className="bg-[#141414] px-6 py-4 font-rajdhani text-3xl font-bold text-white uppercase">Fixed price list</div>
        <table className="w-full text-left">
          <caption className="sr-only">DrainPro fixed prices</caption>
          <tbody>
            {rows.map(([s, pr, n]) => (
              <tr key={s} className="border-b-2 border-dashed border-[#141414]/15 last:border-0">
                <th scope="row" className="p-5 font-medium text-[#141414]">
                  {s}
                  <span className="block text-sm font-normal text-[#141414]/50">{n}</span>
                </th>
                <td className="p-5 text-right font-rajdhani text-3xl font-bold text-[#e11d2e]">{pr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Board() {
  const jobs = [
    ["#DP-48207", "Ballygunge", "WC blocked", "Resolved", "38 min"],
    ["#DP-48209", "New Town", "Chamber overflow", "On site", "—"],
    ["#DP-48210", "Behala", "Sink clogged", "En route", "ETA 12 min"],
    ["#DP-48211", "Salt Lake", "Main line", "Resolved", "41 min"],
    ["#DP-48212", "Park Street", "CCTV survey", "Scheduled", "Tomorrow 10am"],
  ];
  const tone: Record<string, string> = { Resolved: "text-green-400", "On site": "text-yellow-300", "En route": "text-[#ff5a66]", Scheduled: "text-white/60" };
  return (
    <section id="board" className="bg-[#141414] px-5 py-24 font-rubik text-white">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Truck className="size-10 text-[#e11d2e]" aria-hidden />
          <h2 className="mt-5 font-rajdhani text-5xl font-bold uppercase">Live dispatch board</h2>
          <p className="mt-4 text-white/60">Every ticket is tracked from call to completion. You get an SMS at each stage and photos of the finished job.</p>
          <Reveal variant="clip" className="mt-8">
            <Photo photo={p.about} sizes="(min-width:1024px) 33vw, 100vw" frameClassName="aspect-[4/3]" />
          </Reveal>
        </div>
        <div className="overflow-x-auto lg:col-span-8">
          <table className="w-full min-w-[560px] font-rajdhani text-lg">
            <thead className="border-b border-white/20 text-left text-sm tracking-widest text-white/40 uppercase">
              <tr>
                {["Ticket", "Area", "Issue", "Status", "Time"].map((h) => (
                  <th key={h} scope="col" className="py-3 pr-4 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {jobs.map((j) => (
                <tr key={j[0]} className="border-b border-white/10">
                  <td className="py-4 pr-4 font-bold">{j[0]}</td>
                  <td className="py-4 pr-4 text-white/70">{j[1]}</td>
                  <td className="py-4 pr-4 text-white/70">{j[2]}</td>
                  <td className={`py-4 pr-4 font-bold uppercase ${tone[j[3]]}`}>● {j[3]}</td>
                  <td className="py-4 text-white/70">{j[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Ticket() {
  return (
    <section id="ticket" className="bg-[#f5f5f5] px-5 py-24 font-rubik">
      <div className="mx-auto max-w-3xl border-2 border-[#141414] bg-white shadow-[12px_12px_0_#e11d2e]">
        <div className="flex items-center justify-between bg-[#e11d2e] px-6 py-4 font-rajdhani text-white uppercase">
          <span className="text-3xl font-bold">Raise a ticket</span>
          <span>Avg. response 4 min</span>
        </div>
        <ContactForm
          className="p-6 md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "priority", label: "Priority", type: "select", options: ["P1 — Sewage backflow / overflow", "P2 — Toilet or sink blocked", "P3 — Slow drain / inspection"], required: true },
            { name: "address", label: "Address & landmark", type: "textarea", rows: 2, required: true },
          ]}
          inputClassName="border-2 border-[#141414] bg-white px-4 py-3 text-[#141414] focus:border-[#e11d2e]"
          labelClassName="font-rajdhani text-sm font-bold tracking-widest text-[#141414] uppercase"
          buttonClassName="w-full bg-[#141414] py-4 font-rajdhani text-xl font-bold text-white uppercase hover:bg-[#e11d2e]"
          submitLabel="Dispatch a crew"
          successTitle="Ticket raised ✓"
          successMessage="Dispatch will call you in under 5 minutes with your crew's ETA."
        />
      </div>
    </section>
  );
}

function Zones() {
  const z = [
    ["Z1", "Salt Lake · New Town · Rajarhat", "35 min", "8 vans", "top-[16%] left-[64%]"],
    ["Z2", "Park Street · Ballygunge · Bhowanipore", "40 min", "6 vans", "top-[46%] left-[36%]"],
    ["Z3", "Behala · Tollygunge · Jadavpur", "45 min", "5 vans", "top-[74%] left-[56%]"],
    ["Z4", "Howrah · Dum Dum · Barasat", "50 min", "5 vans", "top-[24%] left-[18%]"],
  ];
  return (
    <section id="zones" className="overflow-clip bg-[#141414] px-5 py-24 font-rubik text-white md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 className="font-rajdhani text-6xl leading-[0.85] font-bold uppercase md:text-8xl">Response zones</h2>
          <ul className="mt-10">
            {z.map(([id, area, eta, vans]) => (
              <li key={id} className="flex items-center gap-5 border-t border-white/20 py-5 last:border-b">
                <span className="font-rajdhani text-4xl font-bold text-[#ff4d5c]">{id}</span>
                <div className="min-w-0 flex-1"><p className="font-semibold">{area}</p><p className="text-sm text-white/65">{vans} on shift</p></div>
                <p className="text-right font-rajdhani text-4xl font-bold">{eta}<span className="block text-xs font-medium text-white/60 uppercase">avg ETA</span></p>
              </li>
            ))}
          </ul>
        </div>
        {/* radar */}
        <div className="relative mx-auto aspect-square w-full max-w-[34rem] rounded-full border-2 border-[#ff4d5c]/60 bg-[repeating-radial-gradient(circle,transparent_0_16.4%,#ff4d5c55_16.5%_16.8%)]" aria-hidden>
          <span className="absolute inset-x-0 top-1/2 h-px bg-[#ff4d5c]/40" /><span className="absolute inset-y-0 left-1/2 w-px bg-[#ff4d5c]/40" />
          <div className="fx-orbit absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_70%,#e11d2ecc)]" style={vars({ "--fx-t": "5s" })} />
          {z.map(([id, , , , pos], i) => (
            <span key={id} className={`absolute grid size-12 place-items-center rounded-full bg-[#e11d2e] font-rajdhani text-lg font-bold ${pos}`}>
              <span className="fx-pulse absolute inset-0 rounded-full border-2 border-[#ff4d5c]" style={vars({ "--fx-d": `${i * 0.6}s` })} />{id}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closed() {
  const t = [
    ["#DP-48213", "Kitchen sink blocked, water backing up", "Cleared in 38 min. Lovely chap, explained everything.", "Ananya, Ballygunge", "100%", "-6deg"],
    ["#DP-48177", "Bathroom floor trap overflowing", "Came at 2 am, sorted by 3. Saved our flat below.", "Rohit, Jadavpur", "0%", "3deg"],
    ["#DP-48102", "Society main line choked", "CCTV survey showed the root ingress. Fixed same day.", "Secretary, Lake Gardens", "-100%", "-2deg"],
  ];
  return (
    <section id="closed" className="overflow-clip bg-[#f5f5f5] px-5 py-24 font-rubik text-[#141414] md:py-32">
      <h2 className="text-center font-rajdhani text-6xl leading-[0.85] font-bold uppercase md:text-8xl">Spiked &amp; closed</h2>
      <div className="fx-deal mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-3">
        {t.map(([no, issue, q, n, x, r]) => (
          <div key={no} style={vars({ "--x": x, "--r": r })}>
            <article className="relative h-full bg-[#fffbe8] p-7 pt-14 shadow-[0_24px_50px_-18px_rgb(0_0_0/.4)]">
              <span className="absolute top-4 left-1/2 size-5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#777_60%,#222)] shadow" aria-hidden />
              <p className="flex justify-between text-sm font-semibold"><span>{no}</span></p>
              <p className="mt-1 text-sm text-[#141414]/70">{issue}</p>
              <p className="mt-5 border-t-2 border-dashed border-[#141414]/25 pt-5 text-xl leading-snug font-semibold">“{q}”</p>
              <p className="mt-4 text-sm font-semibold text-[#c01524]">★★★★★ · {n}</p>
              <span className="absolute right-4 bottom-10 -rotate-[18deg] rounded border-4 border-[#e11d2e] px-3 font-rajdhani text-4xl font-bold text-[#e11d2e] uppercase opacity-25" aria-hidden>Closed</span>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-2 border-[#141414] bg-white font-rajdhani">
      <div className="mx-auto grid max-w-7xl md:grid-cols-4">
        {[
          ["Dispatch 24/7", <a key="t" href="tel:+918888112112" className="hover:text-[#e11d2e]">88881 12112</a>],
          ["Email", <a key="e" href="mailto:dispatch@drainpro.in" className="hover:text-[#e11d2e]">dispatch@drainpro.in</a>],
          ["Depot", "14/2 EM Bypass, Kolkata 700107"],
          ["Since", "2017 · 24 vans across Kolkata"],
        ].map(([k, v], i) => (
          <div key={i} className="border-b-2 border-[#141414] p-6 md:border-r-2 md:border-b-0 md:last:border-r-0">
            <p className="text-sm tracking-widest text-[#141414]/50 uppercase">{k}</p>
            <div className="mt-1 text-xl font-bold text-[#141414]">{v}</div>
          </div>
        ))}
      </div>
      <p className="bg-[#141414] px-5 py-3 text-center text-sm tracking-widest text-white/60 uppercase">© 2026 DrainPro Rapid Response Pvt. Ltd.</p>
    </footer>
  );
}

export default function Plumber09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Emergencies />
        <Pricing />
        <Board />
        <Zones />
        <Closed />
        <Ticket />
      </main>
      <Footer />
    </div>
  );
}
