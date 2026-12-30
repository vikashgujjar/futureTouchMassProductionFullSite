import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Canvas Art Studio, the website: an art studio in Chennai. Warm cream and terracotta, Young Serif headings, a friendly layout: this month's workshops with prices, the kids' club, what's included and a booking form. */

const k = realSite({
  to, info, links,
  name: "Canvas",
  sub: "Art classes & workshops · Adyar, Chennai",
  cta: "Book a seat",
  head: "font-young-serif",
  colors: { ac: "#c2410c", acDark: "#9a330a", ink: "#22180f", bg: "#fffaf3", soft: "#f6ecdd", dark: "#22180f" },
  radius: "16px",
  button: "999px",
  header: "bar",
  top: "Weekend workshops and term courses · All materials included · Grown-ups and kids",
  whatsapp: true,
  about: "An art studio in Adyar, Chennai, with weekend workshops and term courses in watercolour, acrylics, sketching and clay, for grown-ups and kids. All materials included.",
  where: "2nd floor, 14 Besant Avenue, Adyar, Chennai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "class", label: "Class", type: "select" as const, options: ["Watercolour", "Acrylics", "Sketching & life drawing", "Clay", "Little artists club (kids)"], defaultValue: (["Watercolour", "Acrylics", "Sketching & life drawing", "Clay", "Little artists club (kids)"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "seats", label: "Seats", type: "select" as const, options: ["1", "2", "3", "4+"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Save me a seat"}
    sub={"We'll send directions and a payment link on WhatsApp."}
    fields={fields(preset)}
    submit={"Book my seat"}
    success={"Yay! We'll send directions and a payment link on WhatsApp."}
    side={<div className="mt-6 rounded-[16px] bg-white p-5"><p className="font-semibold">{"Birthday parties"}</p><p className="mt-1 opacity-75">{"Two-hour art parties for up to 15 kids, with all materials and a take-home canvas."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"This month's workshops"} items={[["Watercolour basics", "Saturday 10 am · 3 hours", "₹1,800"], ["Acrylic pour night", "Friday 7 pm · 2.5 hours", "₹2,200"], ["Collage & zine making", "Sunday 11 am · 3 hours", "₹1,500"], ["Life drawing (adults)", "Wednesday 7 pm · 2 hours", "₹1,200"], ["Little artists club (ages 5–12)", "Saturdays, 8-week term", "₹5,400 / term"]]} note={"All materials included. Birthday art parties for up to 15 kids on request."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Art studio · Adyar, Chennai"} title={"Art classes for people who think they can't draw."} text={"Weekend workshops and term courses in watercolour, acrylics, sketching and clay, for grown-ups and kids, in a sunny studio. All materials included."} photo={p.hero} photo2={p.gallery[1]} actions={<><k.Btn href={to.services} kind="solid">{"See this month's workshops"}</k.Btn><k.Btn href={k.ctaHref} kind="outline">{"Book a seat"}</k.Btn></>} note={"No talent required, just curiosity"} />
      <k.Strip items={[["From ₹1,200", "Workshops"], ["All", "Materials included"], ["10", "Kids per class, max"], ["Weekends", "Family clay days"]]} />
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"What's on your table"}</k.H3><div className="mt-4"><k.Table head={["Class", "Materials provided"]} rows={[[<b key="t0" className="font-semibold">{"Watercolour"}</b>, "Cold-press paper, a 12-pan set and round brushes"], [<b key="t1" className="font-semibold">{"Acrylics"}</b>, "Canvas boards, palette knives and 8 tubes"], [<b key="t2" className="font-semibold">{"Sketching"}</b>, "Graphite pencils 2H–8B, charcoal and a kneaded eraser"], [<b key="t3" className="font-semibold">{"Clay"}</b>, "Air-dry clay, tools and an apron"]]} /></div></div></div></k.Section>
      <k.Section><k.H2 more={["Classes & prices", to.services]}>{"Classes"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[0]}><k.H2>{"Little artists club"}</k.H2><div className="mt-6"><k.Ticks items={["Ages 5 to 12, on Saturdays", "A new medium every month: paint, clay, print and collage", "At most 10 kids, two teachers, aprons provided", "Term-end exhibition with real frames for parents", "₹5,400 per 8-week term"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"How booking works"}</k.H2><div className="mt-10"><k.Steps items={[["Pick a class", "A one-off workshop or a term course."], ["Book your seat", "We send directions and a payment link on WhatsApp."], ["Turn up", "Everything is on your table."], ["Take it home", "Paintings dry by the end; clay is ready a week later."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our students"}</k.H2><div className="mt-10"><k.Reviews items={[["I hadn't held a brush since school. I now have three paintings on my wall.", "Adult student, watercolour"], ["The term-end exhibition, with real frames, made my son so proud.", "Parent, Little artists club"], ["Acrylic pour night is the best Friday plan in Chennai.", "Workshop regular"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the studio"} crumb={[["About us"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.Split photo={p.s.art}>
          <k.H2>{"A sunny studio for making a mess"}</k.H2>
          <k.Prose className="mt-5"><p>{"Canvas Art Studio was started by artist and teacher Lakshmi Raman in a sunny second-floor studio in Adyar. We run weekend workshops, term courses and a Saturday club for children."}</p><p>{"Most of our adult students hadn't picked up a brush since school. We start with shapes and colour, not talent, and every material you need is on your table when you arrive."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["4", "Mediums"], ["All", "Materials included"], ["10", "Kids per class, max"], ["8 weeks", "Kids' term"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[1], p.gallery[2], p.s.art]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Classes & prices"} crumb={[["Classes & prices"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Watercolour, acrylics, sketching and life drawing, clay, and the kids' club."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"What's on your table"}</k.H3><div className="mt-4"><k.Table head={["Class", "Materials provided"]} rows={[[<b key="t0" className="font-semibold">{"Watercolour"}</b>, "Cold-press paper, a 12-pan set and round brushes"], [<b key="t1" className="font-semibold">{"Acrylics"}</b>, "Canvas boards, palette knives and 8 tubes"], [<b key="t2" className="font-semibold">{"Sketching"}</b>, "Graphite pencils 2H–8B, charcoal and a kneaded eraser"], [<b key="t3" className="font-semibold">{"Clay"}</b>, "Air-dry clay, tools and an apron"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Classes & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a seat"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Little artists club"}</k.H3><div className="mt-4"><k.Ticks items={["Ages 5 to 12, on Saturdays", "A new medium every month: paint, clay, print and collage", "At most 10 kids, two teachers, aprons provided", "Term-end exhibition with real frames for parents", "₹5,400 per 8-week term"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ca-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other classes"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.hero} />
      <k.Section><k.ContactCards note={"The studio is open Tuesday to Friday, 11 am – 9 pm, and weekends, 9 am – 7 pm. Closed on Mondays."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.tall} />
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
