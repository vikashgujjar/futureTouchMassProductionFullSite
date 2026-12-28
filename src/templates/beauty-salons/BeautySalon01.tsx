import Link from "next/link";
import { ArrowUpRight, Camera, MapPin, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Spotlight } from "@/components/fx/Spotlight";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* Maison Velour — "Editorial Noir": a fashion-magazine hair house. */

export const p = getPhotos("beauty-salon-01");
export const to = sitePaths("beauty-salon-01");

export const info: SiteInfo = {
  business: "Maison Velour",
  legalName: "Velour Hair House LLP",
  industry: "beauty-salons",
  address: "24, Middle Lane, Khan Market, New Delhi 110003",
  city: "New Delhi",
  phone: "+91 98110 44120",
  email: "concierge@maisonvelour.in",
  hours: [["Tuesday – Sunday", "10:00 – 20:00"], ["Monday", "Closed"]],
  updated: "1 December 2026",
};

const left = [
  { label: "Atelier", href: to.about, key: "about" },
  { label: "Menu", href: to.services, key: "services" },
];
const right = [
  { label: "Letters", href: to.faq, key: "faq" },
  { label: "Visit", href: to.contact, key: "contact" },
];

export const services = [
  {
    slug: "signature-cut", no: "I", name: "Signature Cut & Finish", note: "Consultation, precision cut, wash and editorial blow-dry.", price: "₹3,800", duration: "75 min", photo: p.s.hair,
    standfirst: "A cut designed around how your hair falls on its own, so it looks finished on the third day as well as the first.",
    body: [
      "Every cut begins with your hair dry and unstyled. Your artist watches how it moves, where it parts naturally and how much it lifts at the crown, then asks about your mornings: how long you spend, which tools you own, what you never want to do again.",
      "The cut itself is done in two passes: a structural cut while wet, then a dry refinement once the hair has dropped into place. It takes longer than a standard appointment, which is the point.",
    ],
    quote: "We cut for the way you'll wear it at nine in the morning, not for the photograph at the end.",
    suits: "Anyone changing shape, growing out a style, or tired of cuts that only work after a blow-dry.",
    includes: ["Dry consultation and face-shape reading", "Wash with a scalp massage", "Structural wet cut", "Dry refinement and texturising", "Editorial blow-dry and styling lesson"],
    steps: [["0'", "Consultation", "We look at your hair dry and talk through what you want to change."], ["15'", "Wash", "A clarifying wash and a ten-minute scalp massage."], ["25'", "Cut", "Wet structural cut, then a dry pass to refine the line."], ["60'", "Finish", "Blow-dry, with a short lesson so you can repeat it at home."]],
    aftercare: [["Wait a day", "Leave the first wash for 24 hours so the shape settles."], ["Book ahead", "Short cuts hold for 5–6 weeks, longer ones for 10–12."], ["Heat less", "Use your dryer on medium; the cut does most of the work."]],
    faq: [["Can I bring a reference photo?", "Please do. Your artist will tell you honestly how close your hair can get to it."], ["Do you cut curly hair?", "Yes. Curls are cut dry, curl by curl, and the appointment is 90 minutes."]],
  },
  {
    slug: "couture-colour", no: "II", name: "Couture Colour", note: "Hand-painted balayage, glossing and bond repair.", price: "from ₹9,500", duration: "3 – 4 hours", photo: p.s.color,
    standfirst: "Colour painted by hand for your skin tone and the light you live in, with bond repair built into every step.",
    body: [
      "Our colourists start with a strand test and a conversation about upkeep. Balayage that grows out softly needs fewer visits than a sharp highlight, and we'll tell you which suits your diary as well as your face.",
      "Lightener is applied freehand and mixed with a bond builder from the first stroke. We finish with a gloss to tune the tone, so the colour you leave with is the colour you'll still like in eight weeks.",
    ],
    quote: "The best colour is the one people notice as healthy hair, not as colour.",
    suits: "First-time balayage, colour corrections, and anyone moving from box dye to salon colour.",
    includes: ["Strand test and patch test (48 hours before)", "Freehand balayage or foil work", "Bond repair through every step", "Toning gloss", "Cut-in finish and blow-dry"],
    steps: [["0'", "Strand test", "We test how your hair lifts so there are no surprises."], ["20'", "Painting", "Lightener painted by hand, section by section."], ["120'", "Gloss", "A toner to set the exact shade."], ["180'", "Finish", "Bond treatment, trim and blow-dry."]],
    aftercare: [["Sulphate-free", "Use a sulphate-free shampoo for the first month."], ["Cool water", "Rinse in lukewarm water to keep the gloss longer."], ["Gloss refresh", "Book a 45-minute gloss at 6–8 weeks."]],
    faq: [["Why do I need a patch test?", "To check for a reaction to the colour. It takes five minutes and must be done 48 hours before."], ["Can you lift dark hair to blonde in one visit?", "Sometimes. Often two sessions are kinder to the hair; we'll show you the strand test first."]],
  },
  {
    slug: "bridal-occasion", no: "III", name: "Bridal & Occasion", note: "Trial, hair and HD makeup for the day itself.", price: "from ₹24,000", duration: "Trial + day", photo: p.s.bridal,
    standfirst: "One lead artist from the first trial to the last pin, so the person who knows your face is the one standing beside you on the day.",
    body: [
      "Bridal begins six to eight weeks before the wedding with a full trial: hair and HD makeup under daylight and flash, photographed so you can see how it reads on camera. We note every product and pin so the day is a repeat, not a reinvention.",
      "On the wedding day your lead artist and an assistant arrive at your venue three hours before you need to leave. Touch-up kits are packed for the family member who will look after you between ceremonies.",
    ],
    quote: "The trial is where we make the decisions, so the morning of the wedding is just calm.",
    suits: "Brides and grooms, mothers of the couple, and anyone with an occasion that will be photographed.",
    includes: ["Two-hour trial with photographs", "Lead artist and assistant on the day", "HD and airbrush makeup", "Hair styling and dupatta setting", "Touch-up kit for the day"],
    steps: [["8 wks", "Trial", "Full hair and makeup trial, photographed in daylight."], ["4 wks", "Skin prep", "Optional facial and brow shaping before the day."], ["Day", "Arrival", "We arrive at your venue three hours before departure."], ["Day", "Touch-ups", "Final look checked before every ceremony you book us for."]],
    aftercare: [["Remove gently", "Use an oil cleanser to lift HD makeup the same night."], ["Take out pins slowly", "Start at the nape and work up; we'll show you how."], ["Rest your scalp", "Skip heat styling for two days after."]],
    faq: [["Do you travel outside Delhi?", "Yes, across India and abroad, with travel and stay arranged by the family."], ["How far ahead should I book?", "Six months for wedding season (November to February), three months otherwise."]],
  },
  {
    slug: "skin-rituals", no: "IV", name: "Skin Rituals", note: "Oxygen facials and lymphatic sculpting.", price: "₹5,200", duration: "60 – 90 min", photo: p.s.skin,
    standfirst: "Facials built on touch rather than machines: lymphatic massage, oxygen infusion and a mask chosen on the day.",
    body: [
      "Our skin therapist reads your skin under magnification before choosing anything. Most rituals start with a double cleanse and gentle enzyme exfoliation, followed by twenty minutes of lymphatic drainage that brings down puffiness and defines the jaw.",
      "We finish with an oxygen infusion and a mask matched to what your skin needs that week. No extractions unless you ask, so you can go straight to dinner afterwards.",
    ],
    quote: "Good skin is mostly about circulation and patience. We give it both for an hour.",
    suits: "Tired or dull skin, the week before an event, and anyone who wants results without downtime.",
    includes: ["Skin analysis under magnification", "Double cleanse and enzyme exfoliation", "Lymphatic sculpting massage", "Oxygen infusion", "Mask and SPF finish"],
    steps: [["0'", "Analysis", "We look at your skin closely and ask about your routine."], ["10'", "Cleanse", "Double cleanse and a gentle enzyme peel."], ["25'", "Sculpt", "Twenty minutes of lymphatic massage."], ["50'", "Infuse", "Oxygen infusion, mask and SPF."]],
    aftercare: [["Skip actives", "Avoid retinol and acids for 48 hours."], ["Hydrate", "Drink water through the day; you'll feel the difference."], ["Wear SPF", "Exfoliated skin burns faster for a few days."]],
    faq: [["Is it suitable during pregnancy?", "Yes, with a pregnancy-safe protocol. Please tell us when you book."], ["How often should I come?", "Monthly to maintain, or weekly for four weeks before an event."]],
  },
];

export type Service = (typeof services)[number];

export function Header({ current = "home" }: { current?: PageKey }) {
  const all = [...left, ...right, { label: "Reserve", href: to.contact, key: "contact" }].map((l) => ({ ...l, current: l.key === current }));
  const link = (k: string) => `transition-colors hover:text-[#c9a86a] ${k === current ? "text-[#c9a86a]" : ""}`;
  return (
    <header className="absolute inset-x-0 top-0 z-40 text-[#f4efe6]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-6 py-6 md:px-12">
        <nav aria-label="Primary left" className="hidden gap-10 text-[11px] tracking-[0.32em] uppercase lg:flex">
          {left.map((l) => (
            <Link key={l.href} href={l.href} aria-current={l.key === current ? "page" : undefined} className={link(l.key)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={to.home} className="col-start-2 text-center font-bodoni text-2xl tracking-[0.18em] uppercase md:text-3xl">
          Maison <span className="italic">Velour</span>
        </Link>
        <div className="flex items-center justify-end gap-10">
          <nav aria-label="Primary right" className="hidden gap-10 text-[11px] tracking-[0.32em] uppercase lg:flex">
            {right.map((l) => (
              <Link key={l.href} href={l.href} aria-current={l.key === current ? "page" : undefined} className={link(l.key)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Link
            href={to.contact}
            className="hidden border border-[#c9a86a] px-5 py-2.5 text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase transition hover:bg-[#c9a86a] hover:text-[#0e0d0c] lg:inline-block"
          >
            Reserve
          </Link>
          <MobileMenu
            links={all}
            variant="fullscreen"
            buttonClassName="text-[#f4efe6]"
            panelClassName="bg-[#0e0d0c] text-[#f4efe6] items-center text-center"
            linkClassName="font-bodoni text-5xl italic hover:text-[#c9a86a]"
            footer={<p className="text-xs tracking-[0.3em] text-[#c9a86a] uppercase">Khan Market · New Delhi</p>}
          />
        </div>
      </div>
      <div className="mx-auto h-px max-w-[1440px] bg-[#c9a86a]/40" />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#0e0d0c] text-[#f4efe6]">
      {/* A black-and-white cover; the light that follows the cursor brings back the colour. */}
      <Spotlight className="relative h-[100svh] min-h-[660px]">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="brightness-[0.42] contrast-125 grayscale" />
        <div className="fx-spot-layer absolute inset-0" style={vars({ "--fx-r": "clamp(9rem,21vw,21rem)" })} aria-hidden>
          <Photo photo={p.hero} alt="" sizes="100vw" frameClassName="absolute inset-0" className="brightness-110 saturate-[1.15]" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0e0d0c]/80 via-transparent to-[#0e0d0c]" />
        <div className="pointer-events-none relative mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 pt-28 pb-10 md:px-12 md:pt-32">
          <div className="flex justify-between font-manrope text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase">
            <p>Vol. XII<br />A/W 2026</p>
            <p className="text-right">Est. 2011<br />New Delhi</p>
          </div>
          <div>
            <h1 className="font-bodoni text-[clamp(4rem,17.5vw,17.5rem)] leading-[0.78] tracking-[-0.045em]">
              <SplitWords text="Being" className="block" />
              <SplitWords text="seen." delay={0.2} className="block text-right" wordClassName="italic text-[#c9a86a]" />
            </h1>
            <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#f4efe6]/25 pt-6 md:flex-row md:items-end">
              <p className="max-w-md font-manrope text-sm leading-relaxed text-[#f4efe6]/80">
                A members-style hair house in Khan Market. Cut, colour and bridal artistry by a team trained in London,
                Milan and Mumbai — by appointment only.
              </p>
              <a href="#reserve" className="group pointer-events-auto inline-flex items-center gap-4 font-manrope text-xs tracking-[0.3em] uppercase">
                Request an appointment
                <span className="grid size-12 place-items-center rounded-full border border-[#c9a86a] text-[#c9a86a] transition group-hover:rotate-45 group-hover:bg-[#c9a86a] group-hover:text-[#0e0d0c]">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </a>
            </div>
          </div>
        </div>
      </Spotlight>
    </section>
  );
}

function Atelier() {
  return (
    <section id="atelier" className="bg-[#f4efe6] py-24 text-[#0e0d0c] md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 md:grid-cols-12 md:px-12">
        <Reveal className="md:col-span-5" variant="clip">
          <Photo photo={p.tall} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[3/4]" />
          <p className="mt-3 font-manrope text-[11px] tracking-[0.25em] text-[#0e0d0c]/60 uppercase">Plate 01 — The colour bar</p>
        </Reveal>
        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="mb-8 font-manrope text-[11px] tracking-[0.35em] text-[#9b7b4a] uppercase">The Atelier</p>
            <h2 className="font-bodoni text-5xl leading-[0.95] md:text-7xl">
              Hair as <em>portraiture.</em>
            </h2>
            <p className="mt-10 font-manrope text-lg leading-relaxed text-[#0e0d0c]/80 first-letter:float-left first-letter:mr-3 first-letter:font-bodoni first-letter:text-7xl first-letter:leading-[0.8]">
              Every appointment begins with a conversation about light, bone structure and the way you live. Our
              artists cut for movement rather than the mirror, and colour for skin tone rather than trends.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-12 grid grid-cols-3 gap-6 border-t border-[#0e0d0c]/15 pt-8">
            {[
              ["15", "Years in Delhi"],
              ["9", "Senior artists"],
              ["4.9", "Google rating"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-bodoni text-4xl md:text-5xl">{n}</p>
                <p className="mt-1 font-manrope text-xs text-[#0e0d0c]/60">{l}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="bg-[#0e0d0c] py-24 text-[#f4efe6] md:py-32">
      <Reveal className="mx-auto mb-14 flex max-w-[1440px] items-end justify-between gap-6 px-6 md:px-12">
        <h2 className="font-bodoni text-6xl leading-none md:text-8xl">
          The <em className="text-[#c9a86a]">Menu</em>
        </h2>
        <p className="hidden max-w-xs font-manrope text-sm text-[#f4efe6]/60 md:block">
          Prices are a guide; your artist will confirm after consultation.
        </p>
      </Reveal>
      <ul className="fx-panels flex-col gap-2 px-2 md:h-[78vh] md:min-h-[560px] md:flex-row">
        {services.map((s) => (
          <li key={s.no} className="group relative min-h-[340px] overflow-hidden md:min-h-0">
            <Photo
              photo={s.photo}
              sizes="(min-width:768px) 55vw, 100vw"
              frameClassName="absolute inset-0"
              className="transition duration-1000 md:grayscale md:group-hover:grayscale-0 md:group-first:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c] via-[#0e0d0c]/25 to-transparent" />
            <span className="absolute top-6 left-6 font-bodoni text-3xl text-[#c9a86a] italic">{s.no}</span>
            <span className="fx-shut absolute bottom-8 left-1/2 hidden -translate-x-1/2 rotate-180 font-bodoni text-3xl whitespace-nowrap italic [writing-mode:vertical-rl] md:block" aria-hidden>{s.name}</span><Link href={to.service(s.slug)} className="fx-open absolute inset-0 flex flex-col justify-end p-6 md:p-8">
              <h3 className="font-bodoni text-3xl leading-[1.02] md:w-[22rem] md:text-5xl">{s.name}</h3>
              <span className="mt-4 block font-manrope text-sm leading-relaxed text-[#f4efe6]/75 md:w-[22rem]">{s.note}</span>
              <span className="mt-5 block font-manrope text-xs tracking-[0.25em] text-[#c9a86a] uppercase md:w-[22rem]">{s.price}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Statement() {
  return (
    <section className="relative h-[80vh] min-h-[520px] overflow-hidden">
      <Parallax offset={90} className="absolute inset-0">
        <Photo photo={p.about} sizes="100vw" frameClassName="h-full w-full" />
      </Parallax>
      <div className="absolute inset-0 bg-[#0e0d0c]/55" />
      <Reveal variant="blur" className="relative mx-auto flex h-full max-w-4xl items-center px-6 text-center">
        <blockquote className="font-bodoni text-4xl leading-tight text-[#f4efe6] italic md:text-6xl">
          “The most beautiful thing a stylist can do is make you look more like yourself.”
          <footer className="mt-8 font-manrope text-xs tracking-[0.35em] text-[#c9a86a] not-italic uppercase">
            Ira Malhotra — Founder & Creative Director
          </footer>
        </blockquote>
      </Reveal>
    </section>
  );
}

export const team = [
  { name: "Ira Malhotra", role: "Creative Director" },
  { name: "Kiara Sethi", role: "Colour Specialist" },
  { name: "Ananya Rao", role: "Bridal Lead" },
];

function Artists() {
  return (
    <section id="artists" className="bg-[#f4efe6] py-24 text-[#0e0d0c] md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal>
          <p className="font-manrope text-[11px] tracking-[0.35em] text-[#9b7b4a] uppercase">Masthead</p>
          <h2 className="mt-4 font-bodoni text-5xl md:text-7xl">The artists</h2>
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.12} className={i === 1 ? "md:mt-24" : ""}>
              <Photo photo={p.team[i]} sizes="(min-width:768px) 30vw, 100vw" frameClassName="aspect-[3/4]" />
              <div className="mt-5 flex items-baseline justify-between border-b border-[#0e0d0c]/20 pb-3">
                <h3 className="font-bodoni text-2xl italic">{m.name}</h3>
                <span className="font-manrope text-[11px] tracking-[0.25em] uppercase">{m.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const h = ["h-[52vh]", "h-[38vh] self-end", "h-[60vh]", "h-[42vh] self-start", "h-[56vh] self-end", "h-[46vh]"];
  return (
    <section id="portfolio" className="fx-rail bg-[#0e0d0c] text-[#f4efe6]">
      <div className="fx-rail-pin py-20 lg:py-0">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 px-6 md:px-12">
          <h2 className="font-bodoni text-5xl md:text-7xl">
            The runway <span className="text-[#c9a86a] italic">’26</span>
          </h2>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-manrope text-xs tracking-[0.2em] uppercase hover:text-[#c9a86a] sm:tracking-[0.3em]">
            <Camera className="size-4" aria-hidden /> @maisonvelour
          </a>
        </div>
        <ul className="fx-rail-track h-[60vh] min-h-[380px] items-center gap-5 px-6 md:gap-10 md:px-12" tabIndex={0} aria-label="Portfolio photographs">
          {p.gallery.map((g, i) => (
            <li key={g.id || i} className={`relative aspect-[3/4] ${h[i]}`}>
              <Photo photo={g} sizes="(min-width:1024px) 34vw, 75vw" frameClassName="h-full w-full" className="transition duration-700 hover:scale-105" />
              <span className="absolute -bottom-3 -left-4 font-bodoni text-6xl text-[#c9a86a] italic md:text-8xl" aria-hidden>{i + 1}</span>
            </li>
          ))}
        </ul>
        <div className="mx-6 mt-10 hidden h-px bg-[#f4efe6]/20 md:mx-12 lg:block" aria-hidden>
          <div className="fx-rail-bar h-px bg-[#c9a86a]" />
        </div>
      </div>
    </section>
  );
}

export function Reserve() {
  return (
    <section id="reserve" className="bg-[#f4efe6] text-[#0e0d0c]">
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
        <Photo photo={p.cta} sizes="(min-width:768px) 50vw, 100vw" frameClassName="min-h-[420px]" />
        <div className="px-6 py-20 md:px-16 md:py-28">
          <p className="font-manrope text-[11px] tracking-[0.35em] text-[#9b7b4a] uppercase">Reservations</p>
          <h2 className="mt-4 font-bodoni text-5xl leading-none md:text-6xl">
            Request your <em>chair.</em>
          </h2>
          <p className="mt-6 max-w-md font-manrope text-sm text-[#0e0d0c]/70">
            Our concierge confirms every request personally within two working hours.
          </p>
          <ContactForm
            className="mt-10 font-manrope"
            fields={[
              { name: "name", label: "Full name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), required: true },
              { name: "date", label: "Preferred date", type: "date", required: true, half: true },
              { name: "time", label: "Preferred time", type: "time", half: true },
            ]}
            inputClassName="border-0 border-b border-[#0e0d0c]/30 py-3 focus:border-[#0e0d0c]"
            labelClassName="text-[11px] tracking-[0.25em] uppercase text-[#0e0d0c]/60"
            buttonClassName="mt-4 bg-[#0e0d0c] px-10 py-4 text-[11px] tracking-[0.35em] text-[#f4efe6] uppercase transition hover:bg-[#c9a86a] hover:text-[#0e0d0c]"
            submitLabel="Request appointment"
            successTitle="Your request is with our concierge."
            successMessage="Expect a call from +91 98110 44120 within two working hours."
          />
        </div>
      </div>
    </section>
  );
}

function Clientele() {
  const notes = [
    { q: "I came in with a photograph and left with a better idea. Nobody has cut my hair like that in a decade.", n: "Ira M.", r: "Client since 2019", c: "md:col-span-9" },
    { q: "The colour consultation alone was worth it. Honest about what my hair could take, and what it couldn't.", n: "Devika S.", r: "Balayage & gloss", c: "md:col-span-8 md:col-start-5 md:text-right" },
    { q: "Quiet, unhurried, exacting. It feels like a fitting at a couture house, not a salon appointment.", n: "Aarav K.", r: "Precision cut", c: "md:col-span-9 md:col-start-2" },
  ];
  return (
    <section id="clientele" className="bg-[#f4efe6] py-24 text-[#0e0d0c] md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-20 flex flex-wrap items-end justify-between gap-6 border-b border-[#0e0d0c]/15 pb-6 font-manrope text-xs tracking-[0.3em] uppercase">
          <h2>In their words</h2>
          <p className="text-[#0e0d0c]/60">4.9 average · 1,240 reviews</p>
        </div>
        <div className="space-y-24 md:grid md:grid-cols-12 md:gap-y-32 md:space-y-0">
          {notes.map((t) => (
            <figure key={t.n} className={t.c}>
              <blockquote className="font-bodoni text-4xl leading-[1.08] tracking-tight md:text-[4.6vw]">
                <span className="fx-ink" style={vars({ "--fx-on": "#0e0d0c", "--fx-off": "#0e0d0c26" })}>{t.q}</span>
              </blockquote>
              <figcaption className="mt-8 font-manrope text-xs tracking-[0.3em] uppercase">
                {t.n} <span className="text-[#9b7b4a]">· {t.r}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const footerLinks = [
  ["The Atelier", to.about],
  ["The Menu", to.services],
  ["Letters", to.faq],
  ["Reservations", to.contact],
];

export function Footer() {
  return (
    <footer className="overflow-hidden bg-[#0e0d0c] pt-20 text-[#f4efe6]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 md:grid-cols-4 md:px-12">
        <div>
          <p className="font-manrope text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase">Visit</p>
          <p className="mt-4 flex gap-2 font-manrope text-sm text-[#f4efe6]/75">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> 24, Middle Lane, Khan Market, New Delhi 110003
          </p>
        </div>
        <div>
          <p className="font-manrope text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase">Hours</p>
          <p className="mt-4 font-manrope text-sm text-[#f4efe6]/75">Tue – Sun · 10:00 – 20:00<br />Mondays closed</p>
        </div>
        <div>
          <p className="font-manrope text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase">Concierge</p>
          <a href="tel:+919811044120" className="mt-4 flex items-center gap-2 font-manrope text-sm text-[#f4efe6]/75 hover:text-[#c9a86a]">
            <Phone className="size-4" aria-hidden /> +91 98110 44120
          </a>
          <a href="mailto:concierge@maisonvelour.in" className="mt-2 block font-manrope text-sm text-[#f4efe6]/75 hover:text-[#c9a86a]">
            concierge@maisonvelour.in
          </a>
        </div>
        <nav aria-label="Footer" className="md:text-right">
          <p className="font-manrope text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase">The house</p>
          <ul className="mt-4 space-y-2 font-manrope text-sm text-[#f4efe6]/75">
            {footerLinks.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="hover:text-[#c9a86a]">{l}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p aria-hidden className="mt-16 text-center font-bodoni text-[17vw] leading-[0.8] tracking-[-0.04em] whitespace-nowrap text-[#f4efe6]/90">
        Maison <span className="italic text-[#c9a86a]">Velour</span>
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-[#f4efe6]/10 py-6 font-manrope text-[11px] tracking-[0.25em] text-[#f4efe6]/60 uppercase">
        <p>© 2026 Maison Velour Hair House</p>
        <Link href={to.privacy} className="hover:text-[#c9a86a]">Privacy</Link>
        <Link href={to.terms} className="hover:text-[#c9a86a]">Terms</Link>
      </div>
    </footer>
  );
}

export default function BeautySalon01() {
  return (
    <div className="bg-[#0e0d0c] font-manrope">
      <Header />
      <main>
        <Hero />
        <Atelier />
        <Menu />
        <Statement />
        <Artists />
        <Portfolio />
        <Clientele />
        <Reserve />
      </main>
      <Footer />
    </div>
  );
}
