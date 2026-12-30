import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Insight HR Partners — a recruitment and HR firm in Bengaluru. Realistic one-page site: services, open roles with salaries, how hiring works, client feedback, FAQ and a contact form. Urbanist and Figtree, coral. */

const p = getPhotos("professional-10");
const L = realLanding({
  name: "Insight HR",
  sub: "Recruitment & HR advisory",
  links: [{ label: "Employers", href: "#employers" }, { label: "Open roles", href: "#roles" }, { label: "How it works", href: "#how" }, { label: "FAQ", href: "#faq" }],
  cta: "Hire with us",
  head: "font-urbanist font-bold",
  body: "font-figtree",
  colors: { ac: "#e5484d", acDark: "#c9373c", ink: "#24191c", bg: "#fffaf8", soft: "#fbeeea", dark: "#24191c", onAc: "#ffffff" },
  radius: "16px",
  button: "12px",
  phone: "+91 80 4126 7700",
  address: "Koramangala 5th Block, Bengaluru 560095",
  hours: [["Office", "Mon – Fri, 9:30 am – 6:30 pm"], ["Offices", "Bengaluru · Mumbai · Gurugram"], ["Replies", "Within one working day"]],
  email: "talk@insighthr.in",
  legal: "Insight HR Partners",
});

export default function Professional10() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Insight HR Partners · Bengaluru, Mumbai, Gurugram"} title={"Recruitment and HR for growing Indian companies."} text={"Leadership and specialist hiring on a success fee of 8.33% of first-year CTC, with a 90-day free replacement."} photos={[p.gallery[1]]} actions={<><L.Btn href="#contact">{"Hire with us"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="employers" tone="white">
        <L.H2>{"For employers"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Leadership hiring", text: "CXO, VP and director searches with a 90-day replacement guarantee.", meta: "CXO, VP, director", photo: p.gallery[4] }, { title: "Specialist & volume hiring", text: "Engineering, sales and plant roles at scale, with assessment centres.", meta: "Engineering, sales, plant", photo: p.gallery[3] }, { title: "HR advisory", text: "Policies, performance systems, compensation benchmarking and POSH.", meta: "Policies to pay", photo: p.gallery[0] }]} /></div>
      </L.Section>
      <L.Section id="roles" tone="soft"><L.H2>{"Open roles"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Role"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Company"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Location"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Salary"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Head of Finance"}</th><td className="px-4 py-3 opacity-80">{"Series B fintech"}</td><td className="px-4 py-3 opacity-80">{"Bengaluru"}</td><td className="px-4 py-3 opacity-80">{"₹55–70 L"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Plant HR Manager"}</th><td className="px-4 py-3 opacity-80">{"Auto-components company"}</td><td className="px-4 py-3 opacity-80">{"Chennai"}</td><td className="px-4 py-3 opacity-80">{"₹22–28 L"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Senior Product Designer"}</th><td className="px-4 py-3 opacity-80">{"Consumer health app"}</td><td className="px-4 py-3 opacity-80">{"Remote (India)"}</td><td className="px-4 py-3 opacity-80">{"₹30–40 L"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Regional Sales Lead"}</th><td className="px-4 py-3 opacity-80">{"Specialty chemicals"}</td><td className="px-4 py-3 opacity-80">{"Ahmedabad"}</td><td className="px-4 py-3 opacity-80">{"₹25–32 L"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"People Partner"}</th><td className="px-4 py-3 opacity-80">{"D2C beauty brand"}</td><td className="px-4 py-3 opacity-80">{"Mumbai"}</td><td className="px-4 py-3 opacity-80">{"₹18–24 L"}</td></tr></tbody></table></div><p className="mt-4 text-sm opacity-70">{"Updated every Monday. All roles are full-time. Send your CV through the contact form."}</p></div></L.Section>
      <L.Section id="how" tone="white"><L.H2>{"How hiring with us works"}</L.H2><div className="mt-8"><L.Ticks cols items={["Brief: We meet the hiring manager and the team, not just HR.", "Search: Our network plus targeted outreach.", "Shortlist: Three to five assessed candidates within 10 working days.", "Offer: We support the offer, notice period and first 90 days."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["They spent more time understanding our team than any firm we'd worked with. Both leaders they placed are still with us three years on.", "Kavya Menon, CHRO, healthcare group"], ["Five strong candidates in nine days for a role we'd been stuck on for months.", "Founder, fintech company"], ["The feedback after every interview made a real difference to me.", "Candidate placed as a product lead"]]} /></div><div className="mt-14"><L.H2>{"Who you'll work with"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Ritu Sharma", role: "Founder, leadership hiring", photo: p.team[0] }, { name: "Aditya Menon", role: "Head, specialist hiring", photo: p.team[1] }, { name: "Pooja Iyer", role: "Head, HR advisory", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How do you charge employers?", "A success fee of 8.33% of the first-year CTC on joining, with a 90-day free replacement guarantee."], ["How fast can you fill a role?", "We share a shortlist within 10 working days for most mid-level roles."], ["Do candidates pay anything?", "Never. Our fees are paid by employers only."], ["Will you send my CV without asking?", "No. We put you forward only with your yes, and always tell you the company."]]} /></div></L.Section>
      <L.Contact title={"Let's talk people"} sub={"Employers and candidates: we read every message and reply within one working day."} fields={[...nameFields, {"name": "who", "label": "I am", "type": "select", "half": true, "options": ["An employer, hiring", "A candidate", "Looking for HR advisory"]}, {"name": "service", "label": "Service", "type": "select", "half": true, "options": ["Leadership hiring", "Specialist & volume hiring", "HR advisory"]}]} submit={"Send message"} success={"Thank you. A consultant will get back to you within one working day."} />
    </L.Root>
  );
}
