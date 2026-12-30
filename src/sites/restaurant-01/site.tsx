import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, menu, p, people, services, to, woods, words, type Service } from "./data";

/* Ember & Oak, the website: a wood-fire restaurant on Chapel Road, Bandra.
   Warm white and charcoal with an ember-orange accent, Barlow Condensed headings, a plain restaurant layout:
   tonight's menu with prices, hours and booking always close at hand. */

const k = realSite({
  to, info, links,
  name: "Ember & Oak",
  sub: "Wood-fire kitchen · Bandra West",
  cta: "Book a table",
  head: "font-barlow-condensed font-semibold uppercase tracking-wide",
  colors: { ac: "#c2410c", acDark: "#9a3412", ink: "#1c1713", bg: "#faf7f2", soft: "#f1ebe2", dark: "#1c1713" },
  radius: "6px",
  button: "4px",
  header: "dark",
  top: "Dinner Tuesday to Sunday, 7 pm – 12:30 am · Closed Mondays",
  whatsapp: true,
  about: "A wood-fire restaurant on Chapel Road, Bandra: small plates from the embers, big cuts over oak, a hearth counter and a small smoke bar.",
  where: "22 Chapel Road, Bandra West.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "booking", label: "What would you like to book?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "guests", label: "Guests", type: "number" as const, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "time", label: "Time", type: "time" as const, half: true },
  { name: "notes", label: "Allergies or occasion (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a table"
    sub="Tables for up to 6 need no advance. We hold your table for 15 minutes past your booking time."
    fields={fields(preset)}
    submit="Request a table"
    success="Thank you. We'll confirm your table on WhatsApp."
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">Groups and private dining</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const fullMenu = <div className="grid gap-12 md:grid-cols-3">{menu.map(([t, items]) => <k.PriceList key={t} title={t} items={items.map(([n, d, pr]) => [n, d || undefined, pr])} />)}</div>;
const team = people.map(([name, role, photo]) => ({ name, role, photo }));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Bandra West, Mumbai"
        title="Everything cooked on wood and fire."
        text="Small plates from the embers, dry-aged steaks and whole fish over oak, and desserts that meet the fire last. Dinner Tuesday to Sunday."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref} kind="light">Book a table</k.Btn><k.Btn href={to.service("dinner")} kind="ghost">See the menu</k.Btn></>}
      />
      <k.Strip items={[["7 pm – 12:30 am", "Tuesday to Sunday"], ["11:30 pm", "Last order"], ["48 seats", "Plus 8 at the counter"], ["No service charge", "Tips go to the team"]]} />
      <k.Section>
        <k.H2 sub="The menu changes with the market. Prices in ₹, GST extra." more={["Full menu & dining", to.services]}>Tonight&apos;s menu</k.H2>
        <div className="mt-10">{fullMenu}</div>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Ways to eat with us</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(1, 4)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <k.Split photo={people[0][2]} square>
            <k.H2>The kitchen</k.H2>
            <p className="mt-5 opacity-80">Chef {people[0][0]} cooks on three woods, each for a different job.</p>
          </k.Split>
          <div className="self-center"><k.Table head={["Wood", "Used for"]} rows={woods.map(([w, d]) => [<b key="w" className="font-semibold">{w}</b>, d])} /></div>
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 center>What guests say</k.H2>
        <div className="mt-10"><k.Reviews items={words} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About us" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={people[0][2]}>
          <k.H2>A kitchen with no gas</k.H2>
          <k.Prose className="mt-5">
            <p>Ember &amp; Oak cooks everything on wood and charcoal. Chef {people[0][0]} keeps the fire going from the afternoon: oak for the long, slow lamb shoulder, mango wood for fish and vegetables, and coconut husk for flatbreads.</p>
            <p>The menu is short and changes with the market. Sit at the hearth counter to watch the cooking, or have a smoked old fashioned at the bar while you wait.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>The team</k.H2>
        <div className="mt-8 max-w-3xl"><k.Team items={team} /></div>
      </k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[1], p.gallery[2]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Menu & dining" crumb={[["Menu & dining"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Tonight&apos;s menu, the hearth counter, large-format dishes, the bar and private dining.</p></k.Banner>
      <k.Section>
        {fullMenu}
        <p className="mt-6 text-sm opacity-60">Prices in ₹, GST extra. About half the small plates are vegetarian; ask for a vegetarian main.</p>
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
      <k.Banner title={s.name} crumb={[["Menu & dining", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Book a table" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "dinner" && <div className="mt-12"><k.H3>Tonight&apos;s menu</k.H3><div className="mt-4">{fullMenu}</div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`eo-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More at Ember &amp; Oak</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note="Counter stools are released at 4 pm daily, and the bar is walk-in only." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[4]} />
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
