import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* BuildRight Renovations — a renovation contractor in Gurugram and Delhi. Realistic one-page site: services, starting prices, payment milestones, reviews, FAQ and a site-visit form. Archivo Black + Work Sans, safety yellow. */

const p = getPhotos("home-service-06");
const L = realLanding({
  name: "BuildRight",
  sub: "Renovation contractors · Gurugram & Delhi",
  links: [{ label: "Services", href: "#services" }, { label: "Prices", href: "#prices" }, { label: "Payments", href: "#payments" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a site visit",
  head: "font-archivo-black uppercase",
  body: "font-work-sans",
  colors: { ac: "#facc15", acDark: "#eab308", ink: "#171717", bg: "#ffffff", soft: "#f4f4f2", dark: "#171717", onAc: "#171717" },
  radius: "2px",
  button: "2px",
  phone: "+91 124 411 7700",
  whatsapp: true,
  address: "Plot 18, Sector 44, Gurugram 122003",
  hours: [["Office", "Mon – Sat, 9:30 am – 6:30 pm"], ["Site visits", "Within 48 hours of booking"], ["Site work", "As per society rules"]],
  email: "projects@buildright.in",
  legal: "BuildRight Renovations Pvt. Ltd.",
  header: "dark",
});

export default function HomeService06() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Renovation contractors · Gurugram & Delhi"} title={"Fixed price. Written timeline. One project manager."} text={"Kitchen, bathroom and full-home renovations with every material named in the contract and payments tied to finished stages."} photo={p.gallery[3]} actions={<><L.Btn href="#contact">{"Book a site visit"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"What we renovate"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Kitchen renovation", text: "Modular kitchens with new plumbing, electrical points and counters.", meta: "From ₹3.8 lakh", photo: p.about }, { title: "Bathroom remodel", text: "Waterproofing, new plumbing, tiles and fittings, done in about two weeks.", meta: "From ₹1.6 lakh", photo: p.gallery[5] }, { title: "Full-home renovation", text: "Civil, plumbing, electrical and finishes to a 12-week timeline.", meta: "From ₹1,450 / sq ft", photo: p.hero }, { title: "Custom carpentry", text: "Wardrobes, TV units, beds and storage made to measure.", meta: "From ₹1,850 / sq ft", photo: p.gallery[0] }, { title: "Waterproofing", text: "Terraces, bathrooms and damp walls, fixed at the source.", meta: "Quoted after survey", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft"><L.H2 sub={"Your contract lists every line item with the material brand named, so the price you sign is the price you pay."}>{"Starting prices"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Modular kitchen", "Design, cabinets, counters, plumbing and electrical", "From ₹3.8 lakh"], ["Bathroom remodel", "Waterproofing, tiling, fittings", "From ₹1.6 lakh"], ["Full-home renovation", "Civil, electrical, plumbing and finishes", "From ₹1,450 / sq ft"], ["Custom carpentry", "Wardrobes, TV units, storage", "From ₹1,850 / sq ft"], ["Waterproofing", "Terraces, bathrooms and walls", "Quoted after survey"]]} /></div><div className="mt-14"><L.H2>{"A 12-week full-home timeline"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"When"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Stage"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What happens"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Week 1"}</th><td className="px-4 py-3 opacity-80">{"Survey & drawings"}</td><td className="px-4 py-3 opacity-80">{"Laser-measured survey, structural check and a 3D layout you sign off"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Week 2"}</th><td className="px-4 py-3 opacity-80">{"Fixed-price contract"}</td><td className="px-4 py-3 opacity-80">{"Line-item bill of quantities, materials named, payments linked to milestones"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Weeks 3 – 8"}</th><td className="px-4 py-3 opacity-80">{"Demolition & civil"}</td><td className="px-4 py-3 opacity-80">{"Walls, waterproofing, plumbing and electrical, photographed before closing"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Weeks 9 – 11"}</th><td className="px-4 py-3 opacity-80">{"Finishes"}</td><td className="px-4 py-3 opacity-80">{"Tiling, false ceiling, carpentry and painting, with daily WhatsApp updates"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Week 12"}</th><td className="px-4 py-3 opacity-80">{"Handover"}</td><td className="px-4 py-3 opacity-80">{"Deep clean, snag walk-through and a 2-year workmanship warranty"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="payments" tone="white"><L.H2>{"How payments work"}</L.H2><div className="mt-8"><L.Ticks cols items={["10% on booking: Once you sign the fixed-price contract.", "Demolition: Paid when demolition is complete.", "Civil & finishing: Paid as each stage is signed off.", "Handover: The last payment after the snag walk-through."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["The price in the contract was the price we paid. That has never happened to us before.", "Client, Sector 56"], ["Daily photos meant we could follow the work from Bengaluru.", "Client, South City II"], ["Handed over in week 12 with a deep clean. We moved in the same evening.", "Client, Golf Course Road"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Can we live at home during the renovation?", "For single-room jobs, yes. For full-home work we phase rooms or recommend 4 to 6 weeks away during demolition."], ["Who handles society permissions?", "We do: the NOC application, work-hour rules and debris removal permits."], ["How are payments structured?", "Milestone-based: 10% on booking, then payments tied to demolition, civil, finishing and handover."], ["What does the warranty cover?", "Workmanship for two years: if something we built fails, we fix it."]]} /></div></L.Section>
      <L.Contact title={"Book a free site visit"} sub={"A project manager visits within 48 hours with material samples. Your written estimate follows within 5 days."} fields={[...nameFields, {"name": "project", "label": "Project", "type": "select", "half": true, "options": ["Kitchen renovation", "Bathroom remodel", "Full-home renovation", "Custom carpentry", "Waterproofing"]}, {"name": "size", "label": "Home size", "type": "select", "half": true, "options": ["1–2 BHK", "3 BHK", "4 BHK+", "Independent floor / villa"]}]} submit={"Book site visit"} success={"Site visit booked. Your project manager will call within 24 hours to confirm a time."} />
    </L.Root>
  );
}
