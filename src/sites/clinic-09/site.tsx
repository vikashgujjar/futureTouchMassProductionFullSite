import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Sanjeevani Multispeciality Hospital, the website: a multispeciality hospital in Kothrud, Pune. Light blue and navy, Red Hat Display, a hospital layout: emergency information, departments, doctors, patient and visitor information and an OPD booking form. */

const k = realSite({
  to, info, links,
  name: "Sanjeevani Hospital",
  sub: "350 beds · Kothrud, Pune",
  cta: "Book an OPD appointment",
  head: "font-red-hat font-bold",
  colors: { ac: "#0067c5", acDark: "#00539e", ink: "#0b2440", bg: "#f4f8fd", soft: "#e3eefa", dark: "#0b2440" },
  radius: "10px",
  button: "8px",
  header: "bar",
  top: "Emergency & trauma 24 × 7 · +91 20 6789 0000",
  whatsapp: false,
  about: "A 350-bed multispeciality hospital in Kothrud, Pune, with 28 specialities, 140 consultants and a 24-hour emergency department.",
  where: "Survey No. 51, Kothrud, Pune.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "dept", label: "Department", type: "select" as const, options: ["Cardiology", "Neurosciences", "Orthopaedics", "Mother & child", "Diagnostics", "General medicine", "Other"], defaultValue: (["Cardiology", "Neurosciences", "Orthopaedics", "Mother & child", "Diagnostics", "General medicine", "Other"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "doctor", label: "Doctor (optional)", type: "select" as const, options: ["Any available", "Dr. Suresh Patil", "Dr. Nandini Joshi", "Dr. Farhan Qureshi"], half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book an OPD appointment"}
    sub={"You'll receive a token number by SMS one hour before your slot."}
    fields={fields(preset)}
    submit={"Book appointment"}
    success={"Appointment requested. You'll receive a token number by SMS before your slot."}
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">{"Bring with you"}</p><p className="mt-1 opacity-75">{"Previous reports, a list of medicines, a photo ID and your insurance card if you have one."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Multispeciality hospital · Kothrud, Pune"} title={"Advanced care, with compassion at every step."} text={"28 specialities, 140 consultants and a 24-hour emergency department, all under one roof in Kothrud."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book an OPD appointment"}</k.Btn><k.Btn href={k.tel} kind="outline" external>{"Emergency: call now"}</k.Btn></>} note={"Emergency & trauma open 24 × 7"} />
      <k.Strip items={[["24 × 7", "Emergency & trauma"], ["350", "Beds"], ["28", "Specialities"], ["140", "Consultants"]]} />
      <k.Section><k.H2 more={["Departments", to.services]}>{"Centres of excellence"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Patients & visitors"}</k.H3><div className="mt-4"><k.Table head={["", "Information"]} rows={[[<b key="t0" className="font-semibold">{"Visiting hours"}</b>, "11 am – 1 pm and 5 – 8 pm. One attendant pass per patient; ICU visits 5 – 6 pm only."], [<b key="t1" className="font-semibold">{"Insurance & TPA"}</b>, "Cashless with most major insurers. TPA desk on the ground floor, 8 am – 10 pm."], [<b key="t2" className="font-semibold">{"Ambulance"}</b>, "Advanced life-support ambulances across Pune. Call +91 20 6789 0000."], [<b key="t3" className="font-semibold">{"OPD"}</b>, "Monday to Saturday, 9 am – 5 pm. Token by SMS one hour before your slot."], [<b key="t4" className="font-semibold">{"Pharmacy & blood bank"}</b>, "Open 24 hours"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.H2>{"Find a doctor"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Suresh Patil", role: "Cardiology · MD, DM · 24 yrs", photo: p.team[0] }, { name: "Dr. Nandini Joshi", role: "Obstetrics & Gynaecology · MS, DNB · 18 yrs", photo: p.team[1] }, { name: "Dr. Farhan Qureshi", role: "Orthopaedics · MS Ortho · 15 yrs", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.about}><k.H2>{"Facilities at a glance"}</k.H2><div className="mt-6"><k.Ticks items={["24-hour emergency and trauma centre", "60 ICU beds, including a cardiac ICU", "Level III NICU for newborns", "8 modular operating theatres", "3T MRI and 128-slice CT", "Dialysis unit, 24-hour pharmacy and blood bank"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From patients and families"}</k.H2><div className="mt-10"><k.Reviews items={[["The emergency team saw my father within minutes and explained everything.", "Family of a patient, Kothrud"], ["The TPA desk sorted our cashless approval the same afternoon.", "Patient, Warje"], ["The NICU nurses were patient with us every single day.", "Parents, Karve Nagar"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Sanjeevani"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[4]}>
          <k.H2>{"A hospital for the whole of west Pune"}</k.H2>
          <k.Prose className="mt-5"><p>{"Sanjeevani Multispeciality Hospital in Kothrud has 350 beds, 28 specialities and 140 consultants, with a 24-hour emergency department and trauma centre."}</p><p>{"From planned surgery to emergencies and childbirth, our aim is the same: clear explanations, written estimates before planned treatment, and families kept informed at every step."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["350", "Beds"], ["28", "Specialities"], ["140", "Consultants"], ["60", "ICU beds"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Find a doctor"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Suresh Patil", role: "Cardiology · MD, DM · 24 yrs", photo: p.team[0] }, { name: "Dr. Nandini Joshi", role: "Obstetrics & Gynaecology · MS, DNB · 18 yrs", photo: p.team[1] }, { name: "Dr. Farhan Qureshi", role: "Orthopaedics · MS Ortho · 15 yrs", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Departments"} crumb={[["Departments"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Cardiology, neurosciences, orthopaedics, mother & child, diagnostics and 24-hour emergency care."}</p></k.Banner>
      <k.Section><div><k.H3>{"Patients & visitors"}</k.H3><div className="mt-4"><k.Table head={["", "Information"]} rows={[[<b key="t0" className="font-semibold">{"Visiting hours"}</b>, "11 am – 1 pm and 5 – 8 pm. One attendant pass per patient; ICU visits 5 – 6 pm only."], [<b key="t1" className="font-semibold">{"Insurance & TPA"}</b>, "Cashless with most major insurers. TPA desk on the ground floor, 8 am – 10 pm."], [<b key="t2" className="font-semibold">{"Ambulance"}</b>, "Advanced life-support ambulances across Pune. Call +91 20 6789 0000."], [<b key="t3" className="font-semibold">{"OPD"}</b>, "Monday to Saturday, 9 am – 5 pm. Token by SMS one hour before your slot."], [<b key="t4" className="font-semibold">{"Pharmacy & blood bank"}</b>, "Open 24 hours"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Departments", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book an OPD appointment"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`sj-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"Emergency"}</p><p className="mt-1 opacity-80">{"For a medical emergency, call +91 20 6789 0000 or 108, or come straight to our emergency department. Emergencies are treated first; paperwork follows."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other departments"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note={"Emergency and trauma 24 × 7. OPD Monday to Saturday, 9 am – 5 pm."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.cta} />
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
