import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Frame & Light Studio — a photography studio in Mumbai. Realistic one-page site: services, rates, the daylight studio, client feedback, FAQ and a shoot form. Space Grotesk and Urbanist, rust on cream. */

const p = getPhotos("professional-05");
const L = realLanding({
  name: "Frame & Light",
  sub: "Photography studio · Bandra West",
  links: [{ label: "Services", href: "#services" }, { label: "Rates", href: "#rates" }, { label: "The studio", href: "#studio" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a shoot",
  head: "font-space-grotesk font-bold",
  body: "font-urbanist",
  colors: { ac: "#9a3412", acDark: "#7c2a0e", ink: "#1c1917", bg: "#f5f0e8", soft: "#ebe3d6", dark: "#1c1917", onAc: "#ffffff" },
  radius: "4px",
  button: "4px",
  phone: "+91 98190 44120",
  whatsapp: true,
  address: "Pali Naka, Bandra West, Mumbai 400050",
  hours: [["Studio", "Mon – Sat, 9 am – 8 pm"], ["Shoots", "By booking, 7 days"], ["Enquiries", "Answered within 24 hours"]],
  email: "hello@frameandlight.in",
  legal: "Frame & Light Studio",
});

export default function Professional05() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Frame & Light · Bandra West, Mumbai"} title={"Photography for people and brands."} text={"Portrait sessions from ₹18,000, brand days, editorial and a daylight studio for hire at ₹4,500 an hour."} photo={p.gallery[5]} actions={<><L.Btn href="#contact">{"Book a shoot"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call the studio"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Services"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Portraits", text: "Personal branding, actors' headshots and family portraits.", meta: "From ₹18,000", photo: p.gallery[0] }, { title: "Editorial", text: "Magazine features and lookbooks, with styling and HMU team.", meta: "On request", photo: p.gallery[5] }, { title: "Commercial", text: "Campaigns and product imagery, with usage licensed per channel.", meta: "On proposal", photo: p.gallery[3] }, { title: "Studio hire", text: "1,800 sq ft daylight studio with a cyc wall and lighting.", meta: "₹4,500 / hour", photo: p.s.photography }]} /></div>
      </L.Section>
      <L.Section id="rates" tone="soft"><L.H2 sub={"Rates exclude GST. Travel and stay for location shoots are billed at cost."}>{"Rates"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Portrait session", "2 hours, 1 location, 25 edited images", "₹18,000"], ["Brand day", "Full day: team, product and space, 80 images", "₹65,000"], ["Editorial", "Concept, styling, crew and usage rights", "On request"], ["Commercial", "Campaigns and product, usage licensed per channel", "On proposal"], ["Studio hire", "1,800 sq ft daylight studio with cyc wall and lighting", "₹4,500 / hour"]]} /></div></L.Section>
      <L.Section id="studio" tone="white"><L.Split photo={p.s.photography}><L.H2>{"The studio"}</L.H2><div className="mt-6"><L.Ticks items={["1,800 sq ft of north light", "A white cyclorama wall", "Professional strobe and continuous lighting", "Hair and make-up room", "Available by the hour, with or without a photographer"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["The first headshots I've ever liked. Ritika made it easy.", "Actor, Mumbai"], ["Eighty usable images from one brand day, delivered on time.", "Founder, skincare brand"], ["Great light, and the studio team helped us reset between looks quickly.", "Producer, fashion label"]]} /></div><div className="mt-14"><L.H2>{"The photographers"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Ritika Sen", role: "Founder · portraits", photo: p.team[0] }, { name: "Zoya Merchant", role: "Editorial & fashion", photo: p.team[1] }, { name: "Arjun Pillai", role: "Commercial & still life", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["When will I get my photos?", "A preview gallery within 48 hours, and final edited images within 10 working days."], ["Do you travel?", "Yes, anywhere in India and abroad. Travel and stay are billed at cost."], ["Who owns the images?", "You get a perpetual licence for the agreed use. Wider commercial or advertising use is quoted separately."], ["How do I confirm a date?", "With a 50% advance; the balance is due on delivery."]]} /></div></L.Section>
      <L.Contact title={"Book a shoot"} sub={"We'll reply with availability and a quote within 24 hours."} fields={[...nameFields, {"name": "service", "label": "Shoot type", "type": "select", "half": true, "options": ["Portraits", "Editorial", "Commercial", "Studio hire"]}, {"name": "date", "label": "Preferred date", "type": "date", "half": true}]} submit={"Send enquiry"} success={"Got it. We'll reply with availability and a quote within 24 hours."} />
    </L.Root>
  );
}
