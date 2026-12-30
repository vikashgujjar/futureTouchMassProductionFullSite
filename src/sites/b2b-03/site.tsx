import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* PackRight Packaging, the website: a corrugated packaging manufacturer in Ahmedabad. Kraft-paper cream and brown, Bricolage Grotesque, a supplier layout: box styles, board grades, minimum orders and lead times, and a sample-kit form. */

const k = realSite({
  to, info, links,
  name: "PackRight",
  sub: "Corrugated packaging · Sanand",
  cta: "Get a free sample kit",
  head: "font-bricolage",
  colors: { ac: "#8a4b1f", acDark: "#6f3c18", ink: "#1f1a15", bg: "#faf6ef", soft: "#efe5d5", dark: "#1f1a15" },
  radius: "8px",
  button: "6px",
  header: "bar",
  top: "Minimum order 500 boxes · Free sample kit in 3 days · Every box tested in our in-house lab",
  whatsapp: true,
  about: "A corrugated packaging manufacturer in Sanand, Ahmedabad: shipper cartons, mailer boxes, retail displays and export cartons, from 500 boxes.",
  where: "Sanand GIDC, Ahmedabad.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "style", label: "Box style", type: "select" as const, options: ["RSC shipper", "Mailer box", "Retail display", "Export cartons", "Not sure"], defaultValue: (["RSC shipper", "Mailer box", "Retail display", "Export cartons", "Not sure"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "volume", label: "Monthly volume", type: "select" as const, options: ["500 – 5,000 boxes", "5,000 – 50,000", "50,000+"], half: true },
  { name: "product", label: "What will you pack?", type: "text" as const, half: true },
  { name: "address", label: "Courier address", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Get a free sample kit"}
    sub={"Eight box styles and every flute grade, couriered to your desk in 3 days. Then let's talk about your product."}
    fields={fields(preset)}
    submit={"Ship my sample kit"}
    success={"Kit packed. Your sample kit ships within 24 hours, and tracking will follow by email."}
    side={<div className="mt-6 rounded-[8px] bg-white p-5"><p className="font-semibold">{"Not sure which board?"}</p><p className="mt-1 opacity-75">{"Send your product's weight and size and we'll recommend one."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));


function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Corrugated packaging · Sanand, Ahmedabad"} title={"Boxes that get your product there in one piece."} text={"Custom cartons, mailers and die-cut packaging for e-commerce, FMCG and export, made in our Sanand plant and tested before dispatch."} photo={p.gallery[3]} photo2={p.gallery[0]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Get a free sample kit"}</k.Btn><k.Btn href={to.services} kind="outline">{"See box styles"}</k.Btn></>} note={"Minimum order 500 plain boxes"} />
      <k.Strip items={[["500 boxes", "Minimum order"], ["5 days", "Plain cartons"], ["120 t", "Board a day"], ["3 days", "Sample kit by courier"]]} />
      <k.Section><k.H2 more={["Box styles", to.services]}>{"Box styles"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Minimum orders & lead times"}</k.H3><div className="mt-4"><k.Table head={["Box", "Minimum order", "Lead time"]} rows={[[<b key="t0" className="font-semibold">{"Plain RSC boxes"}</b>, "500 pcs", "5 days"], [<b key="t1" className="font-semibold">{"1-colour printed"}</b>, "1,000 pcs", "8 days"], [<b key="t2" className="font-semibold">{"Full-colour mailer"}</b>, "2,000 pcs", "12 days"], [<b key="t3" className="font-semibold">{"Custom die-cut"}</b>, "3,000 pcs", "15 days"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[5]}><k.H2>{"Board grades, explained"}</k.H2><div className="mt-6"><k.Ticks items={["E flute, 1.5 mm: retail and mailers, with a fine print surface", "B flute: inner cartons, good crush resistance", "C flute: shipping boxes, the best cushioning", "BC double wall: export and heavy goods, stacks six high in containers", "Every box tested for bursting strength, edge crush and box compression"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"From brief to boxes"}</k.H2><div className="mt-10"><k.Steps items={[["Sample kit", "Eight box styles and every flute grade, on your desk in 3 days."], ["Brief", "Tell us the product, weight and how it ships; we recommend a board."], ["Dieline & proof", "A dieline and print proof to approve before production."], ["Produce & test", "Made, tested for strength and dispatched."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our buyers"}</k.H2><div className="mt-10"><k.Reviews items={[["Switched to their mailers and our damage returns dropped noticeably.", "Founder, D2C home brand"], ["They redesigned our carton so it uses less void fill and still passes the drop test.", "Packaging lead, FMCG company"], ["The sample kit made it easy to pick the right board.", "Operations head, e-commerce seller"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About PackRight"} crumb={[["About us"]]} photo={p.hero} />
      <k.Section>
        <k.Split photo={p.gallery[4]}>
          <k.H2>{"Packaging that protects, without the waste"}</k.H2>
          <k.Prose className="mt-5"><p>{"PackRight makes corrugated packaging in Sanand, Ahmedabad, converting about 120 tonnes of board a day into shipper cartons, mailers, retail displays and export cartons."}</p><p>{"Our designers size each box to the product to cut void fill, we print with water-based inks, and our in-house lab tests every order for bursting strength, edge crush and box compression before it leaves. All our board is fully recyclable."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["120 t", "Board a day"], ["500", "Minimum boxes"], ["4 colours", "Flexo printing"], ["In-house", "Strength testing lab"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[1], p.gallery[4], p.about]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Box styles"} crumb={[["Box styles"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Shipper cartons, mailer boxes, retail displays and export cartons."}</p></k.Banner>
      <k.Section><div><k.H3>{"Minimum orders & lead times"}</k.H3><div className="mt-4"><k.Table head={["Box", "Minimum order", "Lead time"]} rows={[[<b key="t0" className="font-semibold">{"Plain RSC boxes"}</b>, "500 pcs", "5 days"], [<b key="t1" className="font-semibold">{"1-colour printed"}</b>, "1,000 pcs", "8 days"], [<b key="t2" className="font-semibold">{"Full-colour mailer"}</b>, "2,000 pcs", "12 days"], [<b key="t3" className="font-semibold">{"Custom die-cut"}</b>, "3,000 pcs", "15 days"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Box styles", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Get a free sample kit"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"From brief to boxes"}</k.H3><div className="mt-4"><k.Steps items={[["Sample kit", "Eight box styles and every flute grade, on your desk in 3 days."], ["Brief", "Tell us the product, weight and how it ships; we recommend a board."], ["Dieline & proof", "A dieline and print proof to approve before production."], ["Produce & test", "Made, tested for strength and dispatched."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`pr-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other box styles"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"Sales is open Monday to Saturday, 9:30 am – 6:30 pm. Sample kits ship within 24 hours."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
