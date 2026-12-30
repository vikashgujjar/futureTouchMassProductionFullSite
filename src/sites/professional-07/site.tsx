import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Clarity Business Coaching, the website: a founder coach in Mumbai. Warm cream and burnt orange, Instrument Serif headings, a personal layout: who it's for, three programmes with prices, how coaching works and a discovery-call form. */

const k = realSite({
  to, info, links,
  name: "Clarity",
  sub: "Founder coaching · Anaya, Mumbai",
  cta: "Book a discovery call",
  head: "font-instrument-serif",
  colors: { ac: "#c2410c", acDark: "#9a3412", ink: "#1c1917", bg: "#fbf8f4", soft: "#f2ebe1", dark: "#1c1917" },
  radius: "14px",
  button: "999px",
  header: "bar",
  top: "For founders of ₹5–100 crore companies · Free 30-minute discovery call",
  whatsapp: false,
  about: "Business coaching for founders of companies with 10 to 200 people: a one-page plan, a leadership team you trust and a weekly rhythm that frees up your time.",
  where: "Sessions in Mumbai or by video, anywhere in India.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "company", label: "Company", type: "text" as const, half: true },
  { name: "size", label: "Team size", type: "select" as const, options: ["Under 20", "20 – 100", "100 – 500"], half: true },
  { name: "programme", label: "Interested in", type: "select" as const, options: ["1:1 Founder Coaching", "Leadership Team Offsite", "The Founder Circle", "Not sure yet"], defaultValue: (["1:1 Founder Coaching", "Leadership Team Offsite", "The Founder Circle", "Not sure yet"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Let's talk for 30 minutes"}
    sub={"No pitch. We'll look at where you are, where you want to be, and whether coaching is the right next step."}
    fields={fields(preset)}
    submit={"Request my call"}
    success={"Thank you. You'll get a calendar link to pick a time that suits you."}
    side={<div className="mt-6 rounded-[14px] bg-white p-5"><p className="font-semibold">{"Not sure which programme?"}</p><p className="mt-1 opacity-75">{"That's what the call is for."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Ways we can work together"} items={[["1:1 Founder Coaching", "Fortnightly sessions for six months, with WhatsApp access between calls", "₹1,80,000"], ["Leadership Team Offsite", "A two-day facilitated offsite to set annual priorities and owners", "₹2,40,000"], ["The Founder Circle", "Eight founders, one evening a month, a year of peer accountability", "₹96,000"]]} note={"Fees exclude GST. Travel outside Mumbai is billed at cost."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Founder coaching · Anaya, Mumbai"} title={"Build a business that doesn't need you every hour."} text={"I help founders of ₹5–100 crore companies hire leaders, set a clear strategy and get their weekends back."} photo={p.tall} photo2={p.about} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a free discovery call"}</k.Btn><k.Btn href={to.services} kind="outline">{"Programmes"}</k.Btn></>} note={"Coaching founders since 2014"} />
      <k.Strip items={[["Since 2014", "Coaching founders"], ["10–200", "People in your company"], ["3", "Ways to work together"], ["30 min", "Free discovery call"]]} />
      <k.Section tone="soft"><k.Split photo={p.gallery[4]}><k.H2>{"This is for you if"}</k.H2><div className="mt-6"><k.Ticks items={["You run a business with 10 to 200 people", "You've hit a ceiling and suspect it's you, not the market", "Every decision still comes back to your desk", "You want to take a real holiday without the business stalling"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section tone="white"><k.H2 center>{"How coaching works"}</k.H2><div className="mt-10"><k.Steps items={[["Discovery call", "30 minutes on where you are and whether coaching fits."], ["One-page plan", "Your priorities for the year, on a single page."], ["Leadership team", "Who you need, and how to hand over to them."], ["Weekly rhythm", "A meeting cadence that keeps everyone accountable, including you."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"Founders, in their words"}</k.H2><div className="mt-10"><k.Reviews items={[["In eight months I went from approving every hire to having a leadership team that runs the weekly meeting without me.", "Vikram, CEO of a SaaS company"], ["I took my first two-week holiday in six years. The one-page plan is still on my wall.", "Shreya, founder of a D2C home brand"], ["Anaya helped my father and me agree on succession.", "Arvind, MD of a family manufacturing business"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Anaya"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.tall}>
          <k.H2>{"I've been the founder working 90-hour weeks"}</k.H2>
          <k.Prose className="mt-5"><p>{"I built and sold a logistics company in my thirties, and only learned how to step back after nearly burning out. Since 2014 I've coached founders through the same transition: from doing everything to designing the business."}</p><p>{"My work is practical. We set a one-page plan, build your leadership team and install a weekly rhythm that keeps everyone accountable, including you. I work with a small number of founders at a time, in person in Mumbai or by video."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["2014", "Coaching since"], ["6 months", "Typical 1:1 programme"], ["8", "Founders per Circle"], ["Free", "Discovery call"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[4], p.about]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Programmes"} crumb={[["Programmes"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"One-to-one coaching, leadership team offsites and a peer group for founders."}</p></k.Banner>
      <k.Section><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Programmes", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a discovery call"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How coaching works"}</k.H3><div className="mt-4"><k.Steps items={[["Discovery call", "30 minutes on where you are and whether coaching fits."], ["One-page plan", "Your priorities for the year, on a single page."], ["Leadership team", "Who you need, and how to hand over to them."], ["Weekly rhythm", "A meeting cadence that keeps everyone accountable, including you."]]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`cb-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other programmes"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[4]} />
      <k.Section><k.ContactCards note={"Sessions run Monday to Friday, 8 am – 7 pm, in Mumbai or by video."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.hero} />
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
