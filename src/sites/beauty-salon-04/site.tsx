import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { compare, faqs, info, journey, links, p, reviews, services, team, to, venues, type Service } from "./data";

/* Aurelia Bridal Atelier, the website: bridal hair and makeup in Jaipur. Ivory and deep maroon, Cormorant Garamond
   + Montserrat, centred logo, small corners. */

const k = realSite({
  to, info, links,
  name: "Aurelia",
  sub: "Bridal hair & makeup · Jaipur",
  cta: "Check your date",
  head: "font-cormorant font-semibold",
  colors: { ac: "#7a1f2b", acDark: "#5e1720", ink: "#2a1418", bg: "#fdf9f4", soft: "#f6ede2", dark: "#2a1418" },
  radius: "4px",
  header: "center",
  top: "Mon – Sat, 11 am – 7 pm, by appointment · C-Scheme, Jaipur",
  whatsapp: true,
  about: "Bridal and occasion hair and makeup from our atelier in C-Scheme, Jaipur, and at weddings across India and the Middle East.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "package", label: "Package", type: "select" as const, options: [...services.map((s) => s.name), "Not sure yet"], defaultValue: preset ?? services[1].name, half: true },
  { name: "date", label: "Wedding date", type: "date" as const, required: true, half: true },
  { name: "venue", label: "City or venue", type: "text" as const, half: true },
  { name: "guests", label: "Family looks needed", type: "select" as const, options: ["None", "1 – 2", "3 – 5", "6 or more"], half: true },
  { name: "notes", label: "Functions and anything else (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => <k.Book title="Check your date" sub="Tell us your date and functions. We'll reply within a day with availability and a quote." fields={fields(preset)} submit="Send enquiry" success="We'll check your date and reply with a quote within one working day." />;
const people = team.map((t) => ({ name: t.name, role: t.role }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: s.tagline, title: s.name, text: s.events, photo: s.photo, href: to.service(s.slug), meta: <b className="font-semibold">{s.price}</b> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Bridal makeup artists in Jaipur"
        title="Bridal hair and makeup, planned with you."
        text="Two trials, one lead artist and a calm wedding morning. We work from our atelier in C-Scheme and travel to weddings across India."
        photo={p.hero}
        photo2={p.gallery[1]}
        actions={<><k.Btn href={k.ctaHref}>Check your date</k.Btn><k.Btn href={to.services} kind="outline">Packages & prices</k.Btn></>}
        note={<><span>Wedding Day from ₹45,000</span><span>Destination weddings</span><span>Book 6–9 months ahead</span></>}
      />
      <k.Section>
        <k.H2 sub="Prices include travel within Jaipur." more={["Compare packages", to.services]}>Bridal packages</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} cols={4} aspect="aspect-[4/5]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>How it works</k.H2>
        <div className="mt-10"><k.Cards cols={4} aspect="aspect-[4/3]" items={journey.map((j, i) => ({ kicker: `Step ${i + 1}`, title: j.t, text: j.d, photo: j.photo }))} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 center>From our brides</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.w])} /></div>
      </k.Section>
      <k.Section>
        <k.H2 sub={`We travel to ${venues.slice(0, -1).join(", ")} and ${venues[venues.length - 1]}. Travel and stay are billed at cost.`}>Destination weddings</k.H2>
        <div className="mt-10"><k.Gallery photos={[p.gallery[0], p.gallery[3], p.tall, p.s.bridal]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Aurelia" crumb={[["About us"]]} photo={p.gallery[0]} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>One lead artist, from trial to reception</k.H2>
          <k.Prose className="mt-5">
            <p>Devika Shekhawat started Aurelia to give brides the same artist from the first consultation to the last function. Your looks are planned as a set, so they build across the celebrations instead of repeating.</p>
            <p>Every trial is photographed in daylight and flash, so nothing on the morning is a surprise. On the day, your artist arrives three hours before the first photograph and stays to touch up.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="soft"><k.H2 sub="Our second team styles family and guests, so your artist can stay with you.">Our artists</k.H2><div className="mt-10"><k.Team items={people} /></div></k.Section>
      <k.Section>
        <k.H2>The process</k.H2>
        <div className="mt-8"><k.Steps items={journey.map((j) => [j.t, j.d])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  const names = services.map((s) => s.name);
  return (
    <k.Page current="services">
      <k.Banner title="Packages & prices" crumb={[["Services & prices"]]} photo={p.s.bridal}><p className="mt-4 max-w-xl text-lg text-white/85">Your date is reserved with a 30% retainer once you accept your quote.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={4} aspect="aspect-[4/5]" /></k.Section>
      <k.Section tone="white">
        <k.H2>Compare packages</k.H2>
        <div className="mt-8"><k.Table head={["", ...names]} min="min-w-[720px]" rows={[["Price", ...services.map((s) => s.price)], ...compare.map(([f, v]) => [f, ...v.map((x) => (x ? "✓" : "–"))])]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.events}</p></k.Banner>
      <k.WithAside aside={<k.Aside price={s.price} lines={s.includes} button="Check your date" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.intro}</p>
        <div className="mt-12"><k.H3>On the day</k.H3><div className="mt-4"><k.Table head={["Time", "What happens", "Details"]} rows={s.schedule.map(([t, a, b]) => [t, a, b])} /></div></div>
        <div className="mt-12"><k.H3>Popular looks</k.H3><div className="mt-4 grid gap-4 sm:grid-cols-3">{s.looks.map(([n, x]) => <div key={n} className="rounded-[4px] bg-[#f6ede2] p-4"><p className="font-semibold">{n}</p><p className="mt-1 text-sm opacity-70">{x}</p></div>)}</div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`au-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other packages</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug))} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note="Consultations and trials at the atelier are by appointment." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.hair} />
      <k.Section narrow><k.FaqGroups groups={Object.entries(faqs)} /></k.Section>
      {book()}
    </k.Page>
  );
}

const site: SiteModule = {
  pages: {
    home: Home, about: About, services: Services, service: ServiceDetail, contact: Contact, faq: FaqPage,
    privacy: () => <k.Legal current="privacy" title="Privacy policy" sections={privacyPolicy(info)} />,
    terms: () => <k.Legal current="terms" title="Terms & conditions" sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};

export default site;
