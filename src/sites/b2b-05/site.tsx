import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Shree Textile Mills, the website: an integrated textile mill and exporter. Warm cream and indigo, Playfair Display headings, a heritage trade layout: fabric range with minimums, fibre-to-roll process, history and a trade enquiry form. */

const k = realSite({
  to, info, links,
  name: "Shree Textile Mills",
  sub: "Spinning · Weaving · Export · Since 1952",
  cta: "Request swatch cards",
  head: "font-playfair",
  colors: { ac: "#233d7a", acDark: "#1b3060", ink: "#1a1d2b", bg: "#f7f4ec", soft: "#ebe5d6", dark: "#1a1d2b" },
  radius: "2px",
  button: "2px",
  header: "center",
  top: "Weaving since 1952 · FOB Nhava Sheva or CIF · Swatch cards for buying houses and brands",
  whatsapp: false,
  about: "An integrated textile mill in Ichalkaranji, weaving since 1952: cotton shirtings, dyed yarns, home textiles and greige fabric for brands and exporters.",
  where: "Mill in Ichalkaranji; offices in Bhiwandi and Mumbai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "country", label: "Country", type: "text" as const, half: true },
  { name: "fabric", label: "Interested in", type: "select" as const, options: ["Cotton shirtings", "Dyed yarns", "Home textiles", "Greige fabric"], defaultValue: (["Cotton shirtings", "Dyed yarns", "Home textiles", "Greige fabric"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "qty", label: "Approximate quantity", type: "text" as const, half: true },
  { name: "notes", label: "Counts, constructions or shades", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Trade enquiry"}
    sub={"Swatch cards and price lists for buying houses, garment exporters and home-textile brands."}
    fields={fields(preset)}
    submit={"Request swatch card"}
    success={"Thank you. Our export desk will send swatch cards and a price list within two working days."}
    side={<div className="mt-6 rounded-[2px] bg-white p-5"><p className="font-semibold">{"Export terms"}</p><p className="mt-1 opacity-75">{"FOB Nhava Sheva or CIF, by letter of credit or advance."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Fabric range"} items={[["Cotton shirtings", "40s – 120s: poplin, oxford, dobby", "From 3,000 m"], ["Dyed yarns", "Combed cotton 20s – 80s, dyed to shade", "From 500 kg"], ["Home textiles", "Sheeting, upholstery and drapery", "From 2,000 m"], ["Greige fabric", "Loom-state for processors", "From 10,000 m"]]} note={"Minimum order quantities shown. Price lists are sent with swatch cards."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Spinning · Weaving · Processing · Export"} title={"Seventy years of thread, woven into every metre."} text={"Cotton shirtings, dyed yarns, home textiles and greige fabric from our integrated mill in Ichalkaranji, for buying houses, garment exporters and home-textile brands."} photo={p.gallery[3]} actions={<><k.Btn href={k.ctaHref} kind="light">{"Request swatch cards"}</k.Btn><k.Btn href={to.services} kind="ghost">{"Our fabrics"}</k.Btn></>} />
      <k.Strip items={[["1952", "Weaving since"], ["380", "Air-jet looms"], ["60,000", "Spindles"], ["FOB / CIF", "Export terms"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Fabrics", to.services]}>{"Our fabric range"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"Fibre to finished roll"}</k.H2><div className="mt-10"><k.Steps items={[["Spinning", "Combed cotton yarn, 30s to 100s count."], ["Weaving", "380 air-jet looms running three shifts."], ["Dyeing & finishing", "Reactive and vat dyes, mercerising and sanforising, with an effluent treatment plant."], ["Inspection", "Four-point fabric inspection on every roll."]]} /></div></k.Section>
      <k.Section><div><k.H3>{"Our story"}</k.H3><div className="mt-4"><k.Table head={["Year", "Milestone"]} rows={[[<b key="t0" className="font-semibold">{"1952"}</b>, "Seth Ramnath Agarwal starts with 24 handlooms and a single dye vat in Bhiwandi"], [<b key="t1" className="font-semibold">{"1970s"}</b>, "Power looms and the first shipment of grey cloth abroad"], [<b key="t2" className="font-semibold">{"1990s"}</b>, "Spinning and processing added at Ichalkaranji, 60,000 spindles"], [<b key="t3" className="font-semibold">{"2010s"}</b>, "380 air-jet looms running three shifts"], [<b key="t4" className="font-semibold">{"Today"}</b>, "Exporting shirtings, yarns and home textiles worldwide"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[1]}><k.H2>{"Who we weave for"}</k.H2><div className="mt-6"><k.Ticks items={["Shirting brands: poplin, oxford and twill in over 1,200 shades", "Home-textile exporters: sateen and percale for bedding", "Uniform makers: poly-cotton blends tested for repeated industrial washing", "Processors: loom-state greige fabric"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our buyers"}</k.H2><div className="mt-10"><k.Reviews items={[["Shade consistency across lots is why we've stayed for years.", "Sourcing manager, shirting brand"], ["Swatch cards arrived in two days, and the price list was clear.", "Buyer, buying house, Bengaluru"], ["Reliable inspection reports on every roll.", "Quality head, home-textile exporter"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the mill"} crumb={[["About us"]]} photo={p.hero} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>{"Three generations at the loom"}</k.H2>
          <k.Prose className="mt-5"><p>{"Shree Textile Mills began in 1952, when Seth Ramnath Agarwal set up 24 handlooms and a single dye vat in Bhiwandi. Today the family runs an integrated mill in Ichalkaranji, with spinning, weaving, dyeing and finishing under one roof."}</p><p>{"Our 380 air-jet looms run three shifts, and every roll passes a four-point inspection before it is packed. We supply shirting brands, buying houses, home-textile exporters and uniform makers, FOB Nhava Sheva or CIF."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["1952", "Founded"], ["380", "Air-jet looms"], ["60,000", "Spindles"], ["4-point", "Inspection on every roll"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[4], p.s.factory]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Fabrics"} crumb={[["Fabrics"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Cotton shirtings, dyed yarns, home textiles and greige fabric."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Our story"}</k.H3><div className="mt-4"><k.Table head={["Year", "Milestone"]} rows={[[<b key="t0" className="font-semibold">{"1952"}</b>, "Seth Ramnath Agarwal starts with 24 handlooms and a single dye vat in Bhiwandi"], [<b key="t1" className="font-semibold">{"1970s"}</b>, "Power looms and the first shipment of grey cloth abroad"], [<b key="t2" className="font-semibold">{"1990s"}</b>, "Spinning and processing added at Ichalkaranji, 60,000 spindles"], [<b key="t3" className="font-semibold">{"2010s"}</b>, "380 air-jet looms running three shifts"], [<b key="t4" className="font-semibold">{"Today"}</b>, "Exporting shirtings, yarns and home textiles worldwide"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Fabrics", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Request swatch cards"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Fibre to finished roll"}</k.H3><div className="mt-4"><k.Steps items={[["Spinning", "Combed cotton yarn, 30s to 100s count."], ["Weaving", "380 air-jet looms running three shifts."], ["Dyeing & finishing", "Reactive and vat dyes, mercerising and sanforising, with an effluent treatment plant."], ["Inspection", "Four-point fabric inspection on every roll."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`st-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other fabrics"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note={"The export desk is open Monday to Saturday, 10 am – 6:30 pm IST."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[4]} />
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
