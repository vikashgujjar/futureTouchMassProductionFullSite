import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Heritage Restorations — a family classic-car restoration workshop in Topsia, Kolkata, since 1988. Realistic one-page
   site: what we restore, recent cars, how billing works and an enquiry form. Playfair Display + Lora, ivory and burgundy. */

const p = getPhotos("auto-workshop-05");
const L = realLanding({
  name: "Heritage Restorations",
  sub: "Basu & Sons · Kolkata · since 1988",
  links: [{ label: "Services", href: "#services" }, { label: "Recent cars", href: "#work" }, { label: "Workshop", href: "#about" }, { label: "FAQ", href: "#faq" }],
  cta: "Enquire",
  head: "font-playfair",
  body: "font-lora",
  colors: { ac: "#7a1f2b", acDark: "#5f1721", ink: "#221c18", bg: "#fbf8f2", soft: "#f1eadc", dark: "#241a17" },
  radius: "2px",
  button: "2px",
  phone: "033 4006 1988",
  address: "17/2 Topsia Road South, Kolkata 700046",
  hours: [["Workshop visits", "Tue – Sat, 11 am – 5 pm"], ["Visits", "By appointment"]],
  email: "workshop@heritagerestorations.in",
  legal: "Basu & Sons Heritage Restorations",
});

const services = [
  { title: "Full restoration", text: "A nut-and-bolt rebuild to how the car left the factory, documented in three volumes.", price: "18 – 30 months", photo: p.hero },
  { title: "Metalwork & coachwork", text: "Rust cut out and panels formed by hand on the English wheel.", price: "4 – 8 months", photo: p.cta },
  { title: "Mechanical rebuild", text: "Engines, gearboxes and axles rebuilt to factory tolerances.", price: "3 – 5 months", photo: p.gallery[2] },
  { title: "Paint & trim", text: "Period-correct colours, chrome re-plated, leather to original patterns.", price: "2 – 3 months", photo: p.gallery[4] },
  { title: "Provenance research", text: "Factory records, registration history and the car's story, bound.", price: "4 – 6 weeks", photo: p.gallery[3] },
  { title: "Assessment", text: "Two days with the car and a written report with an honest estimate of hours.", price: "Start here", photo: p.about },
];

export default function AutoWorkshop05() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Classic car restoration · Kolkata"
        title="Bringing classic motorcars back to how they left the factory."
        text="A family workshop in Topsia since 1988. Every stage researched, photographed and recorded in a ledger you receive each month."
        photos={[p.gallery[0]]}
        actions={<><L.Btn href="#contact">Enquire about your car</L.Btn><L.Btn href={L.tel} kind="outline">Call 033 4006 1988</L.Btn></>}
        tone="soft"
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Every car is different, so these are typical timescales rather than quotes.">What we do</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="work" tone="soft">
        <L.H2>Recently returned to their owners</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Cream coupé, 1950s", text: "Returned to its original cream after three repaints.", meta: "2,300 hours", photo: p.gallery[0] }, { title: "1960s American saloon", text: "Interior re-trimmed to the original pattern.", meta: "3,050 hours", photo: p.gallery[3] }, { title: "Two-tone saloon", text: "Colours matched to paint chips found under the trim.", meta: "1,100 hours", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="about" tone="white">
        <L.Split photo={p.tall} flip>
          <L.H2>How a restoration is billed</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">We start with a paid assessment that gives you a range of hours for the whole job. After that you receive monthly invoices for the hours and parts recorded in the ledger, so you always know where the money has gone. Parts over ₹50,000 are paid for before they are ordered.</p>
          <div className="mt-6"><L.Ticks items={["Original parts restored wherever possible", "Every replaced part kept and returned to you", "Visits to see your car by appointment, at any stage"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>The workshop</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Amitabha Basu", role: "Proprietor · second generation", photo: p.team[2] }, { name: "Debashis Pal", role: "Metal shop", photo: p.team[1] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From owners</L.H2>
        <div className="mt-10"><L.Reviews items={[["My grandfather's car came back better than the day he bought it in 1966.", "Owner of a 1960s saloon"], ["The monthly ledger meant I never once wondered where my money had gone.", "Owner of a 1950s coupé"], ["They found the original colour under the dashboard trim. Remarkable patience.", "Owner of a 1967 roadster"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How do we begin?", "Write to us about your car and its story. Mr. Basu replies personally and arranges an assessment."], ["How much does a restoration cost?", "It depends on the car. The assessment gives you a range in hours; then you see every hour and part monthly."], ["Can the work be done in stages?", "Yes. Many owners restore mechanicals first and the body later."], ["Do you make modifications?", "Only reversible ones, only with your approval, and always recorded."]]} /></div>
      </L.Section>
      <L.Contact
        title="Enquire about your car"
        sub="Tell us about your motorcar. Mr. Basu reads every enquiry and replies personally, usually within the week."
        fields={[...nameFields, { name: "car", label: "Make, model and year", type: "text", half: true }, { name: "work", label: "Work you're considering", type: "select", options: services.map((s) => s.title), half: true }, { name: "story", label: "Tell us about the car", type: "textarea", rows: 4 }]}
        submit="Send enquiry"
        success="Thank you. Mr. Basu will reply within the week."
      />
    </L.Root>
  );
}
