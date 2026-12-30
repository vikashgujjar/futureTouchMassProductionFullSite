import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Pixel & Pine, the website: a design studio in Bengaluru. Off-white and pine green, Unbounded headings, a friendly studio layout: services with starting prices, recent work, sprint process, the team and a project form. */

const k = realSite({
  to, info, links,
  name: "Pixel & Pine",
  sub: "Design studio · Indiranagar, Bengaluru",
  cta: "Start a project",
  head: "font-unbounded",
  colors: { ac: "#2f6b4f", acDark: "#24543e", ink: "#1a1d1b", bg: "#fbfaf6", soft: "#eef0e8", dark: "#1a1d1b" },
  radius: "18px",
  button: "999px",
  header: "bar",
  top: "Brand identity, websites and campaigns for consumer brands · Now booking next quarter",
  whatsapp: false,
  about: "A 14-person design studio in Indiranagar, Bengaluru: brand identity, websites, campaigns and motion for consumer brands.",
  where: "Indiranagar, Bengaluru.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "need", label: "I need", type: "select" as const, options: ["Brand identity", "A website", "A campaign", "Motion", "All of it"], defaultValue: (["Brand identity", "A website", "A campaign", "Motion", "All of it"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "budget", label: "Budget", type: "select" as const, options: ["₹6 – 12 lakh", "₹12 – 25 lakh", "₹25 lakh +"], half: true },
  { name: "brief", label: "About your brand", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Got a brave idea?"}
    sub={"Tell us about it. Nisha replies personally within two working days, even if it's a no."}
    fields={fields(preset)}
    submit={"Send it"}
    success={"Got it! Nisha will reply personally within two working days."}
    side={<div className="mt-6 rounded-[18px] bg-white p-5"><p className="font-semibold">{"Early-stage founder?"}</p><p className="mt-1 opacity-75">{"We keep two slots each quarter with flexible payment terms."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Starting prices"} items={[["Brand identity", "Strategy, naming, identity system and guidelines", "from ₹6 lakh"], ["Website", "Design and build, Shopify stores and design systems", "from ₹12 lakh"], ["Campaigns", "Concepts, art direction, social and outdoor", "On brief"], ["Retainer", "Ongoing design, reports, tests and tweaks", "from ₹2.5 lakh / month"]]} note={"GST extra. We keep two slots each quarter for early-stage founders, with flexible payment terms."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Design studio · Indiranagar, Bengaluru"} title={"Brands people actually remember."} text={"A 14-person design studio. Identity, websites and campaigns for brave consumer brands."} photo={p.gallery[4]} photo2={p.gallery[0]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Start a project"}</k.Btn><k.Btn href={to.services} kind="outline">{"What we do"}</k.Btn></>} note={"Now booking next quarter"} />
      <k.Strip items={[["14", "People in the studio"], ["From ₹6 lakh", "Brand identity"], ["8–12 weeks", "Typical website"], ["2 days", "We reply to every message"]]} />
      <k.Section><k.H2 more={["Services", to.services]}>{"What we do"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><div><k.H3>{"Recent work"}</k.H3><div className="mt-4"><k.Table head={["Client", "Project", "What we made"]} rows={[[<b key="t0" className="font-semibold">{"Kulfi Collective"}</b>, "Brand identity", "Hand-lettered logotype and packaging for 24 flavours"], [<b key="t1" className="font-semibold">{"Leafline Studio"}</b>, "Website", "A plant-care subscription store"], [<b key="t2" className="font-semibold">{"Tint Paints"}</b>, "Campaign", "A colour-naming contest"], [<b key="t3" className="font-semibold">{"Moodboard Mag"}</b>, "Editorial design", "A quarterly print magazine and its digital edition"]]} /></div></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How we work"}</k.H2><div className="mt-10"><k.Steps items={[["Sprint 0 · Discover", "Workshops, audits and a one-page brief we both sign."], ["Sprints 1–2 · Make", "Design and build in weekly demos. No big reveal."], ["Sprint 3 · Launch", "Testing, launch day and handover."], ["After · Grow", "Monthly reports, tests and tweaks on retainer."]]} /></div></k.Section>
      <k.Section tone="white"><k.H2>{"The humans"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Nisha Rao", role: "Founder & creative director", photo: p.team[0] }, { name: "Diya Kapoor", role: "Design lead", photo: p.team[1] }, { name: "Sameer Joshi", role: "Tech lead", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["Weekly demos meant there were no surprises at launch.", "Founder, plant-care brand"], ["They understood our product better after one workshop than our last agency did in a year.", "Marketing head, paint company"], ["The packaging made people pick us up off the shelf.", "Co-founder, ice-cream brand"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the studio"} crumb={[["About us"]]} photo={p.gallery[5]} />
      <k.Section>
        <k.Split photo={p.gallery[3]}>
          <k.H2>{"Ten years of making things for brands we like"}</k.H2>
          <k.Prose className="mt-5"><p>{"Pixel & Pine is a 14-person design studio in Indiranagar, Bengaluru, founded by creative director Nisha Rao. We design brand identities, websites, campaigns and motion for consumer brands, from first-time founders to established names."}</p><p>{"We work in short sprints with a demo every week, so there's never a big reveal. Every project starts with a one-page brief we both sign, and Nisha replies personally to every new enquiry."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["14", "People"], ["Weekly", "Demos"], ["2", "Founder slots each quarter"], ["2 days", "Reply time"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"The humans"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Nisha Rao", role: "Founder & creative director", photo: p.team[0] }, { name: "Diya Kapoor", role: "Design lead", photo: p.team[1] }, { name: "Sameer Joshi", role: "Tech lead", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services"} crumb={[["Services"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Brand identity, websites, campaigns and motion."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Recent work"}</k.H3><div className="mt-4"><k.Table head={["Client", "Project", "What we made"]} rows={[[<b key="t0" className="font-semibold">{"Kulfi Collective"}</b>, "Brand identity", "Hand-lettered logotype and packaging for 24 flavours"], [<b key="t1" className="font-semibold">{"Leafline Studio"}</b>, "Website", "A plant-care subscription store"], [<b key="t2" className="font-semibold">{"Tint Paints"}</b>, "Campaign", "A colour-naming contest"], [<b key="t3" className="font-semibold">{"Moodboard Mag"}</b>, "Editorial design", "A quarterly print magazine and its digital edition"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Start a project"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How we work"}</k.H3><div className="mt-4"><k.Steps items={[["Sprint 0 · Discover", "Workshops, audits and a one-page brief we both sign."], ["Sprints 1–2 · Make", "Design and build in weekly demos. No big reveal."], ["Sprint 3 · Launch", "Testing, launch day and handover."], ["After · Grow", "Monthly reports, tests and tweaks on retainer."]]} /></div></div>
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
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note={"The studio is open Monday to Friday, 10 am – 7 pm. We reply to every message within two working days, even if it's a no."} /></k.Section>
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
