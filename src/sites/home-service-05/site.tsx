import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Studio Nest Interiors, the website: an interior design studio in Mumbai. Warm white and terracotta, Cormorant headings, an editorial but practical layout: packages with prices, recent projects, the process and a consultation form. */

const k = realSite({
  to, info, links,
  name: "Studio Nest",
  sub: "Interior design · Mumbai",
  cta: "Book a consultation",
  head: "font-cormorant",
  colors: { ac: "#a64b2a", acDark: "#8a3d21", ink: "#2a211c", bg: "#faf6f1", soft: "#f0e6db", dark: "#2a211c" },
  radius: "2px",
  button: "2px",
  header: "center",
  top: "Full homes from ₹15 lakh · Single rooms from ₹4 lakh · Furniture made in our own workshop",
  whatsapp: true,
  about: "An interior design studio in Bandra, Mumbai, designing warm, livable homes, from a single room to a whole villa, with furniture made in our own workshop.",
  where: "Pali Hill, Bandra West; workshop in Bhiwandi.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "project", label: "Project", type: "select" as const, options: ["Full home", "Single room", "Kitchen", "Custom furniture"], defaultValue: (["Full home", "Single room", "Kitchen", "Custom furniture"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "budget", label: "Budget", type: "select" as const, options: ["₹4 – 10 lakh", "₹10 – 25 lakh", "₹25 – 50 lakh", "₹50 lakh+"], half: true },
  { name: "location", label: "Home location", type: "text" as const },
  { name: "notes", label: "Tell us about the home", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Let's talk about your home"}
    sub={"A designer will call within two working days to set up a home visit."}
    fields={fields(preset)}
    submit={"Request a consultation"}
    success={"Thank you. A designer will call within two working days to set up a home visit."}
    side={<div className="mt-6 rounded-[2px] bg-white p-5"><p className="font-semibold">{"Design fee"}</p><p className="mt-1 opacity-75">{"8–10% of the project value. The first conversation is free."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Packages"} items={[["Single room", "Concept, 3D views, furniture and styling", "From ₹4 lakh"], ["Modular kitchen", "Design, cabinets, counters and fittings", "From ₹6 lakh"], ["Full home (2–3 BHK)", "Full design, kitchen, wardrobes and site supervision", "From ₹15 lakh"], ["Villa", "Architect tie-up, custom joinery and art curation", "On request"], ["Design fee", "On the project value", "8–10%"]]} note={"Indicative, excluding civil work. Your final quote follows a site visit and measured survey."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Interior design studio · Bandra, Mumbai"} title={"Warm, livable homes, with furniture we make ourselves."} text={"Full homes, single rooms and kitchens, designed by architects and built in our own workshop, so sofas, beds and joinery fit your space and last."} photo={p.about} photo2={p.gallery[2]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a consultation"}</k.Btn><k.Btn href={to.services} kind="outline">{"See packages"}</k.Btn></>} note={"Ten-year warranty on modular kitchens and wardrobes"} />
      <k.Strip items={[["From ₹4 lakh", "Single room"], ["From ₹15 lakh", "Full home"], ["8–10%", "Design fee"], ["10 years", "Warranty on modular work"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Services & fees", to.services]}>{"What we design"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section><div><k.H3>{"Recent projects"}</k.H3><div className="mt-4"><k.Table head={["Project", "Size", "Budget", "Time"]} rows={[[<b key="t0" className="font-semibold">{"Bandra living room"}</b>, "1,450 sq ft apartment", "₹28 lakh", "14 weeks"], [<b key="t1" className="font-semibold">{"Quiet primary bedroom"}</b>, "Single room", "₹9 lakh", "8 weeks"], [<b key="t2" className="font-semibold">{"Ten-seater dining for a joint family"}</b>, "Dining room", "₹6 lakh", "6 weeks"], [<b key="t3" className="font-semibold">{"Island kitchen with a wet kitchen"}</b>, "Kitchen", "₹14 lakh", "10 weeks"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How we work"}</k.H2><div className="mt-10"><k.Steps items={[["Brief & measure", "A two-hour home visit, a mood conversation and a full measured survey."], ["Concept", "Layouts, a material board and 3D views of every room, with two rounds of changes."], ["Make & build", "Our Bhiwandi workshop builds the joinery; we manage every contractor on site."], ["Style & hand over", "Art, lamps, linen and plants on the day you move in. Snags closed within 30 days."]]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[3]}><k.H2>{"We make the furniture too"}</k.H2><div className="mt-6"><k.Ticks items={["Sofas, beds and joinery built in our own workshop", "Built to fit your room, not a catalogue size", "Restoring and reupholstering pieces you love", "Ten-year warranty on modular kitchens and wardrobes", "One-year warranty on all site work"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["They designed around my grandmother's rosewood cabinet. It's the heart of the room now.", "Client, Bandra"], ["Handed over in ten weeks as promised, and the snag list was closed in two.", "Client, Khar"], ["The sofa they built fits the bay window exactly. Nothing from a shop would have.", "Client, Juhu"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the studio"} crumb={[["About us"]]} photo={p.hero} />
      <k.Section>
        <k.Split photo={p.gallery[5]}>
          <k.H2>{"Homes with a point of view"}</k.H2>
          <k.Prose className="mt-5"><p>{"Studio Nest was founded by architects Rhea Kapoor and Aditya Menon in 2015. We design homes in Mumbai to be lived in: warm materials, good light, storage that hides the everyday mess and furniture that fits."}</p><p>{"Our own workshop in Bhiwandi builds sofas, beds, wardrobes and kitchens to our drawings, and we manage every contractor on site, so you deal with one team from the first visit to the day you move in."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["2015", "Founded"], ["Own", "Furniture workshop"], ["10 weeks", "Typical 2BHK"], ["30 days", "To close the snag list"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[1], p.gallery[4]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & fees"} crumb={[["Services & fees"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Full homes, single rooms, kitchens and custom furniture."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Recent projects"}</k.H3><div className="mt-4"><k.Table head={["Project", "Size", "Budget", "Time"]} rows={[[<b key="t0" className="font-semibold">{"Bandra living room"}</b>, "1,450 sq ft apartment", "₹28 lakh", "14 weeks"], [<b key="t1" className="font-semibold">{"Quiet primary bedroom"}</b>, "Single room", "₹9 lakh", "8 weeks"], [<b key="t2" className="font-semibold">{"Ten-seater dining for a joint family"}</b>, "Dining room", "₹6 lakh", "6 weeks"], [<b key="t3" className="font-semibold">{"Island kitchen with a wet kitchen"}</b>, "Kitchen", "₹14 lakh", "10 weeks"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a consultation"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How we work"}</k.H3><div className="mt-4"><k.Steps items={[["Brief & measure", "A two-hour home visit, a mood conversation and a full measured survey."], ["Concept", "Layouts, a material board and 3D views of every room, with two rounds of changes."], ["Make & build", "Our Bhiwandi workshop builds the joinery; we manage every contractor on site."], ["Style & hand over", "Art, lamps, linen and plants on the day you move in. Snags closed within 30 days."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`sn-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.tall} />
      <k.Section><k.ContactCards note={"The studio is open Monday to Saturday, 10:30 am – 7 pm. Home visits by appointment."} /></k.Section>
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
