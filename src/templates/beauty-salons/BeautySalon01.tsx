import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { getPhotos } from "@/lib/images";
/* Maison Velour — a realistic hair and beauty salon landing page: real photos, a priced service menu with durations,
   the team by name, hours, address, WhatsApp and phone in plain view. Cormorant Garamond + DM Sans, ivory and bronze. */

const p = getPhotos("beauty-salon-01");
const links = [
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];
const phone = "+91 98110 44120";
const tel = "tel:+919811044120";
const wa = "https://wa.me/919811044120";
const address = "24, Middle Lane, Khan Market, New Delhi 110003";
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Maison Velour, ${address}`)}`;

const services = [
  { name: "Signature Cut & Finish", note: "Consultation, precision cut, wash and blow-dry", time: "75 min", price: "₹3,800", photo: p.s.hair },
  { name: "Colour & Balayage", note: "Hand-painted balayage, gloss and bond repair", time: "3 – 4 hrs", price: "from ₹9,500", photo: p.s.color },
  { name: "Bridal & Occasion", note: "Trial, hair and HD makeup on the day", time: "Trial + day", price: "from ₹24,000", photo: p.s.bridal },
  { name: "Facials", note: "Oxygen facial and lymphatic massage", time: "60 – 90 min", price: "₹5,200", photo: p.s.skin },
];
const extras: [string, string, string][] = [
  ["Gloss refresh", "45 min", "₹2,400"],
  ["Blow-dry", "45 min", "₹1,600"],
  ["Scalp treatment", "30 min", "₹1,800"],
  ["Bond repair treatment", "30 min", "₹2,200"],
  ["Fringe & neckline trim", "15 min", "₹600"],
  ["Brow shaping & tint", "30 min", "₹1,400"],
];
const team = [
  { name: "Ira Malhotra", role: "Founder & creative director", photo: p.team[0] },
  { name: "Kiara Sethi", role: "Colour specialist", photo: p.team[1] },
  { name: "Ananya Rao", role: "Bridal hair & makeup", photo: p.team[2] },
];
const reviews = [
  { q: "I came in with a photograph and left with a better idea. Nobody has cut my hair like that in years.", n: "Meher J." },
  { q: "The colour consultation alone was worth it. Honest about what my hair could take, and what it couldn't.", n: "Devika S." },
  { q: "Ananya did my trial and my wedding morning. Not one pin moved through three ceremonies.", n: "Simran B." },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#fffdf9]/95 font-dm-sans backdrop-blur">
      <div className="hidden border-b border-[#2e2722]/10 text-[13px] text-[#2e2722]/70 md:block">
        <div className="mx-auto flex max-w-6xl justify-between px-8 py-2">
          <span>Tue – Sun, 10 am – 8 pm · Khan Market, New Delhi</span>
          <span className="flex gap-5"><a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-[#2e2722]">WhatsApp</a><a href={tel} className="hover:text-[#2e2722]">{phone}</a></span>
        </div>
      </div>
      <div className="border-b border-[#2e2722]/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <a href="#top" className="font-cormorant text-[30px] leading-none font-semibold text-[#2e2722]">Maison Velour</a>
          <nav aria-label="Primary" className="hidden items-center gap-8 text-[15px] text-[#2e2722]/80 md:flex">
            {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#2e2722]">{l.label}</a>)}
            <a href="#book" className="rounded-full bg-[#2e2722] px-5 py-2.5 font-medium text-white hover:bg-[#8a6a43]">Book now</a>
          </nav>
          <MobileMenu
            links={[...links, { label: "Book now", href: "#book" }]}
            variant="dropdown"
            buttonClassName="text-[#2e2722]"
            panelClassName="bg-[#fffdf9] text-[#2e2722] border-t border-[#2e2722]/10"
            linkClassName="font-cormorant text-3xl"
            footer={<a href={wa} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-[#2e2722] py-3 text-center font-medium text-white">WhatsApp us</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#2e2722] font-dm-sans text-white">
      <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0 -z-10" className="object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#2e2722]/85 via-[#2e2722]/40 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-36">
        <p className="text-[15px] text-white/80">Hair & beauty salon · Khan Market, New Delhi</p>
        <h1 className="mt-3 max-w-xl font-cormorant text-[clamp(2.8rem,6vw,4.8rem)] leading-[1.02] font-semibold">Beautiful hair, honest advice.</h1>
        <p className="mt-5 max-w-md text-lg text-white/85">Cuts, colour, bridal and facials since 2011. Every appointment begins with a consultation, and one artist looks after you start to finish.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#book" className="rounded-full bg-white px-6 py-3.5 font-medium text-[#2e2722] hover:bg-[#f3ebe0]">Book an appointment</a>
          <a href="#services" className="rounded-full border border-white/50 px-6 py-3.5 font-medium hover:bg-white/10">Services & prices</a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-[#fffdf9] px-5 py-20 font-dm-sans md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-cormorant text-4xl font-semibold text-[#2e2722] md:text-5xl">Services & prices</h2>
        <p className="mt-2 text-[#2e2722]/65">Prices include GST. Colour is priced by hair length and confirmed at your consultation.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.name} className="overflow-hidden rounded-xl bg-white shadow-[0_1px_3px_rgb(0_0_0/0.07)]">
              <Photo photo={s.photo} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" frameClassName="aspect-[4/3]" />
              <div className="p-5">
                <h3 className="text-lg font-semibold text-[#2e2722]">{s.name}</h3>
                <p className="mt-1 text-sm text-[#2e2722]/65">{s.note}</p>
                <p className="mt-4 flex justify-between border-t border-[#2e2722]/10 pt-3 text-sm"><span className="font-semibold text-[#2e2722]">{s.price}</span><span className="text-[#2e2722]/55">{s.time}</span></p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-xl border border-[#2e2722]/10 bg-white p-6 md:p-8">
          <h3 className="font-cormorant text-2xl font-semibold text-[#2e2722]">Quick services & add-ons</h3>
          <ul className="mt-4 grid gap-x-12 md:grid-cols-2">
            {extras.map(([n, t, pr]) => <li key={n} className="flex items-baseline gap-3 border-b border-dashed border-[#2e2722]/15 py-3"><span className="flex-1 text-[#2e2722]">{n} <span className="text-sm text-[#2e2722]/50">· {t}</span></span><span className="font-semibold text-[#2e2722]">{pr}</span></li>)}
          </ul>
          <p className="mt-4 text-sm text-[#2e2722]/60">Colour services need a patch test 48 hours before. It takes five minutes and is free.</p>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="bg-[#f3ebe0] px-5 py-20 font-dm-sans md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-cormorant text-4xl font-semibold text-[#2e2722] md:text-5xl">A small salon on Middle Lane</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#2e2722]/80">
            <p>Ira Malhotra opened Maison Velour in 2011 with two chairs. There are nine of us now, with a colour bar, a bridal room and a quiet room for facials.</p>
            <p>We take one guest per artist and we never rush. If a treatment isn&apos;t right for your hair, we&apos;ll tell you.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Photo photo={p.about} sizes="(min-width:768px) 25vw, 50vw" frameClassName="aspect-[3/4] rounded-xl" />
          <Photo photo={p.tall} sizes="(min-width:768px) 25vw, 50vw" frameClassName="mt-10 aspect-[3/4] rounded-xl" />
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" className="scroll-mt-24 bg-[#fffdf9] px-5 py-20 font-dm-sans md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-cormorant text-4xl font-semibold text-[#2e2722] md:text-5xl">Meet the team</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {team.map((t) => (
            <figure key={t.name} className="text-center">
              <Photo photo={t.photo} sizes="(min-width:640px) 30vw, 100vw" frameClassName="mx-auto aspect-square max-w-[280px] rounded-full" />
              <figcaption className="mt-4"><span className="block text-lg font-semibold text-[#2e2722]">{t.name}</span><span className="text-[#2e2722]/60">{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="bg-[#fffdf9] px-5 pb-20 font-dm-sans md:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4">
        {[p.gallery[3], p.gallery[2], p.gallery[0], p.s.nails].map((g) => <Photo key={g.src} photo={g} sizes="(min-width:768px) 25vw, 50vw" frameClassName="aspect-square rounded-xl" />)}
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-[#2e2722] px-5 py-20 font-dm-sans text-white md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-cormorant text-4xl font-semibold md:text-5xl">What our clients say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.n} className="rounded-xl bg-white/[0.06] p-6">
              <p aria-hidden className="text-[#d6b37a]">★★★★★</p>
              <blockquote className="mt-3 leading-relaxed text-white/85">&ldquo;{r.q}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">{r.n}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-[#fffdf9] px-5 py-20 font-dm-sans md:px-8">
      <div id="book" className="mx-auto grid max-w-6xl scroll-mt-24 gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-cormorant text-4xl font-semibold text-[#2e2722] md:text-5xl">Book or get in touch</h2>
          <p className="mt-3 text-[#2e2722]/70">Send a request and we&apos;ll confirm by phone or WhatsApp, usually within a few hours.</p>
          <ul className="mt-8 space-y-5 text-[#2e2722]">
            <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-[#8a6a43]" aria-hidden /><span><b className="font-semibold">Tuesday – Sunday</b>, 10 am – 8 pm<br /><span className="text-[#2e2722]/60">Closed Mondays</span></span></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-[#8a6a43]" aria-hidden /><span>{address}<br /><span className="text-[#2e2722]/60">First floor, no lift</span><br /><a href={maps} target="_blank" rel="noopener noreferrer" className="font-medium text-[#8a6a43] underline underline-offset-4">Get directions</a></span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-[#8a6a43]" aria-hidden /><a href={tel} className="hover:underline">{phone}</a></li>
            <li className="flex gap-3"><MessageCircle className="mt-0.5 size-5 shrink-0 text-[#8a6a43]" aria-hidden /><a href={wa} target="_blank" rel="noopener noreferrer" className="hover:underline">Message us on WhatsApp</a></li>
          </ul>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-[0_1px_3px_rgb(0_0_0/0.08)] md:p-8">
          <ContactForm
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Mobile number", type: "tel", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: [...services.map((s) => s.name), "Quick service / add-on", "Not sure yet"], required: true, half: true },
              { name: "artist", label: "Preferred artist", type: "select", options: ["No preference", ...team.map((t) => t.name)], half: true },
              { name: "date", label: "Preferred date", type: "date", required: true, half: true },
              { name: "time", label: "Preferred time", type: "select", options: ["Morning", "Afternoon", "Evening"], half: true },
              { name: "notes", label: "Anything we should know? (optional)", type: "textarea", rows: 3 },
            ]}
            labelClassName="text-sm font-medium text-[#2e2722]"
            inputClassName="rounded-lg border border-[#2e2722]/20 bg-white px-3 py-2.5 text-[#2e2722] focus:border-[#8a6a43]"
            buttonClassName="w-full rounded-full bg-[#2e2722] py-3.5 font-medium text-white hover:bg-[#8a6a43]"
            submitLabel="Request appointment"
            successTitle="Thank you!"
            successMessage="We'll call or WhatsApp you shortly to confirm."
            successClassName="text-[#2e2722]"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#2e2722]/10 bg-[#f3ebe0] px-5 py-10 font-dm-sans text-sm text-[#2e2722]/70 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row md:items-center">
        <p><span className="font-cormorant text-2xl font-semibold text-[#2e2722]">Maison Velour</span><br />{address}</p>
        <p>Tue – Sun, 10 am – 8 pm · <a href={tel} className="text-[#2e2722] hover:underline">{phone}</a></p>
        <p>© 2026 Velour Hair House LLP</p>
      </div>
    </footer>
  );
}

export default function BeautySalon01() {
  return (
    <div className="bg-[#fffdf9]">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Team />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
