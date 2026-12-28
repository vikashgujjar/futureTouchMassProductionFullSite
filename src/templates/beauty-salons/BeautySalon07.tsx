import Link from "next/link";
import { ArrowRight, CalendarCheck, Microscope, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* Lumière Skin & Spa — "Clinical Calm": glass UI, misty blues, quiet science. */

export const p = getPhotos("beauty-salon-07");
export const to = sitePaths("beauty-salon-07");
export const glass = "border border-white/60 bg-white/45 backdrop-blur-xl shadow-[0_8px_40px_rgba(24,50,63,0.08)]";

export const info: SiteInfo = {
  business: "Lumière Skin & Spa",
  legalName: "Lumière Skin Clinic Private Limited",
  industry: "beauty-salons",
  address: "4th floor, Westend Mall, Aundh, Pune 411007",
  city: "Pune",
  phone: "+91 20 6711 2233",
  email: "care@lumiereskin.in",
  hours: [["Monday – Saturday", "10:00 – 20:00"], ["Sunday", "Closed"]],
  updated: "1 December 2026",
  deposit: "A skin analysis costs ₹500, adjusted against your first treatment. Treatment courses paid in advance can be refunded for unused sessions within 6 months of purchase.",
};

export const links = [
  { label: "Treatments", href: to.services, key: "services" },
  { label: "The clinic", href: to.about, key: "about" },
  { label: "Questions", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const treatments = [
  { slug: "hydra-infusion", name: "Hydra Infusion Signature", time: "60 min", price: "₹6,500", desc: "Cleanse, extract and infuse with antioxidants and hyaluronic acid. Zero downtime." },
  { slug: "medical-peel", name: "Chemical Peel (medical)", time: "30 min", price: "₹3,800", desc: "Glycolic, mandelic or salicylic peels chosen for your skin type after analysis." },
  { slug: "rf-microneedling", name: "RF Microneedling", time: "75 min", price: "₹12,000", desc: "Fractional radiofrequency for acne scars, pores and texture. Series of three advised." },
  { slug: "lymphatic-sculpt", name: "Lymphatic Sculpt Massage", time: "50 min", price: "₹4,200", desc: "Manual drainage to de-puff and contour the face, neck and décolletage." },
];

export function Header({ current = "home" }: { current?: PageKey }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className={`relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 ${glass}`}>
        <Link href={to.home} className="font-tenor text-xl tracking-[0.25em] text-[#18323f] uppercase">
          Lumière
        </Link>
        <nav aria-label="Primary" className="hidden gap-8 font-hanken text-sm text-[#18323f]/75 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.key === current ? "page" : undefined}
              className={`rounded-lg px-2 py-1 hover:text-[#18323f] ${l.key === current ? "bg-white/70 text-[#18323f]" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={`${to.contact}#consult`} className="hidden rounded-xl bg-[#18323f] px-4 py-2.5 font-hanken text-sm text-white hover:bg-[#6e94ad] md:inline-block">
          Book skin analysis
        </Link>
        <MobileMenu
          links={[{ label: "Home", href: to.home, key: "home" }, ...links].map((l) => ({ ...l, current: l.key === current }))}
          variant="dropdown"
          buttonClassName="text-[#18323f]"
          panelClassName={`${glass} bg-white/80 text-[#18323f]`}
          linkClassName="font-tenor text-xl"
        />
      </div>
    </header>
  );
}

function Hero() {
  const points = [
    { x: "left-[46%]", y: "top-[17%]", t: "Hydration", v: "64%", side: "left" },
    { x: "left-[30%]", y: "top-[40%]", t: "Elasticity", v: "0.81 R2", side: "left" },
    { x: "left-[60%]", y: "top-[30%]", t: "Pigment index", v: "Low", side: "right" },
  ];
  return (
    <section id="top" className="relative overflow-clip bg-[#eaf1f5] pt-28 pb-20">
      <div className="fx-aurora" style={vars({ "--c1": "#b9d3e3", "--c2": "#f3dccf", "--c3": "#d5e8ee" })} aria-hidden />
      <div className="relative mx-auto max-w-[1400px] px-4 md:px-6">
        {/* The scanner: a live reading of the skin */}
        <div className="relative overflow-clip rounded-[2.5rem] md:rounded-[3.5rem]">
          <Photo photo={p.hero} priority sizes="100vw" frameClassName="h-[78vh] min-h-[560px] md:h-[82vh]" className="saturate-[0.8]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d2430] via-[#0d2430]/20 to-[#0d2430]/40" />
          <div className="absolute inset-0 bg-[linear-gradient(#cfe8f540_1px,transparent_1px),linear-gradient(90deg,#cfe8f540_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_50%_40%,#000,transparent_70%)]" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-full animate-[skin-scan_7s_ease-in-out_infinite_alternate]" aria-hidden>
            <div className="h-40 bg-gradient-to-b from-transparent to-[#bfe9ff]/35" />
            <div className="h-0.5 bg-[#dff5ff] shadow-[0_0_24px_6px_#9fdcff]" />
          </div>
          <ul className="absolute inset-0 hidden md:block" aria-label="Sample skin readings">
            {points.map((q, i) => (
              <li key={q.t} className={`absolute ${q.x} ${q.y}`}>
                <span className="relative block size-3 rounded-full bg-white">
                  <span className="fx-pulse absolute -inset-2 rounded-full border border-white" style={vars({ "--fx-d": `${i * 0.7}s` })} />
                </span>
                <span className={`absolute top-1.5 h-px w-20 bg-white/80 ${q.side === "left" ? "right-4" : "left-4"}`} />
                <span className={`absolute -top-5 w-36 rounded-xl px-4 py-2 font-hanken text-xs text-[#18323f] ${glass} ${q.side === "left" ? "right-24" : "left-24"}`}>
                  {q.t}
                  <span className="block font-tenor text-xl">{q.v}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="absolute inset-x-0 bottom-0 p-6 pb-10 text-white md:p-12">
            <p className="font-hanken text-xs tracking-[0.3em] text-[#bfe0f0] uppercase">Dermatologist-led skin clinic · Pune</p>
            <h1 className="mt-4 font-tenor text-[clamp(3rem,11.4vw,11.5rem)] leading-[0.86] tracking-[-0.03em]">
              <SplitWords text="Skin, understood." />
            </h1>
          </div>
        </div>
        <div className="relative mt-8 grid gap-8 px-2 font-hanken text-[#18323f] md:grid-cols-[1.4fr_auto_auto] md:items-center md:px-10">
          <p className="max-w-xl text-lg text-[#18323f]/75">
            Clinical facials, medical-grade peels and calm spa therapies — prescribed after a 3D skin analysis, never
            guessed.
          </p>
          <p className="text-sm">
            <span className="block font-tenor text-4xl"><CountUp to={12400} suffix="+" /></span>
            Treatments delivered
          </p>
          <p className="flex items-center gap-3 text-sm">
            <ShieldCheck className="size-9 text-[#4f7c98]" aria-hidden />
            <span><b>MD Dermatologists</b><br />on every treatment plan</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function Concerns() {
  const tab = (photo: (typeof p)["hero"], title: string, text: string, rx: string[]) => (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <Photo photo={photo} sizes="(min-width:768px) 45vw, 100vw" frameClassName="aspect-[4/3] rounded-[2rem]" />
      <div>
        <h3 className="font-tenor text-3xl text-[#18323f]">{title}</h3>
        <p className="mt-4 font-hanken text-[#18323f]/70">{text}</p>
        <p className="mt-6 font-hanken text-xs tracking-[0.25em] text-[#6e94ad] uppercase">Recommended</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {rx.map((r) => (
            <li key={r} className={`rounded-full px-4 py-2 font-hanken text-sm text-[#18323f] ${glass}`}>
              {r}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
  return (
    <section id="concerns" className="bg-[#eaf1f5] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 text-center font-tenor text-4xl text-[#18323f] md:text-5xl">What would you like to work on?</h2>
        <Tabs
          tabs={[
            { label: "Acne & congestion", content: tab(p.s.skin, "Calm, clear and in control", "A combination of salicylic peels, blue-light therapy and barrier repair, adjusted every fortnight.", ["Clarifying peel", "Blue LED", "Extraction facial"]) },
            { label: "Pigmentation", content: tab(p.s.spa, "Even tone, the gentle way", "Melasma and sun spots treated with tranexamic protocols and low-energy lasers safe for Indian skin.", ["Depigmentation peel", "Q-switch toning", "Vitamin C infusion"]) },
            { label: "Fine lines", content: tab(p.tall, "Firmer skin without freezing", "Collagen-stimulating microneedling and radiofrequency to soften lines while keeping expression.", ["RF microneedling", "Skin boosters", "Peptide facial"]) },
            { label: "Dull & dehydrated", content: tab(p.s.color, "Glow from the inside out", "Deep hydration layering, oxygen therapy and a lymphatic massage that leaves skin plump for days.", ["Hydra infusion", "Oxygen infusion", "Lymphatic sculpt"]) },
          ]}
          listClassName={`mx-auto mb-12 w-fit justify-center rounded-2xl p-1.5 ${glass}`}
          tabClassName="rounded-xl px-4 py-2.5 font-hanken text-sm text-[#18323f]/70"
          activeClassName="text-white"
          indicatorClassName="rounded-xl bg-[#18323f]"
        />
      </div>
    </section>
  );
}

function Treatments() {
  return (
    <section id="treatments" className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <h2 className="font-tenor text-4xl text-[#18323f]">Treatment menu</h2>
          <p className="mt-4 font-hanken text-[#18323f]/70">Every treatment begins with a complimentary 15-minute 3D skin scan.</p>
          <Photo photo={p.about} sizes="30vw" frameClassName="mt-8 hidden aspect-[3/4] rounded-[2rem] md:block" />
        </Reveal>
        <Accordion
          className="md:col-span-8"
          items={treatments.map((t) => ({
            title: t.name,
            meta: <span className="hidden font-hanken text-sm text-[#6e94ad] sm:inline">{t.time} · {t.price}</span>,
            content: (
              <p>
                {t.desc}{" "}
                <Link href={to.service(t.slug)} className="inline-flex items-center gap-1 font-medium text-[#18323f] underline underline-offset-4">
                  Full protocol <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </p>
            ),
          }))}
          itemClassName="border-b border-[#18323f]/10"
          buttonClassName="py-7 font-tenor text-xl text-[#18323f] md:text-2xl"
          panelClassName="pb-7 font-hanken text-[#18323f]/70"
        />
      </div>
    </section>
  );
}

function Process() {
  /* The plan drawn as a cross-section of skin: each step works one layer deeper. */
  const steps = [
    { icon: Microscope, l: "Surface", t: "3D skin analysis", d: "3D imaging maps pores, pigment and UV damage.", bg: "bg-[#f6ddcf]", path: "M0 40C120 10 240 70 360 40S600 10 720 40 960 70 1080 40 1320 10 1440 40V80H0Z", fill: "#f6ddcf" },
    { icon: Stethoscope, l: "Epidermis", t: "Doctor's plan", d: "A dermatologist prescribes a 12-week protocol.", bg: "bg-[#eebfa9]", path: "M0 30C80 70 160 70 240 30S400-10 480 30 640 70 720 30 880-10 960 30 1120 70 1200 30 1360-10 1440 30V80H0Z", fill: "#eebfa9" },
    { icon: Sparkles, l: "Dermis", t: "Treatment", d: "Delivered by certified therapists in private suites.", bg: "bg-[#dd9c86]", path: "M0 50C180 0 300 80 480 45S780 0 960 50 1260 80 1440 40V80H0Z", fill: "#dd9c86" },
    { icon: CalendarCheck, l: "Long term", t: "Aftercare", d: "Home routine, check-ins and progress photos.", bg: "bg-[#c57c69]", path: "M0 40C100 80 200 80 300 40S500 0 600 40 800 80 900 40 1100 0 1200 40 1380 70 1440 40V80H0Z", fill: "#c57c69" },
  ];
  return (
    <section className="overflow-clip bg-white pt-24 text-[#18323f]">
      <div className="mx-auto max-w-6xl px-6 pb-10">
        <h2 className="max-w-3xl font-tenor text-5xl leading-[1.02] md:text-7xl">We work one layer at a time.</h2>
      </div>
      <ol>
        {steps.map((s, i) => (
          <li key={s.t} className={`relative ${s.bg}`}>
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-full h-10 w-full translate-y-px md:h-16" aria-hidden>
              <path d={s.path} fill={s.fill} />
            </svg>
            <div className={`mx-auto grid max-w-6xl items-center gap-4 px-6 md:grid-cols-[10rem_1fr_1fr] md:gap-10 ${i === 3 ? "pt-10 pb-20" : "pt-8 pb-20 md:pt-10 md:pb-28"}`}>
              <p className="flex items-center gap-3 font-hanken text-xs tracking-[0.2em] uppercase">
                <span className="h-px w-8 bg-[#18323f]" aria-hidden /> {s.l}
              </p>
              <h3 className="flex items-center gap-4 font-tenor text-3xl md:text-5xl">
                <s.icon className="size-8 shrink-0" aria-hidden /> {s.t}
              </h3>
              <p className="max-w-sm font-hanken text-[#18323f]/85">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experts() {
  const team = [
    { n: "Dr. Neha Deshpande", r: "MD Dermatology · Founder", c: "14 years in practice" },
    { n: "Dr. Anjali Joshi", r: "Aesthetic physician", c: "9 years in practice" },
    { n: "Shalini Rao", r: "Lead skin therapist", c: "Internationally certified" },
  ];
  return (
    <section id="experts" className="bg-[#eaf1f5] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-12 font-tenor text-4xl text-[#18323f] md:text-5xl">Your care team</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.n} variant="blur" delay={i * 0.1} className={`overflow-hidden rounded-[2rem] ${glass}`}>
              <Photo photo={p.team[i]} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/4]" />
              <div className="p-6">
                <h3 className="font-tenor text-xl text-[#18323f]">{m.n}</h3>
                <p className="font-hanken text-sm text-[#18323f]/70">{m.r}</p>
                <p className="mt-3 inline-block rounded-full bg-[#6e94ad]/15 px-3 py-1 font-hanken text-xs text-[#18323f]">{m.c}</p>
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
    <section id="consult" className="relative overflow-hidden py-24">
      <Photo photo={p.cta} sizes="100vw" frameClassName="absolute inset-0" />
      <div className="absolute inset-0 bg-[#18323f]/40" />
      <div className={`relative mx-auto max-w-xl rounded-[2rem] p-8 md:p-10 ${glass} bg-white/70`}>
        <h2 className="font-tenor text-3xl text-[#18323f]">Book a skin analysis</h2>
        <p className="mt-2 font-hanken text-sm text-[#18323f]/70">₹500, fully adjustable against your first treatment.</p>
        <ContactForm
          className="mt-6 font-hanken text-[#18323f]"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", half: true },
            { name: "concern", label: "Main concern", type: "select", options: ["Acne & congestion", "Pigmentation", "Fine lines", "Dull & dehydrated", "Not sure yet"], required: true },
          ]}
          inputClassName="rounded-xl border border-[#18323f]/15 bg-white/80 px-4 py-3 focus:border-[#6e94ad]"
          buttonClassName="w-full rounded-xl bg-[#18323f] px-6 py-4 text-white hover:bg-[#6e94ad]"
          submitLabel="Request appointment"
          successTitle="Request received"
          successMessage="Our clinic coordinator will call you within 2 hours to confirm a slot."
        />
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="mb-10 text-center font-tenor text-4xl text-[#18323f] md:text-5xl">Questions, answered</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Do I need a consultation before treatment?", content: "Yes. Every first visit starts with a 20-minute skin assessment under magnification, so the plan suits your skin type and goals." },
              { title: "How many sessions will I need?", content: "Most concerns improve visibly in 3–6 sessions spaced 3–4 weeks apart. We give you a written plan and review progress with photos." },
              { title: "Is there downtime?", content: "Hydrating and LED treatments have none. Peels and microneedling can leave mild redness for 1–3 days; we schedule around your plans." },
              { title: "Are treatments safe for darker skin tones?", content: "Yes. Our protocols and device settings are chosen for Indian skin, with extra care around pigmentation risk." },
            ]}
            itemClassName="mb-3 rounded-2xl border border-[#b9d3e3] bg-[#eaf1f5]/60 px-6 backdrop-blur"
            buttonClassName="py-5 font-tenor text-lg text-[#18323f]"
            panelClassName="pb-5 font-hanken text-[#18323f]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-white px-6 py-14 font-hanken text-sm text-[#18323f]/70">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
        <div>
          <p className="font-tenor text-xl tracking-[0.25em] text-[#18323f] uppercase">Lumière</p>
          <p className="mt-2">Skin clinic & day spa</p>
        </div>
        <p>
          4th floor, Westend Mall
          <br />
          Aundh, Pune 411007
        </p>
        <p>
          Mon – Sat · 10am – 8pm
          <br />
          <a href="tel:+912067112233" className="hover:text-[#18323f]">
            020 6711 2233
          </a>
        </p>
        <nav aria-label="Footer" className="flex flex-col gap-1 md:items-end">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#18323f]">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-between gap-4 border-t border-[#18323f]/10 pt-6 text-xs">
        <p>© 2026 Lumière Skin Clinic Pvt. Ltd. Results vary by individual. Treatments are performed under medical supervision.</p>
        <p className="flex gap-5">
          <Link href={to.privacy} className="hover:text-[#18323f]">Privacy policy</Link>
          <Link href={to.terms} className="hover:text-[#18323f]">Terms &amp; conditions</Link>
        </p>
      </div>
    </footer>
  );
}

export default function BeautySalon07() {
  return (
    <div className="bg-[#eaf1f5]">
      <Header />
      <main>
        <Hero />
        <Concerns />
        <Treatments />
        <Process />
        <Experts />
        <Questions />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
