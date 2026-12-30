import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* PackRight Packaging — a corrugated packaging manufacturer in Ahmedabad. Realistic one-page site: box styles, minimum orders and lead times, board grades, buyer feedback, FAQ and a sample-kit form. Work Sans, green. */

const p = getPhotos("b2b-03");
const L = realLanding({
  name: "PackRight",
  sub: "Corrugated packaging · Sanand",
  links: [{ label: "Box styles", href: "#styles" }, { label: "Lead times", href: "#lead-times" }, { label: "Board grades", href: "#grades" }, { label: "FAQ", href: "#faq" }],
  cta: "Get a free sample kit",
  head: "font-work-sans font-bold",
  body: "font-work-sans",
  colors: { ac: "#166534", acDark: "#11512a", ink: "#16201a", bg: "#ffffff", soft: "#eef5f0", dark: "#16201a" },
  radius: "10px",
  button: "999px",
  phone: "+91 79 4890 2200",
  whatsapp: true,
  address: "Sanand GIDC, Ahmedabad 382110",
  hours: [["Sales", "Mon – Sat, 9:30 am – 6:30 pm"], ["Plant", "24 hours, 6 days"], ["Sample kits", "Shipped within 24 hours"]],
  email: "sales@packright.in",
  legal: "PackRight Packaging",
});

export default function B2B03() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Corrugated packaging · Sanand, Ahmedabad"} title={"Custom boxes from 500 pieces."} text={"Shipper cartons, mailers, retail displays and export cartons, made in Sanand and strength-tested before dispatch. Start with a free sample kit."} photos={[p.gallery[1], p.gallery[3], p.gallery[0]]} actions={<><L.Btn href="#contact">{"Get a free sample kit"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call sales"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="styles" tone="white">
        <L.H2>{"Box styles"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "RSC shipper cartons", text: "The everyday regular slotted carton in 3, 5 or 7-ply.", meta: "From 500 pcs", photo: p.gallery[3] }, { title: "Mailer boxes", text: "Self-locking mailers with a tear strip, printed inside and out.", meta: "From 2,000 pcs", photo: p.gallery[0] }, { title: "Retail displays", text: "Shelf-ready trays and counter displays in full colour.", meta: "Custom die-cut", photo: p.gallery[1] }, { title: "Export cartons", text: "Double-wall cartons for containers and long sea freight.", meta: "BC double wall", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="lead-times" tone="soft"><L.H2>{"Minimum orders & lead times"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Plain RSC boxes", "500 pcs", "5 days"], ["1-colour printed", "1,000 pcs", "8 days"], ["Full-colour mailer", "2,000 pcs", "12 days"], ["Custom die-cut", "3,000 pcs", "15 days"]]} /></div></L.Section>
      <L.Section id="grades" tone="white"><L.Split photo={p.gallery[5]}><L.H2>{"Board grades, explained"}</L.H2><div className="mt-6"><L.Ticks items={["E flute, 1.5 mm: retail and mailers, with a fine print surface", "B flute: inner cartons, good crush resistance", "C flute: shipping boxes, the best cushioning", "BC double wall: export and heavy goods, stacks six high in containers", "Every box tested for bursting strength, edge crush and box compression"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our buyers"}</L.H2><div className="mt-10"><L.Reviews items={[["Switched to their mailers and our damage returns dropped noticeably.", "Founder, D2C home brand"], ["They redesigned our carton so it uses less void fill and still passes the drop test.", "Packaging lead, FMCG company"], ["The sample kit made it easy to pick the right board.", "Operations head, e-commerce seller"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What's the minimum order?", "500 plain boxes; printed and custom boxes have higher minimums."], ["Can you print my logo?", "Yes: flexo printing in up to 4 colours, or digital full colour for short runs. We send a dieline and proof first."], ["Which board should I choose?", "3-ply for light e-commerce, 5-ply for heavier goods and export, 7-ply for machinery. Send product weight and we'll recommend."], ["Is your board recyclable?", "Yes, all our corrugated board is fully recyclable and made with recycled kraft liners."]]} /></div></L.Section>
      <L.Contact title={"Get a free sample kit"} sub={"Eight box styles and every flute grade, couriered to your desk in 3 days. Then let's talk about your product."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "style", "label": "Box style", "type": "select", "half": true, "options": ["RSC shipper", "Mailer box", "Retail display", "Export cartons", "Not sure"]}]} submit={"Ship my sample kit"} success={"Kit packed. Your sample kit ships within 24 hours, and tracking will follow by email."} />
    </L.Root>
  );
}
