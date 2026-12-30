import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* PestShield Pest Control — a pest control company in Chennai. Realistic one-page site: treatments, prices with warranties, the process, technicians, reviews, FAQ and a free-inspection form. Oswald + Work Sans, rust. */

const p = getPhotos("home-service-02");
const L = realLanding({
  name: "PestShield",
  sub: "Pest control · Chennai",
  links: [{ label: "Treatments", href: "#treatments" }, { label: "Prices", href: "#prices" }, { label: "Process", href: "#process" }, { label: "FAQ", href: "#faq" }],
  cta: "Book free inspection",
  head: "font-oswald uppercase",
  body: "font-work-sans",
  colors: { ac: "#c2410c", acDark: "#a3360a", ink: "#1a1410", bg: "#ffffff", soft: "#f7f1ec", dark: "#1a1410" },
  radius: "6px",
  button: "4px",
  phone: "+91 44 4211 0099",
  whatsapp: true,
  address: "2nd Avenue, Anna Nagar, Chennai 600040",
  hours: [["Mon – Sat", "8 am – 8 pm"], ["Sunday", "9 am – 2 pm"], ["Inspections", "Same week"]],
  email: "help@pestshield.in",
  legal: "PestShield Pest Control",
  header: "dark",
});

export default function HomeService02() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Pest control · Chennai"} title={"Pests out. Peace in."} text={"Low-odour treatments for homes, restaurants and offices, a free inspection with a fixed price, and a written warranty on every job."} photo={p.hero} actions={<><L.Btn href="#contact">{"Book free inspection"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="treatments" tone="white">
        <L.H2>{"What we treat"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Cockroach control", text: "Odourless gel in hinges and behind appliances, with a follow-up at day 15.", meta: "₹1,199", photo: p.about }, { title: "Ant control", text: "Colony-targeting gel so worker ants carry it back to the nest.", meta: "₹1,299", photo: p.gallery[5] }, { title: "Termite control", text: "A drill-fill-seal chemical barrier along walls and woodwork, with a 5-year warranty.", meta: "From ₹6,500", photo: p.hero }, { title: "Mosquito & fly control", text: "Larvicide in drains, residual spray on resting surfaces and UV traps for kitchens.", meta: "₹1,599", photo: p.gallery[3] }, { title: "Annual home plans", text: "Four visits a year for general pests, with rodent and termite cover on Home Guard+.", meta: "From ₹3,999 a year", photo: p.s.pest }, { title: "Restaurants & offices", text: "Monthly visits, an audit logbook and fly-catcher units for kitchens.", meta: "From ₹2,500 a month", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Treatment prices"}</L.H2><div className="mt-6"><L.PriceList items={[["Cockroach gel treatment", "Follow-up visit at day 15 · 90-day warranty", "₹1,199"], ["Ant colony treatment", "90-day warranty", "₹1,299"], ["Mosquito & fly control", "30-day warranty", "₹1,599"], ["Termite barrier (drill-fill-seal)", "5-year warranty", "From ₹6,500"], ["Rodent control", "Quoted after inspection", "On inspection"], ["Bed bugs", "Two visits, quoted after inspection", "On inspection"]]} note={"Prices are for a 2BHK apartment and include GST. Your fixed price is confirmed at the free inspection."} /></div></div><div><L.H2>{"Annual protection plans"}</L.H2><div className="mt-6"><L.PriceList items={[["Home Guard", "4 general pest visits, cockroach and ant gel, mosquito drain treatment", "₹3,999 a year"], ["Home Guard+", "Everything in Home Guard, plus rodent control, a termite inspection and unlimited emergency callouts", "₹7,499 a year"], ["Commercial", "Monthly kitchen visits, audit logbook and fly-catcher units", "From ₹2,500 a month"]]} note={""} /></div></div></div></L.Section>
      <L.Section id="process" tone="white"><L.H2>{"How it works"}</L.H2><div className="mt-8"><L.Ticks cols items={["Inspect: A technician finds entry points and nests. Free, about 30 minutes.", "Treat: Targeted gel, spray or barrier with low-odour chemicals, usually in one visit.", "Safe again: Children and pets back in the room two hours after treatment.", "Follow up: A free check visit, and a warranty you can call on."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our customers"}</L.H2><div className="mt-10"><L.Reviews items={[["Cockroaches gone within a week, and no smell at all. The follow-up visit was on time.", "Divya, Anna Nagar"], ["They found the termite trail behind our wardrobe that two others missed.", "Ramesh, Velachery"], ["Our restaurant has used their monthly plan for two years. The logbook makes inspections easy.", "Owner, a restaurant in T. Nagar"]]} /></div><div className="mt-14"><L.H2>{"Your technicians"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Senthil Kumar", role: "Lead technician · 14 years", photo: p.team[1] }, { name: "Karthik R.", role: "Field technician", photo: p.team[0] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Do I need to leave the house?", "For cockroach gel and ant treatments, no. For general spray and termite drilling, leave the treated rooms for 2 to 4 hours."], ["How soon will I see results?", "Cockroach activity drops within 3 to 5 days. Termite treatment protects your home for up to five years."], ["Is it safe for children and pets?", "Yes. We use approved, low-odour chemicals and targeted placement. Keep them out of treated rooms for two hours."], ["Do you treat societies and offices?", "Yes, with monthly contracts, logbooks and service reports for audits."]]} /></div></L.Section>
      <L.Contact title={"Book a free inspection"} sub={"A technician visits, identifies the pest and gives you a fixed written quote. No obligation."} fields={[...nameFields, {"name": "pest", "label": "Problem", "type": "select", "half": true, "options": ["Cockroach control", "Ant control", "Termite control", "Mosquito & fly control", "Annual plans", "Commercial pest control", "Not sure"]}, {"name": "property", "label": "Property", "type": "select", "half": true, "options": ["Apartment", "Independent house", "Restaurant", "Office", "Warehouse"]}]} submit={"Book inspection"} success={"Inspection booked. Our technician will call within 2 hours to fix a time."} />
    </L.Root>
  );
}
