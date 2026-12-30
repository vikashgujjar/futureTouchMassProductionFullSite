import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { branches, faq, info, links, p, services, team, to, type Service } from "./data";

/* Pit Stop Express, the website: a quick-service car care chain with three Mumbai branches.
   White and orange with a dark header, Unbounded + Inter Tight, a menu-board layout with fixed prices. */

const k = realSite({
  to, info, links,
  name: "Pit Stop Express",
  sub: "30-minute car care · Mumbai",
  cta: "Book a bay",
  head: "font-unbounded font-semibold",
  colors: { ac: "#e8590c", acDark: "#c2470a", ink: "#111111", bg: "#f7f7f5", soft: "#f1ece6", dark: "#151515" },
  radius: "10px",
  button: "8px",
  header: "dark",
  top: "Open 7 days · Andheri West, Thane & Navi Mumbai · No appointment needed",
  whatsapp: true,
  about: "Quick car care in Mumbai: oil changes, batteries, tyres, AC gas and washes, with fixed menu prices and no appointment needed.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "branch", label: "Branch", type: "select" as const, options: branches.map((b) => b.n), half: true },
  { name: "service", label: "Service", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "time", label: "Time", type: "time" as const, half: true },
  { name: "car", label: "Car make & model (optional)", type: "text" as const },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a bay"
    sub="Walk-ins are always welcome, but booked bays go first. Pick a branch and a time and we'll confirm on WhatsApp."
    fields={fields(preset)}
    submit="Book my bay"
    success="Booked. You'll get a WhatsApp confirmation with your bay number."
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">Helpline</p><a href={k.tel} className="mt-1 block text-2xl font-bold text-[#e8590c]">{info.phone}</a><p className="mt-1 text-sm opacity-70">7 am – 10 pm, every day</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· about {s.min} min</span></span> }));
const branchCards = (
  <div className="grid gap-6 md:grid-cols-3">
    {branches.map((b) => (
      <div key={b.n} className="rounded-[10px] border border-[#111]/10 bg-white p-6">
        <h3 className="font-unbounded text-lg font-semibold">{b.n}</h3>
        <p className="mt-2 opacity-75">{b.a}</p>
        <p className="mt-3 text-sm"><b className="font-semibold">Open</b> {b.h}, 7 days · {b.lanes} lanes</p>
        <a href={b.map} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-[#e8590c] underline underline-offset-4">Get directions</a>
      </div>
    ))}
  </div>
);

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Quick car care · Mumbai"
        title="Oil change, battery or tyres? Done while you wait."
        text="Drive into any of our three Mumbai branches, no appointment needed. Menu services take about 30 minutes, at a fixed price shown on the board before we start."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a bay</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note={<><span>Open 7 days</span><span>Fixed menu prices</span><span>Service book stamped</span></>}
      />
      <k.Strip items={[["Menu services in about 30 minutes", "Or that service is on us"], ["Open 7 am – 10 pm", "Every day at Andheri & Thane"], ["No appointment needed", "Booked bays go first"]]} />
      <k.Section>
        <k.H2 sub="Fixed prices including labour. Parts like batteries and tyres are priced for your car before fitting." more={["Full menu", to.services]}>The menu</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Pull into any lane. The board at the entrance shows the current wait.">Our branches</k.H2>
        <div className="mt-8">{branchCards}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.tall}>
          <k.H2>Quick, but done properly</k.H2>
          <k.Prose className="mt-4"><p>Speed comes from a trained crew and the right parts on the shelf, not from skipping steps. Oil is the grade your manufacturer approves, poured from a sealed can opened in front of you, and every visit ends with a report on WhatsApp.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["21-point check with every oil change", "Approved parts and fluids, so your warranty stays valid", "Anything extra is quoted before we touch it", "Card, UPI or cash at the window"]} /></div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Pit Stop Express" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.s.tyres}>
          <k.H2>Car care that fits into your day</k.H2>
          <k.Prose className="mt-5">
            <p>Most car owners don&apos;t need a workshop for a day. They need fresh oil, a new battery or a tyre rotation, done right and done quickly. That&apos;s all Pit Stop Express does.</p>
            <p>Each branch runs a short menu of jobs with fixed prices, a trained crew and the parts already on the shelf. If our check finds something bigger, we tell you and quote it; you decide where to get it fixed.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["3", "Branches in Mumbai"], ["10", "Service lanes"], ["~30 min", "Menu service time"], ["7 days", "Open every day"]]} />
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
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Fixed prices, the same at every branch. Batteries and parts are priced for your car before fitting.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <k.PriceList title="Menu" items={services.map((s) => [s.name, `About ${s.min} minutes`, s.price])} note="If a menu service runs past 30 minutes from when your car reaches the bay, that service is free." />
          <k.PriceList title="Add-ons" items={[["Cabin filter replacement", "Only if it's clogged, after asking you", "₹349"], ["Express wash with any service", "Runs alongside the service", "₹399"], ["Battery and tyres reserved", "Held for 24 hours, no payment", "Free"]]} />
        </div>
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
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · about {s.min} minutes</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Menu price" price={s.price} lines={[`About ${s.min} minutes`, "No appointment needed", "Report on WhatsApp"]} button="Book a bay" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>What happens, minute by minute</k.H3><div className="mt-4"><k.Table head={["Time", "Step"]} rows={s.laps.map(([a, b]) => [<b key="a" className="font-semibold tabular-nums">{a}</b>, b])} min="min-w-[420px]" /></div></div>
        <div className="mt-12"><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} cols /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ps-${s.slug}`} items={s.faq} /></div></div>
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
      <k.Section>
        <k.ContactCards note="No appointment is needed. Drive into any branch during opening hours." />
        <div className="mt-12">{branchCards}</div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.repair} />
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
