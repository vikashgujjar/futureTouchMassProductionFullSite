import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import { sitePaths } from "@/lib/site";
import type { PageKey, SiteInfo } from "@/types/site";
/* Studio Kesh — "Swiss Index": strict grid, numbered indexes, signal red. */

export const p = getPhotos("beauty-salon-03");
export const to = sitePaths("beauty-salon-03");
export const RED = "text-[#e3321b]";

export const info: SiteInfo = {
  business: "Studio Kesh",
  legalName: "Kesh Hair Studio Private Limited",
  industry: "beauty-salons",
  address: "14 Chapel Road, Bandra West, Mumbai 400050",
  city: "Mumbai",
  phone: "+91 22 2642 1414",
  email: "desk@studiokesh.in",
  hours: [["Tuesday – Sunday", "10:00 – 21:00"], ["Monday", "Closed"]],
  updated: "1 December 2026",
  deposit: "Balayage and keratin bookings are held with a deposit of 20% of the service price, taken when you book and deducted from the final bill. Other services need no deposit.",
};

export const links = [
  { label: "Index", href: to.services, key: "services" },
  { label: "Studio", href: to.about, key: "about" },
  { label: "Q&A", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export const index = [
  { slug: "precision-cut", n: "01", s: "Precision cut", d: "45 min", price: "₹1,600", photo: p.s.hair },
  { slug: "restyle-reshape", n: "02", s: "Restyle & reshape", d: "75 min", price: "₹2,400", photo: p.tall },
  { slug: "global-colour", n: "03", s: "Global colour", d: "120 min", price: "₹5,200", photo: p.s.color },
  { slug: "balayage", n: "04", s: "Balayage", d: "180 min", price: "₹8,900", photo: p.gallery[0] },
  { slug: "keratin-smoothing", n: "05", s: "Keratin smoothing", d: "150 min", price: "₹7,500", photo: p.gallery[1] },
  { slug: "scalp-facial", n: "06", s: "Scalp facial", d: "40 min", price: "₹1,800", photo: p.s.skin },
];

export function Header({ current = "home" }: { current?: PageKey }) {
  const menu = [{ label: "Home", href: to.home, key: "home" }, ...links].map((l) => ({ ...l, current: l.key === current }));
  return (
    <header className="sticky top-0 z-40 border-b border-black bg-[#f6f5f2] font-space-grotesk text-[#111]">
      <div className="grid grid-cols-12 items-center gap-4 px-5 py-3 text-sm md:px-8">
        <Link href={to.home} className="col-span-6 font-bold tracking-tight md:col-span-3">
          Studio Kesh<span className={RED}>●</span>
        </Link>
        <nav aria-label="Primary" className="col-span-6 hidden gap-6 md:flex">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} aria-current={l.key === current ? "page" : undefined} className="group">
              <span className={l.key === current ? RED : "text-[#111]/40"}>({String(i + 1).padStart(2, "0")})</span>{" "}
              <span className={`group-hover:text-[#e3321b] ${l.key === current ? "underline decoration-2 underline-offset-4" : ""}`}>{l.label}</span>
            </Link>
          ))}
        </nav>
        <p className="col-span-3 hidden text-right text-[#111]/60 md:block">Bandra West, Mumbai — Open 10–21</p>
        <div className="col-span-6 flex justify-end md:hidden">
          <MobileMenu
            links={menu}
            variant="drawer"
            buttonClassName="text-[#111]"
            panelClassName="bg-[#f6f5f2] text-[#111] border-l border-black"
            linkClassName="text-4xl font-bold tracking-tight border-b border-black/15"
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="overflow-clip bg-[#f6f5f2] font-space-grotesk text-[#111]">
      <div className="grid grid-cols-12 gap-x-4 px-5 pt-10 md:px-8 md:pt-14">
        <h1 className="col-span-12 text-[clamp(4.6rem,23vw,24rem)] leading-[0.8] font-bold tracking-[-0.07em]">
          <Reveal variant="clip-x" as="span" className="block"><Snip>Cut.</Snip></Reveal>
        </h1>
        <div className="col-span-12 mt-6 grid grid-cols-12 gap-4 md:-mt-[7vw]">
          <Reveal variant="clip" className="col-span-12 md:col-span-7 md:col-start-6">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 58vw, 100vw" frameClassName="aspect-[16/9]" />
          </Reveal>
          <div className="col-span-12 flex flex-col justify-end gap-6 text-sm leading-relaxed md:col-span-4 md:col-start-1 md:row-start-1">
            <p>
              <span className={RED}>■</span> Hair studio<br />No. 14, Chapel Road
            </p>
            <p className="max-w-xs">Seven stylists. One rule: every cut is designed for the way your hair grows, not for the photo you saved.</p>
          </div>
        </div>
        <p className="col-span-12 mt-4 text-[clamp(3.2rem,12.6vw,13rem)] leading-[0.86] font-bold tracking-[-0.06em]">
          Colour<span className={RED}>.</span>
          <span className="block text-[#111]/20 md:text-right">Nothing else.</span>
        </p>
      </div>
      <div className="mt-8 grid grid-cols-12 border-t border-black px-5 md:px-8" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="h-3 border-l border-black text-[9px] leading-none">&nbsp;{i + 1}</span>
        ))}
      </div>
    </section>
  );
}

function Index() {
  return (
    <section id="index" className="bg-[#f6f5f2] px-5 py-24 font-space-grotesk text-[#111] md:px-8">
      <div className="grid grid-cols-12 gap-4 border-b border-black pb-4">
        <h2 className="col-span-12 text-5xl font-bold tracking-tight md:col-span-6 md:text-7xl">Index</h2>
        <p className="col-span-12 self-end text-sm text-[#111]/60 md:col-span-6 md:text-right">All prices include wash, finish and a take-home care plan.</p>
      </div>
      <div role="table" aria-label="Services" className="text-sm md:text-base">
        <div role="row" className="hidden grid-cols-12 gap-4 border-b border-black/20 py-3 text-xs text-[#111]/50 uppercase md:grid">
          <span role="columnheader" className="col-span-1">No.</span>
          <span role="columnheader" className="col-span-5">Service</span>
          <span role="columnheader" className="col-span-2">Duration</span>
          <span role="columnheader" className="col-span-2">From</span>
          <span role="columnheader" className="col-span-2 text-right">Reference</span>
        </div>
        <Stagger stagger={0.05}>
          {index.map((r) => (
            <StaggerItem key={r.n} variant="left">
              <Link href={to.service(r.slug)} role="row" className="group grid grid-cols-12 items-center gap-4 border-b border-black/20 py-4 transition-colors hover:bg-[#e3321b] hover:text-white">
                <span role="cell" className="col-span-2 pl-1 font-bold md:col-span-1">{r.n}</span>
                <span role="cell" className="col-span-10 text-xl font-medium tracking-tight md:col-span-5 md:text-3xl">{r.s}</span>
                <span role="cell" className="col-span-4 md:col-span-2">{r.d}</span>
                <span role="cell" className="col-span-4 font-bold md:col-span-2">{r.price}</span>
                <span role="cell" className="col-span-4 flex justify-end md:col-span-2">
                  <Photo photo={r.photo} sizes="120px" frameClassName="h-14 w-24 grayscale group-hover:grayscale-0" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-[#111] px-5 py-24 font-space-grotesk text-[#f6f5f2] md:px-8">
      <div className="grid grid-cols-12 gap-4">
        <h2 className="col-span-12 text-5xl font-bold tracking-tight md:col-span-4 md:text-6xl">
          The studio<span className={RED}>.</span>
        </h2>
        <p className="col-span-12 text-lg leading-relaxed text-[#f6f5f2]/70 md:col-span-5 md:col-start-6">
          A former printing press on Chapel Road, stripped back to concrete and daylight. Eight chairs, two basins, one
          long colour bar — and a strict no-music-louder-than-conversation policy.
        </p>
      </div>
      <div className="mt-16 grid grid-cols-12 gap-4">
        {[
          { to: 9, s: "", l: "Years on Chapel Road" },
          { to: 18000, s: "+", l: "Cuts designed" },
          { to: 7, s: "", l: "Stylists, all senior" },
          { to: 98, s: "%", l: "Guests who rebook" },
        ].map((f) => (
          <div key={f.l} className="col-span-6 border-t border-[#f6f5f2]/30 pt-4 md:col-span-3">
            <CountUp to={f.to} suffix={f.s} className="text-5xl font-bold tracking-tight md:text-7xl" />
            <p className="mt-2 text-sm text-[#f6f5f2]/60">{f.l}</p>
          </div>
        ))}
      </div>
      <Stagger className="mt-16 grid grid-cols-12 gap-4">
        {p.gallery.slice(2, 5).concat(p.about).map((g, i) => (
          <StaggerItem key={g.id || i} variant="up" className="col-span-6 md:col-span-3">
            <Photo photo={g} sizes="(min-width:768px) 25vw, 50vw" frameClassName="aspect-[4/5]" />
            <p className="mt-2 text-xs text-[#f6f5f2]/50">Fig. {String(i + 1).padStart(2, "0")}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Team() {
  const team = [
    { n: "Rhea Kapoor", r: "Founder, cutting", y: 14 },
    { n: "Zoya Irani", r: "Colour director", y: 11 },
    { n: "Sana Qureshi", r: "Curly & textured hair", y: 8 },
  ];
  return (
    <section id="team" className="bg-[#f6f5f2] px-5 py-24 font-space-grotesk text-[#111] md:px-8">
      <h2 className="border-b border-black pb-4 text-5xl font-bold tracking-tight md:text-7xl">Team</h2>
      <div className="grid gap-4 pt-8 md:grid-cols-3">
        {team.map((m, i) => (
          <Reveal key={m.n} variant="up" delay={i * 0.08}>
            <Photo photo={p.team[i]} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/5] grayscale transition hover:grayscale-0" />
            <div className="mt-3 grid grid-cols-3 border-t border-black pt-2 text-sm">
              <span className="col-span-2 font-bold">{m.n}</span>
              <span className="text-right text-[#111]/60">{m.y} yrs</span>
              <span className="col-span-3 text-[#111]/60">{m.r}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="grid grid-cols-12 border-t border-black bg-[#f6f5f2] font-space-grotesk text-[#111]">
      <div className="col-span-12 bg-[#e3321b] p-8 text-white md:col-span-5 md:p-12">
        <h2 className="text-6xl leading-[0.9] font-bold tracking-tighter md:text-8xl">Book.</h2>
        <p className="mt-6 max-w-xs">We reply within 30 minutes during studio hours. Cancellations free up to 24 hours before.</p>
        <a href="tel:+912226421414" className="mt-10 inline-flex items-center gap-2 border-b border-white pb-1 font-bold">
          +91 22 2642 1414 <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>
      <div className="col-span-12 p-8 md:col-span-7 md:p-12">
        <ContactForm
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: index.map((r) => `${r.n} — ${r.s}`), required: true },
            { name: "stylist", label: "Stylist", type: "select", options: ["Rhea Kapoor", "Zoya Irani", "Sana Qureshi", "First available"], half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "notes", label: "Notes", type: "textarea", rows: 3, placeholder: "Hair history, references, anything we should know" },
          ]}
          labelClassName="text-xs uppercase text-[#111]/60"
          inputClassName="border border-black px-3 py-3 focus:bg-white"
          buttonClassName="w-full bg-[#111] px-6 py-4 font-bold text-white hover:bg-[#e3321b]"
          submitLabel="Request booking →"
          successTitle="Request received."
          successMessage="A stylist will confirm your slot by SMS within 30 minutes."
        />
      </div>
    </section>
  );
}

function Method() {
  const steps = [
    ["01", "Consult", "Ten minutes, hair dry. We look at growth patterns, density and how you actually style it."],
    ["02", "Wash", "Cleanse and condition matched to scalp and porosity, not a default shampoo."],
    ["03", "Cut", "Sectioned dry or wet depending on texture. Checked in movement before we finish."],
    ["04", "Teach", "We show you the two-minute routine that keeps the shape between visits."],
  ];
  return (
    <section id="method" className="fx-rail bg-[#e3321b] font-space-grotesk text-white" style={vars({ "--fx-len": 3 })}>
      <div className="fx-rail-pin py-16 lg:py-0">
        <div className="flex items-baseline justify-between gap-6 px-5 md:px-8">
          <h2 className="text-5xl font-bold tracking-tight md:text-7xl">Method</h2>
          <p className="hidden max-w-xs text-sm md:block">Every appointment follows the same four steps. 60 minutes, no rushing.</p>
        </div>
        <ol className="fx-rail-track mt-6 items-end px-5 md:px-8" tabIndex={0} aria-label="The four steps">
          {steps.map(([n, t, d]) => (
            <li key={n} className="flex w-[82vw] items-end gap-6 border-l border-white/60 pr-8 pl-4 lg:w-[62vw]">
              <span className="text-[44vw] leading-[0.72] font-bold tracking-[-0.09em] lg:text-[min(34vw,68vh)]" aria-hidden>{n[1]}</span>
              <div className="hidden max-w-[17rem] pb-2 lg:block">
                <h3 className="text-5xl font-bold tracking-tight">{t}</h3>
                <p className="mt-4 text-sm leading-relaxed">{d}</p>
              </div>
              <div className="-ml-6 min-w-0 flex-1 pb-1 lg:hidden">
                <h3 className="text-3xl font-bold">{t}</h3>
                <p className="mt-2 text-xs leading-relaxed">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mx-5 mt-8 hidden h-1 bg-white/30 md:mx-8 lg:block" aria-hidden>
          <div className="fx-rail-bar h-1 bg-white" />
        </div>
      </div>
    </section>
  );
}

function Facts() {
  const facts = [
    ["Opened", "2016", "w-[100%]", "bg-[#111] text-white"],
    ["Cuts a year", "9,400", "w-[94%]", "bg-[#e3321b] text-white"],
    ["Return rate", "82%", "w-[82%]", "bg-[#111]/15"],
    ["Chairs", "6", "w-[38%]", "bg-[#111]/8"],
  ];
  return (
    <section id="facts" className="overflow-clip bg-[#f6f5f2] py-24 font-space-grotesk text-[#111]">
      <h2 className="px-5 pb-6 text-5xl font-bold tracking-tight md:px-8 md:text-7xl">Facts</h2>
      <dl>
        {facts.map(([k, v, w, c]) => (
          <div key={k} className="border-t border-black last:border-b"><div className="fx-wipe-x relative">
            <div className={`absolute inset-y-0 left-0 ${w} ${c.split(" ")[0]}`} aria-hidden />
            <div className={`relative flex items-end justify-between gap-6 px-5 py-3 md:px-8 ${w} ${c.split(" ")[1] ?? ""}`}>
              <dt className="pb-2 text-sm md:pb-4">{k}</dt>
              <dd className="text-6xl leading-none font-bold tracking-[-0.05em] md:text-[9vw]">{v}</dd></div>
            </div>
          </div>
        ))}
      </dl>
      <p className="mt-6 max-w-xl px-5 text-sm text-[#111]/60 md:px-8">
        <span className="mr-2 inline-block size-2.5 bg-[#e3321b] align-middle" aria-hidden />
        Return rate: clients who book again within four months.
      </p>
    </section>
  );
}

export function Snip({ children, className }: { children: string; className?: string }) {
  /* One word cut by a diagonal; the halves slip apart like hair under scissors. */
  return (
    <span className={`group/s relative inline-block ${className ?? ""}`}>
      <span className="block transition-transform duration-500 [clip-path:polygon(-5%_-10%,105%_-10%,105%_42%,-5%_62%)] group-hover/s:translate-x-0 group-hover/s:rotate-0 translate-x-[0.09em]">{children}</span>
      <span className="absolute inset-0 block -translate-x-[0.02em] translate-y-[0.035em] transition-transform duration-500 [clip-path:polygon(-5%_64%,105%_44%,105%_115%,-5%_115%)] group-hover/s:translate-0" aria-hidden>{children}</span>
      <span className="absolute top-[52%] -left-[6%] h-[0.02em] w-[118%] -rotate-[4deg] bg-[#e3321b] transition-transform duration-500 group-hover/s:scale-x-0" aria-hidden />
    </span>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#f6f5f2] px-5 pt-16 pb-8 font-space-grotesk text-sm text-[#111] md:px-8">
      <div className="grid grid-cols-12 gap-4 border-t border-black pt-6">
        <p className="col-span-12 text-2xl font-bold md:col-span-3">
          Studio Kesh<span className={RED}>●</span>
        </p>
        <p className="col-span-6 md:col-span-3">
          14 Chapel Road
          <br />
          Bandra West, Mumbai 400050
        </p>
        <p className="col-span-6 md:col-span-3">
          Tue–Sun 10:00–21:00
          <br />
          Mon closed
        </p>
        <nav aria-label="Footer" className="col-span-12 flex gap-4 md:col-span-3 md:justify-end">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#e3321b]">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-16 grid grid-cols-12 items-end gap-4">
        <div className="col-span-8 space-y-2 text-xs text-[#111]/60">
          <p className="flex gap-4">
            <Link href={to.privacy} className="hover:text-[#e3321b]">(P) Privacy policy</Link>
            <Link href={to.terms} className="hover:text-[#e3321b]">(T) Terms &amp; conditions</Link>
          </p>
          <p>© 2026 Studio Kesh. Set in Space Grotesk.</p>
        </div>
        <span className="col-span-4 ml-auto block size-16 bg-[#e3321b] md:size-24" aria-hidden />
      </div>
    </footer>
  );
}

export default function BeautySalon03() {
  return (
    <div className="bg-[#f6f5f2]">
      <Header />
      <main>
        <Hero />
        <Index />
        <Studio />
        <Team />
        <Method />
        <Facts />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
