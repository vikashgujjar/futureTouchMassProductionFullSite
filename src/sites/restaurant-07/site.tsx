import { privacyPolicy, termsAndConditions } from "@/lib/legal";
import type { SiteModule } from "@/types/site";
import { contactFields, realSite } from "../kit/real";
import { courses, faq, info, links, p, producers, services, to, type Service } from "./data";

/* The Saffron Table, the website: a twenty-seat tasting-menu dining room in Khotachiwadi, Girgaon.
   Ivory and deep ink with a saffron accent, Marcellus headings, a ticketed fine-dining layout:
   the six courses, prices, pairings and how booking works. */

const k = realSite({
  to, info, links,
  name: "The Saffron Table",
  sub: "Tasting menu · Khotachiwadi, Girgaon",
  cta: "Request seats",
  head: "font-marcellus",
  colors: { ac: "#b0701c", acDark: "#8c5814", ink: "#1b1a24", bg: "#fbf8f2", soft: "#f2ebde", dark: "#1b1a24" },
  radius: "4px",
  button: "2px",
  header: "center",
  top: "Bookings for next month open on the 1st · One sitting, Wednesday to Sunday, 8 pm",
  whatsapp: true,
  about: "A twenty-seat dining room in Khotachiwadi serving one six-course tasting menu a night, with wine and temperance pairings.",
  where: "Khotachiwadi, Girgaon. Arrive by 7:50 pm; the sitting starts at 8 pm sharp.",
});

const fields = (preset?: string) => [
  ...contactFields,
  { name: "menu", label: "Menu", type: "select" as const, options: services.map((s) => s.name), defaultValue: preset ?? services[0].name, half: true },
  { name: "guests", label: "Guests", type: "number" as const, half: true },
  { name: "date", label: "Preferred date (Wed – Sun)", type: "date" as const, half: true },
  { name: "notes", label: "Dietary needs or allergies", type: "textarea" as const, rows: 3 },
];
const book = (preset?: string) => (
  <k.Book
    title="Request seats"
    sub="We seat twenty guests a night. Send your preferred date and we'll email a payment link when we confirm your seats."
    fields={fields(preset)}
    submit="Request seats"
    success="Thank you. We'll email you to confirm."
    side={<div className="mt-6 rounded-[4px] bg-white p-5"><p className="font-semibold">Cancellations</p><p className="mt-1 opacity-75">{info.deposit}</p></div>}
  />
);
const cards = (list: Service[]) => list.map((s) => ({ title: s.name, text: s.line, photo: s.photo, href: to.service(s.slug) }));
const courseList = <k.PriceList items={courses.map(([n, t, d, from]) => [`${n}. ${t}`, `${d} · ${from}`, ""])} note="Guests aged 12 and over. Smart casual." />;
const priceList = <k.PriceList title="Prices" items={[["Tasting menu", "Six courses, per guest", "₹7,500"], ["Vegetarian menu", "48 hours' notice", "₹7,500"], ["Wine pairing", "Six pours", "₹4,200"], ["Temperance pairing", "Six drinks, no alcohol", "₹2,400"]]} note="Seats are paid in full when we confirm your booking." />;

function Home() {
  return (
    <k.Page current="home">
      <k.HeroFull
        kicker="Khotachiwadi, Girgaon, Mumbai"
        title="Six courses. Twenty guests. One sitting."
        text="A tasting menu that travels across India, one region per course, served to twenty guests at 8 pm, Wednesday to Sunday. ₹7,500 per guest."
        photo={p.hero}
        actions={<><k.Btn href={k.ctaHref} kind="light">Request seats</k.Btn><k.Btn href={to.service("tasting-menu")} kind="ghost">See the menu</k.Btn></>}
      />
      <k.Strip items={[["₹7,500", "Per guest"], ["8 pm", "One sitting"], ["2½ hours", "About"], ["1st of the month", "Bookings open"]]} />
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div><k.H2 sub="The winter menu.">Tonight&apos;s six courses</k.H2><div className="mt-6">{courseList}</div></div>
          <div>{priceList}</div>
        </div>
      </k.Section>
      <k.Section tone="white">
        <k.H2 more={["Menus & tickets", to.services]}>Pairings and gifts</k.H2>
        <div className="mt-10"><k.Cards items={cards(services).slice(1, 5)} cols={4} aspect="aspect-square" /></div>
      </k.Section>
      <k.Section tone="soft">
        <k.H2>Our producers</k.H2>
        <div className="mt-8"><k.Table head={["Ingredient", "From", "Why"]} rows={producers.map(([a, b, c]) => [<b key="a" className="font-semibold">{a}</b>, b, c])} /></div>
      </k.Section>
      {book()}
    </k.Page>
  );
}

function About() {
  return (
    <k.Page current="about">
      <k.Banner title="About us" crumb={[["About us"]]} photo={p.about} />
      <k.Section>
        <k.Split photo={p.gallery[0]}>
          <k.H2>A small dining room in an old Girgaon lane</k.H2>
          <k.Prose className="mt-5">
            <p>The Saffron Table is one long table for twenty guests in Khotachiwadi. Every night there is one menu and one sitting, so the kitchen can cook every plate at its best.</p>
            <p>The menu follows ingredients from small producers across India, and changes with the seasons. We adapt it for vegetarian, pescatarian, gluten-free and nut-free guests when you tell us in advance.</p>
          </k.Prose>
        </k.Split>
      </k.Section>
      <k.Section tone="white">
        <k.Facts items={[["20", "Guests a night"], ["6", "Courses"], ["5", "Nights a week"], ["72 h", "Free cancellation"]]} />
      </k.Section>
      <k.Section tone="soft"><k.Gallery photos={[p.gallery[1], p.gallery[2], p.gallery[3]]} /></k.Section>
      {book()}
    </k.Page>
  );
}

function Services() {
  return (
    <k.Page current="services">
      <k.Banner title="Menus & tickets" crumb={[["Menus & tickets"]]} photo={p.gallery[0]}><p className="mt-4 max-w-xl text-lg text-white/85">The tasting menu, the vegetarian menu, pairings and gift seats.</p></k.Banner>
      <k.Section>
        <div className="grid gap-12 md:grid-cols-2">
          {priceList}
          <k.PriceList title="Gift a seat" items={(services.find((s) => s.slug === "gift-a-seat")?.facts ?? []).slice(0, 3).map(([n, pr]) => [n, undefined, pr])} note="Valid for 12 months." />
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
      <k.Banner title={s.name} crumb={[["Menus & tickets", to.services], [s.name]]} photo={s.photo}><p className="mt-4 text-lg text-white/85">{s.line}</p></k.Banner>
      <k.WithAside aside={<k.Aside label={s.facts[0][0]} price={s.facts[0][1]} lines={s.facts.slice(1).map(([a, b]) => `${a}: ${b}`)} button="Request seats" />}>
        <p className="text-xl leading-relaxed opacity-85">{s.lead}</p>
        <div className="mt-10"><k.H3>Good to know</k.H3><div className="mt-4"><k.Table head={["", "Details"]} rows={s.facts.map(([a, b]) => [<b key="a" className="font-semibold">{a}</b>, b])} /></div></div>
        {(slug === "tasting-menu" || slug === "vegetarian-menu") && <div className="mt-12"><k.H3>The courses</k.H3><div className="mt-4">{courseList}</div></div>}
        <div className="mt-12"><k.H3>Questions</k.H3><div className="mt-4"><k.Questions name={`st-${s.slug}`} items={s.faq} /></div></div>
      </k.WithAside>
      <k.Section tone="white"><k.H2>Also at The Saffron Table</k.H2><div className="mt-8"><k.Cards items={cards(services.filter((x) => x.slug !== slug)).slice(0, 3)} /></div></k.Section>
      {book(s.name)}
    </k.Page>
  );
}

function Contact() {
  return (
    <k.Page current="contact">
      <k.Banner title="Contact us" crumb={[["Contact"]]} photo={p.gallery[1]} />
      <k.Section><k.ContactCards note="Bookings for next month open on the 1st. Seats are confirmed by email with a payment link." /></k.Section>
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
