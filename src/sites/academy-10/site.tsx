import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Elevate IELTS & Careers, the website: an IELTS and study-abroad centre in Chandigarh. Soft white and indigo, Plus Jakarta Sans, a practical layout: IELTS batches with fees, destinations, the study-abroad steps and a counselling form. */

const k = realSite({
  to, info, links,
  name: "Elevate",
  sub: "IELTS coaching & study abroad · Chandigarh · Ludhiana",
  cta: "Book free counselling",
  head: "font-jakarta",
  colors: { ac: "#4338ca", acDark: "#3730a3", ink: "#151634", bg: "#fbfbff", soft: "#eceefb", dark: "#151634" },
  radius: "14px",
  button: "10px",
  header: "bar",
  top: "IELTS batches start every month · 12 full mock tests · Offices in Chandigarh and Ludhiana",
  whatsapp: true,
  about: "IELTS coaching and study-abroad counselling in Chandigarh and Ludhiana, for the UK, Canada, Australia and Ireland, from your first mock test to your first day on campus.",
  where: "Sector 17, Chandigarh, and Model Town, Ludhiana.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "I need", type: "select" as const, options: ["IELTS coaching", "University admissions", "Visa guidance"], defaultValue: (["IELTS coaching", "University admissions", "Visa guidance"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "country", label: "Preferred country", type: "select" as const, options: ["United Kingdom", "Canada", "Australia", "Ireland", "Not sure yet"], half: true },
  { name: "intake", label: "Intake", type: "select" as const, options: ["Jan 2027", "May 2027", "Sep 2027"], half: true },
  { name: "ielts", label: "IELTS status", type: "select" as const, options: ["Not started", "Booked my test", "Have my score"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Free 30-minute counselling"}
    sub={"Honest advice on courses, costs and timelines, before you spend a rupee."}
    fields={fields(preset)}
    submit={"Book my session"}
    success={"You're booked. Your counsellor will call at the time you choose from the link we send."}
    side={<div className="mt-6 rounded-[14px] bg-white p-5"><p className="font-semibold">{"Bring"}</p><p className="mt-1 opacity-75">{"Your marksheets and any IELTS score you already have."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"IELTS batches"} items={[["Weekday morning", "Mon – Fri, 7 – 9 am · 6 weeks", "₹14,500"], ["Weekday evening", "Mon – Fri, 7 – 9 pm · 6 weeks", "₹14,500"], ["Weekend intensive", "Sat – Sun, 10 am – 2 pm · 5 weekends", "₹16,000"], ["One-to-one online", "Flexible timing · 20 hours", "₹22,000"]]} note={"Every batch includes 12 full mock tests with band-score feedback. The IELTS exam fee is paid separately."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"IELTS coaching & study abroad · Chandigarh · Ludhiana"} title={"IELTS coaching and study-abroad help, under one roof."} text={"Six-week IELTS batches with 12 full mock tests, and honest advice on courses, universities and visas for the UK, Canada, Australia and Ireland."} photo={p.gallery[1]} photo2={p.s.study} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book free counselling"}</k.Btn><k.Btn href={to.services} kind="outline">{"IELTS batches"}</k.Btn></>} note={"Free 30-minute counselling, before you spend a rupee"} />
      <k.Strip items={[["6 weeks", "IELTS batch"], ["12", "Full mock tests"], ["4", "Study destinations"], ["Free", "Counselling"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Courses & fees", to.services]}>{"What we offer"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"From mock test to campus"}</k.H2><div className="mt-10"><k.Steps items={[["IELTS preparation", "Six-week batches with 12 full mocks."], ["Shortlist", "Courses and universities that fit your profile and budget."], ["Apply & visa", "SOP review, applications, financial documents and mock visa interviews."], ["Pre-departure", "Briefing, packing list and help finding housing."]]} /></div></k.Section>
      <k.Section><div><k.H3>{"Where our students go"}</k.H3><div className="mt-4"><k.Table head={["Country", "Popular for"]} rows={[[<b key="t0" className="font-semibold">{"United Kingdom"}</b>, "One-year master's degrees"], [<b key="t1" className="font-semibold">{"Canada"}</b>, "Co-op diplomas and degrees"], [<b key="t2" className="font-semibold">{"Australia"}</b>, "Degrees with post-study work options"], [<b key="t3" className="font-semibold">{"Ireland"}</b>, "Tech and pharma courses"]]} /></div><p className="mt-3 text-sm opacity-60">{"Visa and post-study work rules change often; we'll give you the current rules in your counselling session."}</p></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[3]}><k.H2>{"Academic or General Training?"}</k.H2><div className="mt-6"><k.Ticks items={["Academic: for university admissions", "General Training: for work visas and most permanent-residence applications", "Scores are valid for two years from the test date", "We'll confirm which you need in your counselling session"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our students"}</k.H2><div className="mt-10"><k.Reviews items={[["The weekly mocks with written feedback lifted my writing score the most.", "Student, weekend intensive"], ["Rohan was honest about costs and which universities were realistic for me.", "Student now studying in the UK"], ["They checked every page of my visa file before I submitted it.", "Student now studying in Canada"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Elevate"} crumb={[["About us"]]} photo={p.gallery[3]} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Honest advice before you spend a rupee"}</k.H2>
          <k.Prose className="mt-5"><p>{"Elevate IELTS & Careers coaches students for IELTS and guides them through studying abroad, from offices in Sector 17, Chandigarh, and Model Town, Ludhiana. Our senior counsellor, Rohan Kapoor, has advised students for 11 years."}</p><p>{"We start every journey with free, honest counselling on courses, costs and timelines. Then we prepare you for IELTS, shortlist universities, review your statement of purpose and help with your visa documents, through to pre-departure."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["2", "Offices"], ["12", "Mock tests per batch"], ["4", "Destinations"], ["Free", "First counselling session"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[1], p.gallery[3], p.gallery[4]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Courses & fees"} crumb={[["Courses & fees"]]} photo={p.s.study}><p className="mt-4 max-w-xl text-lg text-white/85">{"IELTS coaching, university admissions and visa guidance."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Where our students go"}</k.H3><div className="mt-4"><k.Table head={["Country", "Popular for"]} rows={[[<b key="t0" className="font-semibold">{"United Kingdom"}</b>, "One-year master's degrees"], [<b key="t1" className="font-semibold">{"Canada"}</b>, "Co-op diplomas and degrees"], [<b key="t2" className="font-semibold">{"Australia"}</b>, "Degrees with post-study work options"], [<b key="t3" className="font-semibold">{"Ireland"}</b>, "Tech and pharma courses"]]} /></div><p className="mt-3 text-sm opacity-60">{"Visa and post-study work rules change often; we'll give you the current rules in your counselling session."}</p></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Courses & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book free counselling"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"From mock test to campus"}</k.H3><div className="mt-4"><k.Steps items={[["IELTS preparation", "Six-week batches with 12 full mocks."], ["Shortlist", "Courses and universities that fit your profile and budget."], ["Apply & visa", "SOP review, applications, financial documents and mock visa interviews."], ["Pre-departure", "Briefing, packing list and help finding housing."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`el-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note={"Both offices are open Monday to Saturday, 7 am – 9 pm, and Sunday, 10 am – 2 pm. Ludhiana office: Model Town, Ludhiana."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.about} />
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
