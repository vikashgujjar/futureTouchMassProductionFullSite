import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Kinetic Automation, the website: an industrial automation integrator in Pune. Cool white and deep cyan, Sora, an engineering layout: solutions, the plant data stack, project examples and an audit request form. */

const k = realSite({
  to, info, links,
  name: "Kinetic Automation",
  sub: "Industrial automation · Pune",
  cta: "Book a free audit",
  head: "font-sora",
  colors: { ac: "#0e7490", acDark: "#0b5c73", ink: "#0b1418", bg: "#f5f9fa", soft: "#e2eff2", dark: "#0b1418" },
  radius: "10px",
  button: "8px",
  header: "bar",
  top: "Free one-day automation audit · Pilot lines live in 6–8 weeks · Works with machines from the 1990s on",
  whatsapp: false,
  about: "An industrial automation integrator in Pune: robotic cells, PLC and SCADA, machine vision, intralogistics and plant monitoring software for auto, pharma and FMCG plants.",
  where: "Chakan Industrial Area, Pune; projects across India.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "solution", label: "Interested in", type: "select" as const, options: ["Robotic cells", "PLC & SCADA", "Machine vision", "Intralogistics", "Not sure yet"], defaultValue: (["Robotic cells", "PLC & SCADA", "Machine vision", "Intralogistics", "Not sure yet"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "industry", label: "Industry", type: "select" as const, options: ["Automotive", "Pharma", "FMCG / food", "Electronics", "Metals"], half: true },
  { name: "location", label: "Plant location", type: "text" as const, half: true },
  { name: "challenge", label: "What would you automate first?", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a free automation audit"}
    sub={"Two engineers spend a day on your floor and map the three automation opportunities with the best return, with payback estimates."}
    fields={fields(preset)}
    submit={"Book my audit"}
    success={"Audit requested. A solutions engineer will call within one working day to schedule your plant visit."}
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">{"No obligation"}</p><p className="mt-1 opacity-75">{"The audit and its report are free."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Industrial automation · Pune"} title={"Automation that pays for itself on your line."} text={"We design, build and commission robotic cells, controls and plant monitoring software for automotive, pharma and FMCG plants, working with the robots and PLCs you already use."} photo={p.hero} photo2={p.gallery[5]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a free audit"}</k.Btn><k.Btn href={to.services} kind="outline">{"See solutions"}</k.Btn></>} note={"A pilot line goes live in 6 to 8 weeks"} />
      <k.Strip items={[["1 day", "Free on-site audit"], ["6–8 weeks", "To a live pilot line"], ["Any PLC", "Connected"], ["On-premises", "Data by default"]]} />
      <k.Section><k.H2 more={["Solutions", to.services]}>{"Solutions"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"The plant data stack"}</k.H2><div className="mt-10"><k.Steps items={[["Sense", "Vision cameras, vibration and energy sensors on every line."], ["Connect", "Edge gateways that talk to PLCs from any major vendor."], ["Decide", "Dashboards and alerts for downtime, scrap and changeovers."], ["Act", "Cobots, mobile robots and automated quality rejection."]]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.s.factory}><k.H2>{"See every line, live"}</k.H2><div className="mt-6"><k.Ticks items={["KineticOS connects to any PLC on your floor", "OEE, downtime reasons and energy per part on any screen", "Retrofit sensors for older machines without replacing controllers", "Data stays on your premises unless you choose cloud sync", "Role-based access and encrypted connections"]} /></div></k.Split></k.Section>
      <k.Section><div><k.H3>{"Recent projects"}</k.H3><div className="mt-4"><k.Table head={["Customer", "What we built", "What changed"]} rows={[[<b key="t0" className="font-semibold">{"Tier-1 auto supplier, Pune"}</b>, "Robotic MIG welding cell", "Higher throughput, consistent weld quality"], [<b key="t1" className="font-semibold">{"Pharma packaging, Baddi"}</b>, "Vision inspection on a blister line", "Defective packs rejected automatically"], [<b key="t2" className="font-semibold">{"FMCG plant, Hosur"}</b>, "Palletising cell with mobile robots", "Manual lifting removed from end of line"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our customers"}</k.H2><div className="mt-10"><k.Reviews items={[["The audit found three projects; the first paid back within the year.", "Plant head, auto components"], ["They connected presses from three different decades to one dashboard.", "Maintenance manager, metal pressing"], ["Commissioning was on schedule and our operators were trained before handover.", "Operations head, FMCG"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Kinetic"} crumb={[["About us"]]} photo={p.tall} />
      <k.Section>
        <k.Split photo={p.gallery[5]}>
          <k.H2>{"Engineers on your floor, not slides"}</k.H2>
          <k.Prose className="mt-5"><p>{"Kinetic Automation designs, builds and commissions automation for manufacturing plants: robotic welding, palletising and machine-tending cells, PLC and SCADA systems, machine vision and conveyor and mobile-robot logistics."}</p><p>{"Every engagement starts on your shop floor. Two engineers spend a day mapping the opportunities with the best return, and we build cells in our Chakan workshop and test them with you before they are installed on your line."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["1 day", "Free audit"], ["6–8 weeks", "Pilot line"], ["24 × 7", "Support for contracted plants"], ["Chakan", "Build and test workshop"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[2], p.s.production]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Solutions"} crumb={[["Solutions"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Robotic cells, PLC and SCADA, machine vision and intralogistics."}</p></k.Banner>
      <k.Section><div><k.H3>{"Recent projects"}</k.H3><div className="mt-4"><k.Table head={["Customer", "What we built", "What changed"]} rows={[[<b key="t0" className="font-semibold">{"Tier-1 auto supplier, Pune"}</b>, "Robotic MIG welding cell", "Higher throughput, consistent weld quality"], [<b key="t1" className="font-semibold">{"Pharma packaging, Baddi"}</b>, "Vision inspection on a blister line", "Defective packs rejected automatically"], [<b key="t2" className="font-semibold">{"FMCG plant, Hosur"}</b>, "Palletising cell with mobile robots", "Manual lifting removed from end of line"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Solutions", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a free audit"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"The plant data stack"}</k.H3><div className="mt-4"><k.Steps items={[["Sense", "Vision cameras, vibration and energy sensors on every line."], ["Connect", "Edge gateways that talk to PLCs from any major vendor."], ["Decide", "Dashboards and alerts for downtime, scrap and changeovers."], ["Act", "Cobots, mobile robots and automated quality rejection."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ka-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other solutions"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"The office is open Monday to Saturday, 9 am – 6:30 pm. Contracted plants have 24 × 7 support."} /></k.Section>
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
