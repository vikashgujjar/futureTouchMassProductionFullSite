import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* CodeCraft Bootcamp, the website: a coding bootcamp in Bengaluru. Pale grey and green with a dark header, IBM Plex Sans, a practical layout: the curriculum week by week, programmes, the stack, mentors and an application form. */

const k = realSite({
  to, info, links,
  name: "CodeCraft",
  sub: "Full-stack JavaScript bootcamp · Bengaluru & online",
  cta: "Apply now",
  head: "font-plex-sans",
  colors: { ac: "#15803d", acDark: "#116a32", ink: "#0c1410", bg: "#f8faf8", soft: "#e8f0ea", dark: "#0c1410" },
  radius: "6px",
  button: "6px",
  header: "dark",
  top: "Cohort 28 starts 6 July · 40 seats · No coding experience needed",
  whatsapp: false,
  about: "A 16-week full-stack JavaScript bootcamp in HSR Layout, Bengaluru, and online: pair programming every day, a real client project and career support until you're hired.",
  where: "HSR Layout, Bengaluru, and live online.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "programme", label: "Programme", type: "select" as const, options: ["Full-time day cohort", "Part-time evening cohort", "Free prep course"], defaultValue: (["Full-time day cohort", "Part-time evening cohort", "Free prep course"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "experience", label: "Coding experience", type: "select" as const, options: ["None", "Some self-taught", "Some professional"], half: true },
  { name: "payment", label: "Preferred payment", type: "select" as const, options: ["Upfront", "Instalments", "Income share"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Apply for cohort 28"}
    sub={"A 20-minute logic test, then a friendly chat. No coding experience needed, just curiosity and the time to commit."}
    fields={fields(preset)}
    submit={"Send application"}
    success={"Application received. Your logic-test link is on its way."}
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">{"Fees"}</p><p className="mt-1 opacity-75">{"Pay upfront, in instalments or through an income share agreement. Full details after the logic test."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Full-stack JavaScript bootcamp · Bengaluru & online"} title={"From zero to developer in 16 weeks."} text={"Pair programming every day, a real client project and career support until you're hired. No coding experience needed."} photo={p.gallery[2]} photo2={p.gallery[4]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Apply now"}</k.Btn><k.Btn href={to.services} kind="outline">{"See the curriculum"}</k.Btn></>} note={"Cohort 28 starts 6 July · 40 seats"} />
      <k.Strip items={[["16 weeks", "Full-time"], ["24 weeks", "Part-time evenings"], ["1 : 8", "Mentors to students"], ["2 weeks", "Free prep course"]]} />
      <k.Section><div><k.H3>{"Curriculum"}</k.H3><div className="mt-4"><k.Table head={["Weeks", "Module", "What you learn"]} rows={[[<b key="t0" className="font-semibold">{"1 – 4"}</b>, "Web foundations", "HTML, CSS, JavaScript and Git"], [<b key="t1" className="font-semibold">{"5 – 8"}</b>, "Frontend", "React, TypeScript, Tailwind and accessibility"], [<b key="t2" className="font-semibold">{"9 – 12"}</b>, "Backend", "Node.js, REST APIs, auth and PostgreSQL"], [<b key="t3" className="font-semibold">{"13 – 16"}</b>, "Ship it", "Client project, deployment, system design and interviews"]]} /></div></div></k.Section>
      <k.Section><k.H2 more={["Programmes", to.services]}>{"Programmes"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.s.coding}><k.H2>{"How you learn"}</k.H2><div className="mt-6"><k.Ticks items={["Pair programming every day", "Code review on everything you write", "A real client project in the last four weeks", "One mentor for every eight students", "Mock interviews, portfolio reviews and referrals until you're hired"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Mentors"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Rahul Menon", role: "Lead mentor · frontend, 12 years", photo: p.team[0] }, { name: "Arjun Das", role: "Mentor · backend, 9 years", photo: p.team[1] }, { name: "Vivek Iyer", role: "Mentor · platform & DevOps, 10 years", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How to apply"}</k.H2><div className="mt-10"><k.Steps items={[["Apply", "A short form, no CV needed."], ["Logic test", "20 minutes, no coding required."], ["Chat", "A friendly call about your goals and schedule."], ["Prep course", "Two free weeks of basics before day one."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our graduates"}</k.H2><div className="mt-10"><k.Reviews items={[["I'd never written code before the prep course. Pair programming every day made it stick.", "Graduate, cohort 24"], ["The client project was the first thing every interviewer asked about.", "Graduate, now a frontend developer"], ["The evening cohort let me keep my job while I learned.", "Graduate, part-time cohort"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About CodeCraft"} crumb={[["About us"]]} photo={p.s.coding} />
      <k.Section>
        <k.Split photo={p.gallery[3]}>
          <k.H2>{"Taught by working engineers"}</k.H2>
          <k.Prose className="mt-5"><p>{"CodeCraft is a full-stack JavaScript bootcamp in HSR Layout, Bengaluru, also taught live online. Our mentors are working engineers with nine to twelve years of experience in frontend, backend and platform roles."}</p><p>{"You learn by building: pair programming every day, code review on everything and a real client project in the last four weeks. Career support carries on after the course until you're hired."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["16 weeks", "Full-time cohort"], ["40", "Seats per cohort"], ["1 : 8", "Mentor ratio"], ["Until hired", "Career support"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Mentors"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Rahul Menon", role: "Lead mentor · frontend, 12 years", photo: p.team[0] }, { name: "Arjun Das", role: "Mentor · backend, 9 years", photo: p.team[1] }, { name: "Vivek Iyer", role: "Mentor · platform & DevOps, 10 years", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Programmes"} crumb={[["Programmes"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">{"A full-time day cohort, a part-time evening cohort and a free prep course."}</p></k.Banner>
      <k.Section><div><k.H3>{"Curriculum"}</k.H3><div className="mt-4"><k.Table head={["Weeks", "Module", "What you learn"]} rows={[[<b key="t0" className="font-semibold">{"1 – 4"}</b>, "Web foundations", "HTML, CSS, JavaScript and Git"], [<b key="t1" className="font-semibold">{"5 – 8"}</b>, "Frontend", "React, TypeScript, Tailwind and accessibility"], [<b key="t2" className="font-semibold">{"9 – 12"}</b>, "Backend", "Node.js, REST APIs, auth and PostgreSQL"], [<b key="t3" className="font-semibold">{"13 – 16"}</b>, "Ship it", "Client project, deployment, system design and interviews"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Programmes", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Apply now"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How to apply"}</k.H3><div className="mt-4"><k.Steps items={[["Apply", "A short form, no CV needed."], ["Logic test", "20 minutes, no coding required."], ["Chat", "A friendly call about your goals and schedule."], ["Prep course", "Two free weeks of basics before day one."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`cc-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other programmes"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[2]} />
      <k.Section><k.ContactCards note={"The campus is open Monday to Friday, 9 am – 10 pm. Admissions reply within one working day."} /></k.Section>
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
