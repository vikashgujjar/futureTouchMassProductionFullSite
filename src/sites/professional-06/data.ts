import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Verma Tax Advisory: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-06");
export const to = sitePaths("professional-06");

export const info: SiteInfo = {
  business: "Verma Tax Advisory",
  legalName: "Verma Tax Advisory, Chartered Accountants",
  industry: "professional-services",
  address: "C-Scheme, Jaipur 302001",
  city: "Jaipur",
  phone: "+91 141 403 2260",
  email: "file@vermatax.in",
  hours: [["Office", "Mon – Sat, 10 am – 7 pm"], ["ITR season (Jun – Jul)", "Also Sunday, 10 am – 2 pm"], ["Consultation", "30 minutes, ₹750"]],
  updated: "1 December 2026",
  deposit: "Fees are fixed and quoted before we start, plus GST. The ₹750 consultation fee is adjusted against your filing fee.",
};

export const links = [
  { label: "Services & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "income-tax-returns",
    name: "Salaried & NRI returns",
    tag: "from ₹1,499",
    photo: p.gallery[0],
    line: "ITR-1 to ITR-3, capital gains, foreign assets and DTAA relief.",
    lead: "We prepare and file income tax returns for salaried people, pensioners and NRIs, including capital gains, rental income, foreign assets and relief under tax treaties.",
    facts: [["From", "₹1,499"], ["Forms", "ITR-1 to ITR-3"], ["NRI", "DTAA relief, foreign assets"], ["Due", "31 July for most individuals"]],
    faq: [["Can you file for NRIs?", "Yes, including treaty relief and foreign asset disclosures."], ["What if I miss 31 July?", "A belated return can be filed by 31 December, with a late fee."]],
  },
  {
    slug: "business-gst",
    name: "Business & GST",
    tag: "from ₹2,500 / month",
    photo: p.gallery[1],
    line: "GST registration, returns, e-invoicing and reconciliations.",
    lead: "For shops, traders and small businesses we register you for GST, file monthly or quarterly returns, set up e-invoicing where required and reconcile your input credit every month.",
    facts: [["From", "₹2,500 / month"], ["Returns", "GSTR-1, GSTR-3B, GSTR-9"], ["Includes", "Monthly reconciliation"], ["Led by", "CA Neha Verma"]],
    faq: [["Do I need GST registration?", "Usually above ₹40 lakh turnover for goods or ₹20 lakh for services; we'll check your case."], ["Can you file under the QRMP scheme?", "Yes."]],
  },
  {
    slug: "tds-compliance",
    name: "TDS compliance",
    tag: "from ₹1,800 / quarter",
    photo: p.gallery[4],
    line: "Quarterly returns, Form 16/16A and lower-deduction certificates.",
    lead: "We calculate and deposit TDS, file quarterly returns, issue Form 16 and 16A to your employees and vendors, and apply for lower-deduction certificates where they apply.",
    facts: [["From", "₹1,800 / quarter"], ["Returns", "24Q, 26Q, 27Q"], ["Certificates", "Form 16 and 16A"], ["Deposit", "By the 7th of each month"]],
    faq: [["What if a TDS return has errors?", "We file a correction statement."], ["Do you handle TDS on property purchases?", "Yes, Form 26QB."]],
  },
  {
    slug: "notices-scrutiny",
    name: "Notices & scrutiny",
    tag: "On review",
    photo: p.gallery[2],
    line: "Replies to income tax and GST notices, and first appeals.",
    lead: "Received a notice? Send it to us. We explain what it means, draft and file the reply, and represent you before the department and in first appeals if needed.",
    facts: [["Fee", "Quoted after reviewing the notice"], ["Covers", "Income tax and GST notices"], ["Appeals", "Before CIT(A)"], ["Response", "Review within 2 working days"]],
    faq: [["Should I reply myself?", "For simple intimations perhaps; for scrutiny notices, get advice first."], ["How quickly must I respond?", "Check the date on the notice; most give 15 to 30 days."]],
  },
  {
    slug: "tax-planning",
    name: "Tax planning",
    tag: "₹3,500 / session",
    photo: p.s.accounting,
    line: "Salary structuring, capital gains and HUF planning.",
    lead: "A one-hour session to plan the year: old versus new regime, salary structuring, timing of capital gains and family planning such as HUFs, with a written summary afterwards.",
    facts: [["Fee", "₹3,500 / session"], ["Length", "1 hour"], ["Includes", "Written summary"], ["Best time", "Before December"]],
    faq: [["Which regime should I choose?", "It depends on your deductions; we compare both in the session."], ["Can my spouse join?", "Yes."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Fees": [["How much does a return cost?", "From ₹1,499 for salaried and NRI returns. Fees are fixed and quoted before we start, plus GST."], ["Is the consultation fee extra?", "It's ₹750 for 30 minutes, adjusted against your filing fee if you go ahead."]],
  "Documents": [["What should I bring?", "Form 16, bank interest certificates, rent receipts if you claim HRA, capital gains statements and proofs for deductions."]],
  "Deadlines": [["Will you remind me of due dates?", "Yes, every client gets a WhatsApp reminder seven days before each due date."]],
};
