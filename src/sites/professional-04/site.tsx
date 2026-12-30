import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Northstar Consulting, the website: a management consultancy. Cool white, navy and teal, Manrope, a corporate layout: capabilities, industries, how an engagement runs, recent work and a conversation request form. */

const k = realSite({
  to, info, links,
  name: "Northstar",
  sub: "Management consulting",
  cta: "Talk to a partner",
  head: "font-manrope",
  colors: { ac: "#0e7c7e", acDark: "#0b6466", ink: "#0b1f33", bg: "#f5f8fa", soft: "#e3ecf1", dark: "#0b1f33" },
  radius: "8px",
  button: "6px",
  header: "bar",
  top: "Senior-led teams of 3–6 · Partners on site every week · Part of every fee tied to agreed outcomes",
  whatsapp: false,
  about: "A management consultancy for India's mid-market companies: growth strategy, operations, organisation and analytics, with part of every fee tied to agreed outcomes.",
  where: "Offices in Mumbai, Bengaluru, Gurugram and Singapore.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "topic", label: "Topic", type: "select" as const, options: ["Growth strategy", "Operations excellence", "Organisation & people", "Digital & analytics", "Something else"], defaultValue: (["Growth strategy", "Operations excellence", "Organisation & people", "Digital & analytics", "Something else"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "revenue", label: "Annual revenue", type: "select" as const, options: ["Under ₹250 Cr", "₹250 – 1,000 Cr", "₹1,000 – 5,000 Cr", "Above ₹5,000 Cr"], half: true },
  { name: "role", label: "Your role", type: "text" as const, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Talk to a partner"}
    sub={"A 45-minute conversation about your biggest problem. No pitch deck, no junior analysts."}
    fields={fields(preset)}
    submit={"Request a conversation"}
    success={"Thank you. A partner's office will be in touch within two business days."}
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">{"Confidential"}</p><p className="mt-1 opacity-75">{"We'll sign an NDA before any detailed discussion."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Management consulting · Mumbai, Bengaluru, Gurugram"} title={"Results you can measure, not slides."} text={"Senior-led teams for India's mid-market leaders, working alongside your people on growth, operations and organisation, with part of our fee tied to the outcomes we agree up front."} photo={p.gallery[0]} photo2={p.gallery[4]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Talk to a partner"}</k.Btn><k.Btn href={to.services} kind="outline">{"Our capabilities"}</k.Btn></>} note={"A 45-minute first conversation with a partner, no pitch deck"} />
      <k.Strip items={[["3–6", "Senior-led team size"], ["Weekly", "Partners on site"], ["12 weeks", "Typical engagement"], ["Outcome-linked", "Fees"]]} />
      <k.Section><k.H2 more={["Capabilities", to.services]}>{"Capabilities"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How an engagement runs"}</k.H2><div className="mt-10"><k.Steps items={[["Weeks 1–2 · Diagnose", "Data deep-dive and stakeholder interviews."], ["Weeks 3–6 · Design", "Options tested with your leadership, not presented to them."], ["Weeks 7–12 · Deliver", "Pilots with clear KPIs, owned by your teams."], ["Month 4+ · Sustain", "Quarterly check-ins until targets are met."]]} /></div></k.Section>
      <k.Section><div><k.H3>{"Recent work"}</k.H3><div className="mt-4"><k.Table head={["Client", "Challenge", "What we did"]} rows={[[<b key="t0" className="font-semibold">{"Auto-components group"}</b>, "Margins eroding across nine plants", "Procurement and plant footprint redesign"], [<b key="t1" className="font-semibold">{"Fashion retailer"}</b>, "Online growth cannibalising stores", "Shared inventory and omnichannel fulfilment"], [<b key="t2" className="font-semibold">{"Hospital chain"}</b>, "Low bed occupancy despite long OPD queues", "Admissions and discharge process redesign"], [<b key="t3" className="font-semibold">{"B2B software company"}</b>, "Lengthening sales cycles", "Segmentation and sales-process redesign"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.s.consulting}><k.H2>{"Industries we know deeply"}</k.H2><div className="mt-6"><k.Ticks items={["Manufacturing: plant footprint, procurement and working capital", "Consumer and retail: pricing, assortment and D2C growth", "Financial services: digital lending, risk and branch networks", "Healthcare: hospital operations and payer strategy"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Partners"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Aditi Narang", role: "Managing Partner, Mumbai", photo: p.team[1] }, { name: "Vikram Sethi", role: "Partner, Operations", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["They tested every option with our plant heads before recommending anything.", "CFO, auto-components group"], ["The team was small and senior, and the partner was in our office every week.", "CEO, retail chain"], ["Fees linked to results made the conversation with our board easy.", "Managing director, hospital group"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Northstar"} crumb={[["About us"]]} photo={p.s.consulting} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Small, senior teams that stay until it works"}</k.H2>
          <k.Prose className="mt-5"><p>{"Northstar is a management consultancy for mid-market companies in India and South-East Asia. We work on growth strategy, operations, organisation and analytics, with offices in Mumbai, Bengaluru, Gurugram and Singapore."}</p><p>{"Our teams are small and senior, three to six people, with a partner on site every week. We test options with your leadership rather than presenting to them, hand pilots to your teams to own, and tie part of our fee to the outcomes we agree at the start."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["4", "Offices"], ["3–6", "People per team"], ["Weekly", "Partner on site"], ["Outcome-linked", "Fees"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Partners"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Aditi Narang", role: "Managing Partner, Mumbai", photo: p.team[1] }, { name: "Vikram Sethi", role: "Partner, Operations", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Capabilities"} crumb={[["Capabilities"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Growth strategy, operations excellence, organisation and people, and digital and analytics."}</p></k.Banner>
      <k.Section><div><k.H3>{"Recent work"}</k.H3><div className="mt-4"><k.Table head={["Client", "Challenge", "What we did"]} rows={[[<b key="t0" className="font-semibold">{"Auto-components group"}</b>, "Margins eroding across nine plants", "Procurement and plant footprint redesign"], [<b key="t1" className="font-semibold">{"Fashion retailer"}</b>, "Online growth cannibalising stores", "Shared inventory and omnichannel fulfilment"], [<b key="t2" className="font-semibold">{"Hospital chain"}</b>, "Low bed occupancy despite long OPD queues", "Admissions and discharge process redesign"], [<b key="t3" className="font-semibold">{"B2B software company"}</b>, "Lengthening sales cycles", "Segmentation and sales-process redesign"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Capabilities", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Talk to a partner"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How an engagement runs"}</k.H3><div className="mt-4"><k.Steps items={[["Weeks 1–2 · Diagnose", "Data deep-dive and stakeholder interviews."], ["Weeks 3–6 · Design", "Options tested with your leadership, not presented to them."], ["Weeks 7–12 · Deliver", "Pilots with clear KPIs, owned by your teams."], ["Month 4+ · Sustain", "Quarterly check-ins until targets are met."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ns-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other capabilities"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"Our offices are open Monday to Friday, 9 am – 7 pm. A partner's office replies within two business days."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[4]} />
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
