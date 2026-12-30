import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* CarePoint Family Clinic — a neighbourhood family clinic in HSR Layout, Bengaluru. Realistic one-page site: services, fees and timings, the visit step by step, doctors and an appointment form. Fraunces + Nunito, coral. */

const p = getPhotos("clinic-01");
const L = realLanding({
  name: "CarePoint",
  sub: "Family doctors · HSR Layout",
  links: [{ label: "Services", href: "#services" }, { label: "Fees & timings", href: "#fees" }, { label: "Your visit", href: "#visit" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a visit",
  head: "font-fraunces",
  body: "font-nunito",
  colors: { ac: "#d9573b", acDark: "#b8452c", ink: "#1d2a2a", bg: "#ffffff", soft: "#fdf1ec", dark: "#1d2a2a" },
  radius: "16px",
  button: "999px",
  phone: "+91 80 4110 2233",
  whatsapp: true,
  address: "27th Main, Sector 2, HSR Layout, Bengaluru 560102",
  hours: [["Mon – Sat", "8 am – 9 pm"], ["Sunday", "9 am – 1 pm"], ["Lab collection", "7:30 – 11 am"]],
  email: "frontdesk@carepointclinic.in",
  legal: "CarePoint Family Clinic",
});

export default function Clinic01() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Family doctors · HSR Layout, Bengaluru"} title={"Your neighbourhood doctors, open 7 days."} text={"From your toddler's first fever to your parents' BP check: one friendly clinic with an in-house lab, same-day slots and doctors who remember you."} photos={[p.hero, p.s.pediatrics, p.s.lab]} actions={<><L.Btn href="#contact">{"Book a visit"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the clinic"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Everything under one roof"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "General check-ups", text: "Fevers, coughs, BP, sugar and everyday health worries, with same-day slots.", meta: "₹500", photo: p.s.consult }, { title: "Child health", text: "Growth checks, vaccinations and sick visits with our paediatrician.", meta: "₹400", photo: p.s.pediatrics }, { title: "Chronic care", text: "Diabetes and blood pressure plans with monthly reviews and a Saturday clinic.", meta: "Monthly reviews", photo: p.s.cardio }, { title: "In-house lab", text: "Blood tests drawn at the clinic, with most reports on WhatsApp the same evening.", meta: "Reports by evening", photo: p.s.lab }, { title: "Vaccinations", text: "Childhood vaccines, flu shots, travel vaccines and adult boosters.", meta: "Children & adults", photo: p.gallery[0] }, { title: "Home visits", text: "For elderly and bedridden patients within 5 km, on weekday afternoons.", meta: "₹1,200", photo: p.cta }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Fees"}</L.H2><div className="mt-6"><L.PriceList items={[["Adult consultation", "15 unhurried minutes", "₹500"], ["Child consultation", "With Dr. Sneha Kulkarni", "₹400"], ["Follow-up within 7 days", "Same doctor, same problem", "Free"], ["Home visit", "Elderly or bedridden patients within 5 km", "₹1,200"], ["Lab tests", "In-house collection, 7:30 – 11 am", "As per test"]]} note={"Paid at the desk. Cashless OPD where your insurance policy covers it."} /></div></div><div><L.H2>{"Timings"}</L.H2><div className="mt-6"><L.PriceList items={[["Mon – Sat", undefined, "8 am – 9 pm"], ["Sunday", undefined, "9 am – 1 pm"], ["Lab collection", undefined, "7:30 – 11 am"], ["Saturday diabetes clinic", undefined, "10 am – 1 pm"]]} note={""} /></div></div></div></L.Section>
      <L.Section id="visit" tone="white"><L.H2>{"Your visit, step by step"}</L.H2><div className="mt-8"><L.Ticks cols items={["Book or walk in: Same-day slots open at 8 am. Walk-ins are welcome all day; booked patients are seen first.", "Quick check-in: Show your appointment SMS. First visits take two minutes of forms.", "See your doctor: An unhurried 15-minute consultation.", "Follow-up on WhatsApp: Prescription and reports on WhatsApp, and a check-in message the next day."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our patients"}</L.H2><div className="mt-10"><L.Reviews items={[["Dr. Sneha is wonderful with my son. He actually looks forward to his check-ups.", "Kavya, HSR Layout"], ["My father's sugar has been steady since joining the Saturday diabetes clinic.", "Rahul, Agara"], ["Blood test at 8 am, report on WhatsApp by evening. So easy.", "Nisha, Sector 3"]]} /></div><div className="mt-14"><L.H2>{"Meet your doctors"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Dr. Arvind Rao", role: "MBBS, MD (General Medicine)", photo: p.team[0] }, { name: "Dr. Sneha Kulkarni", role: "MBBS, DCH (Paediatrics)", photo: p.team[1] }, { name: "Dr. Imran Sheikh", role: "MBBS, DNB (Family Medicine)", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Do I need an appointment?", "Walk-ins are welcome, but booked patients are seen first. Online slots open 7 days ahead."], ["What does a consultation cost?", "₹500 for adults and ₹400 for children. Follow-ups within 7 days are free."], ["Do you accept health insurance?", "Yes, cashless OPD where your policy covers it. Bring your card and we'll check at the desk."], ["Can I get my blood test done here?", "Yes. Collection opens at 7:30 am and most reports arrive on WhatsApp the same evening."]]} /></div></L.Section>
      <L.Contact title={"Book a visit in under a minute"} sub={"We'll confirm your slot by SMS. Running late? Just reply and we'll adjust."} fields={[...nameFields, {"name": "doctor", "label": "Doctor", "type": "select", "half": true, "options": ["First available", "Dr. Arvind Rao", "Dr. Sneha Kulkarni (children)", "Dr. Imran Sheikh"]}, {"name": "visit", "label": "Visit for", "type": "select", "half": true, "options": ["General check-ups", "Child health", "Chronic care", "Lab tests", "Vaccinations", "Home visits"]}]} submit={"Confirm appointment"} success={"See you soon. Your slot is held and the details are on their way by SMS."} />
    </L.Root>
  );
}
