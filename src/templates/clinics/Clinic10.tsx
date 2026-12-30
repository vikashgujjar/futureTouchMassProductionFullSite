import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* MindSpace Therapy — a therapy practice in Aundh, Pune. Realistic one-page site: ways to work together, fees, what we help with, client words, gentle FAQ and a contact form. Fraunces + DM Sans, lavender. */

const p = getPhotos("clinic-10");
const L = realLanding({
  name: "MindSpace",
  sub: "Therapy studio · Aundh, Pune",
  links: [{ label: "Ways to work", href: "#ways" }, { label: "Fees", href: "#fees" }, { label: "How we help", href: "#help" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a first session",
  head: "font-fraunces",
  body: "font-dm-sans",
  colors: { ac: "#7c6ba8", acDark: "#65568d", ink: "#2a2433", bg: "#ffffff", soft: "#f3f0f8", dark: "#2a2433" },
  radius: "20px",
  button: "999px",
  phone: "+91 20 4120 7788",
  whatsapp: true,
  address: "ITI Road, Aundh, Pune 411007",
  hours: [["Mon – Sat", "9 am – 8 pm"], ["Sunday", "Closed"], ["Replies", "Within one working day"]],
  email: "hello@mindspacetherapy.in",
  legal: "MindSpace Therapy",
});

export default function Clinic10() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Therapy · Aundh, Pune and online"} title={"You don't need a reason that feels big enough."} text={"Individual and couples therapy with licensed clinical psychologists, in English, Hindi and Marathi. Start with a free 15-minute call."} photo={p.hero} actions={<><L.Btn href="#contact">{"Book a first session"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="ways" tone="white">
        <L.H2>{"Ways to work with us"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Individual therapy", text: "Weekly 50-minute sessions for anxiety, low mood, grief, burnout and more.", meta: "₹2,200 · 50 min", photo: p.gallery[3] }, { title: "Couples therapy", text: "Longer sessions for couples who want to talk, and listen, more easily.", meta: "₹3,400 · 75 min", photo: p.gallery[1] }, { title: "Online therapy", text: "Sessions on an encrypted, no-download video link, from wherever you are.", meta: "₹2,000 · 50 min", photo: p.cta }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"The first 15-minute call is free. Please give 24 hours' notice to move a session."}>{"Fees"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Individual session", "50 minutes", "₹2,200"], ["Couples session", "75 minutes", "₹3,400"], ["Online session", "50 minutes, encrypted video", "₹2,000"], ["Sliding scale", "Students and NGO staff", "From ₹900"]]} /></div></L.Section>
      <L.Section id="help" tone="white"><L.Split photo={p.gallery[1]}><L.H2>{"You don't need a reason that feels big enough"}</L.H2><div className="mt-6"><L.Ticks items={["Anxiety and overthinking", "Low mood and depression", "Relationships and couples", "Grief and loss", "Burnout and work stress", "Life transitions"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"In clients' words"}</L.H2><div className="mt-10"><L.Reviews items={[["I didn't know where to start. I didn't have to.", "Client, 29"], ["Online sessions made it possible to keep going after I moved cities.", "Client, 34"], ["We learned to argue less and listen more.", "Couple, together 11 years"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Gentle answers"}</L.H2><div className="mt-8"><L.Faq items={[["Is what I share confidential?", "Yes. Everything stays between you and your therapist, except in the rare case of a serious risk to your safety or someone else's, which we'd discuss with you first wherever possible."], ["Online or in person?", "Both. Many clients start online and visit the studio when they feel ready."], ["How do I know therapy is working?", "We check in every few sessions about how you're feeling and what's changed. You're free to pause or switch therapists."], ["Is this a crisis service?", "No. If you're in immediate danger, please call 112 or the Tele-MANAS helpline 14416, available 24 × 7."]]} /></div></L.Section>
      <L.Contact title={"Reach out, whenever you're ready"} sub={"Share only what feels comfortable. We reply within one working day."} fields={[...nameFields, {"name": "type", "label": "Session type", "type": "select", "half": true, "options": ["Individual therapy", "Couples therapy", "Online therapy", "Not sure"]}, {"name": "format", "label": "Preferred format", "type": "select", "half": true, "options": ["In person, Aundh", "Online", "Either is fine"]}]} submit={"Send gently"} success={"Thank you for reaching out. That took courage. We'll be in touch within one working day."} />
    </L.Root>
  );
}
