import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Bharat Steel Traders, the website: a steel stockist in Navi Mumbai. Light grey, black and amber, Oswald headings, a trader layout: products and sizes, delivery times, processing and a bulk-enquiry form. */

const k = realSite({
  to, info, links,
  name: "Bharat Steel",
  sub: "Steel stockist · Since 1978",
  cta: "Get today's rate",
  head: "font-oswald",
  colors: { ac: "#b45309", acDark: "#924307", ink: "#151515", bg: "#f6f6f4", soft: "#ebe9e4", dark: "#151515" },
  radius: "2px",
  button: "2px",
  header: "dark",
  top: "Firm rates on WhatsApp within 2 working hours · Cut to size · Delivery across Maharashtra and Gujarat",
  whatsapp: true,
  about: "A steel stockist in Kalamboli Steel Market, Navi Mumbai since 1978: TMT, plates, coils, structurals, pipes and sheets, cut to size and delivered.",
  where: "Kalamboli Steel Market, Navi Mumbai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company / site", type: "text" as const, half: true },
  { name: "product", label: "Product", type: "select" as const, options: ["Plates & coils", "Pipes & tubes", "Structurals", "TMT bars", "Processing"], defaultValue: (["Plates & coils", "Pipes & tubes", "Structurals", "TMT bars", "Processing"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "tonnes", label: "Quantity (tonnes)", type: "number" as const, half: true },
  { name: "site", label: "Delivery location", type: "text" as const, half: true },
  { name: "sizes", label: "Sizes and grades", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Bulk enquiry"}
    sub={"Firm rates by WhatsApp within 2 working hours. Ask for our sales head, Rakesh Agarwal."}
    fields={fields(preset)}
    submit={"Get firm rate"}
    success={"Enquiry received. Our sales desk will WhatsApp you a firm rate within 2 working hours."}
    side={<div className="mt-6 rounded-[2px] bg-white p-5"><p className="font-semibold">{"Credit for contractors"}</p><p className="mt-1 opacity-75">{"Registered contractors can apply for credit terms."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Since 1978 · Kalamboli Steel Market, Navi Mumbai"} title={"Steel by the tonne, cut to size and delivered."} text={"TMT bars, plates, coils, structurals, pipes and sheets, with mill test certificates on every lot and delivery across Maharashtra and Gujarat in 48 hours."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Get today's rate"}</k.Btn><k.Btn href={to.services} kind="ghost">{"See products"}</k.Btn></>} />
      <k.Strip items={[["Since 1978", "In Kalamboli"], ["2 hours", "Firm rate on WhatsApp"], ["34 trucks", "Our own fleet"], ["48 hours", "Delivery in Maharashtra"]]} />
      <k.Section><k.H2 more={["Products", to.services]}>{"Products & processing"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section><div><k.H3>{"What we stock"}</k.H3><div className="mt-4"><k.Table head={["Product", "Sizes / grade"]} rows={[[<b key="t0" className="font-semibold">{"TMT bars Fe-550D"}</b>, "8–32 mm"], [<b key="t1" className="font-semibold">{"HR coil"}</b>, "IS 2062 E250, 1.6 – 12 mm"], [<b key="t2" className="font-semibold">{"MS plate"}</b>, "5–100 mm, including chequered"], [<b key="t3" className="font-semibold">{"MS angles, channels & beams"}</b>, "IS 2062"], [<b key="t4" className="font-semibold">{"ERW & GI pipe"}</b>, "IS 1239, ½ in – 24 in"], [<b key="t5" className="font-semibold">{"GP sheet"}</b>, "0.5 mm and up, Z120"]]} /></div><p className="mt-3 text-sm opacity-60">{"Rates change daily with the market. Ask for today's firm rate, ex-yard Kalamboli, excluding GST."}</p></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How ordering works"}</k.H2><div className="mt-10"><k.Steps items={[["Send your list", "Products, sizes and tonnes, by form, phone or WhatsApp."], ["Firm rate", "We WhatsApp a firm rate within 2 working hours."], ["Cut & load", "Plasma cut, sheared or bent to size in our yard."], ["Deliver", "Our own trucks, with crane unloading at site."]]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[0]}><k.H2>{"Why contractors buy from us"}</k.H2><div className="mt-6"><k.Ticks items={["Mill test certificates with every lot", "CNC plasma cutting and shearing in-house, with no wastage billed", "Our own fleet of 34 trucks, including trailers for 12 m lengths", "Credit terms for registered contractors", "Theoretical weights at 7.85 g/cc; actual mill weight may vary by ±2.5%"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our buyers"}</k.H2><div className="mt-10"><k.Reviews items={[["Rate on WhatsApp by 11, material at our Panvel site by evening.", "Site engineer, residential builder"], ["Plates cut to our drawing, so no scrap at site.", "Fabricator, Taloja"], ["Forty-five years of dealing and the weights always match the bill.", "Contractor, Thane"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Bharat Steel"} crumb={[["About us"]]} photo={p.hero} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Forty-five years in Kalamboli"}</k.H2>
          <k.Prose className="mt-5"><p>{"Bharat Steel Traders has supplied steel from Kalamboli Steel Market since 1978. We stock TMT bars, plates, coils, structurals, pipes and sheets, and sell to builders, contractors and fabricators across Maharashtra and Gujarat."}</p><p>{"Every lot ships with its mill test certificate. We cut, shear and bend to size in our yard so you pay only for the steel you use, and our own fleet of 34 trucks delivers within the city the same day for orders confirmed before noon."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["1978", "Founded"], ["34", "Trucks in our fleet"], ["Same day", "City delivery before noon"], ["±2.5%", "Mill weight tolerance"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.s.materials, p.gallery[4], p.cta]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Products"} crumb={[["Products"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Plates and coils, pipes and tubes, structurals and processing."}</p></k.Banner>
      <k.Section><div><k.H3>{"What we stock"}</k.H3><div className="mt-4"><k.Table head={["Product", "Sizes / grade"]} rows={[[<b key="t0" className="font-semibold">{"TMT bars Fe-550D"}</b>, "8–32 mm"], [<b key="t1" className="font-semibold">{"HR coil"}</b>, "IS 2062 E250, 1.6 – 12 mm"], [<b key="t2" className="font-semibold">{"MS plate"}</b>, "5–100 mm, including chequered"], [<b key="t3" className="font-semibold">{"MS angles, channels & beams"}</b>, "IS 2062"], [<b key="t4" className="font-semibold">{"ERW & GI pipe"}</b>, "IS 1239, ½ in – 24 in"], [<b key="t5" className="font-semibold">{"GP sheet"}</b>, "0.5 mm and up, Z120"]]} /></div><p className="mt-3 text-sm opacity-60">{"Rates change daily with the market. Ask for today's firm rate, ex-yard Kalamboli, excluding GST."}</p></div></k.Section>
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
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Get today's rate"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How ordering works"}</k.H3><div className="mt-4"><k.Steps items={[["Send your list", "Products, sizes and tonnes, by form, phone or WhatsApp."], ["Firm rate", "We WhatsApp a firm rate within 2 working hours."], ["Cut & load", "Plasma cut, sheared or bent to size in our yard."], ["Deliver", "Our own trucks, with crane unloading at site."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`bs-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other products"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note={"Open Monday to Saturday, 9 am – 7 pm. Yard loading 8 am – 8 pm."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.s.materials} />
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
