import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Shine Lab — a car detailing studio in Banjara Hills, Hyderabad. Realistic one-page site: packages with prices,
   a wax/sealant/ceramic comparison, aftercare and a slot booking form. Outfit throughout, white and cobalt. */

const p = getPhotos("auto-workshop-03");
const L = realLanding({
  name: "Shine Lab",
  sub: "Detailing studio · Hyderabad",
  links: [{ label: "Packages", href: "#packages" }, { label: "Compare", href: "#compare" }, { label: "Studio", href: "#about" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a slot",
  head: "font-outfit font-bold",
  body: "font-outfit",
  colors: { ac: "#2b59ff", acDark: "#1f44d1", ink: "#0b0e14", bg: "#ffffff", soft: "#f1f4fb", dark: "#0b0e14" },
  radius: "16px",
  button: "999px",
  phone: "+91 90001 11222",
  whatsapp: true,
  address: "Road No. 12, Banjara Hills, Hyderabad 500034",
  hours: [["Tue – Sun", "9 am – 7 pm"], ["Monday", "Closed"], ["Drop-off", "By booked slot only"]],
  email: "studio@shinelab.in",
  legal: "Shine Lab Detailing Studio",
});

const packages = [
  { title: "Paint correction", text: "Machine polishing that removes most swirls and holograms, with a 6-month sealant.", price: "₹8,500 · 1 day", photo: p.about },
  { title: "Ceramic coating", text: "Two-stage correction plus two layers of 9H ceramic. 3-year warranty.", price: "₹32,000 · 3 days", photo: p.tall },
  { title: "Paint protection film", text: "Self-healing film over the whole car, edges wrapped. 10-year warranty.", price: "₹1.6 L · 5 days", photo: p.gallery[3] },
  { title: "Interior detailing", text: "Steam, extraction and leather care for seats, carpets and dashboard.", price: "₹6,500 · 1 day", photo: p.gallery[0] },
  { title: "Maintenance wash", text: "Monthly two-bucket hand wash with a ceramic top-up spray.", price: "₹1,299 / month", photo: p.s.detailing },
  { title: "Wheels & glass", text: "Wheels decontaminated and coated, glass polished and sealed.", price: "Add-on, ask us", photo: p.gallery[4] },
];

export default function AutoWorkshop03() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Car detailing · Banjara Hills"
        title="Make your car look better than the day you bought it."
        text="Paint correction, ceramic coating, PPF and interior detailing in indoor bays. We measure the paint on every panel before we polish."
        photos={[p.hero]}
        actions={<><L.Btn href="#contact">Book a slot</L.Btn><L.Btn href={L.wa} kind="outline">WhatsApp photos for a quote</L.Btn></>}
        tone="soft"
      />
      <L.Facts />
      <L.Section id="packages" tone="white">
        <L.H2 sub="Prices for a hatchback or sedan. SUVs are quoted on WhatsApp.">Packages</L.H2>
        <div className="mt-10"><L.Cards items={packages} /></div>
      </L.Section>
      <L.Section id="compare" tone="soft">
        <L.H2 sub="The three common ways to protect paint.">Wax, sealant or ceramic?</L.H2>
        <div className="mt-8 overflow-x-auto rounded-[16px] bg-white">
          <table className="w-full min-w-[520px] text-left">
            <thead><tr className="border-b border-black/10">{["", "Wax", "Sealant", "Ceramic"].map((h) => <th key={h || "k"} className="p-4 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{[["Lasts", "4–6 weeks", "4–6 months", "2–5 years"], ["Gloss", "Good", "Very good", "Excellent"], ["Water beading", "Fair", "Good", "Excellent"], ["Scratch resistance", "None", "Light", "9H hardness"], ["Price from", "₹1,499", "₹4,999", "₹18,999"]].map(([a, ...v]) => <tr key={a} className="border-b border-black/5 last:border-0"><td className="p-4 font-semibold">{a}</td>{v.map((x, i) => <td key={i} className="p-4 opacity-80">{x}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </L.Section>
      <L.Section id="about" tone="white">
        <L.Split photo={p.gallery[2]} flip>
          <L.H2>A small studio that takes its time</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Sai Kiran Reddy started Shine Lab after years of fixing swirl marks left by quick washes. We take a limited number of cars each week, so each one gets the hours a proper job needs.</p>
          <div className="mt-6"><L.Ticks items={["Paint depth measured panel by panel", "Snow foam and two-bucket wash, never a brush", "Gloss readings logged before and after", "Coatings cured indoors under infrared lamps"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>The detailers</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Sai Kiran Reddy", role: "Founder · paint correction", photo: p.team[2] }, { name: "Imran Qureshi", role: "Coatings & PPF lead", photo: p.team[1] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What customers say</L.H2>
        <div className="mt-10"><L.Reviews items={[["The swirls on my black sedan are gone. They showed me the paint readings before starting.", "Karthik R."], ["Ceramic coating a year on and water still runs straight off. The free inspection was a nice touch.", "Ananya S."], ["Interior looked and smelled new after years of kids and a dog.", "Faisal M."]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["When can I wash my car after a ceramic coat?", "Wait 7 days for it to fully cure, then use a pH-neutral shampoo and the two-bucket method."], ["Do I pay an advance?", "Ceramic and PPF bookings need a 25% advance to hold the bay. Everything else is paid on collection."], ["How long will you keep my car?", "From one day for a paint correction to five days for full-body PPF."], ["What does the ceramic warranty cover?", "Loss of gloss and water beading within 3 years, with a yearly inspection with us."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a slot"
        sub="Tell us about the car. We'll confirm the drop-off time and price on WhatsApp, usually the same day."
        fields={[...nameFields, { name: "car", label: "Car make & model", type: "text", half: true }, { name: "package", label: "Package", type: "select", options: packages.map((s) => s.title), half: true }, { name: "notes", label: "Anything we should look at? (optional)", type: "textarea", rows: 3 }]}
        submit="Request a slot"
        success="Thanks. We'll message you on WhatsApp to confirm."
      />
    </L.Root>
  );
}
