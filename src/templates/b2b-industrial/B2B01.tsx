import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Apex Precision Engineering — a precision CNC machining shop in Pune. Realistic one-page site: capabilities, machine list, quality, customer feedback, FAQ and an RFQ form. IBM Plex Sans, orange. */

const p = getPhotos("b2b-01");
const L = realLanding({
  name: "Apex Precision",
  sub: "CNC machining · Chakan, Pune",
  links: [{ label: "Capabilities", href: "#capabilities" }, { label: "Machines", href: "#machines" }, { label: "Quality", href: "#quality" }, { label: "FAQ", href: "#faq" }],
  cta: "Submit an RFQ",
  head: "font-plex-sans font-semibold",
  body: "font-plex-sans",
  colors: { ac: "#ea580c", acDark: "#c2490a", ink: "#14181c", bg: "#ffffff", soft: "#f3f4f6", dark: "#14181c" },
  radius: "4px",
  button: "4px",
  phone: "+91 20 6712 4400",
  address: "Plot 14, MIDC Chakan Phase II, Pune 410501",
  hours: [["Office", "Mon – Sat, 9 am – 6 pm"], ["Plant", "3 shifts, 24 × 6"], ["RFQ replies", "Within 48 hours"]],
  email: "rfq@apexprecision.in",
  legal: "Apex Precision Engineering Pvt. Ltd.",
  header: "dark",
});

export default function B2B01() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Precision CNC machining · Chakan, Pune"} title={"Precision CNC machining to ±0.005 mm."} text={"Prototype to production runs of up to 50,000 parts for automotive, aerospace, medical and energy customers. Send a drawing and get a quote in 48 hours."} photos={[p.hero]} actions={<><L.Btn href="#contact">{"Submit an RFQ"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="capabilities" tone="white">
        <L.H2>{"Capabilities"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "5-axis milling", text: "Complex prismatic parts in one setup: impellers, manifolds and housings.", meta: "±0.005 mm", photo: p.gallery[2] }, { title: "Mill-turn & Swiss turning", text: "Shafts, pins and implant parts from Ø1 to Ø300 mm bar.", meta: "Ø1–300 mm", photo: p.hero }, { title: "Laser & sheet metal", text: "Fibre laser cutting and CNC bending.", meta: "Up to 12 mm MS", photo: p.gallery[0] }, { title: "Finishing & assembly", text: "Anodising, passivation, laser marking and kitting.", meta: "Ready to fit", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="machines" tone="soft"><L.H2>{"Machine list"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["5-axis vertical machining centre", "650 × 650 × 560", "±0.005"], ["Mill-turn centre", "Ø658 × 1,519", "±0.008"], ["3-axis vertical machining centre", "1,270 × 508 × 635", "±0.010"], ["Swiss-type lathe", "Ø32 bar", "±0.005"], ["Fibre laser", "3,000 × 1,500", "±0.050"], ["Coordinate measuring machine", "700 × 1,000 × 600", "1.8 µm"]]} /></div></L.Section>
      <L.Section id="quality" tone="white"><L.Split photo={p.gallery[2]}><L.H2>{"Measured, not assumed"}</L.H2><div className="mt-6"><L.Ticks items={["100% CMM inspection on critical features", "First-article reports with every new part", "Mill test certificates and heat numbers traced to each serialised part", "Documented quality system, audited every year", "Materials: aluminium, stainless, titanium, Inconel, PEEK and brass"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our customers"}</L.H2><div className="mt-10"><L.Reviews items={[["First articles came with a complete report and every dimension in tolerance.", "Supplier quality lead, automotive Tier-1"], ["Their DFM notes cut a setup out of our manifold design.", "Design engineer, hydraulics OEM"], ["Reliable on lead times, which is what matters to our line.", "Purchase manager, energy equipment"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How fast will I get a quote?", "Within 48 hours, with design-for-manufacture feedback within 24 hours."], ["Are my drawings confidential?", "Yes, all files are covered by our standard NDA, and we'll sign yours on request."], ["What inspection do you provide?", "First-article reports, 100% CMM on critical features and material traceability."], ["What's your minimum order?", "There's no minimum; we machine single prototypes and runs of up to 50,000 parts."]]} /></div></L.Section>
      <L.Contact title={"Request for quotation"} sub={"Share a drawing link (STEP, IGES or PDF) with quantities. All files are covered by our standard NDA."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "capability", "label": "Process", "type": "select", "half": true, "options": ["5-axis milling", "Mill-turn & Swiss", "Laser & sheet metal", "Finishing & assembly", "Not sure"]}]} submit={"Submit RFQ"} success={"RFQ logged. An applications engineer will review your drawing and send a quote within 48 hours."} />
    </L.Root>
  );
}
