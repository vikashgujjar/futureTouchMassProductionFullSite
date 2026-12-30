import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { faq, info, links, p, services, to, type Service } from "./data";

/* SmileCraft Dental, the website: a dental studio in Bandra West. Fresh mint and deep green, Bricolage Grotesque headings, a dental-practice layout: honest price list, treatments, technology and a consultation form. */

const k = realSite({
  to, info, links,
  name: "SmileCraft Dental",
  sub: "Dental studio · Bandra West",
  cta: "Book a consultation",
  head: "font-bricolage",
  colors: { ac: "#0d9488", acDark: "#0a766c", ink: "#0b2a26", bg: "#f4fbf9", soft: "#ddf2ee", dark: "#0b2a26" },
  radius: "18px",
  button: "999px",
  header: "bar",
  top: "Mon – Sat, 10 am – 8 pm · Written estimate before every treatment · 0% EMI available",
  whatsapp: true,
  about: "A dental studio on Hill Road, Bandra: check-ups, fillings, root canals, whitening, aligners and implants, with written estimates and zero-cost EMI.",
  where: "Hill Road, Bandra West, a short walk from the Mount Carmel church end.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "interest", label: "I'm interested in", type: "select" as const, options: ["Clear aligners", "Teeth whitening", "Dental implants", "Root canal", "Clean & check-up", "Not sure yet"], defaultValue: (["Clear aligners", "Teeth whitening", "Dental implants", "Root canal", "Clean & check-up", "Not sure yet"] as string[]).includes(preset ?? "") ? preset : undefined, half: true },
  { name: "date", label: "Preferred date", type: "date" as const, half: true },
  { name: "notes", label: "Anything we should know? (optional)", type: "textarea" as const, rows: 2 },
];
const book = (preset?: string) => (
  <k.Book
    title={"Book a consultation"}
    sub={"A check-up, a 3D scan if you need one and a written plan, in 30 minutes."}
    fields={fields(preset)}
    submit={"Book my visit"}
    success={"You're booked. We'll WhatsApp your confirmation and directions."}
    side={<div className="mt-6 rounded-[18px] bg-white p-5"><p className="font-semibold">{"Zero-cost EMI"}</p><p className="mt-1 opacity-75">{"Treatments above ₹15,000 can be paid over 6 or 12 months at no extra cost."}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug), meta: s.tag }));
const priceList = <k.PriceList title={"Honest pricing"} items={[["Consultation + smile scan", "With the dentist, 30 minutes", "Free"], ["Scaling & polishing", "With a full check-up and X-rays", "₹1,500"], ["Tooth-coloured filling", "Per tooth", "₹2,200"], ["Root canal (molar) + crown", "Often in a single visit", "₹14,500"], ["In-chair whitening", "60 minutes + take-home kit", "₹14,000"], ["Implant with zirconia crown", "Per tooth", "₹38,000"], ["Clear aligners (full)", "6–18 months", "₹85,000 – ₹1,60,000"]]} note={"Prices include GST. Your exact cost is in a written estimate before treatment."} />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroSplit kicker={"Dental studio · Bandra West"} title={"Calm, honest dentistry, with the price before the drill."} text={"Check-ups, fillings, root canals, whitening, aligners and implants in a sunlit studio on Hill Road. Every treatment starts with a written estimate."} photo={p.s.dental} photo2={p.gallery[1]} actions={<><k.Btn href={k.ctaHref} kind="solid">{"Book a consultation"}</k.Btn><k.Btn href={to.services} kind="outline">{"See prices"}</k.Btn></>} note={"Noise-cancelling headphones in every chair"} />
      <k.Strip items={[["₹1,500", "Clean & check-up"], ["Written", "Estimate before treatment"], ["0% EMI", "Above ₹15,000"], ["Same day", "Slots for dental pain"]]} />
      <k.Section tone="white"><div className="max-w-3xl">{priceList}</div></k.Section>
      <k.Section><k.H2 more={["Treatments & prices", to.services]}>{"Treatments"}</k.H2><div className="mt-10"><k.Cards items={cards(services)} cols={3} /></div></k.Section>
      <k.Section tone="soft"><k.Split photo={p.gallery[0]}><k.H2>{"Gentle by design"}</k.H2><div className="mt-6"><k.Ticks items={["Digital X-rays: much less radiation than film, images in seconds", "Intraoral scanner: 3D scans instead of impression trays", "Rotary root canal: faster, often in one visit", "A separate sterilisation room, with every instrument pack sealed", "Noise-cancelling headphones in every chair"]} /></div></k.Split></k.Section>
      <k.Section tone="soft"><k.H2 center>{"Smile stories"}</k.H2><div className="mt-10"><k.Reviews items={[["I stopped covering my mouth in photos. My wedding album is proof.", "Riya, 27 · aligners, 9 months"], ["Eating properly again after years. The implant healed faster than I expected.", "Farhan, 41 · two implants"], ["One afternoon, and colleagues asked if I'd been on holiday.", "Meera, 34 · whitening"]]} /></div></k.Section>
      <k.Section tone="white"><k.H2>{"Your dentists"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Nikhil Mehta", role: "BDS, MDS · implants & root canals", photo: p.team[1] }, { name: "Dr. Kunal Desai", role: "BDS, MDS (Orthodontics) · aligners", photo: p.team[0] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title={"About SmileCraft"} crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[5]}>
          <k.H2>{"No judgement, no surprises"}</k.H2>
          <k.Prose className="mt-5"><p>{"SmileCraft is a dental studio on Hill Road, Bandra. Many of our patients haven't seen a dentist in years, and we never make anyone feel bad about that. We explain what we see on screen, what your options are and what each one costs, then let you decide."}</p><p>{"Treatment starts only after you have a written estimate. Anything above ₹15,000 can be spread over 6 or 12 months at zero cost."}</p></k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white"><k.Facts items={[["Written", "Estimate first"], ["0%", "EMI above ₹15,000"], ["1 visit", "For most root canals"], ["6 days", "Open a week"]]} /></k.Section>
      <k.Section tone="soft"><k.H2>{"Your dentists"}</k.H2><div className="mt-10"><k.Team items={[{ name: "Dr. Nikhil Mehta", role: "BDS, MDS · implants & root canals", photo: p.team[1] }, { name: "Dr. Kunal Desai", role: "BDS, MDS (Orthodontics) · aligners", photo: p.team[0] }]} /></div></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title={"Treatments & prices"} crumb={[["Treatments & prices"]]} photo={p.gallery[2]}><p className="mt-4 max-w-xl text-lg text-white/85">{"Aligners, whitening, implants, root canals and six-monthly cleans, with prices up front."}</p></k.Banner>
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
      <k.Banner title={s.name} crumb={[["Treatments & prices", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button={"Book a consultation"} />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>{"Details"}</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        <div className="mt-12"><k.H3>{"Gentle by design"}</k.H3><div className="mt-4"><k.Ticks items={["Digital X-rays: much less radiation than film, images in seconds", "Intraoral scanner: 3D scans instead of impression trays", "Rotary root canal: faster, often in one visit", "A separate sterilisation room, with every instrument pack sealed", "Noise-cancelling headphones in every chair"]} /></div></div>
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`sc-${s.slug}`} items={s.faq} /></div></div>
        
      </k.WithAside>
      <k.Section tone="white"><k.H2>{"Other treatments"}</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.s.dental} />
      <k.Section><k.ContactCards note={"Open Monday to Saturday, 10 am – 8 pm. In dental pain? Call us; we keep same-day slots."} /></k.Section>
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
