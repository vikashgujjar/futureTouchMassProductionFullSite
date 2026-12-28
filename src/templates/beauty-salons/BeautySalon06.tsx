import Link from "next/link";
import { Clock, MapPin, Phone, Scissors } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* The Barber Guild — "Heritage Barbershop": poster type, oxblood & cream, barber-pole stripe. */

export const p = getPhotos("beauty-salon-06");
export const to = sitePaths("beauty-salon-06");

export const info: SiteInfo = {
  business: "The Barber Guild",
  legalName: "The Barber Guild Grooming LLP",
  industry: "beauty-salons",
  address: "Road No. 12, Banjara Hills, Hyderabad 500034",
  city: "Hyderabad",
  phone: "+91 40 2345 6789",
  email: "chair@thebarberguild.in",
  hours: [["Monday – Saturday", "09:00 – 21:00"], ["Sunday", "10:00 – 16:00"]],
  updated: "1 December 2026",
  deposit: "We don't take deposits. Walk-ins are welcome; a booked chair is held for 10 minutes after your appointment time.",
};

export const links = [
  { label: "Price board", href: to.services, key: "services" },
  { label: "Our history", href: to.about, key: "about" },
  { label: "Questions", href: to.faq, key: "faq" },
  { label: "Visit", href: to.contact, key: "contact" },
];

/** Services with their own page carry its slug as the third value. */
export const prices: [string, string, string?][] = [
  ["Classic scissor cut", "₹450", "classic-cut"],
  ["Skin fade", "₹550", "skin-fade"],
  ["Hot towel shave", "₹400", "hot-towel-shave"],
  ["Beard sculpt & line-up", "₹350", "beard-sculpt"],
  ["The Guild (cut + shave + facial)", "₹1,250", "the-guild"],
  ["Father & son", "₹750"],
  ["Grey blending", "₹900"],
  ["Head & shoulder massage", "₹500"],
];

export function Header({ current = "home" }: { current?: PageKey }) {
  return (
    <header className="relative z-30 bg-[#1d1714] text-[#efe6d6]">
      <div className="hidden justify-between px-6 py-2 font-work-sans text-xs tracking-wider md:flex">
        <span className="flex items-center gap-2">
          <Clock className="size-3.5" aria-hidden /> Mon – Sat 9:00 – 21:00 · Sun 10:00 – 16:00
        </span>
        <a href="tel:+914023456789" className="flex items-center gap-2 hover:text-[#d9b98a]">
          <Phone className="size-3.5" aria-hidden /> 040 2345 6789
        </a>
      </div>
      <div className="flex items-center justify-between border-y border-[#efe6d6]/15 px-6 py-4">
        <Link href={to.home} className="flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-full border-2 border-[#efe6d6] text-center font-abril text-[9px] leading-tight">
            EST.
            <br />
            1987
          </span>
          <span className="font-abril text-2xl tracking-wide">The Barber Guild</span>
        </Link>
        <nav aria-label="Primary" className="hidden gap-8 font-work-sans text-sm tracking-[0.15em] uppercase lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.key === current ? "page" : undefined}
              className={`hover:text-[#d9b98a] ${l.key === current ? "text-[#d9b98a] underline decoration-[#7a1f1f] decoration-2 underline-offset-8" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={`${to.contact}#book`} className="hidden bg-[#7a1f1f] px-5 py-3 font-work-sans text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#efe6d6] hover:text-[#1d1714] lg:inline-block">
          Book a chair
        </Link>
        <MobileMenu
          links={[{ label: "Home", href: to.home, key: "home" }, ...links].map((l) => ({ ...l, current: l.key === current }))}
          variant="drawer"
          buttonClassName="text-[#efe6d6]"
          panelClassName="bg-[#1d1714] text-[#efe6d6]"
          linkClassName="font-abril text-3xl"
        />
      </div>
      <div className="h-3 bg-[repeating-linear-gradient(135deg,#7a1f1f_0_14px,#efe6d6_14px_28px,#1f3b73_28px_42px,#efe6d6_42px_56px)]" aria-hidden />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#1d1714] text-[#efe6d6]">
      <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-45 sepia-[0.45]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#1d1714_85%)]" />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-[2.6rem_1fr_2.6rem] items-stretch gap-3 px-3 py-10 md:min-h-[86vh] md:grid-cols-[6rem_1fr_6rem] md:gap-12 md:px-10 md:py-14">
        <Pole />
        {/* painted window sign */}
        <div className="flex flex-col items-center justify-center text-center">
          <p className="font-work-sans text-[10px] tracking-[0.3em] text-[#d9b98a] uppercase md:text-xs md:tracking-[0.5em]">★ Banjara Hills · Hyderabad ★</p>
          <h1 className="mt-6 font-abril leading-[0.82]">
            <span className="block text-[clamp(3.4rem,15vw,13rem)] [text-shadow:0.03em_0.03em_0_#7a1f1f,0.055em_0.055em_0_#d9b98a]">Sharp</span>
            <span className="mt-[0.35em] flex items-center justify-center gap-4 text-[clamp(1.2rem,3vw,2.6rem)] text-[#d9b98a] italic">
              <span className="h-px w-8 bg-current md:w-24" /> since <span className="h-px w-8 bg-current md:w-24" />
            </span>
            <span className="mt-[0.1em] block text-[clamp(3.4rem,15vw,13rem)] [text-shadow:0.03em_0.03em_0_#1f3b73,0.055em_0.055em_0_#d9b98a]">1987</span>
          </h1>
          <p className="mt-10 font-work-sans text-xs tracking-[0.2em] uppercase md:text-sm md:tracking-[0.3em]">Classic cuts · Hot towel shaves · Beard work</p>
          <p className="mt-5 max-w-md font-work-sans text-sm text-[#efe6d6]/80 md:text-base">
            Three generations of barbers, the same leather chairs, and a straight razor that has never once been in a
            hurry.
          </p>
          <a href="#book" className="mt-8 inline-flex items-center gap-3 border-2 border-[#d9b98a] bg-[#7a1f1f] px-7 py-4 font-work-sans text-xs font-semibold tracking-[0.25em] uppercase transition hover:bg-[#d9b98a] hover:text-[#1d1714]">
            <Scissors className="size-4" aria-hidden /> Reserve your chair
          </a>
        </div>
        <Pole />
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section id="prices" className="bg-[#1d1714] px-4 py-24 text-[#efe6d6]">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <h2 className="font-abril text-5xl md:text-7xl">The Price Board</h2>
          <p className="mt-3 font-work-sans text-sm tracking-[0.3em] text-[#d9b98a] uppercase">Cash, card & UPI accepted</p>
        </Reveal>
        <Stagger className="mt-14 border-y border-[#efe6d6]/20 py-6" stagger={0.06}>
          {prices.map(([n, pr, slug]) => (
            <StaggerItem key={n} variant="fade" className="flex items-baseline gap-3 py-3 font-work-sans text-lg">
              {slug ? (
                <Link href={to.service(slug)} className="underline decoration-[#d9b98a]/40 underline-offset-4 hover:text-[#d9b98a]">
                  {n}
                </Link>
              ) : (
                <span>{n}</span>
              )}
              <span className="flex-1 border-b-2 border-dotted border-[#efe6d6]/30" aria-hidden />
              <span className="font-abril text-2xl text-[#d9b98a]">{pr}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Ritual() {
  const steps = [
    { t: "Hot towel", m: "0 – 8 min", d: "Eucalyptus-steamed towels open the pores and soften the beard.", photo: p.s.spa },
    { t: "Lather", m: "8 – 18 min", d: "Badger-brush lather, whipped by hand from sandalwood shaving soap.", photo: p.s.skin },
    { t: "The razor", m: "18 – 36 min", d: "Two passes with a straight razor — with the grain, then across.", photo: p.s.hair },
    { t: "Cold finish", m: "36 – 45 min", d: "Alum block, cold towel and a bay rum splash to close it all down.", photo: p.about },
  ];
  return (
    <section id="ritual" className="bg-[#efe6d6] px-4 py-24 text-[#1d1714] md:py-32">
      <div className="mx-auto max-w-6xl md:grid md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div className="mb-12 md:mb-0">
          <div className="md:sticky md:top-32">
            <h2 className="font-abril text-5xl leading-[0.95] md:text-7xl">
              The Hot Towel <span className="text-[#7a1f1f]">Ritual</span>
            </h2>
            <p className="mt-6 max-w-sm font-work-sans text-[#1d1714]/75">Forty-five minutes. No phones. Our most requested service since the day we opened.</p>
            {/* pocket-watch dial */}
            <svg viewBox="0 0 200 200" className="mt-10 hidden w-56 md:block" aria-hidden>
              <circle cx="100" cy="100" r="94" fill="#1d1714" />
              <circle cx="100" cy="100" r="86" fill="#efe6d6" stroke="#d9b98a" strokeWidth="4" />
              <path d="M100 100V22A78 78 0 1 1 22 100Z" fill="#7a1f1f" fillOpacity="0.16" />
              {Array.from({ length: 12 }).map((_, i) => (
                <rect key={i} x="98.5" y="20" width="3" height={i % 3 ? 7 : 14} fill="#1d1714" transform={`rotate(${i * 30} 100 100)`} />
              ))}
              <g className="fx-orbit" style={{ ...vars({ "--fx-t": "12s" }), transformBox: "view-box" }}>
                <path d="M98 108 99 30h2l1 78Z" fill="#7a1f1f" />
              </g>
              <circle cx="100" cy="100" r="5" fill="#1d1714" />
              <text x="100" y="140" textAnchor="middle" className="font-abril" fontSize="16" fill="#1d1714">45 min</text>
            </svg>
          </div>
        </div>
        <ol className="fx-stack space-y-8" style={vars({ "--fx-top": "8rem", "--fx-step": "0.8rem" })}>
          {steps.map((s, i) => (
            <li key={s.t} style={vars({ "--i": i })}>
              <article className="border-2 border-[#1d1714] bg-[#fbf6ec] p-3 shadow-[8px_8px_0_#1d1714]">
                <Photo photo={s.photo} sizes="(min-width:768px) 620px, 100vw" frameClassName="aspect-[16/9] sepia-[0.25]" />
                <div className="flex items-start gap-5 p-4 md:p-6">
                  <span className="font-abril text-7xl leading-[0.8] text-[#7a1f1f]">{i + 1}</span>
                  <div>
                    <h3 className="font-abril text-3xl">{s.t}</h3>
                    <p className="mt-1 font-work-sans text-xs font-semibold tracking-[0.2em] text-[#7a1f1f] uppercase">{s.m}</p>
                    <p className="mt-3 font-work-sans text-[#1d1714]/75">{s.d}</p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Barbers() {
  const team = [
    { n: "Ustad Rafiq Khan", r: "Master barber · Chair 1", y: "Since 1987" },
    { n: "Imran Khan", r: "Fades & beard work · Chair 2", y: "Since 2004" },
    { n: "Zaid Khan", r: "Modern cuts · Chair 3", y: "Since 2018" },
  ];
  return (
    <section id="barbers" className="bg-[#7a1f1f] px-4 py-24 text-[#efe6d6]">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-14 text-center font-abril text-5xl md:text-6xl">Three generations, three chairs</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.n} variant={i === 0 ? "left" : i === 2 ? "right" : "up"} className="text-center">
              <div className="mx-auto w-4/5 rounded-t-full border-4 border-[#efe6d6] p-2">
                <Photo photo={p.team[i]} sizes="(min-width:768px) 25vw, 80vw" frameClassName="aspect-[3/4] rounded-t-full sepia-[0.4]" />
              </div>
              <h3 className="mt-5 font-abril text-2xl">{m.n}</h3>
              <p className="font-work-sans text-sm text-[#efe6d6]/75">{m.r}</p>
              <p className="mt-1 font-work-sans text-xs tracking-[0.3em] text-[#d9b98a] uppercase">{m.y}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#efe6d6] px-4 py-24 text-[#1d1714]">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="font-abril text-5xl">Book a chair</h2>
          <p className="mt-4 font-work-sans text-[#1d1714]/75">
            Walk-ins are always welcome — average wait on weekdays is under 15 minutes. Weekends, we recommend booking.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {p.gallery.slice(0, 4).map((g, i) => (
              <Photo key={g.id || i} photo={g} sizes="20vw" frameClassName="aspect-square border-2 border-[#1d1714] sepia-[0.3]" />
            ))}
          </div>
        </div>
        <div className="border-4 border-double border-[#1d1714] bg-white p-6 md:col-span-3 md:p-10">
          <ContactForm
            className="font-work-sans"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: prices.map(([n]) => n), required: true },
              { name: "barber", label: "Barber", type: "select", options: ["Ustad Rafiq Khan", "Imran Khan", "Zaid Khan", "Whoever's free"], half: true },
              { name: "date", label: "Day", type: "date", required: true, half: true },
              { name: "time", label: "Time", type: "time", half: true },
            ]}
            labelClassName="text-xs font-semibold tracking-[0.2em] uppercase"
            inputClassName="border-2 border-[#1d1714] px-3 py-3"
            buttonClassName="w-full bg-[#7a1f1f] px-6 py-4 text-xs font-semibold tracking-[0.3em] text-[#efe6d6] uppercase hover:bg-[#1d1714]"
            submitLabel="Reserve my chair"
            successTitle="Your chair is reserved."
            successMessage="We'll text you a reminder an hour before. Bring nothing but your face."
          />
        </div>
      </div>
    </section>
  );
}

function Heritage() {
  const years = [
    ["1987", "Ustad Rafiq opens a two-chair shop in Abids with a borrowed razor kit.", "w-[38vw] md:w-[24vw]"],
    ["1999", "The shop moves to its corner in Banjara Hills. The barber pole goes up and never comes down.", "w-[38vw] md:w-[24vw]"],
    ["2011", "Imran takes the second chair and adds the hot-towel beard ritual to the menu.", ""],
    ["2024", "Zaid joins: fades, skin tapes and the shop's first online booking.", ""],
  ];
  return (
    <section id="heritage" className="overflow-clip bg-[#1d1714] py-24 text-[#efe6d6]">
      <h2 className="px-4 text-center font-work-sans text-sm tracking-[0.4em] text-[#d9b98a] uppercase">Since 1987</h2>
      <ol className="mt-10">
        {years.map(([y, d], i) => (
          <li key={y} className="group relative border-t border-[#efe6d6]/15 last:border-b">
            <div className="fx-drift flex w-max items-center gap-8 py-4 md:gap-14" style={vars(i % 2 ? { "--fx-from": "-18%", "--fx-to": "2%" } : { "--fx-from": "4%", "--fx-to": "-16%" })}>
              {[0, 1, 2].map((k) => (
                <div key={k} className="flex items-center gap-8 md:gap-14" aria-hidden={k > 0}>
                  <span className={`font-abril text-[24vw] leading-none md:text-[13vw] ${i % 2 ? "text-[#d9b98a]" : "text-outline text-[#d9b98a]"}`}>{y}</span>
                  <p className="w-56 font-work-sans text-sm leading-relaxed text-[#efe6d6]/85 md:w-80 md:text-lg">{d}</p>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function HouseRules() {
  const hours = info.hours;
  return (
    <section id="rules" className="bg-[#efe6d6] px-4 py-24 text-[#1d1714]">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <Reveal className="border-4 border-[#1d1714] p-8">
          <h2 className="font-abril text-4xl md:text-5xl">House rules</h2>
          <ul className="mt-6 space-y-4 font-work-sans">
            {["Walk-ins welcome, appointments go first.", "Fresh blade and hot towel for every shave.", "Kids under 10 cut free with a parent's shave on Sundays.", "Phones on silent. This is a conversation shop."].map((r) => (
              <li key={r} className="flex gap-3">
                <span className="mt-2 block h-0.5 w-5 shrink-0 bg-[#7a1f1f]" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="bg-[#1f3b73] p-8 text-[#efe6d6]">
          <h2 className="font-abril text-4xl md:text-5xl">Opening hours</h2>
          <dl className="mt-6 divide-y divide-[#efe6d6]/20 font-work-sans">
            {hours.map(([d, h]) => (
              <div key={d} className="flex justify-between py-3">
                <dt>{d}</dt>
                <dd className="tracking-wider text-[#d9b98a]">{h}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function Pole({ className }: { className?: string }) {
  /* A turning barber pole: striped cylinder, brass caps, glass highlight. */
  return (
    <div className={`flex flex-col items-center ${className ?? ""}`} aria-hidden>
      <span className="h-5 w-8 rounded-t-full bg-[linear-gradient(90deg,#7d5a24,#f0d291_40%,#8a6428)] md:h-8 md:w-14" />
      <span className="h-3 w-full rounded bg-[linear-gradient(90deg,#7d5a24,#f0d291_40%,#8a6428)] md:h-5" />
      <div className="relative w-[82%] flex-1 overflow-hidden">
        <div className="absolute inset-x-0 -inset-y-40 animate-[bg-pole_3s_linear_infinite] bg-[repeating-linear-gradient(-35deg,#efe6d6_0_22px,#7a1f1f_22px_44px,#efe6d6_44px_66px,#1f3b73_66px_88px)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/.55),transparent_28%,rgb(255_255_255/.5)_38%,transparent_52%,rgb(0_0_0/.6))]" />
      </div>
      <span className="h-3 w-full rounded bg-[linear-gradient(90deg,#7d5a24,#f0d291_40%,#8a6428)] md:h-5" />
      <span className="h-5 w-8 rounded-b-full bg-[linear-gradient(90deg,#7d5a24,#f0d291_40%,#8a6428)] md:h-8 md:w-14" />
    </div>
  );
}

export function Footer() {
  return (
    <footer id="visit" className="grid text-[#efe6d6] md:grid-cols-2">
      <div className="bg-[#7a1f1f] px-8 py-16 md:px-14">
        <p className="font-abril text-4xl">The Barber Guild</p>
        <p className="mt-6 flex gap-3 font-work-sans">
          <MapPin className="mt-1 size-5 shrink-0" aria-hidden /> Road No. 12, Banjara Hills,
          <br />
          Hyderabad 500034
        </p>
        <a href="tel:+914023456789" className="mt-4 flex gap-3 font-work-sans hover:text-[#d9b98a]">
          <Phone className="size-5" aria-hidden /> 040 2345 6789
        </a>
      </div>
      <div className="bg-[#1d1714] px-8 py-16 md:px-14">
        <p className="font-work-sans text-xs tracking-[0.3em] text-[#d9b98a] uppercase">Opening hours</p>
        <dl className="mt-6 space-y-2 font-work-sans">
          {info.hours.map(([d, h]) => (
            <div key={d} className="flex justify-between border-b border-[#efe6d6]/15 pb-2">
              <dt>{d}</dt>
              <dd>{h}</dd>
            </div>
          ))}
        </dl>
        <nav aria-label="Footer" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-work-sans text-xs tracking-[0.2em] uppercase">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#d9b98a]">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-work-sans text-xs text-[#efe6d6]/60">
          <span>© 2026 The Barber Guild. Gentlemen of all ages welcome.</span>
          <Link href={to.privacy} className="hover:text-[#d9b98a]">Privacy policy</Link>
          <Link href={to.terms} className="hover:text-[#d9b98a]">Terms &amp; conditions</Link>
        </p>
      </div>
    </footer>
  );
}

export default function BeautySalon06() {
  return (
    <div className="bg-[#efe6d6]">
      <Header />
      <main>
        <Hero />
        <Prices />
        <Ritual />
        <Barbers />
        <Heritage />
        <HouseRules />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
