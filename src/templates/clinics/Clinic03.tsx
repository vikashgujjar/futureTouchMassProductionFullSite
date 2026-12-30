import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* SmileCraft Dental — a dental studio in Bandra West. Realistic one-page site: treatments, honest prices, technology, smile stories, FAQ and a consultation form. Outfit, blue. */

const p = getPhotos("clinic-03");
const L = realLanding({
  name: "SmileCraft Dental",
  sub: "Dental studio · Bandra West",
  links: [{ label: "Treatments", href: "#treatments" }, { label: "Prices", href: "#prices" }, { label: "Technology", href: "#technology" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a consultation",
  head: "font-outfit font-semibold",
  body: "font-outfit",
  colors: { ac: "#2563eb", acDark: "#1d4fc4", ink: "#111827", bg: "#ffffff", soft: "#eef3fe", dark: "#111827" },
  radius: "16px",
  button: "999px",
  phone: "+91 22 2655 1010",
  whatsapp: true,
  address: "Hill Road, Bandra West, Mumbai 400050",
  hours: [["Mon – Sat", "10 am – 8 pm"], ["Sunday", "Closed"], ["Dental pain", "Same-day slots kept daily"]],
  email: "hello@smilecraftdental.in",
  legal: "SmileCraft Dental",
});

export default function Clinic03() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Dental studio · Hill Road, Bandra"} title={"The smile you actually want to show."} text={"Aligners, whitening, implants and gentle everyday dentistry, with a written estimate before any treatment and zero-cost EMI above ₹15,000."} photo={p.hero} actions={<><L.Btn href="#contact">{"Book a consultation"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call the studio"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="treatments" tone="white">
        <L.H2>{"Treatments"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Clear aligners", text: "Clear, removable trays planned in 3D, with a preview of your result before you start.", meta: "From ₹85,000", photo: p.tall }, { title: "Teeth whitening", text: "In-chair whitening in one 60-minute visit, with a take-home kit to keep it.", meta: "₹14,000", photo: p.gallery[1] }, { title: "Dental implants", text: "Titanium implants with zirconia crowns, placed with guided surgery.", meta: "From ₹38,000", photo: p.gallery[2] }, { title: "Root canal", text: "Rotary root canal treatment, often in a single visit, with a crown.", meta: "₹14,500 with crown", photo: p.s.consult }, { title: "Clean & check-up", text: "Scaling, polishing, digital X-rays and a full oral exam, every six months.", meta: "₹1,500", photo: p.gallery[3] }]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft"><L.H2 sub={"Prices include GST. Your exact cost is in a written estimate before treatment."}>{"Honest pricing"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Consultation + smile scan", "With the dentist, 30 minutes", "Free"], ["Scaling & polishing", "With a full check-up and X-rays", "₹1,500"], ["Tooth-coloured filling", "Per tooth", "₹2,200"], ["Root canal (molar) + crown", "Often in a single visit", "₹14,500"], ["In-chair whitening", "60 minutes + take-home kit", "₹14,000"], ["Implant with zirconia crown", "Per tooth", "₹38,000"], ["Clear aligners (full)", "6–18 months", "₹85,000 – ₹1,60,000"]]} /></div></L.Section>
      <L.Section id="technology" tone="white"><L.Split photo={p.gallery[0]}><L.H2>{"Gentle by design"}</L.H2><div className="mt-6"><L.Ticks items={["Digital X-rays: much less radiation than film, images in seconds", "Intraoral scanner: 3D scans instead of impression trays", "Rotary root canal: faster, often in one visit", "A separate sterilisation room, with every instrument pack sealed", "Noise-cancelling headphones in every chair"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"Smile stories"}</L.H2><div className="mt-10"><L.Reviews items={[["I stopped covering my mouth in photos. My wedding album is proof.", "Riya, 27 · aligners, 9 months"], ["Eating properly again after years. The implant healed faster than I expected.", "Farhan, 41 · two implants"], ["One afternoon, and colleagues asked if I'd been on holiday.", "Meera, 34 · whitening"]]} /></div><div className="mt-14"><L.H2>{"Your dentists"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Dr. Nikhil Mehta", role: "BDS, MDS · implants & root canals", photo: p.team[1] }, { name: "Dr. Kunal Desai", role: "BDS, MDS (Orthodontics) · aligners", photo: p.team[0] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Do you give estimates?", "Yes, a written estimate before any treatment."], ["Do you offer EMI?", "Yes, zero-cost EMI over 6 or 12 months on treatments above ₹15,000."], ["Does whitening damage enamel?", "Professional whitening under supervision is safe for enamel. Some people feel short-term sensitivity."], ["How long do clear aligners take?", "Most cases take 6 to 18 months. You'll see a 3D preview before you start."]]} /></div></L.Section>
      <L.Contact title={"Book a consultation"} sub={"A check-up, a 3D scan if you need one and a written plan, in 30 minutes."} fields={[...nameFields, {"name": "interest", "label": "I'm interested in", "type": "select", "half": true, "options": ["Clear aligners", "Teeth whitening", "Dental implants", "Root canal", "Clean & check-up", "Not sure yet"]}, {"name": "date", "label": "Preferred date", "type": "date", "half": true}]} submit={"Book my visit"} success={"You're booked. We'll WhatsApp your confirmation and directions."} />
    </L.Root>
  );
}
