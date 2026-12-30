import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Derma Studio, the website: a clinical dermatology practice in Jubilee Hills, Hyderabad. Warm beige and dusty rose, Tenor Sans headings, a calm centred layout: concerns, per-session prices, doctors and a consultation form. */

const k = realSite({
  to, info, links,
  name: "Derma Studio",
  sub: "Clinical dermatology · Jubilee Hills",
  cta: "Book a consultation",
  head: "font-tenor",
  colors: { ac: "#9c5f61", acDark: "#7f4b4d", ink: "#3a2b2b", bg: "#f7f1ec", soft: "#efe3db", dark: "#3a2b2b" },
  radius: "4px",
  button: "999px",
  header: "center",
  top: "Tue – Sun, 10 am – 7 pm · Consultation ₹900, adjusted against your first treatment",
  whatsapp: true,
  about: "A clinical dermatology practice in Jubilee Hills, Hyderabad, for acne, pigmentation, hair fall and skin ageing, with evidence-based treatments and no upselling.",
  where: "Road No. 36, Jubilee Hills, Hyderabad.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "concern", label: "Main concern", type: "select" as const, options: ["Acne & scars", "Pigmentation", "Hair fall", "Injectables", "Peels & lasers", "Other"], defaultValue: (["Acne & scars", "Pigmentation", "Hair fall", "Injectables", "Peels & lasers", "Other"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "notes", label: "Anything else? (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a consultation"}
    sub={"₹900, adjusted against your first treatment. We'll confirm on WhatsApp today."}
    fields={fields(preset)}
    submit={"Request appointment"}
    success={"Thank you. We'll confirm your consultation by WhatsApp today."}
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">{"Bring your products"}</p><p className="mt-1 opacity-75">{"Come with your usual routine and bring your products so we can review them."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Treatments, per session"} items={[["Consultation + dermoscopy scan", "30 minutes, adjusted against first treatment", "₹900"], ["Medical facials & peels", "Salicylic, mandelic and TCA peels", "From ₹3,500"], ["Laser & pigment care", "For scars, freckles and spots", "From ₹6,000"], ["Injectables", "Conservatively dosed", "From ₹12,000"]]} note={"Most plans need 3–6 sessions a few weeks apart. Your plan is priced in writing."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Clinical dermatology · Hyderabad"} title={"Skin science, quietly done well."} text={"Qualified dermatologists, evidence-based treatments and no upselling. We'll tell you when a sunscreen is all you need."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="light">{"Book a consultation"}</k.Btn><k.Btn href={k.wa} kind="ghost" external>{"WhatsApp us"}</k.Btn></>} />
      <k.Strip items={[["₹900", "Consultation, adjusted later"], ["30 min", "Consultation + skin scan"], ["No", "In-house product line"], ["3–6", "Sessions in most plans"]]} />
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"A dermatologist's basic routine"}</k.H3><div className="mt-4"><k.Table head={["When", "Steps"]} rows={[[<b key="t0" className="font-semibold">{"Morning"}</b>, "Gentle cleanser · vitamin C serum · moisturiser · SPF 50 sunscreen"], [<b key="t1" className="font-semibold">{"Evening"}</b>, "Cleanser · prescribed active · barrier cream"], [<b key="t2" className="font-semibold">{"Weekly"}</b>, "Hydrating mask · pillowcase change · progress photo"]]} /></div><p className="mt-3 text-sm opacity-60">{"A starting point we personalise at your consultation."}</p></div></div></k.Section>
      <k.Section><k.H2 more={["Treatments & prices", to.services]}>{"What brings you in?"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="white"><k.H2>{"Your dermatologists"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Ananya Reddy", role: "MD Dermatology · 14 yrs · acne, pigmentation, skin of colour", photo: p.team[1] }, { name: "Dr. Vikram Desai", role: "MD, DNB Dermatology · 11 yrs · lasers, scars, hair", photo: p.team[0] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From patients"}</k.H2><div className="mt-10"><k.Reviews items={[["Dr. Ananya told me to stop half my products. My skin has never been calmer.", "Sravya, Banjara Hills"], ["Clear explanation of my acne scars, and a realistic plan for the laser sessions.", "Karthik, Madhapur"], ["No pressure to buy anything. Just good advice.", "Fatima, Jubilee Hills"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Derma Studio"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Evidence first, products last"}</k.H2>
          <k.Prose className="mt-5"><p>{"Derma Studio is a dermatology practice in Jubilee Hills run by two dermatologists. Every plan starts with a 30-minute consultation and a dermoscopy skin scan, and we only recommend treatments with good evidence behind them."}</p><p>{"We don't sell an in-house product line, so our advice stays unbiased. Sometimes the right answer is a simpler routine and a good sunscreen."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["2", "Dermatologists"], ["25 yrs", "Combined experience"], ["30 min", "Every consultation"], ["0", "Own-brand products"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Your dermatologists"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Ananya Reddy", role: "MD Dermatology · 14 yrs · acne, pigmentation, skin of colour", photo: p.team[1] }, { name: "Dr. Vikram Desai", role: "MD, DNB Dermatology · 11 yrs · lasers, scars, hair", photo: p.team[0] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Treatments & prices"} crumb={[["Treatments & prices"]]} photo={p.gallery[1]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Acne and scars, pigmentation, hair fall, injectables, peels and lasers."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"A dermatologist's basic routine"}</k.H3><div className="mt-4"><k.Table head={["When", "Steps"]} rows={[[<b key="t0" className="font-semibold">{"Morning"}</b>, "Gentle cleanser · vitamin C serum · moisturiser · SPF 50 sunscreen"], [<b key="t1" className="font-semibold">{"Evening"}</b>, "Cleanser · prescribed active · barrier cream"], [<b key="t2" className="font-semibold">{"Weekly"}</b>, "Hydrating mask · pillowcase change · progress photo"]]} /></div><p className="mt-3 text-sm opacity-60">{"A starting point we personalise at your consultation."}</p></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Treatments & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a consultation"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`ds-${s.slug}`} items={s.faq} /></div></div>
        <div className="mt-12 rounded-[var(--r)] bg-[var(--soft)] p-5 text-sm"><p className="font-semibold">{"Results vary"}</p><p className="mt-1 opacity-80">{"Every skin is different. Your dermatologist will explain what's realistic for you, how many sessions you may need and any downtime before you start."}</p></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other concerns"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.tall} />
      <k.Section><k.ContactCards note={"Open Tuesday to Sunday, 10 am – 7 pm, by appointment."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[3]} />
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
