import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* AgroPure Foods, the website: a grain and pulse wholesaler in Indore. Off-white and field green, Lora headings, a trade layout: products with minimum lots, harvest calendar, quality checks and a bulk-enquiry form. */

const k = realSite({
  to, info, links,
  name: "AgroPure",
  sub: "Grains, pulses & spices · Indore",
  cta: "Send a bulk enquiry",
  head: "font-lora",
  colors: { ac: "#3f7d20", acDark: "#326419", ink: "#1d2a14", bg: "#f8f8f1", soft: "#eaeedb", dark: "#1d2a14" },
  radius: "8px",
  button: "999px",
  header: "bar",
  top: "Daily rate sheet on WhatsApp · Free 1 kg samples for registered buyers · Ex-Indore warehouse",
  whatsapp: true,
  about: "A food processor and agri wholesaler in Indore: cleaned, graded and sortexed rice, wheat, pulses, spices, maize and oilseeds for processors, exporters and institutions.",
  where: "Plant and warehouse on Sanwer Road, Indore.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "product", label: "Product", type: "select" as const, options: ["Basmati rice", "Wheat & atta", "Pulses", "Whole spices", "Maize & oilseeds", "Private label"], defaultValue: (["Basmati rice", "Wheat & atta", "Pulses", "Whole spices", "Maize & oilseeds", "Private label"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "buyer", label: "You are a", type: "select" as const, options: ["Food processor", "Exporter", "Wholesaler", "Institution / caterer"], half: true },
  { name: "tonnes", label: "Quantity (tonnes)", type: "number" as const, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Bulk enquiry & samples"}
    sub={"1 kg samples couriered free to registered buyers. Daily rate sheet by WhatsApp."}
    fields={fields(preset)}
    submit={"Send enquiry"}
    success={"Thank you. Our trade desk will WhatsApp today's rates and arrange samples."}
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">{"Forward contracts"}</p><p className="mt-1 opacity-75">{"Book 60 days ahead of harvest for the best rates."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"What we supply"} items={[["Basmati rice", "1121 Sella, Pusa, Traditional", "Lots from 25 t"], ["Wheat & atta", "MP Sharbati, Lokwan, chakki atta", "Lots from 20 t"], ["Pulses", "Toor, moong, chana, masoor dal", "Lots from 10 t"], ["Whole spices", "Cumin, coriander, turmeric fingers", "Lots from 5 t"], ["Maize", "Feed and starch grade, under 14% moisture", "Lots from 50 t"], ["Oilseeds", "Mustard, soybean, groundnut", "Lots from 20 t"]]} note={"Full lots shown, ex-Indore warehouse. Domestic buyers can order from 1 tonne per product; export from one 20-ft container."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Grains, pulses & spices · Indore"} title={"From farmer groups to your factory floor."} text={"Cleaned, graded and sortexed grains, pulses and spices for food processors, exporters and institutional buyers, traced from farm cluster to bag."} photo={p.gallery[5]} photo2={p.gallery[3]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Send a bulk enquiry"}</k.Btn><k.Btn href={to.services} kind="outline">{"See products"}</k.Btn></>} note={"Free 1 kg samples of up to three products"} />
      <k.Strip items={[["1 tonne", "Minimum per product"], ["1 kg", "Free samples"], ["Daily", "Rate sheet on WhatsApp"], ["25–50 kg", "PP or jumbo bags"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Products", to.services]}>{"Products"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"Farm to pack, fully traced"}</k.H2><div className="mt-10"><k.Steps items={[["Sourced", "Direct from farmer producer organisations in MP and Rajasthan."], ["Checked", "Moisture-checked at the farm gate; farmers paid within 48 hours."], ["Processed", "Destoned, sortexed and graded in our Indore plant."], ["Shipped", "Bagged in 25–50 kg PP or jumbo bags, by rail, road or container."]]} /></div></k.Section>
      <k.Section><div><k.H3>{"Harvest calendar"}</k.H3><div className="mt-4"><k.Table head={["Crop", "Fresh arrivals"]} rows={[[<b key="t0" className="font-semibold">{"Wheat"}</b>, "March – May"], [<b key="t1" className="font-semibold">{"Basmati"}</b>, "October – December"], [<b key="t2" className="font-semibold">{"Maize"}</b>, "September – November"], [<b key="t3" className="font-semibold">{"Chana"}</b>, "February – April"], [<b key="t4" className="font-semibold">{"Mustard"}</b>, "February – March"], [<b key="t5" className="font-semibold">{"Turmeric"}</b>, "January – March"]]} /></div><p className="mt-3 text-sm opacity-60">{"Book forward contracts 60 days ahead for the best rates."}</p></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.tall}><k.H2>{"Quality you can trace"}</k.H2><div className="mt-6"><k.Ticks items={["Every lot moisture-tested below 12% before packing", "Optical sorting removes stones, husk and discoloured grain", "Pesticide residue and aflatoxin testing at an accredited third-party lab", "Batch codes link each bag to its farm cluster and harvest date", "FSSAI licensed"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our buyers"}</k.H2><div className="mt-10"><k.Reviews items={[["Consistent chana lots, with lab reports that match our own testing.", "QA head, snack manufacturer"], ["Private-label atta in our bags, with labelling handled for us.", "Owner, retail chain"], ["The daily rate sheet makes forward buying simple.", "Procurement, institutional caterer"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About AgroPure"} crumb={[["About us"]]} photo={p.gallery[5]} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Clean grain, honestly traced"}</k.H2>
          <k.Prose className="mt-5"><p>{"AgroPure buys grains, pulses, spices and oilseeds directly from farmer producer organisations in Madhya Pradesh and Rajasthan, and cleans, sorts and grades them in our plant in Indore."}</p><p>{"Every lot is moisture-tested, optically sorted and tested for pesticide residues and aflatoxin at an accredited lab. Batch codes on every bag trace it back to the farm cluster and harvest date, and farmers are paid within 48 hours of delivery."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["48 hours", "Farmers paid within"], ["<12%", "Moisture before packing"], ["Batch-coded", "Every bag"], ["1–50 kg", "Private-label packs"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[2], p.s.warehouse, p.about]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Products"} crumb={[["Products"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Rice, wheat and atta, pulses, spices, maize and oilseeds, plus private labelling."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Harvest calendar"}</k.H3><div className="mt-4"><k.Table head={["Crop", "Fresh arrivals"]} rows={[[<b key="t0" className="font-semibold">{"Wheat"}</b>, "March – May"], [<b key="t1" className="font-semibold">{"Basmati"}</b>, "October – December"], [<b key="t2" className="font-semibold">{"Maize"}</b>, "September – November"], [<b key="t3" className="font-semibold">{"Chana"}</b>, "February – April"], [<b key="t4" className="font-semibold">{"Mustard"}</b>, "February – March"], [<b key="t5" className="font-semibold">{"Turmeric"}</b>, "January – March"]]} /></div><p className="mt-3 text-sm opacity-60">{"Book forward contracts 60 days ahead for the best rates."}</p></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Products", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Send a bulk enquiry"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Quality you can trace"}</k.H3><div className="mt-4"><k.Ticks items={["Every lot moisture-tested below 12% before packing", "Optical sorting removes stones, husk and discoloured grain", "Pesticide residue and aflatoxin testing at an accredited third-party lab", "Batch codes link each bag to its farm cluster and harvest date", "FSSAI licensed"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ag-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other products"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.hero} />
      <k.Section><k.ContactCards note={"The trade desk is open Monday to Saturday, 9 am – 7 pm. Daily rates are sent by WhatsApp."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
