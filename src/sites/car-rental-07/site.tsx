import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { evs, faq, hubs, info, links, p, services, tips, to, type Service } from "./data";

/* GreenMile EV Rentals, the website: an all-electric rental fleet in Pune and Mumbai.
   Fresh white and deep green with a green accent, Epilogue headings, a clean modern layout:
   range and price table, charging made simple, first-time tips and a reservation form. */

const k = realSite({
  to, info, links,
  name: "GreenMile",
  sub: "EV rentals · Pune & Mumbai",
  cta: "Reserve an EV",
  head: "font-epilogue",
  colors: { ac: "#0f8a4f", acDark: "#0b6e3f", ink: "#10231a", bg: "#f7faf8", soft: "#e5f1ea", dark: "#10231a" },
  radius: "18px",
  button: "999px",
  header: "bar",
  top: "100% electric fleet · Free charging at our hubs · Return at 20% or more",
  whatsapp: true,
  about: "An all-electric rental fleet in Pune and Mumbai. Every car leaves fully charged, and we plan your charging stops for you.",
  where: "Hubs in Baner and Kalyani Nagar, Pune, and BKC and Powai, Mumbai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "car", label: "EV", type: "select" as const, options: [...evs.map(([n]) => n), "Not sure yet"], defaultValue: preset === "Premium EVs" ? "Sport electric sedan" : undefined, half: true },
  { name: "hub", label: "Hub", type: "select" as const, options: hubs.map(([h, c]) => `${h}, ${c}`), half: true },
  { name: "from", label: "Pickup date", type: "date" as const, half: true },
  { name: "to", label: "Return date", type: "date" as const, half: true },
  { name: "notes", label: "Where are you going? (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Reserve an EV"
    sub="First time in an EV? A 10-minute handover covers regenerative braking, charging and the app."
    fields={fields(preset)}
    submit="Reserve"
    success="Charged and waiting. Your booking details are on their way by email."
    side={<div className="mt-6 rounded-[18px] bg-white p-5"><p className="font-semibold">Deposit</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const evTable = <k.Table head={["EV", "Certified range", "Fast charge 10–80%", "Per day"]} rows={evs.map(([n, r, f, pr]) => [<b key="n" className="font-semibold">{n}</b>, r, f, pr])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="100% electric · Pune & Mumbai"
        title="Electric cars to rent, with the charging sorted."
        text="Every car leaves fully charged with a charging card. Tell us where you're going and we'll plan your stops. Bring it back at any charge above 20%."
        photo={p.hero}
        photo2={p.gallery[4]}
        actions={<><k.Btn href={k.ctaHref}>Reserve an EV</k.Btn><k.Btn href={to.services} kind="outline">See EVs & prices</k.Btn></>}
        note="From ₹2,600 a day"
      />
      <k.Strip items={[["From ₹2,600", "A day"], ["Free", "Charging at our hubs"], ["20%", "Return at any charge above"], ["10 min", "First-time handover"]]} />
      <k.Section tone="white">
        <k.H2 sub="Certified range. Real-world range is about 80% of this.">Choose by range</k.H2>
        <div className="mt-8">{evTable}</div>
      </k.Section>
      <k.Section>
        <k.Split photo={p.gallery[4]}>
          <k.H2>Charging, handled</k.H2>
          <div className="mt-6"><k.Ticks items={["Free charging card for public fast chargers, billed at cost", "Charging at our hubs is always free", "Route planned for you, with café and toilet stops", "Return at any charge above 20%, with no extra fee"]} /></div>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["EVs & prices", to.services]}>Ways to drive electric</k.H2>
        <div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>First time in an EV?</k.H2>
        <div className="mt-8"><k.Steps items={tips} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About GreenMile" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>Making electric the easy choice</k.H2>
          <k.Prose className="mt-5">
            <p>GreenMile rents only electric cars, from four hubs in Pune and Mumbai. We started because friends kept asking what it was like to drive an EV, and the honest answer was: easier than you think, once someone shows you.</p>
            <p>So every rental includes a proper handover, a charged car, a charging card and a route plan for longer trips.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["100%", "Electric fleet"], ["4", "Hubs in Pune and Mumbai"], ["650 km", "Longest certified range"], ["24 hrs", "Charging help line"]]} />
      </k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.s.suv, p.s.luxury, p.cta]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="EVs & prices" crumb={[["EVs & prices"]]} photo={p.s.suv}><p className="mt-4 max-w-xl text-lg text-white/85">Four electric cars, each leaving fully charged with a charging card.</p></k.Banner>
      <k.Section>
        {evTable}
        <p className="mt-4 text-sm opacity-60">Prices per day, GST included. Hub charging free; public charging at cost. Deposit ₹5,000, or ₹15,000 for premium EVs.</p>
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
      <k.Banner title={s.name} crumb={[["EVs & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Reserve an EV" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Details</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "first-time-ev" ? <div className="mt-12"><k.H3>Tips</k.H3><div className="mt-4"><k.Steps items={tips} /></div></div> : <div className="mt-12"><k.H3>The fleet</k.H3><div className="mt-4">{evTable}</div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`gm-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More from GreenMile</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.ContactCards note="Hubs are open 8 am – 9 pm every day. The roadside and charging line runs 24 hours." />
        <div className="mt-12"><k.H3>Our hubs</k.H3><div className="mt-4"><k.Table head={["Hub", "City"]} rows={hubs.map(([h, c]) => [<b key="h" className="font-semibold">{h}</b>, c])} /></div></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="EV questions" crumb={[["FAQ"]]} photo={p.hero} />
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
