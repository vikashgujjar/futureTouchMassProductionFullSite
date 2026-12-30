import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Ledger & Co.: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-03");
export const to = sitePaths("professional-03");

export const info: SiteInfo = {
  business: "Ledger & Co.",
  legalName: "Ledger & Co., Chartered Accountants",
  industry: "professional-services",
  address: "Lane 5, Koregaon Park, Pune 411001",
  city: "Pune",
  phone: "+91 20 6720 3300",
  email: "hello@ledgerco.in",
  hours: [["Office", "Mon – Sat, 10 am – 7 pm"], ["Bills booked", "Within 2 working days"], ["Free call", "30 minutes, by video"]],
  updated: "1 December 2026",
  deposit: "Plans are billed monthly in advance, plus GST. You can change or stop a plan with one month's notice.",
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
    slug: "bookkeeping",
    name: "Bookkeeping",
    tag: "From ₹4,500 / month",
    photo: p.gallery[5],
    line: "Clean books, reconciled every month.",
    lead: "We keep your books in the accounting software you already use, book every bill and invoice, reconcile your bank accounts each month and close the year cleanly for your audit.",
    facts: [["From", "₹4,500 / month"], ["Software", "Cloud accounting or Tally"], ["Bills", "Booked within 2 working days"], ["Reconciliation", "Monthly"]],
    faq: [["Do I need to send paper bills?", "No. Snap a photo or forward the email to your dedicated inbox."], ["Can you clean up old books?", "Yes, quoted separately."]],
  },
  {
    slug: "gst-tds",
    name: "GST & TDS",
    tag: "Every filing, on time",
    photo: p.gallery[1],
    line: "Returns, reconciliations and notices handled.",
    lead: "We file your GST and TDS returns, reconcile input credit with GSTR-2B every month, issue TDS certificates and handle GST notices, with reminders a week before every due date.",
    facts: [["Returns", "GSTR-1, GSTR-3B, TDS"], ["Reconciliation", "With GSTR-2B monthly"], ["Notices", "Replies drafted and filed"], ["Included in", "Starter and above"]],
    faq: [["Can you register my business for GST?", "Yes."], ["What if I've missed filings?", "We'll help you catch up and minimise late fees."]],
  },
  {
    slug: "income-tax",
    name: "Income tax",
    tag: "Business & personal",
    photo: p.gallery[3],
    line: "Returns, advance tax and scrutiny support.",
    lead: "We prepare business and personal income tax returns, work out advance tax each quarter and represent you before the department if you receive a notice or scrutiny.",
    facts: [["Returns", "Business and personal"], ["Advance tax", "Calculated quarterly"], ["Notices", "Drafted and represented"], ["Planning", "Before 31 March"]],
    faq: [["Can you help with a tax notice?", "Yes. Send us the notice and we'll draft the response and represent you if needed."], ["Do you file partners' and directors' returns?", "Yes, quoted per person."]],
  },
  {
    slug: "virtual-cfo",
    name: "Virtual CFO",
    tag: "₹35,000 / month",
    photo: p.s.office,
    line: "MIS, forecasting and fundraising support for growing companies.",
    lead: "For funded and scaling companies, our virtual CFO team prepares board-ready monthly packs, builds budgets and forecasts, manages investor reporting and works with your auditors.",
    facts: [["Fee", "₹35,000 / month"], ["Includes", "Board pack, budget, forecast"], ["Investors", "Reporting and data room"], ["Led by", "CA Sara Thomas"]],
    faq: [["Can you help us raise funds?", "We prepare the financial model and data room; we don't act as brokers."], ["Do you attend board meetings?", "Yes, on request."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Plans": [["What's included in the monthly fee?", "Everything listed for your plan. Work outside it, such as a notice representation, is quoted before we start."], ["Can I change plans?", "Yes, with one month's notice."]],
  "Working together": [["Which accounting software do you work with?", "We work in whatever you already use, and can migrate you to cloud accounting if spreadsheets are holding you back."], ["Do I need to send paper bills?", "No. Snap a photo or forward the email to your dedicated inbox and we book it within two working days."]],
  "Tax": [["Can you help with a tax notice?", "Yes. Send us the notice and we'll draft the response and represent you before the department if needed."]],
};
