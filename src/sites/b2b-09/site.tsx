import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Metro Wholesale Supplies, the website: a business supplies wholesaler in Delhi. Light grey and red, Rubik, a catalogue layout: categories, a bulk price list with tier prices, how ordering works and an account form. */

const k = realSite({
  to, info, links,
  name: "Metro Wholesale",
  sub: "Business supplies · Delhi NCR",
  cta: "Open a business account",
  head: "font-rubik",
  colors: { ac: "#c81e1e", acDark: "#a31818", ink: "#1b1b1b", bg: "#f7f7f7", soft: "#ededed", dark: "#1b1b1b" },
  radius: "6px",
  button: "6px",
  header: "bar",
  top: "Free delivery on orders above ₹15,000 in Delhi NCR · Next-day delivery · Prices drop at 50 and 200 units",
  whatsapp: true,
  about: "A business supplies wholesaler in Okhla, New Delhi: safety gear, packaging, housekeeping, tools and office supplies, with tier pricing and next-day delivery across Delhi NCR.",
  where: "Okhla Industrial Area Phase II, New Delhi.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Business name", type: "text" as const, half: true },
  { name: "gstin", label: "GSTIN", type: "text" as const, half: true },
  { name: "category", label: "Main category", type: "select" as const, options: ["Safety & PPE", "Packaging", "Housekeeping", "Tools & welding", "Office supplies"], defaultValue: (["Safety & PPE", "Packaging", "Housekeeping", "Tools & welding", "Office supplies"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "spend", label: "Monthly spend", type: "select" as const, options: ["Under ₹50,000", "₹50,000 – ₹2 lakh", "₹2 – 10 lakh", "Above ₹10 lakh"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Open a business account"}
    sub={"Unlock credit terms, contract pricing and your own ordering portal. Approval within 24 hours."}
    fields={fields(preset)}
    submit={"Apply for account"}
    success={"Application received. Our team will verify your GSTIN and activate your account within 24 hours."}
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">{"Who can apply?"}</p><p className="mt-1 opacity-75">{"Any registered business with a GST number: offices, retailers, restaurants, schools and contractors."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Business supplies · Delhi NCR"} title={"Everything your business runs on, at wholesale prices."} text={"Safety gear, packaging, housekeeping, tools and office supplies for factories, warehouses and offices, with prices that drop at 50 and 200 units and one monthly invoice."} photo={p.gallery[2]} photo2={p.gallery[0]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Open a business account"}</k.Btn><k.Btn href={to.services} kind="outline">{"Browse categories"}</k.Btn></>} note={"Orders before 4 pm dispatch the same evening"} />
      <k.Strip items={[["4,000+", "Products"], ["Next day", "Delivery in Delhi NCR"], ["₹15,000+", "Free delivery"], ["30 days", "Credit for verified accounts"]]} />
      <k.Section><k.H2 more={["Catalogue", to.services]}>{"Shop by category"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section><div><k.H3>{"Bulk price list (bestsellers)"}</k.H3><div className="mt-4"><k.Table head={["Item", "1–49", "50–199", "200+"]} rows={[[<b key="t0" className="font-semibold">{"Safety helmet, ISI, ratchet"}</b>, "₹245", "₹219", "₹189"], [<b key="t1" className="font-semibold">{"Nitrile gloves, box of 100"}</b>, "₹420", "₹385", "₹349"], [<b key="t2" className="font-semibold">{"Hi-vis reflective vest"}</b>, "₹139", "₹119", "₹99"], [<b key="t3" className="font-semibold">{"Stretch film, 23 micron, 500 mm"}</b>, "₹690", "₹640", "₹595"], [<b key="t4" className="font-semibold">{"BOPP tape, 48 mm × 65 m"}</b>, "₹42", "₹37", "₹33"], [<b key="t5" className="font-semibold">{"5-ply carton, 18×12×12 in"}</b>, "₹58", "₹51", "₹46"], [<b key="t6" className="font-semibold">{"Floor cleaner concentrate, 5 L"}</b>, "₹520", "₹470", "₹430"], [<b key="t7" className="font-semibold">{"Garbage bags, 30×37 in, 50 pcs"}</b>, "₹165", "₹148", "₹132"], [<b key="t8" className="font-semibold">{"A4 copier paper, 75 gsm, 500 sheets"}</b>, "₹285", "₹262", "₹245"]]} /></div><p className="mt-3 text-sm opacity-60">{"Prices per unit, excluding GST. Full catalogue on request."}</p></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How ordering works"}</k.H2><div className="mt-10"><k.Steps items={[["Open an account", "GST number and a 2-minute form, approved within 24 hours."], ["Build your list", "Search the catalogue, see tier prices and add to your quote list."], ["Confirm & pay", "Pay online, or use 30-day credit once your account qualifies."], ["Next-day delivery", "Orders before 4 pm dispatch the same evening across the metro."]]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[0]}><k.H2>{"Why businesses order from us"}</k.H2><div className="mt-6"><k.Ticks items={["Our own delivery fleet across Delhi NCR; 3-day shipping pan-India", "One monthly invoice across all your sites and cost centres", "A named account manager for buyers above ₹2 lakh a month", "Unopened stock returnable within 14 days for a full credit note", "Contract pricing for regular buyers"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our customers"}</k.H2><div className="mt-10"><k.Reviews items={[["One order covers PPE for three sites, on one invoice.", "Admin manager, manufacturing company, Manesar"], ["Tape and cartons arrive the next morning, every time.", "Warehouse lead, e-commerce seller"], ["The tier prices made it easy to justify buying in bulk.", "Office manager, Noida"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Metro Wholesale"} crumb={[["About us"]]} photo={p.hero} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>{"One supplier for the everyday"}</k.H2>
          <k.Prose className="mt-5"><p>{"Metro Wholesale Supplies stocks more than 4,000 products that factories, warehouses, offices and shops buy every month: safety gear, packaging, housekeeping supplies, tools and office supplies."}</p><p>{"Prices drop automatically at 50 and 200 units, orders placed before 4 pm leave our Okhla warehouse the same evening, and businesses with several sites get one consolidated monthly invoice."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["4,000+", "Products"], ["4 pm", "Same-evening dispatch cut-off"], ["14 days", "Returns on unopened stock"], ["1", "Monthly invoice"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[5], p.s.warehouse, p.tall]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Catalogue"} crumb={[["Catalogue"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Safety and PPE, packaging, housekeeping, tools and welding, and office supplies."}</p></k.Banner>
      <k.Section><div><k.H3>{"Bulk price list (bestsellers)"}</k.H3><div className="mt-4"><k.Table head={["Item", "1–49", "50–199", "200+"]} rows={[[<b key="t0" className="font-semibold">{"Safety helmet, ISI, ratchet"}</b>, "₹245", "₹219", "₹189"], [<b key="t1" className="font-semibold">{"Nitrile gloves, box of 100"}</b>, "₹420", "₹385", "₹349"], [<b key="t2" className="font-semibold">{"Hi-vis reflective vest"}</b>, "₹139", "₹119", "₹99"], [<b key="t3" className="font-semibold">{"Stretch film, 23 micron, 500 mm"}</b>, "₹690", "₹640", "₹595"], [<b key="t4" className="font-semibold">{"BOPP tape, 48 mm × 65 m"}</b>, "₹42", "₹37", "₹33"], [<b key="t5" className="font-semibold">{"5-ply carton, 18×12×12 in"}</b>, "₹58", "₹51", "₹46"], [<b key="t6" className="font-semibold">{"Floor cleaner concentrate, 5 L"}</b>, "₹520", "₹470", "₹430"], [<b key="t7" className="font-semibold">{"Garbage bags, 30×37 in, 50 pcs"}</b>, "₹165", "₹148", "₹132"], [<b key="t8" className="font-semibold">{"A4 copier paper, 75 gsm, 500 sheets"}</b>, "₹285", "₹262", "₹245"]]} /></div><p className="mt-3 text-sm opacity-60">{"Prices per unit, excluding GST. Full catalogue on request."}</p></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Catalogue", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Open a business account"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Why businesses order from us"}</k.H3><div className="mt-4"><k.Ticks items={["Our own delivery fleet across Delhi NCR; 3-day shipping pan-India", "One monthly invoice across all your sites and cost centres", "A named account manager for buyers above ₹2 lakh a month", "Unopened stock returnable within 14 days for a full credit note", "Contract pricing for regular buyers"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`mw-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other categories"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[0]} />
      <k.Section><k.ContactCards note={"Orders and support Monday to Saturday, 9 am – 7 pm. Orders before 4 pm dispatch the same evening."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.s.warehouse} />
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
