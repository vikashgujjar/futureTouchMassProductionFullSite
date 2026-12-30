import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, fleet, info, links, p, rates, services, standards, to, type Service } from "./data";

/* Elite Chauffeurs, the website: chauffeur-driven cars in New Delhi and NCR.
   Ivory and black with an antique-gold accent, Cormorant Garamond headings, a centred classic layout:
   services, indicative rates, the fleet, four standards and a concierge request form. */

const k = realSite({
  to, info, links,
  name: "Elite Chauffeurs",
  sub: "Chauffeur-driven · New Delhi & NCR",
  cta: "Request a chauffeur",
  head: "font-cormorant",
  colors: { ac: "#9a7a3a", acDark: "#7d6230", ink: "#1b1b1b", bg: "#faf8f4", soft: "#efe9dd", dark: "#1b1b1b" },
  radius: "2px",
  button: "2px",
  header: "center",
  top: "24 hours · +91 11 4100 9900 · A duty manager confirms within 15 minutes",
  whatsapp: true,
  about: "Chauffeur-driven cars for airport transfers, corporate days, weddings and events in New Delhi and NCR.",
  where: "Office on Lodhi Road, New Delhi. Cars come to you anywhere in Delhi NCR.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Service", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset, half: true },
  { name: "car", label: "Car", type: "select" as const, options: [...fleet.map(([n]) => n), "No preference"], defaultValue: "No preference", half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "time", label: "Pickup time", type: "time" as const, half: true },
  { name: "notes", label: "Pickup address, flight number or notes", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Request a chauffeur"
    sub="A duty manager confirms every request personally within 15 minutes, day or night."
    fields={fields(preset)}
    submit="Send request"
    success="With pleasure. Your duty manager will call to confirm shortly."
    side={<div className="mt-6 rounded-[2px] bg-white p-5"><p className="font-semibold">Rates include</p><p className="mt-1 opacity-75">The chauffeur, fuel and taxes. Tolls and parking are billed at cost.</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const rateList = <k.PriceList title="Indicative rates" items={rates.map(([n, d, pr]) => [n, d, pr])} note="Executive saloon. Including chauffeur, fuel and taxes. Tolls and parking billed at cost." />;
const fleetList = <k.PriceList title="The fleet" items={fleet.map(([n, d, pr]) => [n, d, pr])} note="Chauffeur, fuel and taxes included." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Chauffeur-driven · New Delhi & NCR"
        title="Arrive as though it were effortless."
        text="Airport transfers, corporate days, weddings and evenings out, with police-verified chauffeurs who arrive fifteen minutes early."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref} kind="light">Request a chauffeur</k.Btn><k.Btn href={k.tel} kind="ghost" external>Call 24 hours</k.Btn></>}
      />
      <k.Strip items={[["From ₹3,500", "Airport transfers"], ["15 minutes", "Early, every time"], ["11 years", "Average experience"], ["24 hours", "Duty manager"]]} />
      <k.Section>
        <k.H2 center more={["Services & rates", to.services]}>How we can help</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 4)} cols={4} /></div>
      </k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">{rateList}{fleetList}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 center>The Elite standard</k.H2>
        <div className="mt-10"><k.Steps items={standards} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center>From our clients</k.H2>
        <div className="mt-10"><k.Reviews items={[["Our chauffeur was waiting at arrivals at 2 am with a name card. Faultless.", "Nikhil, Gurugram"], ["Three cars for our wedding, all on time, all spotless.", "Aditi & Karan, New Delhi"], ["We use them for every investor visit. One invoice, no fuss.", "Head of Admin, a Gurugram tech firm"]]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About us" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[2]}>
          <k.H2>Trained to be noticed only when needed</k.H2>
          <k.Prose className="mt-5">
            <p>Elite Chauffeurs provides chauffeur-driven cars in New Delhi and NCR for travellers, companies and families. We keep our own fleet and employ our own chauffeurs, so the person who drives you is someone we know.</p>
            <p>Every chauffeur is police-verified, uniformed and multilingual, takes defensive-driving training every year and signs a confidentiality agreement.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["11 yrs", "Average behind the wheel"], ["15 min", "Early to every pickup"], ["15 min", "Confirmation by a duty manager"], ["24 hrs", "Every day"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our duty managers</k.H2>
        <div className="mt-10"><k.Team items={[{ name: "Sunita Kapoor", role: "Head of client services", photo: p.team[0] }, { name: "Rahul Bhatia", role: "Fleet & chauffeurs", photo: p.team[1] }, { name: "Tanya Sethi", role: "Weddings & events", photo: p.team[2] }]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & rates" crumb={[["Services & rates"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">Airport transfers, corporate days, weddings, hourly hire and outstation trips.</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{rateList}{fleetList}</div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & rates", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Request a chauffeur" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Details</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>Our four promises</k.H3><div className="mt-4"><k.Ticks items={standards.map(([a, b]) => `${a}: ${b}`)} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ec-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.interior} />
      <k.Section><k.ContactCards note="Bookings are taken 24 hours a day. A duty manager confirms within 15 minutes." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
