import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* LinguaPro Institute, the website: a language institute in Delhi. Cool white, navy and red, Lora headings, a practical layout: languages, levels and hours, fees per level, how classes work and an enrolment form. */

const k = realSite({
  to, info, links,
  name: "LinguaPro",
  sub: "Language institute · Hauz Khas, New Delhi & online",
  cta: "Enrol now",
  head: "font-lora",
  colors: { ac: "#b91c1c", acDark: "#991818", ink: "#151a2b", bg: "#fbfbfd", soft: "#eef0f6", dark: "#151a2b" },
  radius: "10px",
  button: "8px",
  header: "bar",
  top: "French · German · Spanish · Japanese · Business English · Batches of 12 · In class or live online",
  whatsapp: true,
  about: "A language institute in Hauz Khas, New Delhi, teaching French, German, Spanish, Japanese and Business English from beginner to advanced, in class and live online.",
  where: "Hauz Khas, New Delhi, and live online.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "language", label: "Language", type: "select" as const, options: ["French", "German", "Spanish", "Japanese", "Business English"], defaultValue: (["French", "German", "Spanish", "Japanese", "Business English"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "level", label: "Level", type: "select" as const, options: ["A1 · Beginner", "A2 · Elementary", "B1 · Intermediate", "B2 · Upper intermediate", "C1 · Advanced", "Not sure"], half: true },
  { name: "mode", label: "Mode", type: "select" as const, options: ["In class", "Live online"], half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Enrol for the July batch"}
    sub={"Seats are capped at 12 per batch. We'll hold your seat for 48 hours and send the payment link by email."}
    fields={fields(preset)}
    submit={"Reserve my seat"}
    success={"Merci! Your seat is held for 48 hours. We'll send the payment link by email."}
    side={<div className="mt-6 rounded-[10px] bg-white p-5"><p className="font-semibold">{"Not sure of your level?"}</p><p className="mt-1 opacity-75">{"Tell us in the form and a teacher will call for a quick placement chat."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Fees per level"} items={[["French, German or Spanish", "About 70 hours · 3 classes a week for 3 months", "₹16,000 / level"], ["Japanese", "About 80 hours, including script practice", "₹18,000 / level"], ["Business English", "About 60 hours, for working professionals", "₹20,000 / level"], ["One-to-one", "Any language, flexible timing", "₹1,200 / hour"]]} note={"Books and an institute certificate for each level are included. Official exam fees are paid separately."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Language institute · Hauz Khas, New Delhi & online"} title={"Learn a language with native-speaker teachers."} text={"French, German, Spanish, Japanese and Business English, from complete beginner to advanced, in batches of 12, in class or live online."} photo={p.gallery[0]} photo2={p.s.study} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Enrol now"}</k.Btn><k.Btn href={to.services} kind="outline">{"Languages & fees"}</k.Btn></>} note={"July batches now open"} />
      <k.Strip items={[["5", "Languages"], ["12", "Students per batch, max"], ["60 – 80 hrs", "Per level"], ["Free", "Friday conversation club"]]} />
      <k.Section><k.H2 more={["Languages & fees", to.services]}>{"Languages"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><div><k.H3>{"Levels"}</k.H3><div className="mt-4"><k.Table head={["Level", "You can"]} rows={[[<b key="t0" className="font-semibold">{"A1 · Beginner"}</b>, "Introduce yourself, order food, ask for directions"], [<b key="t1" className="font-semibold">{"A2 · Elementary"}</b>, "Handle everyday conversations"], [<b key="t2" className="font-semibold">{"B1 · Intermediate"}</b>, "Talk about travel, work and opinions"], [<b key="t3" className="font-semibold">{"B2 · Upper intermediate"}</b>, "Follow meetings and the news"], [<b key="t4" className="font-semibold">{"C1 · Advanced"}</b>, "Use the language fluently at work"]]} /></div><p className="mt-3 text-sm opacity-60">{"Levels follow the Common European Framework (CEFR). Not sure of your level? Take a short placement test."}</p></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[4]}><k.H2>{"How classes work"}</k.H2><div className="mt-6"><k.Ticks items={["Every batch runs in class and live online; switch any week", "Native-speaker and specialist teachers", "Full mock exams in real exam conditions", "Free Friday conversation club for all levels", "Preparation for official international exams if you want one"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"Getting started"}</k.H2><div className="mt-10"><k.Steps items={[["Placement test", "Six questions online, or a quick chat with a teacher."], ["Choose a batch", "Morning, evening or weekend, in class or online."], ["Reserve your seat", "Held for 48 hours while we send the payment link."], ["Start speaking", "From your very first class."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our students"}</k.H2><div className="mt-10"><k.Reviews items={[["Claire's classes made French feel like a conversation, not a textbook.", "Student, French B1"], ["Switching between online and classroom every week made it easy to keep going.", "Working professional, German A2"], ["The Friday club is where I finally stopped being scared of speaking.", "Student, Spanish A2"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About LinguaPro"} crumb={[["About us"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.Split photo={p.s.study}>
          <k.H2>{"Native-speaker teachers, small batches"}</k.H2>
          <k.Prose className="mt-5"><p>{"LinguaPro Institute teaches French, German, Spanish, Japanese and Business English in Hauz Khas, New Delhi, and live online. Our teachers include native speakers such as Claire Dubois, our head of French, from Lyon, and Jonas Becker, who teaches German and Business English, from Hamburg."}</p><p>{"Batches are capped at 12, every batch runs both in class and online so you can switch any week, and our Friday conversation club is free for all students."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["5", "Languages"], ["12", "Per batch, max"], ["A1 – C1", "Levels"], ["Weekly", "Switch online or in class"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[4], p.s.study]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Languages & fees"} crumb={[["Languages & fees"]]} photo={p.gallery[4]}><p className="mt-4 max-w-xl text-lg text-white/85">{"French, German, Spanish, Japanese and Business English."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Levels"}</k.H3><div className="mt-4"><k.Table head={["Level", "You can"]} rows={[[<b key="t0" className="font-semibold">{"A1 · Beginner"}</b>, "Introduce yourself, order food, ask for directions"], [<b key="t1" className="font-semibold">{"A2 · Elementary"}</b>, "Handle everyday conversations"], [<b key="t2" className="font-semibold">{"B1 · Intermediate"}</b>, "Talk about travel, work and opinions"], [<b key="t3" className="font-semibold">{"B2 · Upper intermediate"}</b>, "Follow meetings and the news"], [<b key="t4" className="font-semibold">{"C1 · Advanced"}</b>, "Use the language fluently at work"]]} /></div><p className="mt-3 text-sm opacity-60">{"Levels follow the Common European Framework (CEFR). Not sure of your level? Take a short placement test."}</p></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Languages & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Enrol now"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"How classes work"}</k.H3><div className="mt-4"><k.Ticks items={["Every batch runs in class and live online; switch any week", "Native-speaker and specialist teachers", "Full mock exams in real exam conditions", "Free Friday conversation club for all levels", "Preparation for official international exams if you want one"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`lp-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other languages"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[0]} />
      <k.Section><k.ContactCards note={"Classes run Monday to Saturday, 8 am – 9 pm. The conversation club meets on Fridays at 7 pm."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[5]} />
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
