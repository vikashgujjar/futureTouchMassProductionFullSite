import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* TotalHome Care, the website: a home maintenance subscription. Soft white and indigo, Outfit, a plans layout: three plan tiers with prices, what's covered, how membership works and a home-check form. */

const k = realSite({
  to, info, links,
  name: "TotalHome",
  sub: "Home maintenance plans",
  cta: "Book a free home check",
  head: "font-outfit",
  colors: { ac: "#4f46e5", acDark: "#4038c4", ink: "#1b1846", bg: "#f7f7fc", soft: "#e8e7fa", dark: "#1b1846" },
  radius: "16px",
  button: "12px",
  header: "bar",
  top: "Plans from ₹799 a month · No lock-in on monthly plans · Bengaluru, Pune and Hyderabad",
  whatsapp: true,
  about: "Home maintenance plans in Bengaluru, Pune and Hyderabad: AC servicing, plumbing, electrical, pest control and deep cleaning for one monthly fee.",
  where: "Bengaluru, Pune and Hyderabad.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "plan", label: "Plan", type: "select" as const, options: ["Essentials", "Complete", "Villa", "Free home check", "Not sure yet"], defaultValue: (["Essentials", "Complete", "Villa", "Free home check", "Not sure yet"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "city", label: "City", type: "select" as const, options: ["Bengaluru", "Pune", "Hyderabad"], half: true },
  { name: "home", label: "Home", type: "select" as const, options: ["Apartment", "Independent house"], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Start with a free home check"}
    sub={"A technician inspects your AC, plumbing and wiring, then recommends the right plan. No obligation."}
    fields={fields(preset)}
    submit={"Book free home check"}
    success={"You're on the list. We'll call within a day to schedule your free home check."}
    side={<div className="mt-6 rounded-[16px] bg-white p-5"><p className="font-semibold">{"No obligation"}</p><p className="mt-1 opacity-75">{"The home check is free, whether or not you join."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Home maintenance plans · Bengaluru, Pune, Hyderabad"} title={"One plan for every home repair and service."} text={"AC servicing, plumbing, electrical, pest control and deep cleans, scheduled for you and done by vetted technicians, for one monthly fee."} photo={p.hero} photo2={p.s.hvac} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a free home check"}</k.Btn><k.Btn href={to.services} kind="outline">{"Compare plans"}</k.Btn></>} note={"Start with a free home check, no obligation"} />
      <k.Strip items={[["From ₹799", "A month"], ["No lock-in", "On monthly plans"], ["2 months free", "When you pay yearly"], ["8 am – 10 pm", "Home managers"]]} />
      <k.Section><div><k.H3>{"Compare plans"}</k.H3><div className="mt-4"><k.Table head={["", "Essentials", "Complete", "Villa"]} rows={[[<b key="t0" className="font-semibold">{"Monthly"}</b>, "₹799", "₹1,499", "₹2,799"], [<b key="t1" className="font-semibold">{"Yearly"}</b>, "₹7,990", "₹14,990", "₹27,990"], [<b key="t2" className="font-semibold">{"AC services a year"}</b>, "2", "4", "4"], [<b key="t3" className="font-semibold">{"Plumbing & electrical callouts"}</b>, "Included", "Included", "Included"], [<b key="t4" className="font-semibold">{"Pest control"}</b>, "Twice a year", "Twice a year", "Twice a year"], [<b key="t5" className="font-semibold">{"Deep clean"}</b>, "—", "Every quarter", "Every quarter"], [<b key="t6" className="font-semibold">{"RO & chimney service"}</b>, "—", "Included", "Included"], [<b key="t7" className="font-semibold">{"Garden visit & water-tank cleaning"}</b>, "—", "—", "Included"], [<b key="t8" className="font-semibold">{"Response time"}</b>, "48 hours", "24 hours", "Same day"]]} /></div><p className="mt-3 text-sm opacity-60">{"Consumables like gas top-ups and pest chemicals are included. Replacement parts are billed at cost."}</p></div></k.Section>
      <k.Section><k.H2 more={["Plans", to.services]}>{"Plans"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[0]}><k.H2>{"What's covered"}</k.H2><div className="mt-6"><k.Ticks items={["AC servicing on a schedule", "Plumbing and electrical callouts", "Pest control twice a year", "Quarterly deep cleans on Complete and Villa", "Carpentry fixes and small repairs"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"How membership works"}</k.H2><div className="mt-10"><k.Steps items={[["Pick a plan", "Essentials, Complete or Villa, monthly or yearly."], ["Free home check", "A technician inspects plumbing, electrics and appliances."], ["Book in a tap", "Repairs and routine visits from the app, usually within 24 hours."], ["Track everything", "Service history, invoices and reminders in one place."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"What members say"}</k.H2><div className="mt-10"><k.Reviews items={[["Our geyser, AC and washing machine are all covered. One app, no more searching for a repairman.", "Ananya, Complete member"], ["They noticed a loose earthing wire during the home check. That alone was worth the year.", "Vivek, Villa member"], ["The AC reminders mean we service before summer instead of after it breaks.", "Rohit, Essentials member"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About TotalHome"} crumb={[["About us"]]} photo={p.hero} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>{"Home maintenance, on a schedule"}</k.H2>
          <k.Prose className="mt-5"><p>{"TotalHome looks after homes in Bengaluru, Pune and Hyderabad for one monthly fee. Instead of hunting for a different repairman for every job, members book everything from one app, and we remind them before an AC service or pest treatment is due."}</p><p>{"Every membership starts with a free home check, where a technician inspects plumbing, wiring and appliances and recommends the right plan. Replacement parts are billed at cost, with the invoice shown."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["3", "Cities"], ["Free", "Home check"], ["No lock-in", "On monthly plans"], ["At cost", "Replacement parts"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[3], p.about, p.gallery[5]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Plans"} crumb={[["Plans"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Three plans, from apartments to independent homes, plus a free home check."}</p></k.Banner>
      <k.Section><div><k.H3>{"Compare plans"}</k.H3><div className="mt-4"><k.Table head={["", "Essentials", "Complete", "Villa"]} rows={[[<b key="t0" className="font-semibold">{"Monthly"}</b>, "₹799", "₹1,499", "₹2,799"], [<b key="t1" className="font-semibold">{"Yearly"}</b>, "₹7,990", "₹14,990", "₹27,990"], [<b key="t2" className="font-semibold">{"AC services a year"}</b>, "2", "4", "4"], [<b key="t3" className="font-semibold">{"Plumbing & electrical callouts"}</b>, "Included", "Included", "Included"], [<b key="t4" className="font-semibold">{"Pest control"}</b>, "Twice a year", "Twice a year", "Twice a year"], [<b key="t5" className="font-semibold">{"Deep clean"}</b>, "—", "Every quarter", "Every quarter"], [<b key="t6" className="font-semibold">{"RO & chimney service"}</b>, "—", "Included", "Included"], [<b key="t7" className="font-semibold">{"Garden visit & water-tank cleaning"}</b>, "—", "—", "Included"], [<b key="t8" className="font-semibold">{"Response time"}</b>, "48 hours", "24 hours", "Same day"]]} /></div><p className="mt-3 text-sm opacity-60">{"Consumables like gas top-ups and pest chemicals are included. Replacement parts are billed at cost."}</p></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Plans", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a free home check"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"What's covered"}</k.H3><div className="mt-4"><k.Ticks items={["AC servicing on a schedule", "Plumbing and electrical callouts", "Pest control twice a year", "Quarterly deep cleans on Complete and Villa", "Carpentry fixes and small repairs"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`th-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other plans"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"Home managers answer 8 am – 10 pm every day. Visits 8 am – 8 pm."} /></k.Section>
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
