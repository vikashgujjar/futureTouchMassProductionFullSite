import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { compare, faq, info, links, p, services, team, to, type Service } from "./data";

/* Shine Lab, the website: a car detailing studio in Banjara Hills, Hyderabad.
   Off-white and teal, Syne + Urbanist, a clean studio layout with packages and prices up front. */

const k = realSite({
  to, info, links,
  name: "Shine Lab",
  sub: "Car detailing studio · Banjara Hills",
  cta: "Book a slot",
  head: "font-syne font-bold",
  colors: { ac: "#0e7c86", acDark: "#0a5f67", ink: "#0c0f14", bg: "#f5f5f4", soft: "#e7eeee", dark: "#0f1a1c" },
  radius: "12px",
  button: "999px",
  header: "bar",
  top: "Open Tue – Sun, 9 am – 7 pm · Drop-off by booked slot only",
  whatsapp: true,
  about: "A detailing studio in Banjara Hills for paint correction, ceramic coating, PPF and interiors. Indoor bays, paint measured before we polish.",
  where: "Road No. 12, Banjara Hills. Covered parking while you wait.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "car", label: "Car make & model", type: "text" as const, half: true },
  { name: "service", label: "Service", type: "select" as const, options: [...services.map((s) => s.name), "Not sure, advise me"], defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Preferred drop-off date", type: "date" as const, half: true },
  { name: "colour", label: "Car colour", type: "text" as const, half: true },
  { name: "notes", label: "Anything we should look at? (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a slot"
    sub="Tell us about the car. We'll confirm the drop-off time and price on WhatsApp, usually the same day."
    fields={fields(preset)}
    submit="Request a slot"
    success="Thanks. We'll message you on WhatsApp to confirm the slot."
    side={<div className="mt-6 rounded-[12px] bg-white p-5"><p className="font-semibold">Prefer to chat?</p><a href={k.wa} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xl font-bold text-[#0e7c86]">WhatsApp {info.phone}</a><p className="mt-1 text-sm opacity-70">Send photos of the car for a quick quote</p></div>}
  />
);
const people = team.map((t) => ({ name: t.n, role: t.r, photo: t.photo }));
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span><b className="font-semibold">{s.price}</b> <span className="opacity-60">· {s.days}</span></span> }));
const compareTable = <k.Table head={["", "Wax", "Sealant", "Ceramic"]} rows={compare.map(([a, ...v]) => [<b key="a" className="font-semibold">{a}</b>, ...v])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Car detailing studio · Hyderabad"
        title="Paint correction, ceramic coating and PPF in Banjara Hills."
        text="We measure your paint before we touch it, work in indoor bays, and show you the before-and-after gloss readings. Book a slot and drop the car off; most jobs take one to three days."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a slot</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note={<><span>Paint depth measured first</span><span>Indoor, dust-free bays</span><span>Warranty on coatings & PPF</span></>}
      />
      <k.Strip items={[["Paint correction from ₹8,500", "One day"], ["Ceramic coating from ₹32,000", "Two layers, 3-year warranty"], ["Full-body PPF from ₹1.6 L", "10-year warranty"]]} />
      <k.Section>
        <k.H2 sub="Prices for a hatchback or sedan. SUVs are quoted on WhatsApp." more={["All services & prices", to.services]}>Our services</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="The three most common ways to protect paint, side by side.">Wax, sealant or ceramic?</k.H2>
        <div className="mt-8">{compareTable}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.tall}>
          <k.H2>Why we measure before we polish</k.H2>
          <k.Prose className="mt-4"><p>Factory clear coat is only 35–50 microns thick. A paint gauge reading on every panel tells us how much we can safely correct, and where earlier repaints are. If a scratch is too deep to polish out, we tell you before we start.</p></k.Prose>
          <div className="mt-6"><k.Ticks items={["Snow foam and two-bucket wash, never a brush", "Iron and tar removal before any polish", "Gloss readings logged before and after", "Cured under infrared lamps, indoors"]} /></div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Shine Lab" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>A small studio that takes its time</k.H2>
          <k.Prose className="mt-5">
            <p>Sai Kiran Reddy started Shine Lab after years of fixing swirl marks left by quick washes. The studio takes a limited number of cars each week, so each one gets the hours a proper correction needs.</p>
            <p>Every car is booked into a slot, worked on indoors and handed back with notes on how to wash it. Coated cars come back every year for a free inspection that keeps the warranty active.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["3 years", "Ceramic coating warranty"], ["10 years", "PPF warranty"], ["Indoor", "Dust-free, lit bays"], ["Tue – Sun", "Open 9 am – 7 pm"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2 sub="The detailers who will work on your car.">Our team</k.H2>
        <div className="mt-10 max-w-3xl"><k.Team items={people} /></div>
      </k.Section>
      <k.Section>
        <k.H2>From the studio</k.H2>
        <div className="mt-8"><k.Gallery photos={[p.gallery[1], p.gallery[2], p.s.detailing, p.gallery[4], p.gallery[3], p.cta]} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Services & prices" crumb={[["Services & prices"]]} photo={p.s.detailing}><p className="mt-4 max-w-xl text-lg text-white/85">Starting prices for a hatchback or sedan. Send photos on WhatsApp for an exact quote.</p></k.Banner>
      <k.Section><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Services" items={services.map((s) => [s.name, s.days, s.price])} note="Ceramic and PPF bookings need a 25% advance to hold the bay." />
          <div><k.H3>Wax, sealant or ceramic?</k.H3><div className="mt-4">{compareTable}</div></div>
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
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.price} · {s.days}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Price from" price={s.price} lines={[`Takes ${s.days}`, "Indoor, dust-free bay", "Aftercare notes included"]} button="Book this service" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>What it does to each layer</k.H3><div className="mt-4"><k.Table head={["Layer", "Effect"]} rows={s.layers.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>What&apos;s included</k.H3><div className="mt-4"><k.Ticks items={s.includes} cols /></div></div>
        <div className="mt-12"><k.H3>How we do it</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`sl-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note="The quickest way to a quote is a few photos of the car on WhatsApp." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.tall} />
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
