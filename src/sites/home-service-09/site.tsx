import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* PaintPerfect, the website: a painting company in Kochi. Warm off-white with a deep rose, Young Serif headings, a practical layout: per-sq-ft prices, finishes, the process and a colour-consult form. */

const k = realSite({
  to, info, links,
  name: "PaintPerfect",
  sub: "Painting · Kochi",
  cta: "Book a colour consult",
  head: "font-young-serif",
  colors: { ac: "#be123c", acDark: "#9f1032", ink: "#1a1a2e", bg: "#fbfaf7", soft: "#f6e9ea", dark: "#1a1a2e" },
  radius: "12px",
  button: "999px",
  header: "bar",
  top: "Free colour consult · Fixed quote after the visit · 1-year interior and 5-year waterproofing warranty",
  whatsapp: true,
  about: "A painting company in Kochi for homes and offices: interior and exterior painting, waterproofing, textures and wood and metal finishes.",
  where: "MG Road, Ernakulam; we work across Kochi.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "job", label: "Job", type: "select" as const, options: ["Interior painting", "Exterior & waterproofing", "Textures & accent walls", "Wood & metal finishes", "Office or shop"], defaultValue: (["Interior painting", "Exterior & waterproofing", "Textures & accent walls", "Wood & metal finishes", "Office or shop"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "size", label: "Home size", type: "select" as const, options: ["1 BHK", "2 BHK", "3 BHK", "4 BHK+", "Office / shop"], half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "area", label: "Area in Kochi", type: "text" as const, half: true },
  { name: "colours", label: "Colours you like (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a free colour consult"}
    sub={"Fixed quote after the visit. Your consultant will call to fix a time within 24 hours."}
    fields={fields(preset)}
    submit={"Book consult"}
    success={"Booked. Your consultant will call to fix a visit within 24 hours."}
    side={<div className="mt-6 rounded-[12px] bg-white p-5"><p className="font-semibold">{"Free test patches"}</p><p className="mt-1 opacity-75">{"We paint up to three shades on your wall before you decide."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Prices"} items={[["Interior painting", "Putty touch-ups, primer and two coats", "₹22 / sq ft"], ["Exterior & waterproofing", "Elastomeric coatings for the monsoon", "₹34 / sq ft"], ["Wood & metal finishes", "PU polish for doors, enamel for grilles and gates", "₹45 / sq ft"], ["Textures & accent walls", "Lime plaster, Venetian and stencils", "₹90 / sq ft"]]} note={"Labour and two coats of premium emulsion, with furniture covering included. Your fixed quote follows the consult visit."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"House painting · Kochi"} title={"Fresh walls, without the mess."} text={"Interior and exterior painting for homes and offices, with dust-free sanding, furniture covered and a colour consultant who visits first."} photo={p.hero} photo2={p.tall} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a colour consult"}</k.Btn><k.Btn href={to.services} kind="outline">{"See prices"}</k.Btn></>} note={"Free sample patches of up to three shades on your wall"} />
      <k.Strip items={[["₹22 / sq ft", "Interior painting"], ["₹34 / sq ft", "Exterior & waterproofing"], ["4–5 days", "Typical 2BHK repaint"], ["5 years", "Waterproofing warranty"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><div><k.H3>{"Pick your finish"}</k.H3><div className="mt-4"><k.Table head={["Finish", "Best for", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Matte"}</b>, "Hides wall flaws, good for bedrooms", "₹18 / sq ft"], [<b key="t1" className="font-semibold">{"Eggshell"}</b>, "A soft sheen that wipes clean easily", "₹22 / sq ft"], [<b key="t2" className="font-semibold">{"Satin"}</b>, "Durable for kitchens and children's rooms", "₹26 / sq ft"], [<b key="t3" className="font-semibold">{"Texture"}</b>, "Hand-trowelled feature walls", "₹90 / sq ft"]]} /></div></div></k.Section>
      <k.Section><k.H2 more={["Services & prices", to.services]}>{"Services"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"The PaintPerfect way"}</k.H2><div className="mt-10"><k.Steps items={[["Colour consult", "A consultant visits with 40 sample pots and tests your shortlist on the wall."], ["Prep & protect", "Furniture moved and wrapped, floors covered, cracks filled and sanded dust-free."], ["Paint", "Primer and two finish coats by a trained crew, checked daily by a supervisor."], ["Clean & inspect", "We clean up, put furniture back and walk the rooms with you."]]} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[1]}><k.H2>{"A cleaner way to paint"}</k.H2><div className="mt-6"><k.Ticks items={["Dust-free sanding machines", "Furniture moved, wrapped and put back", "Low-VOC paints, so most families stay home", "A supervisor checks the work every day", "1-year warranty on interiors, 5 years on exterior waterproofing"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our customers"}</k.H2><div className="mt-10"><k.Reviews items={[["The sample patches saved us from a colour we'd have hated in our light.", "Anjali, Kakkanad"], ["No dust, no smell, and they put every piece of furniture back where it was.", "Thomas, Edappally"], ["Our exterior has been through two monsoons with no damp patches.", "Fathima, Aluva"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About PaintPerfect"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[3]}>
          <k.H2>{"Colour first, then the brush"}</k.H2>
          <k.Prose className="mt-5"><p>{"PaintPerfect paints homes and offices across Kochi. Every job starts with a colour consult: a consultant brings sample pots, paints test patches of up to three shades on your wall and helps you choose in your own light."}</p><p>{"Our crews sand dust-free, wrap furniture and cover floors, and a supervisor checks the work every day. Exterior coatings are chosen for Kerala's monsoon and carry a five-year waterproofing warranty."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["40", "Sample pots at every consult"], ["3", "Free test patches"], ["Daily", "Supervisor checks"], ["5 years", "Waterproofing warranty"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[3], p.about, p.cta]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & prices"} crumb={[["Services & prices"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Interior and exterior painting, waterproofing, textures and wood and metal finishes."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Pick your finish"}</k.H3><div className="mt-4"><k.Table head={["Finish", "Best for", "Price"]} rows={[[<b key="t0" className="font-semibold">{"Matte"}</b>, "Hides wall flaws, good for bedrooms", "₹18 / sq ft"], [<b key="t1" className="font-semibold">{"Eggshell"}</b>, "A soft sheen that wipes clean easily", "₹22 / sq ft"], [<b key="t2" className="font-semibold">{"Satin"}</b>, "Durable for kitchens and children's rooms", "₹26 / sq ft"], [<b key="t3" className="font-semibold">{"Texture"}</b>, "Hand-trowelled feature walls", "₹90 / sq ft"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a colour consult"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"The PaintPerfect way"}</k.H3><div className="mt-4"><k.Steps items={[["Colour consult", "A consultant visits with 40 sample pots and tests your shortlist on the wall."], ["Prep & protect", "Furniture moved and wrapped, floors covered, cracks filled and sanded dust-free."], ["Paint", "Primer and two finish coats by a trained crew, checked daily by a supervisor."], ["Clean & inspect", "We clean up, put furniture back and walk the rooms with you."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`pp-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.cta} />
      <k.Section><k.ContactCards note={"Open Monday to Saturday, 9 am – 7 pm. Colour consults by appointment."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.hero} />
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
