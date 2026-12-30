import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Nritya Dance Academy — a dance academy in Bengaluru. Realistic one-page site: styles, monthly passes and timetable, levels, teachers, dancer feedback, FAQ and a free trial form. Syne and Outfit, rose. */

const p = getPhotos("academy-04");
const L = realLanding({
  name: "Nritya",
  sub: "Dance academy · Indiranagar, Bengaluru",
  links: [{ label: "Styles", href: "#styles" }, { label: "Fees & timetable", href: "#fees" }, { label: "Levels", href: "#levels" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a free trial",
  head: "font-syne font-bold",
  body: "font-outfit",
  colors: { ac: "#e11d48", acDark: "#be123c", ink: "#1a1216", bg: "#ffffff", soft: "#fdf0f3", dark: "#1a1216", onAc: "#ffffff" },
  radius: "14px",
  button: "999px",
  phone: "+91 80 4152 6620",
  whatsapp: true,
  address: "100 Feet Road, Indiranagar, Bengaluru 560038",
  hours: [["Weekdays", "6:30 am – 10:30 pm"], ["Weekends", "9 am – 7 pm"], ["Trial classes", "Free, any Level 1 class"]],
  email: "hello@nrityadance.in",
  legal: "Nritya Dance Academy",
  header: "dark",
});

export default function Academy04() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Nritya Dance Academy · Indiranagar, Bengaluru"} title={"Bharatanatyam, contemporary, hip-hop and ballet."} text={"Classes for ages 5 to 55 in three sprung-floor studios. Monthly passes from ₹2,800, and your first class is free."} photos={[p.gallery[4]]} actions={<><L.Btn href="#contact">{"Book a free trial"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the studio"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="styles" tone="white">
        <L.H2>{"Pick your style"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Bharatanatyam", text: "Adavus to full margam, with live nattuvangam.", meta: "Classical", photo: p.gallery[4] }, { title: "Contemporary", text: "Floor work, release technique and choreography labs.", meta: "Expressive", photo: p.gallery[3] }, { title: "Hip-hop", text: "Grooves, popping and freestyle cyphers every Friday.", meta: "Street", photo: p.gallery[0] }, { title: "Ballet", text: "Graded ballet for ages 5 and up.", meta: "Foundations", photo: p.gallery[5] }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Monthly passes"}</L.H2><div className="mt-6"><L.PriceList items={[["Kids' pass (ages 5–12)", "2 classes a week, any style", "₹2,800 / month"], ["Adult pass", "2 classes a week, any style at your level", "₹3,400 / month"], ["Unlimited pass", "Any class at your level, plus the Friday cypher", "₹5,200 / month"], ["Drop-in class", "One class, any style", "₹600"]]} note={"One pass works across styles at the same level. Annual showcase costume fee is separate."} /></div></div><div><L.H2>{"Weekly timetable"}</L.H2><div className="mt-6"><L.PriceList items={[["Mon & Wed, 6:30 – 7:30 am", "Contemporary (adults)", "Studio A"], ["Mon & Wed, 4:00 – 5:00 pm", "Ballet Grade 1–2", "Studio B"], ["Tue & Thu, 5:30 – 7:00 pm", "Bharatanatyam (intermediate)", "Studio A"], ["Tue & Thu, 7:30 – 9:00 pm", "Hip-hop open level", "Studio C"], ["Sat, 9:00 – 10:30 am", "Bharatanatyam (beginners)", "Studio A"], ["Sat, 11:00 am – 12:30 pm", "Kids' hip-hop (7–12)", "Studio C"], ["Fri, 5:00 – 6:30 pm", "Freestyle cypher", "Studio C"]]} note={""} /></div></div></div></L.Section>
      <L.Section id="levels" tone="white"><L.H2>{"Levels"}</L.H2><div className="mt-8"><L.Ticks cols items={["Level 1 · Groove: Basic footwork, rhythm and counting to the beat.", "Level 2 · Build: Combinations, turns and your first full routine.", "Level 3 · Perform: Choreography, expression and performance practice.", "Level 4 · Company: Audition only. Competitions and the annual showcase."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our dancers"}</L.H2><div className="mt-10"><L.Reviews items={[["I'd never danced before 40. Level 1 contemporary was the most welcoming class I've ever walked into.", "Adult student"], ["My son lives for the Friday cypher.", "Parent of a kids' hip-hop student"], ["Performing at the showcase gave her so much confidence.", "Parent of a ballet student, age 9"]]} /></div><div className="mt-14"><L.H2>{"Teachers"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Ananya Rao", role: "Ballet & contemporary", photo: p.team[0] }, { name: "Kavya Pillai", role: "Bharatanatyam", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["I've never danced. Where do I start?", "Book a free trial in any Level 1 class. Your teacher will suggest the right style and batch afterwards."], ["What should I wear?", "Comfortable clothes you can move in. Sneakers for hip-hop, bare feet for contemporary and Bharatanatyam, ballet shoes for ballet."], ["Can I switch styles?", "Yes. Your monthly pass works across styles at the same level."], ["Who performs at the showcase?", "Every student who completes a term performs at our December showcase."]]} /></div></L.Section>
      <L.Contact title={"Your first class is free"} sub={"Wear something you can move in and bring water. We'll WhatsApp your trial slot within a few hours."} fields={[...nameFields, {"name": "style", "label": "Style", "type": "select", "half": true, "options": ["Bharatanatyam", "Contemporary", "Hip-hop", "Ballet"]}, {"name": "age", "label": "Age group", "type": "select", "half": true, "options": ["5–8", "9–14", "15–18", "Adult"]}]} submit={"Book my trial"} success={"See you on the floor! We'll WhatsApp your trial slot within a few hours."} />
    </L.Root>
  );
}
