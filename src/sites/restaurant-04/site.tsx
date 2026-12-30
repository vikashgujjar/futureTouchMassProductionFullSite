import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { bowls, broth, faq, info, links, p, services, to, toppings, type Service } from "./data";

/* Kōji Ramen Bar, the website: a twelve-stool ramen counter in Kamala Mills, Lower Parel.
   Off-white and near-black with a chilli-red accent, Archivo Black headings, a simple counter-restaurant layout:
   the four bowls with prices, toppings, hours and stool booking. */

const k = realSite({
  to, info, links,
  name: "Kōji Ramen Bar",
  sub: "Ramen counter · Kamala Mills, Lower Parel",
  cta: "Book stools",
  head: "font-archivo-black",
  colors: { ac: "#c8321e", acDark: "#a32716", ink: "#141414", bg: "#faf8f4", soft: "#efe9df", dark: "#141414" },
  radius: "4px",
  button: "4px",
  header: "dark",
  top: "Open till midnight Sun – Wed and till 2 am Thu – Sat · Walk-ins welcome",
  whatsapp: true,
  about: "A twelve-stool ramen counter in Kamala Mills: four bowls, an 18-hour tonkotsu broth, gyoza and toppings, open late Thursday to Saturday.",
  where: "Kamala Mills compound, Lower Parel.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "booking", label: "Booking", type: "select" as const, options: ["Counter stools", "Book the whole counter"], defaultValue: preset === "Book the whole counter" ? preset : "Counter stools", half: true },
  { name: "guests", label: "Guests", type: "number" as const, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "time", label: "Time", type: "time" as const, half: true },
  { name: "notes", label: "Allergies (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book stools"
    sub="Walk-ins are always welcome. Booking holds up to four stools for ten minutes past your slot."
    fields={fields(preset)}
    submit="Book"
    success="Done. We'll confirm on WhatsApp."
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">Whole counter</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const bowlList = <k.PriceList title="Ramen" items={bowls.map(([, , n, d, pr]) => [n, d, pr])} note="Prices in ₹, GST extra. Noodles are wheat; the shio can be served with rice." />;
const toppingList = <k.PriceList title="Toppings & sides" items={toppings.map(([n, pr]) => [n, undefined, pr])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Kamala Mills, Lower Parel"
        title="Four bowls of ramen. Twelve stools."
        text="An 18-hour pork bone tonkotsu, a classic shoyu, a spicy miso and a vegetarian shio, served at the counter. Open till 2 am Thursday to Saturday."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book stools</k.Btn><k.Btn href={to.services} kind="outline">See the menu</k.Btn></>}
        note={<><span>Bowls from ₹540</span><span>Noodle refill ₹110</span><span>No service charge</span></>}
      />
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {bowlList}
          {toppingList}
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["Menu & booking", to.services]}>At the counter</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(1, 4)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.gallery[1]}>
          <k.H2>The 18-hour broth</k.H2>
          <div className="mt-6"><k.Steps items={broth} /></div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Kōji" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>A small counter, one thing done well</k.H2>
          <k.Prose className="mt-5">
            <p>Kōji is a ramen bar with twelve stools around an open kitchen. We make four bowls, and the tonkotsu broth boils for eighteen hours before it reaches you.</p>
            <p>Sit down, order, slurp. Ramen is best in the first five minutes, so we keep things quick and friendly, and Thursday to Saturday the kitchen stays open till 2 am.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["12", "Stools"], ["18 h", "Tonkotsu broth"], ["4", "Bowls"], ["2 am", "Thu – Sat"]]} />
      </k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[2], p.gallery[3], p.gallery[4]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Menu & booking" crumb={[["Menu & booking"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">The four bowls, toppings, late nights and booking the whole counter.</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{bowlList}{toppingList}</div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Menu & booking", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Book stools" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "four-bowls" && <div className="mt-12">{bowlList}</div>}
        {slug === "gyoza-and-sides" && <div className="mt-12">{toppingList}</div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`kj-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More at Kōji</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[2]} />
      <k.Section><k.ContactCards note="Walk-ins welcome. We hold booked stools for ten minutes past your slot." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[3]} />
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
