import Link from "next/link";
import { Heart, Phone, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* Aurelia Bridal Atelier — "Bridal Romance": layered portrait collages in champagne. */

export const p = getPhotos("beauty-salon-04");
export const to = sitePaths("beauty-salon-04");

export const info: SiteInfo = {
  business: "Aurelia Bridal Atelier",
  legalName: "Aurelia Bridal Atelier LLP",
  industry: "beauty-salons",
  address: "C-Scheme, Prithviraj Road, Jaipur 302001",
  city: "Jaipur",
  phone: "+91 98290 12345",
  email: "hello@aureliabridal.in",
  hours: [["Monday – Saturday", "11:00 – 19:00, by appointment"], ["Sunday", "Reserved for weddings"]],
  updated: "1 December 2026",
  deposit: "Bridal dates are reserved with a non-refundable retainer of 30% of the package price once you accept your quote. The balance is due a week before the first function.",
};

export const links = [
  { label: "Our Story", href: to.about, key: "about" },
  { label: "Packages", href: to.services, key: "services" },
  { label: "Questions", href: to.faq, key: "faq" },
];

export const packages = [
  { slug: "engagement-roka", name: "Engagement & Roka", price: "₹18,000", items: ["HD makeup & hair", "Draping assistance", "Touch-up kit"], featured: false },
  { slug: "wedding-day", name: "The Wedding Day", price: "₹45,000", items: ["Two trials at the atelier", "Airbrush makeup & bridal hair", "Dupatta & jewellery setting", "Artist on-site for 6 hours"], featured: true },
  { slug: "full-trousseau", name: "Full Trousseau", price: "₹1,20,000", items: ["Mehendi, sangeet, wedding & reception", "Family makeup for 4", "Pre-bridal skin programme"], featured: false },
];

const journey = [
  { t: "The consultation", d: "Over chai at the atelier we talk about your outfits, venues, skin and the feeling you want to carry through the day.", photo: p.s.skin },
  { t: "The trial", d: "Two full trials, photographed in daylight and flash, so there are no surprises on the morning itself.", photo: p.s.bridal },
  { t: "The morning", d: "Your artist arrives three hours early with a calm, quiet kit — and a playlist if you'd like one.", photo: p.s.hair },
  { t: "The reception", d: "A fresh look for the evening: softer eyes, a new hairstyle and long-wear lips that survive the dance floor.", photo: p.s.color },
];

export function Header({ current = "home" }: { current?: PageKey }) {
  const active = (k: string) => (k === current ? "text-[#b88a6a]" : "");
  return (
    <header className="relative z-30 bg-[#f7efe7] text-[#3a2a22]">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-8 pb-5">
        <div className="flex w-full items-center justify-between md:justify-center">
          <Link href={to.home} className="text-center">
            <span className="block font-cormorant text-4xl tracking-[0.12em] italic md:text-5xl">Aurelia</span>
            <span className="block font-montserrat text-[10px] tracking-[0.5em] text-[#b88a6a] uppercase">Bridal Atelier · Jaipur</span>
          </Link>
          <MobileMenu
            links={[{ label: "Home", href: to.home, key: "home" }, ...links, { label: "Enquire", href: to.contact, key: "contact" }].map((l) => ({ ...l, current: l.key === current }))}
            variant="sheet"
            buttonClassName="text-[#3a2a22]"
            panelClassName="bg-[#f7efe7] text-[#3a2a22] text-center"
            linkClassName="font-cormorant text-3xl italic"
          />
        </div>
        <div className="mt-5 hidden w-full items-center gap-6 md:flex">
          <span className="h-px flex-1 bg-[#b88a6a]/40" />
          <nav aria-label="Primary" className="flex gap-10 font-montserrat text-[11px] tracking-[0.3em] uppercase">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={l.key === current ? "page" : undefined} className={`transition hover:text-[#b88a6a] ${active(l.key)}`}>
                {l.label}
              </Link>
            ))}
            <Link href={to.contact} aria-current={current === "contact" ? "page" : undefined} className="rounded-full border border-[#b88a6a] px-4 py-1.5 text-[#b88a6a] transition hover:bg-[#b88a6a] hover:text-white">
              Enquire
            </Link>
          </nav>
          <span className="h-px flex-1 bg-[#b88a6a]/40" />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#f7efe7] text-[#3a2a22]">
      {/* Nested jharokha arches: walk through the palace doorway to the bride. */}
      <div className="relative mx-auto flex h-[min(120vw,46rem)] max-w-6xl items-end justify-center">
        {[
          ["inset-x-0 top-6 bg-[#f1dfd2]", "18px"],
          ["inset-x-[9%] top-16 bg-[#e6c6b2]", "34px"],
          ["inset-x-[18%] top-28 bg-[#c98f74]", "50px"],
        ].map(([c, y]) => (
          <div key={c} className={`fx-rise absolute bottom-0 rounded-t-[999px] ${c}`} style={vars({ "--fx-y": y })} aria-hidden>
            <div className="absolute inset-3 rounded-t-[999px] border border-white/50 md:inset-4" />
          </div>
        ))}
        <Reveal variant="scale" className="absolute inset-x-[27%] top-40 bottom-0 z-10">
          <Photo photo={p.hero} priority sizes="(min-width:1152px) 520px, 50vw" frameClassName="h-full rounded-t-[999px] ring-8 ring-[#f7efe7]" />
        </Reveal>
        {/* marigold strings */}
        {["left-[3%] h-[58%]", "left-[12.5%] h-[42%]", "right-[12.5%] h-[42%]", "right-[3%] h-[58%]"].map((c, i) => (
          <div key={c} className={`fx-sway absolute top-0 z-20 w-4 md:w-6 ${c}`} style={vars({ "--fx-t": `${4 + i}s`, "--fx-deg": "2.5deg" })} aria-hidden>
            <div className="h-full bg-[radial-gradient(circle,#e8912d_0_38%,#c96a12_40%_56%,transparent_58%)] bg-[length:100%_1.05rem] md:bg-[length:100%_1.55rem]" />
          </div>
        ))}
        <div className="absolute bottom-8 left-4 z-20 w-[22%] md:left-0">
          <Reveal variant="rotate" delay={0.3}>
            <Photo photo={p.team[0]} sizes="22vw" frameClassName="aspect-[3/4] rounded-t-full border-4 border-[#f7efe7] shadow-2xl" />
          </Reveal>
        </div>
        <div className="absolute right-4 bottom-2 z-20 w-[22%] md:right-0">
          <Reveal variant="rotate" delay={0.45}>
            <Photo photo={p.tall} sizes="22vw" frameClassName="aspect-[3/4] rounded-t-full border-4 border-[#f7efe7] shadow-2xl" />
          </Reveal>
        </div>
      </div>
      <div className="relative z-20 bg-[#3a2a22] px-6 py-16 text-center text-[#f7efe7] md:py-20">
        <h1 className="font-cormorant text-[clamp(2.7rem,8vw,7.5rem)] leading-[0.92] font-light">
          <SplitWords text="For the bride who wants" className="block" />
          <SplitWords text="to look like herself." className="block text-[#e0b195] italic" delay={0.3} />
        </h1>
        <p className="mx-auto mt-6 max-w-xl font-montserrat text-sm leading-relaxed text-[#f7efe7]/75">
          Luminous, skin-first bridal artistry for weddings across Rajasthan and destination celebrations in Udaipur,
          Goa and beyond. Limited to 40 brides a season.
        </p>
        <a href="#enquire" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e0b195] px-8 py-4 font-montserrat text-[11px] tracking-[0.3em] text-[#3a2a22] uppercase transition hover:bg-white">
          <Heart className="size-4" aria-hidden /> Check your date
        </a>
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section id="packages" className="bg-white py-24 text-[#3a2a22]">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 text-center">
          <Sparkles className="mx-auto size-6 text-[#b88a6a]" aria-hidden />
          <h2 className="mt-4 font-cormorant text-5xl font-light md:text-6xl">Bridal packages</h2>
          <p className="mt-3 font-montserrat text-sm text-[#3a2a22]/60">Travel within Jaipur included. Destination fees on request.</p>
        </Reveal>
        <div className="grid items-center gap-6 md:grid-cols-3">
          {packages.map((pk, i) => (
            <Reveal key={pk.name} delay={i * 0.1}>
              <div
                className={
                  pk.featured
                    ? "rounded-t-[999px] bg-[#3a2a22] px-8 pt-20 pb-10 text-center text-[#f7efe7] md:pb-14"
                    : "rounded-t-[999px] border border-[#b88a6a]/40 px-8 pt-16 pb-10 text-center"
                }
              >
                <p className="font-montserrat text-[10px] tracking-[0.35em] text-[#b88a6a] uppercase">{pk.featured ? "Most loved" : "Package"}</p>
                <h3 className="mt-3 font-cormorant text-3xl italic">{pk.name}</h3>
                <p className="mt-4 font-cormorant text-5xl">{pk.price}</p>
                <ul className="mt-6 space-y-2 font-montserrat text-sm opacity-80">
                  {pk.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <Link
                  href={to.service(pk.slug)}
                  className={`mt-8 inline-block rounded-full px-6 py-3 font-montserrat text-[10px] tracking-[0.3em] uppercase ${pk.featured ? "bg-[#b88a6a] text-white" : "border border-[#3a2a22]/30"}`}
                >
                  See the package
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="relative overflow-clip bg-[#f7efe7] py-24 text-[#3a2a22] md:py-32">
      <div className="relative mx-auto max-w-5xl px-6">
        <h2 className="mb-16 text-center font-cormorant text-5xl font-light md:text-7xl">
          One red thread, <em>four moments</em>
        </h2>
        {/* the mauli thread winds from one moment to the next as you scroll */}
        <svg viewBox="0 0 100 400" preserveAspectRatio="none" className="absolute inset-x-6 top-40 bottom-10 hidden h-[calc(100%-12rem)] w-[calc(100%-3rem)] md:block" fill="none" aria-hidden>
          <path className="fx-draw" style={{ animationRange: "entry 20% exit 20%" }} pathLength={1} d="M22 0C90 30 92 70 74 100S6 150 24 200 94 250 76 300 40 370 50 400" stroke="#c0392b" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="relative space-y-16 md:space-y-6">
          {journey.map((j, i) => (
            <li key={j.t} className={`grid items-center gap-8 md:grid-cols-2 md:gap-20 ${i % 2 ? "md:text-right" : ""}`}>
              <Reveal variant={i % 2 ? "right" : "left"} className={i % 2 ? "md:order-2" : ""}>
                <Photo photo={j.photo} sizes="(min-width:768px) 40vw, 100vw" frameClassName={`aspect-[4/5] border-8 border-[#f7efe7] shadow-xl ${i % 2 ? "rounded-[50%] rotate-2" : "rounded-t-[999px] -rotate-2"}`} />
              </Reveal>
              <Reveal variant="fade" delay={0.15} className={`rounded-3xl bg-[#f7efe7]/90 p-4 ${i % 2 ? "md:order-1" : ""}`}>
                <span className="font-cormorant text-8xl leading-none text-[#c0392b]/80 italic">{i + 1}</span>
                <h3 className="mt-2 font-cormorant text-4xl">{j.t}</h3>
                <p className="mt-3 font-montserrat text-sm leading-relaxed text-[#3a2a22]/75">{j.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Brides() {
  return (
    <section id="brides" className="bg-white py-24 text-[#3a2a22]">
      <div className="mx-auto mb-10 flex max-w-6xl items-end justify-between px-6">
        <h2 className="font-cormorant text-5xl font-light">Our brides</h2>
        <p className="font-montserrat text-xs tracking-[0.25em] text-[#b88a6a] uppercase">Swipe →</p>
      </div>
      <div className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 md:px-[max(1.5rem,calc((100vw_-_72rem)/2_+_1.5rem))]">
        {[...p.gallery, ...p.team.slice(1)].map((g, i) => (
          <figure key={g.id || i} className="w-[70vw] shrink-0 snap-center md:w-[300px]">
            <Photo photo={g} sizes="300px" frameClassName="aspect-[3/4] rounded-[1.5rem]" />
            <figcaption className="mt-3 font-cormorant text-lg italic">{["Priya · Udaipur", "Nandini · Jaipur", "Aisha · Goa", "Kavya · Jodhpur", "Simran · Delhi", "Tara · Pushkar", "Meher · Jaisalmer", "Ira · Alibaug"][i]}</figcaption>
          </figure>
        ))}
      </div>
      <Reveal variant="blur" className="mx-auto mt-16 max-w-3xl px-6 text-center">
        <blockquote className="font-cormorant text-3xl leading-snug italic md:text-4xl">
          “I cried twice during my pheras and my makeup didn&apos;t move. My mother still talks about how calm the
          morning felt.”
        </blockquote>
        <p className="mt-5 font-montserrat text-xs tracking-[0.3em] text-[#b88a6a] uppercase">Nandini Rathore — February 2026</p>
      </Reveal>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7efe7] py-24 text-[#3a2a22]">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="mb-10 text-center font-cormorant text-5xl font-light">Questions brides ask</h2>
        <Accordion
          items={[
            { title: "How early should I book?", content: "Most brides book 6–9 months ahead. Winter dates in November–February fill first, so enquire as soon as your date is fixed." },
            { title: "Do you travel for destination weddings?", content: "Yes — we travel across India and to the Middle East. Travel and stay are billed at cost with a flat destination fee." },
            { title: "Which products do you use?", content: "A curated professional kit of long-wear, skin-friendly products, tested on your skin and chosen at the trial." },
            { title: "Can you do my family's makeup too?", content: "Our Full Trousseau package includes four family members. Additional guests can be added at ₹6,500 each." },
          ]}
          itemClassName="border-b border-[#b88a6a]/40"
          buttonClassName="py-6 font-cormorant text-2xl"
          panelClassName="pb-6 font-montserrat text-sm leading-relaxed text-[#3a2a22]/70"
        />
      </div>
    </section>
  );
}

function Enquire() {
  return (
    <section id="enquire" className="bg-white py-24 text-[#3a2a22]">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-cormorant text-5xl font-light md:text-6xl">
          Tell us about <em className="text-[#b88a6a]">your day</em>
        </h2>
        <p className="mt-3 font-montserrat text-sm text-[#3a2a22]/60">We reply personally within 24 hours, with availability and a tailored quote.</p>
        <ContactForm
          className="mt-12 text-left font-montserrat"
          fields={[
            { name: "name", label: "Bride's name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "date", label: "Wedding date", type: "date", required: true, half: true },
            { name: "city", label: "Wedding city / venue", type: "text", half: true },
            { name: "package", label: "Package", type: "select", options: packages.map((pk) => pk.name), half: true },
            { name: "message", label: "Your events & vision", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-[10px] tracking-[0.3em] uppercase text-[#b88a6a]"
          inputClassName="border-0 border-b border-[#3a2a22]/20 py-3 font-cormorant text-xl focus:border-[#b88a6a]"
          buttonClassName="mx-auto mt-6 flex rounded-full bg-[#3a2a22] px-10 py-4 text-[11px] tracking-[0.3em] text-[#f7efe7] uppercase hover:bg-[#b88a6a]"
          submitLabel="Send my enquiry"
          successTitle="Thank you, we can't wait to meet you."
          successMessage="Ananya from our team will reach out within 24 hours with availability for your date."
        />
      </div>
    </section>
  );
}

function Countdown() {
  const plan = [
    ["9–6 months", "Enquire & reserve", "Share your date and functions. We hold the day with a 30% retainer."],
    ["3 months", "Trial session", "A full trial for the main look, photographed in daylight and flash."],
    ["4 weeks", "Skin prep", "A tailored skincare plan and one hydrating facial to settle the skin."],
    ["The day", "Getting ready", "We arrive three hours before the first photo, kit and touch-up artist in tow."],
  ];
  return (
    <section id="calendar" className="bg-white py-24 text-[#3a2a22]">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <p className="font-montserrat text-xs tracking-[0.35em] text-[#b88a6a] uppercase">Your bridal calendar</p>
          <h2 className="mt-4 font-cormorant text-5xl font-light md:text-6xl">From “yes” to the aisle</h2>
        </Reveal>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4">
          <span className="absolute top-3 right-[12%] left-[12%] hidden h-px bg-[#e8cdb5] md:block" aria-hidden />
          {plan.map(([when, t, d], i) => (
            <Reveal as="li" key={when} delay={i * 0.1} className="relative text-center">
              <span className="relative mx-auto block size-6 rounded-full border-4 border-white bg-[#b88a6a] shadow" />
              <p className="mt-5 font-montserrat text-xs tracking-[0.25em] text-[#b88a6a] uppercase">{when}</p>
              <h3 className="mt-2 font-cormorant text-3xl">{t}</h3>
              <p className="mt-2 font-montserrat text-sm text-[#3a2a22]/70">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden text-[#f7efe7]">
      <Parallax offset={60} className="absolute inset-0">
        <Photo photo={p.cta} sizes="100vw" frameClassName="h-full w-full" />
      </Parallax>
      <div className="absolute inset-0 bg-[#3a2a22]/75" />
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="font-cormorant text-5xl italic md:text-7xl">Aurelia</p>
        <p className="mt-2 font-montserrat text-[10px] tracking-[0.5em] text-[#e8cdb5] uppercase">Bridal Atelier</p>
        <div className="mt-12 grid gap-8 font-montserrat text-sm md:grid-cols-3">
          <p>
            C-Scheme, Prithviraj Road
            <br />
            Jaipur 302001
          </p>
          <p>
            By appointment
            <br />
            Mon – Sat, 11am – 7pm
          </p>
          <p>
            <a href="tel:+919829012345" className="inline-flex items-center gap-2 hover:text-[#e8cdb5]">
              <Phone className="size-4" aria-hidden /> +91 98290 12345
            </a>
            <br />
            <a href="mailto:hello@aureliabridal.in" className="hover:text-[#e8cdb5]">
              hello@aureliabridal.in
            </a>
          </p>
        </div>
        <nav aria-label="Footer" className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 font-montserrat text-[11px] tracking-[0.3em] uppercase">
          {[{ label: "Home", href: to.home }, ...links, { label: "Enquire", href: to.contact }].map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#e8cdb5]">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 font-montserrat text-[10px] tracking-[0.3em] text-[#f7efe7]/70 uppercase">
          <span>© 2026 Aurelia Bridal Atelier</span>
          <Link href={to.privacy} className="hover:text-[#e8cdb5]">Privacy</Link>
          <Link href={to.terms} className="hover:text-[#e8cdb5]">Terms</Link>
        </p>
      </div>
    </footer>
  );
}

export default function BeautySalon04() {
  return (
    <div className="bg-[#f7efe7]">
      <Header />
      <main>
        <Hero />
        <Packages />
        <Journey />
        <Brides />
        <Countdown />
        <Faq />
        <Enquire />
      </main>
      <Footer />
    </div>
  );
}
