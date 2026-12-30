import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { care, faq, info, links, owner, p, patrons, services, to, type Service } from "./data";

/* Saanjh, the website: a family sari and lehenga shop in Johari Bazaar, Jaipur, since 1971.
   Cream and indigo with a madder-red accent, Marcellus headings, a traditional shop layout with marked prices. */

const k = realSite({
  to, info, links,
  name: "Saanjh",
  sub: "Sarees, lehengas & jewellery · Johari Bazaar, Jaipur",
  cta: "Book a private viewing",
  head: "font-marcellus",
  colors: { ac: "#a8322a", acDark: "#86271f", ink: "#1f2f5c", bg: "#fbf6ec", soft: "#f1e6d0", dark: "#1a2547" },
  radius: "4px",
  button: "4px",
  header: "bar",
  top: "Open Wednesday to Monday, 11 am – 9 pm · Closed Tuesdays · Prices marked, GST included",
  whatsapp: true,
  about: "A family shop in Johari Bazaar since 1971: Banarasi, Kanjeevaram and bandhej sarees, bridal lehengas, kundan jewellery, family wedding styling and heirloom restoration.",
  where: "Shop No. 214, Johari Bazaar. Look for the blue doorway.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "What are you looking for?", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Preferred day", type: "date" as const, half: true },
  { name: "notes", label: "Occasion, colours or budget (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a private viewing"
    sub="Walk in any open day, or book our upstairs room and we'll have pieces ready in your colours. Chai is on us."
    fields={fields(preset)}
    submit="Request a viewing"
    success="Thank you. We'll call you to confirm."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <span className="opacity-70">{s.pieces[0].pr.startsWith("₹") ? `From ${s.pieces.map((x) => x.pr).filter((x) => x.startsWith("₹")).sort((a, b) => Number(a.replace(/\D/g, "")) - Number(b.replace(/\D/g, "")))[0]}` : s.pieces[0].pr}</span> }));
const rows = services.flatMap((s) => s.pieces.map((x): [string, string, string] => [x.t, `${s.name} · ${x.craft}`, x.pr]));

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Johari Bazaar, Jaipur · since 1971"
        title="Sarees and lehengas, straight from the weavers."
        text="Around four hundred sarees at a time, bought directly from weaver families, plus bridal lehengas, kundan jewellery and a tailoring room for blouses. Prices are marked and include GST."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a private viewing</k.Btn><k.Btn href={k.wa} kind="light" external>WhatsApp us</k.Btn></>}
      />
      <k.Strip items={[["Since 1971", "In Johari Bazaar"], ["Marked prices", "GST included"], ["7 days", "Blouse stitching"], ["Free", "Fall and pico"]]} />
      <k.Section>
        <k.H2 sub="Walk in any open day. Every price is on the tag." more={["Shop & services", to.services]}>What we sell</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <k.Split photo={owner.photo}>
          <k.H2>A family shop, three generations on</k.H2>
          <k.Prose className="mt-5">
            <p>Saanjh opened in Johari Bazaar in 1971. Today {owner.n} runs it with the same idea her grandfather had: buy directly from the weavers, mark every price clearly, and take time with every customer.</p>
            <p>Sit down, have a cup of chai, and we&apos;ll drape anything you like.</p>
          </k.Prose>
          <div className="mt-6"><k.Btn href={to.about} kind="outline">Our story</k.Btn></div>
        </k.Split>
      </k.Section>
      <k.Section tone="soft">
        <k.H2 center>From our customers</k.H2>
        <div className="mt-10"><k.Reviews items={patrons} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Saanjh" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={owner.photo}>
          <k.H2>Since 1971</k.H2>
          <k.Prose className="mt-5">
            <p>Saanjh began as a single counter in Johari Bazaar. {owner.n}, the third generation of the family, now buys from around forty weaver families in Varanasi, Kanchipuram, Chanderi and Rajasthan.</p>
            <p>We still work the old way: no bargaining, prices on every tag, and as long as you need to choose. Our tailoring room stitches blouses and restores family sarees by hand.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.H2>Caring for silk</k.H2>
        <div className="mt-8"><k.Table head={["Tip", "Why"]} rows={care.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.Gallery photos={[p.gallery[1], p.gallery[2], p.gallery[3]]} />
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Shop & services" crumb={[["Shop & services"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">A few examples of what&apos;s in the shop now, with marked prices including GST.</p></k.Banner>
      <k.Section>
        <k.PriceList title="Examples and prices" items={rows} note={info.deposit} />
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
      <k.Banner title={s.name} crumb={[["Shop & services", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Visit us" price="Wed – Mon" lines={["11 am – 9 pm", "Closed Tuesdays", "Private viewings by appointment"]} button="Book a viewing" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Examples in the shop</k.H3><div className="mt-4"><k.PriceList items={s.pieces.map((x) => [x.t, x.craft, x.pr])} /></div></div>
        <div className="mt-12"><k.H3>The craft</k.H3><div className="mt-4"><k.Table head={["Technique", "What it means"]} rows={s.crafts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`sj-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also at Saanjh</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note="Walk in any open day. For bridal and family styling, book the upstairs room so we can have pieces ready." /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title="Frequently asked questions" crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
