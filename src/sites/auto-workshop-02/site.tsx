import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, marques, p, protocol, reviews, services, team, to, type Service } from "./data";

/* Precision Motorworks, the website: an independent German-car specialist in Gurugram.
   Ivory and deep navy, Bodoni Moda + Hanken Grotesk, a calm premium-dealer layout. */

const k = realSite({
  to, info, links,
  name: "Precision Motorworks",
  sub: "German car specialists · Gurugram",
  cta: "Book an appointment",
  head: "font-bodoni font-medium",
  colors: { ac: "#1b3a5c", acDark: "#122a44", ink: "#15171c", bg: "#f6f5f1", soft: "#ebe8e1", dark: "#111b28" },
  radius: "2px",
  button: "2px",
  header: "bar",
  top: "Independent specialist for BMW, Mercedes-Benz, Audi, Porsche, MINI & Volkswagen · Concierge collection across Delhi NCR",
  about: "An independent workshop for German cars in Udyog Vihar, Gurugram. Dealer-grade diagnostics, OEM parts with part numbers on every work order, and fixed prices.",
  where: "Udyog Vihar Phase IV, 10 minutes from the Cyber City exit.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "car", label: "Car, model and year", type: "text" as const, half: true },
  { name: "service", label: "Service", type: "select" as const, options: [...services.map((s) => s.name), "Something else"], defaultValue: preset ?? services[1].name, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "collect", label: "Concierge collection", type: "select" as const, options: ["Yes, collect the car", "No, I'll bring it in"], half: true },
  { name: "notes", label: "Anything we should know? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book an appointment"
    sub="Send the details and a service advisor will call to confirm the date, the collection time and an estimate."
    fields={fields(preset)}
    submit="Request an appointment"
    success="Thank you. A service advisor will call you to confirm."
    side={<div className="mt-6 border-t border-[#15171c]/15 pt-5"><p className="font-semibold">Service advisors</p><a href={k.tel} className="mt-1 block text-2xl text-[#1b3a5c]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Mon – Sat, 9 am – 7 pm</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Independent German car specialists"
        title="Dealer-level care for your BMW, Mercedes, Audi or Porsche."
        text="Factory-grade diagnostics, OEM parts and fixed written prices, from a Gurugram workshop that works only on German cars. We collect from anywhere in Delhi NCR."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book an appointment</k.Btn><k.Btn href={k.tel} kind="light">Call {info.phone}</k.Btn></>}
      />
      <k.Strip items={[["Fixed written prices", "Work order approved before we start"], ["OEM parts", "Part numbers recorded, 2-year warranty"], ["Concierge collection", "Across Delhi NCR"]]} />
      <k.Section>
        <k.H2 sub="Prices to start from, before parts and GST." more={["All services", to.services]}>Services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="We are independent and not affiliated with any manufacturer.">Makes we work on</k.H2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {marques.map((m) => (
            <div key={m.name} className="border-t-2 border-[#1b3a5c] pt-4">
              <h3 className="font-bodoni text-2xl">{m.name}</h3>
              <p className="mt-1 text-sm opacity-60">{m.note}</p>
              <ul className="mt-4 space-y-1.5 text-sm">{m.jobs.map((j) => <li key={j}>{j}</li>)}</ul>
            </div>
          ))}
        </div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.tall}>
          <k.H2>How we work</k.H2>
          <div className="mt-6"><k.Steps items={protocol} /></div>
        </k.Split>
      </k.Section>
      <k.Section>
        <k.H2 center>From our customers</k.H2>
        <div className="mt-10"><k.Reviews items={reviews} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About us" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.s.repair}>
          <k.H2>Fifteen years on German cars</k.H2>
          <k.Prose className="mt-5">
            <p>Arjun Khanna spent fifteen years as a technician in German-brand dealer workshops before opening Precision Motorworks in Udyog Vihar. The idea was simple: the same diagnostic depth as a dealer, with the time to explain it and a price you agree before we start.</p>
            <p>We work only on German makes, so our technicians know the common faults of each model, and we invest in the manufacturer-level tools those cars need. Every part number goes on your work order and into your digital service record.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["6", "German makes serviced"], ["2 years", "Warranty on parts"], ["Fixed", "Written price before work"], ["Delhi NCR", "Concierge collection"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="The technicians who will work on your car.">Our team</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Prices to start from. After diagnosis you receive a written work order with a fixed price.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <k.PriceList title="Starting prices" items={services.map((s) => [s.name, s.line, s.from])} note="Parts and GST are added on the work order. Performance work, body and paint, and imported parts need a 40% advance." />
      </k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">From {s.from}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={["Fixed price after diagnosis", "OEM parts, 2-year warranty", "Concierge collection in NCR"]} button="Book an appointment" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.Table head={["", "Details"]} rows={s.tolerances.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div>
        <div className="mt-12"><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} cols /></div></div>
        <div className="mt-12"><k.H3>The process</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`pm-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact" crumb={[["Contact"]]} photo={p.gallery[2]} />
      <k.Section><k.ContactCards note="Visits to the workshop are by appointment, so a technician is free to talk you through your car." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.oil} />
      <k.Section narrow><k.FaqGroups groups={Object.entries(faq)} /></k.Section>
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
