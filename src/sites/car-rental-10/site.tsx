import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { experiences, faq, garage, info, links, p, rules, services, to, type Service } from "./data";

/* Velocity Supercars, the website: supercar self-drive days and driving experiences in Bengaluru.
   Off-white and black with a racing-red accent, Anton headings, a performance-brand layout:
   the garage with day rates, experiences with prices, driver requirements and a booking form. */

const k = realSite({
  to, info, links,
  name: "Velocity Supercars",
  sub: "Supercar rentals · Bengaluru",
  cta: "Book a drive",
  head: "font-anton",
  colors: { ac: "#d7261e", acDark: "#b01e17", ink: "#111111", bg: "#f5f5f4", soft: "#e9e7e4", dark: "#111111" },
  radius: "4px",
  button: "4px",
  header: "dark",
  top: "Drivers 25+ with a licence held 5 years · Fully insured · Instructor optional",
  whatsapp: true,
  about: "Supercar self-drive days and driving experiences in Bengaluru: hill runs, weekends, track days and proposals.",
  where: "Garage on Old Airport Road, Bengaluru, by appointment.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "car", label: "Car", type: "select" as const, options: garage.map(([n]) => n), half: true },
  { name: "type", label: "Experience", type: "select" as const, options: ["Self-drive day", ...experiences.map(([, n]) => n)], defaultValue: preset, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "licence", label: "Years holding a licence", type: "number" as const, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title="Book your drive"
    sub="A Velocity host calls within the hour to confirm the car, the date and the deposit."
    fields={fields(preset)}
    submit="Request booking"
    success="Engines warming. A Velocity host will call within the hour to confirm."
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">Before you book</p><p className="mt-1 opacity-75">Drivers must be 25+ with a licence held for 5 years. {info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const garageTable = <k.Table head={["Car", "Power", "0–100 km/h", "Per day"]} rows={garage.map(([n, hp, s, pr]) => [<b key="n" className="font-semibold">{n}</b>, hp, s, pr])} />;
const expList = <k.PriceList title="Experiences" items={experiences.map(([, n, d, pr]) => [n, d, pr])} note="Fully insured. Fuel included on experiences." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Supercar rentals · Bengaluru"
        title="Drive the car on your bedroom wall."
        text="Self-drive days and driving experiences in real supercars, fully insured, with a briefing before every drive and an instructor if you want one."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref} kind="light">Book a drive</k.Btn><k.Btn href={to.services} kind="ghost">See the garage</k.Btn></>}
      />
      <k.Strip items={[["From ₹38,000", "Nandi Hills sunrise run"], ["From ₹2,10,000", "A full self-drive day"], ["25+", "Licence held 5 years"], ["30 min", "Briefing before every drive"]]} />
      <k.Section>
        <k.H2 sub="Day rates. Fully insured.">The garage</k.H2>
        <div className="mt-10"><k.Cards items={garage.map(([n, hp, s, pr, ph]) => ({ title: n, text: `${hp} · 0–100 in ${s}`, photo: ph, meta: pr }))} cols={4} aspect="aspect-[4/3]" /></div>
      </k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          {expList}
          <div><k.H3>Before you launch</k.H3><div className="mt-4"><k.Steps items={rules} /></div></div>
        </div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 more={["Cars & experiences", to.services]}>Experiences</k.H2>
        <div className="mt-10"><k.Cards items={cards(services.slice(1))} cols={4} /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center>From drivers</k.H2>
        <div className="mt-10"><k.Reviews items={[["The sunrise run to Nandi Hills was worth every rupee. The briefing made me feel at home in the car.", "Siddharth, Bengaluru"], ["My instructor shaved two seconds off my lap time by lap four.", "Ayesha, Hyderabad"], ["They planned the whole proposal around us. She said yes.", "Rohit, Bengaluru"]]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Velocity" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[2]}>
          <k.H2>Supercars, driven properly</k.H2>
          <k.Prose className="mt-5">
            <p>Velocity Supercars rents a small garage of supercars in Bengaluru for self-drive days, hill runs, weekends and track days. Our hosts brief every driver on every car, and an instructor can ride with you if you&apos;d like one.</p>
            <p>We keep the garage small so each car is looked after properly, and so the person who hands you the key knows it inside out.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["4", "Cars in the garage"], ["2.5 s", "Quickest 0–100"], ["30 min", "Briefing every drive"], ["6", "Timed laps on a track day"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Your hosts</k.H2>
        <div className="mt-10"><k.Team items={[{ name: "Karthik Rao", role: "Head host & instructor", photo: p.team[0] }, { name: "Anushka Pai", role: "Bookings & experiences", photo: p.team[2] }]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Cars & experiences" crumb={[["Cars & experiences"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">The garage with day rates, and four driving experiences.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H3>The garage</k.H3><div className="mt-4">{garageTable}</div></div>
          {expList}
        </div>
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
      <k.Banner title={s.name} crumb={[["Cars & experiences", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Book a drive" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Details</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "self-drive-day" && <div className="mt-12"><k.H3>The garage</k.H3><div className="mt-4">{garageTable}</div></div>}
        <div className="mt-12"><k.H3>Before you launch</k.H3><div className="mt-4"><k.Ticks items={rules.map(([a, b]) => `${a}: ${b}`)} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`vs-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More drives</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.interior} />
      <k.Section><k.ContactCards note="Bookings every day, 9 am – 9 pm. Garage visits Tuesday to Sunday by appointment." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[0]} />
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
