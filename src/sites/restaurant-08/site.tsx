import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { catchBoard, faq, info, links, p, services, styles, tide, to, type Service } from "./data";

/* Coastal Catch, the website: a seafood shack and deck on Candolim Beach Road, Goa.
   Sand and deep sea-blue with a coral accent, Abril Fatface headings, a beach-restaurant layout:
   today's catch with prices, cooking styles, the deck and table booking. */

const k = realSite({
  to, info, links,
  name: "Coastal Catch",
  sub: "Seafood & sunset deck · Candolim, Goa",
  cta: "Book a table",
  head: "font-abril",
  colors: { ac: "#d4533b", acDark: "#b0402b", ink: "#0f2f46", bg: "#fdfaf4", soft: "#f3ead9", dark: "#0f2f46" },
  radius: "12px",
  button: "999px",
  header: "bar",
  top: "Open daily, 12 noon – 11 pm · Live music Friday and Saturday from 6 pm",
  whatsapp: true,
  about: "A seafood restaurant and sunset deck on Candolim Beach Road: the day's catch cooked your way, signature plates, a feni bar and a private deck for groups.",
  where: "Candolim Beach Road, near Fort Aguada. Twenty steps from the water.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "booking", label: "Where would you like to sit?", type: "select" as const, options: ["Sunset deck", "Indoor table", "Private deck"], defaultValue: preset === "The private deck" ? "Private deck" : "Sunset deck", half: true },
  { name: "guests", label: "Guests", type: "number" as const, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "time", label: "Time", type: "time" as const, half: true },
  { name: "notes", label: "Allergies or occasion (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a table"
    sub="Book early for the deck at sunset. Indoor tables are often free for walk-ins."
    fields={fields(preset)}
    submit="Request a table"
    success="Thank you. We'll confirm on WhatsApp."
    side={<div className="mt-6 rounded-[12px] bg-white p-5"><p className="font-semibold">Private deck</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const catchList = <k.PriceList title="Today's catch" items={catchBoard.map(([n, from, how, pr]) => [n, `${from} · ${how}`, pr])} note="Priced by weight, for two. When a fish sells out, it comes off the board." />;
const styleTable = <k.Table head={["Style", "How it's cooked", "Heat"]} rows={styles.map(([, n, d, h]) => [<b key="n" className="font-semibold">{n}</b>, d, h === 0 ? "Mild" : h === 1 ? "Medium" : h === 2 ? "Hot" : "Very hot"])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Candolim Beach Road, Goa"
        title="Today's catch, cooked the way you like."
        text="Fish and shellfish from small boats at the jetty, chalked on the board by 6:40 am and never frozen. Eat on the deck at sunset, twenty steps from the water."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref} kind="light">Book a table</k.Btn><k.Btn href={k.wa} kind="ghost" external>WhatsApp us</k.Btn></>}
      />
      <k.Strip items={[["12 noon – 11 pm", "Open daily"], ["6 – 7 pm", "Golden hour on the deck"], ["Fri & Sat", "Live music from 6 pm"], ["Never frozen", "Fish off the boats by 6 am"]]} />
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {catchList}
          <div><k.H3>Pick a cooking style</k.H3><div className="mt-4">{styleTable}</div></div>
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["Menu & deck", to.services]}>Eat and drink with us</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(1, 4)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>From boat to plate</k.H2>
        <div className="mt-8"><k.Steps items={tide.map(([t, h, d]) => [`${t} · ${h}`, d])} /></div>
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
        <k.Split photo={p.gallery[0]}>
          <k.H2>A seafood shack done properly</k.H2>
          <k.Prose className="mt-5">
            <p>Every morning we buy fish by fish from small boats at the jetty, never from trawlers. By 6:40 am the catch is on crushed ice and the prices are chalked on the board.</p>
            <p>Choose your fish, choose how you&apos;d like it cooked, and eat on our teak deck or indoors. Children are welcome till 9 pm.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["40", "Seats on the deck"], ["20 steps", "To the water"], ["6:40 am", "Board updated"], ["0", "Frozen fish"]]} />
      </k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[1], p.gallery[2], p.gallery[3]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Menu & deck" crumb={[["Menu & deck"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">The daily catch, signature plates, the sunset deck, the private deck and the feni bar.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {catchList}
          <div><k.H3>Cooking styles</k.H3><div className="mt-4">{styleTable}</div><p className="mt-6 text-sm opacity-60">Prices in ₹, GST extra. Private deck set menus from ₹2,800 per guest.</p></div>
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
      <k.Banner title={s.name} crumb={[["Menu & deck", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Book a table" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "daily-catch" && <div className="mt-12">{catchList}</div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`cc-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More at Coastal Catch</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="Open every day, 12 noon – 11 pm. Book ahead for the deck at sunset." /></k.Section>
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
