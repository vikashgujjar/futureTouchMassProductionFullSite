import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { areas, faq, info, links, p, reviews, services, team, to, type Service } from "./data";

/* FlowRight Plumbing, the website: a 24-hour plumbing company in Pune. Blue and white, Barlow Condensed + Manrope,
   classic trade layout with the phone number everywhere. */

const k = realSite({
  to, info, links,
  name: "FlowRight Plumbing",
  sub: "24-hour plumbers · Pune & PCMC",
  cta: "Book a plumber",
  head: "font-barlow-condensed font-bold",
  colors: { ac: "#0b5cad", acDark: "#08488a", ink: "#14212e", bg: "#f6f8fa", soft: "#e8eef5", dark: "#0f1c2a" },
  radius: "8px",
  button: "6px",
  header: "bar",
  top: "Emergency line open 24 hours · Call-out ₹299 (day), ₹499 (night)",
  about: "Employed, uniformed plumbers across Pune and Pimpri-Chinchwad. Written price before any work, and a 12-month guarantee on every repair.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "What do you need?", type: "select" as const, options: [...services.map((s) => s.name), "Something else"], defaultValue: preset ?? services[0].name, half: true },
  { name: "area", label: "Area", type: "select" as const, options: [...areas, "Other"], defaultValue: areas[0], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "time", label: "Preferred time", type: "select" as const, options: ["Morning (8 am – 12 noon)", "Afternoon (12 – 4 pm)", "Evening (4 – 8 pm)"], half: true },
  { name: "notes", label: "Describe the problem (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a plumber"
    sub="Send the form and our office will call you back within 15 minutes. For a leak or burst right now, please call."
    fields={fields(preset)}
    submit="Request a visit"
    success="Thanks. Our office will call you back shortly to confirm the visit."
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">Emergency? Call now</p><a href={k.tel} className="mt-1 block text-2xl font-bold text-[#0b5cad]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Toll-free, answered 24 hours</p></div>}
  />
);
const people = team.map((t, i) => ({ name: t.n, role: `${t.r} · ${t.y}`, photo: p.team[i] }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b> <span className="opacity-60">· {s.time}</span></span> }));
const how: [string, string][] = [
  ["Call or book online", "A dispatcher answers, day or night. You get the plumber's name and arrival time."],
  ["Diagnosis and price", "The plumber finds the cause and sends a written price on WhatsApp. Say no and you pay only the call-out."],
  ["The repair", "Work done with dust sheets down, tested, and the area cleaned before we leave."],
  ["Pay after the job", "UPI, card or cash. The 12-month guarantee is printed on your invoice."],
];

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Plumbers in Pune & Pimpri-Chinchwad"
        title="Leak, blockage or no hot water? A plumber in about an hour."
        text="FlowRight fixes taps, drains, geysers and pumps across Pune and PCMC. Our plumbers are employees, not gig workers, and you get a written price before any work starts."
        photo={p.hero}
        actions={<><k.Btn href={k.tel}>Call {info.phone}</k.Btn><k.Btn href={k.ctaHref} kind="outline">Book a visit</k.Btn></>}
        note={<><span>Open 24 hours</span><span>Written price first</span><span>12-month guarantee</span></>}
      />
      <k.Strip items={[["Average arrival under 60 min", "Day or night, across Pune and PCMC"], ["Call-out ₹299", "₹499 between 10 pm and 7 am"], ["Late beyond your window?", "₹200 comes off the bill"]]} />
      <k.Section>
        <k.H2 sub="Starting prices for labour. Parts are charged at the dealer price." more={["All services & prices", to.services]}>Our plumbing services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.s.pipes}>
          <k.H2>We find the cause before we open anything</k.H2>
          <k.Prose className="mt-4"><p>A pressure test, a thermal camera or a drain camera tells us where the problem is, so you lose one tile instead of a wall. And if the same fault comes back within a year, we fix it free.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["Trained, verified plumbers in uniform", "Price agreed on WhatsApp before work starts", "Dust sheets down, mess cleared after", "No acid in your drains, ever"]} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>How it works</k.H2>
        <div className="mt-8"><k.Steps items={how} /></div>
      </k.Section>
      <k.Section>
        <k.H2 center>What our customers say</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map((r) => [r.q, r.n, r.a])} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Not sure if we cover your area? Call us and ask.">Areas we cover</k.H2>
        <ul className="mt-8 flex flex-wrap gap-2">{areas.map((a) => <li key={a} className="rounded-[6px] border border-[#14212e]/15 bg-[#f6f8fa] px-3 py-1.5 text-sm">{a}</li>)}</ul>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About FlowRight" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>One van in 2011. The same promise today.</k.H2>
          <k.Prose className="mt-5">
            <p>Sanjay Patil started FlowRight in 2011 with a single van and a promise he still makes on every call: the price before the work, and the same fault fixed free if it comes back.</p>
            <p>Every plumber is a FlowRight employee on a salary, trained in-house before working alone. Our dispatch team answers the phone 24 hours a day, so a burst pipe at 2 am gets the same plumber you would get at noon.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["2011", "Year we started"], ["< 60 min", "Average arrival time"], ["12 months", "Guarantee on repairs"], ["24 hours", "Emergency line"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="The people you're most likely to speak to or see at your door.">Our team</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.fixtures}><p className="mt-4 max-w-xl text-lg text-white/85">Starting prices for labour, including GST. The plumber confirms the final price in writing before work starts.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Services" items={services.map((s) => [s.name, s.time, `from ${s.from}`])} note="Parts are charged at the dealer price and listed on your bill." />
          <k.PriceList title="Call-out & other charges" items={[["Call-out & diagnosis, 7 am – 10 pm", "Waived when you approve the repair", "₹299"], ["Call-out & diagnosis, 10 pm – 7 am", undefined, "₹499"], ["Overhead tank cleaning", "Up to 1,000 litres, with disinfection", "₹1,499"], ["Leak inspection only", "Written report if nothing is found", "₹799"]]} />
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
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={[s.time, "Written price before work starts", "12-month workmanship guarantee"]} button="Book this service" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div><k.H3>Signs you need this</k.H3><div className="mt-4"><k.Ticks items={s.signs} /></div></div>
          <div><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} /></div></div>
        </div>
        <div className="mt-12"><k.H3>How we do it</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`fr-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.bath} />
      <k.Section><k.ContactCards note="For leaks, bursts and blocked drains, please call rather than email. The line is answered 24 hours." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.pipes} />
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
