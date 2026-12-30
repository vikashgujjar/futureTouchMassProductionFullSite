import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Verma Tax Advisory, the website: a chartered accountancy practice in Jaipur. Pale blue and navy, Zilla Slab headings, a practical layout: fixed fees, a compliance calendar, documents to bring, the CAs and an appointment form, with no testimonials. */

const k = realSite({
  to, info, links,
  name: "Verma Tax Advisory",
  sub: "Chartered Accountants · Jaipur",
  cta: "Book a CA",
  head: "font-zilla",
  colors: { ac: "#1d4e89", acDark: "#163c6a", ink: "#14202e", bg: "#f6f8fb", soft: "#e4ebf4", dark: "#14202e" },
  radius: "6px",
  button: "6px",
  header: "bar",
  top: "Fixed fees, quoted before we start · WhatsApp reminders 7 days before every due date · C-Scheme, Jaipur",
  whatsapp: true,
  about: "A chartered accountancy practice in C-Scheme, Jaipur: income tax returns for salaried people and NRIs, GST and TDS for small businesses, tax notices and tax planning, for fixed fees.",
  where: "C-Scheme, Jaipur; consultations in person or by video.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "I need help with", type: "select" as const, options: ["Salaried & NRI returns", "Business & GST", "TDS compliance", "Notices & scrutiny", "Tax planning"], defaultValue: (["Salaried & NRI returns", "Business & GST", "TDS compliance", "Notices & scrutiny", "Tax planning"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "mode", label: "Meeting", type: "select" as const, options: ["Office visit", "Video call"], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Speak to a chartered accountant"}
    sub={"In person at C-Scheme, Jaipur, or by video call. 30 minutes, ₹750, adjusted against your filing fee."}
    fields={fields(preset)}
    submit={"Request appointment"}
    success={"Appointment requested. We'll confirm a slot by SMS within a few working hours."}
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">{"Bring your documents"}</p><p className="mt-1 opacity-75">{"Form 16, bank interest certificates and investment proofs make the first meeting quicker."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Services & fees"} items={[["Salaried & NRI returns", "ITR-1 to ITR-3, capital gains, foreign assets and DTAA relief", "from ₹1,499"], ["Business & GST", "GST registration and returns, e-invoicing and reconciliations", "from ₹2,500 / month"], ["TDS compliance", "Quarterly returns, Form 16/16A and lower-deduction certificates", "from ₹1,800 / quarter"], ["Notices & scrutiny", "Replies to income tax and GST notices, and first appeals", "On review"], ["Tax planning", "Salary structuring, capital gains and HUF planning", "₹3,500 / session"]]} note={"Fixed fees, quoted before we start. GST extra."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Chartered Accountants · C-Scheme, Jaipur"} title={"Income tax, GST and TDS, filed on time every year."} text={"Fixed-fee returns and compliance for salaried professionals, NRIs and small businesses, with a CA you can actually meet."} photo={p.hero} photo2={p.gallery[0]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a CA"}</k.Btn><k.Btn href={to.services} kind="outline">{"Fees"}</k.Btn></>} note={"Consultation ₹750, adjusted against your filing fee"} />
      <k.Strip items={[["From ₹1,499", "Income tax return"], ["From ₹2,500", "GST a month"], ["7 days", "WhatsApp reminder before each due date"], ["26 years", "In practice"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><div><k.H3>{"Compliance calendar"}</k.H3><div className="mt-4"><k.Table head={["Due date", "What's due"]} rows={[[<b key="t0" className="font-semibold">{"15 Jun"}</b>, "Advance tax, 1st instalment (15%)"], [<b key="t1" className="font-semibold">{"31 Jul"}</b>, "ITR for individuals (non-audit)"], [<b key="t2" className="font-semibold">{"15 Sep"}</b>, "Advance tax, 2nd instalment (45%)"], [<b key="t3" className="font-semibold">{"30 Sep"}</b>, "Tax audit report"], [<b key="t4" className="font-semibold">{"31 Oct"}</b>, "ITR for audited businesses"], [<b key="t5" className="font-semibold">{"15 Dec"}</b>, "Advance tax, 3rd instalment (75%)"], [<b key="t6" className="font-semibold">{"31 Dec"}</b>, "GSTR-9 annual return"], [<b key="t7" className="font-semibold">{"15 Mar"}</b>, "Advance tax, final instalment"], [<b key="t8" className="font-semibold">{"31 Mar"}</b>, "Last date for 80C investments"]]} /></div><p className="mt-3 text-sm opacity-60">{"Statutory dates, which the government sometimes extends. GSTR-1 (11th) and GSTR-3B (20th) are due monthly for monthly filers."}</p></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[4]}><k.H2>{"What to bring for your return"}</k.H2><div className="mt-6"><k.Ticks items={["Form 16 from each employer", "Bank interest certificates", "Rent receipts, if you claim HRA", "Capital gains statements from your broker or fund house", "Proofs for 80C, 80D and home-loan interest"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Your chartered accountants"}</k.H2><div className="mt-10"><k.Team items={[{ name: "CA Rajesh Verma", role: "Founder · FCA, 26 years in practice", photo: p.team[0] }, { name: "CA Neha Verma", role: "Partner · DISA, GST lead", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How it works"}</k.H2><div className="mt-10"><k.Steps items={[["Book", "Choose an office visit or a video call."], ["Consult", "30 minutes with a CA, ₹750, adjusted against your fee."], ["Documents", "Share them on WhatsApp or email; we tell you what's missing."], ["File", "We file, share the acknowledgement and remind you next year."]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the practice"} crumb={[["About us"]]} photo={p.gallery[2]} />
      <k.Section>
        <k.Split photo={p.s.office}>
          <k.H2>{"A family practice in C-Scheme"}</k.H2>
          <k.Prose className="mt-5"><p>{"Verma Tax Advisory was founded by CA Rajesh Verma, a Fellow of the Institute of Chartered Accountants of India with 26 years in practice. CA Neha Verma, who holds the DISA qualification, leads our GST and systems work."}</p><p>{"We file returns for salaried professionals, NRIs and small businesses across Rajasthan. Our fees are fixed and quoted before we start, and every client gets a WhatsApp reminder seven days before each due date."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["26 years", "In practice"], ["2", "Chartered accountants"], ["Fixed", "Fees, quoted first"], ["7 days", "Reminder before each due date"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Your chartered accountants"}</k.H2><div className="mt-10"><k.Team items={[{ name: "CA Rajesh Verma", role: "Founder · FCA, 26 years in practice", photo: p.team[0] }, { name: "CA Neha Verma", role: "Partner · DISA, GST lead", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & fees"} crumb={[["Services & fees"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Income tax returns, GST, TDS, tax notices and tax planning."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Compliance calendar"}</k.H3><div className="mt-4"><k.Table head={["Due date", "What's due"]} rows={[[<b key="t0" className="font-semibold">{"15 Jun"}</b>, "Advance tax, 1st instalment (15%)"], [<b key="t1" className="font-semibold">{"31 Jul"}</b>, "ITR for individuals (non-audit)"], [<b key="t2" className="font-semibold">{"15 Sep"}</b>, "Advance tax, 2nd instalment (45%)"], [<b key="t3" className="font-semibold">{"30 Sep"}</b>, "Tax audit report"], [<b key="t4" className="font-semibold">{"31 Oct"}</b>, "ITR for audited businesses"], [<b key="t5" className="font-semibold">{"15 Dec"}</b>, "Advance tax, 3rd instalment (75%)"], [<b key="t6" className="font-semibold">{"31 Dec"}</b>, "GSTR-9 annual return"], [<b key="t7" className="font-semibold">{"15 Mar"}</b>, "Advance tax, final instalment"], [<b key="t8" className="font-semibold">{"31 Mar"}</b>, "Last date for 80C investments"]]} /></div><p className="mt-3 text-sm opacity-60">{"Statutory dates, which the government sometimes extends. GSTR-1 (11th) and GSTR-3B (20th) are due monthly for monthly filers."}</p></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a CA"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"What to bring for your return"}</k.H3><div className="mt-4"><k.Ticks items={["Form 16 from each employer", "Bank interest certificates", "Rent receipts, if you claim HRA", "Capital gains statements from your broker or fund house", "Proofs for 80C, 80D and home-loan interest"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`vt-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.office} />
      <k.Section><k.ContactCards note={"The office is open Monday to Saturday, 10 am – 7 pm, and also on Sunday mornings in June and July."} /></k.Section>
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
