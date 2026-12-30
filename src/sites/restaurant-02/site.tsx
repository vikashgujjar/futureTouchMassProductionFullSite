import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, menu, p, people, services, spices, to, type Service } from "./data";

/* Masala Darbar, the website: a Mughlai restaurant in N-block, Connaught Place, since 1987.
   Cream and deep maroon with a saffron note, Prata headings, a family-restaurant layout: menu with prices,
   the Sunday thali, the private room and catering, with reservations always close. */

const k = realSite({
  to, info, links,
  name: "Masala Darbar",
  sub: "Mughlai kitchen · Connaught Place, since 1987",
  cta: "Reserve a table",
  head: "font-prata",
  colors: { ac: "#8c1c2b", acDark: "#6f1522", ink: "#1f1410", bg: "#fdf8ef", soft: "#f5e9d4", dark: "#2a1712" },
  radius: "8px",
  button: "6px",
  header: "bar",
  top: "Lunch 12 – 3:30 pm · Dinner 7 – 11:30 pm · Nawabi thali every Sunday",
  whatsapp: true,
  about: "A Mughlai restaurant in Connaught Place since 1987: kebabs, dum biryanis and slow-cooked gravies, a Sunday thali, a private dining room, weddings and corporate thali boxes.",
  where: "N-14, Connaught Place, outer circle. Nearest metro: Rajiv Chowk.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "booking", label: "What would you like to book?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "guests", label: "Guests", type: "number" as const, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "time", label: "Time", type: "time" as const, half: true },
  { name: "notes", label: "Allergies, occasion or event details (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Reserve a table"
    sub="Weekday lunch is usually fine as a walk-in. For weekend dinners and the Sunday thali, please reserve."
    fields={fields(preset)}
    submit="Request a reservation"
    success="Shukriya. We'll confirm your reservation on WhatsApp."
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">Events and catering</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, kicker: s.urdu, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const fullMenu = <div className="grid gap-12 md:grid-cols-3">{menu.map(([t, items]) => <k.PriceList key={t} title={t} items={items.map(([n, d, pr]) => [n, d || undefined, pr])} />)}</div>;
const team = people.map(([name, role, photo]) => ({ name, role, photo }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Connaught Place, New Delhi · since 1987"
        title="Kebabs, biryani and dal cooked overnight."
        text="Mughlai cooking from three generations of khansamas: galouti kebabs, dum biryanis and a dal that sits on coal all night. Lunch and dinner every day, and a Nawabi thali on Sundays."
        photo={p.hero}
        photo2={p.gallery[0]}
        actions={<><k.Btn href={k.ctaHref}>Reserve a table</k.Btn><k.Btn href={k.tel} kind="outline">Call {info.phone}</k.Btn></>}
        note={<><span>Lunch 12 – 3:30 pm</span><span>Dinner 7 – 11:30 pm</span><span>All meat halal</span></>}
      />
      <k.Section>
        <k.H2 sub="A few favourites. Prices in ₹, GST extra." more={["Menu & events", to.services]}>From the menu</k.H2>
        <div className="mt-10">{fullMenu}</div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Feasts, events and catering</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(1, 4)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={people[0][2]}>
          <k.H2>The kitchen</k.H2>
          <k.Prose className="mt-5">
            <p>{people[0][0]} leads the kitchen, and {people[1][0]}, the third generation of the family, runs the floor. The tandoor is fired with charcoal from 4 pm, and the murgh makhani is the family recipe from 1987.</p>
          </k.Prose>
          <div className="mt-6"><k.Btn href={to.about} kind="outline">Our story</k.Btn></div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Masala Darbar" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={people[0][2]}>
          <k.H2>Three generations in Connaught Place</k.H2>
          <k.Prose className="mt-5">
            <p>Masala Darbar opened in N-block in 1987 with a small dining room and a charcoal tandoor. The recipes have been handed down through the family&apos;s khansamas ever since.</p>
            <p>Mughlai food is rich rather than hot, and slow: the nihari braises for eight hours and the dal simmers overnight. Tell your server how much chilli you like and we&apos;ll adjust.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Our spices</k.H2>
        <div className="mt-8"><k.Table head={["Spice", "Where we use it"]} rows={spices.map(([, n, d]) => [<b key="n" className="font-semibold">{n}</b>, d])} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>The family</k.H2>
        <div className="mt-8 max-w-3xl"><k.Team items={team} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Menu & events" crumb={[["Menu & events"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">The à la carte menu, the Sunday thali, the Durbar room, weddings and corporate boxes.</p></k.Banner>
      <k.Section>
        {fullMenu}
        <p className="mt-6 text-sm opacity-60">Prices in ₹, GST extra. All our meat is halal.</p>
      </k.Section>
      <k.Section tone="soft">
        <k.PriceList title="Feasts and events" items={services.slice(1).map((s) => [s.name, s.facts.map(([a, b]) => `${a}: ${b}`).slice(0, 2).join(" · "), s.facts.find(([a]) => ["Price", "Feast", "From", "Advance"].includes(a))?.[1] ?? ""])} note={info.deposit} />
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
      <k.Banner title={s.name} crumb={[["Menu & events", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Reserve or enquire" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "the-darbar-menu" && <div className="mt-12"><k.H3>Favourites</k.H3><div className="mt-4">{fullMenu}</div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`md-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also at Masala Darbar</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="Walk in for weekday lunch. For weddings and corporate orders, call or send the form and our events team will reply." /></k.Section>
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
