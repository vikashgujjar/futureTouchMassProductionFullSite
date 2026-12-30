import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, onboarding, p, pricing, services, sla, to, type Service } from "./data";

/* FleetLease Corporate, the website: corporate car leasing with written service levels, BKC Mumbai.
   Cool white and navy with a royal-blue accent, IBM Plex Sans throughout, a B2B services layout:
   indicative pricing, an SLA table, onboarding timeline and a proposal request form. */

const k = realSite({
  to, info, links,
  name: "FleetLease",
  sub: "Corporate car leasing",
  cta: "Request a proposal",
  head: "font-plex-sans",
  colors: { ac: "#0a3d91", acDark: "#082f70", ink: "#0b1b33", bg: "#f5f8fb", soft: "#e6eef7", dark: "#0b1b33" },
  radius: "8px",
  button: "6px",
  header: "bar",
  top: "Fleets from 5 to 5,000 vehicles · Priced proposal within 3 business days",
  whatsapp: false,
  about: "Corporate car leasing: vehicles, insurance, maintenance and replacement cars bundled into one fixed monthly rental, with service levels in writing.",
  where: "Head office in Bandra Kurla Complex, Mumbai. Service hubs in major cities.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "size", label: "Fleet size", type: "select" as const, options: ["5–20", "21–100", "101–500", "500+"], half: true },
  { name: "need", label: "Interested in", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset, half: true },
  { name: "cities", label: "Cities", type: "text" as const, half: true },
  { name: "notes", label: "Anything else (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Request a formal proposal"
    sub="A fleet consultant contacts you within one business day and sends a priced proposal within three."
    fields={fields(preset)}
    submit="Submit request"
    success="Request received. A consultant will contact you within one business day."
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">One invoice includes</p><div className="mt-3"><k.Ticks items={["Vehicle rental", "Insurance", "Maintenance & tyres", "Replacement cars", "Telematics"]} /></div></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title="Indicative monthly rental" items={pricing.map(([n, d, pr]) => [n, d, pr])} note="Per vehicle per month, ex-GST. Your proposal reflects credit terms, lease length, kilometres and exact specifications." />;
const slaTable = <k.Table head={["Commitment", "Essential", "Business", "Enterprise"]} rows={sla.map(([a, b, c, d]) => [<b key="a" className="font-semibold">{a}</b>, b, c, d])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Corporate leasing · 5 to 5,000 vehicles"
        title="One monthly invoice for your whole company fleet."
        text="Vehicles, insurance, maintenance and replacement cars bundled into a fixed rental, with service levels in the contract and penalties credited if we miss them."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Request a proposal</k.Btn><k.Btn href={to.services} kind="outline">See pricing</k.Btn></>}
        note="Priced proposal within 3 business days"
      />
      <k.Section tone="white">
        <k.H2 more={["Solutions & pricing", to.services]}>Solutions</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div>
      </k.Section>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {priceList}
          <div><k.H3>Service levels, in writing</k.H3><div className="mt-4">{slaTable}</div><p className="mt-3 text-sm opacity-60">Penalties are credited automatically if missed.</p></div>
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>From first call to keys</k.H2>
        <div className="mt-8"><k.Steps items={onboarding} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 center>From our clients</k.H2>
        <div className="mt-10"><k.Reviews items={[["FleetLease took 140 cars off our balance sheet and our breakdown complaints dropped to almost zero.", "Rakesh Menon, Head of Admin, a Pune IT services firm"], ["One invoice instead of forty vendor bills. Our finance team noticed in the first month.", "CFO, a Mumbai logistics company"], ["Replacement SUVs reached our plant within hours, every time.", "Plant head, a Gujarat manufacturer"]]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About FleetLease" crumb={[["About us"]]} photo={p.gallery[2]} />
      <k.Section>
        <k.Split photo={p.s.chauffeur}>
          <k.H2>Company cars, without the admin</k.H2>
          <k.Prose className="mt-5">
            <p>FleetLease leases cars to companies of every size, from five vehicles to five thousand. We take the vehicles off your balance sheet, bundle everything they need into one fixed monthly rental and commit to service levels in writing.</p>
            <p>Every client has one point of contact. Fleets of 50 or more get a dedicated account manager, monthly reports and quarterly reviews.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["5", "Minimum fleet"], ["1", "Invoice a month"], ["3 days", "Priced proposal"], ["≤ 45 min", "Metro breakdown response, Enterprise"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Talk to our team</k.H2>
        <div className="mt-10"><k.Team items={[{ name: "Vivek Iyer", role: "Head of fleet consulting", photo: p.team[0] }, { name: "Nandini Rao", role: "Client account manager", photo: p.team[2] }]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Solutions & pricing" crumb={[["Solutions & pricing"]]} photo={p.s.luxury}><p className="mt-4 max-w-xl text-lg text-white/85">Leadership cars, employee schemes, pool fleets and the management behind them.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {priceList}
          <div><k.H3>Service levels by plan</k.H3><div className="mt-4">{slaTable}</div></div>
        </div>
      </k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Solutions & pricing", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Request a proposal" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Summary</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>Service levels</k.H3><div className="mt-4">{slaTable}</div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`fl-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other solutions</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note="Office hours Monday to Friday, 9:30 am – 6:30 pm. Clients' breakdown desk runs 24 × 7." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Procurement FAQ" crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
