import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Frame & Light Studio, the website: a photography studio in Mumbai. White and near-black, Archivo, a portfolio-led practical layout: services with rates, selected work, the photographers and a shoot enquiry form. */

const k = realSite({
  to, info, links,
  name: "Frame & Light",
  sub: "Photography studio · Bandra West",
  cta: "Book a shoot",
  head: "font-archivo",
  colors: { ac: "#18181b", acDark: "#000000", ink: "#18181b", bg: "#ffffff", soft: "#f1f1f1", dark: "#0a0a0a" },
  radius: "0px",
  button: "0px",
  header: "dark",
  top: "Portrait, editorial and commercial photography · Daylight studio for hire · Mumbai and on location",
  whatsapp: true,
  about: "A photography studio in Bandra West, Mumbai: portraits, editorial, commercial and product photography, plus a 1,800 sq ft daylight studio for hire.",
  where: "Bandra West, Mumbai.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "service", label: "Shoot type", type: "select" as const, options: ["Portraits", "Editorial", "Commercial", "Studio hire"], defaultValue: (["Portraits", "Editorial", "Commercial", "Studio hire"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "location", label: "Studio or location", type: "select" as const, options: ["Our studio", "On location", "Not sure"], half: true },
  { name: "brief", label: "Tell us about the shoot", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a shoot"}
    sub={"We'll reply with availability and a quote within 24 hours."}
    fields={fields(preset)}
    submit={"Send enquiry"}
    success={"Got it. We'll reply with availability and a quote within 24 hours."}
    side={<div className="mt-6 rounded-[0px] bg-white p-5"><p className="font-semibold">{"Studio hire"}</p><p className="mt-1 opacity-75">{"₹4,500 an hour, with or without one of our photographers."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Rates"} items={[["Portrait session", "2 hours, 1 location, 25 edited images", "₹18,000"], ["Brand day", "Full day: team, product and space, 80 images", "₹65,000"], ["Editorial", "Concept, styling, crew and usage rights", "On request"], ["Commercial", "Campaigns and product, usage licensed per channel", "On proposal"], ["Studio hire", "1,800 sq ft daylight studio with cyc wall and lighting", "₹4,500 / hour"]]} note={"Rates exclude GST. Travel and stay for location shoots are billed at cost."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull kicker={"Photography studio · Bandra West, Mumbai"} title={"Portraits, editorial and commercial photography."} text={"Three photographers and a 1,800 sq ft daylight studio, for personal portraits, magazine stories, campaigns and product imagery."} photo={p.hero} actions={<><k.Btn href={k.ctaHref} kind="light">{"Book a shoot"}</k.Btn><k.Btn href={to.services} kind="ghost">{"See rates"}</k.Btn></>} />
      <k.Strip items={[["From ₹18,000", "Portrait session"], ["₹65,000", "Brand day"], ["₹4,500 / hr", "Studio hire"], ["48 hours", "Preview gallery"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Services & rates", to.services]}>{"Services"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.s.photography}><k.H2>{"The studio"}</k.H2><div className="mt-6"><k.Ticks items={["1,800 sq ft of north light", "A white cyclorama wall", "Professional strobe and continuous lighting", "Hair and make-up room", "Available by the hour, with or without a photographer"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"The photographers"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ritika Sen", role: "Founder · portraits", photo: p.team[0] }, { name: "Zoya Merchant", role: "Editorial & fashion", photo: p.team[1] }, { name: "Arjun Pillai", role: "Commercial & still life", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How a shoot works"}</k.H2><div className="mt-10"><k.Steps items={[["Enquire", "Tell us what you need; we reply with availability and a quote within 24 hours."], ["Plan", "A call about mood, wardrobe, locations and the shot list."], ["Shoot", "In our studio or on location, anywhere in India and abroad."], ["Deliver", "A preview gallery within 48 hours and final edits within 10 working days."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our clients"}</k.H2><div className="mt-10"><k.Reviews items={[["The first headshots I've ever liked. Ritika made it easy.", "Actor, Mumbai"], ["Eighty usable images from one brand day, delivered on time.", "Founder, skincare brand"], ["Great light, and the studio team helped us reset between looks quickly.", "Producer, fashion label"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About the studio"} crumb={[["About us"]]} photo={p.s.photography} />
      <k.Section>
        <k.Split photo={p.gallery[2]}>
          <k.H2>{"Three photographers, one daylight studio"}</k.H2>
          <k.Prose className="mt-5"><p>{"Frame & Light is a photography studio in Bandra West, Mumbai, founded by portrait photographer Ritika Sen. With Zoya Merchant on editorial and fashion and Arjun Pillai on commercial and still life, we cover portraits, magazine stories, campaigns and products."}</p><p>{"Our 1,800 sq ft daylight studio has a white cyclorama wall and a full lighting kit, and other photographers can hire it by the hour."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["3", "Photographers"], ["1,800 sq ft", "Daylight studio"], ["48 hours", "Preview gallery"], ["10 days", "Final edits"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"The photographers"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ritika Sen", role: "Founder · portraits", photo: p.team[0] }, { name: "Zoya Merchant", role: "Editorial & fashion", photo: p.team[1] }, { name: "Arjun Pillai", role: "Commercial & still life", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & rates"} crumb={[["Services & rates"]]} photo={p.gallery[5]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Portraits, editorial, commercial and studio hire."}</p></k.Banner>
      <k.Section><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={2} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & rates", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a shoot"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How a shoot works"}</k.H3><div className="mt-4"><k.Steps items={[["Enquire", "Tell us what you need; we reply with availability and a quote within 24 hours."], ["Plan", "A call about mood, wardrobe, locations and the shot list."], ["Shoot", "In our studio or on location, anywhere in India and abroad."], ["Deliver", "A preview gallery within 48 hours and final edits within 10 working days."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`fl-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other services"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.hero} />
      <k.Section><k.ContactCards note={"The studio is open Monday to Saturday, 9 am – 8 pm. Shoots by booking, 7 days a week."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[2]} />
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
