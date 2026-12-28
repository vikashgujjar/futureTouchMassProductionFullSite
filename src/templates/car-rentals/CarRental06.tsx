import { Droplets, Mountain, Radio, Snowflake, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* SUV Trails — "Off-Road Rugged": khaki, olive, stencil numbers, topo-line pattern, spec plates. Teko + Rubik. */

const p = getPhotos("car-rental-06");
const links = [
  { label: "Rigs", href: "#rigs" },
  { label: "Terrain", href: "#terrain" },
  { label: "Prep", href: "#prep" },
  { label: "Book", href: "#book" },
];

const topo = "[background-image:repeating-radial-gradient(circle_at_30%_40%,transparent_0,transparent_22px,rgba(75,83,32,0.12)_23px,transparent_24px)]";

const rigs = [
  { n: "Jeep Wrangler Rubicon", ph: p.gallery[0], specs: [["Clearance", "252 mm"], ["Wading", "760 mm"], ["Lockers", "F + R"], ["Seats", "4"]], pr: "₹9,500" },
  { n: "Jeep Wrangler Unlimited", ph: p.tall, specs: [["Clearance", "232 mm"], ["Wading", "760 mm"], ["Low range", "Yes"], ["Seats", "5"]], pr: "₹8,200" },
  { n: "Toyota Land Cruiser Prado", ph: p.gallery[3], specs: [["Clearance", "215 mm"], ["Wading", "700 mm"], ["Rear diff lock", "Yes"], ["Seats", "7"]], pr: "₹11,500" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-[#1e1f16] bg-[#e9e4d4] font-rubik">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-teko text-4xl leading-none font-semibold text-[#1e1f16] uppercase">
          <Mountain className="size-7 text-[#4b5320]" aria-hidden /> SUV Trails
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 font-teko text-2xl text-[#1e1f16] uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#4b5320]">{l.label}</a>)}
          <a href="#book" className="bg-[#4b5320] px-5 pt-1.5 pb-0.5 text-[#e9e4d4] hover:bg-[#1e1f16]">Book a rig</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#1e1f16]" panelClassName="bg-[#4b5320] text-[#e9e4d4]" linkClassName="font-teko text-5xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#1e1f16]">
      <Photo photo={p.hero} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(#1e1f1699,transparent_35%,#1e1f16f2_88%)]" aria-hidden />
      {/* contour lines settle over the valley */}
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full" aria-hidden>
        {Array.from({ length: 11 }, (_, i) => {
          const k = i * 34;
          return <path key={i} d={`M${980 - k} ${330 - k * 0.35}C${1060 - k * 0.2} ${180 - k} ${1290 + k * 0.6} ${200 - k * 0.6} ${1310 + k} ${340 + k * 0.1}S${1190 + k * 0.5} ${560 + k * 0.9} ${1080 - k * 0.2} ${520 + k}S${900 - k * 1.2} ${470 + k * 0.4} ${980 - k} ${330 - k * 0.35}Z`} fill="none" stroke="#e9e4d4" strokeOpacity={0.75 - i * 0.05} strokeWidth={i % 4 ? 1.2 : 2.6} pathLength={1} className="fx-draw-in" style={vars({ "--fx-d": `${i * 0.12}s` })} />;
        })}
      </svg>
      <div className="mx-auto flex min-h-[94svh] max-w-7xl flex-col justify-end px-5 pt-24 pb-28 md:px-10">
        <p className="w-fit bg-[#e9e4d4] px-3 pt-1 font-teko text-2xl text-[#1e1f16] uppercase">Grid 34°N · Manali base camp</p>
        <h1 className="mt-4 font-teko text-[clamp(4.9rem,16.5vw,15rem)] leading-[0.74] font-semibold tracking-[-0.02em] text-[#e9e4d4] uppercase">Where the<br />tarmac ends.</h1>
        <div className="mt-8 grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <dl className="grid max-w-2xl grid-cols-3 border-2 border-[#e9e4d4] bg-[#1e1f16] font-rubik text-[#e9e4d4]">
            {[["Rigs", 46], ["Passes cleared", 14], ["Recovery bases", 5]].map(([l, n], i) => (
              <div key={l} className={`p-4 ${i ? "border-l-2 border-[#e9e4d4]" : ""}`}>
                <dd className="font-teko text-6xl leading-none">{n}</dd>
                <dt className="text-xs uppercase">{l}</dt>
              </div>
            ))}
          </dl>
          {/* inclinometer */}
          <div className="relative size-44 overflow-hidden rounded-full border-[8px] border-[#e9e4d4] bg-[#1e1f16] max-md:hidden" role="img" aria-label="Inclinometer reading side tilt">
            <div className="fx-sway absolute -inset-6 flex items-center" style={vars({ "--fx-deg": "19deg", "--fx-t": "2.6s" })}>
              <span className="absolute inset-x-0 top-1/2 h-1/2 bg-[#7d8a35]" />
              <svg viewBox="0 0 120 90" className="relative mx-auto -mt-14 w-24"><path d="M22 14h76l8 26 6 6v22H8V46l6-6Z" fill="#e9e4d4" /><path d="M30 20h60l5 18H25Z" fill="#1e1f16" /><path d="M10 68h22v18H10ZM88 68h22v18H88Z" fill="#e9e4d4" /><circle cx="24" cy="53" r="5" fill="#ffb84d" /><circle cx="96" cy="53" r="5" fill="#ffb84d" /></svg>
            </div>
            <span className="absolute inset-x-0 top-1 text-center font-teko text-xl text-[#e9e4d4]">19°</span>
          </div>
        </div>
      </div>
      {/* tyre tracks */}
      <div className="absolute inset-x-0 bottom-0 flex h-16 flex-col justify-around overflow-hidden bg-[#4b5320]" aria-hidden>
        {[0, 1].map((k) => <span key={k} className="h-5 animate-[charge-up_2.4s_cubic-bezier(0.6,0,0.2,1)_0.4s_both] bg-[repeating-linear-gradient(65deg,#1e1f16_0_9px,transparent_9px_20px)]" style={{ transform: k ? "scaleY(-1)" : undefined }} />)}
      </div>
    </section>
  );
}

function Rigs() {
  return (
    <section id="rigs" className={`bg-[#e9e4d4] px-5 py-24 md:px-10 ${topo}`}>
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-teko text-7xl leading-none font-semibold text-[#1e1f16] uppercase md:text-8xl">The rigs</h2></Reveal>
        <Stagger className="mt-12 grid gap-8 lg:grid-cols-3">
          {rigs.map((r, i) => (
            <StaggerItem key={r.n} as="article" className="border-4 border-[#1e1f16] bg-[#f4f0e4]">
              <div className="relative aspect-[4/3] border-b-4 border-[#1e1f16]">
                <Photo photo={r.ph} sizes="(min-width:1024px) 32vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                <span className="absolute top-3 left-3 bg-[#1e1f16] px-3 pt-1 font-teko text-3xl text-[#e9e4d4]">0{i + 1}</span>
              </div>
              <div className="p-5">
                <h3 className="font-teko text-4xl leading-none text-[#1e1f16] uppercase">{r.n}</h3>
                <dl className="mt-4 grid grid-cols-2 gap-px border-2 border-[#4b5320] bg-[#4b5320] font-rubik text-sm">
                  {r.specs.map(([k, v]) => (
                    <div key={k} className="bg-[#f4f0e4] p-2.5">
                      <dt className="text-xs text-[#1e1f16]/55 uppercase">{k}</dt>
                      <dd className="font-bold text-[#1e1f16]">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 font-teko text-4xl text-[#4b5320]">{r.pr}<span className="font-rubik text-sm text-[#1e1f16]/55"> / day · self-drive</span></p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Terrain() {
  const t = [
    { label: "Snow", icon: Snowflake, ph: p.gallery[4], t: "Rohtang & Sach Pass", d: "Snow chains, studded tyres and a heated cabin. Rigs leave Manali by 6am to beat the thaw.", grade: "Grade 4" },
    { label: "High passes", icon: Mountain, ph: p.gallery[2], t: "Spiti & Ladakh circuits", d: "Long-range tanks, oxygen cylinder and a satellite tracker in every rig above 4,000 m.", grade: "Grade 3" },
    { label: "River crossings", icon: Droplets, ph: p.cta, t: "Pin Valley & Kinnaur", d: "Snorkel-equipped Wranglers; we brief you on reading water depth before every crossing.", grade: "Grade 5" },
  ];
  return (
    <section id="terrain" className="bg-[#4b5320] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-teko text-7xl leading-none font-semibold text-[#e9e4d4] uppercase">Pick your terrain</h2></Reveal>
        <Tabs
          listClassName="mt-10 flex flex-wrap gap-2 font-teko"
          tabClassName="border-2 border-[#e9e4d4]/50 px-5 pt-1.5 pb-0.5 text-2xl uppercase text-[#e9e4d4]"
          activeClassName="text-[#1e1f16]!"
          indicatorClassName="bg-[#e9e4d4]"
          panelClassName="mt-8"
          tabs={t.map((x) => ({
            label: x.label,
            content: (
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden border-4 border-[#e9e4d4]">
                  <Photo photo={x.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
                <div className="font-rubik text-[#e9e4d4]">
                  <x.icon className="size-10" aria-hidden />
                  <h3 className="mt-3 font-teko text-5xl uppercase">{x.t}</h3>
                  <p className="mt-3 text-[#e9e4d4]/80">{x.d}</p>
                  <p className="mt-5 inline-block bg-[#e9e4d4] px-3 pt-1 font-teko text-2xl text-[#1e1f16] uppercase">Difficulty · {x.grade}</p>
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Prep() {
  return (
    <section id="prep" className={`bg-[#e9e4d4] px-5 py-24 md:px-10 ${topo}`}>
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        {[
          [Wrench, "48-point trail check", "Every rig gets a full underbody inspection and fresh fluids before you collect it."],
          [Radio, "Recovery on call", "Five recovery bases from Manali to Kaza; average reach time 3 hours."],
          [Mountain, "Trail briefing", "45 minutes with a lead driver on low range, hill descent and recovery kit."],
        ].map(([Icon, t, d], i) => {
          const I = Icon as typeof Mountain;
          return (
            <Reveal key={t as string} delay={i * 0.1} className="border-l-4 border-[#4b5320] pl-6">
              <I className="size-8 text-[#4b5320]" aria-hidden />
              <h3 className="mt-4 font-teko text-4xl leading-none text-[#1e1f16] uppercase">{t as string}</h3>
              <p className="mt-2 font-rubik text-[#1e1f16]/70">{d as string}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#1e1f16] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-teko text-8xl leading-[0.85] font-semibold text-[#e9e4d4] uppercase">Book a rig</h2>
          <p className="mt-5 font-rubik text-[#e9e4d4]/70">Season runs mid-May to October. 4×4 experience isn&apos;t required — the briefing is.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden border-4 border-[#e9e4d4]/30">
            <Photo photo={p.gallery[5]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="border-4 border-[#e9e4d4] bg-[#e9e4d4] p-6 font-rubik md:p-8"
          fields={[
            { name: "name", label: "Lead driver", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "rig", label: "Rig", type: "select", options: rigs.map((r) => r.n), required: true },
            { name: "from", label: "Pickup", type: "date", required: true, half: true },
            { name: "to", label: "Return", type: "date", required: true, half: true },
            { name: "route", label: "Planned route", type: "textarea", rows: 3 },
          ]}
          labelClassName="font-teko text-xl uppercase text-[#1e1f16]"
          inputClassName="border-2 border-[#1e1f16] bg-[#f4f0e4] px-4 py-3 text-[#1e1f16] focus:border-[#4b5320]"
          buttonClassName="w-full bg-[#4b5320] pt-3 pb-2 font-teko text-3xl text-[#e9e4d4] uppercase hover:bg-[#1e1f16]"
          submitLabel="Lock it in"
          successClassName="text-[#1e1f16]"
          successTitle="Roger that."
          successMessage="Base camp will call to confirm your rig and briefing slot."
        />
      </div>
    </section>
  );
}

function Routes() {
  const r = [
    ["R-01", "Spiti circuit", "1,050 km", "9 days", "Hard", "M0 150 60 120 110 130 170 70 230 95 300 28 360 60 430 18 500 70 560 50 640 110 720 90 800 140", "4,590 m"],
    ["R-02", "Zanskar valley", "820 km", "7 days", "Hard", "M0 130 90 110 150 60 210 80 270 20 340 55 400 40 470 24 540 66 620 58 700 110 800 120", "5,090 m"],
    ["R-03", "Western Ghats", "640 km", "5 days", "Moderate", "M0 160 80 140 140 112 210 130 280 92 350 118 430 84 500 112 580 98 660 136 730 126 800 158", "1,650 m"],
    ["R-04", "Rann of Kutch", "720 km", "4 days", "Easy", "M0 162 120 158 220 161 330 154 420 160 540 156 650 161 720 157 800 160", "120 m"],
  ];
  return (
    <section id="routes" className="overflow-clip bg-[#e9e4d4] py-24 font-rubik text-[#1e1f16] md:py-32">
      <h2 className="mx-auto max-w-7xl px-5 font-teko text-8xl leading-[0.8] font-semibold uppercase md:px-10 md:text-[13rem]">Mapped routes</h2>
      {/* every route is its own elevation profile */}
      <ol className="mt-12 border-t-2 border-[#1e1f16]">
        {r.map(([code, t, km, d, lvl, path, top]) => (
          <li key={code} className="group relative isolate border-b-2 border-[#1e1f16] transition-colors duration-500 hover:bg-[#f4f0e4]">
            <svg viewBox="0 0 800 170" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-[88%] w-full" aria-hidden>
              <path d={`${path}V170H0Z`} fill="#4b5320" fillOpacity="0.2" className="transition-all duration-500 group-hover:fill-opacity-40" />
              <path d={path} fill="none" stroke="#4b5320" strokeWidth="4" vectorEffect="non-scaling-stroke" pathLength={1} className="fx-draw" />
            </svg>
            <div className="mx-auto grid max-w-7xl items-center gap-x-8 gap-y-2 px-5 py-10 md:grid-cols-[6rem_1fr_auto_8rem] md:px-10 md:py-14">
              <span className="font-teko text-4xl text-[#4b5320]">{code}</span>
              <h3 className="font-teko text-6xl leading-[0.8] font-semibold uppercase transition-transform duration-500 group-hover:translate-x-4 md:text-8xl">{t}</h3>
              <p className="font-medium">{km} · {d} · highest point {top}<br />GPX file and fuel-stop list included</p>
              <span className="w-fit bg-[#1e1f16] px-3 pt-1.5 font-teko text-2xl text-[#e9e4d4] uppercase md:justify-self-end">{lvl}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#1e1f16] px-5 py-24 font-rubik text-[#e9e4d4] md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-teko text-7xl leading-none font-semibold uppercase md:text-8xl">Field questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need off-road experience?", content: "Not for Easy or Moderate routes. For Hard routes we ask for a 2-hour 4x4 briefing at our yard before you set off." },
              { title: "What recovery gear is in the car?", content: "Recovery straps, a shovel, a tyre inflator, a full-size spare and a satellite messenger for areas with no signal." },
              { title: "What if I break down in the mountains?", content: "Our recovery partners cover Himachal, Ladakh and Uttarakhand. Response time is usually under six hours." },
            ]}
            itemClassName="border-b-2 border-[#e9e4d4]/20"
            buttonClassName="py-5 font-teko text-3xl uppercase"
            panelClassName="pb-5 text-[#e9e4d4]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-4 border-[#4b5320] bg-[#1e1f16] px-5 py-10 font-rubik text-sm text-[#e9e4d4]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-teko text-4xl leading-none text-[#e9e4d4] uppercase">SUV Trails</p>
        <p>Old Manali Road, Manali, HP 175131 · <a href="tel:+911902252525" className="hover:text-[#e9e4d4]">+91 1902 252 525</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function CarRental06() {
  return (
    <div className="bg-[#e9e4d4]">
      <Header />
      <main>
        <Hero />
        <Rigs />
        <Terrain />
        <Prep />
        <Routes />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
