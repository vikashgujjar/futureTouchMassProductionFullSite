import Link from "next/link";
import { Flame, Leaf, Mountain, Phone, Waves, Wind } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* Ojas Ayurvedic Spa — "Earthen Ritual": vertical sidebar nav, terracotta & sand. */

export const p = getPhotos("beauty-salon-09");
export const to = sitePaths("beauty-salon-09");

export const info: SiteInfo = {
  business: "Ojas Ayurvedic Spa",
  legalName: "Ojas Wellness Private Limited",
  industry: "beauty-salons",
  address: "Ojas Tharavad, Princess Street, Fort Kochi, Kerala 682001",
  city: "Kochi",
  phone: "+91 484 221 5566",
  email: "care@ojasayurveda.in",
  hours: [["Every day", "07:00 – 20:00"]],
  updated: "1 December 2026",
  deposit: "Residential retreats are confirmed with a 30% deposit, refundable in full up to 21 days before arrival and transferable to new dates after that.",
};

export const links = [
  { label: "Therapies", href: to.services, key: "services" },
  { label: "Tharavad", href: to.about, key: "about" },
  { label: "Questions", href: to.faq, key: "faq" },
  { label: "Visit", href: to.contact, key: "contact" },
];

export const therapies = [
  { slug: "abhyanga", n: "Abhyanga", d: "Synchronised four-hand massage with warm herbal oils.", t: "60 min", pr: "₹3,800", photo: p.s.spa },
  { slug: "shirodhara", n: "Shirodhara", d: "A continuous stream of warm oil over the forehead to still the mind.", t: "45 min", pr: "₹4,500", photo: p.s.skin },
  { slug: "udvartana", n: "Udvartana", d: "Invigorating dry-powder massage that tones and detoxifies.", t: "50 min", pr: "₹3,200", photo: p.tall },
  { slug: "mukha-lepam", n: "Mukha Lepam", d: "Kumkumadi face ritual with sandalwood and saffron paste.", t: "40 min", pr: "₹2,600", photo: p.s.color },
];

export function Sidebar({ current = "home" }: { current?: PageKey }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-24 flex-col items-center justify-between border-r border-[#3b2a1f]/15 bg-[#efe4d4] py-8 lg:flex">
        <Link href={to.home} className="font-marcellus text-3xl text-[#b8583a]" aria-label="Ojas home">
          ॐ
        </Link>
        <nav aria-label="Primary" className="flex flex-col items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.key === current ? "page" : undefined}
              className={`relative rotate-180 font-mulish text-xs tracking-[0.3em] uppercase [writing-mode:vertical-rl] hover:text-[#b8583a] ${l.key === current ? "text-[#b8583a] after:absolute after:top-1/2 after:-right-3 after:size-1.5 after:-translate-y-1/2 after:rounded-full after:bg-[#b8583a]" : "text-[#3b2a1f]/70"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={`${to.contact}#book`} className="rotate-180 rounded-full bg-[#b8583a] px-3 py-6 font-mulish text-xs tracking-[0.2em] text-white uppercase [writing-mode:vertical-rl]">
          Book
        </Link>
      </aside>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#3b2a1f]/15 bg-[#efe4d4]/95 px-5 py-4 backdrop-blur lg:hidden">
        <Link href={to.home} className="font-marcellus text-xl text-[#3b2a1f]">
          Ojas <span className="text-[#b8583a]">Ayurveda</span>
        </Link>
        <MobileMenu
          links={[{ label: "Home", href: to.home, key: "home" }, ...links, { label: "Book a ritual", href: `${to.contact}#book`, key: "book" }].map((l) => ({ ...l, current: l.key === current }))}
          variant="drawer"
          buttonClassName="text-[#3b2a1f]"
          panelClassName="bg-[#3b2a1f] text-[#efe4d4]"
          linkClassName="font-marcellus text-3xl"
        />
      </header>
    </>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#efe4d4] text-[#3b2a1f]">
      {/* A lamp-lit mandala turns behind a single drop of oil. */}
      <div className="grid min-h-[96vh] items-center gap-6 px-6 pt-14 pb-20 md:grid-cols-[1fr_1.1fr] md:px-12">
        <div className="relative z-10 order-2 md:order-1">
          <p className="font-marcellus text-2xl text-[#b8583a]">ओजस्</p>
          <p className="mt-1 font-mulish text-xs tracking-[0.35em] text-[#3b2a1f]/70 uppercase">Ayurvedic spa · Kochi</p>
          <h1 className="mt-6 font-marcellus text-[clamp(3rem,6.6vw,6.8rem)] leading-[0.95] tracking-[-0.02em]">
            <SplitWords text="Return to the rhythm of nature." />
          </h1>
          <p className="mt-6 max-w-md font-mulish text-lg leading-relaxed text-[#3b2a1f]/75">
            Classical Kerala therapies prescribed by our resident vaidya, in a 90-year-old tharavad restored with lime
            plaster and teak.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6 font-mulish">
            <a href="#book" className="rounded-full bg-[#b8583a] px-7 py-4 text-sm tracking-wide text-white transition hover:bg-[#3b2a1f]">Begin with a consultation</a>
            <a href="#therapies" className="text-sm underline underline-offset-4">Therapies</a>
          </div>
        </div>
        <div className="relative order-1 mx-auto aspect-square w-full max-w-[46rem] md:order-2">
          <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,#f0b45c,#e09a7c_45%,transparent_70%)] opacity-60 blur-2xl" aria-hidden />
          <div className="fx-orbit absolute -inset-[8%] text-[#b8583a]" style={vars({ "--fx-t": "120s" })}>
            <Mandala className="size-full" />
          </div>
          <div className="absolute inset-[17%]">
            <Reveal variant="scale" className="h-full">
              <Photo photo={p.hero} priority sizes="(min-width:768px) 40vw, 70vw" frameClassName="h-full rounded-full ring-8 ring-[#efe4d4]" className="scale-110" />
            </Reveal>
          </div>
          <svg viewBox="0 0 40 260" className="absolute -top-6 left-1/2 h-[42%] -translate-x-1/2" aria-hidden>
            <path d="M20 0V120" stroke="#e0a53a" strokeWidth="1.5" opacity="0.8" />
            <path className="animate-[oil-drop_3.6s_cubic-bezier(0.6,0,0.9,0.5)_infinite]" d="M20 96C30 116 36 126 36 138A16 16 0 0 1 4 138C4 126 10 116 20 96Z" fill="#e0a53a" />
          </svg>
          <p className="absolute right-2 bottom-4 grid size-24 place-items-center rounded-full bg-[#3b2a1f] text-center font-marcellus text-sm leading-tight text-[#efe4d4] md:right-8 md:size-32 md:text-base">Since<br />1998</p>
        </div>
      </div>
    </section>
  );
}

function Doshas() {
  const d = [
    { icon: Wind, n: "Vata", e: "Air & space", t: "Creative, quick, prone to dryness and restlessness. Balanced by warmth and oil.", c: "bg-[#8fa7a0]", pos: "md:left-1/2 md:top-0 md:-translate-x-1/2", in: "md:pb-28" },
    { icon: Flame, n: "Pitta", e: "Fire & water", t: "Driven, sharp, prone to heat and inflammation. Balanced by cooling rituals.", c: "bg-[#c9603d]", pos: "md:left-[4%] md:bottom-0", in: "md:pt-16 md:pr-24" },
    { icon: Mountain, n: "Kapha", e: "Earth & water", t: "Steady, nurturing, prone to heaviness. Balanced by stimulation and movement.", c: "bg-[#b48a3e]", pos: "md:right-[4%] md:bottom-0", in: "md:pt-16 md:pl-24" },
  ];
  return (
    <section id="doshas" className="overflow-clip bg-[#3b2a1f] px-6 py-24 text-[#fbf3e6] md:px-12 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-marcellus text-5xl md:text-7xl">Know your dosha</h2>
        <p className="mt-5 font-mulish text-[#efe4d4]/80">Every journey at Ojas begins with nadi pariksha — pulse diagnosis — to understand your constitution. Most of us are a blend of all three.</p>
      </div>
      <div className="relative mx-auto mt-14 max-w-[880px] space-y-5 md:h-[820px] md:space-y-0">
        {d.map((x, i) => (
          <div key={x.n} className={`md:absolute md:size-[470px] ${x.pos} ${i ? "" : "md:z-10"}`}>
            <Reveal variant="scale" delay={i * 0.12} className="h-full">
              <div className={`flex h-full flex-col items-center justify-center rounded-[2.5rem] p-10 text-center mix-blend-normal md:rounded-full md:p-16 ${x.c}/80 ${x.c} ${x.in} transition-transform duration-700 hover:scale-[1.04] md:opacity-90`}>
                <x.icon className="size-10" aria-hidden />
                <h3 className="mt-3 font-marcellus text-4xl md:text-5xl">{x.n}</h3>
                <p className="mt-1 font-mulish text-xs tracking-[0.25em] uppercase">{x.e}</p>
                <p className="mt-3 max-w-[15rem] font-mulish text-sm leading-relaxed">{x.t}</p>
              </div>
            </Reveal>
          </div>
        ))}
        <div className="fx-orbit pointer-events-none absolute top-[56%] left-1/2 z-20 hidden size-40 -translate-1/2 text-[#efe4d4] md:block" aria-hidden>
          <Mandala className="size-full" />
        </div>
      </div>
    </section>
  );
}

function Therapies() {
  return (
    <section id="therapies" className="bg-[#efe4d4] px-6 py-24 md:px-12">
      <h2 className="mb-14 font-marcellus text-4xl text-[#3b2a1f] md:text-5xl">Signature therapies</h2>
      <div className="space-y-6">
        {therapies.map((t, i) => (
          <Reveal key={t.n} variant="up" className="grid items-center gap-6 rounded-[2rem] bg-[#f7efe4] p-4 md:grid-cols-12 md:p-6">
            <Photo photo={t.photo} sizes="(min-width:768px) 25vw, 100vw" frameClassName="aspect-[4/3] rounded-[1.5rem] md:col-span-3" />
            <div className="md:col-span-6">
              <p className="font-mulish text-xs text-[#b8583a]">0{i + 1}</p>
              <h3 className="font-marcellus text-3xl text-[#3b2a1f]">{t.n}</h3>
              <p className="mt-2 font-mulish text-[#3b2a1f]/70">{t.d}</p>
            </div>
            <div className="flex items-center justify-between gap-4 font-mulish md:col-span-3 md:flex-col md:items-end">
              <span className="text-sm text-[#3b2a1f]/60">{t.t}</span>
              <span className="font-marcellus text-2xl text-[#3b2a1f]">{t.pr}</span>
              <Link href={to.service(t.slug)} className="rounded-full border border-[#3b2a1f]/30 px-5 py-2 text-sm text-[#3b2a1f] hover:bg-[#3b2a1f] hover:text-[#efe4d4]">
                The ritual
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="relative h-[70vh] min-h-[460px] overflow-hidden">
      <Parallax offset={100} className="absolute inset-0">
        <Photo photo={p.about} sizes="100vw" frameClassName="h-full w-full" />
      </Parallax>
      <div className="absolute inset-0 bg-[#3b2a1f]/60" />
      <Reveal variant="fade" className="relative flex h-full items-center justify-center px-6 text-center">
        <blockquote className="max-w-3xl font-marcellus text-3xl leading-snug text-[#efe4d4] md:text-5xl">
          “When diet is right, medicine is of no need. When diet is wrong, medicine is of no use.”
          <footer className="mt-6 font-mulish text-xs tracking-[0.35em] text-[#e09a7c] uppercase">— Charaka Samhita</footer>
        </blockquote>
      </Reveal>
    </section>
  );
}

function Retreats() {
  const r = [
    { d: "3 nights", n: "Rejuvenation", pr: "₹38,000", inc: ["Daily abhyanga", "Sattvic meals", "Morning yoga"] },
    { d: "7 nights", n: "Panchakarma Lite", pr: "₹96,000", inc: ["Vaidya consultations", "Detox therapies", "Herbal medicines"] },
    { d: "14 nights", n: "Complete Panchakarma", pr: "₹1,85,000", inc: ["Full five-action detox", "Personal diet plan", "Post-retreat follow-ups"] },
  ];
  return (
    <section id="retreats" className="bg-[#f7efe4] px-6 py-24 md:px-12">
      <h2 className="font-marcellus text-4xl text-[#3b2a1f] md:text-5xl">Residential retreats</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {r.map((x, i) => (
          <Reveal key={x.n} delay={i * 0.1} className="flex flex-col rounded-t-[999px] border border-[#b8583a]/30 bg-[#efe4d4] px-8 pt-20 pb-10 text-center">
            <Leaf className="mx-auto size-6 text-[#b8583a]" aria-hidden />
            <p className="mt-4 font-mulish text-xs tracking-[0.3em] text-[#b8583a] uppercase">{x.d}</p>
            <h3 className="mt-2 font-marcellus text-3xl text-[#3b2a1f]">{x.n}</h3>
            <ul className="mt-6 flex-1 space-y-2 font-mulish text-sm text-[#3b2a1f]/70">
              {x.inc.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <p className="mt-6 font-marcellus text-3xl text-[#3b2a1f]">{x.pr}</p>
            <p className="font-mulish text-xs text-[#3b2a1f]/50">per person, all inclusive</p>
            <Link href={to.service("panchakarma")} className="mt-6 font-mulish text-sm text-[#b8583a] underline underline-offset-4">
              The retreat plan
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="scrollbar-none -mx-6 mt-16 flex gap-4 overflow-x-auto px-6 md:-mx-12 md:px-12">
        {p.gallery.map((g, i) => (
          <Photo key={g.id || i} photo={g} sizes="320px" frameClassName="aspect-[4/5] w-64 shrink-0 rounded-[1.5rem] md:w-80" />
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#b8583a] px-6 py-24 text-[#efe4d4] md:px-12">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <Waves className="size-8" aria-hidden />
          <h2 className="mt-6 font-marcellus text-4xl md:text-5xl">Book a consultation with our vaidya</h2>
          <p className="mt-4 font-mulish text-[#efe4d4]/85">Thirty minutes of pulse diagnosis and a written therapy plan. ₹800, adjusted against your first therapy.</p>
        </div>
        <ContactForm
          className="font-mulish"
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "interest", label: "Interested in", type: "select", options: [...therapies.map((t) => t.n), "Panchakarma retreat"], required: true },
          ]}
          labelClassName="text-[#efe4d4]/85"
          inputClassName="rounded-full border border-[#efe4d4]/50 px-5 py-3 text-[#efe4d4] placeholder:text-[#efe4d4]/60"
          buttonClassName="rounded-full bg-[#3b2a1f] px-8 py-4 text-sm tracking-wide text-[#efe4d4] hover:bg-[#efe4d4] hover:text-[#3b2a1f]"
          submitLabel="Request consultation"
          successTitle="Namaste — we've received your request."
          successMessage="Our front desk will call to confirm a time with Dr. Lakshmi Menon."
        />
      </div>
    </section>
  );
}

function FirstVisit() {
  const steps = [
    ["Nadi pariksha", "A pulse reading and conversation with our vaidya to understand your constitution."],
    ["Oil selection", "Herbal oils warmed and blended for your dosha and the season."],
    ["Your therapy", "60–90 minutes of synchronised four-hand or single-therapist treatment."],
    ["Rest & tea", "Time in the courtyard with a herbal infusion before you step back out."],
  ];
  const off = ["md:mt-44", "md:mt-14", "md:mt-52", "md:mt-20"];
  return (
    <section id="first-visit" className="overflow-clip bg-[#3b2a1f] px-6 py-24 text-[#efe4d4] md:px-12">
      <h2 className="font-marcellus text-5xl md:text-7xl">Your first visit <span className="text-[#e09a7c]">flows</span></h2>
      <div className="relative mt-12">
        {/* the river of oil that carries you through */}
        <svg viewBox="0 0 1200 420" preserveAspectRatio="none" className="absolute inset-0 hidden h-[420px] w-full md:block" fill="none" aria-hidden>
          <path className="fx-draw" pathLength={1} d="M0 60C120 60 90 210 200 210S330 90 470 80 640 250 780 240 900 100 1060 90 1160 130 1200 130" stroke="#e0a53a" strokeWidth="14" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity="0.85" />
        </svg>
        <ol className="relative grid gap-10 md:min-h-[440px] md:grid-cols-4 md:gap-8">
          {steps.map(([t, d], i) => (
            <li key={t} className={off[i]}>
              <Reveal delay={i * 0.12}>
                <span className="grid size-16 place-items-center rounded-full bg-[#b8583a] font-marcellus text-2xl text-white ring-8 ring-[#3b2a1f]">{i + 1}</span>
                <h3 className="mt-5 font-marcellus text-3xl">{t}</h3>
                <p className="mt-2 max-w-xs font-mulish text-sm leading-relaxed text-[#efe4d4]/80">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-14 font-mulish text-sm text-[#e09a7c]">Please arrive 15 minutes early, and avoid a heavy meal two hours before your therapy.</p>
    </section>
  );
}

export function Mandala({ className }: { className?: string }) {
  const ring = (n: number, d: string, r = 0) => Array.from({ length: n }).map((_, i) => <path key={i} d={d} transform={`rotate(${(360 / n) * i + r} 200 200)`} />);
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" stroke="currentColor" aria-hidden>
      <g strokeWidth="1.2">
        {ring(16, "M200 12C222 44 222 74 200 100 178 74 178 44 200 12Z")}
        {ring(16, "M200 40C210 58 210 74 200 90 190 74 190 58 200 40Z", 11.25)}
        {ring(12, "M200 92C220 116 218 138 200 156 182 138 180 116 200 92Z")}
        {ring(8, "M200 146C212 162 212 176 200 188 188 176 188 162 200 146Z")}
        <circle cx="200" cy="200" r="190" strokeDasharray="2 9" />
        <circle cx="200" cy="200" r="104" />
        <circle cx="200" cy="200" r="46" />
      </g>
    </svg>
  );
}

export function Footer() {
  return (
    <footer id="visit" className="bg-[#3b2a1f] px-6 py-16 text-[#efe4d4] md:px-12">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="grid size-24 place-items-center rounded-full border border-[#e09a7c]/50" aria-hidden>
            <div className="grid size-16 place-items-center rounded-full border border-dashed border-[#e09a7c] font-marcellus text-2xl text-[#e09a7c]">ॐ</div>
          </div>
          <p className="mt-6 font-marcellus text-3xl">Ojas Ayurvedic Spa</p>
          <p className="mt-2 font-mulish text-sm text-[#efe4d4]/60">Classical Kerala Ayurveda since 1998</p>
        </div>
        <div className="font-mulish text-sm text-[#efe4d4]/75 md:col-span-3">
          <p className="mb-3 text-xs tracking-[0.3em] text-[#e09a7c] uppercase">Find us</p>
          Ojas Tharavad, Princess Street
          <br />
          Fort Kochi, Kerala 682001
        </div>
        <div className="font-mulish text-sm text-[#efe4d4]/75 md:col-span-4">
          <p className="mb-3 text-xs tracking-[0.3em] text-[#e09a7c] uppercase">Contact</p>
          <a href="tel:+914842215566" className="flex items-center gap-2 hover:text-[#e09a7c]">
            <Phone className="size-4" aria-hidden /> 0484 221 5566
          </a>
          <a href="mailto:care@ojasayurveda.in" className="mt-1 block hover:text-[#e09a7c]">
            care@ojasayurveda.in
          </a>
          <p className="mt-3">Daily · 7am – 8pm</p>
          <nav aria-label="Footer" className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-[#e09a7c]">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <p className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#efe4d4]/10 pt-6 font-mulish text-xs text-[#efe4d4]/55">
        <span>© 2026 Ojas Wellness Pvt. Ltd.</span>
        <Link href={to.privacy} className="hover:text-[#e09a7c]">Privacy policy</Link>
        <Link href={to.terms} className="hover:text-[#e09a7c]">Terms &amp; conditions</Link>
      </p>
    </footer>
  );
}

export default function BeautySalon09() {
  return (
    <div className="bg-[#efe4d4]">
      <Sidebar />
      <div className="lg:pl-24">
        <main>
          <Hero />
          <Doshas />
          <Therapies />
          <Quote />
          <Retreats />
          <FirstVisit />
          <Book />
        </main>
        <Footer />
      </div>
    </div>
  );
}
