import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, origins, p, services, to, type Service } from "./data";

/* Brew Theory Coffee, the website: a specialty café and roastery on 80 Feet Road, Koramangala.
   Cream and espresso brown with a terracotta accent, Gloock headings, an everyday café layout:
   the brew bar prices, this month's beans, subscriptions and workshops. */

const k = realSite({
  to, info, links,
  name: "Brew Theory Coffee",
  sub: "Café & roastery · Koramangala, Bengaluru",
  cta: "Book a workshop",
  head: "font-gloock",
  colors: { ac: "#a04a28", acDark: "#813b1f", ink: "#2a1a12", bg: "#fcf8f1", soft: "#f2e8d9", dark: "#2a1a12" },
  radius: "12px",
  button: "999px",
  header: "bar",
  top: "Open every day, 7 am – 9 pm · Laptops welcome till 5 pm · Fresh roast every Tuesday",
  whatsapp: true,
  about: "A specialty café and roastery in Koramangala: a brew bar, Indian single-origin beans, a coffee subscription, brewing workshops and bakes from our oven.",
  where: "80 Feet Road, Koramangala 4th Block.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "topic", label: "What can we help with?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? "Brew workshops", half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "notes", label: "Message (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a workshop or ask us anything"
    sub="Workshops take up to eight people and are paid when you book. We take table bookings only for groups of eight or more."
    fields={fields(preset)}
    submit="Send"
    success="Thanks. We'll reply on WhatsApp."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const brewBar = services.find((s) => s.slug === "brew-bar") as Service;
const workshops = services.find((s) => s.slug === "workshops") as Service;
const brewList = <k.PriceList title="Brew bar" items={brewBar.facts.map(([n, v]) => { const [pr, t] = v.split(" · "); return [n, `Brew time ${t}`, pr]; })} note="Oat milk at no extra charge." />;
const beanTable = <k.Table head={["Origin", "Region", "Process", "Tastes like", "Cup score"]} rows={origins.map(([o, r, , proc, notes, score]) => [<b key="o" className="font-semibold">{o}</b>, r, proc, notes.join(", "), score])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Koramangala, Bengaluru"
        title="Good coffee, roasted every Tuesday."
        text="Pour-overs, espresso and cold brew made with Indian single-origin beans we roast ourselves. Long tables, fast Wi-Fi and bakes from the oven every morning."
        photo={p.hero}
        photo2={p.gallery[0]}
        actions={<><k.Btn href={to.services}>See the menu</k.Btn><k.Btn href={to.service("subscription")} kind="outline">Beans by post</k.Btn></>}
        note={<><span>Every day, 7 am – 9 pm</span><span>Bags from ₹650</span></>}
      />
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {brewList}
          <k.PriceList title="Workshops" items={workshops.facts.slice(0, 3).map(([n, v]) => { const [when, pr] = v.split(" · "); return [n, when, pr]; })} note="Up to eight people. Paid when you book." />
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Roasted on Tuesdays. 250 g bags from ₹650." more={["Coffee & workshops", to.services]}>This month&apos;s beans</k.H2>
        <div className="mt-8">{beanTable}</div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>More from Brew Theory</k.H2>
        <div className="mt-10"><k.Cards items={cards(services.filter((s) => s.slug !== "brew-bar")).slice(0, 4)} cols={4} aspect="aspect-square" /></div>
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
        <k.Split photo={p.gallery[1]}>
          <k.H2>A café that roasts its own</k.H2>
          <k.Prose className="mt-5">
            <p>Brew Theory roasts Indian coffee in small batches every Tuesday, from farms in Araku Valley and the Baba Budan hills. Everything we pour at the bar is weighed and timed, so your coffee tastes the same every visit.</p>
            <p>The room is made for staying: long tables, plugs at every seat and laptops welcome till 5 pm. On the first Friday of every month we hold a cupping, and anyone can join.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["Tuesdays", "Roast day"], ["3", "Indian origins this month"], ["48 h", "Roast to dispatch"], ["7 am", "Open every day"]]} />
      </k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[2], p.gallery[3], p.gallery[4]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Coffee & workshops" crumb={[["Coffee & workshops"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">The brew bar, beans, subscriptions, workshops and the room.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {brewList}
          <k.PriceList title="Beans and subscriptions" items={[["Single-origin bag", "250 g, whole bean or ground", "from ₹650"], ["Subscription", "Every fortnight, pause anytime", "from ₹1,100 / month"]]} note={info.deposit} />
        </div>
        <div className="mt-12">{beanTable}</div>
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
      <k.Banner title={s.name} crumb={[["Coffee & workshops", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={slug === "workshops" ? "Book a workshop" : "Ask us"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "single-origins" && <div className="mt-12"><k.H3>This month</k.H3><div className="mt-4">{beanTable}</div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`bt-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More from Brew Theory</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[2]} />
      <k.Section><k.ContactCards note="No bookings needed for coffee. We take table bookings for groups of eight or more." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[3]} />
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
