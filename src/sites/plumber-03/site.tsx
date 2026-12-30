import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { areas, faq, family, info, links, p, promises, reviews, services, timeline, to, type Service } from "./data";

/* Sharma & Sons Plumbing, the website: a family plumbing shop in Lajpat Nagar since 1979. Signboard red on cream,
   Abril Fatface + Mulish, rate-card tables like the board in the shop. */

const k = realSite({
  to, info, links,
  name: "Sharma & Sons",
  sub: "Plumbing works · Lajpat Nagar, since 1979",
  cta: "Book a plumber",
  head: "font-abril",
  colors: { ac: "#b3261e", acDark: "#8f1d17", ink: "#2a1d17", bg: "#fbf7ef", soft: "#f2eadb", dark: "#2a1d17" },
  radius: "6px",
  button: "6px",
  header: "bar",
  top: "Mon – Sat 8 am – 8 pm · Sun 9 am – 2 pm · Leaks and bursts any time",
  about: "A family plumbing shop on Ring Road, Lajpat Nagar. Three generations, twelve vans, and a Sharma still answers the phone.",
  where: "Ring Road Market, opposite the bus stop",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "What needs fixing?", type: "select" as const, options: [...services.map((s) => s.name), "Something else"], defaultValue: preset ?? services[0].name, half: true },
  { name: "area", label: "Colony", type: "select" as const, options: [...areas, "Other"], defaultValue: areas[0], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "time", label: "Preferred time", type: "select" as const, options: ["Morning", "Afternoon", "Evening"], half: true },
  { name: "notes", label: "Tell us the problem (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a plumber"
    sub="Call before 2 pm for a same-day visit. Or send this form and we'll call back within 30 minutes to fix a time."
    fields={fields(preset)}
    submit="Request a visit"
    success="Thank you. We'll call you back within 30 minutes."
  />
);
const people = family.map((f) => ({ name: f.n, role: f.r, text: f.d }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b></span> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Family plumbers in South Delhi since 1979"
        title="A Sharma at your door, a fair price on paper."
        text="Taps, drains, geysers, motors and full bathroom renovations, from Jangpura to Saket. Same-day visits when you call before 2 pm."
        photo={p.hero}
        actions={<><k.Btn href={k.tel}>Call {info.phone}</k.Btn><k.Btn href={k.ctaHref} kind="light">Book online</k.Btn></>}
      />
      <k.Strip items={[["Visit charge ₹199", "Waived if you go ahead with the repair"], ["On time, or ₹200 off", "We give you a 30-minute window"], ["10% off for seniors", "Labour, for households where everyone is over 60"]]} />
      <k.Section>
        <k.H2 sub="Labour prices from the board in our shop. Parts at shop price, written on your quote." more={["Full rate card", to.services]}>What we fix</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.about}>
          <k.H2>Our promises</k.H2>
          <dl className="mt-6 space-y-5">{promises.map(([h, x]) => <div key={h}><dt className="text-lg font-bold">{h}</dt><dd className="mt-1 opacity-75">{x}</dd></div>)}</dl>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Rates for the jobs we do most often.">Popular jobs</k.H2>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <k.PriceList title={services[0].name} items={services[0].rates.map(([a, b]) => [a, undefined, b])} />
          <k.PriceList title={services[1].name} items={services[1].rates.map(([a, b]) => [a, undefined, b])} />
        </div>
      </k.Section>
      <k.Section>
        <k.H2 center>What our neighbours say</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.a])} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Just outside? Call us; we often still come.">Colonies we cover</k.H2>
        <p className="mt-6 text-lg">{areas.join(" · ")}</p>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Sharma & Sons" crumb={[["About us"]]} photo={p.tall} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>Three generations on Ring Road</k.H2>
          <k.Prose className="mt-5">
            <p>Ram Prakash Sharma fixed his first tap in Lajpat Nagar in 1979, with a bicycle and a toolbag. His sons opened the shop on Ring Road; his grandchildren brought the vans and the WhatsApp booking.</p>
            <p>The promise hasn&apos;t changed: a fair price written down first, clean floors when we leave, and a Sharma on the phone.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Our story</k.H2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map(([y, t]) => <li key={y} className="border-t-2 border-[#b3261e] pt-4"><p className="font-abril text-2xl text-[#b3261e]">{y}</p><p className="mt-2 opacity-80">{t}</p></li>)}
        </ol>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Twelve vans and 34 plumbers, run by the family.">The family</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & rate card" crumb={[["Services & prices"]]} photo={p.s.pipes}><p className="mt-4 max-w-xl text-lg text-white/85">The rates on our shop board are the rates you pay for labour. Parts are extra, at shop price.</p></k.Banner>
      <k.Section>
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          {services.map((s) => <k.PriceList key={s.slug} title={<a href={to.service(s.slug)} className="hover:underline">{s.name}</a>} items={s.rates.map(([a, b]) => [a, undefined, b])} />)}
        </div>
        <p className="mt-10 text-sm opacity-70">Visit charge ₹199, waived if you go ahead with the repair. Prices include GST.</p>
      </k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={["Written quote before work", "Visit charge ₹199, waived if you go ahead"]} button="Book this job" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.PriceList title="Rates" items={s.rates.map(([a, b]) => [a, undefined, b])} /></div>
        <div className="mt-12"><k.H3>How we do it</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Our promise on this job</k.H3><div className="mt-4"><k.Ticks items={s.promise} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ss-${s.slug}`} items={s.faq} /></div></div>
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
      <k.Section><k.ContactCards note="Drop in for a part, a quote or a cup of chai. Or call: a Sharma answers, every day." /></k.Section>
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
