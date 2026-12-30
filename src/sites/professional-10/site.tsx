import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Insight HR Partners, the website: a recruitment and HR firm in Bengaluru. Soft white and violet, Epilogue, a two-audience layout: services for employers, current open roles with salaries, how it works for candidates and a contact form. */

const k = realSite({
  to, info, links,
  name: "Insight HR",
  sub: "Recruitment & HR advisory",
  cta: "Hire with us",
  head: "font-epilogue",
  colors: { ac: "#7c3aed", acDark: "#6d28d9", ink: "#1e1b2e", bg: "#fbfaff", soft: "#efecf9", dark: "#1e1b2e" },
  radius: "14px",
  button: "10px",
  header: "bar",
  top: "Success fee only · 90-day free replacement · Shortlist within 10 working days",
  whatsapp: false,
  about: "A recruitment and HR advisory firm for growing Indian companies: leadership searches, specialist and volume hiring, and HR policies, with offices in Bengaluru, Mumbai and Gurugram.",
  where: "Offices in Bengaluru, Mumbai and Gurugram.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "who", label: "I am", type: "select" as const, options: ["An employer, hiring", "A candidate", "Looking for HR advisory"], half: true },
  { name: "service", label: "Service", type: "select" as const, options: ["Leadership hiring", "Specialist & volume hiring", "HR advisory"], defaultValue: (["Leadership hiring", "Specialist & volume hiring", "HR advisory"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "message", label: "Message (or your LinkedIn link)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Let's talk people"}
    sub={"Employers and candidates: we read every message and reply within one working day."}
    fields={fields(preset)}
    submit={"Send message"}
    success={"Thank you. A consultant will get back to you within one working day."}
    side={<div className="mt-6 rounded-[14px] bg-white p-5"><p className="font-semibold">{"Candidates"}</p><p className="mt-1 opacity-75">{"Send your CV or a LinkedIn link in the message. You never pay us anything."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Recruitment & HR advisory · Bengaluru, Mumbai, Gurugram"} title={"The right people change everything."} text={"We find leaders and specialists for growing Indian companies, and help you build the culture that keeps them."} photo={p.gallery[3]} photo2={p.team[0]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"I'm hiring"}</k.Btn><k.Btn href={to.services} kind="outline">{"Open roles"}</k.Btn></>} note={"Shortlist within 10 working days for most mid-level roles"} />
      <k.Strip items={[["8.33%", "Of first-year CTC, on joining"], ["90 days", "Free replacement"], ["10 days", "To a shortlist"], ["₹0", "For candidates, always"]]} />
      <k.Section><k.H2 more={["Services", to.services]}>{"For employers"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section><div><k.H3>{"Open roles"}</k.H3><div className="mt-4"><k.Table head={["Role", "Company", "Location", "Salary"]} rows={[[<b key="t0" className="font-semibold">{"Head of Finance"}</b>, "Series B fintech", "Bengaluru", "₹55–70 L"], [<b key="t1" className="font-semibold">{"Plant HR Manager"}</b>, "Auto-components company", "Chennai", "₹22–28 L"], [<b key="t2" className="font-semibold">{"Senior Product Designer"}</b>, "Consumer health app", "Remote (India)", "₹30–40 L"], [<b key="t3" className="font-semibold">{"Regional Sales Lead"}</b>, "Specialty chemicals", "Ahmedabad", "₹25–32 L"], [<b key="t4" className="font-semibold">{"People Partner"}</b>, "D2C beauty brand", "Mumbai", "₹18–24 L"]]} /></div><p className="mt-3 text-sm opacity-60">{"Updated every Monday. All roles are full-time. Send your CV through the contact form."}</p></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How hiring with us works"}</k.H2><div className="mt-10"><k.Steps items={[["Brief", "We meet the hiring manager and the team, not just HR."], ["Search", "Our network plus targeted outreach."], ["Shortlist", "Three to five assessed candidates within 10 working days."], ["Offer", "We support the offer, notice period and first 90 days."]]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[2]}><k.H2>{"For candidates"}</k.H2><div className="mt-6"><k.Ticks items={["Send your CV or just a LinkedIn link; no cover letters needed", "A 30-minute call about what you want next, not just your last title", "We put you forward only with your yes, and always tell you the company", "Win or lose, you hear back within five working days of every interview", "You never pay us anything"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Who you'll work with"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ritu Sharma", role: "Founder, leadership hiring", photo: p.team[0] }, { name: "Aditya Menon", role: "Head, specialist hiring", photo: p.team[1] }, { name: "Pooja Iyer", role: "Head, HR advisory", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["They spent more time understanding our team than any firm we'd worked with. Both leaders they placed are still with us three years on.", "Kavya Menon, CHRO, healthcare group"], ["Five strong candidates in nine days for a role we'd been stuck on for months.", "Founder, fintech company"], ["The feedback after every interview made a real difference to me.", "Candidate placed as a product lead"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Insight HR"} crumb={[["About us"]]} photo={p.gallery[0]} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>{"People first, always"}</k.H2>
          <k.Prose className="mt-5"><p>{"Insight HR Partners finds leaders and specialists for growing Indian companies and advises them on HR policies, performance systems and compensation. We have offices in Bengaluru, Mumbai and Gurugram."}</p><p>{"We meet the team a new hire will join, not just HR, and we treat candidates the way we'd want to be treated: honest feedback after every interview, and never putting anyone forward without their yes."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["3", "Offices"], ["8.33%", "Success fee"], ["90 days", "Replacement guarantee"], ["5 days", "Feedback to candidates"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Who you'll work with"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ritu Sharma", role: "Founder, leadership hiring", photo: p.team[0] }, { name: "Aditya Menon", role: "Head, specialist hiring", photo: p.team[1] }, { name: "Pooja Iyer", role: "Head, HR advisory", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services"} crumb={[["Services"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Leadership hiring, specialist and volume hiring, and HR advisory."}</p></k.Banner>
      <k.Section><div><k.H3>{"Open roles"}</k.H3><div className="mt-4"><k.Table head={["Role", "Company", "Location", "Salary"]} rows={[[<b key="t0" className="font-semibold">{"Head of Finance"}</b>, "Series B fintech", "Bengaluru", "₹55–70 L"], [<b key="t1" className="font-semibold">{"Plant HR Manager"}</b>, "Auto-components company", "Chennai", "₹22–28 L"], [<b key="t2" className="font-semibold">{"Senior Product Designer"}</b>, "Consumer health app", "Remote (India)", "₹30–40 L"], [<b key="t3" className="font-semibold">{"Regional Sales Lead"}</b>, "Specialty chemicals", "Ahmedabad", "₹25–32 L"], [<b key="t4" className="font-semibold">{"People Partner"}</b>, "D2C beauty brand", "Mumbai", "₹18–24 L"]]} /></div><p className="mt-3 text-sm opacity-60">{"Updated every Monday. All roles are full-time. Send your CV through the contact form."}</p></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Hire with us"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How hiring with us works"}</k.H3><div className="mt-4"><k.Steps items={[["Brief", "We meet the hiring manager and the team, not just HR."], ["Search", "Our network plus targeted outreach."], ["Shortlist", "Three to five assessed candidates within 10 working days."], ["Offer", "We support the offer, notice period and first 90 days."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ih-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[2]} />
      <k.Section><k.ContactCards note={"Our offices are open Monday to Friday, 9:30 am – 6:30 pm. A consultant replies within one working day."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.s.consulting} />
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
