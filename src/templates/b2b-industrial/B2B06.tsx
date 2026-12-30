import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* FreightLink Logistics — a road freight and warehousing company. Realistic one-page site: services, main lanes, industries, shipper feedback, FAQ and a rate request form. Archivo, blue. */

const p = getPhotos("b2b-06");
const L = realLanding({
  name: "FreightLink",
  sub: "Road freight & warehousing",
  links: [{ label: "Services", href: "#services" }, { label: "Lanes", href: "#lanes" }, { label: "Industries", href: "#industries" }, { label: "FAQ", href: "#faq" }],
  cta: "Get a freight rate",
  head: "font-archivo font-bold",
  body: "font-archivo",
  colors: { ac: "#1d4ed8", acDark: "#173fae", ink: "#0f172a", bg: "#ffffff", soft: "#eef2fb", dark: "#0f172a" },
  radius: "8px",
  button: "6px",
  phone: "1800 309 4400",
  address: "Control tower, Bhiwandi, Thane 421302",
  hours: [["Rate desk", "Mon – Sat, 8 am – 9 pm"], ["Control tower", "24 × 7"], ["Spot rates", "Within 30 minutes in business hours"]],
  email: "ops@freightlink.in",
  legal: "FreightLink Logistics Pvt. Ltd.",
});

export default function B2B06() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Road freight & warehousing · India"} title={"Full and part loads, tracked from dock to door."} text={"FTL, LTL, container and warehousing across 11 hubs and 38 daily lanes, with rates in 30 minutes and a control tower that calls you before a delay does."} photos={[p.gallery[0]]} actions={<><L.Btn href="#contact">{"Get a freight rate"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call toll-free"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Services"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Full truckload (FTL)", text: "Dedicated trucks with assured transit times.", meta: "19–40 ft trucks", photo: p.gallery[0] }, { title: "Part load (LTL)", text: "Consolidated loads on our daily routes between hubs.", meta: "From 100 kg", photo: p.gallery[2] }, { title: "Container & port", text: "Import and export container movement and customs clearance.", meta: "JNPT, Mundra, Chennai", photo: p.gallery[5] }, { title: "Warehousing", text: "Storage, pick-pack and dispatch near your customers.", meta: "WMS-integrated", photo: p.s.warehouse }]} /></div>
      </L.Section>
      <L.Section id="lanes" tone="soft"><L.H2>{"Main lanes"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Mumbai – Ahmedabad", "FTL & LTL, daily", "1 day"], ["Mumbai – Bengaluru", "FTL & LTL, daily", "2–3 days"], ["Mumbai – Delhi NCR", "FTL & LTL, daily", "3 days"], ["Chennai – Bengaluru", "FTL & LTL, daily", "1 day"], ["Ludhiana – Kolkata", "FTL", "4–5 days"], ["Kolkata – Guwahati", "FTL & LTL", "2–3 days"]]} /></div></L.Section>
      <L.Section id="industries" tone="white"><L.Split photo={p.s.warehouse}><L.H2>{"Industries we move"}</L.H2><div className="mt-6"><L.Ticks items={["FMCG: daily replenishment from distribution centres to retail", "Pharma: temperature-controlled 2–8 °C lanes", "E-commerce: line-haul and returns for marketplaces", "Auto parts: milk runs and just-in-time deliveries to assembly lines", "Transit insurance available on every shipment"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our shippers"}</L.H2><div className="mt-10"><L.Reviews items={[["The control tower called us about a highway closure before our customer did.", "Logistics manager, FMCG company"], ["Part loads twice a week to Bengaluru without paying for a full truck.", "Owner, auto parts distributor"], ["E-PODs land straight in our system through their API.", "Supply chain lead, e-commerce brand"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Do you handle part loads?", "Yes. LTL from 100 kg, consolidated on our daily routes between major hubs."], ["How fast will I get a rate?", "Within 30 minutes during business hours."], ["Is cargo insured?", "Transit insurance is available on every shipment, with claims settled within 21 days."], ["Can you integrate with our system?", "Yes. Our API and EDI feeds push status updates and e-PODs straight into your system."]]} /></div></L.Section>
      <L.Contact title={"Get a freight rate"} sub={"Spot and contract rates within 30 minutes during business hours. Volume discounts from 20 loads a month."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "service", "label": "Service", "type": "select", "half": true, "options": ["Full truckload (FTL)", "Part load (LTL)", "Container & port", "Warehousing"]}]} submit={"Get my rate"} success={"Rate request received. A lane manager will send rates within 30 minutes during business hours."} />
    </L.Root>
  );
}
