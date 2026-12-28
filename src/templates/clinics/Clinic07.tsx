import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
/* Derma Studio — "Derm Minimal": warm beige, dusty rose, generous whitespace, numbered concerns. Tenor Sans + Manrope. */

const p = getPhotos("clinic-07");
const links = [
  { label: "Concerns", href: "#concerns" },
  { label: "Treatments", href: "#treatments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Consult", href: "#consult" },
];

const concerns = ["Acne & scars", "Pigmentation", "Hair fall", "Fine lines", "Rosacea", "Eczema"];

function Header() {
  return (
    <header className="bg-[#f5eee8] font-manrope">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-7 md:px-10">
        <a href="#top" className="font-tenor text-xl tracking-[0.35em] text-[#3a2b2b] uppercase">Derma Studio</a>
        <nav aria-label="Primary" className="hidden gap-9 text-xs tracking-[0.2em] text-[#3a2b2b]/70 uppercase md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#b97c7c]">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#3a2b2b]" panelClassName="bg-[#f5eee8] text-[#3a2b2b]" linkClassName="font-tenor text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f5eee8]">
      <div className="mx-auto grid max-w-[88rem] items-end gap-10 px-5 pt-8 md:grid-cols-12 md:px-10">
        <div className="relative z-10 md:col-span-7 md:pb-16">
          <p className="font-manrope text-sm text-[#8a4a4a]">Clinical dermatology · Hyderabad</p>
          <h1 className="mt-6 font-tenor text-[clamp(3.3rem,8.4vw,8.4rem)] leading-[0.94] tracking-[-0.045em] text-[#3a2b2b] md:-mr-40">Skin science, quietly done well.</h1>
          <p className="mt-7 max-w-md font-manrope text-lg leading-relaxed text-[#3a2b2b]">Board-certified dermatologists, evidence-based treatments and no upselling. We&apos;ll tell you when a sunscreen is all you need.</p>
          <a href="#consult" className="mt-8 inline-block rounded-full bg-[#3a2b2b] px-8 py-4 font-manrope text-sm text-[#f5eee8] hover:bg-[#8a4a4a]">Book a skin consultation</a>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-full md:col-span-5">
          <Photo photo={p.hero} priority sizes="(min-width:768px) 42vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </div>
      </div>
      {/* a cross-section of skin, and one drop of serum going down through it */}
      <div className="relative h-72 md:h-96">
        <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          <path d="M0 34C120 14 200 52 330 34S560 14 700 34 960 54 1090 34 1320 16 1440 34V400H0Z" fill="#eebfa6" />
          <path d="M0 120C60 90 120 150 180 120S300 90 360 120 480 150 540 120 660 90 720 120 840 150 900 120 1020 90 1080 120 1200 150 1260 120 1380 90 1440 120V400H0Z" fill="#dd9682" />
          <path d="M0 262C140 236 260 288 420 262S700 236 860 262 1180 288 1440 252V400H0Z" fill="#f1cf9c" />
          {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={28 + i * 56} cy={318 + (i % 3) * 26} r={20 + (i % 4) * 5} fill="#f8e2bd" />)}
          <path d="M0 200C200 170 360 236 560 204S940 176 1120 212 1330 190 1440 206" fill="none" stroke="#a8332f" strokeWidth="5" opacity="0.65" /><path d="M0 218C220 190 360 250 580 220S960 196 1130 228 1330 206 1440 222" fill="none" stroke="#4c5f9c" strokeWidth="4" opacity="0.55" />
        </svg>
        <span className="absolute top-0 left-[52%] h-16 w-9 animate-[serum_6s_cubic-bezier(0.4,0,0.6,1)_infinite] rounded-[50%_50%_50%_50%/68%_68%_32%_32%] bg-[radial-gradient(circle_at_35%_65%,#fff,#ffffffcc_30%,#ffd27acc)]" aria-hidden />
        {[["Epidermis", "top-[15%]"], ["Dermis", "top-[42%]"], ["Hypodermis", "top-[74%]"]].map(([n, t]) => <span key={n} className={`absolute left-5 rounded-full bg-[#3a2b2b] px-4 py-1.5 font-manrope text-sm text-white md:left-10 ${t}`}>{n}</span>)}
      </div>
    </section>
  );
}

function Concerns() {
  return (
    <section id="concerns" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-tenor text-4xl text-[#3a2b2b]">What brings you in?</h2>
          <p className="mt-4 font-manrope text-[#3a2b2b]/60">Every plan starts with a 30-minute consultation and a dermoscopy skin scan.</p>
          <div className="relative mt-10 aspect-square w-48 overflow-hidden rounded-full">
            <Photo photo={p.tall} sizes="192px" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ol className="border-t border-[#3a2b2b]/15">
          {concerns.map((c, i) => (
            <Reveal as="li" key={c} delay={i * 0.05} className="group flex items-baseline gap-6 border-b border-[#3a2b2b]/15 py-6">
              <span className="font-manrope text-xs text-[#b97c7c]">0{i + 1}</span>
              <span className="font-tenor text-3xl text-[#3a2b2b] transition group-hover:translate-x-2 group-hover:text-[#b97c7c] md:text-4xl">{c}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Treatments() {
  const t = [
    [p.gallery[1], "Injectables", "Botulinum toxin and fillers, conservatively dosed.", "from ₹12,000"],
    [p.gallery[3], "Medical facials & peels", "Salicylic, mandelic and TCA peels for acne and pigment.", "from ₹3,500"],
    [p.gallery[4], "Laser & pigment care", "Fractional CO₂, Nd:YAG and IPL for scars, freckles and spots.", "from ₹6,000"],
  ] as const;
  return (
    <section id="treatments" className="bg-[#f5eee8] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-tenor text-4xl text-[#3a2b2b]">Treatments</h2>
          <p className="font-manrope text-sm text-[#3a2b2b]/60">Prices are per session; most plans need 3 – 6.</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
          {t.map(([ph, n, d, pr]) => (
            <StaggerItem key={n} as="article">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-6 font-tenor text-2xl text-[#3a2b2b]">{n}</h3>
              <p className="mt-2 font-manrope text-sm text-[#3a2b2b]/60">{d}</p>
              <p className="mt-3 font-manrope text-sm tracking-wider text-[#b97c7c]">{pr}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Doctors() {
  return (
    <section id="doctors" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-tenor text-4xl text-[#3a2b2b]">Your dermatologists</h2></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {[
            [p.team[1], "Dr. Ananya Reddy", "MD Dermatology (Osmania) · 14 yrs", "Acne, pigmentation and skin of colour."],
            [p.team[0], "Dr. Vikram Desai", "MD, DNB Dermatology · 11 yrs", "Lasers, scars and hair restoration."],
          ].map(([ph, n, q, f], i) => (
            <Reveal key={n as string} delay={i * 0.1} className="grid grid-cols-[8rem_1fr] items-center gap-6 sm:grid-cols-[10rem_1fr]">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Photo photo={ph as typeof p.hero} sizes="160px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div>
                <h3 className="font-tenor text-2xl text-[#3a2b2b]">{n as string}</h3>
                <p className="mt-1 font-manrope text-xs tracking-wider text-[#b97c7c] uppercase">{q as string}</p>
                <p className="mt-3 font-manrope text-sm text-[#3a2b2b]/65">{f as string}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="bg-[#f5eee8] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <Reveal>
            <h2 className="font-tenor text-4xl text-[#3a2b2b]">Book a consultation</h2>
            <p className="mt-4 font-manrope text-[#3a2b2b]/60">₹900 · adjusted against your first treatment. Road No. 36, Jubilee Hills.</p>
          </Reveal>
          <Accordion
            className="mt-10 font-manrope"
            itemClassName="border-b border-[#3a2b2b]/15"
            buttonClassName="py-4 text-left font-tenor text-lg text-[#3a2b2b]"
            panelClassName="pb-4 text-sm text-[#3a2b2b]/65"
            items={[
              { title: "Should I stop my skincare before visiting?", content: "No — please come with your usual routine and bring your products so we can review them." },
              { title: "Is there downtime after peels or lasers?", content: "Light peels: none. Fractional laser: 3–5 days of redness. We plan around your calendar." },
              { title: "Do you treat teenagers?", content: "Yes, with a parent present for the first visit. Teen acne is one of our most common concerns." },
            ]}
          />
        </div>
        <ContactForm
          className="bg-white p-6 font-manrope md:p-10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "concern", label: "Main concern", type: "select", options: concerns, required: true },
            { name: "date", label: "Preferred date", type: "date", required: true },
          ]}
          labelClassName="text-[11px] tracking-[0.25em] text-[#3a2b2b]/60 uppercase"
          inputClassName="border-0 border-b border-[#3a2b2b]/25 bg-transparent px-0 py-3 text-[#3a2b2b] focus:border-[#b97c7c]"
          buttonClassName="w-full bg-[#3a2b2b] py-4 text-xs tracking-[0.3em] text-[#f5eee8] uppercase hover:bg-[#b97c7c]"
          submitLabel="Request appointment"
          successClassName="text-[#3a2b2b]"
          successTitle="Thank you"
          successMessage="We'll confirm your consultation by WhatsApp today."
        />
      </div>
    </section>
  );
}

function Routine() {
  const r = [
    ["Morning", ["Gentle cleanser", "Vitamin C serum", "Moisturiser", "SPF 50 sunscreen"], "#fbe6c8"],
    ["Evening", ["Cleanser", "Prescribed active", "Barrier cream"], "#d9c3cf"],
    ["Weekly", ["Hydrating mask", "Pillowcase change", "Progress photo"], "#dfe0cf"],
  ] as const;
  const shapes = ["h-36 w-24 rounded-xl md:h-52 md:w-36", "h-32 w-20 rounded-lg md:h-44 md:w-28", "h-24 w-28 rounded-2xl md:h-32 md:w-40", "h-40 w-20 rounded-t-[2rem] rounded-b-lg md:h-56 md:w-28"];
  const caps = ["h-6 w-8 md:h-9 md:w-10", "h-9 w-5 rounded-t-full md:h-14 md:w-6", "h-7 w-28 rounded-t-xl md:h-9 md:w-40", "h-5 w-10 md:h-7 md:w-14"];
  return (
    <section id="routine" className="bg-white py-24 font-manrope text-[#3a2b2b] md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <h2 className="max-w-4xl font-tenor text-5xl leading-none tracking-[-0.04em] md:text-8xl">A dermatologist&apos;s basic routine</h2>
        <p className="mt-5 max-w-lg text-lg">A starting point we personalise at your consultation, based on your skin type and concerns.</p>
      </div>
      {/* the bathroom shelf */}
      <div className="mt-12">
        {r.map(([t, steps, bg], k) => (
          <div key={t} style={{ background: bg }}>
            <div className="mx-auto flex max-w-7xl flex-wrap items-end gap-x-4 gap-y-6 px-5 pt-12 md:flex-nowrap md:gap-x-12 md:px-10">
              <h3 className="w-full pb-4 font-tenor text-4xl md:w-64 md:pb-8 md:text-6xl">{t}</h3>
              <ol className="flex flex-1 flex-wrap items-end gap-3 md:justify-around md:gap-6">
                {steps.map((s, n) => {
                  const q = (n + k * 2) % 4;
                  return (
                    <li key={s} className="group flex flex-col items-center transition-transform duration-500 hover:-translate-y-4">
                      <span className={`bg-[#3a2b2b] ${caps[q]}`} aria-hidden />
                      <span className={`grid place-content-center bg-[linear-gradient(90deg,#fff,#fff_60%,#efe6df)] p-2 text-center text-xs leading-tight font-semibold shadow-[inset_-8px_0_12px_#3a2b2b1f,0_10px_14px_-6px_#3a2b2b66] md:text-base ${shapes[q]}`}><span className="mb-1 block font-tenor text-xl text-[#8a4a4a] md:text-3xl">{n + 1}</span>{s}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="h-4 bg-[linear-gradient(#c9a78c,#9d7a60)] shadow-[0_8px_12px_#3a2b2b44]" aria-hidden />
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5eee8] px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-tenor text-4xl text-[#3a2b2b]">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How many sessions will I need?", content: "It depends on the treatment and your skin. Most peels and laser plans run 4 to 6 sessions, a few weeks apart." },
              { title: "Is there downtime?", content: "Most treatments have little or none. A few laser and peel treatments cause redness for one to three days." },
              { title: "Will I be prescribed products?", content: "Only what your skin needs. We don't sell an in-house product line, so advice stays unbiased." },
            ]}
            itemClassName="border-b border-[#3a2b2b]/15"
            buttonClassName="py-5 font-tenor text-lg text-[#3a2b2b]"
            panelClassName="pb-5 text-[#3a2b2b]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3a2b2b] px-5 py-12 font-manrope text-xs tracking-[0.2em] text-[#f5eee8]/55 uppercase md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-tenor text-lg tracking-[0.35em] text-[#f5eee8]">Derma Studio</p>
        <a href="mailto:care@dermastudio.in" className="normal-case hover:text-[#f5eee8]">care@dermastudio.in</a>
        <p>© 2026 · Hyderabad</p>
      </div>
    </footer>
  );
}

export default function Clinic07() {
  return (
    <div className="bg-[#f5eee8]">
      <Header />
      <main>
        <Hero />
        <Concerns />
        <Treatments />
        <Doctors />
        <Routine />
        <Faq />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
