import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { fares, faq, info, links, p, services, steps, to, type Service } from "./data";

/* AirportGo, the website: fixed-fare airport pickups and drops at Hyderabad airport.
   Light grey and near-black with a clear blue accent, Barlow Condensed headings, a transport-service layout:
   fares first, how pickup works, the cars and a pickup booking form. */

const k = realSite({
  to, info, links,
  name: "AirportGo",
  sub: "Airport cabs · Hyderabad",
  cta: "Book a pickup",
  head: "font-barlow-condensed",
  colors: { ac: "#1d4ed8", acDark: "#1e40af", ink: "#111827", bg: "#f6f7f9", soft: "#e8ecf3", dark: "#111827" },
  radius: "8px",
  button: "8px",
  header: "dark",
  top: "24 × 7 · Fixed fares, no surge · Free cancellation until landing",
  whatsapp: true,
  about: "Fixed-fare airport pickups and drops at Hyderabad airport. Your driver tracks your flight, and you pay after the ride.",
  where: "We serve Rajiv Gandhi International Airport and all of Hyderabad.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "trip", label: "Trip", type: "select" as const, options: ["Airport pickup", "Airport drop"], defaultValue: preset === "Airport drop" ? "Airport drop" : "Airport pickup", half: true },
  { name: "flight", label: "Flight number", type: "text" as const, half: true },
  { name: "car", label: "Car", type: "select" as const, options: fares.map(([c, , f]) => `${c} — ${f}`), defaultValue: preset === "SUV transfers" ? "SUV — ₹1,399" : preset === "Premium transfers" ? "Premium — ₹2,999" : undefined, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "notes", label: "Address and child seats (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book an airport ride"
    sub="Add your flight and we'll handle the timing. Pay after the ride by UPI, card or cash."
    fields={fields(preset)}
    submit="Confirm booking"
    success="Booking received. We'll text your driver's details before your trip."
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><k.Ticks items={["Free cancellation until landing", "Free child seat on request", "GST invoice for business trips"]} /></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const fareList = <k.PriceList title="Fixed fares" items={fares.map(([c, d, f]) => [c, d, f])} note="Airport ⇄ Hitech City, Gachibowli or Banjara Hills. Tolls and airport parking included." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Hyderabad airport · 24 × 7"
        title="Your driver tracks your flight. Not the other way round."
        text="Enter your flight number once. Land early, late or at a different time, and your car is there anyway, at a fixed fare with no surge."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a pickup</k.Btn><k.Btn href={k.tel} kind="outline" external>Call 24 × 7</k.Btn></>}
        note="Free waiting: 60 min international, 30 min domestic"
      />
      <k.Strip items={[["₹899", "Sedan, fixed fare"], ["No surge", "Same fare day and night"], ["Free", "Child seats, ages 1 to 6"], ["Pay later", "UPI, card or cash"]]} />
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          {fareList}
          <div><k.H3>Landing to leaving</k.H3><div className="mt-4"><k.Steps items={steps} /></div></div>
        </div>
      </k.Section>
      <k.Section>
        <k.H2 more={["Fares & cars", to.services]}>Rides</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 center>From travellers</k.H2>
        <div className="mt-10"><k.Reviews items={[["Flight was an hour late and the driver was still there with my name board.", "Sameer, Hyderabad"], ["Fixed fare, no haggling at midnight. Exactly what I wanted.", "Lakshmi, Gachibowli"], ["Child seat fitted and ready. Made landing with two kids easy.", "Farah, Banjara Hills"]]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About AirportGo" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.s.chauffeur}>
          <k.H2>Airport rides, done one way: on time</k.H2>
          <k.Prose className="mt-5">
            <p>AirportGo only does airport trips. That&apos;s why we can track every flight, time every drop for the traffic, and keep the same fixed fares at 3 am as at 3 pm.</p>
            <p>Our drivers are verified, trained in how the airport works, and wait with a yellow AirportGo name board so you can spot them straight away.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["24 × 7", "Every day of the year"], ["₹0", "Surge, ever"], ["60 min", "Free waiting, international"], ["3", "Car types"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Help desk</k.H2>
        <div className="mt-10"><k.Team items={[{ name: "Swathi Rao", role: "Help desk lead", photo: p.team[0] }, { name: "Divya Reddy", role: "Corporate accounts", photo: p.team[2] }]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Fares & cars" crumb={[["Fares & cars"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Fixed fares for pickups and drops, with tolls and airport parking included.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {fareList}
          <div><k.H3>Free waiting</k.H3><div className="mt-4"><k.Table head={["Flight", "Free waiting after landing"]} rows={[["International", "60 minutes"], ["Domestic", "30 minutes"]]} /></div></div>
        </div>
      </k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Fares & cars", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Book a ride" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Details</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "airport-pickup" && <div className="mt-12"><k.H3>How pickup works</k.H3><div className="mt-4"><k.Steps items={steps} /></div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ag-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other rides</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.interior} />
      <k.Section><k.ContactCards note="Our help desk answers 24 × 7 on phone and WhatsApp." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
