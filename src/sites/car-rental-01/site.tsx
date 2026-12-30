import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, fleet, info, links, p, services, to, type Service } from "./data";

/* DriveLux, the website: luxury and sports car rentals in Mumbai, Delhi and Goa.
   Warm stone and black with a bronze accent, Marcellus headings, a premium rental layout:
   fleet with day rates, membership tiers, delivery and a reservation form. */

const k = realSite({
  to, info, links,
  name: "DriveLux",
  sub: "Luxury car rentals · Mumbai · Delhi · Goa",
  cta: "Reserve a car",
  head: "font-marcellus",
  colors: { ac: "#8a6d3b", acDark: "#6f5730", ink: "#17171a", bg: "#f7f6f3", soft: "#ece8e0", dark: "#17171a" },
  radius: "4px",
  button: "4px",
  header: "dark",
  top: "Concierge 24 hours · Delivered to your door in Mumbai, Delhi and Goa",
  whatsapp: true,
  about: "Luxury and sports car rentals by the day, delivered detailed and fuelled to your home, hotel or airport in Mumbai, Delhi and Goa.",
  where: "Showroom on Worli Sea Face, Mumbai, by appointment. Cars are delivered to you.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "car", label: "Car", type: "select" as const, options: [...fleet.map(([n]) => n), "Not sure yet"], defaultValue: preset === "Luxury SUVs" ? "Seven-seat luxury SUV" : undefined, half: true },
  { name: "city", label: "City", type: "select" as const, options: ["Mumbai", "Delhi", "Goa"], half: true },
  { name: "from", label: "Pickup date", type: "date" as const, half: true },
  { name: "to", label: "Return date", type: "date" as const, half: true },
  { name: "notes", label: "Delivery address or notes (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Reserve a car or a private viewing"
    sub="Your concierge calls within 30 minutes to confirm the car, the delivery time and the deposit."
    fields={fields(preset)}
    submit="Request reservation"
    success="Request received. Your DriveLux concierge will call within 30 minutes."
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">Before you book</p><p className="mt-1 opacity-75">Drivers must be 25 or older with a licence held for three years. {info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const rates = <k.Table head={["Car", "Power", "Seats", "Per day"]} rows={fleet.map(([n, hp, seats, pr]) => [<b key="n" className="font-semibold">{n}</b>, hp, seats, pr])} />;
const fleetCards = <k.Cards items={fleet.map(([n, hp, seats, pr, ph]) => ({ title: n, text: `${hp} · seats ${seats}`, photo: ph, meta: `${pr} a day` }))} cols={4} aspect="aspect-[4/3]" />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Luxury & sports car rentals · Mumbai · Delhi · Goa"
        title="The car you've always wanted to drive, delivered to your door."
        text="Grand tourers, coupés and luxury SUVs by the day, detailed and fuelled, with 250 km included and zero-depreciation insurance on every rental."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref} kind="light">Reserve a car</k.Btn><k.Btn href={k.tel} kind="ghost" external>Call the concierge</k.Btn></>}
      />
      <k.Strip items={[["From ₹45,000", "A day, 250 km included"], ["₹25,000", "Most you pay for damage"], ["Free delivery", "Within city limits"], ["24 hours", "Concierge on one number"]]} />
      <k.Section>
        <k.H2 sub="Per-day rates. Exact models vary by city." more={["Fleet & rates", to.services]}>The fleet</k.H2>
        <div className="mt-10">{fleetCards}</div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.s.interior}>
          <k.H2>Always included</k.H2>
          <div className="mt-6"><k.Ticks items={["Delivered detailed and fuelled to your home, hotel or airport gate", "Zero-depreciation insurance with a ₹25,000 maximum liability", "250 km a day, unlimited within the state on rentals of three days or more", "A second driver free of charge", "One number for route plans, restaurant bookings and roadside help"]} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 more={["See all", to.services]}>Rentals & membership</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center>From our clients</k.H2>
        <div className="mt-10"><k.Reviews items={[["The car arrived at our hotel in Goa spotless, and the handover took ten minutes.", "Rohan, Bengaluru"], ["Rented the SUV for a family week. The concierge even booked our lunch stops.", "Priya, Mumbai"], ["Clear about the deposit, and it was released two days after we returned the car.", "Aditya, Delhi"]]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About DriveLux" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>White-glove, from key to kerb</k.H2>
          <k.Prose className="mt-5">
            <p>DriveLux rents luxury and sports cars by the day in Mumbai, Delhi and Goa. We keep a small fleet, look after every car ourselves and deliver it to you, so you never stand at a counter.</p>
            <p>Every client gets one concierge number for the whole rental: the delivery, the route, a restaurant booking or help on the road at any hour.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["3", "Cities"], ["250 km", "Included every day"], ["30 min", "Concierge call-back"], ["48 hrs", "Deposit released after return"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Your concierge team</k.H2>
        <div className="mt-10"><k.Team items={[{ name: "Ananya Rao", role: "Head of concierge", photo: p.team[0] }, { name: "Kabir Malhotra", role: "Fleet manager", photo: p.team[1] }, { name: "Meera Iyer", role: "Client relations, Goa", photo: p.team[2] }]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Fleet & rates" crumb={[["Fleet & rates"]]} photo={p.gallery[4]}><p className="mt-4 max-w-xl text-lg text-white/85">Per-day rates with 250 km, insurance and delivery included.</p></k.Banner>
      <k.Section>
        {rates}
        <p className="mt-4 text-sm opacity-60">Rates in ₹ per day, GST included. Extra kilometres are charged as shown in your confirmation. Exact models vary by city.</p>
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
      <k.Banner title={s.name} crumb={[["Fleet & rates", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Reserve a car" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Details</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "grand-tourers" && <div className="mt-12"><k.H3>Day rates</k.H3><div className="mt-4">{rates}</div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`dl-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More from DriveLux</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.interior} />
      <k.Section><k.ContactCards note="The concierge answers 24 hours a day. Showroom viewings on Worli Sea Face are by appointment." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.tall} />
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
