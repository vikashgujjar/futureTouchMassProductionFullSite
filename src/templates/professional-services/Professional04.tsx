import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Northstar Consulting — a management consultancy. Realistic one-page site: capabilities, recent work, a 12-week engagement plan, client feedback, FAQ and a conversation form. Plus Jakarta Sans, indigo. */

const p = getPhotos("professional-04");
const L = realLanding({
  name: "Northstar",
  sub: "Management consulting",
  links: [{ label: "Capabilities", href: "#capabilities" }, { label: "Recent work", href: "#work" }, { label: "Engagement", href: "#engagement" }, { label: "FAQ", href: "#faq" }],
  cta: "Talk to a partner",
  head: "font-jakarta font-bold",
  body: "font-jakarta",
  colors: { ac: "#3730a3", acDark: "#2b2580", ink: "#111827", bg: "#ffffff", soft: "#f1f2f9", dark: "#111827", onAc: "#ffffff" },
  radius: "10px",
  button: "8px",
  phone: "+91 22 6900 4200",
  address: "Lower Parel, Mumbai 400013",
  hours: [["Office", "Mon – Fri, 9 am – 7 pm"], ["Offices", "Mumbai · Bengaluru · Gurugram · Singapore"], ["Enquiries", "Answered within 2 business days"]],
  email: "partners@northstarconsulting.in",
  legal: "Northstar Consulting",
  header: "dark",
});

export default function Professional04() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Northstar Consulting · Mumbai, Bengaluru, Gurugram, Singapore"} title={"Management consulting for mid-market leaders."} text={"Small, senior teams on growth, operations, organisation and analytics, with part of every fee tied to agreed outcomes."} photos={[p.s.consulting]} actions={<><L.Btn href="#contact">{"Talk to a partner"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="capabilities" tone="white">
        <L.H2>{"Capabilities"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Growth strategy", text: "Market entry, portfolio choices and acquisition screening.", meta: "Where to play", photo: p.gallery[0] }, { title: "Operations excellence", text: "Lean, procurement and supply-chain redesign.", meta: "Lean & procurement", photo: p.s.consulting }, { title: "Organisation & people", text: "Operating models, spans and layers, and leadership.", meta: "Operating models", photo: p.gallery[4] }, { title: "Digital & analytics", text: "Pricing engines, demand forecasting and dashboards.", meta: "Pricing to forecasting", photo: p.gallery[5] }]} /></div>
      </L.Section>
      <L.Section id="work" tone="soft"><L.H2>{"Recent work"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Client"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Challenge"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What we did"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Auto-components group"}</th><td className="px-4 py-3 opacity-80">{"Margins eroding across nine plants"}</td><td className="px-4 py-3 opacity-80">{"Procurement and plant footprint redesign"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Fashion retailer"}</th><td className="px-4 py-3 opacity-80">{"Online growth cannibalising stores"}</td><td className="px-4 py-3 opacity-80">{"Shared inventory and omnichannel fulfilment"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Hospital chain"}</th><td className="px-4 py-3 opacity-80">{"Low bed occupancy despite long OPD queues"}</td><td className="px-4 py-3 opacity-80">{"Admissions and discharge process redesign"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"B2B software company"}</th><td className="px-4 py-3 opacity-80">{"Lengthening sales cycles"}</td><td className="px-4 py-3 opacity-80">{"Segmentation and sales-process redesign"}</td></tr></tbody></table></div></div></L.Section>
      <L.Section id="engagement" tone="white"><L.H2>{"How an engagement runs"}</L.H2><div className="mt-8"><L.Ticks cols items={["Weeks 1–2 · Diagnose: Data deep-dive and stakeholder interviews.", "Weeks 3–6 · Design: Options tested with your leadership, not presented to them.", "Weeks 7–12 · Deliver: Pilots with clear KPIs, owned by your teams.", "Month 4+ · Sustain: Quarterly check-ins until targets are met."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["They tested every option with our plant heads before recommending anything.", "CFO, auto-components group"], ["The team was small and senior, and the partner was in our office every week.", "CEO, retail chain"], ["Fees linked to results made the conversation with our board easy.", "Managing director, hospital group"]]} /></div><div className="mt-14"><L.H2>{"Partners"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Aditi Narang", role: "Managing Partner, Mumbai", photo: p.team[1] }, { name: "Vikram Sethi", role: "Partner, Operations", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How do you charge?", "A monthly fee for the engagement, with part of it tied to the outcomes we agree in the proposal."], ["Who will we work with?", "A senior-led team of three to six, with a partner on site every week."], ["How long is a typical engagement?", "About 12 weeks, followed by quarterly check-ins until targets are met."], ["What happens in the first conversation?", "A 45-minute discussion of your biggest problem with a partner. No pitch deck."]]} /></div></L.Section>
      <L.Contact title={"Talk to a partner"} sub={"A 45-minute conversation about your biggest problem. No pitch deck, no junior analysts."} fields={[...nameFields, {"name": "company", "label": "Company", "type": "text", "half": true}, {"name": "topic", "label": "Topic", "type": "select", "half": true, "options": ["Growth strategy", "Operations excellence", "Organisation & people", "Digital & analytics", "Something else"]}]} submit={"Request a conversation"} success={"Thank you. A partner's office will be in touch within two business days."} />
    </L.Root>
  );
}
