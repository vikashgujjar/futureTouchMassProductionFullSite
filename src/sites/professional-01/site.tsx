import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Mehta & Associates, the website: a law firm in Mumbai. Warm paper white, navy and burgundy, Libre Baskerville headings, a restrained chambers layout: practice areas, counsel, how to instruct us and a consultation request, with no testimonials. */

const k = realSite({
  to, info, links,
  name: "Mehta & Associates",
  sub: "Advocates & Solicitors · Est. 1974",
  cta: "Request a consultation",
  head: "font-baskerville",
  colors: { ac: "#6d1a2a", acDark: "#561521", ink: "#0f1b33", bg: "#f8f6f1", soft: "#ece7dd", dark: "#0f1b33" },
  radius: "2px",
  button: "2px",
  header: "center",
  top: "Mumbai · New Delhi · Est. 1974 · Consultations by appointment",
  whatsapp: false,
  about: "A full-service law firm in Mumbai and New Delhi, established in 1974: corporate, litigation and arbitration, real estate, insolvency, employment and private client work.",
  where: "Chambers in Fort, Mumbai, and New Delhi.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "area", label: "Practice area", type: "select" as const, options: ["Corporate & commercial", "Litigation & arbitration", "Real estate", "Banking & insolvency", "Employment", "Private client"], defaultValue: (["Corporate & commercial", "Litigation & arbitration", "Real estate", "Banking & insolvency", "Employment", "Private client"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "city", label: "Office", type: "select" as const, options: ["Mumbai", "New Delhi", "Either"], half: true },
  { name: "matter", label: "Brief description (no confidential details yet)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Request a consultation"}
    sub={"Initial consultations are confidential and conducted by a partner. We run a conflict check before any substantive discussion."}
    fields={fields(preset)}
    submit={"Submit request"}
    success={"Request received. Our office will contact you within one business day after a conflict check."}
    side={<div className="mt-6 rounded-[2px] bg-white p-5"><p className="font-semibold">{"Please don't send confidential details yet"}</p><p className="mt-1 opacity-75">{"A short outline is enough until the conflict check is complete."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Advocates & Solicitors · Mumbai · New Delhi"} title={"Considered advice. Decisive advocacy."} text={"A full-service law firm advising companies, family businesses and individuals since 1974, before courts, tribunals and arbitral panels."} photo={p.hero} photo2={p.gallery[0]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Request a consultation"}</k.Btn><k.Btn href={to.services} kind="outline">{"Practice areas"}</k.Btn></>} note={"Initial consultations are confidential and led by a partner"} />
      <k.Strip items={[["1974", "Established"], ["2", "Offices"], ["6", "Practice areas"], ["Same day", "Partner review of urgent papers"]]} />
      <k.Section tone="white" narrow><div className="rounded-[var(--r)] border-l-4 border-[var(--ac)] bg-[var(--soft)] p-6"><p className="font-semibold">{"Disclaimer"}</p><p className="mt-2 opacity-80">{"As per the rules of the Bar Council of India, advocates may not solicit work or advertise. This website provides information about the firm at the request of the user. Nothing here is legal advice or creates a lawyer-client relationship."}</p></div></k.Section>
      <k.Section><k.H2 more={["Practice areas", to.services]}>{"Practice areas"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[1]}><k.H2>{"How we work"}</k.H2><div className="mt-6"><k.Ticks items={["A partner leads every matter", "Fees agreed in writing, with litigation quoted by stage", "Confidentiality from the first conversation", "Urgent papers reviewed by a partner the same day"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Our counsel"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Priya Mehta", role: "Managing Partner · Corporate & M&A", photo: p.team[1] }, { name: "Anjali Deshmukh", role: "Partner · Litigation & arbitration", photo: p.tall }, { name: "Kabir Rao", role: "Senior Associate · Real estate & RERA", photo: p.team[2] }]} /></div></k.Section>
      <k.Section><div><k.H3>{"Where we appear"}</k.H3><div className="mt-4"><k.Table head={["Forum", "Matters"]} rows={[[<b key="t0" className="font-semibold">{"Supreme Court of India"}</b>, "Appeals and special leave petitions"], [<b key="t1" className="font-semibold">{"Bombay and Delhi High Courts"}</b>, "Commercial suits, writs and arbitration challenges"], [<b key="t2" className="font-semibold">{"NCLT benches"}</b>, "Insolvency and company law"], [<b key="t3" className="font-semibold">{"Arbitral tribunals"}</b>, "Domestic and international commercial arbitration"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How to instruct us"}</k.H2><div className="mt-10"><k.Steps items={[["Request a consultation", "Share a brief outline, without confidential details."], ["Conflict check", "We confirm we can act before any substantive discussion."], ["Consultation", "A confidential meeting with a partner."], ["Engagement letter", "Scope, team and fees agreed in writing."]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the firm"} crumb={[["About us"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.Split photo={p.gallery[4]}>
          <k.H2>{"Fifty years as counsel"}</k.H2>
          <k.Prose className="mt-5"><p>{"Mehta & Associates was founded in Mumbai in 1974 by Harish Mehta. Today the firm advises listed companies, family businesses and individuals from chambers in Fort, Mumbai, and in New Delhi."}</p><p>{"Every matter is led by a partner. We agree fees in writing before work begins, quote litigation by stage so there are no open-ended bills, and treat every conversation as confidential from the first meeting."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["1974", "Established"], ["2", "Offices"], ["Partner-led", "Every matter"], ["Written", "Fee agreements"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Our counsel"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Priya Mehta", role: "Managing Partner · Corporate & M&A", photo: p.team[1] }, { name: "Anjali Deshmukh", role: "Partner · Litigation & arbitration", photo: p.tall }, { name: "Kabir Rao", role: "Senior Associate · Real estate & RERA", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Practice areas"} crumb={[["Practice areas"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Corporate and commercial, litigation and arbitration, real estate, insolvency, employment and private client."}</p></k.Banner>
      <k.Section><div><k.H3>{"Where we appear"}</k.H3><div className="mt-4"><k.Table head={["Forum", "Matters"]} rows={[[<b key="t0" className="font-semibold">{"Supreme Court of India"}</b>, "Appeals and special leave petitions"], [<b key="t1" className="font-semibold">{"Bombay and Delhi High Courts"}</b>, "Commercial suits, writs and arbitration challenges"], [<b key="t2" className="font-semibold">{"NCLT benches"}</b>, "Insolvency and company law"], [<b key="t3" className="font-semibold">{"Arbitral tribunals"}</b>, "Domestic and international commercial arbitration"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Practice areas", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Request a consultation"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How to instruct us"}</k.H3><div className="mt-4"><k.Steps items={[["Request a consultation", "Share a brief outline, without confidential details."], ["Conflict check", "We confirm we can act before any substantive discussion."], ["Consultation", "A confidential meeting with a partner."], ["Engagement letter", "Scope, team and fees agreed in writing."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ma-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"Disclaimer"}</p><p className="mt-1 opacity-80">{"As per the rules of the Bar Council of India, advocates may not solicit work or advertise. This website provides information about the firm at the request of the user. Nothing here is legal advice or creates a lawyer-client relationship."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other practice areas"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.hero} />
      <k.Section><k.ContactCards note={"Chambers are open Monday to Friday, 9:30 am – 7 pm, and Saturday, 10 am – 2 pm. Consultations by appointment."} /></k.Section>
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
