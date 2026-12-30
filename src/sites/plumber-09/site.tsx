import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { closed, crew, faq, info, links, p, prices, priorities, services, to, zones, type Service } from "./data";

/* DrainPro, the website: 24-hour drain unblocking in Kolkata. White and safety green, Chakra Petch + IBM Plex Mono
   for prices and times, fixed price list front and centre. */

const k = realSite({
  to, info, links,
  name: "DrainPro",
  sub: "24-hour drain unblocking · Kolkata",
  cta: "Book now",
  head: "font-chakra font-bold",
  colors: { ac: "#138a43", acDark: "#0e6c34", ink: "#13201a", bg: "#f7f9f7", soft: "#e6f0e9", dark: "#0f1a14" },
  radius: "8px",
  button: "8px",
  header: "dark",
  top: "Dispatch open 24 hours, every day · Night surcharge +₹400 (11 pm – 6 am)",
  whatsapp: true,
  about: "Blocked sinks, toilets and sewer lines cleared across Kolkata and Howrah, day and night. Fixed prices, no acid, 30-day guarantee.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Problem", type: "select" as const, options: [...services.map((s) => s.name), "Not sure"], defaultValue: preset ?? services[0].name, half: true },
  { name: "zone", label: "Area", type: "select" as const, options: [...zones.map(([z]) => z), "Other"], defaultValue: zones[0][0], half: true },
  { name: "address", label: "Address or landmark", type: "text" as const },
  { name: "notes", label: "What's happening? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a drain technician"
    sub="Send the form and dispatch calls you back within minutes, any time of day. For sewage backing up or an overflowing chamber, call or WhatsApp now."
    fields={fields(preset)}
    submit="Send to dispatch"
    success="Thanks. Dispatch will call you back in a few minutes with your crew's name and arrival time."
  />
);
const people = crew.map((c, i) => ({ name: c.n, role: c.r, photo: p.team[i] }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· arrives in {s.eta}</span></span> }));
const priceList = <k.PriceList items={prices.map(([a, b, c]) => [a, c, <span key={a} className="font-plex-mono">{b}</span>])} note="Fixed prices, no hourly rates. If the job turns out bigger, we quote before doing more." />;
const response = <k.Table head={["Priority", "Problem", "We arrive within"]} rows={priorities.map(([a, b, c]) => [<b key={a}>{a}</b>, b, c])} min="min-w-0" />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Drain unblocking in Kolkata, 24 hours"
        title="Blocked drain? Cleared today, at a fixed price."
        text="Sinks, toilets, floor traps and society sewer lines. Spring rods and water jetting, never acid. You pay the listed price after the job, and the same line is guaranteed for 30 days."
        photo={p.hero}
        actions={<><k.Btn href={k.tel}>Call {info.phone}</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note={<><span>Open 24 hours, including holidays</span><span>No deposit</span><span>30-day guarantee</span></>}
      />
      <k.Strip items={[["Sewage backflow", "Crew within 30 minutes"], ["Blocked toilet or sink", "Crew within 60 minutes"], ["Call-out ₹299", "Waived when you book the work"]]} />
      <k.Section>
        <k.H2 sub="Fixed prices including GST." more={["Full price list", to.services]}>What we clear</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Price list</k.H2><div className="mt-6">{priceList}</div></div>
          <div><k.H2>How fast we come</k.H2><div className="mt-6">{response}</div><div className="mt-8"><k.Table head={["Zone", "Average arrival", "Vans"]} rows={zones.map((z) => [...z])} min="min-w-0" /></div></div>
        </div>
      </k.Section>
      <k.Section>
        <k.H2 center>Recent jobs</k.H2>
        <div className="mt-10"><k.Reviews items={closed.map(([id, prob, q, who]) => [q, who, `${prob} · ${id}`])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About DrainPro" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.s.pipes}>
          <k.H2>Drains only, day and night</k.H2>
          <k.Prose className="mt-5">
            <p>DrainPro does one thing: clearing blocked drains, from a kitchen sink to a society&apos;s main sewer line. Our 24 vans are spread across four zones so a crew is never far away.</p>
            <p>Every crew carries spring rods, WC augers and pressure plungers; the jetting vans carry a 3,000 PSI jetter and a drain camera. We never use acid, and we send photos of every finished job.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.H2>Areas and arrival times</k.H2><div className="mt-8"><k.Table head={["Zone", "Average arrival", "Vans"]} rows={zones.map((z) => [...z])} min="min-w-0" /></div></k.Section>
      <k.Section tone="soft">
        <k.H2>Some of our crew</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.bath}><p className="mt-4 max-w-xl text-lg text-white/85">The price list is what you pay. No deposit; pay after the job.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Price list</k.H2><div className="mt-6">{priceList}</div></div>
          <div><k.H2>Response times</k.H2><div className="mt-6">{response}</div></div>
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
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} fixed · crew arrives in {s.eta}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Fixed price" price={s.price} lines={[`Arrival: ${s.eta}`, "Pay after the job", "+₹400 between 11 pm and 6 am"]} button="Book this job" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks cols items={s.kit} /></div></div>
        <div className="mt-12"><k.H3>How the job goes</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>A typical job, minute by minute</k.H3><div className="mt-4"><k.Table head={["Time", "What happened"]} rows={s.log.map(([a, b]) => [<span key={a} className="font-plex-mono">{a}</span>, b])} min="min-w-0" /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`dp-${s.slug}`} items={s.faq} /></div></div>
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
      <k.Section><k.ContactCards note="Dispatch runs 24 hours. Calling or WhatsApp is fastest; email is best for society contracts and invoices." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[4]} />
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
