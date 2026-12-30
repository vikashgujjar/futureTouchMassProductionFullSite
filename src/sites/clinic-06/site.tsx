import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Clarity Eye Centre, the website: an eye care centre in Ahmedabad. Crisp white and cobalt, Sora headings, a clinical eye-centre layout: fees, the 45-minute eye exam, a LASIK checklist and an appointment form. */

const k = realSite({
  to, info, links,
  name: "Clarity Eye Centre",
  sub: "Eye centre · Navrangpura",
  cta: "Book an eye test",
  head: "font-sora",
  colors: { ac: "#2340ff", acDark: "#1a30cc", ink: "#0a1030", bg: "#f8f9ff", soft: "#e8ebff", dark: "#0a1030" },
  radius: "20px",
  button: "999px",
  header: "bar",
  top: "Mon – Sat, 9 am – 7 pm · Free LASIK evaluation · Please don't drive after a dilated eye exam",
  whatsapp: true,
  about: "An eye centre on C.G. Road, Ahmedabad: eye tests, LASIK, cataract surgery, retina and glaucoma care, children's eye care and an optical studio.",
  where: "C.G. Road, Navrangpura, Ahmedabad.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Appointment for", type: "select" as const, options: ["Routine eye test", "LASIK", "Cataract surgery", "Retina & glaucoma", "Children's eye care", "Optical studio"], defaultValue: (["Routine eye test", "LASIK", "Cataract surgery", "Retina & glaucoma", "Children's eye care", "Optical studio"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "notes", label: "Anything we should know? (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book an appointment"}
    sub={"We'll confirm by SMS. If your pupils may be dilated, bring sunglasses and arrange a ride home."}
    fields={fields(preset)}
    submit={"Confirm appointment"}
    success={"You're booked. Please avoid driving after a dilated eye exam. Details sent by SMS."}
    side={<div className="mt-6 rounded-[20px] bg-white p-5"><p className="font-semibold">{"Dilated exams"}</p><p className="mt-1 opacity-75">{"Vision can stay blurry for 3–4 hours after dilating drops, so please don't drive yourself home."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Fees"} items={[["Comprehensive eye exam", "About 45 minutes", "₹800"], ["LASIK evaluation", "About 90 minutes", "Free"], ["Bladeless LASIK", "Both eyes", "From ₹55,000"], ["SMILE", "Both eyes", "From ₹95,000"], ["Cataract surgery", "Lens options explained at consultation", "Written estimate"], ["Child eye check", "Squint, lazy eye, myopia", "₹800"]]} note={"EMI available on LASIK and cataract surgery."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Eye centre · C.G. Road, Ahmedabad"} title={"Clear answers about your eyes, and clear vision after."} text={"Comprehensive eye tests, bladeless LASIK, same-day cataract surgery, retina and glaucoma care, and an optical studio that cuts lenses in-house."} photo={p.gallery[3]} photo2={p.gallery[4]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book an eye test"}</k.Btn><k.Btn href={to.services} kind="outline">{"Am I a LASIK candidate?"}</k.Btn></>} note={"LASIK evaluation is free and takes about 90 minutes"} />
      <k.Strip items={[["₹800", "Comprehensive eye exam"], ["Free", "LASIK evaluation"], ["From ₹55,000", "LASIK, both eyes"], ["2 hours", "Single-vision glasses"]]} />
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"The 45-minute eye exam"}</k.H3><div className="mt-4"><k.Steps items={[["Vision test", "Distance and near vision, with and without glasses."], ["Eye pressure", "A painless check for glaucoma risk."], ["Retina scan", "Wide-field imaging of the back of the eye."], ["Doctor review", "Results explained, with a plan you can take home."]]} /></div></div></div></k.Section>
      <k.Section><k.H2 more={["Treatments & fees", to.services]}>{"Treatments"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.s.consult}><k.H2>{"Are you a LASIK candidate?"}</k.H2><div className="mt-6"><k.Ticks items={["You're 18 or older, with a prescription stable for at least a year", "Your power is roughly between −1 and −10", "Your cornea is thick enough; we measure it with topography at the evaluation", "Dry eye, pregnancy or diabetes don't always rule you out, but need checking first"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Your eye care team"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Harsh Patel", role: "MS (Ophthalmology) · LASIK & cataract", photo: p.team[0] }, { name: "Dr. Riddhi Shah", role: "MS, FRCS · retina & glaucoma", photo: p.team[1] }, { name: "Manav Joshi", role: "Head optometrist", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From patients"}</k.H2><div className="mt-10"><k.Reviews items={[["The evaluation was thorough, and they were honest that SMILE suited me better.", "Parth, Satellite"], ["My mother's cataract surgery was over by lunch and she was home the same day.", "Hetal, Bodakdev"], ["New glasses ready in two hours while I waited.", "Rahul, Navrangpura"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Clarity"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"An eye centre that explains"}</k.H2>
          <k.Prose className="mt-5"><p>{"Clarity Eye Centre looks after eyes of every age, from a child's first squint check to cataract surgery for grandparents. Every visit starts with a proper exam and ends with a clear explanation of what we found."}</p><p>{"If you're considering LASIK, the evaluation is free and honest: about one in eight people need a different option, and we'll tell you if that's you."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["45 min", "Full eye exam"], ["Free", "LASIK evaluation"], ["Same day", "Cataract surgery"], ["2 hrs", "Single-vision glasses"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Your eye care team"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Harsh Patel", role: "MS (Ophthalmology) · LASIK & cataract", photo: p.team[0] }, { name: "Dr. Riddhi Shah", role: "MS, FRCS · retina & glaucoma", photo: p.team[1] }, { name: "Manav Joshi", role: "Head optometrist", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Treatments & fees"} crumb={[["Treatments & fees"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Eye tests, LASIK, cataract surgery, retina and glaucoma care, children's eyes and glasses."}</p></k.Banner>
      <k.Section><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Treatments & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book an eye test"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"The 45-minute eye exam"}</k.H3><div className="mt-4"><k.Steps items={[["Vision test", "Distance and near vision, with and without glasses."], ["Eye pressure", "A painless check for glaucoma risk."], ["Retina scan", "Wide-field imaging of the back of the eye."], ["Doctor review", "Results explained, with a plan you can take home."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ce-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other treatments"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.tall} />
      <k.Section><k.ContactCards note={"Open Monday to Saturday, 9 am – 7 pm. If your pupils are dilated, please don't drive afterwards."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[1]} />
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
