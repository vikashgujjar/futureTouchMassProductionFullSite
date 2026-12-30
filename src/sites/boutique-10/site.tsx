import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { bolts, faq, info, links, p, process, services, to, type Service } from "./data";

/* Rang Mahal Textiles, the website: a handloom cloth shop in Manek Chowk, Ahmedabad, selling by the metre and in bulk.
   Cream and deep brown with a madder accent, Young Serif headings, a practical trade layout with per-metre prices. */

const k = realSite({
  to, info, links,
  name: "Rang Mahal Textiles",
  sub: "Handloom cloth by the metre · Manek Chowk, Ahmedabad",
  cta: "Ask for a trade quote",
  head: "font-young-serif",
  colors: { ac: "#a3302a", acDark: "#832520", ink: "#2a1a12", bg: "#fdf8ef", soft: "#f3e8d4", dark: "#2a1a12" },
  radius: "6px",
  button: "6px",
  header: "bar",
  top: "Cut from 1 metre · Trade discounts from 50 metres · Shipping across India",
  whatsapp: true,
  about: "A handloom cloth shop in Manek Chowk: ikat, ajrakh, bandhani, khadi and patola by the metre, ready sarees, trade and bulk orders, custom colourways and swatch books.",
  where: "Manek Chowk, Old City, Ahmedabad. Parking is easiest at the market's edge.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "topic", label: "What do you need?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? "Trade & bulk orders", half: true },
  { name: "metres", label: "Approximate metres", type: "number" as const, half: true },
  { name: "notes", label: "Weaves, colours and deadline (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Ask for a quote"
    sub="Tell us the weaves and quantity you need. Our trade desk replies within one working day."
    fields={fields(preset)}
    submit="Send enquiry"
    success="Thank you. Our trade desk will reply within one working day."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span className="opacity-70">{s.tag}</span> }));
const priceRows = bolts.map(([n, from, pr]): [string, string, string] => [n, from, pr]);
const tradeRows: [string, string, string][] = [["Retail", "Under 50 metres", "List price"], ["Trade", "From 50 metres", "12% off"], ["Bulk", "From 200 metres", "20% off"], ["Large orders", "From 500 metres", "Quoted per order"]];

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Manek Chowk, Ahmedabad"
        title="Handloom cloth, cut from one metre."
        text="Ikat, ajrakh, bandhani, khadi and patola, bought straight from the looms and sold by the metre, plus ready sarees and trade orders for designers and boutiques."
        photo={p.hero}
        photo2={p.gallery[4]}
        actions={<><k.Btn href={k.ctaHref}>Ask for a trade quote</k.Btn><k.Btn href={k.wa} kind="outline" external>WhatsApp us</k.Btn></>}
        note={<><span>Khadi from ₹380/m</span><span>Mon – Sat, 10 am – 8 pm</span></>}
      />
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2 sub="Prices per metre, including GST.">Today&apos;s prices</k.H2><div className="mt-6"><k.PriceList items={priceRows} note="Minimum cut is one metre." /></div></div>
          <div><k.H2 sub="Mixed weaves count together.">Trade prices</k.H2><div className="mt-6"><k.Table head={["", "Quantity", "Price"]} rows={tradeRows.map(([a, b, c]) => [<b key="a" className="font-semibold">{a}</b>, b, c])} /></div></div>
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["Fabrics & orders", to.services]}>What we offer</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>From yarn to bolt</k.H2>
        <div className="mt-8"><k.Steps items={process} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Rang Mahal" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>A cloth shop in the Old City</k.H2>
          <k.Prose className="mt-5">
            <p>Rang Mahal sells only handloom cloth, bought directly from weavers in Kutch, Jamnagar, Rajkot, Pochampally and Ponduru. Every tag names the village it came from, and we don&apos;t stock power-loom copies.</p>
            <p>Walk in and we&apos;ll cut from one metre on the brass rule at our counter. Designers and boutiques can order in bulk, ask for custom colourways or start with a swatch book.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["4,000+", "Bolts in the shop"], ["5", "Weaving clusters"], ["1 m", "Minimum cut"], ["1 day", "Trade desk replies"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.Gallery photos={[p.gallery[1], p.gallery[2], p.gallery[3]]} />
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Fabrics & orders" crumb={[["Fabrics & orders"]]} photo={p.gallery[4]}><p className="mt-4 max-w-xl text-lg text-white/85">Cloth by the metre, ready sarees, trade orders, custom colours and swatches.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Prices" items={priceRows} note={info.deposit} />
          <div><k.H3>Trade prices</k.H3><div className="mt-4"><k.Table head={["", "Quantity", "Price"]} rows={tradeRows.map(([a, b, c]) => [<b key="a" className="font-semibold">{a}</b>, b, c])} /></div></div>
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
      <k.Banner title={s.name} crumb={[["Fabrics & orders", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Ask for a quote" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Details</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`rm-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also at Rang Mahal</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="Open Monday to Saturday, 10 am – 8 pm. Closed on Sundays. Trade enquiries get a reply within one working day." /></k.Section>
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
