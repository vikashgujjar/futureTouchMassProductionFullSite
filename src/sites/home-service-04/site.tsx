import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Verdant Landscapes, the website: a landscape design studio in Pune. Warm cream and forest green, Lora headings, an editorial but practical layout: design fees, care plans, the seasons, native plants and an enquiry form. */

const k = realSite({
  to, info, links,
  name: "Verdant",
  sub: "Landscape design · Pune",
  cta: "Enquire about a garden",
  head: "font-lora",
  colors: { ac: "#2f5d3a", acDark: "#244a2e", ink: "#1b2a1e", bg: "#f7f4ec", soft: "#ebe6d6", dark: "#1b2a1e" },
  radius: "4px",
  button: "4px",
  header: "center",
  top: "Taking on twelve new gardens a year · Design fees from ₹45,000 · Pune, Lonavala, Alibaug and Panchgani",
  whatsapp: true,
  about: "A landscape design studio in Pune: native-planted gardens, rain gardens and garden care plans for homes, farmhouses and estates.",
  where: "Studio on ITI Road, Aundh; gardens across Pune and the Western Ghats.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "I'm interested in", type: "select" as const, options: ["Garden design", "Native planting", "Rain gardens", "Garden care"], defaultValue: (["Garden design", "Native planting", "Rain gardens", "Garden care"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "size", label: "Garden size", type: "select" as const, options: ["Under 2,000 sq ft", "2,000 – 10,000 sq ft", "Farmhouse / estate"], half: true },
  { name: "location", label: "Garden location", type: "text" as const },
  { name: "vision", label: "Tell us about the garden you imagine", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Enquire about a garden"}
    sub={"Tell us where the garden is and what you imagine. Our design team replies within three working days."}
    fields={fields(preset)}
    submit={"Send enquiry"}
    success={"Thank you. Our design team will write back within three working days."}
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">{"Twelve gardens a year"}</p><p className="mt-1 opacity-75">{"We plan new gardens around the seasons, so the earlier you write, the better."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Fees"} items={[["Garden design", "Up to 2,000 sq ft", "From ₹45,000"], ["Garden design", "2,000 – 10,000 sq ft", "Quoted after site visit"], ["Farmhouse & estate design", "Master plan and planting", "Quoted after site visit"], ["Fortnightly care", "Pruning, weeding, feeding, pest checks", "₹4,500 a month"], ["Weekly care", "Everything fortnightly plus mowing and seasonal planting", "₹7,800 a month"], ["Estate care", "Resident gardener and monthly designer visits", "On request"]]} note={"Design fees exclude the build. Plants, stone, soil and labour are quoted separately after the design is agreed."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Landscape design · Pune"} title={"Gardens that grow more beautiful with time."} text={"Native-planted gardens for homes, farmhouses and estates, designed for the Deccan climate and looked after for the first two years."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="light">{"Enquire about a garden"}</k.Btn><k.Btn href={to.services} kind="ghost">{"See our services"}</k.Btn></>} />
      <k.Strip items={[["From ₹45,000", "Design fee up to 2,000 sq ft"], ["12", "New gardens a year"], ["2 years", "Aftercare on every build"], ["From ₹4,500", "Care plan per month"]]} />
      <k.Section tone="soft"><k.Split photo={p.tall}><k.H2>{"Native first, thirsty last"}</k.H2><div className="mt-6"><k.Ticks items={["Native grasses and shrubs that survive April heat", "Rain gardens that slow monsoon run-off", "Trees chosen for the shade they'll give in fifteen years", "Fewer species, planted in bigger drifts", "Gardens that need less water every year"]} /></div></k.Split></k.Section>
      <k.Section><k.H2 more={["Services & fees", to.services]}>{"What we do"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><div><k.H3>{"A gardener for every season"}</k.H3><div className="mt-4"><k.Table head={["Season", "What we do"]} rows={[[<b key="t0" className="font-semibold">{"Spring · Feb – Apr"}</b>, "Mulching, pruning flowering shrubs, first irrigation checks"], [<b key="t1" className="font-semibold">{"Monsoon · Jun – Sep"}</b>, "Rain-garden upkeep, planting saplings, clearing drains"], [<b key="t2" className="font-semibold">{"Autumn · Oct – Nov"}</b>, "Seed collection, reshaping grasses, turning compost"], [<b key="t3" className="font-semibold">{"Winter · Dec – Jan"}</b>, "Tree surgery, lawn aeration and planning the year ahead"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How a garden comes together"}</k.H2><div className="mt-10"><k.Steps items={[["Site visit", "A walk round, a soil test and a talk about how you'll use the garden."], ["Design", "A planting plan and layout, studied for sun and shade across the seasons."], ["Build", "Our own team prepares the soil, lays paths and plants."], ["Aftercare", "We tend the garden for the first two years."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["Three years on, the meadow needs half the water our old lawn did, and the birds are back.", "Client, Lonavala"], ["They told us honestly which of our ideas wouldn't survive the summer. Glad we listened.", "Client, Baner"], ["The fortnightly team is careful and always explains what they're doing.", "Client, Koregaon Park"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Verdant"} crumb={[["About us"]]} photo={p.cta} />
      <k.Section>
        <k.Split photo={p.gallery[1]}>
          <k.H2>{"We design for the Deccan, not for a catalogue"}</k.H2>
          <k.Prose className="mt-5"><p>{"Verdant is a small landscape design studio in Aundh, Pune. We take on twelve new gardens a year so that every one gets proper attention, from the first soil test to the second year of aftercare."}</p><p>{"Every garden starts with a soil test and a study of sun and shade. We plant mostly native species, design rain gardens that hold monsoon water, and choose trees for the shade they will give in fifteen years. The result is a garden that asks for less water each year and brings back birds and butterflies."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["12", "New gardens a year"], ["2 years", "Aftercare"], ["Soil test", "Before every design"], ["Native", "Planting first"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[4], p.gallery[2]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & fees"} crumb={[["Services & fees"]]} photo={p.gallery[3]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Garden design, native planting, rain gardens and garden care plans."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"A gardener for every season"}</k.H3><div className="mt-4"><k.Table head={["Season", "What we do"]} rows={[[<b key="t0" className="font-semibold">{"Spring · Feb – Apr"}</b>, "Mulching, pruning flowering shrubs, first irrigation checks"], [<b key="t1" className="font-semibold">{"Monsoon · Jun – Sep"}</b>, "Rain-garden upkeep, planting saplings, clearing drains"], [<b key="t2" className="font-semibold">{"Autumn · Oct – Nov"}</b>, "Seed collection, reshaping grasses, turning compost"], [<b key="t3" className="font-semibold">{"Winter · Dec – Jan"}</b>, "Tree surgery, lawn aeration and planning the year ahead"]]} /></div></div></div></k.Section>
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
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Enquire about a garden"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How a garden comes together"}</k.H3><div className="mt-4"><k.Steps items={[["Site visit", "A walk round, a soil test and a talk about how you'll use the garden."], ["Design", "A planting plan and layout, studied for sun and shade across the seasons."], ["Build", "Our own team prepares the soil, lays paths and plants."], ["Aftercare", "We tend the garden for the first two years."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`vd-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[5]} />
      <k.Section><k.ContactCards note={"The studio is open Monday to Friday, 10 am – 6 pm. Site visits by appointment, Monday to Saturday."} /></k.Section>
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
