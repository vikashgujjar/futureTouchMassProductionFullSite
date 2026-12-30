import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, rates, reviews, services, stats, team, to, type Service } from "./data";

/* Spark Electric, the website: licensed electricians in Andheri East. White and electric blue, Archivo Black +
   Archivo, test readings shown as plain tables. */

const k = realSite({
  to, info, links,
  name: "Spark Electric",
  sub: "Licensed electricians · Mumbai",
  cta: "Book an electrician",
  head: "font-archivo-black",
  colors: { ac: "#1d4ed8", acDark: "#1e3fae", ink: "#111827", bg: "#f8fafc", soft: "#e9eef8", dark: "#0b1222" },
  radius: "10px",
  button: "8px",
  header: "bar",
  top: "Mon – Sat, 9 am – 8 pm · Emergency line 24 hours",
  whatsapp: true,
  about: "Licensed electricians in Andheri East since 2012. Every rewiring, panel and EV job is handed over with signed test readings.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "What do you need?", type: "select" as const, options: [...services.map((s) => s.name), "Something else"], defaultValue: preset ?? services[services.length - 1].name, half: true },
  { name: "location", label: "Area / building", type: "text" as const, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "time", label: "Preferred time", type: "select" as const, options: ["9 am – 12 noon", "12 – 4 pm", "4 – 8 pm", "After shop hours"], half: true },
  { name: "notes", label: "What's happening? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book an electrician"
    sub="We'll call within the hour (9 am – 8 pm) to fix a visit. Sparks, burning smell or no power? Call the emergency line instead."
    fields={fields(preset)}
    submit="Request a visit"
    success="Thanks. We'll call you within the hour to fix a time."
  />
);
const people = team.map((t, i) => ({ name: t.n, role: <>{t.r}<br /><span className="opacity-70">{t.l} · {t.y}</span></>, photo: p.team[i] }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: s.code, title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b> <span className="opacity-60">· {s.time}</span></span> }));
const safety: [string, string][] = [
  ["Lock off", "Supply switched off and locked at the board, with our tag on it."],
  ["Prove dead", "A voltage tester proves the circuit is dead before anyone touches it."],
  ["Do the work", "Licensed electricians only, with FRLS copper and branded switchgear."],
  ["Test & certify", "Insulation, continuity, polarity and RCD tests, signed by the supervisor."],
];

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Licensed electricians in Mumbai"
        title="Licensed electricians, with test readings for every job."
        text="Spark Electric has worked on flats, studios, shops and housing societies across the western suburbs since 2012. Every job ends with test results you can keep."
        photo={p.s.wiring}
        actions={<><k.Btn href={k.ctaHref}>Book an electrician</k.Btn><k.Btn href={k.tel} kind="outline">Call {info.phone}</k.Btn></>}
        note={<><span>Visit & diagnosis ₹399</span><span>Wireman-licensed team</span><span>Emergency line 24 hours</span></>}
      />
      <k.Section tone="white"><k.Facts items={stats} /></k.Section>
      <k.Section>
        <k.H2 sub="Starting prices. Materials and test certificate included where shown." more={["All services & prices", to.services]}>Our services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="The same four steps on every job, big or small.">How we work safely</k.H2>
        <div className="mt-8"><k.Steps items={safety} /></div>
      </k.Section>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Common prices</k.H2><div className="mt-6"><k.PriceList items={rates.map(([a, b, c]) => [a, c, b])} /></div></div>
          <div><k.H2>Our team</k.H2><div className="mt-6"><k.Team items={people.slice(0, 2)} /></div></div>
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center>What our clients say</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.a])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Spark Electric" crumb={[["About us"]]} photo={p.tall} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>Nothing handed over without test readings</k.H2>
          <k.Prose className="mt-5">
            <p>Rakesh Pawar started Spark Electric in 2012 in an Andheri workshop, with one van and one rule: nothing is handed over until every circuit has been tested and the readings written down.</p>
            <p>More than 2,100 installations later, that rule still holds. Our supervisor signs every certificate, and every electrician carries a wireman licence you can ask to see.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={stats} /></k.Section>
      <k.Section tone="soft">
        <k.H2>Our team</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      <k.Section><k.H2>How we work safely</k.H2><div className="mt-8"><k.Steps items={safety} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.panel}><p className="mt-4 max-w-xl text-lg text-white/85">Visit and diagnosis ₹399, credited against any job. Labour ₹650 an hour after that.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Starting prices" items={services.map((s) => [s.name, s.time, s.from])} note="Rewiring, panel and EV jobs need a 50% materials advance; the balance is due with the test certificate." />
          <k.PriceList title="Common charges" items={rates.map(([a, b, c]) => [a, c, b])} />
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
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">From {s.from} · {s.time}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={[s.time, "Signed test readings at handover"]} button="Book this service" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.H3>Warning signs</k.H3><div className="mt-4"><k.Ticks cols items={s.hazards} /></div></div>
        <div className="mt-12"><k.H3>How the job goes</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Tests we record</k.H3><div className="mt-4"><k.Table head={["Test", "Pass value", "Where"]} rows={s.tests.map((t) => [...t])} min="min-w-0" /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`se-${s.slug}`} items={s.faq} /></div></div>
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
      <k.Section><k.ContactCards note="Our workshop is in Sona Udyog, Andheri East. Visits are by appointment; the emergency line is answered 24 hours." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.lights} />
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
