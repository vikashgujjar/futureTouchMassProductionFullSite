import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Nova Polymers — a polymer compounder in Vapi. Realistic one-page site: grade families, a grade finder, custom-grade development, customer feedback, FAQ and a datasheet form. Sora, teal. */

const p = getPhotos("b2b-04");
const L = realLanding({
  name: "Nova Polymers",
  sub: "Polymer compounding · Vapi",
  links: [{ label: "Grade families", href: "#families" }, { label: "Grade finder", href: "#grades" }, { label: "Custom grades", href: "#custom" }, { label: "FAQ", href: "#faq" }],
  cta: "Request a datasheet",
  head: "font-sora font-semibold",
  body: "font-sora",
  colors: { ac: "#0f766e", acDark: "#0b5c56", ink: "#0f1f1d", bg: "#ffffff", soft: "#ecf6f5", dark: "#0f1f1d" },
  radius: "14px",
  button: "10px",
  phone: "+91 260 240 6600",
  address: "GIDC Phase III, Vapi 396195",
  hours: [["Office", "Mon – Sat, 9 am – 6 pm"], ["Plant", "24 × 7"], ["Datasheets", "By email within 1 working day"]],
  email: "tech@novapolymers.in",
  legal: "Nova Polymers Ltd.",
});

export default function B2B04() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Polymer compounding · Vapi, Gujarat"} title={"PP, nylon and ABS compounds, made to your part."} text={"Glass-filled, talc-filled, flame-retardant and impact-modified grades for moulders, with datasheets in a day and custom grades in about three weeks."} photos={[p.gallery[2]]} actions={<><L.Btn href="#contact">{"Request a datasheet"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="families" tone="white">
        <L.H2>{"Grade families"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "PP compounds", text: "Glass-filled, talc-filled and impact-modified polypropylene.", meta: "Glass, talc, impact", photo: p.gallery[2] }, { title: "Engineering nylons", text: "Glass-filled, flame-retardant and heat-stabilised nylon.", meta: "PA6 & PA66", photo: p.s.production }, { title: "ABS & blends", text: "High-gloss ABS, PC/ABS alloy and V-0 flame-retardant ABS.", meta: "Gloss, PC/ABS, FR", photo: p.s.warehouse }, { title: "Custom grades", text: "Formulated to your part's target properties, with a pilot lot on your tool.", meta: "About 21 days", photo: p.gallery[1] }]} /></div>
      </L.Section>
      <L.Section id="grades" tone="soft"><L.H2>{"Grade finder"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["NP-PP 20GF", "20% glass-filled PP", "PP compounds"], ["NP-PP T30", "30% talc-filled PP", "PP compounds"], ["NP-PP IM", "Impact-modified PP", "PP compounds"], ["NP-PA6 30GF", "30% glass-filled nylon 6", "Engineering nylons"], ["NP-PA66 FR", "Halogen-free flame-retardant PA66", "Engineering nylons"], ["NP-PA6 HS", "Heat-stabilised PA6", "Engineering nylons"], ["NP-ABS HG", "High-gloss ABS", "ABS & blends"], ["NP-PC/ABS", "PC/ABS alloy", "ABS & blends"], ["NP-ABS FR", "V-0 flame-retardant ABS", "ABS & blends"]]} /></div></L.Section>
      <L.Section id="custom" tone="white"><L.H2>{"A custom grade in about 21 days"}</L.H2><div className="mt-8"><L.Ticks cols items={["Brief: Your part, process and target properties.", "Lab formulation: Up to three iterations in our test lab.", "Pilot batch: A 500 kg pilot lot for your moulding trial.", "Commercial supply: Scaled to production once the part is approved."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our customers"}</L.H2><div className="mt-10"><L.Reviews items={[["The talc PP grade ran on our existing tools with only minor process changes.", "Process engineer, automotive moulder"], ["Datasheets the same day and a trial lot within a week.", "Purchase manager, appliance maker"], ["Their FR nylon helped us pass our flammability testing.", "R&D lead, electrical components"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What's the minimum order?", "One tonne for standard grades, and five tonnes for custom compounds and colour masterbatches."], ["Do you send samples?", "Yes, 5 kg samples free for qualified moulders."], ["Can you develop a custom grade?", "Yes. Share the target properties and processing method, and our lab sends trial samples within about three weeks."], ["Do you provide food-contact grades?", "Selected PP grades are suitable for food contact, with a declaration of conformity on request."]]} /></div></L.Section>
      <L.Contact title={"Request a datasheet or sample"} sub={"TDS and MSDS by email within one working day. 5 kg samples dispatched free for qualified moulders."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "family", "label": "Grade family", "type": "select", "half": true, "options": ["PP compounds", "Engineering nylons", "ABS & blends", "Custom grades"]}]} submit={"Send request"} success={"Request received. A technical sales engineer will email the documents within one working day."} />
    </L.Root>
  );
}
