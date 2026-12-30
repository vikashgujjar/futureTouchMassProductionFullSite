import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* OfficePro Facility Services — a facility management company. Realistic one-page site: services, sectors, compliance, client feedback, buyer FAQ and a site-audit form. Hanken Grotesk, navy. */

const p = getPhotos("home-service-08");
const L = realLanding({
  name: "OfficePro",
  sub: "Facility management · Pan-India",
  links: [{ label: "Services", href: "#services" }, { label: "Sectors", href: "#sectors" }, { label: "Compliance", href: "#compliance" }, { label: "FAQ", href: "#faq" }],
  cta: "Request a site audit",
  head: "font-hanken font-bold",
  body: "font-hanken",
  colors: { ac: "#1e3a8a", acDark: "#172e6e", ink: "#0f172a", bg: "#ffffff", soft: "#eef1f8", dark: "#0f172a" },
  radius: "6px",
  button: "6px",
  phone: "+91 22 4050 2200",
  address: "Corporate office, Powai, Mumbai 400076",
  hours: [["Corporate office", "Mon – Fri, 9:30 am – 6:30 pm"], ["Site helpdesk", "24 hours for contracted sites"], ["Proposals", "Within 7 days of the site audit"]],
  email: "business@officepro.in",
  legal: "OfficePro Facility Services Pvt. Ltd.",
  header: "dark",
});

export default function HomeService08() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Integrated facility management · Pan-India"} title={"One partner for housekeeping, maintenance and support staff."} text={"For offices, warehouses, hospitals and campuses, with staff on our payroll, agreed service levels and one monthly invoice."} photos={[p.gallery[4]]} actions={<><L.Btn href="#contact">{"Request a site audit"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Services"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Housekeeping", text: "Daily cleaning, pantry, washroom hygiene and waste management.", meta: "Staffed or shift-based", photo: p.gallery[1] }, { title: "Technical maintenance", text: "MEP maintenance, HVAC, DG sets, lifts and fire systems.", meta: "Planned & breakdown", photo: p.s.hvac }, { title: "Pest control & sanitisation", text: "Licensed pest control and deep disinfection with service records.", meta: "Monthly programmes", photo: p.gallery[5] }, { title: "Energy management", text: "Chiller and HVAC tuning with monthly energy reports.", meta: "Monthly dashboards", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="sectors" tone="soft"><L.H2>{"Sectors we serve"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Sector"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What we cover"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Corporate offices"}</th><td className="px-4 py-3 opacity-80">{"Day-shift housekeeping, pantry, washroom hygiene and front-desk support"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Warehouses & plants"}</th><td className="px-4 py-3 opacity-80">{"Industrial floor scrubbing, epoxy floor care, dock cleaning and 5S support"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Healthcare"}</th><td className="px-4 py-3 opacity-80">{"Colour-coded housekeeping protocols, bio-medical waste segregation, OT cleaning"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Education"}</th><td className="px-4 py-3 opacity-80">{"Campus housekeeping, hostel upkeep, landscaping and pest control"}</td></tr></tbody></table></div></div></L.Section>
      <L.Section id="compliance" tone="white"><L.Split photo={p.gallery[3]}><L.H2>{"Compliance you never have to chase"}</L.H2><div className="mt-6"><L.Ticks items={["Every associate on our payroll, with PF, ESIC and minimum wages", "Statutory records and challans shared with you monthly", "Police verification and a 3-day induction for every associate", "Biodegradable cleaning agents by default", "QR-code checklists in every washroom and zone"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["The monthly compliance file has made our vendor audits painless.", "Admin head, IT company, Pune"], ["They mobilised our new warehouse in twelve days, with SOPs signed off.", "Operations manager, logistics, Bhiwandi"], ["Washroom complaints dropped once the QR checklists went in.", "Facilities lead, office campus, Mumbai"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How quickly can you mobilise a new site?", "Typically in 10 to 14 days, including staff deployment, equipment and SOP sign-off."], ["Is the site audit free?", "Yes, with a proposal within 7 days."], ["Are staff on your payroll?", "Yes. All staff are employed directly, with PF, ESIC and minimum-wage compliance, and monthly challans shared."], ["How is quality tracked?", "QR-code checklists at every washroom and zone, with a live dashboard and monthly reviews."]]} /></div></L.Section>
      <L.Contact title={"Request a free site audit"} sub={"Our operations team surveys your site, benchmarks current costs and proposes a staffing plan within 7 days."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "service", "label": "Service", "type": "select", "half": true, "options": ["Housekeeping", "Technical maintenance", "Pest & sanitisation", "Energy management", "Several services"]}]} submit={"Request audit"} success={"Request received. A regional operations head will contact you within one business day."} />
    </L.Root>
  );
}
