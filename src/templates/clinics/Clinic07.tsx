import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Derma Studio — a clinical dermatology practice in Hyderabad. Realistic one-page site: concerns, per-session prices, a basic routine, dermatologists, FAQ and a consultation form. Newsreader + DM Sans, sage. */

const p = getPhotos("clinic-07");
const L = realLanding({
  name: "Derma Studio",
  sub: "Clinical dermatology · Jubilee Hills",
  links: [{ label: "Concerns", href: "#concerns" }, { label: "Prices", href: "#prices" }, { label: "Routine", href: "#routine" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a consultation",
  head: "font-newsreader",
  body: "font-dm-sans",
  colors: { ac: "#5b6b4e", acDark: "#47543d", ink: "#22241f", bg: "#ffffff", soft: "#f1f2ec", dark: "#22241f" },
  radius: "6px",
  button: "999px",
  phone: "+91 40 4852 3636",
  whatsapp: true,
  address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
  hours: [["Tue – Sun", "10 am – 7 pm"], ["Monday", "Closed"], ["Consultations", "By appointment"]],
  email: "care@dermastudio.in",
  legal: "Derma Studio",
});

export default function Clinic07() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Clinical dermatology · Jubilee Hills, Hyderabad"} title={"Honest dermatology, and no upselling."} text={"Qualified dermatologists, evidence-based treatments and a 30-minute consultation with a skin scan. We'll tell you when a sunscreen is all you need."} photos={[p.tall, p.gallery[4], p.gallery[3]]} actions={<><L.Btn href="#contact">{"Book a consultation"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the clinic"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="concerns" tone="white">
        <L.H2>{"What brings you in?"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Acne & scars", text: "Treatment for active acne and the marks it leaves, for teenagers and adults.", meta: "Plan after consultation", photo: p.gallery[0] }, { title: "Pigmentation", text: "Melasma, sun spots, freckles and uneven tone, treated carefully for Indian skin.", meta: "From ₹3,500", photo: p.gallery[4] }, { title: "Hair fall", text: "Finding the cause of hair fall, with tests and treatment plans that suit it.", meta: "Plan after consultation", photo: p.s.consult }, { title: "Injectables", text: "Anti-wrinkle injections and fillers, conservatively dosed.", meta: "From ₹12,000", photo: p.gallery[1] }, { title: "Peels & lasers", text: "Medical peels and lasers for acne, pigment, scars and texture.", meta: "From ₹3,500", photo: p.gallery[2] }]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Treatments, per session"}</L.H2><div className="mt-6"><L.PriceList items={[["Consultation + dermoscopy scan", "30 minutes, adjusted against first treatment", "₹900"], ["Medical facials & peels", "Salicylic, mandelic and TCA peels", "From ₹3,500"], ["Laser & pigment care", "For scars, freckles and spots", "From ₹6,000"], ["Injectables", "Conservatively dosed", "From ₹12,000"]]} note={"Most plans need 3–6 sessions a few weeks apart. Your plan is priced in writing."} /></div></div><div><L.H2>{"A dermatologist's basic routine"}</L.H2><div className="mt-6"><L.PriceList items={[["Morning", undefined, "Gentle cleanser · vitamin C serum · moisturiser · SPF 50 sunscreen"], ["Evening", undefined, "Cleanser · prescribed active · barrier cream"], ["Weekly", undefined, "Hydrating mask · pillowcase change · progress photo"]]} note={"A starting point we personalise at your consultation."} /></div></div></div></L.Section>
      <L.Section id="routine" tone="white"><L.Split photo={p.s.consult}><L.H2>{"How we work"}</L.H2><div className="mt-6"><L.Ticks items={["Every plan starts with a 30-minute consultation and a dermoscopy skin scan", "Treatments chosen on evidence, not trends", "No in-house product line, so advice stays unbiased", "Sessions planned around your calendar and downtime", "Teenagers seen with a parent at the first visit"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From patients"}</L.H2><div className="mt-10"><L.Reviews items={[["Dr. Ananya told me to stop half my products. My skin has never been calmer.", "Sravya, Banjara Hills"], ["Clear explanation of my acne scars, and a realistic plan for the laser sessions.", "Karthik, Madhapur"], ["No pressure to buy anything. Just good advice.", "Fatima, Jubilee Hills"]]} /></div><div className="mt-14"><L.H2>{"Your dermatologists"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Dr. Ananya Reddy", role: "MD Dermatology · 14 yrs · acne, pigmentation, skin of colour", photo: p.team[1] }, { name: "Dr. Vikram Desai", role: "MD, DNB Dermatology · 11 yrs · lasers, scars, hair", photo: p.team[0] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Should I stop my skincare before visiting?", "No. Come with your usual routine and bring your products so we can review them."], ["How much is a consultation?", "₹900, adjusted against your first treatment."], ["How many sessions will I need?", "Most peels and laser plans run 4 to 6 sessions, a few weeks apart."], ["Is there downtime?", "Most treatments have little or none. A few cause redness for one to five days."]]} /></div></L.Section>
      <L.Contact title={"Book a consultation"} sub={"₹900, adjusted against your first treatment. We'll confirm on WhatsApp today."} fields={[...nameFields, {"name": "concern", "label": "Main concern", "type": "select", "half": true, "options": ["Acne & scars", "Pigmentation", "Hair fall", "Injectables", "Peels & lasers", "Other"]}, {"name": "date", "label": "Preferred date", "type": "date", "half": true}]} submit={"Request appointment"} success={"Thank you. We'll confirm your consultation by WhatsApp today."} />
    </L.Root>
  );
}
