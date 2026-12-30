import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, installs, journey, links, p, services, sizes, stats, subsidy, team, to, type Service } from "./data";

/* BrightSpark Solar, the website: rooftop solar installer in Ahmedabad. White, deep green and sun orange,
   Bricolage Grotesque + DM Sans, a plain savings table instead of a calculator. */

const k = realSite({
  to, info, links,
  name: "BrightSpark Solar",
  sub: "Rooftop solar · Gujarat",
  cta: "Book a free survey",
  head: "font-bricolage font-bold",
  colors: { ac: "#e86a0c", acDark: "#c4560a", ink: "#15221b", bg: "#fafaf6", soft: "#eef3ea", dark: "#123022" },
  radius: "12px",
  button: "999px",
  header: "bar",
  top: "Mon – Sat, 9:30 am – 7 pm · Service line every day, 8 am – 8 pm",
  about: "Rooftop solar for homes, housing societies and businesses across Gujarat. We handle the subsidy and net-meter paperwork for you.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Property", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "bill", label: "Average monthly bill", type: "select" as const, options: ["Under ₹2,000", "₹2,000 – ₹4,000", "₹4,000 – ₹8,000", "Over ₹8,000", "Commercial / industrial"], half: true },
  { name: "city", label: "City / area", type: "text" as const, half: true },
  { name: "date", label: "Preferred survey date", type: "date" as const, half: true },
  { name: "notes", label: "Anything else? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a free roof survey"
    sub="An engineer visits, checks your roof and shadows, and sends a written proposal with generation, subsidy and payback."
    fields={fields(preset)}
    submit="Book my survey"
    success="Thank you. We'll call you to confirm the survey time."
  />
);
const people = team.map((t, i) => ({ name: t.n, role: t.r, photo: p.team[i] }));
const cards = (list: Service[]) => list.map((s) => ({ kicker: s.size, title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b></span> }));
const savings = (
  <>
    <k.Table head={["System", "Units / month", "Saving / month", "Cost before subsidy", "Subsidy*", "Payback"]} rows={sizes.map((x) => [`${x.kw} kW`, x.units, x.save, x.cost, x.subsidy, x.payback])} min="min-w-[680px]" />
    <p className="mt-3 text-sm opacity-65">Indicative figures at 4.7 units per kW per day and ₹7 per unit. *Central subsidy for eligible homes, subject to eligibility and the scheme rules at the time of application.</p>
  </>
);

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Rooftop solar in Ahmedabad and across Gujarat"
        title="Cut your electricity bill with solar on your roof."
        text="A 3 kW system makes around 420 units a month on an Ahmedabad roof. We survey, install in about three days, and file the subsidy and net-meter paperwork for you."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a free survey</k.Btn><k.Btn href={k.tel} kind="outline">Call {info.phone}</k.Btn></>}
        note={<><span>Subsidy paperwork handled</span><span>25-year panel warranty</span><span>EMI options</span></>}
      />
      <k.Section tone="white"><k.Facts items={stats} /></k.Section>
      <k.Section>
        <k.H2 sub="Grid-connected, hybrid with battery, or maintenance for an existing system." more={["All services", to.services]}>Solar for every roof</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="For homes on a typical residential tariff.">What a home system costs and saves</k.H2>
        <div className="mt-8">{savings}</div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>From survey to savings in about 30 days</k.H2>
        <div className="mt-8"><k.Steps items={journey.map(([d, t, x]) => [`${d}: ${t}`, x])} /></div>
      </k.Section>
      <k.Section>
        <k.H2 sub="A few systems we've installed.">Recent installations</k.H2>
        <div className="mt-10"><k.Cards cols={4} aspect="aspect-[4/3]" items={installs.map(([kw, where, save, photo]) => ({ kicker: kw, title: where, text: save, photo }))} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About BrightSpark Solar" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>An Ahmedabad solar company</k.H2>
          <k.Prose className="mt-5">
            <p>Hardik Patel started BrightSpark to make rooftop solar simple for Gujarati families: one visit to survey, one written proposal, and no running around for the subsidy or the net meter.</p>
            <p>Today our own engineers and electricians install for homes, housing societies, schools and factories, and our service team keeps those systems clean and producing.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={stats} /></k.Section>
      <k.Section tone="soft">
        <k.H2>Our team</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.cta}><p className="mt-4 max-w-xl text-lg text-white/85">Home systems: 20% to book, 70% on delivery of panels and inverter, 10% after commissioning.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Starting prices" items={services.map((s) => [s.name, s.size, s.from])} />
          <k.PriceList title="Central subsidy for homes" items={subsidy.map(([a, b]) => [a, undefined, b])} note="Subject to eligibility and the scheme rules at the time of application. We file the claim for you." />
        </div>
      </k.Section>
      <k.Section tone="soft"><k.H2>Home system savings</k.H2><div className="mt-8">{savings}</div></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.size} · from {s.from}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={[s.size, "Free survey and written proposal"]} button="Book a free survey" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.H3>At a glance</k.H3><div className="mt-4"><k.Table head={["", ""]} rows={s.benefits.map(([a, b]) => [<b key={a}>{a}</b>, b])} min="min-w-0" /></div></div>
        <div className="mt-12"><k.H3>What&apos;s in the system</k.H3><div className="mt-4"><k.Ticks items={s.kit} /></div></div>
        <div className="mt-12"><k.H3>How it goes</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`bs-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[5]} />
      <k.Section><k.ContactCards note="Our office is near Iscon Cross Road. Existing customers can call the service line every day from 8 am to 8 pm." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
