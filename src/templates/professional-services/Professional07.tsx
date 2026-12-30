import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Clarity Business Coaching — a founder coach in Mumbai. Realistic one-page site: programmes with prices, who it's for, founder stories, FAQ and a discovery-call form. Newsreader and Figtree, olive green. */

const p = getPhotos("professional-07");
const L = realLanding({
  name: "Clarity",
  sub: "Founder coaching · Anaya, Mumbai",
  links: [{ label: "Programmes", href: "#programmes" }, { label: "Fees", href: "#fees" }, { label: "Who it's for", href: "#fit" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a discovery call",
  head: "font-newsreader font-medium",
  body: "font-figtree",
  colors: { ac: "#3f6212", acDark: "#32500e", ink: "#1c1d17", bg: "#f7f5ef", soft: "#ebe8dc", dark: "#1c1d17", onAc: "#ffffff" },
  radius: "16px",
  button: "999px",
  phone: "+91 98201 77315",
  address: "Bandra Kurla Complex, Mumbai 400051",
  hours: [["Sessions", "Mon – Fri, 8 am – 7 pm"], ["Format", "In person in Mumbai or by video"], ["Discovery calls", "30 minutes, free"]],
  email: "anaya@claritycoaching.in",
  legal: "Clarity Business Coaching",
});

export default function Professional07() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Clarity Business Coaching · Anaya, Mumbai"} title={"Coaching for founders who are ready to step back."} text={"For founders of companies with 10 to 200 people: a clear plan, a leadership team you trust and your weekends back."} photos={[p.tall]} actions={<><L.Btn href="#contact">{"Book a discovery call"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call Anaya"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="programmes" tone="white">
        <L.H2>{"Programmes"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "1:1 Founder Coaching", text: "Fortnightly sessions for six months, with WhatsApp access between calls.", meta: "₹1,80,000 · 6 months", photo: p.about }, { title: "Leadership Team Offsite", text: "A two-day facilitated offsite to set annual priorities and owners.", meta: "₹2,40,000 · 2 days", photo: p.gallery[0] }, { title: "The Founder Circle", text: "Eight founders, one evening a month, a year of peer accountability.", meta: "₹96,000 · 1 year", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"Fees exclude GST. Travel outside Mumbai is billed at cost."}>{"Ways we can work together"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["1:1 Founder Coaching", "Fortnightly sessions for six months, with WhatsApp access between calls", "₹1,80,000"], ["Leadership Team Offsite", "A two-day facilitated offsite to set annual priorities and owners", "₹2,40,000"], ["The Founder Circle", "Eight founders, one evening a month, a year of peer accountability", "₹96,000"]]} /></div></L.Section>
      <L.Section id="fit" tone="white"><L.Split photo={p.gallery[4]}><L.H2>{"This is for you if"}</L.H2><div className="mt-6"><L.Ticks items={["You run a business with 10 to 200 people", "You've hit a ceiling and suspect it's you, not the market", "Every decision still comes back to your desk", "You want to take a real holiday without the business stalling"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"Founders, in their words"}</L.H2><div className="mt-10"><L.Reviews items={[["In eight months I went from approving every hire to having a leadership team that runs the weekly meeting without me.", "Vikram, CEO of a SaaS company"], ["I took my first two-week holiday in six years. The one-page plan is still on my wall.", "Shreya, founder of a D2C home brand"], ["Anaya helped my father and me agree on succession.", "Arvind, MD of a family manufacturing business"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Who do you work with?", "Founders and MDs of businesses with roughly 10 to 200 people, usually ₹5–100 crore in revenue."], ["Is coaching confidential?", "Completely. Nothing you share is passed on to your team or anyone else."], ["How do I pay?", "In two instalments: half at the start and half at the midpoint. Fees exclude GST."], ["Do we meet in person?", "In Mumbai, yes. Elsewhere we meet by video, with an occasional visit."]]} /></div></L.Section>
      <L.Contact title={"Let's talk for 30 minutes"} sub={"No pitch. We'll look at where you are, where you want to be, and whether coaching is the right next step."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "size", "label": "Team size", "type": "select", "half": true, "options": ["Under 20", "20 – 100", "100 – 500"]}]} submit={"Request my call"} success={"Thank you. You'll get a calendar link to pick a time that suits you."} />
    </L.Root>
  );
}
