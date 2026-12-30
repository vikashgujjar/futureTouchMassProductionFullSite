import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Swara Music School, the website: a music school in Pune. Warm ivory and deep red, Prata headings, a friendly layout: instruments with monthly fees, the faculty, recitals and events, and a free trial form. */

const k = realSite({
  to, info, links,
  name: "Swara",
  sub: "Music school · Kothrud, Pune · Since 2003",
  cta: "Book a free trial",
  head: "font-prata",
  colors: { ac: "#7f1d1d", acDark: "#661717", ink: "#1f1414", bg: "#fbf7f2", soft: "#f1e8de", dark: "#1f1414" },
  radius: "10px",
  button: "999px",
  header: "center",
  top: "Piano · Guitar · Violin · Hindustani vocal · Free 30-minute trial lesson",
  whatsapp: true,
  about: "A music school in Kothrud, Pune, teaching piano, guitar, violin and Hindustani vocal since 2003: small classes, patient teachers and two recitals a year.",
  where: "Karve Road, Kothrud, Pune.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "instrument", label: "Instrument", type: "select" as const, options: ["Piano", "Guitar", "Violin", "Hindustani vocal"], defaultValue: (["Piano", "Guitar", "Violin", "Hindustani vocal"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "age", label: "Student's age", type: "text" as const, half: true },
  { name: "level", label: "Experience", type: "select" as const, options: ["Complete beginner", "Some lessons before", "Preparing for a grade exam"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Your first lesson is on us"}
    sub={"A 30-minute trial with a teacher, to see which instrument, and which teacher, fits."}
    fields={fields(preset)}
    submit={"Book my free trial"}
    success={"See you at the studio. We'll call to fix a trial slot that suits you."}
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">{"No instrument yet?"}</p><p className="mt-1 opacity-75">{"You don't need one for the first month."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Monthly fees"} items={[["Hindustani vocal", "8 classes a month, groups of 6 · ages 7+", "₹3,200 / month"], ["Guitar", "8 classes a month, groups of 4 · ages 8+", "₹3,600 / month"], ["Violin", "4 private lessons a month · ages 6+", "₹4,000 / month"], ["Piano", "4 private lessons a month · ages 6+", "₹4,200 / month"]]} note={"One-time registration ₹1,000. Siblings get 10% off."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Music school · Kothrud, Pune · Since 2003"} title={"Music lessons for children and adults, from first notes to graded exams."} text={"Piano, guitar, violin and Hindustani vocal, in 45-minute weekly lessons, one-to-one or in small groups."} photo={p.hero} photo2={p.s.music} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a free trial"}</k.Btn><k.Btn href={to.services} kind="outline">{"Courses & fees"}</k.Btn></>} note={"Your first 30-minute lesson is free"} />
      <k.Strip items={[["2003", "Teaching since"], ["4", "Instruments"], ["2", "Recitals a year"], ["10%", "Sibling discount"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Courses & fees", to.services]}>{"Courses"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Recitals & events"}</k.H3><div className="mt-4"><k.Table head={["Date", "Event", "Details"]} rows={[[<b key="t0" className="font-semibold">{"Sat 18 Apr"}</b>, "Spring Recital", "Every student performs one piece, in a city auditorium. Free entry for families."], [<b key="t1" className="font-semibold">{"Sun 26 Jul"}</b>, "Monsoon Raga Baithak", "An evening of Malhar ragas by our vocal and violin students, at the studio."], [<b key="t2" className="font-semibold">{"Sat 12 Sep"}</b>, "Exam-prep masterclass", "Grade 5–8 candidates play for a visiting examiner and get written feedback."], [<b key="t3" className="font-semibold">{"Sat 12 Dec"}</b>, "Winter Showcase", "Ensembles, bands and soloists: our biggest night of the year."]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.tall}><k.H2>{"Why families choose Swara"}</k.H2><div className="mt-6"><k.Ticks items={["45-minute weekly lessons, one-to-one or in small groups", "Preparation for international and national graded exams", "Practice rooms with instruments, free to book on weekdays", "Two recitals a year, on a real stage", "No instrument needed for the first month"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"The faculty"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ronit Fernandes", role: "Guitar", photo: p.team[0] }, { name: "Pt. Anand Kulkarni", role: "Hindustani vocal · Kirana gharana", photo: p.team[1] }, { name: "Daniel Sequeira", role: "Piano", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our families"}</k.H2><div className="mt-10"><k.Reviews items={[["My daughter played her first piece on stage after six months. She hasn't stopped practising since.", "Parent of a piano student, age 8"], ["I started guitar at 42. Ronit is endlessly patient.", "Adult guitar student"], ["The raga baithak evenings are the highlight of our year.", "Parent of a vocal student"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Swara"} crumb={[["About us"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.Split photo={p.s.music}>
          <k.H2>{"Twenty years of patient teaching"}</k.H2>
          <k.Prose className="mt-5"><p>{"Swara Music School has taught piano, guitar, violin and Hindustani vocal in Kothrud, Pune, since 2003. Our students range from six-year-olds to retirees."}</p><p>{"Classes are small and teachers are patient. Students who want to can prepare for graded exams at every level, and everyone plays at our two recitals each year, on a real stage in front of family and friends."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["2003", "Founded"], ["4", "Instruments"], ["2", "Recitals a year"], ["6+", "Ages we teach"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"The faculty"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ronit Fernandes", role: "Guitar", photo: p.team[0] }, { name: "Pt. Anand Kulkarni", role: "Hindustani vocal · Kirana gharana", photo: p.team[1] }, { name: "Daniel Sequeira", role: "Piano", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Courses & fees"} crumb={[["Courses & fees"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Piano, guitar, violin and Hindustani vocal, for children and adults."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Recitals & events"}</k.H3><div className="mt-4"><k.Table head={["Date", "Event", "Details"]} rows={[[<b key="t0" className="font-semibold">{"Sat 18 Apr"}</b>, "Spring Recital", "Every student performs one piece, in a city auditorium. Free entry for families."], [<b key="t1" className="font-semibold">{"Sun 26 Jul"}</b>, "Monsoon Raga Baithak", "An evening of Malhar ragas by our vocal and violin students, at the studio."], [<b key="t2" className="font-semibold">{"Sat 12 Sep"}</b>, "Exam-prep masterclass", "Grade 5–8 candidates play for a visiting examiner and get written feedback."], [<b key="t3" className="font-semibold">{"Sat 12 Dec"}</b>, "Winter Showcase", "Ensembles, bands and soloists: our biggest night of the year."]]} /></div></div></div></k.Section>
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
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a free trial"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Why families choose Swara"}</k.H3><div className="mt-4"><k.Ticks items={["45-minute weekly lessons, one-to-one or in small groups", "Preparation for international and national graded exams", "Practice rooms with instruments, free to book on weekdays", "Two recitals a year, on a real stage", "No instrument needed for the first month"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`sw-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other courses"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.hero} />
      <k.Section><k.ContactCards note={"The studio is open weekdays 3 – 9 pm and weekends 9 am – 7 pm."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
