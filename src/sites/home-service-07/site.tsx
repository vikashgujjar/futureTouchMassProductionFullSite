import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* Handy Hero, the website: a handyman service in Pune. Warm cream with a bright blue, Bricolage Grotesque headings, a friendly practical layout: a fixed price list, the guarantee, handymen and a booking form. */

const k = realSite({
  to, info, links,
  name: "Handy Hero",
  sub: "Handyman services · Pune",
  cta: "Book a handyman",
  head: "font-bricolage",
  colors: { ac: "#1d4ed8", acDark: "#173fae", ink: "#13203d", bg: "#fffaf3", soft: "#fcefd9", dark: "#13203d" },
  radius: "16px",
  button: "999px",
  header: "bar",
  top: "Fixed prices for 60+ jobs · Pune city, PCMC and Hinjewadi · Late? ₹100 off",
  whatsapp: true,
  about: "A handyman service in Pune with fixed prices for over 60 odd jobs: TV mounting, lights and fans, taps, doors, furniture assembly and more.",
  where: "Pune city, PCMC and Hinjewadi.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "job", label: "Job", type: "select" as const, options: ["TV mounting", "Electrical fittings", "Plumbing fixes", "Furniture assembly", "Doors & locks", "Wall hanging", "Something else"], defaultValue: (["TV mounting", "Electrical fittings", "Plumbing fixes", "Furniture assembly", "Doors & locks", "Wall hanging", "Something else"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "slot", label: "Slot", type: "select" as const, options: ["8 – 10 am", "10 am – 12 pm", "12 – 2 pm", "2 – 4 pm", "4 – 6 pm", "6 – 8 pm"], half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "area", label: "Area", type: "text" as const, half: true },
  { name: "details", label: "Describe the job(s)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a handyman"}
    sub={"We'll confirm the slot and your handyman's name by WhatsApp."}
    fields={fields(preset)}
    submit={"Book my handyman"}
    success={"Booked. We'll confirm the slot and your handyman's name by WhatsApp."}
    side={<div className="mt-6 rounded-[16px] bg-white p-5"><p className="font-semibold">{"Minimum visit ₹299"}</p><p className="mt-1 opacity-75">{"Pune city, PCMC and Hinjewadi. Add several jobs to one visit."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Price list"} items={[["Fix a leaking tap", "Washer or cartridge", "₹299"], ["Install a light or fan", "Per fitting", "₹349"], ["Hang pictures or mirrors", "Up to 4 items", "₹399"], ["Door that won't close", "Hinge, lock or planing", "₹449"], ["Wall-mount a TV", "Up to 55 inches", "₹699"], ["Assemble flat-pack", "Wardrobe, bed or desk", "₹799"], ["Curtain rods or blinds", "Per window", "₹299"], ["Not listed?", "Describe the job for a fixed price", "Ask us"]]} note={"Prices include labour and a 30-day guarantee. Parts are billed at MRP. Minimum visit ₹299."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Handyman · Pune"} title={"That little job you keep putting off? Sorted."} text={"Fixed prices for 60+ odd jobs. A friendly, verified handyman at your door, often the same day, with tools, ladder and drop-sheets."} photo={p.team[1]} photo2={p.tall} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a handyman"}</k.Btn><k.Btn href={to.services} kind="outline">{"See the price list"}</k.Btn></>} note={"Book before 1 pm for a same-day visit"} />
      <k.Strip items={[["From ₹299", "Fixed-price jobs"], ["Same day", "Book before 1 pm"], ["30 days", "Fix warranty"], ["₹100 off", "If we're late"]]} />
      <k.Section tone="white"><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"Easy as 1-2-3"}</k.H3><div className="mt-4"><k.Steps items={[["Pick your jobs", "Choose from the list or describe it; add photos if you like."], ["Choose a 2-hour slot", "Morning, afternoon or evening, 7 days a week."], ["Your handyman arrives", "Tools, ladder and drop-sheets included. Pay by UPI when done."]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.H2 center>{"Easy as 1-2-3"}</k.H2><div className="mt-10"><k.Steps items={[["Pick your jobs", "Choose from the list or describe it; add photos if you like."], ["Choose a 2-hour slot", "Morning, afternoon or evening, 7 days a week."], ["Your handyman arrives", "Tools, ladder and drop-sheets included. Pay by UPI when done."]]} /></div></k.Section>
      <k.Section><k.H2 more={["Price list", to.services]}>{"Popular jobs"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={4} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[3]}><k.H2>{"The Hero guarantee"}</k.H2><div className="mt-6"><k.Ticks items={["Fixed price, approved by you before any work starts", "On time, or ₹100 off the bill", "Same problem back within 30 days? We fix it free", "Background-checked handymen", "We clean up before we leave"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2>{"Meet a couple of our handymen"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ramesh", role: "Carpentry & doors · 19 years", photo: p.team[1] }, { name: "Sunil", role: "Electrical & fittings · 12 years", photo: p.team[2] }]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"Happy homes"}</k.H2><div className="mt-10"><k.Reviews items={[["Mounted the TV, fixed two leaky taps and hung 12 frames in one visit.", "Priya, Aundh"], ["The fixed price was exactly what I paid. No 'extra parts' story.", "Kunal, Wakad"], ["Assembled a wardrobe that defeated me for two weekends, in 90 minutes.", "Neha, Kharadi"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About Handy Hero"} crumb={[["About us"]]} photo={p.tall} />
      <k.Section>
        <k.Split photo={p.about}>
          <k.H2>{"Small jobs, done properly"}</k.H2>
          <k.Prose className="mt-5"><p>{"Handy Hero started because getting a small job done in Pune was harder than it should be: nobody wanted a 20-minute job, and nobody would give a price upfront. So we wrote a price list for over 60 common jobs and hired experienced, background-checked handymen to do them."}</p><p>{"You see the price before you book, approve it before work starts and pay when it's done. If we're late, you get ₹100 off; if the same problem comes back within 30 days, we fix it free."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["60+", "Fixed-price jobs"], ["7 days", "8 am – 8 pm"], ["30 days", "Fix warranty"], ["₹299", "Minimum visit"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Meet a couple of our handymen"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Ramesh", role: "Carpentry & doors · 19 years", photo: p.team[1] }, { name: "Sunil", role: "Electrical & fittings · 12 years", photo: p.team[2] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Price list"} crumb={[["Price list"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">{"TV mounting, electrical fittings, plumbing fixes, furniture assembly, doors and wall hanging."}</p></k.Banner>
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
      <k.Banner title={s.name} crumb={[["Price list", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a handyman"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"The Hero guarantee"}</k.H3><div className="mt-4"><k.Ticks items={["Fixed price, approved by you before any work starts", "On time, or ₹100 off the bill", "Same problem back within 30 days? We fix it free", "Background-checked handymen", "We clean up before we leave"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`hh-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other jobs"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.about} />
      <k.Section><k.ContactCards note={"Visits 8 am – 8 pm, 7 days a week. Book before 1 pm for a same-day visit."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[4]} />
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
