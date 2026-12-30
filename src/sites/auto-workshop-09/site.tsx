import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, plans, services, slas, team, to, type Service } from "./data";

/* FleetCare, the website: a commercial-fleet maintenance company in Turbhe, Navi Mumbai.
   Light grey, navy and orange with a dark header, Bebas Neue + Manrope, a B2B service-company layout. */

const k = realSite({
  to, info, links,
  name: "FleetCare",
  sub: "Fleet maintenance · Navi Mumbai",
  cta: "Book a free fleet audit",
  head: "font-bebas tracking-wide",
  colors: { ac: "#e4600f", acDark: "#bf4f0b", ink: "#13233a", bg: "#f5f6f8", soft: "#e8ecf2", dark: "#0f1c2e" },
  radius: "6px",
  button: "4px",
  header: "dark",
  top: "Breakdown desk 24 × 7 · Workshop bays Mon – Sat, 7 am – 11 pm · Fleets of 10 vehicles and up",
  about: "Maintenance, breakdown recovery, diagnostics and compliance for commercial fleets in Mumbai, Navi Mumbai and on the Pune and Nashik corridors.",
  where: "TTC Industrial Area, MIDC Turbhe. Bays for HCVs and buses.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "size", label: "Fleet size", type: "select" as const, options: ["10–49 vehicles", "50–249 vehicles", "250+ vehicles"], half: true },
  { name: "type", label: "Vehicle types", type: "text" as const, half: true },
  { name: "service", label: "Main interest", type: "select" as const, options: [...services.map((s) => s.name), "Full contract"], defaultValue: preset ?? "Full contract", half: true },
  { name: "notes", label: "Anything else? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a free fleet audit"
    sub="A fleet engineer inspects five of your vehicles and shares a cost-per-kilometre benchmark. Then we quote a contract per vehicle, per month."
    fields={fields(preset)}
    submit="Request an audit"
    success="Thanks. Our fleet accounts team will call you within one working day."
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">Vehicle broken down?</p><a href={k.tel} className="mt-1 block text-2xl font-bold text-[#e4600f]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Breakdown desk, 24 × 7, all year</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.sla}</b> <span className="opacity-60">{s.slaLabel}</span></span> }));
const planCards = (
  <div className="grid gap-6 md:grid-cols-3">
    {plans.map((pl) => (
      <div key={pl.n} className={`rounded-[6px] border bg-white p-7 ${pl.hot ? "border-[#e4600f] shadow-sm" : "border-[#13233a]/10"}`}>
        {pl.hot && <p className="mb-2 text-sm font-semibold text-[#e4600f]">Most chosen</p>}
        <h3 className="font-bebas text-3xl tracking-wide">{pl.n}</h3>
        <p className="mt-1 opacity-70">{pl.v}</p>
        <div className="mt-5"><k.Ticks items={pl.f} /></div>
      </div>
    ))}
  </div>
);
const slaTable = <k.Table head={["What we commit to", "Target"]} rows={slas.map(([a, t]) => [a, <b key="t" className="font-semibold">{t}</b>])} min="min-w-[420px]" />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Fleet maintenance · Mumbai & Navi Mumbai"
        title="Keep your trucks, vans and buses on the road."
        text="Preventive maintenance, 24/7 breakdown recovery, BS-VI diagnostics and compliance for commercial fleets of 10 vehicles and up, from our workshop in MIDC Turbhe."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a free fleet audit</k.Btn><k.Btn href={k.tel} kind="outline">Breakdown: {info.phone}</k.Btn></>}
        note={<><span>Breakdown desk 24 × 7</span><span>Bays open until 11 pm</span><span>No lock-in after 90 days</span></>}
      />
      <k.Strip items={[["≤ 90 min", "Breakdown response in the city"], ["≤ 8 hours", "Scheduled service turnaround"], ["Per vehicle, per month", "One clear contract price"]]} />
      <k.Section>
        <k.H2 sub="Everything a fleet needs, under one contract." more={["All services", to.services]}>Services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center sub="Priced per vehicle, per month, after a free audit.">Contract plans</k.H2>
        <div className="mt-10">{planCards}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.gallery[5]}>
          <k.H2>Service levels in your contract</k.H2>
          <k.Prose className="mt-4"><p>Every contract sets out the targets we work to, and your monthly report shows how we did against each one, vehicle by vehicle.</p></k.Prose>
          <div className="mt-6">{slaTable}</div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About FleetCare" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[2]}>
          <k.H2>A workshop built around uptime</k.H2>
          <k.Prose className="mt-5">
            <p>FleetCare looks after commercial vehicles only: cargo vans, trucks, school and staff buses, and cab fleets. Our workshop in MIDC Turbhe has bays for heavy vehicles, a parts store and a breakdown desk that never closes.</p>
            <p>Vasant Deshmukh, our head of workshops, has spent over thirty years on heavy vehicles. Fleet managers get a live job board, a monthly report and one advisor who knows their vehicles.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["24 × 7", "Breakdown desk"], ["10+", "Smallest fleet we take"], ["90 days", "Only lock-in"], ["2 corridors", "Pune & Nashik covered"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our team</k.H2>
        <div className="mt-10 max-w-3xl"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services" crumb={[["Services & prices"]]} photo={p.gallery[4]}><p className="mt-4 max-w-xl text-lg text-white/85">Contracts are priced per vehicle, per month, after a free audit of five of your vehicles.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H3>Service levels</k.H3><div className="mt-4">{slaTable}</div></div>
          <div>
            <k.H3>How billing works</k.H3>
            <k.Prose className="mt-4"><p>{info.deposit}</p><p>Government fees for fitness certificates and permits are charged at cost.</p></k.Prose>
          </div>
        </div>
      </k.Section>
      <k.Section><k.H2 center>Contract plans</k.H2><div className="mt-10">{planCards}</div></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.sla} {s.slaLabel}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Service level" price={s.sla} lines={[s.slaLabel, "Priced per vehicle, per month", "Free audit of 5 vehicles"]} button="Book a free audit" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.H3>What&apos;s covered</k.H3><div className="mt-4"><k.Ticks items={s.checklist} cols /></div></div>
        <div className="mt-12"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Suitable for</k.H3><ul className="mt-4 flex flex-wrap gap-2">{s.fits.map((f) => <li key={f} className="rounded-[4px] border border-[#13233a]/15 bg-white px-3 py-1.5 text-sm">{f}</li>)}</ul></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`fc-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[0]} />
      <k.Section><k.ContactCards note="For a breakdown, call the 24 × 7 desk. For contracts and audits, the fleet accounts team is in Mon – Fri, 9:30 am – 6:30 pm." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[1]} />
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
