import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { cities, faq, info, links, p, prices, services, steps, to, type Service } from "./data";

/* CityHop, the website: app-based self-drive car hire by the hour, day or week in six Indian cities.
   Cool white and deep indigo with a violet accent, Sora headings, a clean booking-service layout:
   prices up front, how it works, cities and hubs, and a "text me the app" form. */

const k = realSite({
  to, info, links,
  name: "CityHop",
  sub: "Self-drive cars by the hour",
  cta: "Get the app",
  head: "font-sora",
  colors: { ac: "#5b3df5", acDark: "#4527d6", ink: "#1a1730", bg: "#f7f7fb", soft: "#ecebf8", dark: "#1a1730" },
  radius: "16px",
  button: "12px",
  header: "bar",
  top: "₹500 off your first trip with code CITYHOP500 · 38 hubs open 24/7",
  whatsapp: false,
  about: "Self-drive cars by the hour, day or week from 38 hubs in six cities. Book and unlock in the app, with fuel and insurance included.",
  where: "Head office in Koramangala, Bengaluru. Hubs in Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune and Chennai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "city", label: "City", type: "select" as const, options: cities.map(([c]) => c), half: true },
  { name: "plan", label: "I'm interested in", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset, half: true },
  { name: "notes", label: "Question (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Get ₹500 off your first trip"
    sub="Leave your number and we'll text you the app link with a first-trip code. Questions? Our team replies too."
    fields={fields(preset)}
    submit="Text me the link"
    success="Check your phone. Your code CITYHOP500 is on its way."
    side={<div className="mt-6 rounded-[16px] bg-white p-5"><p className="font-semibold">Deposit</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title="Prices" items={prices.map(([n, d, pr]) => [n, d, `from ${pr}`])} note="Fuel and insurance included. Prices include GST." />;
const cityTable = <k.Table head={["City", "Cars", "Hubs"]} rows={cities.map(([c, n, h]) => [<b key="c" className="font-semibold">{c}</b>, n, h])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Bengaluru · Mumbai · Delhi NCR · Hyderabad · Pune · Chennai"
        title="A car when you need one. No counter, no queue."
        text="Pick a car in the app, see the exact price, and unlock it with your phone. By the hour, day or week, with fuel and insurance included."
        photo={p.gallery[0]}
        actions={<><k.Btn href={k.ctaHref}>Get the app</k.Btn><k.Btn href={to.services} kind="outline">See prices</k.Btn></>}
        note="Hourly from ₹249 · daily from ₹2,199"
      />
      <k.Section tone="white">
        <k.H2 center>How it works</k.H2>
        <div className="mt-10"><k.Steps items={steps} /></div>
      </k.Section>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {priceList}
          <div><k.H3>1,200 cars across 38 hubs</k.H3><div className="mt-4">{cityTable}</div></div>
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["Cars & prices", to.services]}>Ways to rent</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 center>From riders</k.H2>
        <div className="mt-10"><k.Reviews items={[["Unlocked the car with the app in 20 seconds. No counter, no paperwork.", "Divya, Bengaluru"], ["Hourly pricing is perfect for a furniture run. ₹249 and done.", "Kunal, Pune"], ["Fuel's included and the cars are always clean. My go-to for weekend trips.", "Aisha, Mumbai"]]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About CityHop" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.s.interior}>
          <k.H2>Car hire without the counter</k.H2>
          <k.Prose className="mt-5">
            <p>CityHop puts self-drive cars in hubs close to where people live and work, so renting one is as quick as booking a cab. You verify your licence once, and after that every trip is booked, unlocked and paid for in the app.</p>
            <p>Every car is cleaned and checked between trips, and fuel and insurance are always in the price.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["1,200", "Cars"], ["38", "Hubs, open 24/7"], ["6", "Cities"], ["3 min", "Licence check, once"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>The team</k.H2>
        <div className="mt-10"><k.Team items={[{ name: "Kavya Reddy", role: "Rider support lead", photo: p.team[0] }, { name: "Imran Khan", role: "Hub operations", photo: p.team[1] }, { name: "Shreya Nair", role: "City manager, Bengaluru", photo: p.team[2] }]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Cars & prices" crumb={[["Cars & prices"]]} photo={p.s.suv}><p className="mt-4 max-w-xl text-lg text-white/85">Hourly, daily and weekly prices, all with fuel and insurance included.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {priceList}
          <div><k.H3>Deposits</k.H3><div className="mt-4"><k.Table head={["Car", "Deposit"]} rows={[["Hatchbacks and sedans", "₹2,000"], ["SUVs, premium and coupés", "₹5,000"]]} /></div><p className="mt-4 text-sm opacity-60">Refunded to source within 48 hours of the trip.</p></div>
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
      <k.Banner title={s.name} crumb={[["Cars & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Get the app" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Details</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ch-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other ways to rent</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.airport} />
      <k.Section>
        <k.ContactCards note="The fastest way to reach us is chat in the app, 24/7. Phone support 8 am – 10 pm." />
        <div className="mt-12"><k.H3>Hubs by city</k.H3><div className="mt-4">{cityTable}</div></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[3]} />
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
