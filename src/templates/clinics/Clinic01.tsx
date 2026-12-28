import { Baby, Clock, FlaskConical, HeartPulse, MapPin, Phone, Stethoscope, Syringe } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
/* CarePoint Family Clinic — "Friendly Care": soft teal, coral, rounded everything, Nunito + Fraunces. */

const p = getPhotos("clinic-01");
const links = [
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Timings", href: "#timings" },
  { label: "Appointment", href: "#appointment" },
];

const services = [
  { icon: Stethoscope, t: "General check-ups", d: "Fevers, coughs, BP, sugar — same-day slots.", ph: p.s.consult },
  { icon: Baby, t: "Child health", d: "Growth checks, vaccinations and sick visits.", ph: p.s.pediatrics },
  { icon: HeartPulse, t: "Chronic care", d: "Diabetes & hypertension plans with monthly reviews.", ph: p.s.cardio },
  { icon: FlaskConical, t: "In-house lab", d: "Blood tests with reports on WhatsApp by evening.", ph: p.s.lab },
  { icon: Syringe, t: "Vaccinations", d: "Flu, HPV, travel and adult boosters.", ph: p.gallery[0] },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#f3fbfa]/90 font-nunito backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-2 font-fraunces text-2xl font-semibold text-[#0f3d3a]">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#ff7a59] text-white"><HeartPulse className="size-5" aria-hidden /></span>
          CarePoint
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 font-bold text-[#0f3d3a]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff7a59]">{l.label}</a>)}
          <a href="#appointment" className="rounded-full bg-[#0f3d3a] px-5 py-2.5 text-white hover:bg-[#ff7a59]">Book a visit</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#0f3d3a]" panelClassName="rounded-t-[2rem] bg-white text-[#0f3d3a]" linkClassName="font-fraunces text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#dff5f1] px-5 pt-10 pb-24 md:px-8 md:pb-32">
      <div className="relative mx-auto max-w-7xl">
        {/* one stethoscope: ear tips by the greeting, chest piece on the photo */}
        <svg viewBox="0 0 1280 760" className="pointer-events-none absolute inset-x-0 top-0 hidden w-full overflow-visible lg:block" aria-hidden>
          <path d="M930 -60V40C930 130 1000 150 1060 150S1190 130 1190 40V-60M1060 150V240" fill="none" stroke="#a9b8b6" strokeWidth="12" strokeLinecap="round" />
          <path d="M1060 210C1060 330 1250 300 1250 470S1180 740 980 740 650 700 560 716 330 790 250 716" fill="none" stroke="#0f3d3a" strokeWidth="22" strokeLinecap="round" pathLength={1} className="fx-draw-in" />
          <path d="M1060 210C1060 330 1250 300 1250 470S1180 740 980 740 650 700 560 716 330 790 250 716" fill="none" stroke="#3f7a74" strokeWidth="5" strokeLinecap="round" pathLength={1} className="fx-draw-in" />
        </svg>
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <span className="inline-block rounded-full bg-white px-4 py-1.5 font-nunito text-sm font-bold text-[#0f3d3a]">👋 Your neighbourhood doctors in HSR Layout</span>
            <h1 className="mt-6 font-fraunces text-[clamp(3.2rem,7.4vw,7rem)] leading-[0.92] font-semibold tracking-[-0.03em] text-[#0f3d3a]">Care that knows your family <span className="text-[#d9532f]">by name.</span></h1>
            <p className="mt-6 max-w-md font-nunito text-lg text-[#0f3d3a]">From your toddler&apos;s first fever to your parents&apos; BP check — one friendly clinic, open 7 days.</p>
            <div className="mt-8 flex flex-wrap gap-3 font-nunito font-extrabold">
              <a href="#appointment" className="rounded-full bg-[#c9451f] px-7 py-4 text-white hover:bg-[#0f3d3a]">Book an appointment</a>
              <a href="tel:+918041102233" className="flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[#0f3d3a] hover:bg-[#ffd9cd]"><Phone className="size-4" aria-hidden /> 080 4110 2233</a>
            </div>
          </div>
          {/* the chest piece */}
          <div className="relative mx-auto aspect-square w-full max-w-[33rem]">
            {[0, 1.1].map((d) => <span key={d} className="fx-pulse absolute inset-[12%] rounded-full border-4 border-[#ff7a59]" style={{ animationDuration: "2.2s", animationDelay: `${d}s` }} aria-hidden />)}
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_30deg,#f4f8f8,#8fa3a1,#eef4f3,#7d918f,#f4f8f8,#9db0ae,#f4f8f8)] p-[5%] shadow-[0_40px_80px_-20px_#0f3d3a88]">
              <div className="relative size-full overflow-hidden rounded-full border-[10px] border-[#0f3d3a]">
                <Photo photo={p.tall} priority sizes="(min-width:1024px) 33rem, 90vw" className="animate-[heartbeat_1.4s_ease-in-out_infinite] scale-105 object-cover" frameClassName="absolute inset-0" />
              </div>
            </div>
            <p className="absolute top-2 left-0 rounded-3xl bg-white p-4 font-nunito text-xs font-bold text-[#0f3d3a] shadow-lg">Average wait<span className="block font-fraunces text-3xl font-semibold text-[#c9451f]">12 min</span></p>
            <p className="absolute right-0 bottom-4 rounded-3xl bg-[#0f3d3a] p-4 font-nunito text-xs font-bold text-white shadow-lg">Families cared for<span className="block font-fraunces text-3xl font-semibold">6,800+</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="overflow-hidden bg-white px-4 pt-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        {/* a house, cut open: every room is a service */}
        <div className="relative">
          <div className="absolute top-6 right-[16%] h-40 w-14 bg-[#c9451f] md:h-56 md:w-24" aria-hidden />
          {[0, 1, 2].map((i) => <span key={i} className="absolute -top-2 right-[17%] size-6 animate-[steam_4s_ease-out_infinite] rounded-full bg-[#0f3d3a]/20 md:size-10" style={{ animationDelay: `${i * 1.3}s` }} aria-hidden />)}
          <div className="relative bg-[#ff7a59] px-6 pt-32 pb-8 text-center [clip-path:polygon(50%_0,100%_100%,0_100%)] md:pt-56 md:pb-14">
            <h2 className="mx-auto max-w-[15rem] font-fraunces text-3xl leading-[0.95] font-semibold text-[#0f3d3a] md:max-w-2xl md:text-7xl">Everything under one friendly roof</h2>
          </div>
        </div>
        <div className="mx-2 grid gap-2 border-[8px] border-b-0 border-[#0f3d3a] bg-[#0f3d3a] sm:grid-cols-2 md:mx-8 md:gap-3 md:border-[12px] md:border-b-0 lg:grid-cols-6">
          {services.map((s, i) => (
            <article key={s.t} className={`group relative isolate min-h-64 overflow-hidden md:min-h-80 ${["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "sm:max-lg:col-span-2 lg:col-span-2"][i]}`}>
              <Photo photo={s.ph} sizes="(min-width:1024px) 36rem, (min-width:640px) 48vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" frameClassName="absolute inset-0 -z-10" />
              {/* a ceiling lamp that lights the room */}
              <span className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_80%_at_50%_0,#ffd98a99,transparent_70%)] opacity-40 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
              <span className="absolute top-0 left-1/2 h-8 w-0.5 bg-[#0f3d3a]" aria-hidden /><span className="absolute top-8 left-1/2 h-4 w-9 -translate-x-[45%] rounded-t-full bg-[#ff7a59]" aria-hidden />
              <div className="absolute inset-x-3 bottom-3 flex gap-4 rounded-2xl bg-white p-4 font-nunito text-[#0f3d3a]">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#ffd9cd] text-[#c9451f]"><s.icon className="size-5" aria-hidden /></span>
                <div><h3 className="text-lg leading-tight font-extrabold">{s.t}</h3><p className="text-sm">{s.d}</p></div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="-mx-8 h-8 bg-[#6fbf73]" aria-hidden />
    </section>
  );
}

function Doctors() {
  const docs = [
    [p.team[0], "Dr. Arvind Rao", "MBBS, MD (General Medicine)", "Loves long chats about cricket and cholesterol."],
    [p.team[1], "Dr. Sneha Kulkarni", "MBBS, DCH (Paediatrics)", "Keeps a sticker drawer for brave little patients."],
    [p.team[2], "Dr. Imran Sheikh", "MBBS, DNB (Family Medicine)", "Runs our Saturday diabetes clinic."],
  ] as const;
  return (
    <section id="doctors" className="bg-[#f3fbfa] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-fraunces text-5xl font-semibold text-[#0f3d3a]">Meet your doctors</h2></Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {docs.map(([ph, n, q, fun], i) => (
            <Reveal key={n} delay={i * 0.1} className="rounded-[2rem] bg-white p-5 text-center font-nunito">
              <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-full border-4 border-[#ff7a59]/30">
                <Photo photo={ph} sizes="160px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-fraunces text-2xl font-semibold text-[#0f3d3a]">{n}</h3>
              <p className="text-sm font-bold text-[#ff7a59]">{q}</p>
              <p className="mt-3 text-[#0f3d3a]/65">{fun}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timings() {
  return (
    <section id="timings" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl font-semibold text-[#0f3d3a]">Timings &amp; FAQs</h2>
          <div className="mt-8 overflow-hidden rounded-[2rem] bg-[#0f3d3a] p-7 font-nunito text-white">
            <p className="flex items-center gap-2 font-extrabold"><Clock className="size-5 text-[#ff7a59]" aria-hidden /> Open 7 days</p>
            <dl className="mt-4 space-y-2 text-white/80">
              <div className="flex justify-between"><dt>Mon – Sat</dt><dd>8:00am – 9:00pm</dd></div>
              <div className="flex justify-between"><dt>Sunday</dt><dd>9:00am – 1:00pm</dd></div>
              <div className="flex justify-between"><dt>Lab collection</dt><dd>7:00am – 11:00am</dd></div>
            </dl>
            <p className="mt-6 flex items-start gap-2 text-sm text-white/70"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> 27th Main, Sector 2, HSR Layout, Bengaluru 560102</p>
          </div>
        </Reveal>
        <Accordion
          className="font-nunito"
          itemClassName="mb-3 rounded-3xl bg-[#f3fbfa] px-6"
          buttonClassName="py-5 text-left text-lg font-extrabold text-[#0f3d3a]"
          panelClassName="pb-5 text-[#0f3d3a]/70"
          defaultOpen={0}
          items={[
            { title: "Do I need an appointment?", content: "Walk-ins are welcome, but booked patients are seen first. Online slots open 7 days ahead." },
            { title: "What does a consultation cost?", content: "₹500 for adults, ₹400 for children. Follow-ups within 7 days are free." },
            { title: "Do you accept insurance?", content: "We're empanelled with most major insurers for lab tests and day procedures. Consultations are paid at the desk." },
            { title: "Can you visit at home?", content: "Yes — home visits for elderly patients within 5 km, ₹1,200 per visit. Call before 2pm for same-day." },
          ]}
        />
      </div>
    </section>
  );
}

function Appointment() {
  return (
    <section id="appointment" className="bg-[#ff7a59] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl font-semibold text-white">Book a visit in under a minute</h2>
          <p className="mt-4 font-nunito text-lg text-white/90">We&apos;ll confirm your slot by SMS. Running late? Just reply and we&apos;ll shuffle things.</p>
          <div className="relative mt-8 hidden aspect-[16/10] overflow-hidden rounded-[2rem] md:block">
            <Photo photo={p.about} sizes="45vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-nunito md:p-8"
          fields={[
            { name: "name", label: "Patient name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "doctor", label: "Doctor", type: "select", options: ["Dr. Arvind Rao", "Dr. Sneha Kulkarni (children)", "Dr. Imran Sheikh", "First available"], required: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Preferred time", type: "time", required: true, half: true },
            { name: "reason", label: "Reason for visit", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-extrabold text-[#0f3d3a]"
          inputClassName="rounded-2xl border-2 border-[#0f3d3a]/10 bg-[#f3fbfa] px-4 py-3 text-[#0f3d3a] focus:border-[#ff7a59]"
          buttonClassName="w-full rounded-full bg-[#0f3d3a] py-4 font-extrabold text-white hover:bg-[#ff7a59]"
          submitLabel="Confirm appointment"
          successClassName="text-[#0f3d3a]"
          successTitle="See you soon! 🩺"
          successMessage="Your slot is held. We've sent the details by SMS."
        />
      </div>
    </section>
  );
}

function Visit() {
  const s = [
    ["Book or walk in", "Same-day slots open at 8 a.m. Walk-ins are welcome all day."],
    ["Quick check-in", "Show your appointment SMS. First visits take two minutes of forms."],
    ["See your doctor", "Unhurried 15-minute consults, never back-to-back rushes."],
    ["Follow-up on WhatsApp", "Prescription, reports and a check-in message the next day."],
  ];
  return (
    <section id="your-visit" className="bg-white px-5 py-24 font-nunito md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-fraunces text-5xl font-semibold text-[#0f3d3a]">Your visit, step by step</h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d], i) => (
            <StaggerItem key={t} className="rounded-[2rem] bg-[#f3fbfa] p-7">
              <span className="grid size-11 place-items-center rounded-full bg-[#ff7a59] font-fraunces text-lg font-semibold text-white">{i + 1}</span>
              <h3 className="mt-5 text-lg font-bold text-[#0f3d3a]">{t}</h3>
              <p className="mt-2 text-sm text-[#0f3d3a]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f3fbfa] px-5 py-24 font-nunito md:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-fraunces text-5xl font-semibold text-[#0f3d3a]">Common questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do you accept health insurance?", content: "We're empanelled with most major insurers for cashless OPD where your policy covers it. Bring your card and we'll check at the desk." },
              { title: "Can I get my blood test done here?", content: "Yes. Our in-house collection centre opens at 7:30 a.m., and most reports arrive on WhatsApp the same evening." },
              { title: "Do you do home visits?", content: "For elderly and bedridden patients within 5 km, on weekday afternoons. Call the front desk to arrange." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-5 text-lg font-bold text-[#0f3d3a]"
            panelClassName="px-6 pb-5 text-[#0f3d3a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f3d3a] px-5 py-10 font-nunito text-sm text-white/60 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-fraunces text-xl text-white">CarePoint Family Clinic</p>
        <p>For emergencies call <a href="tel:108" className="font-bold text-[#ff7a59]">108</a></p>
        <p>© 2026 · HSR Layout, Bengaluru</p>
      </div>
    </footer>
  );
}

export default function Clinic01() {
  return (
    <div className="bg-[#f3fbfa]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Doctors />
        <Timings />
        <Visit />
        <Faq />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
