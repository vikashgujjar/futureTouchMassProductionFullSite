import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { care, faq, info, links, p, people, promises, services, to, type Service } from "./data";

/* Kala Accessories, the website: a jewellery and leather salon on Park Street, Kolkata.
   Ivory and deep emerald, Italiana headings, a jeweller's layout with marked prices, purity promises and care advice. */

const k = realSite({
  to, info, links,
  name: "Kala Accessories",
  sub: "Fine jewellery & leather · Park Street, Kolkata",
  cta: "Book a private viewing",
  head: "font-italiana",
  colors: { ac: "#1f5546", acDark: "#163f34", ink: "#1d1a17", bg: "#fbf9f5", soft: "#f0ebe2", dark: "#18221f" },
  radius: "4px",
  button: "999px",
  header: "center",
  top: "Hallmarked gold · Free resizing within 60 days · Same-day insured delivery in Kolkata",
  whatsapp: true,
  about: "A jewellery and leather salon on Park Street: engagement and bridal pieces, everyday gold, hand-stitched leather, gifting, and care, resizing and buy-back.",
  where: "22 Park Street, Kolkata. Private viewings by appointment, any day.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "What are you looking for?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Preferred day", type: "date" as const, half: true },
  { name: "budget", label: "Budget (optional)", type: "select" as const, options: ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2 L", "Above ₹2 L"], half: true },
  { name: "notes", label: "Message (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a private viewing"
    sub="A free one-to-one hour in our salon with a tray laid out for you. Or simply walk in during opening hours."
    fields={fields(preset)}
    submit="Request a viewing"
    success="Thank you. We'll call to confirm your viewing."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const allPieces = services.flatMap((s) => s.pieces.map(([t, pr, photo]) => ({ title: t, photo, kicker: s.name, meta: <b className="font-semibold">{pr}</b> }))).filter((x, i, all) => all.findIndex((y) => y.title === x.title) === i);
const team = people.map(([name, role, photo]) => ({ name, role, photo }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Park Street, Kolkata"
        title="Fine jewellery, chosen stone by stone."
        text="Engagement rings, everyday gold and hand-stitched leather. Every gold piece is hallmarked, larger diamonds come with a lab certificate, and we'll explain exactly what you're buying."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a private viewing</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note={<><span>Mon – Sat, 11 am – 8 pm</span><span>Sunday, 12 – 6 pm</span></>}
      />
      <k.Section tone="white">
        <k.Facts items={promises.map(([a, b]) => [a, b])} />
      </k.Section>
      <k.Section>
        <k.H2 sub="A few pieces in the salon now. Prices include GST." more={["Jewellery & services", to.services]}>In the salon</k.H2>
        <div className="mt-10"><k.Cards items={allPieces.slice(0, 4)} cols={4} aspect="aspect-square" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>What we offer</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={people[0][2]}>
          <k.H2>Every stone chosen by hand</k.H2>
          <k.Prose className="mt-5">
            <p>{people[0][0]} buys every stone herself, and our bench jeweller {people[1][0]} sets, sizes and repairs them in the workshop behind the salon.</p>
            <p>Bring your pieces in once a year for a free clean and prong check.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Kala" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={people[0][2]}>
          <k.H2>A small salon on Park Street</k.H2>
          <k.Prose className="mt-5">
            <p>Kala is a jewellery salon, not a showroom. We keep a small collection of pieces we love, explain cut, clarity, carat and karat in plain language, and never rush a decision.</p>
            <p>Our workshop resizes, engraves, cleans and repairs, and we buy back Kala gold at 80% of its value at the day&apos;s rate.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Our people</k.H2>
        <div className="mt-8 max-w-3xl"><k.Team items={team} round /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Caring for your jewellery</k.H2>
        <div className="mt-8"><k.Table head={["Tip", "Why"]} rows={care.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Jewellery & services" crumb={[["Jewellery & services"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Pieces in the salon now, plus custom work, resizing and buy-back.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Pieces and prices" items={services.flatMap((s) => s.pieces.map(([t, pr]): [string, string, string] => [t, s.name, pr])).filter((x, i, all) => all.findIndex((y) => y[0] === x[0]) === i)} note={info.deposit} />
          <div><k.H3>Our promises</k.H3><div className="mt-4"><k.Ticks items={["Hallmarked 18K and 22K gold", "Lab certificate for diamonds over 0.3 ct", "Free resizing within 60 days", "Free cleaning for life", "Buy-back at 80% of the day's gold rate"]} /></div></div>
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
      <k.Banner title={s.name} crumb={[["Jewellery & services", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Private viewing" price="Free" lines={["One-to-one, about an hour", "Any day, by appointment", "Chai or coffee on us"]} button="Book a viewing" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>Examples</k.H3><div className="mt-4"><k.Cards items={s.pieces.map(([t, pr, photo]) => ({ title: t, photo, meta: <b className="font-semibold">{pr}</b> }))} cols={2} aspect="aspect-square" /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ka-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also at Kala</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="Walk in during opening hours, or book a private viewing any day. Same-day insured delivery within Kolkata." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
