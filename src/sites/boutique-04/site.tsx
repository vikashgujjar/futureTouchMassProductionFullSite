import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, stylists, to, words, type Service } from "./data";

/* Vivaah Bridal House, the website: a bridal couture house on Road No. 10, Banjara Hills, Hyderabad.
   Warm ivory with deep rose, Newsreader headings, a wedding-planning layout built around a month-by-month timeline. */

const k = realSite({
  to, info, links,
  name: "Vivaah Bridal House",
  sub: "Bridal couture · Banjara Hills, Hyderabad",
  cta: "Book a bridal appointment",
  head: "font-newsreader",
  colors: { ac: "#9b2c4b", acDark: "#7c223b", ink: "#3a1f1a", bg: "#fdf9f3", soft: "#f6ebe3", dark: "#2e1915" },
  radius: "10px",
  button: "999px",
  header: "center",
  top: "First bridal consultation is complimentary · Private suite seats up to six",
  whatsapp: true,
  about: "A bridal couture house in Banjara Hills: bridal lehengas, reception gowns, bridal jewellery, trousseau styling and outfits for the groom and family.",
  where: "Road No. 10, Banjara Hills. Valet parking at the door.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "I'm looking for", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "date", label: "Wedding date", type: "date" as const, half: true },
  { name: "guests", label: "How many people are coming with you?", type: "select" as const, options: ["Just me", "1–2", "3–5"], half: true },
  { name: "notes", label: "Anything you'd like us to know (optional)", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Book a bridal appointment"
    sub="A two-hour consultation in our private suite, with your family if you like. The first appointment is complimentary."
    fields={fields(preset)}
    submit="Request an appointment"
    success="Thank you. Our bridal team will call you within a day."
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: <b className="font-semibold">{s.from.charAt(0).toUpperCase() + s.from.slice(1)}</b> }));
const timeline = services[0].months;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Bridal couture · Banjara Hills, Hyderabad"
        title="Your wedding outfit, designed around you."
        text="Hand-embroidered bridal lehengas, reception gowns and jewellery, made over three fittings, with a draping artist on your wedding morning. Start six to eight months before the big day."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref}>Book a bridal appointment</k.Btn><k.Btn href={k.wa} kind="light" external>WhatsApp us</k.Btn></>}
      />
      <k.Strip items={[["from ₹2.8 L", "Bridal lehengas"], ["3 fittings", "All included"], ["6–8 months", "Ideal start"], ["Free", "First consultation"]]} />
      <k.Section>
        <k.H2 sub="Starting prices. Every design is quoted after your consultation." more={["Bridal services", to.services]}>For the bride and her family</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(0, 3)} /></div>
        <div className="mt-6"><k.Cards items={cards(services).slice(3)} cols={2} aspect="aspect-[16/9]" /></div>
      </k.Section>
      <k.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2>Your bridal timeline</k.H2><p className="mt-3 opacity-75">For a fully custom lehenga.</p><div className="mt-6"><k.Table head={["When", "What happens"]} rows={timeline.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
          <figure className="self-center rounded-[10px] bg-[#f6ebe3] p-8"><blockquote className="font-newsreader text-2xl leading-snug">&ldquo;{words[0]}&rdquo;</blockquote><figcaption className="mt-4 opacity-70">{words[1]}</figcaption></figure>
        </div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our stylists</k.H2>
        <div className="mt-8 max-w-3xl"><k.Team items={stylists.map((s) => ({ name: s.n, role: s.r, photo: s.photo }))} round /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About Vivaah" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={stylists[0].photo}>
          <k.H2>A bridal house in Banjara Hills</k.H2>
          <k.Prose className="mt-5">
            <p>{stylists[0].n} founded Vivaah to make bridal shopping calm. Instead of racks and rush, you get a private suite, chai and mithai for your family, and a designer who listens.</p>
            <p>Every outfit is designed from your story, embroidered by hand in our workroom, and fitted three times. In wedding week we steam, pack and deliver it, and send a draping artist on the morning.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["6", "Seats in the bridal suite"], ["3", "Fittings included"], ["Free", "First consultation"], ["Wedding week", "Delivery & draping"]]} />
      </k.Section>
      <k.Section tone="soft">
        <k.H2>The team</k.H2>
        <div className="mt-8 max-w-3xl"><k.Team items={stylists.map((s) => ({ name: s.n, role: s.r, photo: s.photo }))} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Bridal services" crumb={[["Bridal services"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">Starting prices for every service. All fittings and alterations until the wedding are included.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <k.PriceList title="Starting prices" items={services.map((s) => [s.name, s.insert, s.from])} note={info.deposit} />
          <div><k.H3>Always included</k.H3><div className="mt-4"><k.Ticks items={["Complimentary first consultation", "Three fittings and all alterations", "Chai and mithai for your family", "Steaming, muslin packing and delivery", "A draping artist on the wedding morning"]} /></div></div>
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
      <k.Banner title={s.name} crumb={[["Bridal services", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.from.charAt(0).toUpperCase() + s.from.slice(1)}</p></k.Banner>
      <k.WithAside aside={<k.Aside label="Starting price" price={s.from.replace(/^from /, "")} lines={s.details.slice(0, 3).map(([a, b]) => `${a}: ${b}`)} button="Book an appointment" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Details</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.details.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>Timeline</k.H3><div className="mt-4"><k.Steps items={s.months} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`vv-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Other services</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="The bridal suite is by appointment only. Sunday appointments can be arranged." /></k.Section>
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
