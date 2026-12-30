import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Elevate IELTS & Careers — an IELTS and study-abroad centre in Chandigarh. Realistic one-page site: services, IELTS batches with fees, the steps to campus, student feedback, FAQ and a counselling form. Bricolage Grotesque and Outfit, emerald. */

const p = getPhotos("academy-10");
const L = realLanding({
  name: "Elevate",
  sub: "IELTS coaching & study abroad · Chandigarh · Ludhiana",
  links: [{ label: "Services", href: "#services" }, { label: "IELTS batches", href: "#batches" }, { label: "Steps", href: "#steps" }, { label: "FAQ", href: "#faq" }],
  cta: "Book free counselling",
  head: "font-bricolage font-bold",
  body: "font-outfit",
  colors: { ac: "#047857", acDark: "#036046", ink: "#0f1f1a", bg: "#ffffff", soft: "#ecf6f2", dark: "#0f1f1a", onAc: "#ffffff" },
  radius: "16px",
  button: "12px",
  phone: "+91 172 470 5520",
  whatsapp: true,
  address: "SCO 42, Sector 17, Chandigarh 160017",
  hours: [["Mon – Sat", "7 am – 9 pm"], ["Sunday", "10 am – 2 pm"], ["Counselling", "Free, 30 minutes"]],
  email: "counsel@elevateielts.in",
  legal: "Elevate IELTS & Careers",
});

export default function Academy10() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Elevate IELTS & Careers · Chandigarh · Ludhiana"} title={"IELTS batches from ₹14,500, plus study-abroad counselling."} text={"Six weeks, 12 full mock tests, and honest help with universities and visas for the UK, Canada, Australia and Ireland."} photos={[p.gallery[4]]} actions={<><L.Btn href="#contact">{"Book free counselling"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"What we offer"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "IELTS coaching", text: "Six-week batches with 12 full mock tests.", meta: "From ₹14,500", photo: p.s.study }, { title: "University admissions", text: "Shortlists, applications and SOP reviews.", meta: "UK · Canada · Australia · Ireland", photo: p.gallery[3] }, { title: "Visa guidance", text: "Financial documents, visa files and mock interviews.", meta: "Documents & interviews", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="batches" tone="soft"><L.H2 sub={"Every batch includes 12 full mock tests with band-score feedback. The IELTS exam fee is paid separately."}>{"IELTS batches"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Weekday morning", "Mon – Fri, 7 – 9 am · 6 weeks", "₹14,500"], ["Weekday evening", "Mon – Fri, 7 – 9 pm · 6 weeks", "₹14,500"], ["Weekend intensive", "Sat – Sun, 10 am – 2 pm · 5 weekends", "₹16,000"], ["One-to-one online", "Flexible timing · 20 hours", "₹22,000"]]} /></div><div className="mt-14"><L.H2>{"Where our students go"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Country"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Popular for"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"United Kingdom"}</th><td className="px-4 py-3 opacity-80">{"One-year master's degrees"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Canada"}</th><td className="px-4 py-3 opacity-80">{"Co-op diplomas and degrees"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Australia"}</th><td className="px-4 py-3 opacity-80">{"Degrees with post-study work options"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Ireland"}</th><td className="px-4 py-3 opacity-80">{"Tech and pharma courses"}</td></tr></tbody></table></div><p className="mt-4 text-sm opacity-70">{"Visa and post-study work rules change often; we'll give you the current rules in your counselling session."}</p></div></div></L.Section>
      <L.Section id="steps" tone="white"><L.H2>{"From mock test to campus"}</L.H2><div className="mt-8"><L.Ticks cols items={["IELTS preparation: Six-week batches with 12 full mocks.", "Shortlist: Courses and universities that fit your profile and budget.", "Apply & visa: SOP review, applications, financial documents and mock visa interviews.", "Pre-departure: Briefing, packing list and help finding housing."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our students"}</L.H2><div className="mt-10"><L.Reviews items={[["The weekly mocks with written feedback lifted my writing score the most.", "Student, weekend intensive"], ["Rohan was honest about costs and which universities were realistic for me.", "Student now studying in the UK"], ["They checked every page of my visa file before I submitted it.", "Student now studying in Canada"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Academic or General Training?", "Academic for university admissions; General Training for work visas and most permanent-residence applications. We'll confirm in your counselling session."], ["How long is an IELTS score valid?", "Two years from the test date for most universities and immigration authorities."], ["Do you help with university applications?", "Yes. Our counsellors shortlist universities, review your SOP and guide you through visa documentation."], ["Is the counselling free?", "Yes, the first 30-minute session is free and comes with no obligation."]]} /></div></L.Section>
      <L.Contact title={"Free 30-minute counselling"} sub={"Honest advice on courses, costs and timelines, before you spend a rupee."} fields={[...nameFields, {"name": "service", "label": "I need", "type": "select", "half": true, "options": ["IELTS coaching", "University admissions", "Visa guidance"]}, {"name": "country", "label": "Preferred country", "type": "select", "half": true, "options": ["United Kingdom", "Canada", "Australia", "Ireland", "Not sure yet"]}]} submit={"Book my session"} success={"You're booked. Your counsellor will call at the time you choose from the link we send."} />
    </L.Root>
  );
}
