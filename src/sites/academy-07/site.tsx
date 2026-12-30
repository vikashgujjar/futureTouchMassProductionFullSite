import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Champions Sports Academy, the website: a sports academy in Hyderabad. White and pitch green with a dark header, Barlow Condensed headings, a practical layout: programmes by age, monthly fees, what's included, the coaches and a free trial form. */

const k = realSite({
  to, info, links,
  name: "Champions",
  sub: "Football · Cricket · Athletics · Hyderabad",
  cta: "Book a free trial",
  head: "font-barlow-condensed",
  colors: { ac: "#16a34a", acDark: "#128a3e", ink: "#0f1a14", bg: "#ffffff", soft: "#edf6f0", dark: "#0f1a14" },
  radius: "6px",
  button: "6px",
  header: "dark",
  top: "Free trials every Saturday, 7 am · Floodlit pitches, turf wickets and a synthetic track",
  whatsapp: true,
  about: "Football, cricket and athletics coaching for children and teens in Gachibowli, Hyderabad, with floodlit pitches, turf wickets and a synthetic track.",
  where: "Gachibowli, Hyderabad.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "athlete", label: "Player's name", type: "text" as const, half: true },
  { name: "age", label: "Age", type: "text" as const, half: true },
  { name: "sport", label: "Programme", type: "select" as const, options: ["Football", "Cricket", "Athletics", "Mini Movers"], defaultValue: (["Football", "Cricket", "Athletics", "Mini Movers"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a free trial"}
    sub={"Trials every Saturday at 7 am at our Gachibowli ground. We'll SMS the reporting time and what to bring."}
    fields={fields(preset)}
    submit={"Book my trial"}
    success={"You're on the team sheet! We'll SMS the reporting time and what to bring."}
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">{"Bring"}</p><p className="mt-1 opacity-75">{"Sports shoes, a water bottle and a cap."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Fees"} items={[["2 sessions a week", "Any programme", "₹3,500 / month"], ["3 sessions a week", "Any programme", "₹4,800 / month"], ["Elite squad", "5 sessions a week, by selection", "₹7,500 / month"], ["Summer camp", "4 weeks, April – May", "₹9,000"]]} note={"Academy jersey, training bib, insurance and league registration included. 10% sibling discount."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Sports academy · Gachibowli, Hyderabad"} title={"Football, cricket and athletics coaching for kids and teens."} text={"Experienced coaches, floodlit pitches, turf wickets and a 400 m synthetic track. Free trials every Saturday."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a free trial"}</k.Btn><k.Btn href={to.services} kind="ghost">{"Programmes & fees"}</k.Btn></>} />
      <k.Strip items={[["3 – 17", "Ages we coach"], ["From ₹3,500", "A month"], ["Every term", "Fitness testing"], ["On site", "Physio"]]} />
      <k.Section><k.H2 more={["Programmes & fees", to.services]}>{"Programmes"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Programmes by age"}</k.H3><div className="mt-4"><k.Table head={["Programme", "Ages", "Training"]} rows={[[<b key="t0" className="font-semibold">{"Football"}</b>, "Under-6 to under-17", "Licensed coaches, league fixtures every month"], [<b key="t1" className="font-semibold">{"Cricket"}</b>, "Under-10 to under-17", "Turf wickets, bowling machine and video analysis"], [<b key="t2" className="font-semibold">{"Athletics"}</b>, "8 and up", "Sprints, middle distance and jumps on a 400 m track"], [<b key="t3" className="font-semibold">{"Mini Movers"}</b>, "3 to 5", "Balance, coordination and team games"]]} /></div></div></k.Section>
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[2]}><k.H2>{"Every player gets"}</k.H2><div className="mt-6"><k.Ticks items={["Fitness testing every term", "Match video analysis", "Physio and injury care on site", "Match time in the inter-academy league", "Covered turf and fitness hall for rainy days"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Coaches"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Coach Sameer Ali", role: "Head of football · former professional midfielder", photo: p.team[0] }, { name: "Coach Prakash Rao", role: "Head of cricket · former first-class batsman", photo: p.team[1] }, { name: "Coach Daniel Thomas", role: "Youth football · match-day lead", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From parents"}</k.H2><div className="mt-10"><k.Reviews items={[["The video analysis helped my son fix his bowling action in a month.", "Parent of an under-14 cricketer"], ["Training doesn't stop in the monsoon, which matters to us.", "Parent of an under-12 footballer"], ["Mini Movers has made our four-year-old so much more confident.", "Parent of a Mini Movers player"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Champions"} crumb={[["About us"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>{"Proper coaching, proper facilities"}</k.H2>
          <k.Prose className="mt-5"><p>{"Champions Sports Academy coaches football, cricket and athletics for children and teenagers at our ground in Gachibowli, Hyderabad. Our coaches include a former professional footballer and a former first-class cricketer."}</p><p>{"We train on floodlit full-size pitches, turf wickets and a 400 m synthetic track, with a covered turf and fitness hall for rainy days. Every player gets fitness testing each term, match video analysis and time in our inter-academy league."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["3", "Sports"], ["400 m", "Synthetic track"], ["Floodlit", "Full-size pitches"], ["On site", "Physio"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Coaches"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Coach Sameer Ali", role: "Head of football · former professional midfielder", photo: p.team[0] }, { name: "Coach Prakash Rao", role: "Head of cricket · former first-class batsman", photo: p.team[1] }, { name: "Coach Daniel Thomas", role: "Youth football · match-day lead", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Programmes & fees"} crumb={[["Programmes & fees"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Football, cricket, athletics and Mini Movers for ages 3 to 5."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Programmes by age"}</k.H3><div className="mt-4"><k.Table head={["Programme", "Ages", "Training"]} rows={[[<b key="t0" className="font-semibold">{"Football"}</b>, "Under-6 to under-17", "Licensed coaches, league fixtures every month"], [<b key="t1" className="font-semibold">{"Cricket"}</b>, "Under-10 to under-17", "Turf wickets, bowling machine and video analysis"], [<b key="t2" className="font-semibold">{"Athletics"}</b>, "8 and up", "Sprints, middle distance and jumps on a 400 m track"], [<b key="t3" className="font-semibold">{"Mini Movers"}</b>, "3 to 5", "Balance, coordination and team games"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Programmes & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a free trial"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Every player gets"}</k.H3><div className="mt-4"><k.Ticks items={["Fitness testing every term", "Match video analysis", "Physio and injury care on site", "Match time in the inter-academy league", "Covered turf and fitness hall for rainy days"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`cs-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other programmes"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.hero} />
      <k.Section><k.ContactCards note={"Training runs weekdays 6 – 9 am and 4 – 8 pm, and weekends 6 am – 12 pm."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[0]} />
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
