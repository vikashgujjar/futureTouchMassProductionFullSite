import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, houseBowl, info, links, p, proteins, route, services, to, type Service } from "./data";

/* Green Bowl Kitchen, the website: a healthy bowls kitchen with three outlets in Pune West.
   Warm white and leaf green, Unbounded headings, a delivery-first layout with prices, calories and meal plans. */

const k = realSite({
  to, info, links,
  name: "Green Bowl Kitchen",
  sub: "Healthy bowls · Baner, Aundh & Hinjewadi",
  cta: "Order or start a plan",
  head: "font-unbounded font-semibold",
  colors: { ac: "#1f8a46", acDark: "#176c37", ink: "#14301c", bg: "#fcfbf6", soft: "#eef5ea", dark: "#14301c" },
  radius: "16px",
  button: "999px",
  header: "bar",
  top: "Open every day, 11 am – 10 pm · Free delivery above ₹399 within 6 km",
  whatsapp: true,
  about: "A healthy bowls kitchen in Pune West: build-your-own bowls, signature bowls, weekly meal plans, office packs, pickup and delivery from Baner, Aundh and Hinjewadi.",
  where: "Main kitchen on Baner Road. Pickup also from Aundh and Hinjewadi.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "topic", label: "What would you like?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? "Weekly meal plans", half: true },
  { name: "kitchen", label: "Nearest kitchen", type: "select" as const, options: ["Baner", "Aundh", "Hinjewadi"], half: true },
  { name: "notes", label: "Allergies, address or number of bowls (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Order or start a meal plan"
    sub="Send us your order or plan and we'll confirm on WhatsApp. Plans can be paused or skipped any week before Sunday 9 pm."
    fields={fields(preset)}
    submit="Send"
    success="Thanks. We'll confirm on WhatsApp."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const sig = services.find((s) => s.slug === "signature-bowls") as Service;
const plans = services.find((s) => s.slug === "meal-plans") as Service;
const sigList = <k.PriceList title="Signature bowls" items={sig.facts.map(([n, v]) => { const [kcal, pr] = v.split(" · "); return [n, kcal, pr]; })} note="Calories per bowl. Every item lists its allergens." />;
const proteinList = <k.PriceList title="Build a bowl: proteins" items={proteins.map(([, n, kcal, prot, pr]) => [n, `${kcal} kcal · ${prot} g protein`, `+₹${pr}`])} note={`House bowl from ₹249. A typical build: ${houseBowl.kcal} kcal, about ₹${houseBowl.price}.`} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit
        kicker="Baner · Aundh · Hinjewadi, Pune"
        title="Fresh bowls, with the calories on the label."
        text="Build your own bowl or pick a signature, with calories and protein shown for every item. Pickup from three kitchens or delivery within 6 km, in compostable bowls."
        photo={p.hero}
        photo2={p.gallery[0]}
        actions={<><k.Btn href={k.ctaHref}>Order now</k.Btn><k.Btn href={to.service("meal-plans")} kind="outline">Weekly meal plans</k.Btn></>}
        note={<><span>Bowls from ₹249</span><span>Delivery in about 25 min</span><span>Free above ₹399</span></>}
      />
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">{sigList}{proteinList}</div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 sub="Lunch delivered by noon. Pause or skip any week." more={["Menu & meal plans", to.services]}>Meal plans</k.H2>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <k.PriceList items={plans.facts.slice(0, 2).map(([n, pr]) => [n, "Weekdays", pr])} note="Paid weekly in advance." />
          <k.Ticks items={["Change tomorrow's bowl until 9 pm", "Pause any week before Sunday 9 pm", "Calories and macros on every label", "Compostable packaging"]} />
        </div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>From farm to bowl in a day</k.H2>
        <div className="mt-8"><k.Steps items={route.map(([t, h, d]) => [`${t} · ${h}`, d])} /></div>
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
          <k.H2>Healthy food that tastes like food</k.H2>
          <k.Prose className="mt-5">
            <p>Green Bowl started with one kitchen on Baner Road and a simple idea: fresh bowls, cooked the same morning, with honest nutrition labels. We now cook from three kitchens in Pune West.</p>
            <p>Our greens and vegetables come from partner farms in Nashik and reach our kitchens within a day. Every bowl is built to order and packed in compostable containers.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["3", "Kitchens in Pune West"], ["6 km", "Delivery radius"], ["25 min", "Average delivery"], ["100%", "Compostable packaging"]]} />
      </k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[2], p.gallery[3], p.gallery[4]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Menu & meal plans" crumb={[["Menu & meal plans"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Bowls, meal plans, office packs, pickup and delivery.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">{sigList}{proteinList}</div>
        <div className="mt-12 max-w-3xl"><k.PriceList title="Plans and offices" items={[...plans.facts.slice(0, 2).map(([n, pr]): [string, string, string] => [n, "Weekday meal plan", pr]), ["Office pack", "15 bowls or more, one GST invoice", "₹169 / bowl"]]} note={info.deposit} /></div>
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
      <k.Banner title={s.name} crumb={[["Menu & meal plans", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Order now" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {slug === "build-a-bowl" && <div className="mt-12">{proteinList}</div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`gb-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>More from Green Bowl</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[2]} />
      <k.Section><k.ContactCards note="Open every day, 11 am – 10 pm. Pickup from Baner, Aundh or Hinjewadi." /></k.Section>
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
