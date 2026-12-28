import Link from "next/link";
import { Droplets, Leaf, Sprout, Star, Sun } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* Bloom & Bare — "Soft Botanical": arches, sage & blush, a floating pill nav. */

export const p = getPhotos("beauty-salon-02");
export const to = sitePaths("beauty-salon-02");

export const info: SiteInfo = {
  business: "Bloom & Bare",
  legalName: "Bloom & Bare Studio LLP",
  industry: "beauty-salons",
  address: "12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
  city: "Bengaluru",
  phone: "+91 80 4123 7788",
  email: "hello@bloomandbare.in",
  hours: [["Wednesday – Monday", "10:00 – 19:00"], ["Tuesday", "Closed"]],
  updated: "1 December 2026",
  deposit: "We don't take deposits for rituals. Couples rituals are confirmed by phone.",
};

export const links = [
  { label: "Our story", href: to.about, key: "about" },
  { label: "Rituals", href: to.services, key: "services" },
  { label: "Questions", href: to.faq, key: "faq" },
  { label: "Visit", href: to.contact, key: "contact" },
];

export const rituals = [
  { slug: "botanical-cut", name: "Botanical Cut", desc: "A slow, dry-cut ritual that follows your natural fall.", price: "₹2,200", photo: p.s.hair },
  { slug: "plant-gloss-colour", name: "Plant Gloss Colour", desc: "Ammonia-free tints and herbal glosses for soft, lived-in tone.", price: "₹4,800", photo: p.s.color },
  { slug: "clean-facial", name: "Clean Facial", desc: "Cold-pressed oils, gua sha and a hydrating clay mask.", price: "₹3,400", photo: p.s.skin },
  { slug: "rose-oud-massage", name: "Rose & Oud Massage", desc: "Seventy minutes of warm-oil bodywork to quiet the nervous system.", price: "₹4,200", photo: p.s.spa },
];

export function Header({ current = "home" }: { current?: PageKey }) {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="relative flex w-full max-w-3xl items-center justify-between gap-4 rounded-full border border-[#2f3a2c]/10 bg-[#fbfaf5]/80 py-2 pr-2 pl-5 shadow-lg shadow-[#2f3a2c]/5 backdrop-blur-xl">
        <Link href={to.home} className="flex items-center gap-1.5 font-fraunces text-lg text-[#2f3a2c] italic">
          <Sprout className="size-4 text-[#d79c8c]" aria-hidden /> Bloom &amp; Bare
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 font-dm-sans text-sm text-[#2f3a2c]/75 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.key === current ? "page" : undefined}
              className={`relative transition hover:text-[#2f3a2c] ${l.key === current ? "text-[#2f3a2c] after:absolute after:inset-x-0 after:-bottom-1.5 after:mx-auto after:size-1.5 after:rounded-full after:bg-[#d79c8c]" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${to.contact}#book`} className="rounded-full bg-[#d79c8c] px-5 py-2.5 font-dm-sans text-sm font-medium text-white transition hover:bg-[#2f3a2c]">
            Book a visit
          </Link>
          <div className="md:hidden">
            <MobileMenu
              links={[{ label: "Home", href: to.home, key: "home" }, ...links].map((l) => ({ ...l, current: l.key === current }))}
              variant="dropdown"
              always
              buttonClassName="grid size-10 place-items-center rounded-full bg-[#eef0e6] text-[#2f3a2c]"
              panelClassName="bg-[#fbfaf5] text-[#2f3a2c] shadow-xl border border-[#2f3a2c]/10"
              linkClassName="font-fraunces text-2xl italic"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#eef0e6] pt-32 pb-24 text-[#2f3a2c] md:pt-36 md:pb-32">
      <Vine className="absolute bottom-0 -left-6 h-[62%] opacity-40 md:left-[3%] md:h-[88%] md:opacity-100" />
      <Vine flip className="absolute -right-6 bottom-0 h-[50%] opacity-40 md:right-[3%] md:h-[76%] md:opacity-100" />
      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 font-dm-sans text-xs">
          <Leaf className="size-3.5 text-[#d79c8c]" aria-hidden /> Clean beauty studio · Indiranagar, Bengaluru
        </p>
        <h1 className="mt-6 font-fraunces text-[clamp(3.4rem,11.5vw,10.5rem)] leading-[0.82] font-light tracking-[-0.04em]">
          <SplitWords text="Beauty, grown" className="block" />
        </h1>
        {/* the arch photo sits inside the sentence */}
        <div className="relative mx-auto -mt-[2vw] w-[min(64vw,20rem)]">
          <Reveal variant="scale">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 400px, 74vw" frameClassName="aspect-[4/5] rounded-t-[999px] rounded-b-[2.5rem] ring-[10px] ring-[#eef0e6]" />
          </Reveal>
          <div className="fx-bob absolute -right-10 -bottom-6 w-28 md:-right-28 md:w-44">
            <Photo photo={p.tall} sizes="180px" frameClassName="aspect-square rounded-full border-[6px] border-[#eef0e6]" />
          </div>
          <div className="fx-orbit absolute -top-2 -left-14 hidden size-32 md:block" style={vars({ "--fx-t": "24s" })} aria-hidden>
            <svg viewBox="0 0 100 100" className="size-full fill-[#2f3a2c]">
              <defs>
                <path id="bb-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="font-dm-sans text-[9px] tracking-[0.3em] uppercase">
                <textPath href="#bb-circle">Vegan · Cruelty free · Low waste ·</textPath>
              </text>
            </svg>
          </div>
        </div>
        <p className="relative -mt-[2vw] font-fraunces text-[clamp(3.4rem,11.5vw,10.5rem)] leading-[0.9] font-light tracking-[-0.04em] text-[#c97f6c] italic" aria-hidden>
          slowly.
        </p>
        <p className="mx-auto mt-6 max-w-lg font-dm-sans text-lg leading-relaxed text-[#2f3a2c]/75">
          Plant-based colour, unhurried haircuts and facials made from what grows in the Nilgiris. Kind to you, kinder
          to the planet.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-dm-sans">
          <a href="#book" className="rounded-full bg-[#2f3a2c] px-7 py-3.5 text-sm text-[#eef0e6] transition hover:bg-[#d79c8c]">Reserve a ritual</a>
          <a href="#rituals" className="rounded-full border border-[#2f3a2c]/25 bg-[#eef0e6] px-7 py-3.5 text-sm transition hover:border-[#2f3a2c]">Explore rituals</a>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const values = [
    { icon: Leaf, t: "Plant-led formulas", d: "92% of our back-bar is botanical, vegan and cruelty-free." },
    { icon: Droplets, t: "Water-wise studio", d: "Low-flow basins and a refill bar for every product we sell." },
    { icon: Sun, t: "Slow appointments", d: "We book fewer guests so nobody is ever rushed out of the chair." },
  ];
  return (
    <section id="philosophy" className="bg-[#fbfaf5] py-24 text-[#2f3a2c] md:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-center font-fraunces text-4xl leading-[1.15] font-light text-balance md:text-6xl">
          <span className="fx-ink" style={vars({ "--fx-on": "#2f3a2c", "--fx-off": "#2f3a2c2e" })}>
            We think a salon should feel like a garden: nothing forced, nothing rushed, and everything in season.
          </span>
        </p>
        <Stagger as="ul" className="mt-20 grid md:grid-cols-3">
          {values.map((v, i) => (
            <StaggerItem as="li" key={v.t} variant="blur" className={`relative px-6 py-8 text-center ${i ? "border-t border-dashed border-[#2f3a2c]/25 md:border-t-0 md:border-l" : ""}`}>
              <span className="mx-auto grid size-20 place-items-center rounded-[60%_40%_55%_45%/45%_60%_40%_55%] bg-[#eef0e6]">
                <v.icon className="size-8 text-[#c97f6c]" aria-hidden />
              </span>
              <h3 className="mt-6 font-fraunces text-2xl">{v.t}</h3>
              <p className="mt-2 font-dm-sans text-sm leading-relaxed text-[#2f3a2c]/70">{v.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Rituals() {
  const bg = ["bg-[#e4e8d6]", "bg-[#f3dcd3]", "bg-[#dfe6e0]", "bg-[#efe3cb]"];
  return (
    <section id="rituals" className="bg-[#fbfaf5] pb-28 text-[#2f3a2c]">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mb-14 text-center">
          <p className="font-dm-sans text-xs tracking-[0.3em] text-[#b9705e] uppercase">The ritual menu</p>
          <h2 className="mt-3 font-fraunces text-5xl font-light md:text-7xl">
            Four ways to <em>slow down</em>
          </h2>
        </Reveal>
        <ol className="fx-stack space-y-6" style={vars({ "--fx-top": "6.5rem", "--fx-step": "1.1rem" })}>
          {rituals.map((r, i) => (
            <li key={r.name} style={vars({ "--i": i })}>
              <article className={`grid overflow-hidden rounded-[2.5rem] shadow-[0_-10px_40px_rgb(47_58_44/0.10)] md:min-h-[460px] md:grid-cols-2 ${bg[i]}`}>
                <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
                  <span className="font-fraunces text-xl text-[#b9705e] italic">Ritual {["one", "two", "three", "four"][i]}</span>
                  <div>
                    <h3 className="font-fraunces text-4xl leading-none font-light md:text-6xl">{r.name}</h3>
                    <p className="mt-5 max-w-sm font-dm-sans leading-relaxed text-[#2f3a2c]/75">{r.desc}</p>
                    <Link href={to.service(r.slug)} className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#2f3a2c] py-3 pr-6 pl-7 font-dm-sans text-sm text-white transition hover:bg-[#b9705e]">
                      Discover the ritual <span className="opacity-70">{r.price}</span>
                    </Link>
                  </div>
                </div>
                <div className="p-4">
                  <Photo photo={r.photo} sizes="(min-width:768px) 560px, 100vw" frameClassName="h-64 rounded-[2rem] md:h-full" />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="bg-[#2f3a2c] py-24 text-[#eef0e6]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-12">
        <Reveal variant="scale" className="md:col-span-5">
          <Photo photo={p.about} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-square rounded-full" />
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7">
          <h2 className="font-fraunces text-4xl leading-tight font-light md:text-5xl">
            Started on a balcony garden, <em className="text-[#d79c8c]">now a studio of seven.</em>
          </h2>
          <p className="mt-6 font-dm-sans leading-relaxed text-[#eef0e6]/75">
            Meera Krishnan began mixing hibiscus rinses and aloe masks for friends in 2016. Today Bloom &amp; Bare is a
            light-filled studio where every product is chosen for what it leaves out as much as what it puts in.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 font-dm-sans text-sm">
            {["Hibiscus", "Bhringraj", "Cold-pressed coconut", "Kashmiri saffron", "Rose water", "Multani mitti"].map((i) => (
              <li key={i} className="flex items-center gap-2">
                <Sprout className="size-4 text-[#d79c8c]" aria-hidden /> {i}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  const shapes = ["rounded-t-[999px]", "rounded-full", "rounded-[2.5rem]", "rounded-b-[999px]", "rounded-full", "rounded-t-[999px]"];
  return (
    <section id="gallery" className="bg-[#eef0e6] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-fraunces text-5xl font-light text-[#2f3a2c]">From the studio journal</h2>
          <p className="max-w-xs font-dm-sans text-sm text-[#2f3a2c]/70">Real guests, natural light, no filters — shared with permission.</p>
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-5 md:grid-cols-6">
          {p.gallery.map((g, i) => (
            <StaggerItem key={g.id || i} variant="scale" className={i % 2 ? "md:mt-12" : ""}>
              <Photo photo={g} sizes="(min-width:768px) 16vw, 50vw" frameClassName={`aspect-[3/4] ${shapes[i]}`} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Words() {
  const quotes = [
    { q: "The only salon where I've fallen asleep during a haircut. My curls have never looked healthier.", n: "Ritika S.", s: "Botanical Cut", bg: "bg-[#e4e8d6]", x: "100%", r: "-5deg" },
    { q: "Finally a colour that doesn't smell like chemicals. The plant gloss gave me the softest brunette.", n: "Ankita M.", s: "Plant Gloss Colour", bg: "bg-[#f3dcd3] md:-translate-y-6 md:z-10", x: "0%", r: "2deg" },
    { q: "The rose & oud massage is the reset button I book every month now.", n: "Farah K.", s: "Rose & Oud Massage", bg: "bg-[#efe3cb]", x: "-100%", r: "6deg" },
  ];
  return (
    <section id="words" className="overflow-clip bg-[#fbfaf5] py-24 text-[#2f3a2c] md:py-32">
      <h2 className="text-center font-fraunces text-5xl font-light md:text-6xl">Kind words, <em>pressed &amp; kept</em></h2>
      <div className="fx-deal mx-auto mt-16 grid max-w-5xl gap-6 px-6 md:grid-cols-3 md:gap-0">
        {quotes.map((q) => (
          <div key={q.n} style={vars({ "--x": q.x, "--r": q.r })}>
            <figure className={`flex h-full flex-col justify-between rounded-[2rem] p-8 shadow-[0_24px_60px_-20px_rgb(47_58_44/0.35)] md:min-h-[360px] ${q.bg}`}>
              <blockquote className="font-fraunces text-2xl leading-snug italic">“{q.q}”</blockquote>
              <figcaption className="mt-8 font-dm-sans text-sm">
                <span className="mb-3 flex gap-0.5 text-[#b9705e]" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden />
                  ))}
                </span>
                {q.n} · {q.s}
              </figcaption>
            </figure>
          </div>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#eef0e6] px-4 pb-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[3rem] bg-[#d79c8c] md:grid-cols-2">
        <div className="p-10 md:p-14">
          <h2 className="font-fraunces text-5xl leading-none font-light text-white">
            Come as you are, <em>leave a little lighter.</em>
          </h2>
          <p className="mt-5 font-dm-sans text-white/85">Tell us what you&apos;re looking for and we&apos;ll hold a slot for you.</p>
          <ContactForm
            className="mt-8 font-dm-sans text-white"
            fields={[
              { name: "name", label: "Your name", type: "text", required: true, half: true },
              { name: "phone", label: "WhatsApp number", type: "tel", required: true, half: true },
              { name: "ritual", label: "Ritual", type: "select", options: rituals.map((r) => r.name), required: true },
              { name: "date", label: "Preferred day", type: "date", required: true },
            ]}
            labelClassName="text-white/90"
            inputClassName="rounded-full border border-white/50 bg-white/15 px-5 py-3 text-white placeholder:text-white/60 focus:bg-white/25"
            buttonClassName="mt-2 rounded-full bg-[#2f3a2c] px-8 py-4 text-sm text-white transition hover:bg-white hover:text-[#2f3a2c]"
            submitLabel="Hold my slot"
            successTitle="Your slot is held 🌿"
            successMessage="We'll confirm on WhatsApp within the hour."
          />
        </div>
        <Photo photo={p.cta} sizes="(min-width:768px) 50vw, 100vw" frameClassName="min-h-[360px]" />
      </div>
    </section>
  );
}

function BeforeVisit() {
  return (
    <section id="faq" className="bg-[#eef0e6] py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="font-dm-sans text-xs tracking-[0.3em] text-[#d79c8c] uppercase">Before your ritual</p>
          <h2 className="mt-3 font-fraunces text-5xl font-light text-[#2f3a2c] md:text-6xl">
            Gentle <span className="italic">answers</span>
          </h2>
          <p className="mt-6 max-w-sm font-dm-sans text-[#2f3a2c]/70">Everything we&apos;re usually asked before a first visit. Anything else, message us and a therapist will reply the same day.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion
            items={[
              { title: "What should I do before a facial?", content: "Arrive with clean skin if you can, and skip retinoids and exfoliating acids for 48 hours. We'll cleanse again before we begin." },
              { title: "Are your products vegan?", content: "Our house oils and masks are vegan and fragrance-light. Every ingredient list is on the treatment card, and we patch-test on request." },
              { title: "Can I book a ritual while pregnant?", content: "Yes, from the second trimester. Tell us when you book and we'll switch to our pregnancy-safe ritual with side-lying support." },
              { title: "What is your cancellation policy?", content: "Reschedule or cancel free up to 24 hours before. Later changes are charged at 50% so we can pay the therapist who kept the slot." },
            ]}
            itemClassName="border-b border-[#2f3a2c]/15"
            buttonClassName="py-5 font-fraunces text-xl text-[#2f3a2c]"
            panelClassName="pb-5 font-dm-sans text-[#2f3a2c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

export function Vine({ className, flip = false }: { className?: string; flip?: boolean }) {
  const leaves = [[82, 520, -48], [92, 452, 52], [82, 390, -46], [91, 326, 50], [88, 262, -44], [82, 200, 48], [100, 138, -34], [122, 88, 58], [150, 42, 10]];
  return (
    <svg viewBox="0 0 200 600" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} fill="none" aria-hidden>
      <path className="fx-draw-in" pathLength={1} d="M80 600C60 520 104 480 80 410S104 300 82 232 112 120 150 40" stroke="#2f3a2c" strokeWidth="2" strokeLinecap="round" />
      {leaves.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path className="fx-sway" style={vars({ "--fx-t": `${4 + (i % 3)}s`, "--fx-deg": "7deg", "--fx-o": "50% 100%" })} d="M0 0C-16-18-14-44 0-62C14-44 16-18 0 0Z" fill={i % 3 === 1 ? "#d79c8c" : "#7d8f6b"} fillOpacity={0.9} />
        </g>
      ))}
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#2f3a2c] px-6 pt-20 pb-10 text-[#eef0e6]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-[#eef0e6]/15 pb-14 md:grid-cols-2">
          <div>
            <h2 className="font-fraunces text-4xl font-light">
              The slow beauty <em className="text-[#d79c8c]">letter</em>
            </h2>
            <p className="mt-3 max-w-sm font-dm-sans text-sm text-[#eef0e6]/70">
              Seasonal rituals, ingredient notes and first access to new appointments. Once a month, never more.
            </p>
          </div>
          <ContactForm
            className="font-dm-sans"
            hideLabels
            fields={[{ name: "email", label: "Email address", type: "email", required: true, placeholder: "you@example.com" }]}
            inputClassName="rounded-full border border-[#eef0e6]/30 px-6 py-4 text-[#eef0e6] placeholder:text-[#eef0e6]/50"
            buttonClassName="rounded-full bg-[#d79c8c] px-8 py-4 text-sm text-white"
            submitLabel="Subscribe"
            successTitle="You're on the list."
            successMessage="Look out for our next letter at the turn of the season."
          />
        </div>
        <div className="grid gap-8 pt-10 font-dm-sans text-sm text-[#eef0e6]/70 md:grid-cols-4">
          <p className="font-fraunces text-2xl text-[#eef0e6] italic">Bloom &amp; Bare</p>
          <p>
            12th Main, HAL 2nd Stage
            <br />
            Indiranagar, Bengaluru 560038
          </p>
          <p>
            Wed – Mon · 10am – 7pm
            <br />
            <a href="tel:+918041237788" className="hover:text-[#d79c8c]">
              +91 80 4123 7788
            </a>
          </p>
          <nav aria-label="Footer" className="flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-[#d79c8c]">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 font-dm-sans text-xs text-[#eef0e6]/60">
          <p>© 2026 Bloom &amp; Bare Studio LLP</p>
          <p className="flex gap-5">
            <Link href={to.privacy} className="hover:text-[#d79c8c]">Privacy policy</Link>
            <Link href={to.terms} className="hover:text-[#d79c8c]">Terms &amp; conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function BeautySalon02() {
  return (
    <div className="bg-[#eef0e6] font-dm-sans">
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Rituals />
        <Story />
        <Gallery />
        <Words />
        <BeforeVisit />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
