import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, reviews, services, team, to, type Service } from "./data";

/* Torque Garage, the website: an independent multi-brand workshop in Peenya, Bengaluru.
   Light grey and workshop red, Teko + Work Sans, a plain service-centre layout with prices up front. */

const k = realSite({
  to, info, links,
  name: "Torque Garage",
  sub: "Multi-brand car workshop · Peenya",
  cta: "Book a service",
  head: "font-teko font-semibold uppercase tracking-wide",
  colors: { ac: "#c62828", acDark: "#9f1f1f", ink: "#17181b", bg: "#f4f4f2", soft: "#e9e9e6", dark: "#1b1c1f" },
  radius: "6px",
  button: "4px",
  header: "bar",
  top: "Free pickup & drop within 10 km of Peenya · Written estimate before any work",
  about: "An independent workshop for all makes, in Peenya Industrial Area since 2004. Written estimates, old parts returned, 12 months on workmanship.",
  where: "2nd Stage, near Peenya metro station. Parking for 20 cars.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "car", label: "Car make & model", type: "text" as const, half: true },
  { name: "service", label: "Service", type: "select" as const, options: [...services.map((s) => s.name), "Not sure, need a check"], defaultValue: preset ?? services[2].name, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "pickup", label: "Pickup", type: "select" as const, options: ["Yes, please collect the car", "No, I'll drop it off"], half: true },
  { name: "notes", label: "What's the car doing? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a service"
    sub="Tell us about the car and when suits you. The service desk calls back within working hours to confirm the slot and pickup time."
    fields={fields(preset)}
    submit="Request a booking"
    success="Thanks. Our service desk will call you to confirm the slot."
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">Service desk</p><a href={k.tel} className="mt-1 block text-2xl font-bold text-[#c62828]">{info.phone}</a><p className="mt-1 text-sm opacity-70">Mon – Sat 8:30 am – 8 pm · Sun 9 am – 2 pm</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span>From <b className="font-semibold">{s.from}</b> <span className="opacity-60">· {s.time}</span></span> }));
const how: [string, string][] = [
  ["Book or drive in", "Call, book online or drive in. Booked bays go first; walk-ins whenever a bay is free."],
  ["Inspection & estimate", "A mechanic checks the car and sends photos or a video of anything worn, with a written estimate."],
  ["You approve", "Nothing is replaced without your OK. Extra work found later is quoted again first."],
  ["Collect & pay", "Washed, road-tested and ready. Your old parts are in a bag in the boot."],
];

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Multi-brand car workshop · Bengaluru"
        title="Honest car servicing and repairs in Peenya."
        text="Periodic service, diagnostics, clutch, brakes, suspension and welding for every make. You get a written estimate and a video of every worn part before we fix anything."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a service</k.Btn><k.Btn href={k.tel} kind="outline">Call {info.phone}</k.Btn></>}
        note={<><span>Free pickup within 10 km</span><span>Old parts returned</span><span>12-month warranty</span></>}
      />
      <k.Strip items={[["Periodic service from ₹2,899", "Hatchback, basic service"], ["Diagnostics ₹999", "Adjusted if you repair with us"], ["12 months", "Warranty on our workmanship"]]} />
      <k.Section>
        <k.H2 sub="Labour prices to start from. Parts are extra and listed on the estimate." more={["All services & prices", to.services]}>What we do</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={p.tall}>
          <k.H2>You see the worn part before we replace it</k.H2>
          <k.Prose className="mt-4"><p>Every job starts with an inspection on the lift. If something is worn, the mechanic films it and sends it to your phone with a price. You decide what gets done, and the old parts come back to you.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["Genuine parts by default, OEM-equivalent quoted if you prefer", "Oil from sealed cans, to your manufacturer's grade", "Service book stamped, so your warranty stays valid", "Every car road-tested by the mechanic who worked on it"]} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>How a visit works</k.H2>
        <div className="mt-8"><k.Steps items={how} /></div>
      </k.Section>
      <k.Section>
        <k.H2 center>What customers say</k.H2>
        <div className="mt-10"><k.Reviews items={reviews.map(([q, n]) => [q, n.split(" · ")[0], n.split(" · ")[1]])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Torque Garage" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.s.repair}>
          <k.H2>An independent workshop since 2004</k.H2>
          <k.Prose className="mt-5">
            <p>Suresh Rao opened Torque Garage in Peenya in 2004 after twelve years in dealer workshops. He wanted a garage where customers could see what was wrong with their car, and pay only for what it needed.</p>
            <p>Today the workshop has fourteen bays, a diagnostics room, a fabrication bay and a small paint booth. We work on hatchbacks, sedans and SUVs of every make, and many of our customers have been coming back for over ten years.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["2004", "Year we opened"], ["14", "Service bays"], ["All makes", "Petrol, diesel & CNG"], ["12 months", "Workmanship warranty"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="The people you'll meet at the service desk and in the workshop.">Our team</k.H2>
        <div className="mt-10"><k.Team items={people} /></div>
      </k.Section>
      <k.Section>
        <k.H2>Inside the workshop</k.H2>
        <div className="mt-8"><k.Gallery photos={[p.gallery[0], p.gallery[1], p.s.oil, p.gallery[4], p.s.diagnostics, p.cta]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Labour prices to start from. Parts and GST are added on the estimate, which you approve before work starts.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Services" items={services.map((s) => [s.name, s.time, `from ${s.from}`])} note="Prices are labour only. Parts are charged at the printed price." />
          <k.PriceList title="Popular jobs" items={[["Periodic service, hatchback", "Basic, oil and filters", "₹2,899"], ["Comprehensive service, sedan", "60-point check included", "₹5,499"], ["Front brake pads", "Labour, front axle", "₹2,450"], ["Clutch overhaul", "Hatchback or sedan", "from ₹7,800"], ["Pickup & drop", "Within 10 km of Peenya", "Free"]]} />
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
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from} lines={[s.time, "Written estimate before work", "12-month workmanship warranty"]} button="Book this service" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.Table head={["", "Details"]} rows={s.spec.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div>
        <div className="mt-12"><k.H3>What we check</k.H3><div className="mt-4"><k.Ticks items={s.checks} cols /></div></div>
        <div className="mt-12"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`tg-${s.slug}`} items={s.faq} /></div></div>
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
      <k.Section><k.ContactCards note="Broken down nearby? Call the service desk and we'll arrange a tow to the workshop." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.s.oil} />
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
