import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Little Sprouts Pediatrics — a children's clinic in Koregaon Park, Pune. Realistic one-page site: care, fees and the first-year vaccine chart, the clinic for little ones, doctors, parent FAQ and a booking form. Nunito, orange. */

const p = getPhotos("clinic-05");
const L = realLanding({
  name: "Little Sprouts",
  sub: "Children's clinic · Koregaon Park",
  links: [{ label: "Care", href: "#care" }, { label: "Fees & vaccines", href: "#fees" }, { label: "For little ones", href: "#little" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a visit",
  head: "font-nunito font-extrabold",
  body: "font-nunito",
  colors: { ac: "#e8590c", acDark: "#c4490a", ink: "#2a2433", bg: "#ffffff", soft: "#fff3e8", dark: "#2a2433" },
  radius: "24px",
  button: "999px",
  phone: "+91 20 2615 4455",
  whatsapp: true,
  address: "Lane 6, Koregaon Park, Pune 411001",
  hours: [["Mon – Sat", "9 am – 8 pm"], ["Sunday", "10 am – 1 pm"], ["Doctor-on-call", "Till midnight, every day"]],
  email: "hello@littlesprouts.in",
  legal: "Little Sprouts Pediatrics",
});

export default function Clinic05() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Children's clinic · Koregaon Park, Pune"} title={"Doctors who speak fluent toddler."} text={"Newborn care, vaccinations, growth checks and same-day sick visits, with a play corner instead of a waiting hall and a doctor-on-call line till midnight."} photos={[p.gallery[0], p.hero, p.gallery[1]]} actions={<><L.Btn href="#contact">{"Book a visit"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the clinic"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="care" tone="white">
        <L.H2>{"How we care for your little ones"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Newborn care", text: "Weight checks, jaundice, feeding support and home visits in the first two weeks.", meta: "From ₹800", photo: p.gallery[0] }, { title: "Vaccinations", text: "Vaccines on schedule, numbing patches on request and reminders before every dose.", meta: "₹300 + vaccine", photo: p.gallery[1] }, { title: "Growth & development", text: "Milestone checks, speech and nutrition guidance from 0 to 16 years.", meta: "₹800", photo: p.gallery[5] }, { title: "Sick visits", text: "Same-day appointments for fevers, coughs, tummy bugs and rashes.", meta: "₹600", photo: p.gallery[2] }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Fees"}</L.H2><div className="mt-6"><L.PriceList items={[["Consultation", "Sick visit or check-up", "₹600"], ["Newborn visit", "First two weeks, at the clinic", "₹800"], ["Newborn home visit", "First two weeks, within 8 km", "₹1,500"], ["Vaccination visit", "Consultation; vaccine charged at MRP", "₹300"], ["Growth & development check", "Milestones, nutrition, speech", "₹800"]]} note={"Vaccines are charged at MRP. Follow-ups within 5 days for the same illness are free."} /></div></div><div><L.H2>{"First-year vaccine chart"}</L.H2><div className="mt-6"><L.PriceList items={[["Birth", undefined, "BCG, OPV-0, Hep B-1"], ["6 weeks", undefined, "DTaP, IPV, Hib, Hep B, PCV, Rotavirus"], ["10 weeks", undefined, "DTaP, IPV, Hib, PCV, Rotavirus"], ["14 weeks", undefined, "DTaP, IPV, Hib, PCV, Rotavirus"], ["9 months", undefined, "MMR-1, Typhoid conjugate"], ["12 – 15 months", undefined, "Hep A, Varicella, MMR-2, PCV booster"]]} note={"As per the Indian Academy of Pediatrics schedule. Your paediatrician will confirm what your child needs. We send WhatsApp reminders before every dose."} /></div></div></div></L.Section>
      <L.Section id="little" tone="white"><L.Split photo={p.gallery[5]}><L.H2>{"Made for little ones"}</L.H2><div className="mt-6"><L.Ticks items={["Play corner with blocks, books and a fish tank", "A sticker for every brave arm", "A quiet, private room for feeding and changing", "Separate sick and well waiting areas", "Numbing patches available for vaccines"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From parents"}</L.H2><div className="mt-10"><L.Reviews items={[["Dr. Pooja calmed my toddler and me in about two minutes.", "Aditi, Koregaon Park"], ["The vaccine reminders on WhatsApp mean we've never missed a dose.", "Sameer, Kalyani Nagar"], ["Called the doctor-on-call line at 11 pm with a fever question and got clear advice.", "Neha, Viman Nagar"]]} /></div><div className="mt-14"><L.H2>{"Say hello to our doctors"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Dr. Pooja Nair", role: "MBBS, MD (Paediatrics)", photo: p.team[0] }, { name: "Dr. Karan Bhatia", role: "MBBS, DNB (Neonatology)", photo: p.team[1] }, { name: "Dr. Shaan Rao", role: "Child nutrition & growth", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Do you keep same-day slots?", "Yes, every day, for sick children."], ["Do you have separate waiting areas?", "Yes, for sick and well children."], ["Do you follow the national vaccine schedule?", "Yes, along with the Indian Academy of Pediatrics recommendations. We send reminders a week before each dose."], ["What if my child gets sick at night?", "Call our doctor-on-call line, open until midnight. In an emergency, call 108 or go to the nearest hospital."]]} /></div></L.Section>
      <L.Contact title={"Book a visit"} sub={"We'll send a reminder (and a colouring sheet) on WhatsApp."} fields={[...nameFields, {"name": "child", "label": "Child's name and age", "type": "text", "half": true}, {"name": "visit", "label": "Visit for", "type": "select", "half": true, "options": ["Sick visits", "Vaccinations", "Growth & development", "Newborn care"]}]} submit={"Book it"} success={"Yay, you're booked! We'll send a reminder on WhatsApp."} />
    </L.Root>
  );
}
