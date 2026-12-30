import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, footprint, info, journal, links, p, pieces, services, to, type Service } from "./data";

/* Linen Loom, the website: a handloom linen label with a studio in Assagao, Goa and a store in Indiranagar, Bengaluru.
   Off-white and indigo with a madder accent, Zilla Slab headings, a quiet shop layout with free mending up front. */

const k = realSite({
  to, info, links,
  name: "Linen Loom",
  sub: "Handloom linen & khadi · Goa and Bengaluru",
  cta: "Visit the store",
  head: "font-zilla font-semibold",
  colors: { ac: "#a4452c", acDark: "#843621", ink: "#26365c", bg: "#f9f7f2", soft: "#eeeadf", dark: "#1e2a48" },
  radius: "8px",
  button: "8px",
  header: "bar",
  top: "Free mending for life on every piece · Delivery across India in 3–6 working days",
  whatsapp: true,
  about: "Handwoven linen and khadi clothes, naturally dyed and finished in our Assagao workshop. Free mending for life, and take-back credit when you're done with a piece.",
  where: "Store: 12th Main, Indiranagar, Bengaluru. Studio: Assagao, North Goa, open Saturdays.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "topic", label: "What's it about?", type: "select" as const, options: [...services.map((s) => s.name), "An order", "Sizing"], defaultValue: preset ?? services[0].name, half: true },
  { name: "where", label: "Store or studio", type: "select" as const, options: ["Bengaluru store", "Assagao studio", "Online"], half: true },
  { name: "notes", label: "Message (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Get in touch"
    sub="Questions about sizing, an order, a mend or a studio visit. We reply within two working days."
    fields={fields(preset)}
    submit="Send message"
    success="Thank you. We'll reply within two working days."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const shop = pieces.map(([t, d, pr, , photo]) => ({ title: t, text: d, photo, meta: <b className="font-semibold">{pr}</b> }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Handloom linen & khadi · made in Goa"
        title="Clothes woven by hand, mended free for life."
        text="Shirts, dresses and trousers in handwoven linen and khadi, naturally dyed and finished in our Assagao workshop. Each style is made in a run of 40."
        photo={p.hero}
        photo2={p.gallery[0]}
        actions={<><k.Btn href={to.service("monsoon-edit")}>Shop the monsoon edit</k.Btn><k.Btn href={to.contact} kind="outline">Visit the store</k.Btn></>}
        note={<><span>Shirts from ₹4,200</span><span>Returns within 7 days</span><span>Plastic-free packaging</span></>}
      />
      <k.Section>
        <k.H2 sub="Prices include GST. True to size with a relaxed fit." more={["Shop & services", to.services]}>In the shop now</k.H2>
        <div className="mt-10"><k.Cards items={shop} cols={4} aspect="aspect-[4/5]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={footprint.map(([a, b]) => [a, b])} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>More than a shop</k.H2>
        <div className="mt-10"><k.Cards items={cards(services.slice(1))} cols={4} aspect="aspect-square" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>From the journal</k.H2>
        <div className="mt-8"><k.Cards items={journal.map(([t, m, photo]) => ({ title: t, photo, meta: <span className="opacity-60">{m}</span> }))} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Linen Loom" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[3]}>
          <k.H2>From the loom to your wardrobe</k.H2>
          <k.Prose className="mt-5">
            <p>We buy handwoven linen and khadi directly from weaving families in Phulia, Ponduru and Bhagalpur. The cloth is dyed with indigo, harda and madder, then cut and finished by hand in our Assagao workshop.</p>
            <p>We make each style in a run of 40 and mend every piece free for as long as you own it. When you&apos;re done with something, send it back for credit and we&apos;ll find it a new home.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>How a piece is made</k.H2>
        <div className="mt-8"><k.Steps items={services[0].steps} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Facts items={footprint.map(([a, b]) => [a, b])} />
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Shop & services" crumb={[["Shop & services"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">The current collection, free mending, take-back credit and studio visits.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="The monsoon edit" items={pieces.map(([t, d, pr]) => [t, d, pr])} note={info.deposit} />
          <div><k.H3>With every piece</k.H3><div className="mt-4"><k.Ticks items={["Free mending, for life", "Returns within 7 days, unworn with tag", "Take-back credit of 20% when you're done", "Delivery in 3–6 working days", "Plastic-free packaging"]} /></div></div>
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
      <k.Banner title={s.name} crumb={[["Shop & services", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Get in touch" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>How it works</k.H3><div className="mt-4"><k.Steps items={s.steps} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ll-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also at Linen Loom</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note="The Bengaluru store is open Tuesday to Sunday. The Assagao studio opens to visitors on Saturdays, 10 am – 4 pm." /></k.Section>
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
