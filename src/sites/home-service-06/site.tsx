import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* BuildRight Renovations, the website: a renovation contractor in Gurugram and Delhi. Off-white, charcoal and burnt orange, Oswald headings, a contractor layout: starting prices, the 12-week timeline, payment milestones and a site-visit form. */

const k = realSite({
  to, info, links,
  name: "BuildRight",
  sub: "Renovation contractors · Gurugram & Delhi",
  cta: "Book a site visit",
  head: "font-oswald",
  colors: { ac: "#c2410c", acDark: "#9f350a", ink: "#1c1c1c", bg: "#f6f5f3", soft: "#ebe8e3", dark: "#1c1c1c" },
  radius: "4px",
  button: "4px",
  header: "dark",
  top: "Fixed-price contracts · One project manager per job · 2-year workmanship warranty",
  whatsapp: true,
  about: "Renovation contractors in Gurugram and Delhi for kitchens, bathrooms and full homes, with a fixed price, a written timeline and one project manager.",
  where: "Office in Sector 44, Gurugram; projects across Gurugram and Delhi.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "project", label: "Project", type: "select" as const, options: ["Kitchen renovation", "Bathroom remodel", "Full-home renovation", "Custom carpentry", "Waterproofing"], defaultValue: (["Kitchen renovation", "Bathroom remodel", "Full-home renovation", "Custom carpentry", "Waterproofing"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "size", label: "Home size", type: "select" as const, options: ["1–2 BHK", "3 BHK", "4 BHK+", "Independent floor / villa"], half: true },
  { name: "location", label: "Site location", type: "text" as const, half: true },
  { name: "start", label: "When do you want to start?", type: "select" as const, options: ["Within a month", "1–3 months", "Just planning"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a free site visit"}
    sub={"A project manager visits within 48 hours with material samples. Your written estimate follows within 5 days."}
    fields={fields(preset)}
    submit={"Book site visit"}
    success={"Site visit booked. Your project manager will call within 24 hours to confirm a time."}
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">{"Free estimate"}</p><p className="mt-1 opacity-75">{"The site visit and written estimate are free, with no obligation."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Starting prices"} items={[["Modular kitchen", "Design, cabinets, counters, plumbing and electrical", "From ₹3.8 lakh"], ["Bathroom remodel", "Waterproofing, tiling, fittings", "From ₹1.6 lakh"], ["Full-home renovation", "Civil, electrical, plumbing and finishes", "From ₹1,450 / sq ft"], ["Custom carpentry", "Wardrobes, TV units, storage", "From ₹1,850 / sq ft"], ["Waterproofing", "Terraces, bathrooms and walls", "Quoted after survey"]]} note={"Your contract lists every line item with the material brand named, so the price you sign is the price you pay."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Renovation contractors · Gurugram & Delhi"} title={"Built right. On time. On budget."} text={"Full-home, kitchen and bathroom renovations with a fixed price, a written timeline and one project manager from demolition to handover."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a site visit"}</k.Btn><k.Btn href={to.services} kind="ghost">{"See prices"}</k.Btn></>} />
      <k.Strip items={[["48 hours", "Site visit after booking"], ["5 days", "Written estimate"], ["12 weeks", "Typical full-home timeline"], ["2 years", "Workmanship warranty"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Services & prices", to.services]}>{"What we renovate"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section><div><k.H3>{"A 12-week full-home timeline"}</k.H3><div className="mt-4"><k.Table head={["When", "Stage", "What happens"]} rows={[[<b key="t0" className="font-semibold">{"Week 1"}</b>, "Survey & drawings", "Laser-measured survey, structural check and a 3D layout you sign off"], [<b key="t1" className="font-semibold">{"Week 2"}</b>, "Fixed-price contract", "Line-item bill of quantities, materials named, payments linked to milestones"], [<b key="t2" className="font-semibold">{"Weeks 3 – 8"}</b>, "Demolition & civil", "Walls, waterproofing, plumbing and electrical, photographed before closing"], [<b key="t3" className="font-semibold">{"Weeks 9 – 11"}</b>, "Finishes", "Tiling, false ceiling, carpentry and painting, with daily WhatsApp updates"], [<b key="t4" className="font-semibold">{"Week 12"}</b>, "Handover", "Deep clean, snag walk-through and a 2-year workmanship warranty"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[3]}><k.H2>{"What you can count on"}</k.H2><div className="mt-6"><k.Ticks items={["One project manager from survey to handover", "Pipes and wiring photographed before walls are closed", "Daily WhatsApp updates with photos", "Society NOC and debris permits handled by us", "A 2-year workmanship warranty in writing"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"How payments work"}</k.H2><div className="mt-10"><k.Steps items={[["10% on booking", "Once you sign the fixed-price contract."], ["Demolition", "Paid when demolition is complete."], ["Civil & finishing", "Paid as each stage is signed off."], ["Handover", "The last payment after the snag walk-through."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["The price in the contract was the price we paid. That has never happened to us before.", "Client, Sector 56"], ["Daily photos meant we could follow the work from Bengaluru.", "Client, South City II"], ["Handed over in week 12 with a deep clean. We moved in the same evening.", "Client, Golf Course Road"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About BuildRight"} crumb={[["About us"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.Split photo={p.s.renovation}>
          <k.H2>{"No surprises, in writing"}</k.H2>
          <k.Prose className="mt-5"><p>{"BuildRight renovates homes in Gurugram and Delhi. Every project starts with a laser-measured survey and ends with a snag walk-through, and in between you deal with one project manager who answers your calls."}</p><p>{"We work to a fixed-price contract that names every material and links payments to finished stages. Pipes and wiring are photographed before walls close, and you get daily photo updates on WhatsApp."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["Fixed", "Price contracts"], ["1", "Project manager per job"], ["Daily", "WhatsApp photo updates"], ["2 years", "Workmanship warranty"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[2], p.gallery[5], p.about]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & prices"} crumb={[["Services & prices"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Kitchens, bathrooms, full homes, carpentry and waterproofing."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"A 12-week full-home timeline"}</k.H3><div className="mt-4"><k.Table head={["When", "Stage", "What happens"]} rows={[[<b key="t0" className="font-semibold">{"Week 1"}</b>, "Survey & drawings", "Laser-measured survey, structural check and a 3D layout you sign off"], [<b key="t1" className="font-semibold">{"Week 2"}</b>, "Fixed-price contract", "Line-item bill of quantities, materials named, payments linked to milestones"], [<b key="t2" className="font-semibold">{"Weeks 3 – 8"}</b>, "Demolition & civil", "Walls, waterproofing, plumbing and electrical, photographed before closing"], [<b key="t3" className="font-semibold">{"Weeks 9 – 11"}</b>, "Finishes", "Tiling, false ceiling, carpentry and painting, with daily WhatsApp updates"], [<b key="t4" className="font-semibold">{"Week 12"}</b>, "Handover", "Deep clean, snag walk-through and a 2-year workmanship warranty"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a site visit"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How payments work"}</k.H3><div className="mt-4"><k.Steps items={[["10% on booking", "Once you sign the fixed-price contract."], ["Demolition", "Paid when demolition is complete."], ["Civil & finishing", "Paid as each stage is signed off."], ["Handover", "The last payment after the snag walk-through."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`br-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other work"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"The office is open Monday to Saturday, 9:30 am – 6:30 pm. A project manager visits within 48 hours of booking."} /></k.Section>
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
