import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, offices, p, phases, projects, safety, sectors, services, stats, team, to, type Service } from "./data";

/* PipeLine Masters, the website: an MEP contractor for hospitals, hotels and towers. Corporate navy and white,
   Epilogue + JetBrains Mono for figures, project and capability tables. */

const k = realSite({
  to, info, links,
  name: "PipeLine Masters",
  sub: "MEP contractors · Since 1996",
  cta: "Request a proposal",
  head: "font-epilogue font-bold",
  colors: { ac: "#0f4c81", acDark: "#0b3a63", ink: "#14202c", bg: "#f7f8fa", soft: "#e9edf2", dark: "#0d1824" },
  radius: "4px",
  button: "4px",
  header: "bar",
  top: "Head office Mon – Sat, 9:30 am – 6:30 pm · Pune · Bengaluru · Hyderabad · Delhi NCR",
  about: "Mechanical, electrical, plumbing and fire contractors for hospitals, hotels, offices, plants and high-rise residential towers.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, required: true, half: true },
  { name: "email", label: "Work email", type: "email" as const, required: true, half: true },
  { name: "service", label: "Package", type: "select" as const, options: [...services.map((s) => s.name), "Full MEP package"], defaultValue: preset ?? "Full MEP package", half: true },
  { name: "sector", label: "Sector", type: "select" as const, options: [...sectors.map(([s]) => s), "Residential high-rise", "Other"], half: true },
  { name: "notes", label: "Project location, built-up area and target dates", type: "textarea" as const, rows: 4 },
];
const book = (preset?: string) => (
  <k.Book
    title="Request a proposal"
    sub="Send a brief or drawings. Our tendering team replies with a budgetary proposal within 5 working days."
    fields={fields(preset)}
    submit="Send enquiry"
    success="Thank you. Our tendering team will be in touch within 5 working days."
  />
);
const people = team.map((t) => ({ name: t.n, role: <>{t.r}<br /><span className="opacity-70">{t.q} · {t.y}</span></> }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: s.layer, title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const projectTable = <k.Table head={["Project", "Sector", "City", "MEP value", "Completed"]} rows={projects.map((r) => [...r])} min="min-w-[680px]" />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Mechanical, electrical, plumbing & fire"
        title="MEP contractors for buildings that can't stop working."
        text="Hospitals, hotels, IT parks, plants and high-rise towers across 14 states. Design-build or execution to your consultant's design, with witnessed commissioning."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Request a proposal</k.Btn><k.Btn href={to.services} kind="light">Our capabilities</k.Btn></>}
      />
      <k.Section tone="white"><k.Facts items={stats} /></k.Section>
      <k.Section>
        <k.H2 sub="Single packages or the complete MEP scope." more={["All capabilities", to.services]}>What we deliver</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="MEP packages from about ₹5 Cr to over ₹60 Cr.">Recent projects</k.H2>
        <div className="mt-8">{projectTable}</div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Sectors</k.H2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{sectors.map(([h, x]) => <div key={h} className="border-t-2 border-[#0f4c81] pt-4"><p className="font-semibold">{h}</p><p className="mt-1 text-sm opacity-70">{x}</p></div>)}</div>
      </k.Section>
      <k.Section tone="dark">
        <k.H2 light sub="Every worker inducted for 48 hours and insured.">Safety on our sites</k.H2>
        <div className="mt-8"><k.Facts light items={safety} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About PipeLine Masters" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>Thirty years of building services</k.H2>
          <k.Prose className="mt-5">
            <p>PipeLine Masters began as a plumbing contractor in Mumbai and grew into a full MEP company with a skilled workforce of over a thousand and regional offices in four cities.</p>
            <p>We take design-build packages or execute to a consultant&apos;s design, prefabricate risers and pump rooms off-site, and stay on with a defects-liability team for 12 months after handover.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>How a project runs</k.H2>
        <div className="mt-8"><k.Table head={["Phase", "What happens", "Typical share of programme"]} rows={phases.map(([a, b, , w]) => [a, b, `${w}%`])} min="min-w-[600px]" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Leadership</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      <k.Section><k.Facts items={stats} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Capabilities" crumb={[["Services & prices"]]} photo={p.s.pipes}><p className="mt-4 max-w-xl text-lg text-white/85">Each package is priced on drawings. Contracts follow the payment terms in the agreed work order.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white"><k.H2>Recent projects</k.H2><div className="mt-8">{projectTable}</div></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Pricing" price="On drawings" lines={["Budgetary proposal in 5 working days", "Design-build or execution only"]} button="Request a proposal" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.H3>Scope</k.H3><div className="mt-4"><k.Ticks cols items={s.scope} /></div></div>
        <div className="mt-12"><k.H3>Standards & testing</k.H3><div className="mt-4"><k.Table head={["Item", "Our practice"]} rows={s.standards.map(([a, b]) => [a, b])} min="min-w-0" /></div></div>
        <div className="mt-12"><k.H3>Delivery</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`pm-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other capabilities</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.wiring} />
      <k.Section>
        <k.ContactCards note="Tender documents and drawings can be sent to our tendering email. Site visits are arranged through the project team." />
        <dl className="mt-10 grid gap-6 sm:grid-cols-2">{offices.map(([a, b]) => <div key={a} className="rounded-[4px] bg-white p-5"><dt className="text-sm opacity-60">{a}</dt><dd className="mt-1 font-semibold">{b}</dd></div>)}</dl>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[3]} />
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
