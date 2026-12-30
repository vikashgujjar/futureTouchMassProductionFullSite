import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Mehta & Associates — a law firm in Mumbai. Realistic one-page site: practice areas, courts, how the firm works, counsel with a Bar Council disclaimer, FAQ and a consultation form. EB Garamond, navy. */

const p = getPhotos("professional-01");
const L = realLanding({
  name: "Mehta & Associates",
  sub: "Advocates & Solicitors · Est. 1974",
  links: [{ label: "Practice areas", href: "#practice" }, { label: "Courts", href: "#courts" }, { label: "Approach", href: "#approach" }, { label: "FAQ", href: "#faq" }],
  cta: "Request a consultation",
  head: "font-garamond font-semibold",
  body: "font-figtree",
  colors: { ac: "#1e3a5f", acDark: "#152a45", ink: "#121a26", bg: "#ffffff", soft: "#f1f3f6", dark: "#121a26", onAc: "#ffffff" },
  radius: "0px",
  button: "0px",
  phone: "+91 22 2261 5500",
  address: "Fort, Mumbai 400001",
  hours: [["Chambers", "Mon – Fri, 9:30 am – 7 pm"], ["Saturday", "10 am – 2 pm"], ["Urgent filings", "Same-day partner review"]],
  email: "chambers@mehtaassociates.in",
  legal: "Mehta & Associates, Advocates & Solicitors",
  header: "dark",
});

export default function Professional01() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Mehta & Associates · Advocates & Solicitors since 1974"} title={"A full-service law firm in Mumbai and New Delhi."} text={"Corporate, litigation and arbitration, real estate, insolvency, employment and private client work, led by partners."} photos={[p.gallery[4]]} actions={<><L.Btn href="#contact">{"Request a consultation"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call chambers"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="practice" tone="white">
        <L.H2>{"Practice areas"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Corporate & commercial", text: "M&A, joint ventures, shareholder agreements and regulatory approvals.", meta: "Transactions", photo: p.gallery[1] }, { title: "Litigation & arbitration", text: "Commercial disputes before the High Courts, NCLT and arbitral tribunals.", meta: "Courts & tribunals", photo: p.gallery[2] }, { title: "Real estate", text: "Title diligence, RERA compliance, development agreements and conveyancing.", meta: "Title to transfer", photo: p.gallery[4] }, { title: "Banking & insolvency", text: "Insolvency proceedings, recoveries and debt restructuring.", meta: "IBC & recovery", photo: p.hero }, { title: "Employment", text: "Policies, POSH compliance, terminations and labour-court work.", meta: "Policies to disputes", photo: p.gallery[0] }, { title: "Private client", text: "Wills, trusts, succession and family settlements.", meta: "Families & succession", photo: p.s.legal }]} /></div>
      </L.Section>
      <L.Section id="courts" tone="soft"><L.H2>{"Where we appear"}</L.H2><div className="mt-8"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Forum"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Matters"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Supreme Court of India"}</th><td className="px-4 py-3 opacity-80">{"Appeals and special leave petitions"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Bombay and Delhi High Courts"}</th><td className="px-4 py-3 opacity-80">{"Commercial suits, writs and arbitration challenges"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"NCLT benches"}</th><td className="px-4 py-3 opacity-80">{"Insolvency and company law"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Arbitral tribunals"}</th><td className="px-4 py-3 opacity-80">{"Domestic and international commercial arbitration"}</td></tr></tbody></table></div></div></L.Section>
      <L.Section id="approach" tone="white"><L.Split photo={p.gallery[1]}><L.H2>{"How we work"}</L.H2><div className="mt-6"><L.Ticks items={["A partner leads every matter", "Fees agreed in writing, with litigation quoted by stage", "Confidentiality from the first conversation", "Urgent papers reviewed by a partner the same day"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><div className=""><L.H2>{"Our counsel"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Priya Mehta", role: "Managing Partner · Corporate & M&A", photo: p.team[1] }, { name: "Anjali Deshmukh", role: "Partner · Litigation & arbitration", photo: p.tall }, { name: "Kabir Rao", role: "Senior Associate · Real estate & RERA", photo: p.team[2] }]} /></div></div><div className="mt-12 max-w-3xl rounded-[var(--r)] border-l-4 border-[var(--ac)] bg-white p-6"><p className="font-semibold">{"Disclaimer"}</p><p className="mt-2 opacity-80">{"As per the rules of the Bar Council of India, advocates may not solicit work or advertise. This website provides information about the firm at the request of the user. Nothing here is legal advice or creates a lawyer-client relationship."}</p></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How are your fees structured?", "Advisory work is billed hourly or as a fixed fee agreed in writing. Litigation is quoted by stage, so there are no open-ended bills."], ["Is my first consultation confidential?", "Yes. Privilege applies from the first conversation, whether or not you go on to instruct us."], ["How quickly can you act on an urgent matter?", "For injunctions and urgent filings, a partner can review your papers the same day."], ["Which courts do you appear before?", "The Supreme Court, the Delhi and Bombay High Courts, NCLT benches and commercial arbitration tribunals."]]} /></div></L.Section>
      <L.Contact title={"Request a consultation"} sub={"Initial consultations are confidential and conducted by a partner. We run a conflict check before any substantive discussion."} fields={[...nameFields, {"name": "area", "label": "Practice area", "type": "select", "half": true, "options": ["Corporate & commercial", "Litigation & arbitration", "Real estate", "Banking & insolvency", "Employment", "Private client"]}, {"name": "city", "label": "Office", "type": "select", "half": true, "options": ["Mumbai", "New Delhi", "Either"]}]} submit={"Submit request"} success={"Request received. Our office will contact you within one business day after a conflict check."} />
    </L.Root>
  );
}
