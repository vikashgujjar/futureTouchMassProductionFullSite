import { Activity, Award, GraduationCap, Phone, ShieldAlert } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
/* Heartline Cardiology — "Specialist Authority": navy, cardiac red, credentials-first, ECG line motif. Libre Baskerville + Inter Tight. */

const p = getPhotos("clinic-04");
const links = [
  { label: "Credentials", href: "#credentials" },
  { label: "Procedures", href: "#procedures" },
  { label: "Warning signs", href: "#signs" },
  { label: "Consult", href: "#consult" },
];

function Ecg({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 60" fill="none" aria-hidden preserveAspectRatio="none">
      <path d="M0 30h180l14-22 16 44 14-36 10 14h366" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function Header() {
  return (
    <header className="bg-white font-inter-tight">
      <div className="bg-[#c8102e] px-5 py-2 text-center text-sm text-white md:px-10">
        <ShieldAlert className="mr-2 inline size-4" aria-hidden />Chest pain right now? Call <a href="tel:108" className="font-bold underline">108</a> or our 24-hr cardiac line <a href="tel:+914428290000" className="font-bold underline">044 2829 0000</a>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#0c1b3a]/10 px-5 py-5 md:px-10">
        <a href="#top" className="font-baskerville text-2xl text-[#0c1b3a]">Heartline <span className="text-[#c8102e]">Cardiology</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#0c1b3a]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#c8102e]">{l.label}</a>)}
          <a href="#consult" className="bg-[#0c1b3a] px-5 py-2.5 font-medium text-white hover:bg-[#c8102e]">Request consultation</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#0c1b3a]" panelClassName="bg-[#0c1b3a] text-white" linkClassName="font-baskerville text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  const beat = "h70l8-14 9 14h16l7 12 12-92 14 118 9-38h20c10-30 28-30 38 0h97";
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#fdeef0] px-5 pt-14 md:px-10" style={{ backgroundImage: "linear-gradient(#c8102e2e 1px, transparent 1px), linear-gradient(90deg, #c8102e2e 1px, transparent 1px), linear-gradient(#c8102e14 1px, transparent 1px), linear-gradient(90deg, #c8102e14 1px, transparent 1px)", backgroundSize: "100px 100px, 100px 100px, 20px 20px, 20px 20px" }}>
      <div className="mx-auto grid max-w-[88rem] items-end gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="relative z-20 pb-10 lg:pb-24">
          <p className="font-inter-tight font-semibold text-[#c8102e]">Interventional cardiology · Chennai</p>
          <h1 className="mt-5 font-baskerville text-[#0c1b3a]">
            <span className="block text-[clamp(3.6rem,9.6vw,9.6rem)] leading-[0.86] tracking-[-0.045em]">Dr. Raghav Iyer,</span>{" "}
            <span className="mt-6 block text-[clamp(1.4rem,2.3vw,2.2rem)] leading-tight">MD, DM (Cardiology), FACC</span>
          </h1>
          <p className="mt-52 max-w-xl bg-[#fdeef0] font-inter-tight text-lg leading-relaxed text-[#0c1b3a] max-lg:mt-40">Twenty-two years and more than 9,000 angioplasties. A practice built on second opinions that change outcomes — and on telling patients when they don&apos;t need a procedure.</p>
          <div className="mt-7 flex flex-wrap gap-3 font-inter-tight text-sm font-medium">
            <a href="#consult" className="bg-[#c8102e] px-7 py-4 text-white hover:bg-[#0c1b3a]">Book a consultation</a>
            <a href="#credentials" className="border border-[#0c1b3a] bg-white px-7 py-4 text-[#0c1b3a] hover:bg-[#0c1b3a] hover:text-white">View credentials</a>
          </div>
        </div>
        <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-t-full border-x-8 border-t-8 border-white shadow-2xl">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <p className="absolute inset-x-0 bottom-0 bg-[#0c1b3a] p-5 font-inter-tight text-white"><span className="block text-sm">Currently</span>Senior Consultant, Cath Lab Director</p>
        </div>
      </div>
      {/* the trace runs behind the portrait, under the name */}
      <div className="pointer-events-none absolute inset-x-0 top-[21rem] h-52 overflow-hidden max-md:opacity-25 md:top-[25rem] lg:top-[24rem]" aria-hidden>
        <svg viewBox="0 0 2400 200" preserveAspectRatio="none" className="h-full w-[2400px] animate-[swell_8s_linear_infinite] lg:w-[200vw]">
          <path d={`M0 110${beat.repeat(8)}`} fill="none" stroke="#c8102e" strokeWidth="6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </section>
  );
}

function Credentials() {
  const creds = [
    [GraduationCap, "Training", ["MBBS — Madras Medical College", "MD — AIIMS, New Delhi", "DM Cardiology — PGIMER, Chandigarh", "Fellowship — Cleveland Clinic, USA"]],
    [Award, "Memberships", ["Fellow, American College of Cardiology", "Cardiological Society of India", "European Society of Cardiology"]],
    [Activity, "Focus areas", ["Complex angioplasty (CTO, left main)", "TAVI / valve interventions", "Preventive cardiology for young adults"]],
  ] as const;
  return (
    <section id="credentials" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="grid gap-6 border-b border-[#0c1b3a]/10 pb-12 md:grid-cols-4">
          {[[22, "", "years in practice"], [9400, "+", "angioplasties"], [380, "+", "TAVI procedures"], [46, "", "peer-reviewed papers"]].map(([n, s, l]) => (
            <div key={l as string}>
              <CountUp to={n as number} suffix={s as string} className="font-baskerville text-5xl text-[#0c1b3a]" />
              <p className="mt-1 font-inter-tight text-sm text-[#0c1b3a]/60">{l as string}</p>
            </div>
          ))}
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {creds.map(([Icon, t, items], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <Icon className="size-6 text-[#c8102e]" aria-hidden />
              <h2 className="mt-4 font-baskerville text-2xl text-[#0c1b3a]">{t}</h2>
              <ul className="mt-4 space-y-3 font-inter-tight text-[#0c1b3a]/75">
                {items.map((x) => <li key={x} className="border-l-2 border-[#c8102e]/30 pl-4">{x}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Procedures() {
  const pr = [
    [p.gallery[0], "Coronary angioplasty", "Radial-access stenting, home in 24 hours for most patients."],
    [p.s.cardio, "Cardiac diagnostics", "ECG, 2D echo, TMT, Holter and CT coronary angiography on site."],
    [p.gallery[4], "Valve interventions", "TAVI and balloon valvotomy for patients unsuitable for open surgery."],
    [p.team[2], "Bypass coordination", "Joint decisions with our cardiac surgeons when stents aren't enough."],
  ] as const;
  return (
    <section id="procedures" className="bg-[#0c1b3a] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-baskerville text-4xl text-white md:text-5xl">Procedures &amp; services</h2></Reveal>
        <Stagger className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {pr.map(([ph, t, d]) => (
            <StaggerItem key={t} as="article" className="bg-[#0c1b3a] p-5">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-baskerville text-xl text-white">{t}</h3>
              <p className="mt-2 font-inter-tight text-sm text-white/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Signs() {
  const s = [
    ["Chest pressure or pain spreading to the arm, jaw or back", 196, 196],
    ["Breathlessness while climbing stairs that's new for you", 234, 172],
    ["Palpitations with dizziness or fainting", 215, 62],
    ["Swelling in both ankles with fatigue", 188, 598],
  ] as const;
  return (
    <section id="signs" className="overflow-clip bg-[#c8102e] px-5 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
        {/* where it shows */}
        <svg viewBox="0 0 430 640" className="mx-auto h-[30rem] md:h-[44rem]" role="img" aria-label="Outline of a person with four numbered points: chest, lungs, head and ankles">
          <path d="M215 14c31 0 50 23 50 54 0 24-10 42-24 53v18c44 8 82 20 92 58l32 142c4 20-22 28-30 8L292 230l-4 130 10 236c2 30-44 32-50 4L215 388 182 600c-6 28-52 26-50-4l10-236-4-130-43 117c-8 20-34 12-30-8L97 197c10-38 48-50 92-58v-18c-14-11-24-29-24-53 0-31 19-54 50-54Z" fill="#a30b23" stroke="#fff" strokeWidth="3" />
          <path d="M206 186c-16-20-44-2-34 22 8 20 24 30 40 42 16-12 32-24 38-42 8-24-24-42-40-22Z" fill="#fff" className="animate-[heartbeat_1.2s_ease-in-out_infinite]" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          {s.map(([, x, y], i) => (
            <g key={i}>
              <circle cx={i ? x : 118} cy={i ? y : 262} r="17" fill="#fff" className="fx-pulse" style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: `${i * 0.5}s` }} />
              <circle cx={i ? x : 118} cy={i ? y : 262} r="17" fill="#0c1b3a" stroke="#fff" strokeWidth="2.5" />
              <text x={i ? x : 118} y={(i ? y : 262) + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff" className="font-inter-tight">{i + 1}</text>
            </g>
          ))}
        </svg>
        <div>
          <h2 className="font-baskerville text-5xl leading-[0.95] tracking-[-0.035em] md:text-8xl">Don&apos;t wait on these warning signs</h2>
          <ol className="mt-10 font-inter-tight text-xl md:text-2xl">
            {s.map(([x], i) => <li key={x} className="flex gap-5 border-t border-white/60 py-5"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#0c1b3a] text-base font-bold">{i + 1}</span>{x}</li>)}
          </ol>
          <a href="tel:+914428290000" className="mt-6 inline-flex items-center gap-3 bg-white px-8 py-5 font-inter-tight text-lg font-semibold text-[#c8102e] hover:bg-[#0c1b3a] hover:text-white"><Phone className="size-5" aria-hidden /> 24-hr cardiac line</a>
        </div>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-baskerville text-4xl text-[#0c1b3a] md:text-5xl">Request a consultation or second opinion</h2>
          <p className="mt-5 font-inter-tight text-[#0c1b3a]/70">Send your angiogram CD or reports with your request — Dr. Iyer reviews every second-opinion file personally.</p>
          <dl className="mt-8 space-y-3 border-t border-[#0c1b3a]/10 pt-6 font-inter-tight text-sm">
            <div className="flex justify-between"><dt className="text-[#0c1b3a]/60">OPD</dt><dd className="text-[#0c1b3a]">Mon, Wed, Fri · 10am – 2pm</dd></div>
            <div className="flex justify-between"><dt className="text-[#0c1b3a]/60">Consultation fee</dt><dd className="text-[#0c1b3a]">₹1,500</dd></div>
            <div className="flex justify-between"><dt className="text-[#0c1b3a]/60">Location</dt><dd className="text-right text-[#0c1b3a]">Heartline Centre, Greams Road, Chennai</dd></div>
          </dl>
        </Reveal>
        <ContactForm
          className="border border-[#0c1b3a]/10 bg-[#f6f7fb] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Patient name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "number", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "type", label: "Request type", type: "select", options: ["New consultation", "Second opinion", "Follow-up", "Pre-surgery evaluation"], required: true },
            { name: "history", label: "Symptoms or current diagnosis", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-sm font-medium text-[#0c1b3a]"
          inputClassName="border border-[#0c1b3a]/15 bg-white px-4 py-3 text-[#0c1b3a] focus:border-[#0c1b3a]"
          buttonClassName="w-full bg-[#0c1b3a] py-4 font-medium text-white hover:bg-[#c8102e]"
          submitLabel="Submit request"
          successClassName="text-[#0c1b3a]"
          successTitle="Request received"
          successMessage="Our care coordinator will call within one working day."
        />
      </div>
    </section>
  );
}

function Outcomes() {
  const s = [
    { to: 9000, suffix: "+", label: "angioplasties performed" },
    { to: 22, suffix: "", label: "years in interventional cardiology" },
    { to: 98, suffix: "%", label: "patients discharged within 48 hours" },
    { to: 24, suffix: "/7", label: "cath lab on call" },
  ];
  return (
    <section id="outcomes" className="bg-[#0c1b3a] px-5 py-24 font-inter-tight text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.3em] text-[#c8102e] uppercase">Outcomes</p>
        <h2 className="mt-4 font-baskerville text-3xl text-white md:text-4xl">Experience you can measure</h2>
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          {s.map((x, i) => (
            <Reveal key={x.label} variant="up" delay={i * 0.08} className="border-l-2 border-[#c8102e] pl-5">
              <p className="font-baskerville text-4xl md:text-5xl">
                <CountUp to={x.to} suffix={x.suffix} />
              </p>
              <p className="mt-2 text-sm text-white/65">{x.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f6f7fb] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#c8102e] uppercase">Patient questions</p>
          <h2 className="mt-4 font-baskerville text-3xl text-[#0c1b3a] md:text-4xl">Before your consultation</h2>
        </div>
        <Reveal>
          <Accordion
            items={[
              { title: "What should I bring?", content: "Previous ECGs, echo and angiography reports, a list of current medicines and any discharge summaries." },
              { title: "Do I need a referral?", content: "No. You can book directly, though a note from your physician helps us understand the history." },
              { title: "Can I get a second opinion on a surgery recommendation?", content: "Yes. Share your reports in advance and the consultation will focus on reviewing the recommended treatment." },
            ]}
            itemClassName="border-b border-[#0c1b3a]/15"
            buttonClassName="py-5 text-left text-lg font-medium text-[#0c1b3a]"
            panelClassName="pb-5 text-[#0c1b3a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0c1b3a] px-5 py-10 font-inter-tight text-sm text-white/55 md:px-10">
      <Ecg className="mx-auto mb-8 h-6 w-full max-w-7xl text-[#c8102e]/60" />
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-baskerville text-lg text-white">Heartline Cardiology</p>
        <p>Greams Road, Chennai 600006</p>
        <p>© 2026 · Information on this site is not a substitute for medical advice.</p>
      </div>
    </footer>
  );
}

export default function Clinic04() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Credentials />
        <Procedures />
        <Signs />
        <Outcomes />
        <Faq />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
