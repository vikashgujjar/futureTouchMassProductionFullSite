import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Keystone Realty Advisors, the website: a private property advisor in Mumbai. Warm ivory and bronze, Cormorant headings, a quiet luxury layout: selected residences with prices, advisory services, partners and a private viewing form. */

const k = realSite({
  to, info, links,
  name: "Keystone",
  sub: "Private property advisory · Since 2006",
  cta: "Arrange a viewing",
  head: "font-cormorant",
  colors: { ac: "#8a6a3b", acDark: "#6e542f", ink: "#1d1b18", bg: "#faf8f4", soft: "#efe9df", dark: "#1d1b18" },
  radius: "2px",
  button: "2px",
  header: "center",
  top: "Mumbai · Alibaug · Lonavala · Goa · Viewings by appointment only",
  whatsapp: false,
  about: "Private property advisory for buyers and sellers of exceptional residences in Mumbai, Alibaug, Lonavala and Goa, since 2006. One advisor, one client, one side of the table.",
  where: "Nepean Sea Road, Mumbai; residences in Mumbai, Alibaug, Lonavala and Goa.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "interest", label: "Interest", type: "select" as const, options: ["Buyer representation", "Discreet sales", "Portfolio advisory"], defaultValue: (["Buyer representation", "Discreet sales", "Portfolio advisory"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "budget", label: "Budget", type: "select" as const, options: ["₹10 – 20 Cr", "₹20 – 50 Cr", "₹50 Cr +"], half: true },
  { name: "location", label: "Location", type: "select" as const, options: ["Mumbai", "Alibaug", "Lonavala", "Goa", "Open"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Arrange a private viewing"}
    sub={"All enquiries are handled in confidence by a partner. Viewings are by appointment only."}
    fields={fields(preset)}
    submit={"Request appointment"}
    success={"Thank you. A partner will contact you personally within one business day."}
    side={<div className="mt-6 rounded-[2px] bg-white p-5"><p className="font-semibold">{"In confidence"}</p><p className="mt-1 opacity-75">{"We never share your details with sellers or other buyers without your permission."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Private property advisory · Since 2006"} title={"Homes that are rarely listed."} text={"We represent buyers and sellers of exceptional residences in Mumbai, Alibaug, Lonavala and Goa. Most change hands quietly, by introduction."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="light">{"Arrange a private viewing"}</k.Btn><k.Btn href={to.services} kind="ghost">{"Our services"}</k.Btn></>} />
      <k.Strip items={[["2006", "Advising since"], ["4", "Markets"], ["1 side", "We never act for both parties"], ["1 day", "A partner replies"]]} />
      <k.Section><div><k.H3>{"Selected residences"}</k.H3><div className="mt-4"><k.Table head={["Residence", "Location", "Size", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Villa Serein"}</b>, "Alibaug", "9,200 sq ft", "₹28 Cr"], [<b key="t1" className="font-semibold">{"The Glass House"}</b>, "Lonavala", "6,800 sq ft", "₹16.5 Cr"], [<b key="t2" className="font-semibold">{"Casa Azul"}</b>, "Assagao, Goa", "7,400 sq ft", "₹19 Cr"]]} /></div><p className="mt-3 text-sm opacity-60">{"Further details, plans and viewings on request."}</p></div></k.Section>
      <k.Section><k.H2 more={["Services", to.services]}>{"Services"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[4]}><k.H2>{"Advisory, not brokerage"}</k.H2><div className="mt-6"><k.Ticks items={["One advisor, one client, one side of the table", "Fees agreed up front, never split with the other party", "Off-market search by introduction", "Title checks and negotiation handled with your lawyers", "Every enquiry handled in confidence by a partner"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Your advisors"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Raghav Malhotra", role: "Founding Partner", photo: p.team[0] }, { name: "Karan Shetty", role: "Partner, Goa & Alibaug", photo: p.team[1] }, { name: "Imran Kazi", role: "Partner, NRI Desk", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How we work"}</k.H2><div className="mt-10"><k.Steps items={[["Conversation", "A private meeting with a partner about what you want."], ["Search", "Listed and off-market homes, shortlisted for you."], ["Viewings", "Accompanied, by appointment only."], ["Close", "Diligence and negotiation, with your lawyers."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["They showed us four houses, not forty. We bought the third.", "Buyer, Alibaug"], ["Our home sold without a single public listing.", "Seller, South Mumbai"], ["Imran handled everything while we were in London.", "NRI buyer, Goa"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Keystone"} crumb={[["About us"]]} photo={p.gallery[3]} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>{"The best homes change hands quietly"}</k.H2>
          <k.Prose className="mt-5"><p>{"Keystone Realty Advisors was founded in Mumbai in 2006 by Raghav Malhotra. We advise families, family offices and NRIs buying and selling exceptional residences in Mumbai, Alibaug, Lonavala and Goa."}</p><p>{"We act for one side only, agree our fees in writing before we start and never split them with the other party. Most of the homes we handle are sold privately, by introduction, and every enquiry is looked after by a partner."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["2006", "Founded"], ["3", "Partners"], ["4", "Markets"], ["1 side", "Of every transaction"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Your advisors"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Raghav Malhotra", role: "Founding Partner", photo: p.team[0] }, { name: "Karan Shetty", role: "Partner, Goa & Alibaug", photo: p.team[1] }, { name: "Imran Kazi", role: "Partner, NRI Desk", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services"} crumb={[["Services"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Buyer representation, discreet sales and portfolio advisory."}</p></k.Banner>
      <k.Section><div><k.H3>{"Selected residences"}</k.H3><div className="mt-4"><k.Table head={["Residence", "Location", "Size", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Villa Serein"}</b>, "Alibaug", "9,200 sq ft", "₹28 Cr"], [<b key="t1" className="font-semibold">{"The Glass House"}</b>, "Lonavala", "6,800 sq ft", "₹16.5 Cr"], [<b key="t2" className="font-semibold">{"Casa Azul"}</b>, "Assagao, Goa", "7,400 sq ft", "₹19 Cr"]]} /></div><p className="mt-3 text-sm opacity-60">{"Further details, plans and viewings on request."}</p></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Arrange a viewing"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How we work"}</k.H3><div className="mt-4"><k.Steps items={[["Conversation", "A private meeting with a partner about what you want."], ["Search", "Listed and off-market homes, shortlisted for you."], ["Viewings", "Accompanied, by appointment only."], ["Close", "Diligence and negotiation, with your lawyers."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`kr-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"Registration"}</p><p className="mt-1 opacity-80">{"Keystone Realty Advisors LLP is a MahaRERA-registered real estate agent. Our registration number is available on request. Prices are indicative and subject to change."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note={"The office is open Monday to Saturday, 10 am – 7 pm. Viewings are by appointment only."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
