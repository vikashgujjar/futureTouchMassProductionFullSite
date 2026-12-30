import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Mehta & Associates: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("professional-01");
export const to = sitePaths("professional-01");

export const info: SiteInfo = {
  business: "Mehta & Associates",
  legalName: "Mehta & Associates, Advocates & Solicitors",
  industry: "professional-services",
  address: "Fort, Mumbai 400001",
  city: "Mumbai",
  phone: "+91 22 2261 5500",
  email: "chambers@mehtaassociates.in",
  hours: [["Chambers", "Mon – Fri, 9:30 am – 7 pm"], ["Saturday", "10 am – 2 pm"], ["Urgent filings", "Same-day partner review"]],
  updated: "1 December 2026",
  deposit: "Fees are agreed in writing before work starts: hourly or fixed for advisory work, and by stage for litigation.",
};

export const links = [
  { label: "Practice areas", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "corporate-commercial",
    name: "Corporate & commercial",
    tag: "Transactions",
    photo: p.gallery[1],
    line: "M&A, joint ventures, shareholder agreements and regulatory approvals.",
    lead: "We advise on acquisitions, joint ventures, investments and shareholder arrangements, from structuring and due diligence to documents, regulatory approvals and closing.",
    facts: [["Work", "M&A, JVs, investments"], ["Includes", "Due diligence and approvals"], ["Fees", "Fixed or hourly, agreed in writing"], ["Led by", "Priya Mehta"]],
    faq: [["Do you act for buyers and sellers?", "Yes, subject to a conflict check."], ["Can you handle competition approvals?", "Yes, as part of a transaction."]],
  },
  {
    slug: "litigation-arbitration",
    name: "Litigation & arbitration",
    tag: "Courts & tribunals",
    photo: p.gallery[2],
    line: "Commercial disputes before the High Courts, NCLT and arbitral tribunals.",
    lead: "We represent clients in commercial disputes before the High Courts and the Supreme Court and in domestic and international arbitration, including interim relief and challenges to awards.",
    facts: [["Forums", "High Courts, Supreme Court, tribunals"], ["Urgent relief", "Same-day partner review"], ["Fees", "Quoted by stage"], ["Led by", "Anjali Deshmukh"]],
    faq: [["How quickly can you act?", "For injunctions and urgent filings, a partner can review your papers the same day."], ["Do you handle enforcement of awards?", "Yes."]],
  },
  {
    slug: "real-estate",
    name: "Real estate",
    tag: "Title to transfer",
    photo: p.gallery[4],
    line: "Title diligence, RERA compliance, development agreements and conveyancing.",
    lead: "We investigate title, draft and negotiate development and sale agreements, advise developers on RERA compliance and handle registration and conveyancing.",
    facts: [["Work", "Title, RERA, development agreements"], ["Clients", "Buyers, developers, landowners"], ["Fees", "Fixed for most transactions"], ["Led by", "Kabir Rao"]],
    faq: [["How long does a title search take?", "Usually two to three weeks, depending on records."], ["Do you handle redevelopment?", "Yes, for societies and developers."]],
  },
  {
    slug: "banking-insolvency",
    name: "Banking & insolvency",
    tag: "IBC & recovery",
    photo: p.hero,
    line: "Insolvency proceedings, recoveries and debt restructuring.",
    lead: "We act for creditors, resolution applicants and companies in insolvency proceedings before the NCLT, in recovery actions and in out-of-court restructurings.",
    facts: [["Forum", "NCLT and NCLAT"], ["Clients", "Lenders, applicants, companies"], ["Work", "Insolvency, recovery, restructuring"], ["Fees", "Quoted by stage"]],
    faq: [["Do you act for resolution applicants?", "Yes, through the full process."], ["Can you advise a company in distress?", "Yes, including restructuring options."]],
  },
  {
    slug: "employment",
    name: "Employment",
    tag: "Policies to disputes",
    photo: p.gallery[0],
    line: "Policies, POSH compliance, terminations and labour-court work.",
    lead: "We draft employment contracts and policies, advise on POSH compliance and senior terminations, and represent employers before labour courts and tribunals.",
    facts: [["Work", "Contracts, policies, disputes"], ["POSH", "Policies and committee advice"], ["Forums", "Labour courts and tribunals"], ["Fees", "Fixed or hourly"]],
    faq: [["Do you sit on internal committees?", "We advise committees; external member roles depend on conflicts."], ["Can you review our HR policies?", "Yes, for a fixed fee."]],
  },
  {
    slug: "private-client",
    name: "Private client",
    tag: "Families & succession",
    photo: p.s.legal,
    line: "Wills, trusts, succession and family settlements.",
    lead: "We help families plan succession and resolve disputes privately: wills and trusts, family settlements, probate and the transfer of family businesses.",
    facts: [["Work", "Wills, trusts, settlements"], ["Includes", "Probate and succession"], ["Approach", "Private resolution first"], ["Fees", "Fixed for wills and trusts"]],
    faq: [["Do I need a lawyer to make a will?", "Not by law, but advice helps avoid later disputes."], ["Can you mediate family disputes?", "We help negotiate settlements and can work with mediators."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Fees": [["How are your fees structured?", "Advisory work is billed hourly or as a fixed fee agreed in writing. Litigation is quoted by stage, so there are no open-ended bills."]],
  "Consultations": [["Is my first consultation confidential?", "Yes. Privilege applies from the first conversation, whether or not you go on to instruct us."], ["How quickly can you act on an urgent matter?", "For injunctions and urgent filings, a partner can review your papers the same day."]],
  "Courts": [["Which courts do you appear before?", "The Supreme Court, the Delhi and Bombay High Courts, NCLT benches and commercial arbitration tribunals."]],
};
