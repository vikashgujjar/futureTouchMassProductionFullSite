import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { cars, faq, info, links, p, routes, services, to, type Service } from "./data";

/* RoadTrip Rentals, the website: self-drive cars for road trips from Mumbai, Pune, Delhi and Bengaluru.
   Warm sand and deep teal with a sunset-orange accent, Bricolage Grotesque headings, a travel-company layout:
   car prices, ready-made routes, add-ons and a trip-planning form. */

const k = realSite({
  to, info, links,
  name: "RoadTrip Rentals",
  sub: "Self-drive road-trip cars",
  cta: "Plan a trip",
  head: "font-bricolage",
  colors: { ac: "#d9572b", acDark: "#b8441d", ink: "#1d2a2f", bg: "#fbf8f3", soft: "#f3ebdf", dark: "#1d2a2f" },
  radius: "14px",
  button: "999px",
  header: "bar",
  top: "Pickups in Mumbai, Pune, Delhi and Bengaluru · 7 am – 9 pm every day",
  whatsapp: true,
  about: "Self-drive cars for road trips, with ready-made routes, permit help and a trip planner on WhatsApp.",
  where: "Pick up from our hubs in Mumbai, Pune, Delhi or Bengaluru. Head office on Baner Road, Pune.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "trip", label: "Trip", type: "select" as const, options: ["Konkan Coast", "Spiti Circuit", "Rann & Rajasthan", "My own route"], defaultValue: routes.find(([n]) => preset?.startsWith(n))?.[0] ?? "My own route", half: true },
  { name: "city", label: "Pickup city", type: "select" as const, options: ["Mumbai", "Pune", "Delhi", "Bengaluru"], half: true },
  { name: "from", label: "Start date", type: "date" as const, half: true },
  { name: "travellers", label: "Travellers", type: "number" as const, half: true },
  { name: "notes", label: "Anything else? (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Tell us where you're headed"
    sub="A trip planner replies on WhatsApp within 2 hours with a car, a route and a price."
    fields={fields(preset)}
    submit="Plan my road trip"
    success="Bags packed? A trip planner will WhatsApp you within 2 hours."
    side={<div className="mt-6 rounded-[14px] bg-white p-5"><p className="font-semibold">The fine print, made simple</p><p className="mt-1 opacity-75">300 km a day included, then ₹9 a km. Full to full on fuel. {info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title="Cars, per day" items={cars.map(([n, d, pr]) => [n, d, pr])} note="300 km a day included, then ₹9 a km. Insurance and roadside help included." />;
const routeTable = <k.Table head={["Route", "Stops", "Distance", "Days", "Car"]} rows={routes.map(([n, s, km, d, c]) => [<b key="n" className="font-semibold">{n}</b>, s, km, d, c])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Self-drive from ₹2,400 a day"
        title="Pick a road. We'll sort the car."
        text="Self-drive hatchbacks, SUVs and a few fun cars from Mumbai, Pune, Delhi and Bengaluru, with ready-made routes and a trip planner on WhatsApp."
        photo={p.hero}
        photo2={p.gallery[3]}
        actions={<><k.Btn href={k.ctaHref}>Plan a trip</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note="Trip planners reply within 2 hours, 9 am – 9 pm."
      />
      <k.Strip items={[["300 km", "A day included"], ["₹10,000", "Deposit, refunded in 24 hours"], ["Full to full", "Fuel policy"], ["4 cities", "Mumbai · Pune · Delhi · Bengaluru"]]} />
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          {priceList}
          <div><k.H3>Ready-made routes</k.H3><div className="mt-4">{routeTable}</div></div>
        </div>
      </k.Section>
      <k.Section>
        <k.H2 more={["Cars & trips", to.services]}>Routes and extras</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(1, 5)} cols={4} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 center>From the road</k.H2>
        <div className="mt-10"><k.Reviews items={[["Manali to Leh in the 4×4 with two friends. The car never missed a beat.", "Aakash, Ladakh, 9 days"], ["The coastal route was perfect, and the car came with a cooler box. Small things!", "Shruti, Konkan coast, 5 days"], ["Booked at night, picked up at 7 am, in Coorg by lunch.", "Vikram, Coorg, 3 days"]]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About us" crumb={[["About us"]]} photo={p.gallery[2]} />
      <k.Section>
        <k.Split photo={p.gallery[3]}>
          <k.H2>Cars for the long way round</k.H2>
          <k.Prose className="mt-5">
            <p>RoadTrip Rentals is a self-drive company for people who&apos;d rather drive than fly. We keep cars that suit long trips, check them before every rental, and help you plan the route as well as the car.</p>
            <p>Our trip planners have driven the routes we suggest. Message them on WhatsApp and you&apos;ll get a car, a route and a price within two hours.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["4", "Pickup cities"], ["3", "Ready-made routes"], ["2 hrs", "Trip planner reply"], ["24 hrs", "Deposit refund"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Your trip planners</k.H2>
        <div className="mt-10"><k.Team items={[{ name: "Sneha Kulkarni", role: "Trip planner, Pune", photo: p.team[0] }, { name: "Ritika Sharma", role: "Trip planner, Delhi", photo: p.team[1] }, { name: "Neha Menon", role: "Operations, Bengaluru", photo: p.team[2] }]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Cars & trips" crumb={[["Cars & trips"]]} photo={p.hero}><p className="mt-4 max-w-xl text-lg text-white/85">Self-drive cars, three ready-made routes and the extras for the wild bits.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {priceList}
          <div><k.H3>Add-ons</k.H3><div className="mt-4"><k.PriceList items={[["Rooftop tent", "Sleeps two, sets up in 3 minutes (SUVs only)", "₹1,200/day"], ["Permit help", "Spiti and Ladakh inner-line permits", "Included"], ["Offline route pack", "GPX routes, fuel stops and dhabas", "Free on 3+ days"]]} /></div></div>
        </div>
      </k.Section>
      <k.Section tone="white"><k.H3>Ready-made routes</k.H3><div className="mt-4">{routeTable}</div></k.Section>
      <k.Section><k.Cards items={cards(services)} cols={3} /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Cars & trips", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Plan this trip" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>At a glance</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "self-drive-cars" && <div className="mt-12">{priceList}</div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`rt-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More trips and extras</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[5]} />
      <k.Section><k.ContactCards note="Pickups and returns 7 am – 9 pm every day. Trip planners answer on WhatsApp from 9 am to 9 pm." /></k.Section>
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
