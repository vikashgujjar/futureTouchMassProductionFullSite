import { Ambulance, Baby, Bone, Brain, Clock, HeartPulse, Microscope, Phone, Search, Stethoscope } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
/* Sanjeevani Multispeciality — "Hospital Corporate": blue + green, emergency strip, department tabs, doctor directory. Red Hat Display. */

const p = getPhotos("clinic-09");
const links = [
  { label: "Departments", href: "#departments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Patients & visitors", href: "#visitors" },
  { label: "Appointment", href: "#appointment" },
];

const depts = [
  { label: "Cardiology", icon: HeartPulse, ph: p.s.cardio, d: "24×7 cath lab, heart failure clinic and cardiac rehab.", facts: ["2 cath labs", "CTVS surgery", "Cardiac ICU — 24 beds"] },
  { label: "Neurosciences", icon: Brain, ph: p.s.imaging, d: "Stroke-ready unit with 3T MRI and neuro-navigation surgery.", facts: ["Stroke code < 60 min", "Epilepsy clinic", "Spine surgery"] },
  { label: "Orthopaedics", icon: Bone, ph: p.s.consult, d: "Joint replacement, arthroscopy and trauma care.", facts: ["Robotic knee replacement", "Sports injury clinic", "Trauma centre"] },
  { label: "Mother & child", icon: Baby, ph: p.s.pediatrics, d: "High-risk pregnancy care with a Level III NICU.", facts: ["Level III NICU", "Painless delivery", "Paediatric surgery"] },
  { label: "Diagnostics", icon: Microscope, ph: p.gallery[5], d: "NABL lab, CT, MRI, PET-CT and nuclear medicine.", facts: ["Reports online", "Open 24×7", "Home sample collection"] },
];

const doctors = [
  [p.team[0], "Dr. Suresh Patil", "Cardiology", "MD, DM · 24 yrs"],
  [p.team[1], "Dr. Nandini Joshi", "Obstetrics & Gynaecology", "MS, DNB · 18 yrs"],
  [p.team[2], "Dr. Farhan Qureshi", "Orthopaedics", "MS Ortho · 15 yrs"],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 font-red-hat">
      <div className="bg-[#d7263d] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2 text-sm md:px-10">
          <span className="flex items-center gap-2 font-semibold"><Ambulance className="size-4" aria-hidden /> Emergency &amp; Trauma 24×7</span>
          <a href="tel:+912067890000" className="flex items-center gap-2 font-bold"><Phone className="size-4" aria-hidden /> 020 6789 0000</a>
        </div>
      </div>
      <div className="border-b border-[#0b2440]/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-lg bg-gradient-to-br from-[#0067c5] to-[#14a37f] text-white"><Stethoscope className="size-5" aria-hidden /></span>
            <span className="leading-tight"><b className="block text-lg text-[#0b2440]">Sanjeevani</b><span className="text-xs text-[#0b2440]/60">Multispeciality Hospital</span></span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-[#0b2440]/75 lg:flex">
            {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#0067c5]">{l.label}</a>)}
            <a href="#appointment" className="rounded-lg bg-[#0067c5] px-5 py-2.5 text-white hover:bg-[#0b2440]">Book appointment</a>
          </nav>
          <MobileMenu links={links} variant="drawer" buttonClassName="text-[#0b2440] lg:hidden" panelClassName="bg-white text-[#0b2440]" linkClassName="text-2xl font-semibold" />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[linear-gradient(#0b2440,#144a80_60%,#2f7fc4)] px-5 pt-12 text-white md:px-10">
      <div className="mx-auto grid max-w-[88rem] gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="pb-8 lg:pb-28">
          <p className="font-red-hat font-semibold text-[#8ff0d2]">NABH accredited · 350 beds · Pune</p>
          <h1 className="mt-4 font-red-hat text-[clamp(2.9rem,6.8vw,6.6rem)] leading-[0.94] font-bold tracking-[-0.045em]">Advanced care. Compassion at every step.</h1>
          <p className="mt-6 max-w-lg font-red-hat text-lg">28 specialities, 140 consultants and a 24-hour emergency department — all under one roof in Kothrud.</p>
          <form action="#doctors" className="mt-8 flex max-w-lg overflow-hidden rounded-xl bg-white" role="search">
            <label className="flex flex-1 items-center gap-3 px-4">
              <Search className="size-5 text-[#0b2440]" aria-hidden />
              <span className="sr-only">Search doctor or speciality</span>
              <input name="q" placeholder="Search a doctor or speciality" className="w-full py-4 font-red-hat text-[#0b2440] outline-none placeholder:text-[#0b2440]/70" />
            </label>
            <button type="submit" className="bg-[#0b7d60] px-6 font-red-hat font-semibold text-white hover:bg-[#0b2440]">Find</button>
          </form>
          <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-5 font-red-hat sm:grid-cols-4">
            {[["350", "beds"], ["28", "specialities"], ["140+", "consultants"], ["12 lakh+", "patients treated"]].map(([n, l]) => <div key={l} className="border-t-2 border-[#8ff0d2] pt-3"><dd className="text-3xl font-bold tracking-tight whitespace-nowrap">{n}</dd><dt className="text-sm">{l}</dt></div>)}
          </dl>
        </div>
        {/* the hospital at night: windows come on, the photo is the ward on the third floor */}
        <div className="relative mx-auto flex w-full max-w-2xl flex-col justify-end" >
          <div className="mx-auto mb-0 grid size-20 place-items-center rounded-t-xl bg-[#e2323f] md:size-24" aria-hidden><span className="relative block size-12"><span className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-white" /><span className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-white" /></span></div>
          <div className="grid grid-cols-6 gap-2 rounded-t-2xl bg-[#e9f1fa] p-4 pb-0 md:gap-3 md:p-6 md:pb-0">
            {Array.from({ length: 12 }, (_, i) => <span key={i} className="aspect-[1/1.1] animate-[window-on_0.6s_ease-out_both] rounded bg-[#ffd97a]" style={{ animationDelay: `${0.3 + ((i * 5) % 12) * 0.16}s` }} aria-hidden />)}
            <div className="relative col-span-6 aspect-[16/8] overflow-hidden rounded-lg border-4 border-white">
              <Photo photo={p.hero} priority sizes="(min-width:1024px) 40rem, 95vw" className="object-cover" frameClassName="absolute inset-0" />
            </div>
            {Array.from({ length: 6 }, (_, i) => <span key={i} className="aspect-[1/1.1] animate-[window-on_0.6s_ease-out_both] rounded bg-[#ffd97a]" style={{ animationDelay: `${1.2 + ((i * 5) % 6) * 0.2}s` }} aria-hidden />)}
            <p className="col-span-6 rounded-t-lg bg-[#e2323f] py-3 text-center font-red-hat text-xl font-bold">Emergency · open 24 hours</p>
          </div>
        </div>
      </div>
      <div className="relative -mx-10 h-20 bg-[#0b2440]" aria-hidden>
        <span className="absolute inset-x-0 top-1/2 h-1.5 bg-[repeating-linear-gradient(90deg,#fff_0_50px,transparent_50px_100px)]" />
        <svg viewBox="0 0 180 90" className="absolute -top-7 w-32 animate-[van-cross_11s_linear_infinite] md:w-40">
          <path d="M6 14h112v58H6ZM118 26h26l26 26v20h-52Z" fill="#fff" /><path d="M6 44h164v8H6Z" fill="#e2323f" /><path d="M126 33h15l15 16h-30Z" fill="#8cc3f2" /><path d="M52 20h10v7h7v10h-7v7H52v-7h-7V27h7Z" fill="#e2323f" /><rect x="84" y="4" width="22" height="11" rx="4" fill="#3aa0ff" className="fx-blink" style={{ animationDuration: "0.6s" }} />
          <circle cx="40" cy="74" r="13" fill="#111" /><circle cx="140" cy="74" r="13" fill="#111" /><circle cx="40" cy="74" r="5" fill="#ccc" /><circle cx="140" cy="74" r="5" fill="#ccc" />
        </svg>
      </div>
    </section>
  );
}

function Departments() {
  return (
    <section id="departments" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-red-hat text-4xl font-bold text-[#0b2440]">Centres of excellence</h2></Reveal>
        <Tabs
          listClassName="mt-8 flex flex-wrap gap-2 font-red-hat"
          tabClassName="rounded-lg border border-[#0b2440]/10 px-4 py-2.5 text-sm font-semibold text-[#0b2440]/70"
          activeClassName="text-white! border-transparent"
          indicatorClassName="rounded-lg bg-[#0067c5]"
          panelClassName="mt-10"
          tabs={depts.map((d) => ({
            label: d.label,
            content: (
              <div className="grid items-center gap-10 rounded-2xl bg-[#f4f9ff] p-6 md:grid-cols-2 md:p-10">
                <div className="font-red-hat">
                  <d.icon className="size-10 text-[#14a37f]" aria-hidden />
                  <h3 className="mt-4 text-3xl font-bold text-[#0b2440]">{d.label}</h3>
                  <p className="mt-3 text-[#0b2440]/70">{d.d}</p>
                  <ul className="mt-6 space-y-2">
                    {d.facts.map((f) => <li key={f} className="flex items-center gap-2 font-medium text-[#0b2440]"><span className="size-2 rounded-full bg-[#14a37f]" />{f}</li>)}
                  </ul>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Photo photo={d.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Doctors() {
  return (
    <section id="doctors" className="bg-[#f4f9ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-red-hat text-4xl font-bold text-[#0b2440]">Find a doctor</h2>
          <a href="#appointment" className="font-red-hat font-semibold text-[#0067c5] hover:underline">View all 140 consultants →</a>
        </Reveal>
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {doctors.map(([ph, n, sp, q]) => (
            <StaggerItem key={n} as="article" className="flex items-center gap-5 rounded-2xl bg-white p-5 font-red-hat shadow-sm">
              <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                <Photo photo={ph} sizes="80px" className="object-cover" frameClassName="absolute inset-0" />
              </span>
              <div>
                <h3 className="font-bold text-[#0b2440]">{n}</h3>
                <p className="text-sm font-semibold text-[#14a37f]">{sp}</p>
                <p className="text-sm text-[#0b2440]/55">{q}</p>
                <a href="#appointment" className="mt-2 inline-block text-sm font-semibold text-[#0067c5] hover:underline">Book →</a>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Visitors() {
  return (
    <section id="visitors" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {[
          [Clock, "Visiting hours", "11am – 1pm and 5pm – 8pm. One attendant pass per patient; ICU visits 5 – 6pm only."],
          [Stethoscope, "Insurance & TPA", "Cashless with 40+ insurers including CGHS and ECHS. TPA desk on the ground floor, 8am – 10pm."],
          [Ambulance, "Ambulance", "Advanced life-support ambulances across Pune. Call 020 6789 0000 — average arrival 14 minutes."],
        ].map(([Icon, t, d], i) => {
          const I = Icon as typeof Clock;
          return (
            <Reveal key={t as string} delay={i * 0.08} className="rounded-2xl border border-[#0b2440]/10 p-7 font-red-hat">
              <I className="size-8 text-[#0067c5]" aria-hidden />
              <h3 className="mt-4 text-xl font-bold text-[#0b2440]">{t as string}</h3>
              <p className="mt-2 text-[#0b2440]/65">{d as string}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Appointment() {
  return (
    <section id="appointment" className="bg-gradient-to-br from-[#0067c5] to-[#0b2440] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-red-hat text-4xl font-bold text-white md:text-5xl">Book an OPD appointment</h2>
          <p className="mt-4 font-red-hat text-lg text-white/75">Survey No. 51, Kothrud, Pune 411038. OPD Mon – Sat, 9am – 5pm.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl">
            <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-2xl bg-white p-6 font-red-hat md:p-8"
          fields={[
            { name: "name", label: "Patient name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "dept", label: "Department", type: "select", options: depts.map((d) => d.label).concat(["General Medicine", "ENT", "Dermatology"]), required: true, half: true },
            { name: "doctor", label: "Doctor (optional)", type: "select", options: ["Any available", ...doctors.map((d) => d[1])], half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "uhid", label: "UHID (if registered)", type: "text", half: true },
          ]}
          labelClassName="text-sm font-semibold text-[#0b2440]"
          inputClassName="rounded-lg border border-[#0b2440]/15 bg-[#f4f9ff] px-4 py-3 text-[#0b2440] focus:border-[#0067c5]"
          buttonClassName="w-full rounded-lg bg-[#14a37f] py-4 font-bold text-white hover:bg-[#0b2440]"
          submitLabel="Book appointment"
          successClassName="text-[#0b2440]"
          successTitle="Appointment requested"
          successMessage="You'll receive a token number by SMS 1 hour before your slot."
        />
      </div>
    </section>
  );
}

function Facilities() {
  const f = [
    ["5", "Helipad-ready emergency", "Roof"],
    ["4", "Level III NICU", "60 ICU beds"],
    ["3", "Cath lab and cardiac ICU", "8 modular operating theatres"],
    ["2", "Dialysis unit", "350 beds across the wards"],
    ["1", "3T MRI and 128-slice CT", "28 specialities"],
    ["G", "24/7 pharmacy and blood bank", "Emergency & OPD"],
  ];
  return (
    <section id="facilities" className="bg-[#f4f9ff] px-5 py-24 font-red-hat text-[#0b2440] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.7fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-5xl leading-[0.95] font-bold tracking-[-0.045em] md:text-7xl">Facilities at a glance</h2>
          {/* lift panel */}
          <div className="mt-10 w-fit rounded-3xl bg-[linear-gradient(120deg,#dfe5ec,#aeb9c6_45%,#e8edf2)] p-5 shadow-[inset_0_0_0_2px_#fff,0_24px_40px_-20px_#0b2440]" aria-hidden>
            <p className="rounded-lg bg-[#0b2440] py-2 text-center text-3xl font-bold text-[#ff8a5c]">▲ 3</p>
            <div className="mt-4 grid grid-cols-2 gap-3">{f.map(([n]) => <span key={n} className={`grid size-16 place-items-center rounded-full border-4 text-2xl font-bold ${n === "3" ? "border-[#ff8a5c] bg-white shadow-[0_0_20px_#ff8a5c]" : "border-[#0b2440]/50 bg-[#eef2f6]"}`}>{n}</span>)}</div>
          </div>
        </div>
        <ol className="border-t-4 border-[#0b2440]">
          {f.map(([n, t, d]) => (
            <li key={n} className="group grid grid-cols-[5rem_1fr] items-center gap-4 border-b border-[#0b2440]/40 py-5 transition-colors duration-300 hover:bg-[#0067c5] hover:text-white md:grid-cols-[9rem_1fr]">
              <span className="text-center text-6xl leading-none font-bold tracking-[-0.05em] text-[#0067c5] group-hover:text-white md:text-8xl">{n}</span>
              <div><h3 className="text-2xl font-bold tracking-tight md:text-4xl">{t}</h3><p className="mt-1 text-lg">{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Insurance() {
  return (
    <section id="insurance" className="bg-[#f4f9ff] px-5 py-24 font-red-hat md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="font-red-hat text-4xl font-bold text-[#0b2440]">Insurance &amp; billing</h2>
          <p className="mt-4 text-[#0b2440]/70">Our TPA desk on the ground floor is open 24 hours to help with cashless approvals.</p>
        </div>
        <Reveal>
          <Accordion
            items={[
              { title: "Is cashless treatment available?", content: "Yes, with most major insurers and TPAs, as well as government health schemes where applicable. Bring your policy card and ID." },
              { title: "How long does pre-authorisation take?", content: "Planned admissions are usually approved in 4 to 6 hours. Emergencies are admitted first and authorised alongside." },
              { title: "Can I get an estimate before surgery?", content: "Yes. Our billing desk gives a written estimate by room category before any planned procedure." },
            ]}
            itemClassName="mb-3 rounded-xl border border-[#0b2440]/10 bg-white"
            buttonClassName="px-5 py-4 font-semibold text-[#0b2440]"
            panelClassName="px-5 pb-5 text-[#0b2440]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b2440] px-5 py-12 font-red-hat text-sm text-white/55 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">Sanjeevani Multispeciality Hospital</p>
          <p className="mt-2">Survey No. 51, Kothrud, Pune 411038</p>
        </div>
        <div>
          <p className="font-semibold text-white">Emergency</p>
          <a href="tel:+912067890000" className="mt-2 block text-lg font-bold text-[#ff6b7a]">020 6789 0000</a>
        </div>
        <p className="md:text-right">© 2026 Sanjeevani Healthcare Pvt. Ltd.</p>
      </div>
    </footer>
  );
}

export default function Clinic09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Departments />
        <Doctors />
        <Visitors />
        <Facilities />
        <Insurance />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
