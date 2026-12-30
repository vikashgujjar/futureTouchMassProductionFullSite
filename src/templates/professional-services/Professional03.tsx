import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Ledger & Co. — a chartered accountancy firm in Pune. Realistic one-page site: services, fixed monthly plans, how the firm works, the CAs, FAQ and a call booking form. Fraunces and Rubik, teal blue. */

const p = getPhotos("professional-03");
const L = realLanding({
  name: "Ledger & Co.",
  sub: "Chartered accountants · Pune",
  links: [{ label: "Services", href: "#services" }, { label: "Plans", href: "#plans" }, { label: "How we work", href: "#how" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a free call",
  head: "font-fraunces font-semibold",
  body: "font-rubik",
  colors: { ac: "#0f5e7a", acDark: "#0b4a60", ink: "#132028", bg: "#ffffff", soft: "#eef4f6", dark: "#132028", onAc: "#ffffff" },
  radius: "12px",
  button: "8px",
  phone: "+91 20 6720 3300",
  whatsapp: true,
  address: "Lane 5, Koregaon Park, Pune 411001",
  hours: [["Office", "Mon – Sat, 10 am – 7 pm"], ["Bills booked", "Within 2 working days"], ["Free call", "30 minutes, by video"]],
  email: "hello@ledgerco.in",
  legal: "Ledger & Co., Chartered Accountants",
});

export default function Professional03() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Ledger & Co. · Chartered accountants, Koregaon Park, Pune"} title={"Bookkeeping, GST and tax for a fixed monthly fee."} text={"Plans from ₹4,500 a month for founders and family businesses, with a dedicated accountant and partner review of every return."} photos={[p.gallery[4]]} actions={<><L.Btn href="#contact">{"Book a free call"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Services"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Bookkeeping", text: "Clean books, reconciled every month.", meta: "From ₹4,500 / month", photo: p.gallery[5] }, { title: "GST & TDS", text: "Returns, reconciliations and notices handled.", meta: "Every filing, on time", photo: p.gallery[1] }, { title: "Income tax", text: "Returns, advance tax and scrutiny support.", meta: "Business & personal", photo: p.gallery[3] }, { title: "Virtual CFO", text: "MIS, forecasting and fundraising support for growing companies.", meta: "₹35,000 / month", photo: p.s.office }]} /></div>
      </L.Section>
      <L.Section id="plans" tone="soft"><div className="grid gap-12 md:grid-cols-2"><div><L.H2>{"Fixed monthly plans"}</L.H2><div className="mt-6"><L.PriceList items={[["Starter", "Freelancers and sole proprietors: bookkeeping up to 80 entries, GST returns, annual ITR", "₹4,500 / month"], ["Growth", "Startups and SMEs up to ₹10 crore: bookkeeping, GST, TDS and PF, monthly MIS, payroll up to 25", "₹12,000 / month"], ["Virtual CFO", "Funded and scaling companies: everything in Growth, board pack, forecasting, investor and audit liaison", "₹35,000 / month"]]} note={"No hourly billing. GST extra."} /></div></div><div><L.H2>{"Dates we never miss"}</L.H2><div className="mt-6"><L.PriceList items={[["7th of every month", undefined, "TDS payment"], ["11th of every month", undefined, "GSTR-1 (monthly filers)"], ["15th of every month", undefined, "PF and ESI payment"], ["20th of every month", undefined, "GSTR-3B (monthly filers)"], ["15 Jun, 15 Sep, 15 Dec, 15 Mar", undefined, "Advance tax instalments"]]} note={"Statutory due dates, which the government sometimes extends. We remind you a week ahead of each one."} /></div></div></div></L.Section>
      <L.Section id="how" tone="white"><L.Split photo={p.gallery[4]}><L.H2>{"How we work"}</L.H2><div className="mt-6"><L.Ticks items={["We work in the accounting software you already use, or move you to cloud accounting", "Snap a bill or forward the email; we book it within two working days", "A dedicated accountant who knows your business", "Tax notices answered and represented", "Reminders a week before every filing date"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><div className=""><L.H2>{"The people behind your numbers"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "CA Nandini Iyer", role: "Founding partner · 18 years", photo: p.tall }, { name: "CA Rohan Bhat", role: "Partner, tax & advisory", photo: p.team[2] }, { name: "CA Sara Thomas", role: "Head of Virtual CFO", photo: p.team[0] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["What's included in the monthly fee?", "Everything listed for your plan. Work outside it, such as a notice representation, is quoted before we start."], ["Can I change plans?", "Yes, with one month's notice."], ["Which accounting software do you work with?", "We work in whatever you already use, and can migrate you to cloud accounting if spreadsheets are holding you back."], ["Do I need to send paper bills?", "No. Snap a photo or forward the email to your dedicated inbox and we book it within two working days."]]} /></div></L.Section>
      <L.Contact title={"Book a free 30-minute call"} sub={"We'll review your current books and compliance and tell you honestly which plan you need, if any."} fields={[...nameFields, {"name": "company", "label": "Business name", "type": "text", "half": true}, {"name": "service", "label": "Help with", "type": "select", "half": true, "options": ["Bookkeeping", "GST & TDS", "Income tax", "Virtual CFO"]}]} submit={"Book my call"} success={"You're booked. A calendar invite with a video link is on its way."} />
    </L.Root>
  );
}
