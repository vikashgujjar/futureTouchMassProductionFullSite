import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* FreightLink Logistics, the website: a road freight and warehousing company. Light grey, navy and signal orange, Barlow Condensed headings, a logistics layout: services, network lanes, industries, tracking and a rate request form. */

const k = realSite({
  to, info, links,
  name: "FreightLink",
  sub: "Road freight & warehousing",
  cta: "Get a freight rate",
  head: "font-barlow-condensed",
  colors: { ac: "#c2410c", acDark: "#9f350a", ink: "#0b1c33", bg: "#f5f7fa", soft: "#e5eaf1", dark: "#0b1c33" },
  radius: "6px",
  button: "4px",
  header: "dark",
  top: "Toll-free 1800 309 4400 · Rates within 30 minutes · 11 hubs, 38 daily lanes",
  whatsapp: false,
  about: "A road freight and warehousing company: full truckload, part load, container movement and warehousing across 11 hubs, with live tracking.",
  where: "Control tower in Bhiwandi; hubs in Mumbai, Ahmedabad, Ludhiana, Nagpur, Hyderabad, Bengaluru, Chennai, Kolkata, Guwahati and more.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "service", label: "Service", type: "select" as const, options: ["Full truckload (FTL)", "Part load (LTL)", "Container & port", "Warehousing"], defaultValue: (["Full truckload (FTL)", "Part load (LTL)", "Container & port", "Warehousing"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "from", label: "From (city or pin code)", type: "text" as const, half: true },
  { name: "to", label: "To (city or pin code)", type: "text" as const, half: true },
  { name: "weight", label: "Weight (tonnes)", type: "number" as const, half: true },
  { name: "date", label: "Pickup date", type: "date" as const, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Get a freight rate"}
    sub={"Spot and contract rates within 30 minutes during business hours. Volume discounts from 20 loads a month."}
    fields={fields(preset)}
    submit={"Get my rate"}
    success={"Rate request received. A lane manager will send rates within 30 minutes during business hours."}
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">{"Volume discounts"}</p><p className="mt-1 opacity-75">{"From 20 loads a month, with contract rates fixed for the term."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Road freight & warehousing · India"} title={"Every lane. Every load. On the map."} text={"Full truckload, part load, container and warehousing across 11 hubs, with every consignment tracked live and a control tower that calls you before a delay does."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Get a freight rate"}</k.Btn><k.Btn href={to.services} kind="ghost">{"Our services"}</k.Btn></>} />
      <k.Strip items={[["11", "Hubs"], ["38", "Daily lanes"], ["30 min", "Spot and contract rates"], ["100 kg", "Part loads from"]]} />
      <k.Section><k.H2 more={["Services", to.services]}>{"Services"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Main lanes"}</k.H3><div className="mt-4"><k.Table head={["Lane", "Service", "Typical transit"]} rows={[[<b key="t0" className="font-semibold">{"Mumbai – Ahmedabad"}</b>, "FTL & LTL, daily", "1 day"], [<b key="t1" className="font-semibold">{"Mumbai – Bengaluru"}</b>, "FTL & LTL, daily", "2–3 days"], [<b key="t2" className="font-semibold">{"Mumbai – Delhi NCR"}</b>, "FTL & LTL, daily", "3 days"], [<b key="t3" className="font-semibold">{"Chennai – Bengaluru"}</b>, "FTL & LTL, daily", "1 day"], [<b key="t4" className="font-semibold">{"Ludhiana – Kolkata"}</b>, "FTL", "4–5 days"], [<b key="t5" className="font-semibold">{"Kolkata – Guwahati"}</b>, "FTL & LTL", "2–3 days"]]} /></div><p className="mt-3 text-sm opacity-60">{"Transit times are typical and depend on load, permits and weather."}</p></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.s.warehouse}><k.H2>{"Industries we move"}</k.H2><div className="mt-6"><k.Ticks items={["FMCG: daily replenishment from distribution centres to retail", "Pharma: temperature-controlled 2–8 °C lanes", "E-commerce: line-haul and returns for marketplaces", "Auto parts: milk runs and just-in-time deliveries to assembly lines", "Transit insurance available on every shipment"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"How a shipment moves"}</k.H2><div className="mt-10"><k.Steps items={[["Request a rate", "Spot and contract rates within 30 minutes in business hours."], ["Book & load", "Truck at your dock, with the e-way bill generated for you."], ["Track", "Live GPS tracking and status updates by SMS, email or API."], ["Deliver", "Electronic proof of delivery the moment it's signed."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our shippers"}</k.H2><div className="mt-10"><k.Reviews items={[["The control tower called us about a highway closure before our customer did.", "Logistics manager, FMCG company"], ["Part loads twice a week to Bengaluru without paying for a full truck.", "Owner, auto parts distributor"], ["E-PODs land straight in our system through their API.", "Supply chain lead, e-commerce brand"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About FreightLink"} crumb={[["About us"]]} photo={p.cta} />
      <k.Section>
        <k.Split photo={p.s.logistics}>
          <k.H2>{"A control tower that calls you first"}</k.H2>
          <k.Prose className="mt-5"><p>{"FreightLink moves full truckloads, part loads and containers across India through 11 hubs and 38 daily lanes, and runs warehousing for shippers who want stock closer to their customers."}</p><p>{"Our control tower in Bhiwandi watches every truck on GPS. When a delay looks likely, a lane manager calls you first with a new arrival time. Status updates and electronic proofs of delivery can flow straight into your system through our API and EDI feeds."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["11", "Hubs"], ["38", "Daily lanes"], ["24 × 7", "Control tower"], ["21 days", "Claims settled within"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[5], p.gallery[2]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services"} crumb={[["Services"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Full truckload, part load, container and port movement, and warehousing."}</p></k.Banner>
      <k.Section><div><k.H3>{"Main lanes"}</k.H3><div className="mt-4"><k.Table head={["Lane", "Service", "Typical transit"]} rows={[[<b key="t0" className="font-semibold">{"Mumbai – Ahmedabad"}</b>, "FTL & LTL, daily", "1 day"], [<b key="t1" className="font-semibold">{"Mumbai – Bengaluru"}</b>, "FTL & LTL, daily", "2–3 days"], [<b key="t2" className="font-semibold">{"Mumbai – Delhi NCR"}</b>, "FTL & LTL, daily", "3 days"], [<b key="t3" className="font-semibold">{"Chennai – Bengaluru"}</b>, "FTL & LTL, daily", "1 day"], [<b key="t4" className="font-semibold">{"Ludhiana – Kolkata"}</b>, "FTL", "4–5 days"], [<b key="t5" className="font-semibold">{"Kolkata – Guwahati"}</b>, "FTL & LTL", "2–3 days"]]} /></div><p className="mt-3 text-sm opacity-60">{"Transit times are typical and depend on load, permits and weather."}</p></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Get a freight rate"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How a shipment moves"}</k.H3><div className="mt-4"><k.Steps items={[["Request a rate", "Spot and contract rates within 30 minutes in business hours."], ["Book & load", "Truck at your dock, with the e-way bill generated for you."], ["Track", "Live GPS tracking and status updates by SMS, email or API."], ["Deliver", "Electronic proof of delivery the moment it's signed."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`fl-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[5]} />
      <k.Section><k.ContactCards note={"The rate desk is open Monday to Saturday, 8 am – 9 pm. The control tower runs 24 × 7."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
