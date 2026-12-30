import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Nritya Dance Academy, the website: a dance academy in Bengaluru. Soft white and magenta, Josefin Sans, an energetic but practical layout: styles, the weekly timetable, monthly passes, levels and a free trial form. */

const k = realSite({
  to, info, links,
  name: "Nritya",
  sub: "Dance academy · Indiranagar, Bengaluru",
  cta: "Book a free trial",
  head: "font-josefin",
  colors: { ac: "#a21caf", acDark: "#86198f", ink: "#1a1220", bg: "#fdfaff", soft: "#f4ecf6", dark: "#1a1220" },
  radius: "12px",
  button: "999px",
  header: "bar",
  top: "Bharatanatyam · Contemporary · Hip-hop · Ballet · Ages 5 to 55 · First class free",
  whatsapp: true,
  about: "A dance academy in Indiranagar, Bengaluru, teaching Bharatanatyam, contemporary, hip-hop and ballet to ages 5 to 55, in three sprung-floor studios.",
  where: "100 Feet Road, Indiranagar, Bengaluru.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "style", label: "Style", type: "select" as const, options: ["Bharatanatyam", "Contemporary", "Hip-hop", "Ballet"], defaultValue: (["Bharatanatyam", "Contemporary", "Hip-hop", "Ballet"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "age", label: "Age group", type: "select" as const, options: ["5–8", "9–14", "15–18", "Adult"], half: true },
  { name: "day", label: "Preferred day", type: "select" as const, options: ["Weekday", "Saturday", "Sunday"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Your first class is free"}
    sub={"Wear something you can move in and bring water. We'll WhatsApp your trial slot within a few hours."}
    fields={fields(preset)}
    submit={"Book my trial"}
    success={"See you on the floor! We'll WhatsApp your trial slot within a few hours."}
    side={<div className="mt-6 rounded-[12px] bg-white p-5"><p className="font-semibold">{"Never danced?"}</p><p className="mt-1 opacity-75">{"Start in any Level 1 class. Your teacher will suggest the right style and batch."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Monthly passes"} items={[["Kids' pass (ages 5–12)", "2 classes a week, any style", "₹2,800 / month"], ["Adult pass", "2 classes a week, any style at your level", "₹3,400 / month"], ["Unlimited pass", "Any class at your level, plus the Friday cypher", "₹5,200 / month"], ["Drop-in class", "One class, any style", "₹600"]]} note={"One pass works across styles at the same level. Annual showcase costume fee is separate."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Dance academy · Indiranagar, Bengaluru"} title={"Dance classes for ages 5 to 55."} text={"Bharatanatyam, contemporary, hip-hop and ballet, in three sprung-floor studios. Your first class is free."} photo={p.gallery[1]} actions={<><k.Btn href={k.ctaHref} kind="light">{"Book a free trial"}</k.Btn><k.Btn href={to.services} kind="ghost">{"Styles & fees"}</k.Btn></>} />
      <k.Strip items={[["4", "Dance styles"], ["3", "Sprung-floor studios"], ["5 – 55", "Ages we teach"], ["Free", "First class"]]} />
      <k.Section><k.H2 more={["Styles & fees", to.services]}>{"Pick your style"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Weekly timetable"}</k.H3><div className="mt-4"><k.Table head={["Day & time", "Class", "Studio"]} rows={[[<b key="t0" className="font-semibold">{"Mon & Wed, 6:30 – 7:30 am"}</b>, "Contemporary (adults)", "Studio A"], [<b key="t1" className="font-semibold">{"Mon & Wed, 4:00 – 5:00 pm"}</b>, "Ballet Grade 1–2", "Studio B"], [<b key="t2" className="font-semibold">{"Tue & Thu, 5:30 – 7:00 pm"}</b>, "Bharatanatyam (intermediate)", "Studio A"], [<b key="t3" className="font-semibold">{"Tue & Thu, 7:30 – 9:00 pm"}</b>, "Hip-hop open level", "Studio C"], [<b key="t4" className="font-semibold">{"Sat, 9:00 – 10:30 am"}</b>, "Bharatanatyam (beginners)", "Studio A"], [<b key="t5" className="font-semibold">{"Sat, 11:00 am – 12:30 pm"}</b>, "Kids' hip-hop (7–12)", "Studio C"], [<b key="t6" className="font-semibold">{"Fri, 5:00 – 6:30 pm"}</b>, "Freestyle cypher", "Studio C"]]} /></div></div></k.Section>
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section tone="white"><k.H2 center>{"Levels"}</k.H2><div className="mt-10"><k.Steps items={[["Level 1 · Groove", "Basic footwork, rhythm and counting to the beat."], ["Level 2 · Build", "Combinations, turns and your first full routine."], ["Level 3 · Perform", "Choreography, expression and performance practice."], ["Level 4 · Company", "Audition only. Competitions and the annual showcase."]]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[2]}><k.H2>{"The annual showcase"}</k.H2><div className="mt-6"><k.Ticks items={["Every student who completes a term performs", "Held every December in a city auditorium", "Costumes and rehearsals organised by the academy", "Tickets for family open in November"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Teachers"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ananya Rao", role: "Ballet & contemporary", photo: p.team[0] }, { name: "Kavya Pillai", role: "Bharatanatyam", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our dancers"}</k.H2><div className="mt-10"><k.Reviews items={[["I'd never danced before 40. Level 1 contemporary was the most welcoming class I've ever walked into.", "Adult student"], ["My son lives for the Friday cypher.", "Parent of a kids' hip-hop student"], ["Performing at the showcase gave her so much confidence.", "Parent of a ballet student, age 9"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Nritya"} crumb={[["About us"]]} photo={p.gallery[5]} />
      <k.Section>
        <k.Split photo={p.gallery[4]}>
          <k.H2>{"Three studios, four styles, one community"}</k.H2>
          <k.Prose className="mt-5"><p>{"Nritya Dance Academy teaches Bharatanatyam, contemporary, hip-hop and ballet in three sprung-floor studios on 100 Feet Road, Indiranagar. Our students are aged 5 to 55, from complete beginners to our audition-only company."}</p><p>{"Classes are grouped by level, not age alone, and one monthly pass works across every style at your level. Every December, every student who completes a term performs at our annual showcase."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["4", "Styles"], ["3", "Studios"], ["4", "Levels"], ["December", "Annual showcase"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Teachers"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ananya Rao", role: "Ballet & contemporary", photo: p.team[0] }, { name: "Kavya Pillai", role: "Bharatanatyam", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Styles & fees"} crumb={[["Styles & fees"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Bharatanatyam, contemporary, hip-hop and ballet, for kids and adults."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Weekly timetable"}</k.H3><div className="mt-4"><k.Table head={["Day & time", "Class", "Studio"]} rows={[[<b key="t0" className="font-semibold">{"Mon & Wed, 6:30 – 7:30 am"}</b>, "Contemporary (adults)", "Studio A"], [<b key="t1" className="font-semibold">{"Mon & Wed, 4:00 – 5:00 pm"}</b>, "Ballet Grade 1–2", "Studio B"], [<b key="t2" className="font-semibold">{"Tue & Thu, 5:30 – 7:00 pm"}</b>, "Bharatanatyam (intermediate)", "Studio A"], [<b key="t3" className="font-semibold">{"Tue & Thu, 7:30 – 9:00 pm"}</b>, "Hip-hop open level", "Studio C"], [<b key="t4" className="font-semibold">{"Sat, 9:00 – 10:30 am"}</b>, "Bharatanatyam (beginners)", "Studio A"], [<b key="t5" className="font-semibold">{"Sat, 11:00 am – 12:30 pm"}</b>, "Kids' hip-hop (7–12)", "Studio C"], [<b key="t6" className="font-semibold">{"Fri, 5:00 – 6:30 pm"}</b>, "Freestyle cypher", "Studio C"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Styles & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a free trial"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"The annual showcase"}</k.H3><div className="mt-4"><k.Ticks items={["Every student who completes a term performs", "Held every December in a city auditorium", "Costumes and rehearsals organised by the academy", "Tickets for family open in November"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`nr-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other styles"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note={"Studios are open weekdays 6:30 am – 10:30 pm and weekends 9 am – 7 pm."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.tall} />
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
