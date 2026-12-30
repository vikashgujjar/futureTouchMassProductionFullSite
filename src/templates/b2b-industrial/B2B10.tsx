import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Ironworks Fabrication — a structural steel fabricator in Pune. Realistic one-page site: capabilities, shop facilities, drawing-to-bolt-up process, client feedback, FAQ and a quote form. Bebas Neue + Work Sans, blue. */

const p = getPhotos("b2b-10");
const L = realLanding({
  name: "Ironworks",
  sub: "Structural steel · Since 1991",
  links: [{ label: "Capabilities", href: "#capabilities" }, { label: "Shop floor", href: "#shop" }, { label: "Process", href: "#process" }, { label: "FAQ", href: "#faq" }],
  cta: "Send drawings for a quote",
  head: "font-bebas",
  body: "font-work-sans",
  colors: { ac: "#2563eb", acDark: "#1d4fc4", ink: "#121212", bg: "#ffffff", soft: "#f1f3f6", dark: "#121212" },
  radius: "2px",
  button: "2px",
  phone: "+91 2114 233 800",
  address: "Talegaon MIDC, Pune 410507",
  hours: [["Office", "Mon – Sat, 9 am – 6 pm"], ["Shop floor", "2 shifts"], ["Estimates", "Tonnage in 3 days, firm price in 7"]],
  email: "estimating@ironworks.in",
  legal: "Ironworks Fabrication Pvt. Ltd.",
  header: "dark",
});

export default function B2B10() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Structural steel · Talegaon, Pune · Since 1991"} title={"We carry the load."} text={"Detailing, fabrication, galvanising and erection of steel buildings, crane girders, towers and bridges, with our own crews and cranes up to 250 t."} photo={p.gallery[4]} actions={<><L.Btn href="#contact">{"Send drawings for a quote"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call estimating"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="capabilities" tone="white">
        <L.H2>{"What we build"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Pre-engineered buildings", text: "Steel frames for factories, warehouses and offices.", meta: "Design to erection", photo: p.gallery[4] }, { title: "Heavy structurals & crane girders", text: "Built-up columns, girders and crane runways.", meta: "Up to 40 t pieces", photo: p.gallery[0] }, { title: "Towers & pipe racks", text: "Lattice towers, pipe racks and support structures.", meta: "Galvanised", photo: p.gallery[1] }, { title: "Galvanising", text: "Hot-dip galvanising for long-life corrosion protection.", meta: "13 m kettle", photo: p.cta }]} /></div>
      </L.Section>
      <L.Section id="shop" tone="soft"><L.H2>{"The shop floor"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Facility"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Details"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Shop area"}</th><td className="px-4 py-3 opacity-80">{"1,80,000 sq ft, 3 bays"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"EOT cranes"}</th><td className="px-4 py-3 opacity-80">{"12, up to 40 t"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Beam line"}</th><td className="px-4 py-3 opacity-80">{"CNC drilling and sawing"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Welding"}</th><td className="px-4 py-3 opacity-80">{"SAW, MIG and FCAW, by qualified welders"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Galvanising kettle"}</th><td className="px-4 py-3 opacity-80">{"13 m × 1.8 m × 2.6 m"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Surface"}</th><td className="px-4 py-3 opacity-80">{"Shot blasting and 3-coat paint systems"}</td></tr></tbody></table></div></div></L.Section>
      <L.Section id="process" tone="white"><L.H2>{"From drawing to bolt-up"}</L.H2><div className="mt-8"><L.Ticks cols items={["Detailing: 3D models, shop drawings and NC files from your design.", "Fabrication: CNC beam drilling, plasma cutting and qualified welders.", "Surface: Shot blasting, hot-dip galvanising or 3-coat paint systems.", "Erection: Our own crews and cranes up to 250 t, on any site."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["Tonnage estimate in three days and the final weight came within a few percent.", "Project manager, industrial developer"], ["Their erection crew finished the crane girders over a single plant shutdown.", "Engineering head, auto plant, Chakan"], ["Galvanised tower sections arrived in sequence, ready to bolt.", "Projects lead, telecom infrastructure"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How quickly can you quote?", "A tonnage estimate within 3 days of receiving drawings, and a firm price with a schedule within 7."], ["What do you need to quote?", "Structural drawings, the site location and the required finish."], ["Do you erect as well as fabricate?", "Yes, with our own crews and cranes up to 250 t."], ["How do you manage safety on site?", "Daily toolbox talks, harnesses for all work at height and a lifting plan for every crane lift."]]} /></div></L.Section>
      <L.Contact title={"Send us your drawings"} sub={"Tonnage estimate in 3 days. Firm price with a fabrication and erection schedule in 7."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "type", "label": "Structure", "type": "select", "half": true, "options": ["Pre-engineered buildings", "Heavy structurals & crane girders", "Towers & pipe racks", "Galvanising", "Bridge / foot-over bridge"]}]} submit={"Request quote"} success={"Drawings received. Our estimating team will send a tonnage estimate within 3 working days."} />
    </L.Root>
  );
}
