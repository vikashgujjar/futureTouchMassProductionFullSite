import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* PestShield Pest Control, the website: a pest control company in Chennai. Light grey and leaf green, Archivo headings, a practical layout: treatment prices with warranties, annual plans, safety notes and a free-inspection form. */

const k = realSite({
  to, info, links,
  name: "PestShield",
  sub: "Pest control · Chennai",
  cta: "Book free inspection",
  head: "font-archivo",
  colors: { ac: "#3f7d20", acDark: "#326419", ink: "#16220f", bg: "#f7f9f4", soft: "#e6efdc", dark: "#16220f" },
  radius: "10px",
  button: "8px",
  header: "bar",
  top: "Free inspection, same week · Written warranty on every treatment · Homes, restaurants and offices",
  whatsapp: true,
  about: "A pest control company in Chennai for homes, restaurants and offices: cockroaches, ants, termites, mosquitoes and rodents, with written warranties.",
  where: "2nd Avenue, Anna Nagar; technicians across Chennai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "pest", label: "Problem", type: "select" as const, options: ["Cockroach control", "Ant control", "Termite control", "Mosquito & fly control", "Annual plans", "Commercial pest control", "Not sure"], defaultValue: (["Cockroach control", "Ant control", "Termite control", "Mosquito & fly control", "Annual plans", "Commercial pest control", "Not sure"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "property", label: "Property", type: "select" as const, options: ["Apartment", "Independent house", "Restaurant", "Office", "Warehouse"], half: true },
  { name: "area", label: "Area in Chennai", type: "text" as const, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a free inspection"}
    sub={"A technician visits, identifies the pest and gives you a fixed written quote. No obligation."}
    fields={fields(preset)}
    submit={"Book inspection"}
    success={"Inspection booked. Our technician will call within 2 hours to fix a time."}
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">{"No obligation"}</p><p className="mt-1 opacity-75">{"The inspection is free, and you decide afterwards whether to go ahead."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Treatment prices"} items={[["Cockroach gel treatment", "Follow-up visit at day 15 · 90-day warranty", "₹1,199"], ["Ant colony treatment", "90-day warranty", "₹1,299"], ["Mosquito & fly control", "30-day warranty", "₹1,599"], ["Termite barrier (drill-fill-seal)", "5-year warranty", "From ₹6,500"], ["Rodent control", "Quoted after inspection", "On inspection"], ["Bed bugs", "Two visits, quoted after inspection", "On inspection"]]} note={"Prices are for a 2BHK apartment and include GST. Your fixed price is confirmed at the free inspection."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Pest control · Chennai"} title={"Pests out, with a written warranty."} text={"Odourless, low-toxicity treatments for homes, restaurants and offices. A technician inspects for free, names the pest and gives you a fixed price before any work."} photo={p.hero} photo2={p.gallery[5]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book free inspection"}</k.Btn><k.Btn href={to.services} kind="outline">{"See prices"}</k.Btn></>} note={"Children and pets back in treated rooms after two hours"} />
      <k.Strip items={[["Free", "Inspection"], ["From ₹1,199", "Cockroach treatment"], ["Up to 5 years", "Termite warranty"], ["2 hours", "Before you re-enter"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How it works"}</k.H2><div className="mt-10"><k.Steps items={[["Inspect", "A technician finds entry points and nests. Free, about 30 minutes."], ["Treat", "Targeted gel, spray or barrier with low-odour chemicals, usually in one visit."], ["Safe again", "Children and pets back in the room two hours after treatment."], ["Follow up", "A free check visit, and a warranty you can call on."]]} /></div></k.Section>
      <k.Section><k.H2 more={["Treatments & prices", to.services]}>{"What we treat"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Annual protection plans"}</k.H3><div className="mt-4"><k.Table head={["Plan", "Includes", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Home Guard"}</b>, "4 general pest visits, cockroach and ant gel, mosquito drain treatment", "₹3,999 a year"], [<b key="t1" className="font-semibold">{"Home Guard+"}</b>, "Everything in Home Guard, plus rodent control, a termite inspection and unlimited emergency callouts", "₹7,499 a year"], [<b key="t2" className="font-semibold">{"Commercial"}</b>, "Monthly kitchen visits, audit logbook and fly-catcher units", "From ₹2,500 a month"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[0]}><k.H2>{"Safe for your family"}</k.H2><div className="mt-6"><k.Ticks items={["Only government-approved, low-odour formulations", "Gel baits and targeted sprays instead of fogging the whole home", "Technicians trained in safe handling, in full protective gear", "Pests back within the warranty? We return at no cost"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Your technicians"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Senthil Kumar", role: "Lead technician · 14 years", photo: p.team[1] }, { name: "Karthik R.", role: "Field technician", photo: p.team[0] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our customers"}</k.H2><div className="mt-10"><k.Reviews items={[["Cockroaches gone within a week, and no smell at all. The follow-up visit was on time.", "Divya, Anna Nagar"], ["They found the termite trail behind our wardrobe that two others missed.", "Ramesh, Velachery"], ["Our restaurant has used their monthly plan for two years. The logbook makes inspections easy.", "Owner, a restaurant in T. Nagar"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About PestShield"} crumb={[["About us"]]} photo={p.tall} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Straight answers about pests"}</k.H2>
          <k.Prose className="mt-5"><p>{"PestShield has treated homes, restaurants and offices in Chennai for twelve years. Every job starts with a free inspection: a technician finds out what the pest is, where it's coming from and how far it has spread, then gives you a fixed price in writing."}</p><p>{"We use targeted gels, baits and barriers rather than fogging the whole home, so most treatments are low-odour and you can be back in the room in two hours. Every treatment comes with a written warranty, and if pests come back within it, so do we."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["12 years", "In Chennai"], ["Free", "Inspection"], ["2 hours", "Before re-entry"], ["Written", "Warranty on every job"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Your technicians"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Senthil Kumar", role: "Lead technician · 14 years", photo: p.team[1] }, { name: "Karthik R.", role: "Field technician", photo: p.team[0] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Treatments & prices"} crumb={[["Treatments & prices"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Cockroaches, ants, termites, mosquitoes, annual plans and commercial contracts."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Annual protection plans"}</k.H3><div className="mt-4"><k.Table head={["Plan", "Includes", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Home Guard"}</b>, "4 general pest visits, cockroach and ant gel, mosquito drain treatment", "₹3,999 a year"], [<b key="t1" className="font-semibold">{"Home Guard+"}</b>, "Everything in Home Guard, plus rodent control, a termite inspection and unlimited emergency callouts", "₹7,499 a year"], [<b key="t2" className="font-semibold">{"Commercial"}</b>, "Monthly kitchen visits, audit logbook and fly-catcher units", "From ₹2,500 a month"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Treatments & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book free inspection"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How it works"}</k.H3><div className="mt-4"><k.Steps items={[["Inspect", "A technician finds entry points and nests. Free, about 30 minutes."], ["Treat", "Targeted gel, spray or barrier with low-odour chemicals, usually in one visit."], ["Safe again", "Children and pets back in the room two hours after treatment."], ["Follow up", "A free check visit, and a warranty you can call on."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ps-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"Before a treatment"}</p><p className="mt-1 opacity-80">{"Cover food and utensils, keep children and pets out of the treated rooms for two hours, and tell the technician about anyone with asthma or allergies."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other treatments"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"Open Monday to Saturday 8 am – 8 pm and Sunday 9 am – 2 pm. Inspections are usually within the same week."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[3]} />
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
