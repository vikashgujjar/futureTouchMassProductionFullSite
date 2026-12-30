import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* OfficePro Facility Services, the website: a facility management company. Light slate and emerald, Manrope, a corporate layout: services, sectors, compliance, how mobilisation works and a site-audit request form. */

const k = realSite({
  to, info, links,
  name: "OfficePro",
  sub: "Facility management · Pan-India",
  cta: "Request a site audit",
  head: "font-manrope",
  colors: { ac: "#047857", acDark: "#036046", ink: "#0f1f2e", bg: "#f6f8fa", soft: "#e3ece9", dark: "#0f1f2e" },
  radius: "8px",
  button: "6px",
  header: "bar",
  top: "Free site audit and staffing proposal within 7 days · One monthly invoice · Staff on our payroll",
  whatsapp: false,
  about: "An integrated facility management company: housekeeping, technical maintenance, pest control and support staff for offices, plants, hospitals and campuses.",
  where: "Corporate office in Powai, Mumbai, with regional teams across India.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "service", label: "Service", type: "select" as const, options: ["Housekeeping", "Technical maintenance", "Pest & sanitisation", "Energy management", "Several services"], defaultValue: (["Housekeeping", "Technical maintenance", "Pest & sanitisation", "Energy management", "Several services"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "sector", label: "Sector", type: "select" as const, options: ["Corporate office", "Warehouse / plant", "Healthcare", "Education", "Other"], half: true },
  { name: "city", label: "City", type: "text" as const, half: true },
  { name: "size", label: "Site size and headcount", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Request a free site audit"}
    sub={"Our operations team surveys your site, benchmarks current costs and proposes a staffing plan within 7 days."}
    fields={fields(preset)}
    submit={"Request audit"}
    success={"Request received. A regional operations head will contact you within one business day."}
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">{"No obligation"}</p><p className="mt-1 opacity-75">{"The audit and proposal are free."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Integrated facility management · Pan-India"} title={"Clean, compliant workplaces, managed end to end."} text={"Housekeeping, technical maintenance and support staff for offices, warehouses, hospitals and campuses, with agreed service levels and one monthly invoice."} photo={p.gallery[0]} photo2={p.gallery[4]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Request a site audit"}</k.Btn><k.Btn href={to.services} kind="outline">{"Our services"}</k.Btn></>} note={"New sites mobilised in 10 to 14 days"} />
      <k.Strip items={[["Free", "Site audit"], ["7 days", "Staffing proposal"], ["10–14 days", "To mobilise a site"], ["Monthly", "Reports and one invoice"]]} />
      <k.Section><k.H2 more={["Services", to.services]}>{"Services"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Sectors we serve"}</k.H3><div className="mt-4"><k.Table head={["Sector", "What we cover"]} rows={[[<b key="t0" className="font-semibold">{"Corporate offices"}</b>, "Day-shift housekeeping, pantry, washroom hygiene and front-desk support"], [<b key="t1" className="font-semibold">{"Warehouses & plants"}</b>, "Industrial floor scrubbing, epoxy floor care, dock cleaning and 5S support"], [<b key="t2" className="font-semibold">{"Healthcare"}</b>, "Colour-coded housekeeping protocols, bio-medical waste segregation, OT cleaning"], [<b key="t3" className="font-semibold">{"Education"}</b>, "Campus housekeeping, hostel upkeep, landscaping and pest control"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How we start at a new site"}</k.H2><div className="mt-10"><k.Steps items={[["Site audit", "Our team surveys the site and benchmarks your current costs."], ["Proposal", "A staffing plan, scope and price within 7 days."], ["Mobilise", "Staff, equipment and SOPs in place in 10 to 14 days."], ["Report", "QR checklists, a live dashboard and a monthly review."]]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[3]}><k.H2>{"Compliance you never have to chase"}</k.H2><div className="mt-6"><k.Ticks items={["Every associate on our payroll, with PF, ESIC and minimum wages", "Statutory records and challans shared with you monthly", "Police verification and a 3-day induction for every associate", "Biodegradable cleaning agents by default", "QR-code checklists in every washroom and zone"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["The monthly compliance file has made our vendor audits painless.", "Admin head, IT company, Pune"], ["They mobilised our new warehouse in twelve days, with SOPs signed off.", "Operations manager, logistics, Bhiwandi"], ["Washroom complaints dropped once the QR checklists went in.", "Facilities lead, office campus, Mumbai"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About OfficePro"} crumb={[["About us"]]} photo={p.gallery[0]} />
      <k.Section>
        <k.Split photo={p.gallery[3]}>
          <k.H2>{"One partner for the whole building"}</k.H2>
          <k.Prose className="mt-5"><p>{"OfficePro manages facilities for offices, warehouses, hospitals and campuses across India. We bring housekeeping, technical maintenance, pest control and support staff under one contract, one point of contact and one monthly invoice."}</p><p>{"Every associate is employed directly by us, with PF, ESIC and minimum-wage compliance, and we share the records with you every month. Quality is tracked with QR-code checklists and reviewed with you monthly."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["Direct", "Payroll for all staff"], ["7 days", "Proposal after audit"], ["10–14 days", "To mobilise"], ["Monthly", "Reviews and reports"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[1], p.gallery[5], p.s.hvac]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services"} crumb={[["Services"]]} photo={p.gallery[4]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Housekeeping, technical maintenance, pest control and energy management."}</p></k.Banner>
      <k.Section><div><k.H3>{"Sectors we serve"}</k.H3><div className="mt-4"><k.Table head={["Sector", "What we cover"]} rows={[[<b key="t0" className="font-semibold">{"Corporate offices"}</b>, "Day-shift housekeeping, pantry, washroom hygiene and front-desk support"], [<b key="t1" className="font-semibold">{"Warehouses & plants"}</b>, "Industrial floor scrubbing, epoxy floor care, dock cleaning and 5S support"], [<b key="t2" className="font-semibold">{"Healthcare"}</b>, "Colour-coded housekeeping protocols, bio-medical waste segregation, OT cleaning"], [<b key="t3" className="font-semibold">{"Education"}</b>, "Campus housekeeping, hostel upkeep, landscaping and pest control"]]} /></div></div></k.Section>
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
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Request a site audit"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How we start at a new site"}</k.H3><div className="mt-4"><k.Steps items={[["Site audit", "Our team surveys the site and benchmarks your current costs."], ["Proposal", "A staffing plan, scope and price within 7 days."], ["Mobilise", "Staff, equipment and SOPs in place in 10 to 14 days."], ["Report", "QR checklists, a live dashboard and a monthly review."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`op-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note={"The corporate office is open Monday to Friday, 9:30 am – 6:30 pm. Contracted sites have a 24-hour helpdesk."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[1]} />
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
