import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Little Explorers Learning Centre — a preschool in Bengaluru. Realistic one-page site: programmes, fees and a day at the centre, safety, parent feedback, FAQ and a visit booking form. Fredoka and Nunito, orange. */

const p = getPhotos("academy-06");
const L = realLanding({
  name: "Little Explorers",
  sub: "Preschool & after-school · Whitefield",
  links: [{ label: "Programmes", href: "#programmes" }, { label: "Fees & day", href: "#fees" }, { label: "Safety", href: "#safety" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a visit",
  head: "font-fredoka font-semibold",
  body: "font-nunito",
  colors: { ac: "#ea580c", acDark: "#c2490a", ink: "#1f1a17", bg: "#fffaf2", soft: "#fdeedd", dark: "#1f1a17", onAc: "#ffffff" },
  radius: "22px",
  button: "999px",
  phone: "+91 80 4123 9900",
  whatsapp: true,
  address: "ITPL Main Road, Whitefield, Bengaluru 560066",
  hours: [["Preschool", "Mon – Fri, 9 am – 12:30 pm"], ["After-school club", "Mon – Fri, 1 – 6:30 pm"], ["School visits", "By appointment"]],
  email: "hello@littleexplorers.in",
  legal: "Little Explorers Learning Centre",
});

export default function Academy06() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Little Explorers Learning Centre · Whitefield, Bengaluru"} title={"A play-based preschool and after-school club."} text={"Playgroup, nursery and KG for ages 1.5 to 6, and an after-school club for ages 6 to 10. Admissions open for June 2026."} photos={[p.gallery[3]]} actions={<><L.Btn href="#contact">{"Book a visit"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="programmes" tone="white">
        <L.H2>{"Programmes"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Playgroup", text: "Sensory play, music and first friendships, 3 hours a day.", meta: "1.5 – 3 yrs · ₹9,500 / month", photo: p.gallery[1] }, { title: "Nursery & KG", text: "Phonics, numbers and Montessori materials, at their own pace.", meta: "3 – 6 yrs · ₹12,000 / month", photo: p.hero }, { title: "After-school club", text: "Homework help, STEM tinkering, art and outdoor games.", meta: "6 – 10 yrs · ₹6,500 / month", photo: p.gallery[3] }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Programmes & fees"}</L.H2><div className="mt-6"><L.PriceList items={[["Playgroup (1.5 – 3 yrs)", "Sensory play, music and first friendships · 3 hours a day", "₹9,500 / month"], ["Nursery & KG (3 – 6 yrs)", "Phonics, numbers and Montessori materials", "₹12,000 / month"], ["After-school club (6 – 10 yrs)", "Homework help, STEM tinkering, art and outdoor games", "₹6,500 / month"]]} note={"Fees are paid each term. One-time admission fee ₹15,000. Meals included; transport extra."} /></div></div><div><L.H2>{"A day at Little Explorers"}</L.H2><div className="mt-6"><L.PriceList items={[["9:00 am", undefined, "Hello circle and songs"], ["9:30 am", undefined, "Discovery corners"], ["10:30 am", undefined, "Fruit break"], ["11:00 am", undefined, "Outdoor play"], ["11:45 am", undefined, "Story time"], ["12:30 pm", undefined, "Home time"]]} note={""} /></div></div></div></L.Section>
      <L.Section id="safety" tone="white"><L.Split photo={p.gallery[1]}><L.H2>{"Safe, happy and looked after"}</L.H2><div className="mt-6"><L.Ticks items={["Police-verified, first-aid-trained staff", "One adult for every six children in playgroup", "Live CCTV for parents in our app", "Fresh, nut-free snacks and home-style lunch", "GPS-tracked vans with a woman attendant on every route"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"Happy parents"}</L.H2><div className="mt-10"><L.Reviews items={[["My shy daughter now sings at every family dinner. The teachers are magic.", "Parent of a 4-year-old"], ["The daily photo updates make my workday so much easier.", "Parent of a 3-year-old"], ["Clean, safe and so much colour. She runs in every morning.", "Parent of a 5-year-old"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What's the teacher-to-child ratio?", "One adult for every six children in playgroup, and one teacher and one helper for every 15 children in nursery and KG."], ["Are meals provided?", "Yes. A fresh, nut-free morning snack and lunch cooked in our kitchen, with a weekly menu shared on the parent app."], ["How does settling-in work?", "The first week is gradual: one hour on day one, building to the full day, with a parent nearby for the first two days."]]} /></div></L.Section>
      <L.Contact title={"Come and play with us"} sub={"Book a 45-minute visit. Your child joins a class while you meet the head teacher."} fields={[...nameFields, {"name": "child", "label": "Child's name", "type": "text", "half": true}, {"name": "age", "label": "Child's age", "type": "text", "half": true}]} submit={"Book our visit"} success={"Thank you! We'll call to fix a visit time that suits your family."} />
    </L.Root>
  );
}
