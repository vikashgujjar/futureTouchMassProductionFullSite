import { Gauge, Snowflake, Wind, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* CoolAir HVAC — "Cool Tech": ice blue, navy, frosted glass panels, thermostat readout, AMC tiers. Space Grotesk. */

const p = getPhotos("home-service-03");
const links = [
  { label: "Services", href: "#services" },
  { label: "AMC plans", href: "#amc" },
  { label: "Brands", href: "#brands" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#2563eb]/10 bg-[#eef6ff]/80 font-space-grotesk backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-bold text-[#0b1d3d]">
          <Snowflake className="size-6 text-[#2563eb]" aria-hidden /> CoolAir<span className="text-[#2563eb]">HVAC</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-[#0b1d3d]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#2563eb]">{l.label}</a>)}
          <a href="#book" className="rounded-lg bg-[#2563eb] px-5 py-2.5 font-semibold text-white hover:bg-[#0b1d3d]">Book a service</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0b1d3d]" panelClassName="bg-white/95 text-[#0b1d3d] backdrop-blur" linkClassName="text-2xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  const temps = [
    ["t18", "18", "group-has-[#t18:checked]/ac:block"],
    ["t21", "21", "group-has-[#t21:checked]/ac:block"],
    ["t24", "24", "group-has-[#t24:checked]/ac:block"],
    ["t27", "27", "group-has-[#t27:checked]/ac:block"],
    ["t30", "30", "group-has-[#t30:checked]/ac:block"],
  ] as const;
  return (
    <section id="top" className="group/ac relative isolate overflow-hidden bg-[#b9dcff] px-5 pt-8 pb-20 font-space-grotesk text-[#0b1d3d] transition-colors duration-1000 has-[#t18:checked]:bg-[#8cc4ff] has-[#t21:checked]:bg-[#a6d2ff] has-[#t27:checked]:bg-[#ffe0ad] has-[#t30:checked]:bg-[#ffb98a] md:px-10">
      <div className="mx-auto max-w-[92rem]">
        {/* the unit on the wall: the remote below really changes it */}
        <div className="relative z-10 mx-auto h-24 max-w-[80rem] rounded-[1.6rem_1.6rem_0.8rem_0.8rem] bg-gradient-to-b from-white to-[#e8eef7] shadow-[0_24px_40px_-20px_#0b1d3d88] md:h-40" aria-hidden>
          <span className="absolute top-1/2 left-8 -translate-y-1/2 text-xl font-bold tracking-tight text-[#2563eb] md:left-14 md:text-3xl">❄ CoolAir</span>
          <span className="absolute top-1/2 right-8 -translate-y-1/2 text-4xl font-bold tabular-nums md:right-14 md:text-6xl">{temps.map(([id, n, c]) => <span key={id} className={`hidden ${c}`}>{n}°</span>)}</span>
          <span className="absolute inset-x-[5%] bottom-2 h-3 origin-top animate-[louvre_4s_ease-in-out_infinite_alternate] rounded-full bg-[#0b1d3d] md:bottom-3 md:h-5" />
        </div>
        <svg viewBox="0 0 1200 760" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-28 -z-10 h-[75%] w-full md:top-44" aria-hidden>
          {[140, 320, 500, 680, 860, 1040].map((x, i) => <path key={x} d={`M${x} 0C${x - 70} 180 ${x + 90} 320 ${x} 500S${x - 40} 700 ${x - 20} 760`} fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" strokeOpacity="0.55" className="fx-dash" style={vars({ "--fx-dash": "120 90", "--fx-t": `${3.4 + (i % 3) * 0.7}s` })} vectorEffect="non-scaling-stroke" />)}
        </svg>
        <div className="mt-12 grid items-end gap-12 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="font-semibold">AC · Central HVAC · VRF · Chillers</p>
            <h1 className="mt-4 text-[clamp(3.8rem,11.5vw,11.5rem)] leading-[0.88] font-bold tracking-[-0.07em]">Stay cool. <span className="block text-[#1d4ed8]">Pay less</span> for it.</h1>
            <p className="mt-8 max-w-xl text-xl font-medium">Same-day AC repair, gas top-ups and annual maintenance for homes and offices across Hyderabad. A clean AC uses up to 25% less power.</p>
            <div className="mt-8 flex flex-wrap gap-3 font-semibold">
              <a href="#book" className="rounded-lg bg-[#0b1d3d] px-7 py-4 text-white hover:bg-[#1d4ed8]">Book same-day repair</a>
              <a href="#amc" className="rounded-lg bg-white px-7 py-4 hover:bg-[#0b1d3d] hover:text-white">See AMC plans</a>
            </div>
          </div>
          <fieldset className="mx-auto w-60 rotate-6 rounded-[2.4rem] bg-white p-5 shadow-[0_40px_60px_-24px_#0b1d3daa,inset_0_-8px_0_#dbe3ee]">
            <legend className="sr-only">Set the temperature</legend>
            <p className="rounded-2xl bg-[#cfe3d2] p-4 text-right text-7xl font-bold tracking-tight tabular-nums" aria-hidden>{temps.map(([id, n, c]) => <span key={id} className={`hidden ${c}`}>{n}<span className="text-3xl">°C</span></span>)}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {temps.map(([id, n], i) => (
                <label key={id} className={`grid h-14 cursor-pointer place-items-center rounded-2xl bg-[#e4ebf5] text-lg font-bold shadow-[0_4px_0_#b9c6d8] transition has-checked:translate-y-1 has-checked:bg-[#1d4ed8] has-checked:text-white has-checked:shadow-none has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#0b1d3d] ${i === 4 ? "col-span-2" : ""}`}>
                  <input type="radio" name="ac-temp" id={id} defaultChecked={n === "24"} className="sr-only" />{n}°
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="relative mt-16 aspect-[4/3] overflow-hidden rounded-[2rem] md:aspect-[21/9]"><Photo photo={p.gallery[2]} priority sizes="(min-width:1472px) 1472px, 100vw" className="object-cover object-[50%_20%]" frameClassName="absolute inset-0" /></div>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    [Wrench, "Repair in 4 hours", "Not cooling, leaking, tripping or noisy — diagnosed and fixed on the first visit in 87% of cases.", p.gallery[0]],
    [Wind, "Jet-pump deep clean", "Coil and blower cleaned with a foam jet. Restores airflow and kills mould.", p.s.hvac],
    [Gauge, "Gas charging", "Leak test, vacuum and R32/R410A top-up with pressure readings on your invoice.", p.gallery[1]],
    [Snowflake, "Installation", "Split, cassette and VRF installation with copper piping and vibration pads.", p.gallery[5]],
  ] as const;
  return (
    <section id="services" className="bg-white px-5 py-24 font-space-grotesk text-[#0b1d3d] md:px-10 md:py-32">
      <div className="mx-auto max-w-[92rem]">
        <h2 className="text-6xl leading-[0.9] font-bold tracking-[-0.06em] md:text-9xl">Services</h2>
        <div className="fx-panels mt-12 h-[130vh] max-h-[62rem] flex-col gap-3 [--fx-open:1.2] md:h-[40rem] md:flex-row md:[--fx-open:3.2]">
          {s.map(([Icon, t, d, ph]) => (
            <article key={t} tabIndex={0} className="relative min-h-0 overflow-hidden rounded-[2rem] outline-offset-4">
              <Photo photo={ph} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d3d] via-[#0b1d3d]/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:max-w-[26rem] md:p-7">
                <Icon className="size-9 text-[#93c5fd]" aria-hidden />
                <h3 className="mt-3 text-2xl leading-none font-bold tracking-tight md:text-3xl">{t}</h3>
                <p className="fx-open mt-3 text-base">{d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Amc() {
  const plans = [
    ["Basic", "₹1,499", "per AC / year", ["2 preventive services", "Free gas leak check", "10% off spares"]],
    ["Comprehensive", "₹3,999", "per AC / year", ["3 services incl. jet wash", "Gas top-up included", "Spares & PCB covered", "4-hour response"]],
    ["Commercial", "Custom", "VRF, ducted & chillers", ["Monthly PPM visits", "Energy audit report", "On-site technician option", "2-hour SLA"]],
  ] as const;
  return (
    <section id="amc" className="bg-[#0b1d3d] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-space-grotesk text-4xl font-bold text-white md:text-5xl">Annual maintenance contracts</h2>
          <p className="font-space-grotesk text-white/60"><CountUp to={8400} suffix="+" className="font-bold text-[#93c5fd]" /> ACs under AMC</p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map(([n, pr, u, f], i) => (
            <Reveal key={n} delay={i * 0.08} className={`rounded-3xl p-7 font-space-grotesk ${i === 1 ? "bg-gradient-to-b from-[#2563eb] to-[#1e40af] text-white" : "border border-white/10 bg-white/5 text-white"}`}>
              <h3 className="text-xl font-bold">{n}</h3>
              <p className="mt-4 text-4xl font-bold">{pr}</p>
              <p className="text-sm text-white/60">{u}</p>
              <ul className="mt-6 space-y-2.5 text-sm text-white/85">
                {f.map((x) => <li key={x} className="flex gap-2"><Snowflake className="size-4 shrink-0 text-[#93c5fd]" aria-hidden />{x}</li>)}
              </ul>
              <a href="#book" className={`mt-8 block rounded-lg py-3 text-center text-sm font-semibold ${i === 1 ? "bg-white text-[#1e40af] hover:bg-[#eef6ff]" : "border border-white/20 hover:bg-white/10"}`}>{i === 2 ? "Request a site survey" : "Choose plan"}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section id="brands" className="bg-[#eef6ff] px-5 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h2 className="font-space-grotesk text-3xl font-bold text-[#0b1d3d]">We service every major brand</h2>
          <p className="mt-2 font-space-grotesk text-[#0b1d3d]/60">Genuine spares, factory-trained technicians.</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {["Daikin", "Voltas", "Blue Star", "LG", "Samsung", "Hitachi", "Carrier", "Mitsubishi"].map((b) => (
            <div key={b} className="rounded-2xl border border-white bg-white/70 py-5 text-center font-space-grotesk font-bold text-[#0b1d3d]/70 backdrop-blur">{b}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-space-grotesk text-4xl font-bold text-[#0b1d3d] md:text-5xl">Book a technician</h2>
          <p className="mt-4 font-space-grotesk text-[#0b1d3d]/65">Visiting charge ₹299, waived if you go ahead with the repair. Mon – Sun, 8am – 9pm.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl">
            <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-3xl border border-[#0b1d3d]/10 bg-[#eef6ff] p-6 font-space-grotesk md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "issue", label: "What's wrong?", type: "select", options: ["Not cooling", "Water leaking", "Noise / smell", "Service / deep clean", "New installation", "AMC enquiry"], required: true, half: true },
            { name: "units", label: "Number of ACs", type: "number", required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "brand", label: "Brand", type: "text", half: true },
          ]}
          labelClassName="text-sm font-semibold text-[#0b1d3d]"
          inputClassName="rounded-lg border border-[#0b1d3d]/15 bg-white px-4 py-3 text-[#0b1d3d] focus:border-[#2563eb]"
          buttonClassName="w-full rounded-lg bg-[#2563eb] py-4 font-semibold text-white hover:bg-[#0b1d3d]"
          submitLabel="Book technician"
          successClassName="text-[#0b1d3d]"
          successTitle="Booked ❄️"
          successMessage="Your technician's name and ETA will arrive by SMS."
        />
      </div>
    </section>
  );
}

function Signs() {
  const s = [
    ["Weak cooling", "Room takes over 30 minutes to cool, or never quite gets there."],
    ["Water dripping", "Leaks from the indoor unit usually mean a blocked drain pipe."],
    ["Strange noises", "Rattling, buzzing or squealing from either unit."],
    ["Rising bills", "A clogged coil can raise power use by 15% or more."],
  ];
  return (
    <section id="signs" className="overflow-hidden bg-[#1d4ed8] px-5 py-24 font-space-grotesk text-white md:px-10 md:py-32">
      <div className="mx-auto max-w-[92rem]">
        <h2 className="max-w-5xl text-5xl leading-[0.92] font-bold tracking-[-0.055em] md:text-8xl">Signs your AC needs a service</h2>
        {/* four units, each showing its own symptom */}
        <ul className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {s.map(([t, d], i) => (
            <li key={t} className="relative">
              <div className={`relative flex h-36 items-center justify-between rounded-[1.4rem_1.4rem_0.7rem_0.7rem] bg-gradient-to-b from-white to-[#dfe8f5] px-7 text-[#0b1d3d] shadow-[0_26px_40px_-20px_#0008] md:h-44 md:px-10 ${i === 2 ? "animate-[rattle_0.18s_linear_infinite_alternate]" : ""}`}>
                <h3 className="text-3xl font-bold tracking-tight md:text-5xl">{t}</h3>
                <span className={`size-4 shrink-0 rounded-full ${["bg-[#f59e0b]", "bg-[#0ea5e9]", "bg-[#ef4444]", "bg-[#ef4444]"][i]} fx-blink`} aria-hidden />
                <span className="absolute inset-x-[5%] bottom-3 h-3 rounded-full bg-[#0b1d3d]" aria-hidden />
              </div>
              {i === 0 && <span className="absolute top-full left-1/2 mt-1 h-10 w-1.5 animate-[pour-drop_3s_linear_infinite] rounded-full bg-white/50" aria-hidden />}
              {i === 1 && [18, 34, 60, 81].map((l, k) => <span key={l} className="absolute top-full h-4 w-3 animate-[drip-fall_1.7s_ease-in_infinite] rounded-[60%_60%_50%_50%/80%_80%_40%_40%] bg-[#7dd3fc]" style={{ left: `${l}%`, animationDelay: `${k * 0.43}s` }} aria-hidden />)}
              {i === 3 && <div className="absolute top-full right-6 flex h-14 items-end gap-1.5 pt-2" aria-hidden>{[30, 42, 55, 74, 100].map((x) => <span key={x} className="w-3 rounded-t bg-[#fbbf24]" style={{ height: `${x}%` }} />)}</div>}
              <p className={`mt-6 max-w-md text-xl font-medium ${i === 1 ? "pt-6" : ""} ${i === 3 ? "pr-32 md:pr-0" : ""}`}>{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-space-grotesk md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-space-grotesk text-4xl font-bold text-[#0b1d3d] md:text-5xl">AC questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How often should I service my AC?", content: "Every 3 to 4 months in heavy summer use, and before the season starts. Filters should be rinsed every two weeks." },
              { title: "Is a gas top-up needed every year?", content: "No. A sealed system shouldn't lose gas. If it's low, there's a leak, and we find and fix it first." },
              { title: "Do you service all brands?", content: "Yes, split, window and cassette units from all major brands, plus inverter models." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-[#eef6ff]"
            buttonClassName="px-6 py-5 font-semibold text-[#0b1d3d]"
            panelClassName="px-6 pb-5 text-[#0b1d3d]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b1d3d] px-5 py-10 font-space-grotesk text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="flex items-center gap-2 font-bold text-white"><Snowflake className="size-5 text-[#93c5fd]" aria-hidden /> CoolAir HVAC</p>
        <a href="tel:+914023401199" className="hover:text-white">040 2340 1199</a>
        <p>© 2026 · Hyderabad</p>
      </div>
    </footer>
  );
}

export default function HomeService03() {
  return (
    <div className="bg-[#eef6ff]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Amc />
        <Brands />
        <Signs />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
