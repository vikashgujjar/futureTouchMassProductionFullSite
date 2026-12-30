import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* SparkleClean Home Services, the website: a home cleaning company in Bengaluru. Clean aqua and white, Plus Jakarta Sans, a practical layout: room-based prices, add-ons, the deep-clean checklist and a booking form. */

const k = realSite({
  to, info, links,
  name: "SparkleClean",
  sub: "Home cleaning · Bengaluru",
  cta: "Book a clean",
  head: "font-jakarta",
  colors: { ac: "#0e7490", acDark: "#0b5c72", ink: "#0c2a35", bg: "#f5fbfd", soft: "#e1f2f7", dark: "#0c2a35" },
  radius: "14px",
  button: "999px",
  header: "bar",
  top: "Slots 8 am – 6 pm, 7 days across Bengaluru · Pay after the clean · Free re-clean within 24 hours",
  whatsapp: true,
  about: "A home cleaning company in Bengaluru: regular and deep cleans, kitchen and bathroom cleans and move-in or move-out cleans, with prices before you book.",
  where: "Office in HSR Layout; teams cover all of Bengaluru.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "clean", label: "Type of clean", type: "select" as const, options: ["Regular clean", "Deep clean", "Kitchen deep clean", "Bathroom deep clean", "Move-in / move-out"], defaultValue: (["Regular clean", "Deep clean", "Kitchen deep clean", "Bathroom deep clean", "Move-in / move-out"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "rooms", label: "Rooms", type: "select" as const, options: ["1 BHK", "2 BHK", "3 BHK", "4 BHK or villa"], half: true },
  { name: "date", label: "Date", type: "date" as const, half: true },
  { name: "slot", label: "Slot", type: "select" as const, options: ["8 – 10 am", "10 am – 12 pm", "12 – 2 pm", "2 – 4 pm", "4 – 6 pm"], half: true },
  { name: "address", label: "Address & landmark", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a clean"}
    sub={"We'll confirm by SMS and send your cleaner's name and photo the evening before."}
    fields={fields(preset)}
    submit={"Confirm booking"}
    success={"Booked. We'll SMS your cleaner's name and photo the evening before."}
    side={<div className="mt-6 rounded-[14px] bg-white p-5"><p className="font-semibold">{"Pay after the clean"}</p><p className="mt-1 opacity-75">{"Nothing is charged when you book. Pay by UPI, card or cash once you've checked the work."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Prices"} items={[["Regular clean", "₹899 + ₹250 per room", "From ₹899"], ["Deep clean", "₹2,499 + ₹650 per room", "From ₹2,499"], ["Move-in / move-out clean", "₹3,499 + ₹800 per room", "From ₹3,499"], ["Inside fridge", "Add-on", "₹349"], ["Inside oven", "Add-on", "₹399"], ["Balcony", "Add-on", "₹299"], ["Sofa shampoo", "3-seater, add-on", "₹899"]]} note={"Count bedrooms, the living room and the kitchen as rooms. Bathrooms are included. Prices include GST."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Home cleaning · across Bengaluru"} title={"A spotless home, with the price before you book."} text={"Regular cleans, deep cleans and move-out cleans by background-checked, trained cleaners who bring their own products and machines. Pay after the clean."} photo={p.hero} photo2={p.gallery[3]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a clean"}</k.Btn><k.Btn href={to.services} kind="outline">{"See prices"}</k.Btn></>} note={"Free re-clean within 24 hours if anything is missed"} />
      <k.Strip items={[["From ₹899", "Regular clean"], ["From ₹2,499", "Deep clean"], ["Pay after", "The clean is done"], ["24 hours", "Free re-clean window"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Services & prices", to.services]}>{"Our cleans"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section><div><k.H3>{"What a deep clean covers"}</k.H3><div className="mt-4"><k.Table head={["Room", "What we do"]} rows={[[<b key="t0" className="font-semibold">{"Kitchen"}</b>, "Degrease hob and chimney filter, inside microwave, cabinet fronts and tiles"], [<b key="t1" className="font-semibold">{"Bathrooms"}</b>, "Descale taps and showers, scrub grout and floor, disinfect toilet and basin"], [<b key="t2" className="font-semibold">{"Living & bedrooms"}</b>, "Dust fans, lights and ledges, vacuum sofa and mattress, mop floors"], [<b key="t3" className="font-semibold">{"Throughout"}</b>, "Switchboards, doors, window grilles and skirting wiped"]]} /></div></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[1]}><k.H2>{"Why people stay with us"}</k.H2><div className="mt-6"><k.Ticks items={["Every cleaner is police-verified and trained in-house for three weeks", "Plant-based products that are safe around children and pets", "We bring machines, cloths and all supplies", "A 30-minute arrival window", "Not happy? We come back within 24 hours, free"]} /></div></k.Split></k.Section>
      <k.Section tone="white"><k.H2 center>{"How booking works"}</k.H2><div className="mt-10"><k.Steps items={[["Choose your clean", "Pick the type of clean, number of rooms and any add-ons."], ["Pick a slot", "8 am to 6 pm, 7 days a week."], ["Meet your team", "We SMS your cleaner's name and photo the evening before."], ["Walk through and pay", "Check the work with the team, then pay by UPI, card or cash."]]} /></div></k.Section>
      <k.Section tone="soft"><k.H2 center>{"From our customers"}</k.H2><div className="mt-10"><k.Reviews items={[["Two people, four hours, and our 3BHK looked new before Diwali.", "Pallavi, Whitefield"], ["They moved every piece of furniture. Found my missing earring under the bed!", "Sameer, Indiranagar"], ["Booked at 9, cleaners arrived by 11. Fair price, no add-on surprises.", "Leela, HSR Layout"]]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About SparkleClean"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[4]}>
          <k.H2>{"Cleaners we'd let into our own homes"}</k.H2>
          <k.Prose className="mt-5"><p>{"SparkleClean is a home cleaning company in Bengaluru. Every cleaner is police-verified, trained by us for three weeks and insured, and works with the same checklist so a clean on Monday in Whitefield matches a clean on Sunday in Jayanagar."}</p><p>{"We price by the room, show the total before you book and take payment only after the clean. If anything is missed, tell us within 24 hours and we come back to fix it at no charge."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["3 weeks", "Training for every cleaner"], ["7 days", "Slots every week"], ["30 min", "Arrival window"], ["24 hrs", "Free re-clean window"]]} /></k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[0], p.gallery[2], p.gallery[5]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Services & prices"} crumb={[["Services & prices"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Regular, deep, kitchen, bathroom and move-in or move-out cleans, priced by the room."}</p></k.Banner>
      <k.Section><div className="grid gap-12 md:grid-cols-2">{priceList}<div><k.H3>{"What a deep clean covers"}</k.H3><div className="mt-4"><k.Table head={["Room", "What we do"]} rows={[[<b key="t0" className="font-semibold">{"Kitchen"}</b>, "Degrease hob and chimney filter, inside microwave, cabinet fronts and tiles"], [<b key="t1" className="font-semibold">{"Bathrooms"}</b>, "Descale taps and showers, scrub grout and floor, disinfect toilet and basin"], [<b key="t2" className="font-semibold">{"Living & bedrooms"}</b>, "Dust fans, lights and ledges, vacuum sofa and mattress, mop floors"], [<b key="t3" className="font-semibold">{"Throughout"}</b>, "Switchboards, doors, window grilles and skirting wiped"]]} /></div></div></div></k.Section>
      <k.Section tone="white"><k.Cards items={cards(services)} cols={3} aspect="aspect-[16/9]" /></k.Section>
      {book()}
    </k.Page>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug) as Service;
  return (
    <k.Page current="service">
      <k.Banner title={s.name} crumb={[["Services & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a clean"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Why people stay with us"}</k.H3><div className="mt-4"><k.Ticks items={["Every cleaner is police-verified and trained in-house for three weeks", "Plant-based products that are safe around children and pets", "We bring machines, cloths and all supplies", "A 30-minute arrival window", "Not happy? We come back within 24 hours, free"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`sk-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other cleans"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[5]} />
      <k.Section><k.ContactCards note={"Cleaning slots 8 am – 6 pm, 7 days a week. Phone and WhatsApp 8 am – 8 pm."} /></k.Section>
      {book()}
    </k.Page>
  );
}

function FaqPage() {
  return (
    <k.Page current="faq">
      <k.Banner title={"Frequently asked questions"} crumb={[["FAQ"]]} photo={p.gallery[1]} />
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
