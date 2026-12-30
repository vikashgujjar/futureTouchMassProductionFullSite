import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, sauces, services, stops, to, type Service } from "./data";

/* Smoke Street BBQ, the website: a barbecue food truck on a weekly route around Hyderabad.
   Off-white and charcoal with a smoky red accent, Bebas Neue headings, a street-food layout:
   where the truck is, combo prices, catering and office orders. */

const k = realSite({
  to, info, links,
  name: "Smoke Street BBQ",
  sub: "BBQ food truck · Hyderabad",
  cta: "Pre-order or cater",
  head: "font-bebas tracking-wide",
  colors: { ac: "#b42318", acDark: "#911b12", ink: "#161311", bg: "#faf7f2", soft: "#efe7dc", dark: "#161311" },
  radius: "6px",
  button: "6px",
  header: "dark",
  top: "Today's stop and hours below · Pre-order by phone and pick up at the hatch",
  whatsapp: true,
  about: "A barbecue food truck on a weekly route in Hyderabad: brisket smoked for 14 hours, ribs, burgers and wings, combo deals, truck catering and office orders.",
  where: "Mon – Wed Jubilee Hills, Thu – Fri HITEC City, Sat – Sun Gachibowli.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "topic", label: "What do you need?", type: "select" as const, options: ["Pre-order for pickup", ...services.filter((s) => s.slug !== "the-truck").map((s) => s.name)], defaultValue: preset && preset !== "Find the truck" ? preset : "Pre-order for pickup", half: true },
  { name: "guests", label: "People", type: "number" as const, half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "notes", label: "Order, event or allergies (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Pre-order or book catering"
    sub="Pre-orders are paid at pickup. For catering and office orders, tell us the date and headcount and we'll send a quote."
    fields={fields(preset)}
    submit="Send"
    success="Thanks. We'll confirm on WhatsApp."
    side={<div className="mt-6 rounded-[6px] bg-white p-5"><p className="font-semibold">Catering advance</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const combos = services.find((s) => s.slug === "combos") as Service;
const comboList = <k.PriceList title="Combo deals" items={combos.facts.slice(0, 3).map(([n, v]) => { const m = v.match(/(₹[\d,]+) \(was (₹[\d,]+)\)/); return [n, m ? `${m[2]} if ordered separately` : undefined, m ? m[1] : v]; })} note="Available all day, every day. Prices include GST." />;
const stopTable = <k.Table head={["Days", "Where", "Hours"]} rows={stops.map(([, d, w, h]) => [<b key="d" className="font-semibold">{d}</b>, w, h])} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="BBQ food truck · Hyderabad"
        title="Brisket smoked for 14 hours, served from a truck."
        text="Brisket, ribs, pulled pork, smash burgers and wings, smoked over hickory and tamarind wood. Find us in Jubilee Hills, HITEC City or Gachibowli, depending on the day."
        photo={p.hero}
        actions={<><k.Btn href={to.service("the-truck")}>Where&apos;s the truck?</k.Btn><k.Btn href={k.tel} kind="outline">Call to pre-order</k.Btn></>}
        note={<><span>Combos from ₹649</span><span>Vegetarian options</span></>}
      />
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H3>This week&apos;s route</k.H3><div className="mt-4">{stopTable}</div></div>
          {comboList}
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["Menu & catering", to.services]}>Catering, office orders and more</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(2, 5)} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>House sauces</k.H2>
        <div className="mt-8"><k.Table head={["Sauce", "What's in it"]} rows={sauces.map(([n, d]) => [<b key="n" className="font-semibold">{n}</b>, d])} /></div>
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
        <k.Split photo={p.gallery[0]}>
          <k.H2>Low and slow, on wheels</k.H2>
          <k.Prose className="mt-5">
            <p>Smoke Street started with one smoker and a truck we call Big Bertha. Brisket goes in for about 14 hours over hickory and tamarind wood, and the rest of the menu is built around it.</p>
            <p>The truck follows the same route every week, so you always know where to find us. We also bring it to office parties, sangeets and society events for 40 to 400 guests.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["14 h", "Brisket smoke"], ["3", "Stops a week"], ["40 – 400", "Guests for catering"], ["2 kg", "The challenge"]]} />
      </k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[1], p.gallery[2], p.gallery[3]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Menu & catering" crumb={[["Menu & catering"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Combos, the truck&apos;s route, catering, office orders and the 2 kg challenge.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {comboList}
          <div><k.H3>Where to find us</k.H3><div className="mt-4">{stopTable}</div></div>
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
      <k.Banner title={s.name} crumb={[["Menu & catering", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Pre-order or enquire" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "the-truck" && <div className="mt-12">{stopTable}</div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ss-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More from Smoke Street</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="The truck moves during the week; check the route above before you come." /></k.Section>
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
