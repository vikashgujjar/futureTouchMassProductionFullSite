import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { brands, faq, info, links, p, plans, services, team, to, type Service } from "./data";

/* EV Care Hub, the website: an independent electric-car workshop in Baner, Pune.
   Pale mint and green, Plus Jakarta Sans throughout, a modern service-company layout with plans and prices. */

const k = realSite({
  to, info, links,
  name: "EV Care Hub",
  sub: "Electric car service · Pune",
  cta: "Book a health check",
  head: "font-jakarta font-bold",
  colors: { ac: "#0f8a5f", acDark: "#0b6b49", ink: "#0d1714", bg: "#f5f8f7", soft: "#e4f1ec", dark: "#0e1d18" },
  radius: "14px",
  button: "10px",
  header: "bar",
  top: "Battery health check ₹1,499 · Roadside help in Pune city, 8 am – 10 pm",
  about: "An independent workshop for electric cars in Baner, Pune: battery diagnostics, module repair, software, brakes and cooling, in an isolated high-voltage bay.",
  where: "Baner–Balewadi Road. Customer chargers on site.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "car", label: "EV make & model", type: "text" as const, half: true },
  { name: "service", label: "Service", type: "select" as const, options: [...services.map((s) => s.name), "Annual plan", "Something else"], defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "km", label: "Odometer (km, optional)", type: "number" as const, half: true },
  { name: "notes", label: "Any warnings or issues? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a visit"
    sub="Choose a service and a date. We'll confirm by phone and tell you roughly how long the car will be with us."
    fields={fields(preset)}
    submit="Request a booking"
    success="Thanks. We'll call you to confirm the booking."
    side={<div className="mt-6 rounded-[14px] bg-white p-5"><p className="font-semibold">Stuck with low charge or a warning?</p><a href={k.tel} className="mt-1 block text-2xl font-bold text-[#0f8a5f]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Roadside help in Pune city, 8 am – 10 pm</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.time}</span></span> }));
const planCards = (
  <div className="grid gap-6 md:grid-cols-3">
    {plans.map((pl, i) => (
      <div key={pl.n} className={`rounded-[14px] border p-7 ${i === 1 ? "border-[#0f8a5f] bg-white shadow-sm" : "border-[#0d1714]/10 bg-white/60"}`}>
        <h3 className="text-lg font-bold">{pl.n}</h3>
        <p className="mt-2 text-2xl font-bold text-[#0f8a5f]">{pl.price}</p>
        <div className="mt-5"><k.Ticks items={pl.f} /></div>
      </div>
    ))}
  </div>
);

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Independent EV workshop · Baner, Pune"
        title="Service and repairs for electric cars, by EV specialists."
        text="Battery health checks, module repairs, software updates, brakes and cooling for every major EV on Indian roads. Clear written reports, and repairs quoted before we start."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a health check</k.Btn><k.Btn href={k.tel} kind="outline">Call {info.phone}</k.Btn></>}
        note={<><span>Battery report from ₹1,499</span><span>Isolated high-voltage bay</span><span>Warranty-safe procedures</span></>}
      />
      <k.Section tone="white" className="!py-8">
        <p className="text-center text-sm opacity-70">We service electric cars from</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-2 text-lg font-semibold opacity-80">{brands.map((b) => <li key={b}>{b}</li>)}</ul>
      </k.Section>
      <k.Section>
        <k.H2 sub="Prices include labour. Parts are quoted separately." more={["All services & prices", to.services]}>Services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.about}>
          <k.H2>Know how healthy your battery is</k.H2>
          <k.Prose className="mt-4"><p>The battery is most of an EV&apos;s value. Our 90-minute health check reads the battery management system, measures every module under load and tests insulation, then gives you a written report you can share with an insurer or a buyer.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["State of health as % of original capacity", "Cell balance between modules", "High-voltage insulation test", "Cooling system and sensors checked"]} /></div>
          <div className="mt-8"><k.Btn href={to.service("battery-health-check")}>About the health check</k.Btn></div>
        </k.Split>
      </k.Section>
      <k.Section>
        <k.H2 center sub="Yearly care for one car, or a fleet.">Annual plans</k.H2>
        <div className="mt-10">{planCards}</div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About EV Care Hub" crumb={[["About us"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.Split photo={p.cta}>
          <k.H2>A workshop built for electric cars</k.H2>
          <k.Prose className="mt-5">
            <p>Omkar Joshi set up EV Care Hub when electric car owners in Pune started asking where to go once their warranty ran out. Most workshops weren&apos;t equipped for high-voltage work, and dealers often quoted a whole new battery for a single faulty module.</p>
            <p>The workshop has an isolated high-voltage bay, a battery lab led by Neha Kulkarni, and chargers for customers. Every job follows documented procedures, so routine servicing here keeps your manufacturer warranty valid.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["7+", "EV makes serviced"], ["90 min", "Battery health check"], ["12 months", "Warranty on module repairs"], ["Solar", "Powered workshop"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our team</k.H2>
        <div className="mt-10 max-w-3xl"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.gallery[4]}><p className="mt-4 max-w-xl text-lg text-white/85">Prices are for labour. Parts and modules are quoted after diagnosis.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Services" items={services.map((s) => [s.name, s.time, s.price])} note="Battery module repairs need a 30% advance once you approve the quote." />
          <k.PriceList title="Annual plans" items={plans.map((pl) => [pl.n, pl.f.join(" · "), pl.price])} />
        </div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.time}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Price" price={s.price} lines={[s.time, "Written report", "Warranty-safe procedures"]} button="Book this service" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>What we measure</k.H3><div className="mt-4"><k.Table head={["Check", "What it tells us"]} rows={s.readings.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} cols /></div></div>
        <div className="mt-12"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ev-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.tall} />
      <k.Section><k.ContactCards note="On Sundays we do battery health checks only, 10 am – 2 pm." /></k.Section>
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
