import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, notes, p, projects, reviews, services, team, to, type Service } from "./data";

/* Volt & Wire Electricals, the website: an electrical contractor in HSR Layout. Navy and amber, Space Grotesk +
   JetBrains Mono for job numbers, square-ish corners, project tables. */

const k = realSite({
  to, info, links,
  name: "Volt & Wire",
  sub: "Electrical contractors · Bengaluru",
  cta: "Book a site survey",
  head: "font-space-grotesk font-semibold",
  colors: { ac: "#e8a800", acDark: "#c48e00", ink: "#121a2b", bg: "#f7f7f5", soft: "#eceae3", dark: "#121a2b", onAc: "#121a2b" },
  radius: "4px",
  button: "4px",
  header: "dark",
  top: "Mon – Sat, 9 am – 7 pm · 24-hour breakdown line for contract clients",
  about: "Licensed electrical contractor in HSR Layout since 2007. Every job has a drawing before and a test report after.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Type of work", type: "select" as const, options: [...services.map((s) => s.name), "Repair or something else"], defaultValue: preset ?? services[0].name, half: true },
  { name: "property", label: "Property", type: "select" as const, options: ["Apartment", "Independent house / villa", "Office", "Restaurant or shop", "School or institution", "Other"], half: true },
  { name: "location", label: "Area / locality", type: "text" as const, half: true },
  { name: "date", label: "Preferred survey date", type: "date" as const, half: true },
  { name: "notes", label: "Tell us about the job (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a site survey"
    sub="An engineer calls within 4 working hours to fix a time. Project surveys are free; for single repairs and audits the visit fee is adjusted against the work."
    fields={fields(preset)}
    submit="Request survey"
    success="Thank you. An engineer will call you within 4 working hours."
  />
);
const people = team.map((t, i) => ({ name: t.n, role: <>{t.r}<br /><span className="opacity-70">{t.y}</span></>, photo: p.team[i] }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: s.code, title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b></span> }));
const process: [string, string][] = [
  ["Survey", "Load measured, existing installation photographed and charted."],
  ["Drawing & quote", "Single-line diagram and layout drawing, approved by you before any work. Quote within three working days."],
  ["Installation", "A licensed supervisor on site every working day; each stage inspected and signed off."],
  ["Testing & handover", "Insulation, earth and RCD tests recorded and handed over with as-built drawings."],
];
const projectTable = <k.Table head={["Job no.", "Project", "Location", "Load", "Duration"]} rows={projects.map((r) => r.map((c, i) => i === 0 ? <span key={i} className="font-jetbrains text-sm">{c}</span> : c))} min="min-w-[640px]" />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Electrical contractors in Bengaluru since 2007"
        title="Wiring, boards and lighting, drawn and tested."
        text="Volt & Wire designs and installs electrical work for homes, offices, restaurants and schools. You get a drawing before we start and a written test report when we hand over."
        photo={p.hero}
        photo2={p.s.panel}
        actions={<><k.Btn href={k.ctaHref}>Book a site survey</k.Btn><k.Btn href={k.tel} kind="outline">Call {info.phone}</k.Btn></>}
        note={<><span>Licensed contractor</span><span>ISI-marked FRLS copper</span><span>5-year workmanship warranty</span></>}
      />
      <k.Section>
        <k.H2 sub="Starting prices. Your quotation follows the survey and the drawing." more={["All services", to.services]}>What we do</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Every job follows the same four stages.">How a project runs</k.H2>
        <div className="mt-8"><k.Steps items={process} /></div>
      </k.Section>
      <k.Section>
        <k.H2 sub="A few recent jobs across the city.">Recent projects</k.H2>
        <div className="mt-8">{projectTable}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.about} flip>
          <k.H2>Standards we work to</k.H2>
          <div className="mt-6"><k.Ticks items={notes} /></div>
        </k.Split>
      </k.Section>
      <k.Section>
        <k.H2 center>What clients say</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.a])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Volt & Wire" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>A drawing before, a test report after</k.H2>
          <k.Prose className="mt-5">
            <p>R. Venkatesh started Volt & Wire in 2007 after a decade as a site engineer, tired of handing clients installations nobody had drawn.</p>
            <p>Every job since has followed the same rule: a single-line diagram approved before work, a licensed supervisor on site, and insulation, earth and RCD readings handed over in writing.</p>
            <p>Today we work on homes, offices, restaurants and schools across Bengaluru, from a single distribution board to a 500 kW fit-out.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["2007", "Founded in Bengaluru"], ["500 kW", "Largest fit-outs we take on"], ["5 years", "Workmanship warranty"], ["24 h", "Breakdown line for contracts"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Who you&apos;ll work with</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      <k.Section><k.H2>Recent projects</k.H2><div className="mt-8">{projectTable}</div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.wiring}><p className="mt-4 max-w-xl text-lg text-white/85">What we install, to what standard, and what you receive at handover.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Starting prices" items={services.map((s) => [s.name, s.line, s.from])} note="Prices exclude GST. The final price is fixed in your quotation after the survey." />
          <div>
            <k.H3>Payment stages for projects</k.H3>
            <div className="mt-4"><k.Table head={["Stage", "Share"]} rows={[["Advance for materials", "40%"], ["At rough-in inspection", "40%"], ["On handover, with test report", "20%"]]} min="min-w-0" /></div>
          </div>
        </div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={["Plus GST", "Free survey for projects", "5-year workmanship warranty"]} button="Book a survey" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.H3>Specification</k.H3><div className="mt-4"><k.Table head={["Item", "What we use"]} rows={s.spec.map(([a, b]) => [a, b])} min="min-w-0" /></div></div>
        <div className="mt-12"><k.H3>How we do it</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>What you receive at handover</k.H3><div className="mt-4"><k.Ticks cols items={s.deliver} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`vw-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note="Our office and stores are in HSR Layout Sector 6. Surveys are by appointment. The breakdown line runs 24 hours for maintenance-contract clients." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.panel} />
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
