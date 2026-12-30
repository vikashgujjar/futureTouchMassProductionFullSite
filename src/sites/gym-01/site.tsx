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
import { extra, faq, info, links, meets, p, plans, records, services, team, to, type Service } from "./data";

/*
 * Ironclad, the website. Written to look like a real neighbourhood strength gym's site: real photos of the floor,
 * membership prices in plain view, the timetable, the coaches with names, a free-session form, WhatsApp and phone
 * always in reach, and almost no animation.
 */

const wrap = "mx-auto max-w-[1200px] px-5 md:px-8";
const head = "font-oswald font-semibold uppercase tracking-[0.01em]";
const red = "#c8102e";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const wa = `https://wa.me/${info.phone.replace(/\D/g, "")}`;
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${info.legalName}, ${info.address}`)}`;
const navLinks = [{ label: "Home", href: to.home, key: "home" }, ...links];

const timetable: [string, string, string, string][] = [
  ["Monday – Friday", "5 am – 11 pm", "6 – 10 am, 5 – 10 pm", "Powerlifting, Olympic lifting, 1:1"],
  ["Saturday", "5 am – 11 pm", "6 am – 12 pm", "Strongman 8 am – 12 pm"],
  ["Sunday", "5 am – 11 pm", "6 – 10 am", "Barbell basics, open platform"],
];

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="flex items-center gap-2.5" aria-label="Ironclad Strength Club, home">
      <span aria-hidden className="grid size-9 place-items-center rounded-[3px] text-white" style={{ background: red }}><span className="font-oswald text-lg font-bold">IC</span></span>
      <span className="leading-none">
        <span className={`${head} block text-[22px] ${light ? "text-white" : ""}`}>Ironclad</span>
        <span className={`block text-[10px] font-semibold tracking-[0.18em] uppercase ${light ? "text-white/55" : "text-[#151515]/55"}`}>Strength Club · Andheri</span>
      </span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="hidden bg-[#151515] text-[13px] text-white/75 md:block">
        <div className={`${wrap} flex h-9 items-center justify-between`}>
          <span className="flex items-center gap-2"><Clock className="size-3.5" aria-hidden /> Open 7 days, 5 am – 11 pm · Marol, Andheri East</span>
          <span className="flex items-center gap-5">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white"><MessageCircle className="size-3.5" aria-hidden /> WhatsApp</a>
            <a href={tel} className="flex items-center gap-1.5 hover:text-white"><Phone className="size-3.5" aria-hidden /> {info.phone}</a>
          </span>
        </div>
      </div>
      <div className="border-b border-black/10 bg-white">
        <div className={`${wrap} flex h-[72px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {navLinks.slice(0, 4).map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`border-b-2 py-6 text-[15px] font-medium transition ${l.key === active ? "border-[#c8102e] text-[#151515]" : "border-transparent text-[#151515]/70 hover:text-[#151515]"}`}>{l.label}</Link>
            ))}
            <Link href={to.contact} aria-current={active === "contact" ? "page" : undefined} className={`border-b-2 py-6 text-[15px] font-medium transition ${active === "contact" ? "border-[#c8102e] text-[#151515]" : "border-transparent text-[#151515]/70 hover:text-[#151515]"}`}>Contact</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#trial`} className="hidden rounded-[3px] bg-[#c8102e] px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-[#a50d26] sm:inline-block">Book a free session</Link>
            <Menu
              id="ic-menu"
              links={navLinks}
              current={active}
              button={<span aria-hidden className="flex flex-col gap-[5px]">{[0, 1, 2].map((i) => <span key={i} className="block h-0.5 w-6 bg-[#151515]" />)}</span>}
              buttonClassName="lg:hidden grid size-11 place-items-center rounded-[3px] border border-black/15"
              panelClassName="bg-white p-6 text-[#151515]"
              top={<Logo />}
              closeClassName="rounded-[3px] border border-black/20 px-4 py-2 text-sm"
              linkClassName="block border-b border-black/10 py-4 text-xl font-medium"
              currentClassName="text-[#c8102e]"
              bottom={<div className="grid grid-cols-2 gap-3"><a href={tel} className="rounded-[3px] bg-[#c8102e] py-3.5 text-center font-semibold text-white">Call</a><a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-[3px] border border-black/20 py-3.5 text-center font-semibold">WhatsApp</a></div>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#151515] text-white/70">
      <div className={`${wrap} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4`}>
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">A strength gym for powerlifting, Olympic lifting and strongman in Marol, Andheri East. Beginners welcome.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Address</p>
          <p className="mt-3 text-sm leading-relaxed">{info.address}</p>
          <p className="mt-1 text-sm">Free parking inside the estate.</p>
          <a href={maps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-white underline underline-offset-4">Get directions</a>
        </div>
        <div>
          <p className="font-semibold text-white">Hours</p>
          <dl className="mt-3 space-y-1 text-sm">{info.hours.map(([k, v]) => <div key={k}><dt className="inline">{k}: </dt><dd className="inline text-white">{v}</dd></div>)}</dl>
          <a href={tel} className="mt-3 block text-sm text-white">{info.phone}</a>
          <a href={`mailto:${info.email}`} className="block text-sm">{info.email}</a>
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-white">Pages</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {[...navLinks, { label: "Privacy policy", href: to.privacy, key: "privacy" }, { label: "Terms & conditions", href: to.terms, key: "terms" }].map((l) => <li key={l.key}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10"><p className={`${wrap} py-5 text-xs text-white/45`}>© 2026 {info.legalName}. All rights reserved.</p></div>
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
    <section className="relative isolate bg-[#151515] text-white">
      <Photo photo={photo} alt="" priority sizes="100vw" frameClassName="absolute inset-0 -z-10" className="opacity-40" />
      <div className={`${wrap} py-14 md:py-20`}>
        <nav aria-label="Breadcrumb" className="text-sm text-white/70">
          <Link href={to.home} className="hover:text-white">Home</Link>
          {crumb.map(([label, href]) => <span key={label}> / {href ? <Link href={href} className="hover:text-white">{label}</Link> : <span className="text-white">{label}</span>}</span>)}
        </nav>
        <h1 className={`${head} mt-3 max-w-3xl text-[clamp(2.3rem,5.5vw,4rem)] leading-[1.05]`}>{title}</h1>
        {children}
      </div>
    </section>
  );
}

function H2({ children, sub, light }: { children: ReactNode; sub?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className={`${head} text-[clamp(1.9rem,3.6vw,2.7rem)] leading-tight`}>{children}</h2>
      {sub && <p className={`mt-3 text-lg ${light ? "text-white/70" : "text-[#151515]/70"}`}>{sub}</p>}
    </div>
  );
}

function Plans() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((pl) => (
        <div key={pl.n} className={`relative rounded-[4px] border bg-white p-7 ${pl.hot ? "border-[#c8102e] shadow-[0_8px_30px_rgb(0_0_0/0.08)]" : "border-black/12"}`}>
          {pl.hot && <span className="absolute -top-3 left-7 rounded-[3px] bg-[#c8102e] px-2.5 py-1 text-xs font-semibold text-white">Most popular</span>}
          <p className={`${head} text-2xl`}>{pl.n}</p>
          <p className="mt-3"><span className="text-4xl font-bold">{pl.pr}</span> <span className="text-[#151515]/60">/ month</span></p>
          <ul className="mt-6 space-y-2.5">{pl.f.map((f) => <li key={f} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0" style={{ color: red }} aria-hidden /><span>{f}</span></li>)}</ul>
          <Link href={`${to.contact}#trial`} className={`mt-7 block rounded-[3px] py-3 text-center font-semibold transition ${pl.hot ? "bg-[#c8102e] text-white hover:bg-[#a50d26]" : "border border-black/20 hover:border-black"}`}>Start with a free session</Link>
        </div>
      ))}
    </div>
  );
}

function Timetable() {
  return (
    <div className="overflow-x-auto rounded-[4px] border border-black/12 bg-white">
      <table className="w-full min-w-[620px] text-left">
        <thead className="bg-[#f4f4f2] text-sm"><tr><th className="px-5 py-3 font-semibold">Day</th><th className="px-5 py-3 font-semibold">Open gym</th><th className="px-5 py-3 font-semibold">Coaches on the floor</th><th className="px-5 py-3 font-semibold">Classes</th></tr></thead>
        <tbody>{timetable.map((r) => <tr key={r[0]} className="border-t border-black/10">{r.map((c, i) => <td key={c} className={`px-5 py-3.5 ${i === 0 ? "font-semibold" : "text-[#151515]/75"}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Coaches() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {team.map((t) => (
        <figure key={t.n} className="grid grid-cols-[120px_1fr] items-center gap-5 rounded-[4px] border border-black/10 bg-white p-4 sm:grid-cols-[150px_1fr]">
          <Photo photo={t.photo} sizes="150px" frameClassName="aspect-square rounded-[3px]" />
          <figcaption><span className="block text-xl font-semibold">{t.n}</span><span className="text-[#151515]/65">{t.r}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

function Trial({ preset }: { preset?: string }) {
  return (
    <section id="trial" className="scroll-mt-28 bg-[#151515] py-16 text-white md:py-20">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <H2 light sub="Come in for one hour with a coach. We'll take you through the squat, bench press and deadlift and show you around. No joining fee, no pressure.">Book a free session</H2>
          <ul className="mt-6 space-y-2 text-white/80">
            {["Bring flat shoes and water", "Belts and chalk provided", "Lockers and showers on site"].map((x) => <li key={x} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-[#ff4d63]" aria-hidden />{x}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={tel} className="flex items-center gap-2 rounded-[3px] bg-white px-5 py-2.5 font-semibold text-[#151515]"><Phone className="size-4" aria-hidden /> Call us</a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-[3px] border border-white/30 px-5 py-2.5 font-semibold"><MessageCircle className="size-4" aria-hidden /> WhatsApp</a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[4px] bg-white p-6 text-[#151515] md:p-8">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Mobile number", type: "tel", required: true, half: true },
                { name: "interest", label: "I'm interested in", type: "select", options: [...services.map((s) => s.name), "Not sure yet"], defaultValue: preset ?? services[4].name, half: true },
                { name: "level", label: "Experience", type: "select", options: ["Never lifted", "Under 1 year", "1–3 years", "3+ years"], half: true },
                { name: "date", label: "Preferred date", type: "date", required: true, half: true },
                { name: "time", label: "Preferred time", type: "select", options: ["Morning (6 – 10 am)", "Evening (5 – 10 pm)", "Saturday morning"], half: true },
                { name: "notes", label: "Injuries or anything we should know (optional)", type: "textarea", rows: 3 },
              ]}
              submitLabel="Book my free session"
              successTitle="You're booked in!"
              successMessage="A coach will call or WhatsApp you today to confirm the time."
              labelClassName="text-sm font-medium text-[#151515]/80"
              inputClassName="mt-1 w-full rounded-[3px] border border-black/20 bg-white px-3 py-2.5 outline-none transition focus:border-[#c8102e] focus:ring-2 focus:ring-[#c8102e]/15"
              buttonClassName="w-full rounded-[3px] bg-[#c8102e] px-6 py-3.5 font-semibold text-white transition hover:bg-[#a50d26]"
              successClassName="p-8 text-center [&_h3]:font-oswald [&_h3]:text-3xl [&_h3]:uppercase"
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
      className="divide-y divide-black/10 rounded-[4px] border border-black/12 bg-white"
      itemClassName="px-5"
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-4 text-lg font-medium"
      answerClassName="pb-5 leading-relaxed text-[#151515]/75"
      icon={<span aria-hidden className="text-2xl leading-none transition group-open:rotate-45" style={{ color: red }}>+</span>}
    />
  );
}

function ProgramCard({ s }: { s: Service }) {
  return (
    <Link href={to.service(s.slug)} className="group flex flex-col overflow-hidden rounded-[4px] border border-black/10 bg-white transition hover:shadow-[0_8px_30px_rgb(0_0_0/0.08)]">
      <Photo photo={s.photo} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" frameClassName="aspect-[3/2]" className="transition duration-500 group-hover:scale-[1.03]" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-[#151515]/55">{s.lifts}</p>
        <p className={`${head} mt-1 text-2xl group-hover:text-[#c8102e]`}>{s.name}</p>
        <p className="mt-2 flex-1 text-[#151515]/70">{s.line}</p>
        <p className="mt-4 flex items-center justify-between border-t border-black/10 pt-4 text-sm"><span className="font-semibold">{s.price}</span><span className="inline-flex items-center gap-1 font-semibold" style={{ color: red }}>Details <ArrowRight className="size-4" aria-hidden /></span></p>
      </div>
    </Link>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative isolate bg-[#151515] text-white">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0 -z-10" className="opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className={`${wrap} py-24 md:py-36`}>
          <p className="font-semibold text-[#ff4d63]">Strength gym in Andheri East, Mumbai</p>
          <h1 className={`${head} mt-3 max-w-2xl text-[clamp(2.8rem,7vw,5.2rem)] leading-[1]`}>Get strong. Properly coached.</h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">Powerlifting, Olympic lifting and strongman, with coaches on the floor every morning and evening. Never lifted before? Your first three sessions are coached and free.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`${to.contact}#trial`} className="rounded-[3px] bg-[#c8102e] px-6 py-3.5 font-semibold text-white transition hover:bg-[#a50d26]">Book a free session</Link>
            <Link href={`${to.services}#prices`} className="rounded-[3px] border border-white/40 px-6 py-3.5 font-semibold transition hover:bg-white hover:text-[#151515]">See membership prices</Link>
          </div>
        </div>
      </section>
      <section className="border-b border-black/10 bg-white">
        <div className={`${wrap} grid divide-black/10 sm:grid-cols-3 sm:divide-x`}>
          {[["Open 7 days", "5 am – 11 pm"], ["From ₹3,500 / month", "No joining fee"], ["Free parking", "Marol Industrial Estate"]].map(([a, b]) => <div key={a} className="py-5 sm:px-6 sm:first:pl-0"><p className="font-semibold">{a}</p><p className="text-sm text-[#151515]/60">{b}</p></div>)}
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <H2 sub="Pick one, or mix them. Every programme is coached.">Training at Ironclad</H2>
          <Link href={to.services} className="inline-flex items-center gap-2 font-semibold hover:underline" style={{ color: red }}>All training & prices <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.slice(0, 3).map((s) => <ProgramCard key={s.slug} s={s} />)}</div>
      </section>

      <section className="bg-[#f4f4f2] py-16 md:py-24">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-[4px]" />
          <div>
            <H2>Built for lifting</H2>
            <p className="mt-5 text-lg leading-relaxed text-[#151515]/80">Twenty-four lifting platforms with bumper plates, competition bars and benches, a full rack line, and a strongman yard with stones, yokes and sleds. Belts, wraps and chalk are on the floor for everyone.</p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-[#151515]/80">{["24 lifting platforms", "Competition bars & plates", "Strongman yard", "Lockers & showers"].map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0" style={{ color: red }} aria-hidden />{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="prices" className={`${wrap} scroll-mt-28 py-16 md:py-24`}>
        <H2 sub="Paid monthly. Pause up to 60 days a year. Cancel with 30 days' notice.">Membership</H2>
        <div className="mt-10"><Plans /></div>
      </section>

      <section className="bg-[#f4f4f2] py-16 md:py-24">
        <div className={wrap}>
          <H2 sub="Coaches are on the floor at these times. Open gym all day.">Timetable</H2>
          <div className="mt-8"><Timetable /></div>
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24`}>
        <H2>Your coaches</H2>
        <div className="mt-10"><Coaches /></div>
      </section>

      <Trial />
    </Page>
  );
}

function About() {
  return (
    <Page current="about">
      <Banner title="About Ironclad" crumb={[["About us"]]} photo={extra.floor} />
      <section className={`${wrap} grid gap-12 py-16 md:grid-cols-12 md:py-24`}>
        <div className="md:col-span-7">
          <H2>A gym for people who want to lift</H2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#151515]/80">
            <p>Ironclad is a strength gym in an industrial unit in Marol. No mirrors on every wall and no music you can&apos;t talk over: just platforms, racks, bars and coaches who know how to use them.</p>
            <p>Our members range from teenagers learning their first squat to lifters competing at national level. Everybody starts the same way, with three coached sessions, and everybody gets the same attention on the floor.</p>
          </div>
        </div>
        <div className="md:col-span-5"><Photo photo={extra.womanLift} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[4/5] rounded-[4px]" /></div>
      </section>
      <section className="bg-[#f4f4f2] py-16 md:py-24">
        <div className={wrap}>
          <H2 sub="Members' best lifts in our in-house meets.">Club records</H2>
          <div className="mt-8 overflow-x-auto rounded-[4px] border border-black/12 bg-white">
            <table className="w-full min-w-[480px] text-left">
              <thead className="bg-[#f4f4f2] text-sm"><tr><th className="px-5 py-3 font-semibold">Lift</th><th className="px-5 py-3 font-semibold">Weight</th><th className="px-5 py-3 font-semibold">Lifter</th></tr></thead>
              <tbody>{records.map(([l, kg, w]) => <tr key={l} className="border-t border-black/10"><td className="px-5 py-3.5 font-semibold">{l}</td><td className="px-5 py-3.5">{kg} kg</td><td className="px-5 py-3.5 text-[#151515]/70">{w}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>
      <section className={`${wrap} py-16 md:py-24`}>
        <H2>Upcoming in-house meets</H2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">{meets.map(([d, n, x]) => <li key={n} className="rounded-[4px] border border-black/10 bg-white p-5"><p className="text-sm font-semibold" style={{ color: red }}>{d}</p><p className="mt-1 text-lg font-semibold">{n}</p><p className="text-[#151515]/65">{x}</p></li>)}</ul>
      </section>
      <section className="bg-[#f4f4f2] py-16 md:py-24"><div className={wrap}><H2>Your coaches</H2><div className="mt-10"><Coaches /></div></div></section>
      <Trial />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Banner title="Training & prices" crumb={[["Training & prices"]]} photo={extra.equipment}>
        <p className="mt-4 max-w-xl text-lg text-white/85">Five ways to train. All of them coached, all of them open to beginners.</p>
      </Banner>
      <section className={`${wrap} py-16 md:py-24`}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map((s) => <ProgramCard key={s.slug} s={s} />)}</div>
      </section>
      <section id="prices" className="scroll-mt-28 bg-[#f4f4f2] py-16 md:py-24">
        <div className={wrap}><H2 sub="Paid monthly. Pause up to 60 days a year. Cancel with 30 days' notice.">Membership</H2><div className="mt-10"><Plans /></div></div>
      </section>
      <section className={`${wrap} py-16 md:py-24`}>
        <H2>Timetable</H2>
        <div className="mt-8"><Timetable /></div>
      </section>
      <Trial />
    </Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  const others = services.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <Page current="service">
      <Banner title={s.name} crumb={[["Training & prices", to.services], [s.name]]} photo={s.photo}>
        <p className="mt-4 text-lg text-white/85">{s.lifts} · {s.price}</p>
      </Banner>
      <section className={`${wrap} grid gap-12 py-16 lg:grid-cols-12 md:py-20`}>
        <div className="lg:col-span-8">
          <p className="text-xl leading-relaxed text-[#151515]/85">{s.lead}</p>
          <h2 className={`${head} mt-12 text-2xl`}>What you get</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">{s.gets.map((x) => <li key={x} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0" style={{ color: red }} aria-hidden />{x}</li>)}</ul>
          <h2 className={`${head} mt-12 text-2xl`}>A typical week</h2>
          <div className="mt-4 overflow-x-auto rounded-[4px] border border-black/12">
            <table className="w-full min-w-[440px] text-left">
              <thead className="bg-[#f4f4f2] text-sm"><tr><th className="px-5 py-3 font-semibold">Part</th><th className="px-5 py-3 font-semibold">Work</th><th className="px-5 py-3 font-semibold">Sets / time</th></tr></thead>
              <tbody>{s.block.map(([a, b, c]) => <tr key={a} className="border-t border-black/10"><td className="px-5 py-3 font-semibold">{a}</td><td className="px-5 py-3">{b}</td><td className="px-5 py-3 text-[#151515]/70">{c}</td></tr>)}</tbody>
            </table>
          </div>
          <h2 className={`${head} mt-12 text-2xl`}>Questions</h2>
          <div className="mt-4"><Questions name={`ic-${s.slug}`} items={s.faq} /></div>
        </div>
        <aside className="lg:col-span-4">
          <div className="sticky top-32 rounded-[4px] border border-black/12 bg-white p-6">
            <p className="text-sm text-[#151515]/60">Price</p>
            <p className={`${head} text-3xl`}>{s.price}</p>
            <p className="mt-3 text-sm text-[#151515]/70">Includes open-gym access, 5 am – 11 pm, 7 days.</p>
            <Link href={`${to.contact}#trial`} className="mt-6 block rounded-[3px] bg-[#c8102e] py-3 text-center font-semibold text-white transition hover:bg-[#a50d26]">Book a free session</Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-[3px] border border-black/20 py-3 text-center font-semibold">Ask on WhatsApp</a>
          </div>
        </aside>
      </section>
      <section className="bg-[#f4f4f2] py-16">
        <div className={wrap}><H2>Other training</H2><div className="mt-8 grid gap-6 sm:grid-cols-3">{others.map((o) => <ProgramCard key={o.slug} s={o} />)}</div></div>
      </section>
      <Trial preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Banner title="Contact us" crumb={[["Contact"]]} photo={extra.dumbbells} />
      <section className={`${wrap} grid gap-6 py-16 md:grid-cols-3`}>
        <div className="rounded-[4px] border border-black/10 bg-white p-6"><MapPin className="size-5" style={{ color: red }} aria-hidden /><p className="mt-3 font-semibold">Address</p><p className="mt-1 text-[#151515]/75">{info.address}</p><p className="mt-2 text-sm text-[#151515]/60">Free parking inside the estate. 10 minutes&apos; walk from Marol Naka metro.</p><a href={maps} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold underline underline-offset-4" style={{ color: red }}>Open in Google Maps</a></div>
        <div className="rounded-[4px] border border-black/10 bg-white p-6"><Phone className="size-5" style={{ color: red }} aria-hidden /><p className="mt-3 font-semibold">Phone, WhatsApp & email</p><a href={tel} className="mt-1 block text-[#151515]/75">{info.phone}</a><a href={wa} target="_blank" rel="noopener noreferrer" className="block text-[#151515]/75">WhatsApp us</a><a href={`mailto:${info.email}`} className="block break-all text-[#151515]/75">{info.email}</a></div>
        <div className="rounded-[4px] border border-black/10 bg-white p-6"><Clock className="size-5" style={{ color: red }} aria-hidden /><p className="mt-3 font-semibold">Hours</p><dl className="mt-1 space-y-2 text-sm">{info.hours.map(([k, v]) => <div key={k}><dt className="text-[#151515]/60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
      </section>
      <Trial />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={extra.ropes} />
      <section className={`${wrap} max-w-[860px] space-y-12 py-16 md:py-20`}>
        {Object.entries(faq).map(([group, items], gi) => (
          <div key={group}><h2 className={`${head} text-2xl`}>{group}</h2><div className="mt-4"><Questions name={`ic-faq-${gi}`} items={items} /></div></div>
        ))}
        <p className="text-[#151515]/75">Another question? <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold" style={{ color: red }}>WhatsApp us</a> or call {info.phone}.</p>
      </section>
      <Trial />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <section className="border-b border-black/10 bg-[#f4f4f2]">
        <div className={`${wrap} py-12`}>
          <nav aria-label="Breadcrumb" className="text-sm text-[#151515]/60"><Link href={to.home} className="hover:text-[#151515]">Home</Link> / {title}</nav>
          <h1 className={`${head} mt-2 text-4xl`}>{title}</h1>
          <p className="mt-2 text-[#151515]/60">Last updated {info.updated}</p>
        </div>
      </section>
      <section className={`${wrap} py-12 md:py-16`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-[4px] border border-black/10 bg-[#f4f4f2] p-5",
            tocTitle: "font-semibold",
            tocLink: "text-sm text-[#151515]/75 hover:text-[#c8102e]",
            section: "border-t border-black/10 py-8 first:border-0 first:pt-0",
            h2: "font-oswald text-2xl font-semibold uppercase",
            num: "mr-2 text-[#151515]/45",
            p: "mt-3 leading-relaxed text-[#151515]/80",
            ul: "mt-3 list-disc space-y-1.5 pl-5",
            li: "leading-relaxed text-[#151515]/80",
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
