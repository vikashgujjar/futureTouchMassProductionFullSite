import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Apex IIT-JEE Academy, the website: a JEE coaching institute in Kota. White and deep blue, Montserrat, a practical admissions layout: courses with fees, batch timings, a weekly timetable, the scholarship test and a registration form. */

const k = realSite({
  to, info, links,
  name: "Apex IIT-JEE",
  sub: "JEE Main & Advanced coaching · Kota · Jaipur",
  cta: "Register for the scholarship test",
  head: "font-montserrat",
  colors: { ac: "#1e40af", acDark: "#1a3690", ink: "#0f172a", bg: "#ffffff", soft: "#eef2fb", dark: "#0f172a" },
  radius: "8px",
  button: "8px",
  header: "bar",
  top: "Admissions open for session 2026–28 · Scholarship test on Sundays in March and April · Kota and Jaipur campuses",
  whatsapp: true,
  about: "Classroom and live-online coaching for JEE Main and Advanced in Kota and Jaipur: batches of 40, weekly tests, printed modules and a doubt desk open till 10 pm.",
  where: "Indra Vihar, Kota, and Malviya Nagar, Jaipur; live online classes across India.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "student", label: "Student's name", type: "text" as const, half: true },
  { name: "class", label: "Current class", type: "select" as const, options: ["Class 8–10", "Class 11", "Class 12", "12 passed"], half: true },
  { name: "course", label: "Course", type: "select" as const, options: ["2-year classroom", "1-year intensive", "Dropper batch", "Foundation (classes 8–10)"], defaultValue: (["2-year classroom", "1-year intensive", "Dropper batch", "Foundation (classes 8–10)"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "centre", label: "Test centre", type: "select" as const, options: ["Kota", "Jaipur", "Online"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Register for the scholarship test"}
    sub={"Sundays in March and April, at our centres or online. Free to register; win up to 90% off your fees."}
    fields={fields(preset)}
    submit={"Register free"}
    success={"You're registered! Your admit card will arrive by SMS and email three days before the test."}
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">{"Already decided?"}</p><p className="mt-1 opacity-75">{"Call us to book a counselling session and join a batch directly."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Courses & fees"} items={[["2-year classroom", "For students entering class 11; JEE Main and Advanced", "₹1,85,000 / year"], ["1-year intensive", "For students entering class 12", "₹1,95,000"], ["Dropper batch", "Full-day programme for repeaters, with daily tests", "₹1,75,000"], ["Foundation (classes 8–10)", "Olympiad preparation with JEE basics", "₹68,000 / year"]]} note={"Every course includes printed modules, 120+ tests on our app and monthly parent-teacher meetings. GST extra."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"JEE Main & Advanced · Kota and Jaipur"} title={"JEE coaching with a plan, a test every Sunday and teachers who answer doubts."} text={"Classroom and live-online batches of 40 students, printed modules, 120+ tests on our app and a doubt desk open till 10 pm."} photo={p.about} photo2={p.s.study} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Register for the scholarship test"}</k.Btn><k.Btn href={to.services} kind="outline">{"Courses & fees"}</k.Btn></>} note={"Scholarship test: win up to 90% off your fees"} />
      <k.Strip items={[["40", "Students per batch"], ["Every Sunday", "Full-length test"], ["10 pm", "Doubt desk open till"], ["Up to 90%", "Scholarship"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><div><k.H3>{"Batch timings"}</k.H3><div className="mt-4"><k.Table head={["Batch", "Timing", "Where", "Seats"]} rows={[[<b key="t0" className="font-semibold">{"Morning A"}</b>, "Mon – Sat, 7:00 – 10:30 am", "Kota campus", "Filling fast"], [<b key="t1" className="font-semibold">{"Evening B"}</b>, "Mon – Sat, 4:00 – 7:30 pm", "Jaipur campus", "Open"], [<b key="t2" className="font-semibold">{"Target 2027"}</b>, "Mon – Sat, 9:00 am – 3:00 pm", "Kota campus", "Filling fast"], [<b key="t3" className="font-semibold">{"Weekend"}</b>, "Sat – Sun, 9:00 am – 5:00 pm", "Live online", "Open"]]} /></div><p className="mt-3 text-sm opacity-60">{"Weekend and live-online batches follow the same syllabus and tests."}</p></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.hero}><k.H2>{"What every student gets"}</k.H2><div className="mt-6"><k.Ticks items={["Batches of at most 40, grouped by entrance-test score", "A full-length test every Sunday, with rank and analysis", "Printed modules and 120+ tests on our app", "A doubt desk open every day till 10 pm", "Test scores and attendance in the parent app, plus a monthly mentor meeting"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"How admission works"}</k.H2><div className="mt-10"><k.Steps items={[["Register", "Sign up free for the Apex Scholarship Admission Test."], ["Take the test", "Sundays in March and April, at our centres or online."], ["Get your result", "Scholarship of up to 90% based on your score."], ["Join a batch", "Choose a timing and pay the first instalment."]]} /></div></k.Section>
      <k.Section><k.H2 more={["Courses & fees", to.services]}>{"Courses"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From students and parents"}</k.H2><div className="mt-10"><k.Reviews items={[["The Sunday tests meant nothing surprised me in January.", "Student, 2-year classroom"], ["The parent app shows his scores and attendance after every test, so we always know where he stands.", "Parent of a class 12 student"], ["The doubt desk at night was what got me through organic chemistry.", "Student, dropper batch"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Apex"} crumb={[["About us"]]} photo={p.hero} />
      <k.Section>
        <k.Split photo={p.s.study}>
          <k.H2>{"Small batches, weekly tests, no surprises"}</k.H2>
          <k.Prose className="mt-5"><p>{"Apex IIT-JEE Academy coaches students for JEE Main and Advanced at campuses in Kota and Jaipur, and in live-online batches across India. Our physics, chemistry and maths faculty have taught for the JEE for many years."}</p><p>{"We keep batches to 40 students, grouped by entrance-test score so the pace suits everyone. Every Sunday is a full-length test, the doubt desk stays open till 10 pm, and parents see scores and attendance in our app after every test. As our head of physics Saurabh Jain puts it: we test every Sunday so nothing surprises you in January."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["2", "Campuses"], ["40", "Per batch"], ["120+", "Tests on the app"], ["Monthly", "Parent-teacher meetings"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.about, p.s.study, p.gallery[4]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Courses & fees"} crumb={[["Courses & fees"]]} photo={p.s.study}><p className="mt-4 max-w-xl text-lg text-white/85">{"Two-year and one-year classroom courses, a dropper batch and a foundation course for classes 8 to 10."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Batch timings"}</k.H3><div className="mt-4"><k.Table head={["Batch", "Timing", "Where", "Seats"]} rows={[[<b key="t0" className="font-semibold">{"Morning A"}</b>, "Mon – Sat, 7:00 – 10:30 am", "Kota campus", "Filling fast"], [<b key="t1" className="font-semibold">{"Evening B"}</b>, "Mon – Sat, 4:00 – 7:30 pm", "Jaipur campus", "Open"], [<b key="t2" className="font-semibold">{"Target 2027"}</b>, "Mon – Sat, 9:00 am – 3:00 pm", "Kota campus", "Filling fast"], [<b key="t3" className="font-semibold">{"Weekend"}</b>, "Sat – Sun, 9:00 am – 5:00 pm", "Live online", "Open"]]} /></div><p className="mt-3 text-sm opacity-60">{"Weekend and live-online batches follow the same syllabus and tests."}</p></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Courses & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Register for the scholarship test"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"What every student gets"}</k.H3><div className="mt-4"><k.Ticks items={["Batches of at most 40, grouped by entrance-test score", "A full-length test every Sunday, with rank and analysis", "Printed modules and 120+ tests on our app", "A doubt desk open every day till 10 pm", "Test scores and attendance in the parent app, plus a monthly mentor meeting"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ap-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other courses"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"The office is open Monday to Saturday, 8 am – 8 pm. Jaipur campus: Malviya Nagar, Jaipur."} /></k.Section>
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
