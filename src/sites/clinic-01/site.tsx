import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* CarePoint Family Clinic, the website: a neighbourhood family clinic in HSR Layout, Bengaluru. Mint and deep teal, Young Serif headings, a friendly practical layout: fees, timings, doctors and a visit-booking form. */

const k = realSite({
  to, info, links,
  name: "CarePoint",
  sub: "Family doctors · HSR Layout",
  cta: "Book a visit",
  head: "font-young-serif",
  colors: { ac: "#0f766e", acDark: "#0b5a54", ink: "#10302d", bg: "#f6fbfa", soft: "#e3f1ee", dark: "#10302d" },
  radius: "16px",
  button: "999px",
  header: "bar",
  top: "Open 7 days · Walk-ins welcome · For emergencies call 108",
  whatsapp: true,
  about: "A neighbourhood family clinic in HSR Layout for adults and children: check-ups, chronic care, vaccinations and an in-house lab, open 7 days.",
  where: "27th Main, Sector 2, HSR Layout, near the BDA complex.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "doctor", label: "Doctor", type: "select" as const, options: ["First available", "Dr. Arvind Rao", "Dr. Sneha Kulkarni (children)", "Dr. Imran Sheikh"], half: true },
  { name: "visit", label: "Visit for", type: "select" as const, options: ["General check-ups", "Child health", "Chronic care", "Lab tests", "Vaccinations", "Home visits"], defaultValue: (["General check-ups", "Child health", "Chronic care", "Lab tests", "Vaccinations", "Home visits"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "time", label: "Preferred time", type: "time" as const, half: true },
  { name: "reason", label: "Reason for visit (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a visit in under a minute"}
    sub={"We'll confirm your slot by SMS. Running late? Just reply and we'll adjust."}
    fields={fields(preset)}
    submit={"Confirm appointment"}
    success={"See you soon. Your slot is held and the details are on their way by SMS."}
    side={<div className="mt-6 rounded-[16px] bg-white p-5"><p className="font-semibold">{"Walk-ins welcome"}</p><p className="mt-1 opacity-75">{"Booked patients are seen first. Online slots open 7 days ahead."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Fees"} items={[["Adult consultation", "15 unhurried minutes", "₹500"], ["Child consultation", "With Dr. Sneha Kulkarni", "₹400"], ["Follow-up within 7 days", "Same doctor, same problem", "Free"], ["Home visit", "Elderly or bedridden patients within 5 km", "₹1,200"], ["Lab tests", "In-house collection, 7:30 – 11 am", "As per test"]]} note={"Paid at the desk. Cashless OPD where your insurance policy covers it."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Family doctors in HSR Layout · open 7 days"} title={"Care that knows your family by name."} text={"From your toddler's first fever to your parents' BP check: one friendly clinic with doctors who remember you, an in-house lab and same-day slots."} photo={p.s.consult} photo2={p.about} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a visit"}</k.Btn><k.Btn href={k.tel} kind="outline" external>{"Call the clinic"}</k.Btn></>} note={"Average wait under 15 minutes for booked patients"} />
      <k.Strip items={[["₹500", "Adult consultation"], ["₹400", "Child consultation"], ["Free", "Follow-up within 7 days"], ["Same evening", "Most lab reports on WhatsApp"]]} />
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Timings"}</k.H3><div className="mt-4"><k.Table head={["", "Hours"]} rows={[[<b key="t0" className="font-semibold">{"Mon – Sat"}</b>, "8 am – 9 pm"], [<b key="t1" className="font-semibold">{"Sunday"}</b>, "9 am – 1 pm"], [<b key="t2" className="font-semibold">{"Lab collection"}</b>, "7:30 – 11 am"], [<b key="t3" className="font-semibold">{"Saturday diabetes clinic"}</b>, "10 am – 1 pm"]]} /></div></div></div></k.Section>
      <k.Section><k.H2 more={["Services & fees", to.services]}>{"Everything under one roof"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"Your visit, step by step"}</k.H2><div className="mt-10"><k.Steps items={[["Book or walk in", "Same-day slots open at 8 am. Walk-ins are welcome all day; booked patients are seen first."], ["Quick check-in", "Show your appointment SMS. First visits take two minutes of forms."], ["See your doctor", "An unhurried 15-minute consultation."], ["Follow-up on WhatsApp", "Prescription and reports on WhatsApp, and a check-in message the next day."]]} /></div></k.Section>
      <k.Section tone="white"><k.H2>{"Meet your doctors"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Arvind Rao", role: "MBBS, MD (General Medicine)", photo: p.team[0] }, { name: "Dr. Sneha Kulkarni", role: "MBBS, DCH (Paediatrics)", photo: p.team[1] }, { name: "Dr. Imran Sheikh", role: "MBBS, DNB (Family Medicine)", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our patients"}</k.H2><div className="mt-10"><k.Reviews items={[["Dr. Sneha is wonderful with my son. He actually looks forward to his check-ups.", "Kavya, HSR Layout"], ["My father's sugar has been steady since joining the Saturday diabetes clinic.", "Rahul, Agara"], ["Blood test at 8 am, report on WhatsApp by evening. So easy.", "Nisha, Sector 3"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About CarePoint"} crumb={[["About us"]]} photo={p.hero} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"A family doctor, the way it used to be"}</k.H2>
          <k.Prose className="mt-5"><p>{"CarePoint is a family clinic in HSR Layout run by three doctors who see children, adults and grandparents under one roof. We keep consultations unhurried and try to see the same family with the same doctor, visit after visit."}</p><p>{"Our in-house collection centre means most blood tests are drawn on the spot and reported the same evening, and our Saturday diabetes clinic helps patients keep long-term conditions steady."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["3", "Family doctors"], ["7 days", "Open every week"], ["15 min", "Every consultation"], ["5 km", "Home-visit radius"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Meet your doctors"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Arvind Rao", role: "MBBS, MD (General Medicine)", photo: p.team[0] }, { name: "Dr. Sneha Kulkarni", role: "MBBS, DCH (Paediatrics)", photo: p.team[1] }, { name: "Dr. Imran Sheikh", role: "MBBS, DNB (Family Medicine)", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & fees"} crumb={[["Services & fees"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Check-ups, child health, chronic care, lab tests, vaccinations and home visits."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Timings"}</k.H3><div className="mt-4"><k.Table head={["", "Hours"]} rows={[[<b key="t0" className="font-semibold">{"Mon – Sat"}</b>, "8 am – 9 pm"], [<b key="t1" className="font-semibold">{"Sunday"}</b>, "9 am – 1 pm"], [<b key="t2" className="font-semibold">{"Lab collection"}</b>, "7:30 – 11 am"], [<b key="t3" className="font-semibold">{"Saturday diabetes clinic"}</b>, "10 am – 1 pm"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a visit"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Your visit, step by step"}</k.H3><div className="mt-4"><k.Steps items={[["Book or walk in", "Same-day slots open at 8 am. Walk-ins are welcome all day; booked patients are seen first."], ["Quick check-in", "Show your appointment SMS. First visits take two minutes of forms."], ["See your doctor", "An unhurried 15-minute consultation."], ["Follow-up on WhatsApp", "Prescription and reports on WhatsApp, and a check-in message the next day."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`cp-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"In an emergency"}</p><p className="mt-1 opacity-80">{"For chest pain, breathing difficulty, severe bleeding or unconsciousness, call 108 or go to the nearest hospital emergency department."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"More at CarePoint"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"Open Monday to Saturday 8 am – 9 pm and Sunday 9 am – 1 pm. For emergencies call 108."} /></k.Section>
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
