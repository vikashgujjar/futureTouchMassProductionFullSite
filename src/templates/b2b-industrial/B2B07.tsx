import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* AgroPure Foods — a grain and pulse wholesaler in Indore. Realistic one-page site: products, lots and minimums, quality checks, buyer feedback, FAQ and a bulk-enquiry form. Young Serif + Rubik, harvest gold. */

const p = getPhotos("b2b-07");
const L = realLanding({
  name: "AgroPure",
  sub: "Grains, pulses & spices · Indore",
  links: [{ label: "Products", href: "#products" }, { label: "Lots", href: "#lots" }, { label: "Quality", href: "#quality" }, { label: "FAQ", href: "#faq" }],
  cta: "Send a bulk enquiry",
  head: "font-young-serif",
  body: "font-rubik",
  colors: { ac: "#a16207", acDark: "#854f06", ink: "#221c12", bg: "#ffffff", soft: "#f8f2e4", dark: "#221c12" },
  radius: "10px",
  button: "999px",
  phone: "+91 731 472 3300",
  whatsapp: true,
  address: "Sanwer Road Industrial Area, Indore 452015",
  hours: [["Trade desk", "Mon – Sat, 9 am – 7 pm"], ["Warehouse", "Mon – Sat, 8 am – 8 pm"], ["Rate sheet", "Daily by WhatsApp"]],
  email: "trade@agropure.in",
  legal: "AgroPure Foods Pvt. Ltd.",
});

export default function B2B07() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Grains, pulses & spices · Indore"} title={"Clean, graded grain, traced to the farm."} text={"Basmati, wheat, pulses, spices, maize and oilseeds for food processors, exporters and institutions, with free samples and a daily rate sheet."} photo={p.gallery[5]} actions={<><L.Btn href="#contact">{"Send a bulk enquiry"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call the trade desk"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="products" tone="white">
        <L.H2>{"Products"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Basmati rice", text: "1121 Sella, Pusa and Traditional basmati.", meta: "Lots from 25 t", photo: p.gallery[5] }, { title: "Wheat & atta", text: "MP Sharbati and Lokwan wheat, and chakki atta.", meta: "Lots from 20 t", photo: p.gallery[3] }, { title: "Pulses", text: "Toor, moong, chana and masoor dal.", meta: "Lots from 10 t", photo: p.gallery[2] }, { title: "Whole spices", text: "Cumin, coriander and turmeric fingers.", meta: "Lots from 5 t", photo: p.tall }, { title: "Maize & oilseeds", text: "Feed and starch maize, mustard, soybean and groundnut.", meta: "Lots from 20 t", photo: p.gallery[5] }, { title: "Private label", text: "Your brand on our cleaned, graded grain.", meta: "1–50 kg packs", photo: p.s.warehouse }]} /></div>
      </L.Section>
      <L.Section id="lots" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"What we supply"}</L.H2><div className="mt-6"><L.PriceList items={[["Basmati rice", "1121 Sella, Pusa, Traditional", "Lots from 25 t"], ["Wheat & atta", "MP Sharbati, Lokwan, chakki atta", "Lots from 20 t"], ["Pulses", "Toor, moong, chana, masoor dal", "Lots from 10 t"], ["Whole spices", "Cumin, coriander, turmeric fingers", "Lots from 5 t"], ["Maize", "Feed and starch grade, under 14% moisture", "Lots from 50 t"], ["Oilseeds", "Mustard, soybean, groundnut", "Lots from 20 t"]]} note={"Full lots shown, ex-Indore warehouse. Domestic buyers can order from 1 tonne per product; export from one 20-ft container."} /></div></div><div><L.H2>{"Harvest calendar"}</L.H2><div className="mt-6"><L.PriceList items={[["Wheat", undefined, "March – May"], ["Basmati", undefined, "October – December"], ["Maize", undefined, "September – November"], ["Chana", undefined, "February – April"], ["Mustard", undefined, "February – March"], ["Turmeric", undefined, "January – March"]]} note={"Book forward contracts 60 days ahead for the best rates."} /></div></div></div></L.Section>
      <L.Section id="quality" tone="white"><L.Split photo={p.tall}><L.H2>{"Quality you can trace"}</L.H2><div className="mt-6"><L.Ticks items={["Every lot moisture-tested below 12% before packing", "Optical sorting removes stones, husk and discoloured grain", "Pesticide residue and aflatoxin testing at an accredited third-party lab", "Batch codes link each bag to its farm cluster and harvest date", "FSSAI licensed"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our buyers"}</L.H2><div className="mt-10"><L.Reviews items={[["Consistent chana lots, with lab reports that match our own testing.", "QA head, snack manufacturer"], ["Private-label atta in our bags, with labelling handled for us.", "Owner, retail chain"], ["The daily rate sheet makes forward buying simple.", "Procurement, institutional caterer"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What's the minimum order?", "One tonne per product for domestic buyers, and one 20-ft container for export."], ["Can I get a sample first?", "Free 1 kg samples of up to three products, couriered within two days."], ["Do you offer private labelling?", "Yes. We pack in your branded bags from 1 kg to 50 kg, with FSSAI labelling handled by us."], ["How do you test quality?", "Moisture testing, optical sorting and third-party lab tests for residues and aflatoxin on every lot."]]} /></div></L.Section>
      <L.Contact title={"Bulk enquiry & samples"} sub={"1 kg samples couriered free to registered buyers. Daily rate sheet by WhatsApp."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "product", "label": "Product", "type": "select", "half": true, "options": ["Basmati rice", "Wheat & atta", "Pulses", "Whole spices", "Maize & oilseeds", "Private label"]}]} submit={"Send enquiry"} success={"Thank you. Our trade desk will WhatsApp today's rates and arrange samples."} />
    </L.Root>
  );
}
