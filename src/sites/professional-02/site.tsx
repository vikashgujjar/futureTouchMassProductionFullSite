import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Form Studio Architects, the website: an architecture studio in Ahmedabad. Gallery white and graphite, DM Sans, a minimal practice layout: services, principles, selected projects, process and a project brief form. */

const k = realSite({
  to, info, links,
  name: "Form Studio",
  sub: "Architecture & interiors · Ahmedabad / Mumbai",
  cta: "Start a project",
  head: "font-dm-sans",
  colors: { ac: "#3f3f46", acDark: "#27272a", ink: "#111111", bg: "#fafafa", soft: "#ececec", dark: "#111111" },
  radius: "0px",
  button: "0px",
  header: "bar",
  top: "Architecture and interiors across western India · Est. 2009 · 64 built works",
  whatsapp: false,
  about: "A 22-person architecture and interiors practice in Ahmedabad and Mumbai designing homes, workplaces and cultural buildings with local stone, deep shade and few materials.",
  where: "Studio on Law Garden Road, Ahmedabad; projects across western India.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "type", label: "Project", type: "select" as const, options: ["Residences", "Workplaces", "Cultural & public", "Interiors"], defaultValue: (["Residences", "Workplaces", "Cultural & public", "Interiors"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "location", label: "Site location", type: "text" as const, half: true },
  { name: "size", label: "Approximate built area", type: "text" as const, half: true },
  { name: "start", label: "When would you like to start?", type: "select" as const, options: ["Within 3 months", "3–12 months", "Just exploring"], half: true },
  { name: "brief", label: "About the project", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Start a project"}
    sub={"Tell us about the site and what you'd like to build. We read every brief personally and reply within a week."}
    fields={fields(preset)}
    submit={"Send brief"}
    success={"Thank you. We read every brief personally and reply within a week."}
    side={<div className="mt-6 rounded-[0px] bg-white p-5"><p className="font-semibold">{"Fees"}</p><p className="mt-1 opacity-75">{"Agreed in an appointment letter after we understand the brief, and billed by stage."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Architecture & interiors · Ahmedabad / Mumbai"} title={"Quiet buildings, built to last."} text={"Homes, workplaces and cultural buildings across western India, designed around light, climate and honest materials."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="light">{"Start a project"}</k.Btn><k.Btn href={to.services} kind="ghost">{"Our services"}</k.Btn></>} />
      <k.Strip items={[["2009", "Established"], ["22", "People"], ["64", "Built works"], ["1 week", "On site before we draw"]]} />
      <k.Section><k.H2 more={["Services", to.services]}>{"What we design"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[4]}><k.H2>{"What we hold to"}</k.H2><div className="mt-6"><k.Ticks items={["Light first: every plan starts with the sun path", "Honest materials: exposed concrete, lime plaster and local stone", "Climate as client: courtyards, jaalis and cross-ventilation before air-conditioning", "Less, better: fewer, more generous rooms"]} /></div></k.Split></k.Section>
      <k.Section><div><k.H3>{"Selected projects"}</k.H3><div className="mt-4"><k.Table head={["Project", "Type", "Year"]} rows={[[<b key="t0" className="font-semibold">{"Courtyard House, Ahmedabad"}</b>, "Residence", "2025"], [<b key="t1" className="font-semibold">{"Stepwell Library, Jodhpur"}</b>, "Cultural", "2024"], [<b key="t2" className="font-semibold">{"Brick Pavilion, Pune"}</b>, "Public pavilion", "2023"], [<b key="t3" className="font-semibold">{"Studio Offices, Mumbai"}</b>, "Workplace interiors", "2023"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"Process"}</k.H2><div className="mt-10"><k.Steps items={[["Listen", "Survey, climate study and brief, starting with a week on site."], ["Sketch", "Hand drawings and massing models."], ["Detail", "Construction drawings, quantities and approvals."], ["Build", "Site supervision through to handover."]]} /></div></k.Section>
      <k.Section tone="white"><k.H2>{"The studio"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ishaan Shah", role: "Principal", photo: p.team[0] }, { name: "Meera Joshi", role: "Partner, Interiors", photo: p.team[1] }, { name: "Tara Kulkarni", role: "Associate", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["The house stays cool through May with the fans barely on.", "Client, Courtyard House"], ["They spent a week on our site before drawing anything. It shows.", "Client, private residence, Vadodara"], ["Our team actually likes coming to the office now.", "Founder, design company, Mumbai"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the studio"} crumb={[["About us"]]} photo={p.gallery[3]} />
      <k.Section>
        <k.Split photo={p.s.architecture}>
          <k.H2>{"We draw by hand first"}</k.H2>
          <k.Prose className="mt-5"><p>{"Form Studio is a 22-person architecture and interiors practice founded in Ahmedabad in 2009, with a second studio in Mumbai. We have completed 64 buildings and interiors across western India."}</p><p>{"Every project begins with a week on site, studying light, wind and how people already use the land. We prefer local stone, lime and exposed concrete, deep shade and very few materials, and we stay involved through construction to handover."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["2009", "Founded"], ["22", "People"], ["64", "Built works"], ["2", "Studios"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"The studio"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ishaan Shah", role: "Principal", photo: p.team[0] }, { name: "Meera Joshi", role: "Partner, Interiors", photo: p.team[1] }, { name: "Tara Kulkarni", role: "Associate", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services"} crumb={[["Services"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Residences, workplaces, cultural buildings and interiors."}</p></k.Banner>
      <k.Section><div><k.H3>{"Selected projects"}</k.H3><div className="mt-4"><k.Table head={["Project", "Type", "Year"]} rows={[[<b key="t0" className="font-semibold">{"Courtyard House, Ahmedabad"}</b>, "Residence", "2025"], [<b key="t1" className="font-semibold">{"Stepwell Library, Jodhpur"}</b>, "Cultural", "2024"], [<b key="t2" className="font-semibold">{"Brick Pavilion, Pune"}</b>, "Public pavilion", "2023"], [<b key="t3" className="font-semibold">{"Studio Offices, Mumbai"}</b>, "Workplace interiors", "2023"]]} /></div></div></k.Section>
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
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Start a project"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Process"}</k.H3><div className="mt-4"><k.Steps items={[["Listen", "Survey, climate study and brief, starting with a week on site."], ["Sketch", "Hand drawings and massing models."], ["Detail", "Construction drawings, quantities and approvals."], ["Build", "Site supervision through to handover."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`fs-${s.slug}`} items={s.faq} /></div></div>
        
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
      <k.Section><k.ContactCards note={"The studio is open Monday to Friday, 10 am – 7 pm, and Saturday, 10 am – 2 pm. We reply to every brief within a week."} /></k.Section>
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
