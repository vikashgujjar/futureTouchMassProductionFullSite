import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { ContactForm } from "@/components/ui/ContactForm";
import { LegalArticle } from "@/components/site/LegalArticle";
import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { PageKey, SiteModule } from "@/types/site";
import { Menu } from "../kit/Menu";
import { Faq } from "../kit/Faq";
import { faq, fullMenu, info, links, p, reviews, services, sunday, to, type Service } from "./data";

/*
 * Trattoria Nonna, the website. Built to look like a real neighbourhood restaurant's site rather than a showpiece:
 * photographs do the work, the menu is a plain priced list with Indian veg / non-veg marks, opening hours and the
 * phone number are always one glance away, inner pages open on a photo banner with a breadcrumb, and there is almost
 * no animation.
 */

const wrap = "mx-auto max-w-[1180px] px-5 md:px-8";
const serif = "font-lora";
const tel = `tel:${info.phone.replace(/\s/g, "")}`;
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${info.business}, ${info.address}`)}`;
const red = "#b5452b";

/* ───────────────────────── Pieces ───────────────────────── */

/** The Indian veg (green dot in a square) or non-veg (brown triangle in a square) mark. */
function Mark({ veg }: { veg: boolean }) {
  return (
    <span className={`inline-grid size-[14px] shrink-0 place-items-center border-[1.5px] ${veg ? "border-[#1a8a3a]" : "border-[#8b3a1e]"}`} role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"}>
      {veg ? <span className="size-[6px] rounded-full bg-[#1a8a3a]" /> : <span className="size-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-[#8b3a1e]" />}
    </span>
  );
}

function MenuSection({ title, items }: { title: string; items: [string, string, string, boolean][] }) {
  return (
    <div>
      <h3 className={`${serif} border-b border-[#2a211b]/15 pb-2 text-2xl`}>{title}</h3>
      <ul className="mt-2">
        {items.map(([n, x, pr, veg]) => (
          <li key={n} className="flex gap-3 border-b border-dashed border-[#2a211b]/12 py-3">
            <span className="pt-1"><Mark veg={veg} /></span>
            <span className="min-w-0 flex-1"><span className="font-semibold">{n}</span><span className="block text-sm text-[#2a211b]/65">{x}</span></span>
            <span className="font-semibold">{pr}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FullMenu({ only }: { only?: string[] }) {
  const list = only ? fullMenu.filter(([t]) => only.includes(t)) : fullMenu;
  return (
    <div>
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">{list.map(([t, items]) => <MenuSection key={t} title={t} items={items} />)}</div>
      <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#2a211b]/60"><span className="flex items-center gap-2"><Mark veg /> Vegetarian</span><span className="flex items-center gap-2"><Mark veg={false} /> Non-vegetarian</span><span>Prices in ₹, GST extra. Gluten-free penne on request.</span></p>
    </div>
  );
}

function Hours({ className = "" }: { className?: string }) {
  return (
    <dl className={`divide-y divide-[#2a211b]/10 ${className}`}>
      {info.hours.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-[#2a211b]/70">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}
    </dl>
  );
}

function Reviews() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {reviews.map(([q, who]) => (
        <figure key={who} className="rounded-[6px] bg-white p-6 shadow-[0_1px_3px_rgb(0_0_0/0.08)]">
          <p aria-hidden className="text-[#e0a526]">★★★★★</p>
          <blockquote className="mt-3 leading-relaxed text-[#2a211b]/85">&ldquo;{q}&rdquo;</blockquote>
          <figcaption className="mt-4 text-sm font-semibold">{who}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Gallery() {
  const ph = [p.gallery[3], p.gallery[1], p.about, p.gallery[0], p.s.chef, p.gallery[5]];
  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
      {ph.map((x, i) => <Photo key={i} photo={x} sizes="(min-width:768px) 33vw, 50vw" frameClassName="aspect-[4/3] rounded-[4px]" />)}
    </div>
  );
}

/* ───────────────────────── Frame ───────────────────────── */

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href={to.home} className="leading-none" aria-label="Trattoria Nonna, home">
      <span className={`${serif} block text-[26px] font-semibold ${light ? "text-white" : "text-[#2a211b]"}`}>Trattoria Nonna</span>
      <span className={`mt-1 block text-[11px] tracking-[0.18em] uppercase ${light ? "text-white/60" : "text-[#2a211b]/55"}`}>Italian kitchen · Indiranagar</span>
    </Link>
  );
}

function Header({ current }: { current: PageKey }) {
  const active = current === "service" ? "services" : current;
  return (
    <header className="sh">
      <div className="hidden bg-[#2a211b] text-[13px] text-white/80 md:block">
        <div className={`${wrap} flex h-9 items-center justify-between`}>
          <span className="flex items-center gap-2"><Clock className="size-3.5" aria-hidden /> Tue – Sun · Lunch 12 – 3:30 pm · Dinner 7 – 11 pm · Closed Mondays</span>
          <a href={tel} className="flex items-center gap-2 hover:text-white"><Phone className="size-3.5" aria-hidden /> {info.phone}</a>
        </div>
      </div>
      <div className="border-b border-[#2a211b]/10 bg-white">
        <div className={`${wrap} flex h-[76px] items-center justify-between gap-4`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {[{ label: "Home", href: to.home, key: "home" }, ...links.slice(0, 3)].map((l) => (
              <Link key={l.key} href={l.href} aria-current={l.key === active ? "page" : undefined} className={`py-2 text-[15px] transition ${l.key === active ? "font-semibold text-[#b5452b]" : "text-[#2a211b]/75 hover:text-[#2a211b]"}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={`${to.contact}#book`} aria-current={active === "contact" ? "page" : undefined} className="hidden rounded-[4px] bg-[#b5452b] px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-[#933620] sm:inline-block">Book a table</Link>
            <Menu
              id="nt-menu"
              links={[{ label: "Home", href: to.home, key: "home" }, ...links]}
              current={active}
              button={<span aria-hidden className="flex flex-col gap-[5px]">{[0, 1, 2].map((i) => <span key={i} className="block h-0.5 w-6 bg-[#2a211b]" />)}</span>}
              buttonClassName="lg:hidden grid size-11 place-items-center rounded-[4px] border border-[#2a211b]/15"
              panelClassName="bg-white p-6 text-[#2a211b]"
              top={<Logo />}
              closeClassName="rounded-[4px] border border-[#2a211b]/20 px-4 py-2 text-sm"
              linkClassName="block border-b border-[#2a211b]/10 py-4 text-xl"
              currentClassName="font-semibold text-[#b5452b]"
              bottom={<div className="space-y-3"><a href={tel} className="block rounded-[4px] bg-[#b5452b] py-3.5 text-center font-semibold text-white">Call {info.phone}</a><p className="text-center text-sm text-[#2a211b]/60">Tue – Sun · Closed Mondays</p></div>}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2a211b] text-white/75">
      <div className={`${wrap} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4`}>
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">A family-run Italian kitchen cooking from Nonna Lucia&apos;s recipes, with pasta made fresh every morning.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Visit</p>
          <p className="mt-3 text-sm leading-relaxed">{info.address}</p>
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

/** Inner-page banner: a photo, the page title and a breadcrumb. */
function Banner({ title, crumb, photo, children }: { title: ReactNode; crumb: [string, string?][]; photo: Service["photo"]; children?: ReactNode }) {
  return (
    <section className="relative isolate bg-[#2a211b] text-white">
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
      {sub && <p className="mt-3 text-lg text-[#2a211b]/70">{sub}</p>}
    </div>
  );
}

function Book({ preset }: { preset?: string }) {
  return (
    <section id="book" className="scroll-mt-28 bg-[#f1ebe1] py-16 md:py-20">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <H2 sub="Book online and we'll confirm by SMS within a few hours. For tables of 8 or more, please call us.">Book a table</H2>
          <div className="mt-8 rounded-[6px] bg-white p-6">
            <p className="font-semibold">Opening hours</p>
            <Hours className="mt-2" />
            <a href={tel} className="mt-5 flex items-center gap-2 font-semibold text-[#b5452b]"><Phone className="size-4" aria-hidden /> {info.phone}</a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[6px] bg-white p-6 shadow-[0_1px_3px_rgb(0_0_0/0.08)] md:p-8">
            <ContactForm
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Mobile number", type: "tel", required: true, half: true },
                { name: "date", label: "Date", type: "date", required: true, half: true },
                { name: "time", label: "Time", type: "select", options: ["12:30 pm", "1:30 pm", "2:30 pm", "7:30 pm", "8:30 pm", "9:30 pm"], half: true },
                { name: "guests", label: "Number of guests", type: "select", options: ["1", "2", "3", "4", "5", "6", "7"], defaultValue: "2", half: true },
                { name: "for", label: "Booking for", type: "select", options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
                { name: "notes", label: "Allergies or special requests (optional)", type: "textarea", rows: 3 },
              ]}
              submitLabel="Request booking"
              successTitle="Thank you!"
              successMessage="We've received your request and will confirm by SMS shortly."
              labelClassName="text-sm font-medium text-[#2a211b]/80"
              inputClassName="mt-1 w-full rounded-[4px] border border-[#2a211b]/20 bg-white px-3 py-2.5 outline-none transition focus:border-[#b5452b] focus:ring-2 focus:ring-[#b5452b]/15"
              buttonClassName="w-full rounded-[4px] bg-[#b5452b] px-6 py-3.5 font-semibold text-white transition hover:bg-[#933620]"
              successClassName="p-8 text-center [&_h3]:font-lora [&_h3]:text-3xl"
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
      className="divide-y divide-[#2a211b]/12 border-y border-[#2a211b]/12"
      itemClassName=""
      summaryClassName="flex cursor-pointer items-center justify-between gap-4 py-4 text-lg font-medium"
      answerClassName="pb-5 leading-relaxed text-[#2a211b]/75"
      icon={<span aria-hidden className="text-2xl leading-none text-[#b5452b] transition group-open:rotate-45">+</span>}
    />
  );
}

/** A service shown as an alternating row. */
function Row({ s, i }: { s: Service; i: number }) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <Photo photo={s.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName={`aspect-[4/3] rounded-[6px] ${i % 2 ? "md:order-2" : ""}`} />
      <div>
        <h2 className={`${serif} text-3xl`}>{s.name}</h2>
        <p className="mt-3 text-lg leading-relaxed text-[#2a211b]/75">{s.lead}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">{s.facts.slice(0, 2).map(([k, v]) => <div key={k} className="rounded-[4px] bg-[#f1ebe1] px-3 py-2"><dt className="text-[#2a211b]/60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
        <Link href={to.service(s.slug)} className="mt-6 inline-flex items-center gap-2 font-semibold text-[#b5452b] hover:underline">More details <ArrowRight className="size-4" aria-hidden /></Link>
      </div>
    </article>
  );
}

/* ───────────────────────── Pages ───────────────────────── */

function Home() {
  return (
    <Page current="home">
      <section className="relative isolate min-h-[560px] bg-[#2a211b] text-white md:min-h-[640px]">
        <Photo photo={p.hero} alt="" priority sizes="100vw" frameClassName="absolute inset-0 -z-10" className="opacity-55" />
        <div className={`${wrap} flex min-h-[560px] flex-col justify-center py-20 md:min-h-[640px]`}>
          <p className="text-sm font-semibold tracking-wide text-white/80">Italian restaurant in Indiranagar, Bengaluru</p>
          <h1 className={`${serif} mt-3 max-w-2xl text-[clamp(2.6rem,6vw,4.4rem)] leading-[1.08]`}>Fresh pasta, made every morning.</h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">Home-style Italian cooking from Nonna Lucia&apos;s recipes. Lunch and dinner, Tuesday to Sunday, and a family lunch every Sunday.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`${to.contact}#book`} className="rounded-[4px] bg-[#b5452b] px-6 py-3.5 font-semibold transition hover:bg-[#933620]">Book a table</Link>
            <Link href={to.service("la-cucina")} className="rounded-[4px] bg-white px-6 py-3.5 font-semibold text-[#2a211b] transition hover:bg-white/85">See the menu</Link>
          </div>
        </div>
      </section>

      <section className={`${wrap} relative z-10 -mt-12`}>
        <div className="grid divide-y divide-[#2a211b]/10 rounded-[6px] bg-white shadow-[0_8px_30px_rgb(0_0_0/0.08)] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="flex gap-4 p-6"><Clock className="mt-0.5 size-5 shrink-0" style={{ color: red }} aria-hidden /><div><p className="font-semibold">Opening hours</p><p className="mt-1 text-sm text-[#2a211b]/70">Tue – Sun, 12 – 3:30 pm and 7 – 11 pm. Closed Mondays.</p></div></div>
          <div className="flex gap-4 p-6"><MapPin className="mt-0.5 size-5 shrink-0" style={{ color: red }} aria-hidden /><div><p className="font-semibold">12th Main, Indiranagar</p><a href={maps} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm text-[#2a211b]/70 underline underline-offset-4">Get directions</a></div></div>
          <div className="flex gap-4 p-6"><Phone className="mt-0.5 size-5 shrink-0" style={{ color: red }} aria-hidden /><div><p className="font-semibold">Reservations</p><a href={tel} className="mt-1 block text-sm text-[#2a211b]/70">{info.phone}</a></div></div>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2 md:py-24`}>
        <Photo photo={p.tall} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5] rounded-[6px] md:aspect-[5/6]" />
        <div>
          <H2>Welcome to our family&apos;s kitchen</H2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#2a211b]/80">
            <p>My grandmother, Nonna Lucia, moved from Bologna to Bengaluru in 1994 with a rolling pin and a notebook full of recipes. We still cook from that notebook every day.</p>
            <p>The pasta is rolled at 9 every morning in the front window, the ragù cooks for six hours, and if you finish your pasta and want more, the second helping is on us.</p>
          </div>
          <p className="mt-6 font-semibold">Marco <span className="font-normal text-[#2a211b]/60">· Head chef, and Nonna&apos;s grandson</span></p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <H2 sub="A few dishes from our menu. The full menu changes a little with the seasons.">From the menu</H2>
            <Link href={to.service("la-cucina")} className="inline-flex items-center gap-2 font-semibold text-[#b5452b] hover:underline">Full menu <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="mt-10"><FullMenu only={["Pasta", "Pizza"]} /></div>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2 md:py-24`}>
        <div className="md:order-2"><Photo photo={p.cta} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-[6px]" /></div>
        <div>
          <H2>Sunday family lunch</H2>
          <p className="mt-4 text-lg leading-relaxed text-[#2a211b]/80">Every Sunday from noon we set long tables and serve four courses to share. ₹1,450 per person, and children under 10 eat free.</p>
          <ol className="mt-6 space-y-3">{sunday.map(([c, x]) => <li key={c} className="flex gap-4"><span className="w-24 shrink-0 font-semibold">{c}</span><span className="text-[#2a211b]/75">{x}</span></li>)}</ol>
          <Link href={to.service("pranzo-della-domenica")} className="mt-7 inline-block rounded-[4px] border border-[#2a211b]/25 px-5 py-3 font-semibold transition hover:border-[#2a211b]">About Sunday lunch</Link>
        </div>
      </section>

      <section className="bg-[#f1ebe1] py-16 md:py-24">
        <div className={wrap}>
          <H2 center>What our guests say</H2>
          <div className="mt-10"><Reviews /></div>
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24`}>
        <H2 sub="Our dining room, our kitchen and some of our favourite plates.">A look inside</H2>
        <div className="mt-8"><Gallery /></div>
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
          <H2>A rolling pin and a notebook</H2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#2a211b]/80">
            <p>Nonna Lucia came from Bologna to Bengaluru in 1994, carrying the rolling pin and the notebook she had cooked from all her life. Her grandchildren opened Trattoria Nonna on 12th Main to cook from that notebook for everyone else.</p>
            <p>We use bronze-die pasta, Italian 00 flour and local eggs. Fresh pasta is rolled every morning at 9 in the front window, the ragù never cooks for less than six hours, and Marco writes the day&apos;s specials on the board by the door before we open.</p>
            <p>It&apos;s a small room, it gets loud on weekends, and we like it that way.</p>
          </div>
        </div>
        <div className="md:col-span-5"><Photo photo={p.tall} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[4/5] rounded-[6px]" /><p className="mt-3 text-sm text-[#2a211b]/60">In the kitchen before lunch service</p></div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className={wrap}>
          <H2>A day in our kitchen</H2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {[["9:00 am", "Fresh pasta is rolled in the front window."], ["10:00 am", "Marco writes the specials board."], ["12 noon", "Doors open for lunch."], ["7:00 pm", "Dinner service, until 11."]].map(([t, x]) => (
              <li key={t} className="border-t-2 pt-4" style={{ borderColor: red }}><p className="font-semibold">{t}</p><p className="mt-1 text-[#2a211b]/75">{x}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className={`${wrap} py-16 md:py-24`}>
        <H2 center>What our guests say</H2>
        <div className="mt-10"><Reviews /></div>
      </section>
      <Book />
    </Page>
  );
}

function Services() {
  return (
    <Page current="services">
      <Banner title="Menu & dining" crumb={[["Menu & dining"]]} photo={p.gallery[4]}>
        <p className="mt-4 max-w-xl text-lg text-white/85">Lunch and dinner, daily specials, Sunday family lunch, fresh pasta to take home and long tables for celebrations.</p>
      </Banner>
      <section className={`${wrap} space-y-16 py-16 md:space-y-24 md:py-24`}>{services.map((s, i) => <Row key={s.slug} s={s} i={i} />)}</section>
      <section className="bg-white py-16 md:py-24">
        <div className={wrap}><H2>Our menu</H2><div className="mt-10"><FullMenu /></div></div>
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
      <Banner title={s.name} crumb={[["Menu & dining", to.services], [s.name]]} photo={s.photo} />
      <section className={`${wrap} grid gap-12 py-16 lg:grid-cols-12 md:py-20`}>
        <div className="lg:col-span-8">
          <p className="text-xl leading-relaxed text-[#2a211b]/85">{s.lead}</p>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-[6px] border border-[#2a211b]/12 bg-[#2a211b]/12 sm:grid-cols-2">
            {s.facts.map(([k, v]) => <div key={k} className="bg-white px-5 py-4"><dt className="text-sm text-[#2a211b]/60">{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>)}
          </dl>
          {s.slug === "la-cucina" && <div className="mt-12"><FullMenu /></div>}
          {(s.slug === "pranzo-della-domenica" || s.slug === "tavolata") && (
            <div className="mt-12">
              <h2 className={`${serif} text-2xl`}>What&apos;s served</h2>
              <ol className="mt-4 space-y-3">{sunday.map(([c, x]) => <li key={c} className="flex gap-4 border-b border-[#2a211b]/10 pb-3"><span className="w-24 shrink-0 font-semibold">{c}</span><span className="text-[#2a211b]/75">{x}</span></li>)}</ol>
            </div>
          )}
          <div className="mt-12">
            <h2 className={`${serif} text-2xl`}>Questions</h2>
            <div className="mt-4"><Questions name={`nt-${s.slug}`} items={s.faq} /></div>
          </div>
        </div>
        <aside className="lg:col-span-4">
          <div className="sticky top-32 rounded-[6px] bg-[#f1ebe1] p-6">
            <p className="font-semibold">Book or ask a question</p>
            <Hours className="mt-3 text-sm" />
            <Link href={`${to.contact}#book`} className="mt-5 block rounded-[4px] bg-[#b5452b] py-3 text-center font-semibold text-white transition hover:bg-[#933620]">Book a table</Link>
            <a href={tel} className="mt-3 block rounded-[4px] border border-[#2a211b]/20 bg-white py-3 text-center font-semibold">Call {info.phone}</a>
          </div>
        </aside>
      </section>
      <section className="bg-white py-16">
        <div className={wrap}>
          <H2>You might also like</H2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {others.slice(0, 3).map((o) => (
              <Link key={o.slug} href={to.service(o.slug)} className="group">
                <Photo photo={o.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3] rounded-[6px]" />
                <p className="mt-3 text-lg font-semibold group-hover:text-[#b5452b]">{o.name}</p>
                <p className="text-sm text-[#2a211b]/65">{o.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Book preset={s.name} />
    </Page>
  );
}

function Contact() {
  return (
    <Page current="contact">
      <Banner title="Contact & reservations" crumb={[["Contact"]]} photo={p.hero} />
      <section className={`${wrap} grid gap-6 py-16 md:grid-cols-3`}>
        <div className="rounded-[6px] bg-white p-6 shadow-[0_1px_3px_rgb(0_0_0/0.08)]"><MapPin className="size-5" style={{ color: red }} aria-hidden /><p className="mt-3 font-semibold">Address</p><p className="mt-1 text-[#2a211b]/75">{info.address}</p><p className="mt-2 text-sm text-[#2a211b]/60">Street parking on 12th Main; easier at lunch.</p><a href={maps} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-[#b5452b] underline underline-offset-4">Open in Google Maps</a></div>
        <div className="rounded-[6px] bg-white p-6 shadow-[0_1px_3px_rgb(0_0_0/0.08)]"><Phone className="size-5" style={{ color: red }} aria-hidden /><p className="mt-3 font-semibold">Phone & email</p><a href={tel} className="mt-1 block text-[#2a211b]/75">{info.phone}</a><a href={`mailto:${info.email}`} className="block break-all text-[#2a211b]/75">{info.email}</a><p className="mt-2 text-sm text-[#2a211b]/60">We answer the phone from 11 am.</p></div>
        <div className="rounded-[6px] bg-white p-6 shadow-[0_1px_3px_rgb(0_0_0/0.08)]"><Clock className="size-5" style={{ color: red }} aria-hidden /><p className="mt-3 font-semibold">Opening hours</p><Hours className="mt-1 text-sm" /></div>
      </section>
      <Book />
    </Page>
  );
}

function FaqPage() {
  return (
    <Page current="faq">
      <Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[3]} />
      <section className={`${wrap} max-w-[860px] space-y-12 py-16 md:py-20`}>
        {Object.entries(faq).map(([group, items], gi) => (
          <div key={group}>
            <h2 className={`${serif} text-2xl`}>{group}</h2>
            <div className="mt-4"><Questions name={`nt-faq-${gi}`} items={items} /></div>
          </div>
        ))}
        <p className="text-[#2a211b]/75">Didn&apos;t find your answer? Call us on <a href={tel} className="font-semibold text-[#b5452b]">{info.phone}</a>.</p>
      </section>
      <Book />
    </Page>
  );
}

function Legal({ current, title, sections }: { current: PageKey; title: string; sections: ReturnType<typeof privacyPolicy> }) {
  return (
    <Page current={current}>
      <section className="border-b border-[#2a211b]/10 bg-white">
        <div className={`${wrap} py-12`}>
          <nav aria-label="Breadcrumb" className="text-sm text-[#2a211b]/60"><Link href={to.home} className="hover:text-[#2a211b]">Home</Link> / {title}</nav>
          <h1 className={`${serif} mt-2 text-4xl`}>{title}</h1>
          <p className="mt-2 text-[#2a211b]/60">Last updated {info.updated}</p>
        </div>
      </section>
      <section className={`${wrap} py-12 md:py-16`}>
        <LegalArticle
          sections={sections}
          c={{
            toc: "rounded-[6px] bg-white p-5 shadow-[0_1px_3px_rgb(0_0_0/0.08)]",
            tocTitle: "font-semibold",
            tocLink: "text-sm text-[#2a211b]/75 hover:text-[#b5452b]",
            section: "border-t border-[#2a211b]/10 py-8 first:border-0 first:pt-0",
            h2: "font-lora text-2xl",
            num: "mr-2 text-[#2a211b]/50",
            p: "mt-3 leading-relaxed text-[#2a211b]/80",
            ul: "mt-3 list-disc space-y-1.5 pl-5",
            li: "leading-relaxed text-[#2a211b]/80",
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
