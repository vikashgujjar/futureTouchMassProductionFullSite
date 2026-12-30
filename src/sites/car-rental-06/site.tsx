import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, prep, rigs, routes, services, to, type Service } from "./data";

/* SUV Trails, the website: 4×4 self-drive rigs and mapped routes from a Manali base camp.
   Stone and dark olive-brown with an olive accent, Oswald headings, an outdoor-outfitter layout:
   rig specs and day rates, graded routes, trail prep and a booking form. */

const k = realSite({
  to, info, links,
  name: "SUV Trails",
  sub: "4×4 rentals · Manali base camp",
  cta: "Book a rig",
  head: "font-oswald",
  colors: { ac: "#5a6326", acDark: "#454c1c", ink: "#22241b", bg: "#f6f4ee", soft: "#e9e5d8", dark: "#22241b" },
  radius: "6px",
  button: "6px",
  header: "bar",
  top: "Season: mid-May to October · Recovery line 24 hours in season",
  whatsapp: true,
  about: "Trail-ready 4×4 self-drive rigs and mapped routes from our Manali base camp, with recovery on call.",
  where: "Base camp on Old Manali Road, Manali. Rigs start and finish here.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "rig", label: "Rig", type: "select" as const, options: [...rigs.map(([n]) => n), "Not sure yet"], half: true },
  { name: "route", label: "Route", type: "select" as const, options: [...routes.map(([, n]) => n), "My own route"], defaultValue: routes.find(([, n]) => n.toLowerCase() === preset?.toLowerCase())?.[1], half: true },
  { name: "from", label: "Start date", type: "date" as const, half: true },
  { name: "days", label: "Days", type: "number" as const, half: true },
  { name: "notes", label: "4×4 experience and anything else (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a rig"
    sub="Season runs mid-May to October. 4×4 experience isn't required; the briefing is."
    fields={fields(preset)}
    submit="Lock it in"
    success="Roger that. Base camp will call to confirm your rig and briefing slot."
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">Deposit</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const rigTable = <k.Table head={["Rig", "Clearance", "Wading", "Extra", "Seats", "Per day"]} rows={rigs.map(([n, c, w, x, s, pr]) => [<b key="n" className="font-semibold">{n}</b>, c, w, x, s, pr])} />;
const routeTable = <k.Table head={["Route", "Distance", "Days", "Grade", "Highest"]} rows={routes.map(([slug, n, km, d, g, h]) => [<a key="n" href={to.service(slug)} className="font-semibold underline-offset-4 hover:underline">{n}</a>, km, d, g, h])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Manali base camp · mid-May to October"
        title="Where the tarmac ends, our rigs begin."
        text="Self-drive 4×4s with lockers, low range and recovery gear, mapped routes with GPX files, and recovery bases from Manali to Kaza."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref} kind="light">Book a rig</k.Btn><k.Btn href={k.wa} kind="ghost" external>WhatsApp base camp</k.Btn></>}
      />
      <k.Strip items={[["From ₹8,200", "A day, self-drive"], ["48 points", "Trail check every rental"], ["3 hours", "Average recovery reach"], ["45 min", "Trail briefing for everyone"]]} />
      <k.Section>
        <k.H2 sub="Every rig carries recovery straps, a shovel, an inflator, a full-size spare and a satellite messenger.">The rigs</k.H2>
        <div className="mt-8">{rigTable}</div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["Rigs & routes", to.services]}>Mapped routes</k.H2>
        <div className="mt-10"><k.Cards items={cards(services.slice(1))} cols={4} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.s.interior} flip>
          <k.H2>Before you set off</k.H2>
          <div className="mt-6"><k.Steps items={prep} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center>From the trail</k.H2>
        <div className="mt-10"><k.Reviews items={[["The briefing at base camp made the river crossings in Pin Valley far less scary.", "Arnav, Delhi"], ["Rig was spotless underneath and the GPX file was spot on.", "Tenzin, Dharamshala"], ["Had a puncture past Kaza. Recovery reached us in under three hours.", "Pooja, Chandigarh"]]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About base camp" crumb={[["About us"]]} photo={p.gallery[2]} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>Built for the roads past the last town</k.H2>
          <k.Prose className="mt-5">
            <p>SUV Trails rents 4×4s for the Himalaya from a base camp on Old Manali Road. We keep a small fleet of three rig types, prepare every one ourselves and only send hill-ready rigs on high routes.</p>
            <p>Every renter gets a trail briefing from one of our lead drivers, and our recovery partners cover Himachal, Ladakh and Uttarakhand.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["5", "Recovery bases, Manali to Kaza"], ["4", "Mapped routes"], ["48", "Point trail check"], ["5,090 m", "Highest route"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Base camp team</k.H2>
        <div className="mt-10"><k.Team items={[{ name: "Diksha Thakur", role: "Bookings & routes", photo: p.team[0] }, { name: "Ramesh Negi", role: "Lead driver & trail briefings", photo: p.team[1] }, { name: "Anjali Rana", role: "Base camp manager", photo: p.team[2] }]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Rigs & routes" crumb={[["Rigs & routes"]]} photo={p.tall}><p className="mt-4 max-w-xl text-lg text-white/85">Three rigs and four graded routes, each with a GPX file and a fuel-stop list.</p></k.Banner>
      <k.Section>
        <k.H3>Rigs, per day</k.H3><div className="mt-4">{rigTable}</div>
        <div className="mt-12"><k.H3>Routes</k.H3><div className="mt-4">{routeTable}</div></div>
      </k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Rigs & routes", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Book a rig" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Field notes</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "4x4-self-drive" ? <div className="mt-12"><k.H3>The rigs</k.H3><div className="mt-4">{rigTable}</div></div> : <div className="mt-12"><k.H3>Rigs for this route</k.H3><div className="mt-4">{rigTable}</div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`st-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More from base camp</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact base camp" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note="Base camp yard is open 6 am – 8 pm in season, mid-May to October. The recovery line runs 24 hours in season." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Field questions" crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
