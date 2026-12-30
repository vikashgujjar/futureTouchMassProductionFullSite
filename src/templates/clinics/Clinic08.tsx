import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* OrthoMove Physio — a sports physiotherapy clinic in Indiranagar, Bengaluru. Realistic one-page site: injuries, session rates, the method, reviews, FAQ and an assessment form. Barlow Condensed + Archivo, lime. */

const p = getPhotos("clinic-08");
const L = realLanding({
  name: "OrthoMove",
  sub: "Sports physiotherapy · Indiranagar",
  links: [{ label: "Injuries", href: "#injuries" }, { label: "Rates", href: "#rates" }, { label: "Method", href: "#method" }, { label: "FAQ", href: "#faq" }],
  cta: "Book an assessment",
  head: "font-barlow-condensed uppercase",
  body: "font-archivo",
  colors: { ac: "#c8f560", acDark: "#b2df45", ink: "#121212", bg: "#ffffff", soft: "#f3f4ef", dark: "#121212", onAc: "#121212" },
  radius: "4px",
  button: "4px",
  phone: "+91 80 4999 1212",
  whatsapp: true,
  address: "100 Feet Road, Indiranagar, Bengaluru 560038",
  hours: [["Mon – Sat", "7 am – 9 pm"], ["Sunday", "8 am – 1 pm"], ["Rehab gym", "Open with a physio on the floor"]],
  email: "hello@orthomove.in",
  legal: "OrthoMove Physio",
  header: "dark",
});

export default function Clinic08() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Sports physiotherapy · Indiranagar, Bengaluru"} title={"Physio built for people who play."} text={"Strength testing, hands-on treatment and a rehab gym with a physio on the floor, for athletes, runners and weekend footballers."} photo={p.tall} actions={<><L.Btn href="#contact">{"Book an assessment"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call the clinic"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="injuries" tone="white">
        <L.H2>{"What we fix"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "ACL & knee", text: "From the day after ACL surgery to a return-to-sport test.", meta: "Post-surgery to return-to-sport", photo: p.hero }, { title: "Back & neck", text: "Disc problems, sciatica and desk-posture pain.", meta: "₹900 a session", photo: p.tall }, { title: "Shoulder", text: "Rotator cuff problems, frozen shoulder and dislocations.", meta: "₹900 a session", photo: p.gallery[3] }, { title: "Sports rehab", text: "Supervised strength work so the injury doesn't come back.", meta: "10 sessions · ₹8,000", photo: p.gallery[1] }]} /></div>
      </L.Section>
      <L.Section id="rates" tone="soft"><L.H2 sub={"The rehab pack is valid for 3 months."}>{"Session rates"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Assessment", "60 min · strength testing and a written plan", "₹1,200"], ["Treatment session", "45 min · manual therapy and guided rehab", "₹900"], ["Sports rehab pack", "10 sessions · return-to-sport testing included", "₹8,000"]]} /></div></L.Section>
      <L.Section id="method" tone="white"><L.H2>{"The method"}</L.H2><div className="mt-8"><L.Ticks cols items={["Week 0 · Assess: Strength and range-of-motion testing, so every goal has a number.", "Weeks 1–3 · Calm it down: Manual therapy, needling and load management to settle pain.", "Weeks 4–8 · Build it up: Progressive strength in our gym, with a physio on the floor.", "Week 9+ · Return to play: Sport-specific drills and a pass/fail test before you go back."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From athletes"}</L.H2><div className="mt-10"><L.Reviews items={[["Tore my ACL in March. Played the state final in October. They tested my quads every two weeks.", "Aditya S., footballer"], ["Finally understood why my back kept going. Six sessions and I'm running again.", "Megha, half-marathoner"], ["The gym sessions were tough but I trusted the numbers.", "Rohan, badminton"]]} /></div><div className="mt-14"><L.H2>{"Your physios"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Dr. Shruti Menon (PT)", role: "BPT, MPT (Sports) · knee & ACL rehab", photo: p.team[0] }, { name: "Dr. Rohit Gowda (PT)", role: "BPT, MPT (Musculoskeletal) · back & shoulder", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Do I need a doctor's referral?", "No. We'll refer you to a doctor if anything needs imaging or a specialist."], ["What should I wear?", "Shorts and a T-shirt, and trainers for rehab."], ["How many sessions will I need?", "Most sprains and strains improve in 4 to 6 sessions. Post-surgical rehab takes longer; we'll give you a timeline at the assessment."], ["How much is an assessment?", "₹1,200 for 60 minutes, including strength testing and a written plan."]]} /></div></L.Section>
      <L.Contact title={"Book an assessment"} sub={"60 minutes, ₹1,200, including strength testing and a written plan."} fields={[...nameFields, {"name": "injury", "label": "Injury area", "type": "select", "half": true, "options": ["ACL & knee", "Back & neck", "Shoulder", "Sports rehab", "Ankle / foot", "Other"]}, {"name": "date", "label": "Preferred date", "type": "date", "half": true}]} submit={"Get me moving"} success={"Locked in. Wear shorts and trainers. Confirmation is on its way by SMS."} />
    </L.Root>
  );
}
