import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { extras, info, issues, letters, links, p, reviews, rules, services, team, to, type Service } from "./data";

/*
 * Maison Velour, the website. Made to read like a real salon's site: real photographs, a priced service list with
 * durations, the team with names and roles, WhatsApp and phone always in reach, inner pages with a photo banner and
 * a breadcrumb, and next to no animation.
 */

const wrap = "mx-auto max-w-[1180px] px-5 md:px-8";
const serif = "font-playfair";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const wa = `https://wa.me/${info.phone.replace(/\D/g, "")}`;
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${info.business}, ${info.address}`)}`;
const plum = "#5b2a3c";
const portraits = [p.team[0], p.team[1], p.team[2]];

/* ───────────────────────── Pieces ───────────────────────── */

function PriceList() {
  return (
    <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
      <div>
        <h3 className={`${serif} border-b border-[#232020]/15 pb-2 text-2xl`}>Services</h3>
        <ul>
          {services.map((s) => (
            <li key={s.slug} className="flex items-baseline gap-3 border-b border-dashed border-[#232020]/12 py-3">
              <Link href={to.service(s.slug)} className="min-w-0 flex-1 hover:text-[#5b2a3c]"><span className="font-semibold">{s.name}</span><span className="block text-sm text-[#232020]/60">{s.duration}</span></Link>
              <span className="font-semibold whitespace-nowrap">{s.price}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className={`${serif} border-b border-[#232020]/15 pb-2 text-2xl`}>Add-ons & quick services</h3>
        <ul>
          {extras.map(([n, t, pr]) => (
            <li key={n} className="flex items-baseline gap-3 border-b border-dashed border-[#232020]/12 py-3">
              <span className="min-w-0 flex-1"><span className="font-semibold">{n}</span><span className="block text-sm text-[#232020]/60">{t}</span></span>
              <span className="font-semibold">{pr}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-sm text-[#232020]/60 md:col-span-2">Prices include GST. Colour prices depend on hair length and are confirmed at your consultation. Patch test required 48 hours before any colour service.</p>
    </div>
  );
}

function Team() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {team.map((t, i) => (
        <figure key={t.name}>
          <Photo photo={portraits[i]} sizes="(min-width:640px) 30vw, 100vw" frameClassName="aspect-[4/5] rounded-[4px]" />
          <figcaption className="mt-3"><span className="block text-lg font-semibold">{t.name}</span><span className="text-[#232020]/60">{t.role}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

function Reviews() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {reviews.map((r) => (
        <figure key={r.n} className="rounded-[4px] border border-[#232020]/10 bg-white p-6">
          <p aria-hidden className="text-sm text-[#c29a4a]">★★★★★</p>
          <blockquote className="mt-3 leading-relaxed text-[#232020]/85">&ldquo;{r.q}&rdquo;</blockquote>
          <figcaption className="mt-4 text-sm"><span className="font-semibold">{r.n}</span> <span className="text-[#232020]/55">· {r.r}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

function Hours({ className = "" }: { className?: string }) {
  return (
    <dl className={`divide-y divide-[#232020]/10 ${className}`}>
      {info.hours.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-[#232020]/70">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
    </dl>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="leading-none" aria-label="Maison Velour, home">
      <span className={`${serif} block text-[27px] ${light ? "text-white" : "text-[#232020]"}`}>Maison Velour</span>
      <span className={`mt-1 block text-[10px] tracking-[0.24em] uppercase ${light ? "text-white/60" : "text-[#232020]/55"}`}>Hair · Colour · Bridal · Skin</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="hidden bg-[#5b2a3c] text-[13px] text-white/85 md:block">
        <div className={`${wrap} flex h-9 items-center justify-between`}>
          <span className="flex items-center gap-2"><MapPin className="size-3.5" aria-hidden /> Middle Lane, Khan Market · Tue – Sun, 10 am – 8 pm</span>
          <span className="flex items-center gap-5">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white"><MessageCircle className="size-3.5" aria-hidden /> WhatsApp</a>
            <a href={tel} className="flex items-center gap-1.5 hover:text-white"><Phone className="size-3.5" aria-hidden /> {info.phone}</a>
          </span>
        </div>
      </div>
      <div className="border-b border-[#232020]/10 bg-white">
        <div className={`${wrap} flex h-[78px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {[{ label: "Home", href: to.home, key: "home" }, ...links.slice(0, 3)].map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`py-2 text-[15px] transition ${l.key === active ? "font-semibold text-[#5b2a3c]" : "text-[#232020]/75 hover:text-[#232020]"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#book`} aria-current={active === "contact" ? "page" : undefined} className="hidden rounded-full bg-[#5b2a3c] px-6 py-2.5 text-[15px] font-semibold text-white transition hover:bg-[#45202e] sm:inline-block">Book appointment</Link>
            <Menu
              id="mv-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span aria-hidden className="flex flex-col gap-[5px]">{[0, 1, 2].map((i) => <span key={i} className="block h-0.5 w-6 bg-[#232020]" />)}</span>}
              buttonClassName="lg:hidden grid size-11 place-items-center rounded-full border border-[#232020]/15"
              panelClassName="bg-white p-6 text-[#232020]"
              top={<Logo />}
              closeClassName="rounded-full border border-[#232020]/20 px-4 py-2 text-sm"
              linkClassName="block border-b border-[#232020]/10 py-4 text-xl"
              currentClassName="font-semibold text-[#5b2a3c]"
              bottom={<div className="grid grid-cols-2 gap-3"><a href={tel} className="rounded-full bg-[#5b2a3c] py-3.5 text-center font-semibold text-white">Call</a><a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#232020]/20 py-3.5 text-center font-semibold">WhatsApp</a></div>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#232020] text-white/75">
      <div className={`${wrap} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4`}>
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">A hair, colour, bridal and skin studio on Middle Lane, Khan Market, since 2011. By appointment.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Find us</p>
          <p className="mt-3 text-sm leading-relaxed">{info.address}</p>
          <p className="mt-1 text-sm">First floor (no lift).</p>
          <a href={maps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-white underline underline-offset-4">Get directions</a>
        </div>
        <div>
          <p className="font-semibold text-white">Opening hours</p>
          <dl className="mt-3 space-y-1 text-sm">{info.hours.map(([k, v]) => <div key={k}><dt className="inline">{k}: </dt><dd className="inline text-white">{v}</dd></div>)}</dl>
          <a href={tel} className="mt-3 block text-sm text-white">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-sm">{info.email}</a>
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-white">Pages</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {[{ label: "Home", href: to.home }, ...links, { label: "Privacy policy", href: to.privacy }, { label: "Terms & conditions", href: to.terms }].map((l) => <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10"><p className={`${wrap} py-5 text-xs text-white/50`}>© 2026 {info.legalName}. All rights reserved.</p></div>
    </footer>
  );
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header current={current} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}

function Banner({ title, crumb, photo, children }: { title: ReactNode; crumb: [string, string?][]; photo: Service["photo"]; children?: ReactNode }) {
  return (
    <section className="relative isolate bg-[#232020] text-white">
      <Photo photo={photo} alt="" priority sizes="100vw" frameClassName="absolute inset-0 -z-10" className="opacity-45" />
      <div className={`${wrap} py-16 md:py-24`}>
        <nav aria-label="Breadcrumb" className="text-sm text-white/70">
          <Link href={to.home} className="hover:text-white">Home</Link>
          {crumb.map(([label, href]) => <span key={label}> / {href ? <Link href={href} className="hover:text-white">{label}</Link> : <span className="text-white">{label}</span>}</span>)}
        </nav>
        <h1 className={`${serif} mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] leading-tight`}>{title}</h1>
        {children}
      </div>
    </section>
  );
}

function H2({ children, sub, center }: { children: ReactNode; sub?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className={`${serif} text-[clamp(1.8rem,3.4vw,2.6rem)] leading-tight`}>{children}</h2>
      {sub && <p className="mt-3 text-lg text-[#232020]/70">{sub}</p>}
    </div>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="book" className="scroll-mt-28 bg-[#f3eee9] py-16 md:py-20">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <H2 sub="Send us a request and we'll call or WhatsApp you within a few hours to confirm a time with your artist.">Book an appointment</H2>
          <div className="mt-8 rounded-[4px] bg-white p-6">
            <p className="font-semibold">Opening hours</p>
            <Hours className="mt-2" />
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={tel} className="flex items-center gap-2 rounded-full bg-[#5b2a3c] px-5 py-2.5 font-semibold text-white"><Phone className="size-4" aria-hidden /> Call</a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-[#232020]/20 px-5 py-2.5 font-semibold"><MessageCircle className="size-4" aria-hidden /> WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[4px] bg-white p-6 shadow-[0_1px_3px_rgb(0_0_0/0.08)] md:p-8">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Mobile number", type: "tel", required: true, half: true },
                { name: "service", label: "Service", type: "select", options: [...services.map((s) => s.name), "Not sure yet"], defaultValue: preset ?? services[0].name, half: true },
                { name: "artist", label: "Preferred artist", type: "select", options: ["No preference", ...team.map((t) => t.name)], half: true },
                { name: "date", label: "Preferred date", type: "date", required: true, half: true },
                { name: "time", label: "Preferred time", type: "select", options: ["Morning (10 – 12)", "Afternoon (12 – 4)", "Evening (4 – 8)"], half: true },
                { name: "notes", label: "Anything we should know? (optional)", type: "textarea", rows: 3 },
              ]}
              submitLabel="Request appointment"
              successTitle="Thank you!"
              successMessage="We'll call or WhatsApp you shortly to confirm your appointment."
              labelClassName="text-sm font-medium text-[#232020]/80"
              inputClassName="mt-1 w-full rounded-[4px] border border-[#232020]/20 bg-white px-3 py-2.5 outline-none transition focus:border-[#5b2a3c] focus:ring-2 focus:ring-[#5b2a3c]/15"
              buttonClassName="w-full rounded-full bg-[#5b2a3c] px-6 py-3.5 font-semibold text-white transition hover:bg-[#45202e]"
              successClassName="p-8 text-center [&_h3]:font-playfair [&_h3]:text-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Questions({ name, items }: { name: string; items: [string, string][] }) {
  return (
    <Faq
      name={name}
      items={items}
      className="divide-y divide-[#232020]/12 border-y border-[#232020]/12"
      itemClassName=""
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-4 text-lg font-medium"
      answerClassName="pb-5 leading-relaxed text-[#232020]/75"
      icon={<span aria-hidden className="text-2xl leading-none text-[#5b2a3c] transition group-open:rotate-45">+</span>}
    />
  );
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group block">
      <Photo photo={s.photo} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" frameClassName="aspect-[4/5] rounded-[4px]" className="transition duration-500 group-hover:scale-[1.03]" />
      <p className="mt-4 text-lg font-semibold group-hover:text-[#5b2a3c]">{s.name}</p>
      <p className="mt-1 text-sm text-[#232020]/65">{s.note}</p>
      <p className="mt-2 text-sm"><span className="font-semibold">{s.price}</span> <span className="text-[#232020]/55">· {s.duration}</span></p>
    </Link>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="bg-[#f3eee9]">
        <div className={`${wrap} grid items-center gap-10 py-12 md:grid-cols-2 md:py-16`}>
          <div>
            <p className="text-sm font-semibold text-[#5b2a3c]">Hair & beauty salon in Khan Market, New Delhi</p>
            <h1 className={`${serif} mt-3 text-[clamp(2.5rem,5.4vw,4rem)] leading-[1.1]`}>Haircuts, colour and bridal makeup, done with care.</h1>
            <p className="mt-5 max-w-lg text-lg text-[#232020]/75">Every appointment starts with a proper consultation, and you stay with one artist from start to finish. Open Tuesday to Sunday, by appointment.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`${to.contact}#book`} className="rounded-full bg-[#5b2a3c] px-6 py-3.5 font-semibold text-white transition hover:bg-[#45202e]">Book appointment</Link>
              <Link href={to.services} className="rounded-full border border-[#232020]/25 bg-white px-6 py-3.5 font-semibold transition hover:border-[#232020]">See prices</Link>
            </div>
            <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#232020]/65"><span>Since 2011</span><span>9 artists</span><span>Patch tests for all colour</span></p>
          </div>
          <Photo photo={p.hero} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5] rounded-[4px] md:aspect-[5/6]" />
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <H2 sub="Our four main services. Smaller treatments and add-ons are on the price list.">What we do</H2>
          <Link href={to.services} className="inline-flex items-center gap-2 font-semibold text-[#5b2a3c] hover:underline">All services & prices <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-[4px]" />
          <div>
            <H2>A small salon on Middle Lane</H2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#232020]/80">
              <p>Ira Malhotra opened Maison Velour in 2011 with two chairs. Today there are nine of us, a colour bar, a bridal studio upstairs and a quiet room for facials.</p>
              <p>We still work one guest per artist, we still consult before every cut, and if your hair can&apos;t take a treatment, we&apos;ll tell you rather than sell it to you.</p>
            </div>
            <Link href={to.about} className="mt-6 inline-flex items-center gap-2 font-semibold text-[#5b2a3c] hover:underline">About us <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24`}>
        <H2 sub="Some of the artists you'll meet.">Our team</H2>
        <div className="mt-10"><Team /></div>
      </section>

      <section className="bg-[#f3eee9] py-16 md:py-24">
        <div className={wrap}>
          <H2 center>What clients say</H2>
          <div className="mt-10"><Reviews /></div>
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24`}>
        <H2>Your first visit</H2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {[["Book", "By phone, WhatsApp or the form below. Tell us if it's colour, so we can book a patch test."], ["Consultation", "Fifteen minutes with your artist before anything starts, with your hair dry."], ["Your service", "One artist with you from start to finish. No rushing between chairs."], ["Aftercare", "We'll show you how to style it at home and when to come back."]].map(([t, x], i) => (
            <li key={t} className="rounded-[4px] border border-[#232020]/10 bg-white p-6"><p className="text-sm font-semibold" style={{ color: plum }}>Step {i + 1}</p><p className="mt-2 text-lg font-semibold">{t}</p><p className="mt-2 text-[#232020]/70">{x}</p></li>
          ))}
        </ol>
      </section>

      <Book />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Banner title="About us" crumb={[["About us"]]} photo={p.about} />
      <section className={`${wrap} grid gap-12 py-16 md:grid-cols-12 md:py-24`}>
        <div className="md:col-span-7">
          <H2>Two chairs in 2011, nine artists today</H2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#232020]/80">
            <p>Maison Velour started as two chairs on Middle Lane. Ira Malhotra, our creative director, wanted a salon where nobody was rushed: one guest per artist, a real consultation every time, and honest advice about what your hair can and can&apos;t do.</p>
            <p>We added a colour bar in 2014, a bridal studio upstairs in 2018 and a room for facials in 2021. Most of our clients have been coming for years, and many of our brides first came to us as teenagers for a fringe trim.</p>
          </div>
        </div>
        <div className="md:col-span-5"><Photo photo={p.tall} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[4/5] rounded-[4px]" /></div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className={wrap}>
          <H2>How we work</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {rules.map(([, t, x]) => <div key={t} className="flex gap-4"><Check className="mt-1 size-5 shrink-0" style={{ color: plum }} aria-hidden /><div><p className="text-lg font-semibold">{t}</p><p className="mt-1 text-[#232020]/70">{x}</p></div></div>)}
          </div>
        </div>
      </section>
      <section className={`${wrap} py-16 md:py-24`}>
        <H2>Our story</H2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {issues.map((x) => <li key={x.year}><Photo photo={x.photo} sizes="(min-width:1024px) 20vw, 50vw" frameClassName="aspect-square rounded-[4px]" /><p className="mt-3 font-semibold" style={{ color: plum }}>{x.year}</p><p className="text-[#232020]/75">{x.line}</p></li>)}
        </ol>
      </section>
      <section className="bg-[#f3eee9] py-16 md:py-24">
        <div className={wrap}><H2>Our team</H2><div className="mt-10"><Team /></div></div>
      </section>
      <Book />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.hair}>
        <p className="mt-4 max-w-xl text-lg text-white/85">Cuts, colour, bridal and skin, plus quick add-ons. Every service starts with a consultation.</p>
      </Banner>
      <section className={`${wrap} py-16 md:py-24`}>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className={wrap}><H2>Price list</H2><div className="mt-10"><PriceList /></div></div>
      </section>
      <Book />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Page current="service">
      <Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}>
        <p className="mt-4 text-lg text-white/85">{s.price} · {s.duration}</p>
      </Banner>
      <section className={`${wrap} grid gap-12 py-16 lg:grid-cols-12 md:py-20`}>
        <div className="lg:col-span-8">
          <p className="text-xl leading-relaxed text-[#232020]/85">{s.standfirst}</p>
          <div className="mt-6 space-y-4 leading-relaxed text-[#232020]/80">{s.body.map((x) => <p key={x.slice(0, 20)}>{x}</p>)}</div>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className={`${serif} text-2xl`}>What&apos;s included</h2>
              <ul className="mt-4 space-y-2.5">{s.includes.map((x) => <li key={x} className="flex gap-3"><Check className="mt-1 size-4 shrink-0" style={{ color: plum }} aria-hidden /><span>{x}</span></li>)}</ul>
            </div>
            <div>
              <h2 className={`${serif} text-2xl`}>Good for</h2>
              <p className="mt-4 leading-relaxed text-[#232020]/80">{s.suits}</p>
            </div>
          </div>
          <div className="mt-12">
            <h2 className={`${serif} text-2xl`}>How the appointment goes</h2>
            <ol className="mt-4 divide-y divide-[#232020]/10 border-y border-[#232020]/10">
              {s.steps.map(([t, h, x]) => <li key={h} className="grid gap-1 py-4 sm:grid-cols-[5rem_10rem_1fr] sm:gap-4"><span className="text-sm text-[#232020]/55">{t}</span><span className="font-semibold">{h}</span><span className="text-[#232020]/75">{x}</span></li>)}
            </ol>
          </div>
          <div className="mt-12">
            <h2 className={`${serif} text-2xl`}>Aftercare</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">{s.aftercare.map(([h, x]) => <li key={h} className="rounded-[4px] bg-[#f3eee9] p-4"><p className="font-semibold">{h}</p><p className="mt-1 text-sm text-[#232020]/70">{x}</p></li>)}</ul>
          </div>
          <div className="mt-12">
            <h2 className={`${serif} text-2xl`}>Questions</h2>
            <div className="mt-4"><Questions name={`mv-${s.slug}`} items={s.faq as [string, string][]} /></div>
          </div>
        </div>
        <aside className="lg:col-span-4">
          <div className="sticky top-32 rounded-[4px] border border-[#232020]/10 bg-white p-6">
            <p className="text-sm text-[#232020]/60">Price</p>
            <p className={`${serif} text-3xl`}>{s.price}</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-[#232020]/70"><Clock className="size-4" aria-hidden /> {s.duration}</p>
            <Link href={`${to.contact}#book`} className="mt-6 block rounded-full bg-[#5b2a3c] py-3 text-center font-semibold text-white transition hover:bg-[#45202e]">Book this service</Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-full border border-[#232020]/20 py-3 text-center font-semibold">Ask on WhatsApp</a>
          </div>
        </aside>
      </section>
      <section className="bg-white py-16">
        <div className={wrap}>
          <H2>Other services</H2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">{others.map((o) => <ServiceCard key={o.slug} s={o} />)}</div>
        </div>
      </section>
      <Book preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.color} />
      <section className={`${wrap} grid gap-6 py-16 md:grid-cols-3`}>
        <div className="rounded-[4px] border border-[#232020]/10 bg-white p-6"><MapPin className="size-5" style={{ color: plum }} aria-hidden /><p className="mt-3 font-semibold">Address</p><p className="mt-1 text-[#232020]/75">{info.address}</p><p className="mt-2 text-sm text-[#232020]/60">First floor, no lift. Paid parking in the Khan Market lot.</p><a href={maps} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-[#5b2a3c] underline underline-offset-4">Open in Google Maps</a></div>
        <div className="rounded-[4px] border border-[#232020]/10 bg-white p-6"><Phone className="size-5" style={{ color: plum }} aria-hidden /><p className="mt-3 font-semibold">Phone, WhatsApp & email</p><a href={tel} className="mt-1 block text-[#232020]/75">{info.phone}</a><a href={wa} target="_blank" rel="noopener noreferrer" className="block text-[#232020]/75">WhatsApp us</a><a href={`mailto:${info.email}`} className="block break-all text-[#232020]/75">{info.email}</a></div>
        <div className="rounded-[4px] border border-[#232020]/10 bg-white p-6"><Clock className="size-5" style={{ color: plum }} aria-hidden /><p className="mt-3 font-semibold">Opening hours</p><Hours className="mt-1 text-sm" /></div>
      </section>
      <Book />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.bridal} />
      <section className={`${wrap} max-w-[860px] space-y-12 py-16 md:py-20`}>
        {Object.entries(letters).map(([group, items], gi) => (
          <div key={group}>
            <h2 className={`${serif} text-2xl`}>{group}</h2>
            <div className="mt-4"><Questions name={`mv-faq-${gi}`} items={items.map(([q, a]) => [q, a] as [string, string])} /></div>
          </div>
        ))}
        <p className="text-[#232020]/75">Still have a question? <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5b2a3c]">Message us on WhatsApp</a> or call {info.phone}.</p>
      </section>
      <Book />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <section className="border-b border-[#232020]/10 bg-white">
        <div className={`${wrap} py-12`}>
          <nav aria-label="Breadcrumb" className="text-sm text-[#232020]/60"><Link href={to.home} className="hover:text-[#232020]">Home</Link> / {title}</nav>
          <h1 className={`${serif} mt-2 text-4xl`}>{title}</h1>
          <p className="mt-2 text-[#232020]/60">Last updated {info.updated}</p>
        </div>
      </section>
      <section className={`${wrap} py-12 md:py-16`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-[4px] border border-[#232020]/10 bg-white p-5",
            tocTitle: "font-semibold",
            tocLink: "text-sm text-[#232020]/75 hover:text-[#5b2a3c]",
            section: "border-t border-[#232020]/10 py-8 first:border-0 first:pt-0",
            h2: "font-playfair text-2xl",
            num: "mr-2 text-[#232020]/50",
            p: "mt-3 leading-relaxed text-[#232020]/80",
            ul: "mt-3 list-disc space-y-1.5 pl-5",
            li: "leading-relaxed text-[#232020]/80",
          }}
        />
      </section>
    </Page>
  );
}

const site: SiteModule = {
  pages: {
    home: Home,
    about: About,
    services: Services,
    service: ServiceDetail,
    contact: Contact,
    faq: FaqPage,
    privacy: () => <Legal current="privacy" title="Privacy policy" sections={privacyPolicy(info)} />,
    terms: () => <Legal current="terms" title="Terms & conditions" sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
