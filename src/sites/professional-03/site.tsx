import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Ledger & Co., the website: a chartered accountancy firm in Pune. Cream and forest green, Lora headings, a practical layout: services, fixed monthly plans, filing dates, the team and a call booking form, with no testimonials. */

const k = realSite({
  to, info, links,
  name: "Ledger & Co.",
  sub: "Chartered accountants · Pune",
  cta: "Book a free call",
  head: "font-lora",
  colors: { ac: "#1f4d3b", acDark: "#183c2e", ink: "#16211c", bg: "#f7f4ec", soft: "#e9e4d6", dark: "#16211c" },
  radius: "10px",
  button: "999px",
  header: "bar",
  top: "Fixed monthly fees, GST extra · Bills booked within 2 working days · Free 30-minute call",
  whatsapp: true,
  about: "A chartered accountancy firm in Pune for founders and family businesses: bookkeeping, GST and TDS, income tax and virtual CFO support, for a fixed monthly fee.",
  where: "Koregaon Park, Pune; we work with clients across India by video.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Business name", type: "text" as const, half: true },
  { name: "service", label: "Help with", type: "select" as const, options: ["Bookkeeping", "GST & TDS", "Income tax", "Virtual CFO"], defaultValue: (["Bookkeeping", "GST & TDS", "Income tax", "Virtual CFO"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "turnover", label: "Annual turnover", type: "select" as const, options: ["Under ₹50 L", "₹50 L – ₹2 Cr", "₹2 – 10 Cr", "Above ₹10 Cr"], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a free 30-minute call"}
    sub={"We'll review your current books and compliance and tell you honestly which plan you need, if any."}
    fields={fields(preset)}
    submit={"Book my call"}
    success={"You're booked. A calendar invite with a video link is on its way."}
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">{"No obligation"}</p><p className="mt-1 opacity-75">{"The call is free, and we'll tell you if you don't need us."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Fixed monthly plans"} items={[["Starter", "Freelancers and sole proprietors: bookkeeping up to 80 entries, GST returns, annual ITR", "₹4,500 / month"], ["Growth", "Startups and SMEs up to ₹10 crore: bookkeeping, GST, TDS and PF, monthly MIS, payroll up to 25", "₹12,000 / month"], ["Virtual CFO", "Funded and scaling companies: everything in Growth, board pack, forecasting, investor and audit liaison", "₹35,000 / month"]]} note={"No hourly billing. GST extra."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Chartered accountants · Pune"} title={"Books that balance, and filings that are never late."} text={"Bookkeeping, GST, tax and a CFO's eye on your numbers for founders and family businesses, for a fixed monthly fee."} photo={p.hero} photo2={p.gallery[1]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a free call"}</k.Btn><k.Btn href={to.services} kind="outline">{"See plans"}</k.Btn></>} note={"Free 30-minute review of your current books"} />
      <k.Strip items={[["From ₹4,500", "A month"], ["Fixed", "Monthly fees"], ["2 days", "To book your bills"], ["30 min", "Free first call"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Services & fees", to.services]}>{"Services"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Dates we never miss"}</k.H3><div className="mt-4"><k.Table head={["Due date", "Filing"]} rows={[[<b key="t0" className="font-semibold">{"7th of every month"}</b>, "TDS payment"], [<b key="t1" className="font-semibold">{"11th of every month"}</b>, "GSTR-1 (monthly filers)"], [<b key="t2" className="font-semibold">{"15th of every month"}</b>, "PF and ESI payment"], [<b key="t3" className="font-semibold">{"20th of every month"}</b>, "GSTR-3B (monthly filers)"], [<b key="t4" className="font-semibold">{"15 Jun, 15 Sep, 15 Dec, 15 Mar"}</b>, "Advance tax instalments"]]} /></div><p className="mt-3 text-sm opacity-60">{"Statutory due dates, which the government sometimes extends. We remind you a week ahead of each one."}</p></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[4]}><k.H2>{"How we work"}</k.H2><div className="mt-6"><k.Ticks items={["We work in the accounting software you already use, or move you to cloud accounting", "Snap a bill or forward the email; we book it within two working days", "A dedicated accountant who knows your business", "Tax notices answered and represented", "Reminders a week before every filing date"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"The people behind your numbers"}</k.H2><div className="mt-10"><k.Team items={[{ name: "CA Nandini Iyer", role: "Founding partner · 18 years", photo: p.tall }, { name: "CA Rohan Bhat", role: "Partner, tax & advisory", photo: p.team[2] }, { name: "CA Sara Thomas", role: "Head of Virtual CFO", photo: p.team[0] }]} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"Getting started"}</k.H2><div className="mt-10"><k.Steps items={[["Free call", "We review your books and compliance and tell you honestly which plan you need, if any."], ["Onboarding", "We set up a dedicated inbox and access to your accounting software."], ["Monthly close", "Bills booked, bank reconciled and filings done every month."], ["Review", "A monthly report, and a quarterly meeting with a CA on Growth and above."]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Ledger & Co."} crumb={[["About us"]]} photo={p.s.office} />
      <k.Section>
        <k.Split photo={p.s.accounting}>
          <k.H2>{"A finance team for growing businesses"}</k.H2>
          <k.Prose className="mt-5"><p>{"Ledger & Co. is a chartered accountancy firm in Koregaon Park, Pune, founded by CA Nandini Iyer. We look after the books, compliance and tax of founders, startups and family businesses, and act as a part-time finance team for companies that aren't ready for a full-time CFO."}</p><p>{"Our fees are fixed and monthly, so there are no hourly bills or surprise invoices. Each client has a dedicated accountant, and partners review every return before it is filed."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["Fixed", "Monthly fees"], ["2 days", "Bills booked within"], ["Dedicated", "Accountant per client"], ["Partner", "Review of every return"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"The people behind your numbers"}</k.H2><div className="mt-10"><k.Team items={[{ name: "CA Nandini Iyer", role: "Founding partner · 18 years", photo: p.tall }, { name: "CA Rohan Bhat", role: "Partner, tax & advisory", photo: p.team[2] }, { name: "CA Sara Thomas", role: "Head of Virtual CFO", photo: p.team[0] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & fees"} crumb={[["Services & fees"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Bookkeeping, GST and TDS, income tax and virtual CFO."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Dates we never miss"}</k.H3><div className="mt-4"><k.Table head={["Due date", "Filing"]} rows={[[<b key="t0" className="font-semibold">{"7th of every month"}</b>, "TDS payment"], [<b key="t1" className="font-semibold">{"11th of every month"}</b>, "GSTR-1 (monthly filers)"], [<b key="t2" className="font-semibold">{"15th of every month"}</b>, "PF and ESI payment"], [<b key="t3" className="font-semibold">{"20th of every month"}</b>, "GSTR-3B (monthly filers)"], [<b key="t4" className="font-semibold">{"15 Jun, 15 Sep, 15 Dec, 15 Mar"}</b>, "Advance tax instalments"]]} /></div><p className="mt-3 text-sm opacity-60">{"Statutory due dates, which the government sometimes extends. We remind you a week ahead of each one."}</p></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a free call"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How we work"}</k.H3><div className="mt-4"><k.Ticks items={["We work in the accounting software you already use, or move you to cloud accounting", "Snap a bill or forward the email; we book it within two working days", "A dedicated accountant who knows your business", "Tax notices answered and represented", "Reminders a week before every filing date"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`lc-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.hero} />
      <k.Section><k.ContactCards note={"The office is open Monday to Saturday, 10 am – 7 pm. Most of our clients work with us by video."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[4]} />
      <k.Section narrow><k.FaqGroups groups={Object.entries(faq)} /></k.Section>
      {book()}
    </k.Page>
  );
}

const site: SiteModule = {
  pages: {
    home: Home, about: About, services: Services, service: ServiceDetail, contact: Contact, faq: FaqPage,
    privacy: () => <k.Legal current="privacy" title="Privacy policy" sections={privacyPolicy(info)} />,
    terms: () => <k.Legal current="terms" title="Terms & conditions" sections={termsAndConditions(info)} />,
  },
  services: services.map(({ slug, name }) => ({ slug, name })),
};
export default site;
