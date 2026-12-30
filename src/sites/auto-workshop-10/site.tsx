import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { events, faq, info, links, p, plans, services, team, to, type Service } from "./data";

/* Gearhead Collective, the website: a members' DIY garage on Baner Road, Pune.
   Warm off-white, forest green and yellow, Bricolage Grotesque + DM Sans, a friendly club/community layout. */

const k = realSite({
  to, info, links,
  name: "Gearhead Collective",
  sub: "DIY garage & tool library · Pune",
  cta: "Book a bay",
  head: "font-bricolage font-bold",
  colors: { ac: "#1f5c45", acDark: "#174633", ink: "#17201c", bg: "#f7f5ef", soft: "#ebe7da", dark: "#16211c" },
  radius: "12px",
  button: "8px",
  header: "bar",
  top: "Your first bay hour is free · Open Tue – Sun, 10 am – 11 pm · Mechanics on the floor from 4 pm",
  whatsapp: true,
  about: "A members' garage on Baner Road, Pune: DIY bays by the hour, a 2,000-tool library, welding, guided sessions and evening classes.",
  where: "Kumar Industrial Estate, Baner Road. Shutter 9, at the back.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "What do you want to book?", type: "select" as const, options: [...services.map((s) => s.name), "Membership"], defaultValue: preset ?? services[0].name, half: true },
  { name: "vehicle", label: "Vehicle", type: "text" as const, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "hours", label: "Hours", type: "select" as const, options: ["2 hours", "3 hours", "4 hours", "Half day", "Full day"], half: true },
  { name: "notes", label: "What's the job? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a bay"
    sub="Pick a day and how long you need. We'll confirm on WhatsApp. New here? Your first bay hour is free."
    fields={fields(preset)}
    submit="Request a booking"
    success="Thanks. We'll confirm your bay on WhatsApp."
    side={<div className="mt-6 rounded-[12px] bg-white p-5"><p className="font-semibold">Questions before you come?</p><a href={k.wa} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xl font-bold text-[#1f5c45]">WhatsApp {info.phone}</a><p className="mt-1 text-sm opacity-70">Tue – Sun, 10 am – 11 pm</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">{s.unit}</span></span> }));
const planCards = (
  <div className="grid gap-6 md:grid-cols-3">
    {plans.map((pl) => (
      <div key={pl.n} className={`rounded-[12px] border bg-white p-7 ${pl.hot ? "border-[#1f5c45] shadow-sm" : "border-[#17201c]/10"}`}>
        {pl.hot && <p className="mb-2 inline-block rounded-full bg-[#f2c200] px-3 py-0.5 text-xs font-semibold text-[#17201c]">Most popular</p>}
        <h3 className="font-bricolage text-2xl font-bold">{pl.n}</h3>
        <p className="mt-2 text-3xl font-bold text-[#1f5c45]">{pl.price}<span className="text-base font-medium opacity-60">{pl.per}</span></p>
        <div className="mt-5"><k.Ticks items={pl.f} /></div>
      </div>
    ))}
  </div>
);
const eventTable = <k.Table head={["Date", "Event", "Details"]} rows={events.map(([d, dt, t, x]) => [<b key="d" className="font-semibold whitespace-nowrap">{d.charAt(0) + d.slice(1).toLowerCase()} {dt.split(" ")[0]} {dt.split(" ")[1].charAt(0) + dt.split(" ")[1].slice(1).toLowerCase()}</b>, t, x])} min="min-w-[560px]" />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="DIY garage · Baner Road, Pune"
        title="Fix your own car or bike, with the tools and help on hand."
        text="Hire a lit bay by the hour, borrow from 2,000+ tools, and ask the mechanic on the floor when you get stuck. Cars, bikes and scooters all welcome."
        photo={p.about}
        actions={<><k.Btn href={k.ctaHref}>Book a bay</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note={<><span>Bays from ₹300 an hour</span><span>First hour free</span><span>Classes from ₹1,200</span></>}
      />
      <k.Section>
        <k.H2 sub="Pay as you go, or join for bay time and the tool library." more={["All services & prices", to.services]}>What you can book</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center sub="Billed monthly. Pause once a year for up to two months, free.">Membership</k.H2>
        <div className="mt-10">{planCards}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="Open to members and friends. Sign up at the counter or on WhatsApp.">Coming up</k.H2>
        <div className="mt-8">{eventTable}</div>
      </k.Section>
      <k.Section>
        <k.Split photo={p.team[1]}>
          <k.H2>Never wrenched before? Start here.</k.H2>
          <k.Prose className="mt-4"><p>Half our members started by changing their own oil in Bay 3. A floor mechanic is around every evening from 4 pm, and you can book a guided session where they stand beside you and talk you through the job.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["Overalls and gloves to borrow", "Torque specs for your vehicle", "A safety check before you drive out", "Waste oil disposal included"]} /></div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About the Collective" crumb={[["About us"]]} photo={p.gallery[0]} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>A garage you can share</k.H2>
          <k.Prose className="mt-5">
            <p>Most people in the city don&apos;t have a garage, a lift or a set of special tools. Gearhead Collective gives you all three on Baner Road, along with people who are happy to help.</p>
            <p>There are six bays, two with lifts and one set up for welding, a tool library of over 2,000 items, and evening classes with eight seats each. Members come for bay time, the tools and the company.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["6", "Bays, 2 with lifts"], ["2,000+", "Tools in the library"], ["4 – 11 pm", "Mechanic on the floor"], ["8", "Seats per class"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>On the floor</k.H2>
        <div className="mt-10 max-w-sm"><k.Team items={[{ name: team[0].n, role: team[0].r, photo: team[0].photo }]} /></div>
      </k.Section>
      <k.Section>
        <k.H2>House rules</k.H2>
        <div className="mt-6"><k.Ticks items={["Closed-toe shoes, always", "Axle stands under any raised car", "Induction before using the lift or welder", "Tools back on the board before you leave"]} cols /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.gallery[4]}><p className="mt-4 max-w-xl text-lg text-white/85">Pay as you go, or join for bay time and the tool library. Your first bay hour is free.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Pay as you go" items={services.map((s) => [s.name, s.unit, s.price])} note={info.deposit} />
          <k.PriceList title="Membership" items={plans.map((pl) => [pl.n, pl.f.join(" · "), `${pl.price}${pl.per}`])} />
        </div>
      </k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} {s.unit}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Price" price={s.price} lines={[s.unit, "First bay hour free for new members", "Open Tue – Sun"]} button="Book now" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-12"><k.H3>What you get</k.H3><div className="mt-4"><k.Ticks items={s.kit} cols /></div></div>
        <div className="mt-12"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Good to know</k.H3><div className="mt-4"><k.Ticks items={s.rules} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`gc-${s.slug}`} items={s.faq} /></div></div>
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
      <k.Section><k.ContactCards note="We're closed on Mondays. Drop in any other day to look around; no booking needed just to visit." /></k.Section>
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
