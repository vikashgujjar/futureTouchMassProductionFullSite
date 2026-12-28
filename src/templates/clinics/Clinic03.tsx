import { Clock, ShieldCheck, Smile, Sparkles, Star } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
/* SmileCraft Dental — "Bright Dental": mint, white, teal pills, smile-makeover stories. Outfit. */

const p = getPhotos("clinic-03");
const links = [
  { label: "Treatments", href: "#treatments" },
  { label: "Smile stories", href: "#stories" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book", href: "#book" },
];

const treatments = [
  { label: "Aligners", t: "Clear aligners", d: "Invisible trays, 3D-planned. Most smiles straighten in 6–14 months. See your simulated result before you start.", pr: "from ₹85,000", ph: p.gallery[0] },
  { label: "Whitening", t: "In-chair whitening", d: "Up to 8 shades brighter in one 60-minute visit, with a take-home kit to keep it that way.", pr: "₹14,000", ph: p.gallery[1] },
  { label: "Implants", t: "Dental implants", d: "Titanium implants with zirconia crowns, placed with guided surgery for faster healing.", pr: "from ₹38,000", ph: p.gallery[2] },
  { label: "Check-ups", t: "Clean & check-up", d: "Scaling, polishing, digital X-rays and a full oral exam. Every six months keeps the drill away.", pr: "₹1,500", ph: p.gallery[3] },
];

function Header() {
  return (
    <header className="sticky top-3 z-30 px-3 font-outfit">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#14b8a6]/15 bg-white/90 px-5 py-3 backdrop-blur">
        <a href="#top" className="flex items-center gap-2 text-xl font-bold text-[#0b2a26]">
          <Smile className="size-7 text-[#14b8a6]" aria-hidden /> SmileCraft
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-medium text-[#0b2a26]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#14b8a6]">{l.label}</a>)}
          <a href="#book" className="rounded-full bg-[#14b8a6] px-5 py-2.5 font-semibold text-white hover:bg-[#0b2a26]">Free consultation</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0b2a26]" panelClassName="mt-2 rounded-3xl bg-white text-[#0b2a26] shadow-xl" linkClassName="text-2xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#c9f5ea] px-5 pt-10 pb-16 md:px-10">
      <div className="mx-auto max-w-[88rem] text-center font-outfit text-[#0b2a26]">
        <p className="flex items-center justify-center gap-1 text-sm font-semibold">
          {Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-[#c98a00] text-[#c98a00]" aria-hidden />)}
          <span className="ml-2">4.9 from 1,140 Google reviews</span>
        </p>
        <h1 className="mt-5 text-[clamp(3.2rem,9.4vw,9.4rem)] leading-[0.86] font-bold tracking-[-0.055em]">The smile you <span className="text-[#0b8377]">actually</span> want to show.</h1>
        {/* the whole photo is a grin */}
        <div className="relative mx-auto mt-8 max-w-6xl">
          <div className="relative aspect-[1.55/1] animate-[grin_1.6s_cubic-bezier(0.34,1.56,0.64,1)_0.2s_both] overflow-hidden rounded-[8%_8%_50%_50%/6%_6%_94%_94%] border-[10px] border-white shadow-[0_40px_80px_-30px_#0b2a26aa] md:aspect-[2.3/1] md:border-[18px]">
            <Photo photo={p.hero} priority sizes="(min-width:1152px) 1152px, 100vw" className="object-cover object-[50%_72%] md:object-[50%_46%]" frameClassName="absolute inset-0" />
          </div>
          {[["left-[14%] top-[8%]", 0], ["right-[16%] top-[34%]", 0.8], ["left-[42%] bottom-[14%]", 1.5]].map(([c, d]) => (
            <svg key={c} viewBox="0 0 40 40" className={`absolute w-10 animate-[twinkle_2.6s_ease-in-out_infinite] md:w-20 ${c}`} style={{ animationDelay: `${d}s` }} aria-hidden><path d="M20 0C21 14 26 19 40 20 26 21 21 26 20 40 19 26 14 21 0 20 14 19 19 14 20 0Z" fill="#fff" /></svg>
          ))}
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 text-left md:absolute md:inset-x-0 md:bottom-0 md:mt-0">
            <p className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-sm shadow-lg">
              <span className="grid size-10 place-items-center rounded-xl bg-[#0b8377] text-white"><ShieldCheck className="size-5" aria-hidden /></span>
              <span><b className="block">Painless promise</b>or your visit is free</span>
            </p>
            <a href="#book" className="inline-flex items-center gap-2 rounded-full bg-[#0b2a26] px-8 py-4 font-semibold text-white hover:bg-[#0b8377]"><Sparkles className="size-5" aria-hidden /> Book a free smile scan</a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-lg">Aligners, whitening and implants in a calm, sunlit studio in Bandra. No judgement, no drill-sound anxiety — noise-cancelling headphones included.</p>
      </div>
    </section>
  );
}

function Treatments() {
  return (
    <section id="treatments" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-outfit text-5xl font-bold text-[#0b2a26]">Treatments</h2></Reveal>
        <Tabs
          listClassName="mt-10 flex flex-wrap justify-center gap-2 rounded-full bg-[#f2fbf8] p-1.5 font-outfit sm:mx-auto sm:w-fit"
          tabClassName="rounded-full px-5 py-2.5 text-sm font-semibold text-[#0b2a26]/70"
          activeClassName="text-white!"
          indicatorClassName="rounded-full bg-[#14b8a6]"
          panelClassName="mt-12"
          tabs={treatments.map((t) => ({
            label: t.label,
            content: (
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                  <Photo photo={t.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
                <div className="font-outfit">
                  <h3 className="text-4xl font-bold text-[#0b2a26]">{t.t}</h3>
                  <p className="mt-4 text-lg text-[#0b2a26]/65">{t.d}</p>
                  <p className="mt-6 inline-block rounded-full bg-[#14b8a6]/10 px-5 py-2 font-semibold text-[#0f8f81]">{t.pr}</p>
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Stories() {
  const stories = [
    ["Riya, 27", "Aligners · 9 months", "I stopped covering my mouth in photos. My wedding album is proof.", p.tall],
    ["Farhan, 41", "Two implants", "Eating steak again after five years. The guided surgery healed in days.", p.team[0]],
    ["Meera, 34", "Whitening + bonding", "One afternoon, and colleagues asked if I'd been on holiday.", p.gallery[1]],
  ] as const;
  return (
    <section id="stories" className="bg-[#0b2a26] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-outfit text-5xl font-bold text-white">Smile stories</h2></Reveal>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {stories.map(([n, tr, q, ph]) => (
            <StaggerItem key={n} as="article" className="rounded-[2rem] bg-white/5 p-6 font-outfit">
              <div className="flex items-center gap-4">
                <span className="relative size-16 overflow-hidden rounded-full border-2 border-[#14b8a6]">
                  <Photo photo={ph} sizes="64px" className="object-cover" frameClassName="absolute inset-0" />
                </span>
                <p><b className="block text-white">{n}</b><span className="text-sm text-[#5eead4]">{tr}</span></p>
              </div>
              <blockquote className="mt-5 text-lg text-white/80">“{q}”</blockquote>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Pricing() {
  const rows = [
    ["Consultation + smile scan", "Free"],
    ["Scaling & polishing", "₹1,500"],
    ["Tooth-coloured filling", "₹2,200"],
    ["Root canal (molar) + crown", "₹14,500"],
    ["In-chair whitening", "₹14,000"],
    ["Implant with zirconia crown", "₹38,000"],
    ["Clear aligners (full)", "₹85,000 – ₹1,60,000"],
  ];
  return (
    <section id="pricing" className="bg-[#f2fbf8] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <h2 className="font-outfit text-5xl font-bold text-[#0b2a26]">Honest pricing</h2>
          <p className="mt-4 font-outfit text-[#0b2a26]/65">Written estimate before any treatment. 0% EMI over 12 months on treatments above ₹25,000.</p>
          <p className="mt-6 flex items-center gap-2 font-outfit text-sm font-semibold text-[#0b2a26]"><Clock className="size-4 text-[#14b8a6]" aria-hidden /> Mon – Sat, 10am – 8pm</p>
        </Reveal>
        <Reveal delay={0.1} className="overflow-hidden rounded-[2rem] bg-white font-outfit">
          {rows.map(([t, pr], i) => (
            <div key={t} className={`flex items-center justify-between gap-4 px-6 py-4 ${i ? "border-t border-[#0b2a26]/5" : ""}`}>
              <span className="text-[#0b2a26]">{t}</span>
              <span className="shrink-0 font-semibold text-[#0f8f81]">{pr}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 overflow-hidden rounded-[2.5rem] bg-[#14b8a6] p-6 md:grid-cols-2 md:p-12">
        <Reveal>
          <h2 className="font-outfit text-5xl font-bold text-white">Book your free smile scan</h2>
          <p className="mt-4 font-outfit text-lg text-white/85">A 3D scan, a chat with our orthodontist and a preview of your new smile — in 30 minutes.</p>
          <div className="relative mt-8 hidden aspect-[16/10] overflow-hidden rounded-[2rem] md:block">
            <Photo photo={p.s.dental} sizes="45vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-outfit md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "interest", label: "I'm interested in", type: "select", options: ["Clear aligners", "Whitening", "Implants", "Check-up & clean", "Not sure yet"], required: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "time", label: "Time", type: "time", required: true, half: true },
          ]}
          labelClassName="text-sm font-semibold text-[#0b2a26]"
          inputClassName="rounded-2xl border-2 border-[#0b2a26]/10 bg-[#f2fbf8] px-4 py-3 text-[#0b2a26] focus:border-[#14b8a6]"
          buttonClassName="w-full rounded-full bg-[#0b2a26] py-4 font-semibold text-white hover:bg-[#14b8a6]"
          submitLabel="Book my scan"
          successClassName="text-[#0b2a26]"
          successTitle="You're booked 😁"
          successMessage="We'll WhatsApp your confirmation and directions."
        />
      </div>
    </section>
  );
}

function Tech() {
  const t = [
    ["Digital X-ray", "Up to 90% less radiation than film, with images on screen in seconds."],
    ["Intraoral scanner", "3D scans instead of messy impression trays for aligners and crowns."],
    ["Rotary endodontics", "Faster, more comfortable root canals, often in a single visit."],
    ["Sterilisation room", "Class-B autoclave with every pouch sealed and dated."],
  ];
  return (
    <section id="technology" className="overflow-hidden bg-[#ff8f8a] px-4 pt-24 font-outfit md:px-8 md:pt-32">
      <div className="mx-auto max-w-[88rem]">
        <h2 className="text-center text-5xl font-bold tracking-[-0.045em] text-[#4a1115] md:text-9xl">Gentle by design</h2>
        {/* a row of very clean teeth */}
        <div className="mt-14 grid grid-cols-2 items-end gap-2 md:mt-20 lg:grid-cols-4">
          {t.map(([h, d], i) => (
            <article key={h} className={`group flex min-h-[21rem] flex-col justify-start rounded-t-[44%_30%] rounded-b-none bg-[linear-gradient(100deg,#fff_60%,#e6f3f1)] px-5 pt-16 pb-24 text-center text-[#0b2a26] shadow-[inset_10px_14px_0_#fff,inset_-14px_0_30px_#0b837722] transition-transform duration-500 hover:-translate-y-4 md:px-9 md:pt-24 ${i === 0 || i === 3 ? "lg:min-h-[23rem]" : "lg:min-h-[28rem]"}`}>
              <h3 className="text-2xl leading-tight font-bold tracking-tight md:text-4xl">{h}</h3>
              <p className="mt-3 md:text-lg">{d}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="relative -mx-8 -mt-10 h-20 rounded-t-[50%_100%] bg-[#e4605f]" aria-hidden />
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f2fbf8] px-5 py-24 font-outfit md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-outfit text-5xl font-bold text-[#0b2a26]">Smile questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Does teeth whitening damage enamel?", content: "Professional whitening under supervision is safe for enamel. Some people feel short-term sensitivity, which settles within a day or two." },
              { title: "How long do clear aligners take?", content: "Most cases take 6 to 18 months. You'll see a 3D preview of the result before you start." },
              { title: "Do you offer EMI?", content: "Yes, zero-cost EMI over 6 or 12 months on treatments above ₹15,000." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white px-2"
            buttonClassName="px-6 py-4 text-lg font-semibold text-[#0b2a26]"
            panelClassName="px-6 pb-5 text-[#0b2a26]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-5 pb-10 font-outfit text-sm text-[#0b2a26]/55 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-[#0b2a26]/10 pt-8 md:flex-row">
        <p className="flex items-center gap-2 text-lg font-bold text-[#0b2a26]"><Smile className="size-5 text-[#14b8a6]" aria-hidden /> SmileCraft Dental</p>
        <p>Hill Road, Bandra West, Mumbai · <a href="tel:+912226551010" className="hover:text-[#14b8a6]">022 2655 1010</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Clinic03() {
  return (
    <div className="bg-[#f2fbf8]">
      <Header />
      <main>
        <Hero />
        <Treatments />
        <Stories />
        <Pricing />
        <Tech />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
