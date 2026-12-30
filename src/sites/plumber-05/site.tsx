import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, plans, promises, reviews, services, team, to, type Service } from "./data";

/* AquaFix Pro, the website: leak detection, waterproofing and tank cleaning in Besant Nagar. Teal on white,
   Fraunces + Outfit, care plans shown as a simple three-column price table. */

const k = realSite({
  to, info, links,
  name: "AquaFix Pro",
  sub: "Leak detection & water care · Chennai",
  cta: "Book a visit",
  head: "font-fraunces font-semibold",
  colors: { ac: "#0e7490", acDark: "#0b5c72", ink: "#102a33", bg: "#f7fbfb", soft: "#e3f1f2", dark: "#0c2a33" },
  radius: "14px",
  button: "999px",
  header: "center",
  top: "Mon – Sat 8 am – 8 pm · Sun 9 am – 1 pm · Besant Nagar, Chennai",
  about: "Leak detection, waterproofing, tank cleaning and water audits for Chennai homes and apartments. We find the leak before we lift a tile.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Service", type: "select" as const, options: [...services.map((s) => s.name), ...plans.map((x) => `${x.n} care plan`), "Not sure"], defaultValue: preset ?? services[0].name, half: true },
  { name: "area", label: "Area", type: "text" as const, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "home", label: "Home type", type: "select" as const, options: ["Apartment", "Independent house", "Villa in a community", "Office or shop"], half: true },
  { name: "notes", label: "What have you noticed? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a visit"
    sub="We'll confirm by SMS with your technician's name and arrival window, usually within the hour during working hours."
    fields={fields(preset)}
    submit="Request a visit"
    success="Thank you. We'll confirm your technician and arrival window shortly."
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, text: t.d }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b></span> }));
const planTable = (
  <div className="grid gap-6 md:grid-cols-3">
    {plans.map((x) => (
      <div key={x.n} className={x.hot ? "rounded-[14px] border-2 border-[#0e7490] bg-white p-6" : "rounded-[14px] border border-[#102a33]/12 bg-white p-6"}>
        {x.hot && <p className="mb-2 inline-block rounded-full bg-[#0e7490] px-3 py-0.5 text-xs font-semibold text-white">Most chosen</p>}
        <p className="font-fraunces text-2xl font-semibold">{x.n}</p>
        <p className="mt-1"><b className="text-3xl">{x.pr}</b> <span className="opacity-60">a year</span></p>
        <div className="mt-5"><k.Ticks items={x.f} /></div>
        <div className="mt-6"><k.Btn href={k.ctaHref} kind={x.hot ? "solid" : "outline"} className="w-full justify-center">Choose {x.n}</k.Btn></div>
      </div>
    ))}
  </div>
);

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Plumbing & water care in Chennai"
        title="Hidden leak? We find it before we lift a tile."
        text="Listening equipment and a thermal camera mark the leak to within 10 cm, so you lose one or two tiles, not a floor. We also waterproof bathrooms, clean tanks and fix taps."
        photo={p.hero}
        photo2={p.s.fixtures}
        actions={<><k.Btn href={k.ctaHref}>Book a visit</k.Btn><k.Btn href={k.tel} kind="outline">Call {info.phone}</k.Btn></>}
        note={<><span>Price on your phone before work</span><span>On time or ₹200 off</span><span>90-day guarantee</span></>}
        tone="white"
      />
      <k.Section>
        <k.H2 sub="Starting prices including GST." more={["All services", to.services]}>Our services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Paid yearly. Members get priority 4-hour response on the Ocean plan.">Annual care plans</k.H2>
        <div className="mt-10">{planTable}</div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.about}>
          <k.H2>Our promises</k.H2>
          <dl className="mt-6 space-y-5">{promises.map(([h, x]) => <div key={h}><dt className="font-semibold">{h}</dt><dd className="mt-1 opacity-75">{x}</dd></div>)}</dl>
        </k.Split>
      </k.Section>
      <k.Section>
        <k.H2 center>What customers say</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.a])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About AquaFix Pro" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>One tile, not a whole floor</k.H2>
          <k.Prose className="mt-5">
            <p>K. Senthil Kumar started AquaFix Pro in Besant Nagar after years of watching plumbers break whole floors to find one leak.</p>
            <p>We bought listening kits and thermal cameras instead. Today we also waterproof bathrooms, clean tanks and run water audits that help Chennai households use less.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our team</k.H2>
        <div className="mt-10"><k.Team items={people} round /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Our promises</k.H2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{promises.map(([h, x]) => <div key={h} className="rounded-[14px] bg-[#e3f1f2] p-5"><p className="font-semibold">{h}</p><p className="mt-1 text-sm opacity-75">{x}</p></div>)}</div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.bath}><p className="mt-4 max-w-xl text-lg text-white/85">Fixed quote on your phone before we start. Repairs and tank cleaning are paid after the job.</p></k.Banner>
      <k.Section>
        <k.PriceList title="Starting prices" items={services.map((s) => [<a key={s.slug} href={to.service(s.slug)} className="hover:underline">{s.name}</a>, s.line, s.from])} note="Waterproofing needs a 30% advance for materials, written on your quote." />
      </k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} /></k.Section>
      <k.Section tone="soft"><k.H2>Annual care plans</k.H2><div className="mt-10">{planTable}</div></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={[s.saved, "Fixed quote before work starts"]} button="Book this service" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div><k.H3>Signs to look for</k.H3><div className="mt-4"><k.Ticks items={s.signs} /></div></div>
          <div><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} /></div></div>
        </div>
        <div className="mt-12"><k.H3>How we do it</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`af-${s.slug}`} items={s.faq} /></div></div>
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
      <k.Section><k.ContactCards note="Our office is on 3rd Main Road, Besant Nagar. Technicians cover all of Chennai; care-plan members get priority response." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.fixtures} />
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
