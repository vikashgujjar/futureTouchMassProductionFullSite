import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Little Explorers Learning Centre, the website: a preschool in Bengaluru. Warm cream, sunny yellow and blue, Poppins, a friendly parents' layout: programmes with fees, a day at the centre, safety, parent feedback and a visit booking form. */

const k = realSite({
  to, info, links,
  name: "Little Explorers",
  sub: "Preschool & after-school · Whitefield",
  cta: "Book a visit",
  head: "font-poppins",
  colors: { ac: "#0369a1", acDark: "#075985", ink: "#172033", bg: "#fffdf7", soft: "#fdf2d8", dark: "#172033" },
  radius: "20px",
  button: "999px",
  header: "bar",
  top: "Admissions open for June 2026 · Book a 45-minute school visit",
  whatsapp: true,
  about: "A play-based preschool and after-school centre in Whitefield, Bengaluru, for children aged 1.5 to 10: small groups, trained teachers and plenty of outdoor play.",
  where: "ITPL Main Road, Whitefield, Bengaluru.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "child", label: "Child's name", type: "text" as const, half: true },
  { name: "age", label: "Child's age", type: "text" as const, half: true },
  { name: "programme", label: "Programme", type: "select" as const, options: ["Playgroup (1.5 – 3 yrs)", "Nursery & KG (3 – 6 yrs)", "After-school club (6 – 10 yrs)"], defaultValue: (["Playgroup (1.5 – 3 yrs)", "Nursery & KG (3 – 6 yrs)", "After-school club (6 – 10 yrs)"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
];
const book = (preset?: string) => (
  <k.Book
    title={"Come and play with us"}
    sub={"Book a 45-minute visit. Your child joins a class while you meet the head teacher."}
    fields={fields(preset)}
    submit={"Book our visit"}
    success={"Thank you! We'll call to fix a visit time that suits your family."}
    side={<div className="mt-6 rounded-[20px] bg-white p-5"><p className="font-semibold">{"Settling in"}</p><p className="mt-1 opacity-75">{"The first week is gradual, starting with one hour on day one."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Programmes & fees"} items={[["Playgroup (1.5 – 3 yrs)", "Sensory play, music and first friendships · 3 hours a day", "₹9,500 / month"], ["Nursery & KG (3 – 6 yrs)", "Phonics, numbers and Montessori materials", "₹12,000 / month"], ["After-school club (6 – 10 yrs)", "Homework help, STEM tinkering, art and outdoor games", "₹6,500 / month"]]} note={"Fees are paid each term. One-time admission fee ₹15,000. Meals included; transport extra."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Preschool & after-school · Whitefield, Bengaluru"} title={"A play-based preschool where children learn by doing."} text={"Playgroup, nursery and KG, and an after-school club, with small groups, trained teachers and lots of time outdoors."} photo={p.hero} photo2={p.gallery[3]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a school visit"}</k.Btn><k.Btn href={to.services} kind="outline">{"Programmes & fees"}</k.Btn></>} note={"Admissions open for June 2026"} />
      <k.Strip items={[["1.5 – 10", "Ages"], ["1 : 6", "Adults to children in playgroup"], ["Daily", "Photo updates for parents"], ["Nut-free", "Fresh snacks and lunch"]]} />
      <k.Section><k.H2 more={["Programmes & fees", to.services]}>{"Programmes"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><div><k.H3>{"A day at Little Explorers"}</k.H3><div className="mt-4"><k.Table head={["Time", "What happens"]} rows={[[<b key="t0" className="font-semibold">{"9:00 am"}</b>, "Hello circle and songs"], [<b key="t1" className="font-semibold">{"9:30 am"}</b>, "Discovery corners"], [<b key="t2" className="font-semibold">{"10:30 am"}</b>, "Fruit break"], [<b key="t3" className="font-semibold">{"11:00 am"}</b>, "Outdoor play"], [<b key="t4" className="font-semibold">{"11:45 am"}</b>, "Story time"], [<b key="t5" className="font-semibold">{"12:30 pm"}</b>, "Home time"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[1]}><k.H2>{"Safe, happy and looked after"}</k.H2><div className="mt-6"><k.Ticks items={["Police-verified, first-aid-trained staff", "One adult for every six children in playgroup", "Live CCTV for parents in our app", "Fresh, nut-free snacks and home-style lunch", "GPS-tracked vans with a woman attendant on every route"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"Admissions"}</k.H2><div className="mt-10"><k.Steps items={[["Visit", "45 minutes: your child joins a class while you meet the head teacher."], ["Apply", "A short form and your child's documents."], ["Settle in", "A gradual first week, with a parent nearby for the first two days."], ["Stay in touch", "Daily photos and updates in the parent app."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"Happy parents"}</k.H2><div className="mt-10"><k.Reviews items={[["My shy daughter now sings at every family dinner. The teachers are magic.", "Parent of a 4-year-old"], ["The daily photo updates make my workday so much easier.", "Parent of a 3-year-old"], ["Clean, safe and so much colour. She runs in every morning.", "Parent of a 5-year-old"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Little Explorers"} crumb={[["About us"]]} photo={p.gallery[1]} />
      <k.Section>
        <k.Split photo={p.gallery[3]}>
          <k.H2>{"Children learn best through play"}</k.H2>
          <k.Prose className="mt-5"><p>{"Little Explorers is a play-based preschool and after-school centre on ITPL Main Road, Whitefield. We look after children from 18 months to 10 years in small groups, with trained teachers and helpers."}</p><p>{"Our days mix free play, Montessori materials, stories, music and plenty of time outdoors. Parents get photo updates every day and can watch the classroom on live CCTV through our app."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["1.5 – 10", "Ages"], ["1 : 6", "Playgroup ratio"], ["Daily", "Photo updates"], ["Live", "CCTV for parents"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[1], p.gallery[3], p.s.art]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Programmes & fees"} crumb={[["Programmes & fees"]]} photo={p.hero}><p className="mt-4 max-w-xl text-lg text-white/85">{"Playgroup, nursery and KG, and an after-school club."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"A day at Little Explorers"}</k.H3><div className="mt-4"><k.Table head={["Time", "What happens"]} rows={[[<b key="t0" className="font-semibold">{"9:00 am"}</b>, "Hello circle and songs"], [<b key="t1" className="font-semibold">{"9:30 am"}</b>, "Discovery corners"], [<b key="t2" className="font-semibold">{"10:30 am"}</b>, "Fruit break"], [<b key="t3" className="font-semibold">{"11:00 am"}</b>, "Outdoor play"], [<b key="t4" className="font-semibold">{"11:45 am"}</b>, "Story time"], [<b key="t5" className="font-semibold">{"12:30 pm"}</b>, "Home time"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Programmes & fees", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a visit"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Safe, happy and looked after"}</k.H3><div className="mt-4"><k.Ticks items={["Police-verified, first-aid-trained staff", "One adult for every six children in playgroup", "Live CCTV for parents in our app", "Fresh, nut-free snacks and home-style lunch", "GPS-tracked vans with a woman attendant on every route"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`le-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other programmes"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[3]} />
      <k.Section><k.ContactCards note={"The preschool runs Monday to Friday, 9 am – 12:30 pm, and the after-school club until 6:30 pm. Visits by appointment."} /></k.Section>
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
