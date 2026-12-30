import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Verma Tax Advisory — a chartered accountancy practice in Jaipur. Realistic one-page site: services, fixed fees, documents to bring, the CAs, FAQ and an appointment form. Lora and Rubik, teal. */

const p = getPhotos("professional-06");
const L = realLanding({
  name: "Verma Tax Advisory",
  sub: "Chartered Accountants · Jaipur",
  links: [{ label: "Services", href: "#services" }, { label: "Fees", href: "#fees" }, { label: "Documents", href: "#documents" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a CA",
  head: "font-lora font-semibold",
  body: "font-rubik",
  colors: { ac: "#0f766e", acDark: "#0b5c56", ink: "#122524", bg: "#ffffff", soft: "#ecf5f4", dark: "#122524", onAc: "#ffffff" },
  radius: "8px",
  button: "8px",
  phone: "+91 141 403 2260",
  whatsapp: true,
  address: "C-Scheme, Jaipur 302001",
  hours: [["Office", "Mon – Sat, 10 am – 7 pm"], ["ITR season (Jun – Jul)", "Also Sunday, 10 am – 2 pm"], ["Consultation", "30 minutes, ₹750"]],
  email: "file@vermatax.in",
  legal: "Verma Tax Advisory, Chartered Accountants",
});

export default function Professional06() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Verma Tax Advisory · Chartered Accountants, C-Scheme, Jaipur"} title={"Tax returns and GST, with fixed fees and no last-minute rush."} text={"Returns from ₹1,499, GST from ₹2,500 a month, and a WhatsApp reminder seven days before every due date."} photos={[p.gallery[0]]} actions={<><L.Btn href="#contact">{"Book a CA"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call the office"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"What we handle"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Salaried & NRI returns", text: "ITR-1 to ITR-3, capital gains, foreign assets and DTAA relief.", meta: "from ₹1,499", photo: p.gallery[0] }, { title: "Business & GST", text: "GST registration, returns, e-invoicing and reconciliations.", meta: "from ₹2,500 / month", photo: p.gallery[1] }, { title: "TDS compliance", text: "Quarterly returns, Form 16/16A and lower-deduction certificates.", meta: "from ₹1,800 / quarter", photo: p.gallery[4] }, { title: "Notices & scrutiny", text: "Replies to income tax and GST notices, and first appeals.", meta: "On review", photo: p.gallery[2] }, { title: "Tax planning", text: "Salary structuring, capital gains and HUF planning.", meta: "₹3,500 / session", photo: p.s.accounting }]} /></div>
      </L.Section>
      <L.Section id="fees" tone="soft"><L.H2 sub={"Fixed fees, quoted before we start. GST extra."}>{"Services & fees"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Salaried & NRI returns", "ITR-1 to ITR-3, capital gains, foreign assets and DTAA relief", "from ₹1,499"], ["Business & GST", "GST registration and returns, e-invoicing and reconciliations", "from ₹2,500 / month"], ["TDS compliance", "Quarterly returns, Form 16/16A and lower-deduction certificates", "from ₹1,800 / quarter"], ["Notices & scrutiny", "Replies to income tax and GST notices, and first appeals", "On review"], ["Tax planning", "Salary structuring, capital gains and HUF planning", "₹3,500 / session"]]} /></div><div className="mt-14"><L.H2>{"Compliance calendar"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Due date"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What's due"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"15 Jun"}</th><td className="px-4 py-3 opacity-80">{"Advance tax, 1st instalment (15%)"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"31 Jul"}</th><td className="px-4 py-3 opacity-80">{"ITR for individuals (non-audit)"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"15 Sep"}</th><td className="px-4 py-3 opacity-80">{"Advance tax, 2nd instalment (45%)"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"30 Sep"}</th><td className="px-4 py-3 opacity-80">{"Tax audit report"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"31 Oct"}</th><td className="px-4 py-3 opacity-80">{"ITR for audited businesses"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"15 Dec"}</th><td className="px-4 py-3 opacity-80">{"Advance tax, 3rd instalment (75%)"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"31 Dec"}</th><td className="px-4 py-3 opacity-80">{"GSTR-9 annual return"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"15 Mar"}</th><td className="px-4 py-3 opacity-80">{"Advance tax, final instalment"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"31 Mar"}</th><td className="px-4 py-3 opacity-80">{"Last date for 80C investments"}</td></tr></tbody></table></div><p className="mt-4 text-sm opacity-70">{"Statutory dates, which the government sometimes extends. GSTR-1 (11th) and GSTR-3B (20th) are due monthly for monthly filers."}</p></div></div></L.Section>
      <L.Section id="documents" tone="white"><L.Split photo={p.gallery[4]}><L.H2>{"What to bring for your return"}</L.H2><div className="mt-6"><L.Ticks items={["Form 16 from each employer", "Bank interest certificates", "Rent receipts, if you claim HRA", "Capital gains statements from your broker or fund house", "Proofs for 80C, 80D and home-loan interest"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><div className=""><L.H2>{"Your chartered accountants"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "CA Rajesh Verma", role: "Founder · FCA, 26 years in practice", photo: p.team[0] }, { name: "CA Neha Verma", role: "Partner · DISA, GST lead", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How much does a return cost?", "From ₹1,499 for salaried and NRI returns. Fees are fixed and quoted before we start, plus GST."], ["Is the consultation fee extra?", "It's ₹750 for 30 minutes, adjusted against your filing fee if you go ahead."], ["What should I bring?", "Form 16, bank interest certificates, rent receipts if you claim HRA, capital gains statements and proofs for deductions."], ["Will you remind me of due dates?", "Yes, every client gets a WhatsApp reminder seven days before each due date."]]} /></div></L.Section>
      <L.Contact title={"Speak to a chartered accountant"} sub={"In person at C-Scheme, Jaipur, or by video call. 30 minutes, ₹750, adjusted against your filing fee."} fields={[...nameFields, {"name": "service", "label": "I need help with", "type": "select", "half": true, "options": ["Salaried & NRI returns", "Business & GST", "TDS compliance", "Notices & scrutiny", "Tax planning"]}, {"name": "mode", "label": "Meeting", "type": "select", "half": true, "options": ["Office visit", "Video call"]}]} submit={"Request appointment"} success={"Appointment requested. We'll confirm a slot by SMS within a few working hours."} />
    </L.Root>
  );
}
