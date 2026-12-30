import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* Halo Hair Lab — a colour-specialist salon in Jubilee Hills. Realistic one-page site: colour services and prices,
   how a colour appointment works, colourists, reviews. Tenor Sans + Hanken Grotesk, charcoal and plum. */

const p = getPhotos("beauty-salon-10");
const L = realLanding({
  name: "Halo Hair Lab",
  sub: "Colour specialists · Jubilee Hills",
  links: [{ label: "Colour", href: "#services" }, { label: "How it works", href: "#how" }, { label: "Colourists", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Free consultation",
  head: "font-tenor",
  body: "font-hanken",
  colors: { ac: "#6d2c5a", acDark: "#562246", ink: "#1e1a1d", bg: "#faf8f7", soft: "#f2ecef", dark: "#1e1a1d" },
  radius: "6px",
  phone: "+91 40 4012 9090",
  address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
  hours: [["Tuesday – Sunday", "10 am – 8 pm"], ["Monday", "By appointment"]],
  email: "lab@halohair.in",
  legal: "Halo Hair Lab Private Limited",
  header: "dark",
});

const services: [string, string, string][] = [["Liquid Copper", "2 h 30 min", "₹11,500"], ["Lived-in Blonde", "3 h 30 min", "₹14,000"], ["Mirror Gloss", "45 min", "₹4,500"], ["Colour Correction", "4–6 h, quoted", "₹9,000"], ["Bond Repair", "60 min", "₹3,800"]];

export default function BeautySalon10() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Hair colour salon · Jubilee Hills, Hyderabad"
        title="Hair colour specialists."
        text="Copper, blonde, glosses and colour corrections. Free consultations, a strand test before every colour, and your formula saved for next time."
        photos={[p.s.color, p.hero, p.s.hair]}
        actions={<><L.Btn href="#contact">Book a free consultation</L.Btn><L.Btn href="#services" kind="outline">Prices</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Prices include GST and a blow-dry.">Colour services</L.H2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <L.Cards cols={2} items={[{ title: "Liquid Copper", price: "₹11,500", photo: p.s.color }, { title: "Lived-in Blonde", price: "₹14,000", photo: p.s.hair }, { title: "Mirror Gloss", price: "₹4,500", photo: p.gallery[0] }, { title: "Colour Correction", price: "₹9,000", photo: p.tall }]} />
          <L.PriceList items={services.map(([n, t, pr]) => [n, t, pr])} note="Corrections and appointments over three hours are held with a ₹2,000 deposit." />
        </div>
      </L.Section>
      <L.Section id="how" tone="soft">
        <L.H2>How a colour appointment works</L.H2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {[["Consultation", "Free for new guests. We look at your hair and history."], ["Strand test", "48 hours before, to see how your hair lifts."], ["Colour", "Every bowl weighed and saved to your file."], ["Gloss & finish", "Every colour ends with a gloss and blow-dry."]].map(([t, x], i) => <li key={t} className="rounded-[6px] bg-white p-6"><p className="text-sm font-semibold text-[#6d2c5a]">Step {i + 1}</p><p className="mt-1 text-lg font-semibold">{t}</p><p className="mt-2 opacity-70">{x}</p></li>)}
        </ol>
      </L.Section>
      <L.Section id="team" tone="white">
        <L.H2>Our colourists</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Nikita Varma", role: "Founder & creative director", photo: p.team[0] }, { name: "Sara D'Souza", role: "Senior colourist", photo: getPhotos("beauty-salon-05").team[1] }, { name: "Aanya Ali", role: "Colour technician", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="dark">
        <L.H2 light center>What clients say</L.H2>
        <div className="mt-10"><L.Reviews light items={[["Six weeks on, my copper still has no brass.", "Naina R."], ["They talked me out of bleaching twice, then gave me the blonde I wanted on the third visit.", "Ishita S."], ["Two years of box dye, fixed in two sessions with a written plan.", "Pooja K."]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Is the consultation really free?", "Yes, for new guests. Colour corrections need a paid consultation (₹1,500), adjusted against the service."], ["Can I go from black to blonde in one day?", "Rarely without damage. We usually plan two or three sessions."], ["I've used henna. Can you colour my hair?", "Often, yes, but we may need to test a few strands first."], ["My colour faded early. What now?", "Come back within 7 days and we'll look at it free of charge."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Book a free consultation"
        sub="We'll call to confirm your consultation and strand test."
        fields={[...nameFields, { name: "service", label: "Service", type: "select", options: services.map(([n]) => n), half: true }, { name: "date", label: "Preferred date", type: "date", required: true, half: true }, { name: "notes", label: "Your hair history (optional)", type: "textarea", rows: 3 }]}
        submit="Request consultation"
        success="We'll call you to confirm your consultation."
      />
    </L.Root>
  );
}
