import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { cakes, faq, info, links, p, services, to, vitrine, type Service } from "./data";

/* Patisserie Lune, the website: a French patisserie in Lane 5, Koregaon Park, Pune.
   Cream and plum with a raspberry accent, Cormorant headings, a bakery layout:
   cakes with sizes and prices, the counter, afternoon tea, classes and cake orders. */

const k = realSite({
  to, info, links,
  name: "Patisserie Lune",
  sub: "French patisserie · Koregaon Park, Pune",
  cta: "Order a cake",
  head: "font-cormorant font-semibold",
  colors: { ac: "#a63e5a", acDark: "#863149", ink: "#3b2340", bg: "#fdf9f4", soft: "#f6ece4", dark: "#2f1b33" },
  radius: "14px",
  button: "999px",
  header: "center",
  top: "Open Tuesday to Sunday, 8 am – 8 pm · Croissants out at 8 am · Eggless versions of every cake",
  whatsapp: true,
  about: "A French patisserie in Koregaon Park: celebration and custom cakes, macarons and viennoiserie, weekend afternoon tea and baking classes.",
  where: "Lane 5, Koregaon Park. Collection Tuesday to Sunday.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "order", label: "What would you like?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Collection or event date", type: "date" as const, half: true },
  { name: "eggless", label: "Eggless?", type: "select" as const, options: ["No", "Yes"], half: true },
  { name: "notes", label: "Cake, size and message (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Order a cake"
    sub="Menu cakes need 48 hours' notice and custom cakes two weeks. We'll confirm price and collection time on WhatsApp."
    fields={fields(preset)}
    submit="Send order"
    success="Merci. We'll confirm your order on WhatsApp."
    side={<div className="mt-6 rounded-[14px] bg-white p-5"><p className="font-semibold">Payment</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const cakeList = <k.PriceList title="Celebration cakes" items={cakes.map(([, n, d, sp]) => { const [size, pr] = sp.split(" · "); return [n, `${d} · ${size}`, pr]; })} note="48 hours' notice. Eggless versions at no extra cost." />;
const counterList = <k.PriceList title="At the counter" items={vitrine.map(([n, pr]) => [n, undefined, pr])} note="Croissants out at 8 am. Afternoon tea for two, weekends 3 – 6 pm, ₹1,950." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Lane 5, Koregaon Park, Pune"
        title="French pastries and celebration cakes, baked daily."
        text="Croissants from 8 am, macarons, gâteaux and five celebration cakes, each with an eggless version. Weekend afternoon tea and small baking classes too."
        photo={p.hero}
        photo2={p.gallery[0]}
        actions={<><k.Btn href={k.ctaHref}>Order a cake</k.Btn><k.Btn href={to.service("afternoon-tea")} kind="outline">Afternoon tea</k.Btn></>}
        note={<><span>Tue – Sun, 8 am – 8 pm</span><span>Cakes from ₹1,650</span></>}
      />
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">{cakeList}{counterList}</div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["Cakes & classes", to.services]}>More from Lune</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(1, 5)} cols={4} aspect="aspect-square" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Split photo={p.gallery[1]}>
          <k.H2>Ordering a cake</k.H2>
          <div className="mt-6"><k.Steps items={[["Choose", "A menu cake, or tell us about a custom design."], ["Confirm", "We confirm on WhatsApp and send a payment link."], ["Collect", "From Lane 5, or chilled delivery across Pune for ₹250."]]} /></div>
        </k.Split>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About us" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[2]}>
          <k.H2>A small French patisserie</k.H2>
          <k.Prose className="mt-5">
            <p>Patisserie Lune bakes French pastries and cakes every morning in Koregaon Park. Croissants come out of the oven at 8 am, and the counter fills with macarons, gâteaux and breads through the day.</p>
            <p>Every cake on our menu has an eggless version at no extra cost. Our kitchen uses nuts, wheat, dairy and eggs every day, so please tell us about allergies when you order.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["8 am", "Croissants out"], ["5", "Celebration cakes"], ["Eggless", "Every cake"], ["8", "Per baking class"]]} />
      </k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[3], p.gallery[4], p.gallery[5]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Cakes & classes" crumb={[["Cakes & classes"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Celebration and custom cakes, gift boxes, afternoon tea and baking classes.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {cakeList}
          <k.PriceList title="Boxes, tea and classes" items={[...(services.find((s) => s.slug === "boxes-and-gifts")?.facts ?? []).slice(0, 3), ["Afternoon tea for two", "₹1,950"], ...(services.find((s) => s.slug === "baking-classes")?.facts ?? []).slice(0, 3).map(([n, v]): [string, string] => [`${n} class`, v.split(" · ").pop() ?? v])].map(([n, pr]) => [n, undefined, pr])} note="Classes take up to eight people and are paid when you book." />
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
      <k.Banner title={s.name} crumb={[["Cakes & classes", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={slug === "baking-classes" ? "Book a class" : "Order now"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "celebration-cakes" && <div className="mt-12">{cakeList}</div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`pl-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More from Lune</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="Collect Tuesday to Sunday, 8 am – 8 pm. Chilled delivery across Pune for ₹250." /></k.Section>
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
