import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* BrightSpark Solar — rooftop solar installer in Ahmedabad. Realistic one-page site: system types, a plain
   cost-and-savings list, subsidy, steps, installs and a survey form. Sora + Manrope, sky blue and sun yellow. */

const p = getPhotos("plumber-08");
const L = realLanding({
  name: "BrightSpark Solar",
  sub: "Rooftop solar · Gujarat",
  links: [{ label: "Solar for", href: "#services" }, { label: "Costs", href: "#costs" }, { label: "Process", href: "#process" }, { label: "FAQ", href: "#faq" }],
  cta: "Free roof survey",
  head: "font-sora font-bold",
  body: "font-manrope",
  colors: { ac: "#0369a1", acDark: "#075985", ink: "#0f1f2e", bg: "#ffffff", soft: "#eef6fb", dark: "#0c2233" },
  radius: "14px",
  button: "10px",
  phone: "079 4005 5500",
  address: "3rd Floor, Iscon Cross Road, S.G. Highway, Ahmedabad 380015",
  hours: [["Mon – Sat", "9:30 am – 7 pm"], ["Service line", "Every day, 8 am – 8 pm"]],
  email: "solar@brightspark.in",
  legal: "BrightSpark Solar Energy Pvt. Ltd.",
});

const services = [
  { title: "Home rooftop solar", text: "Grid-connected systems for bungalows, row houses and villas.", price: "1–10 kW", photo: p.gallery[2] },
  { title: "Housing societies", text: "Common-area solar that cuts lift, pump and lighting bills.", price: "10–100 kW", photo: p.gallery[3] },
  { title: "Commercial & industrial", text: "Rooftop plants for factories, schools, hospitals and offices.", price: "50 kW – 1 MW", photo: p.gallery[0] },
  { title: "Hybrid & battery backup", text: "Keep fans, lights and fridges on during power cuts.", price: "3–15 kW", photo: p.s.wiring },
  { title: "Cleaning & maintenance", text: "Panel cleaning, thermal checks and monthly reports for any system.", price: "from ₹2,400/yr", photo: p.gallery[1] },
  { title: "Net meter & subsidy", text: "Portal registration, DISCOM approval and the subsidy claim.", price: "Included", photo: p.cta },
];

export default function Plumber08() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Rooftop solar in Ahmedabad and across Gujarat"
        title="Solar on your roof, paperwork off your hands."
        text="We survey your roof, install in about three days, and file the subsidy and net-meter applications for you. Free panel cleaning for the first year."
        photos={[p.hero, p.gallery[5], p.about]}
        actions={<><L.Btn href="#contact">Book a free roof survey</L.Btn><L.Btn href="#costs" kind="outline">See costs</L.Btn></>}
      />
      <L.Facts items={[["3,200+ rooftops", "Installed in Gujarat"], ["25-year warranty", "On panel performance"], ["EMI options", "Through banking partners, subject to approval"]]} />
      <L.Section id="services" tone="soft">
        <L.H2>Solar for every roof</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="costs" tone="white">
        <L.H2 sub="Indicative, at 4.7 units per kW per day and ₹7 per unit.">What a home system costs and saves</L.H2>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <L.PriceList title="Cost before subsidy" items={[["2 kW", "About 280 units a month, saves ₹1,960", "₹1.2 L"], ["3 kW", "About 420 units a month, saves ₹2,940", "₹1.75 L"], ["5 kW", "About 700 units a month, saves ₹4,900", "₹2.75 L"], ["10 kW", "About 1,400 units a month, saves ₹9,800", "₹5.2 L"]]} />
          <L.PriceList title="Central subsidy for homes" items={[["1 kW", undefined, "₹30,000"], ["2 kW", undefined, "₹60,000"], ["3 kW and above", undefined, "₹78,000 max"]]} note="Subject to eligibility and the scheme rules when you apply. We file the claim for you." />
        </div>
      </L.Section>
      <L.Section id="process" tone="soft">
        <L.H2>From survey to savings in about 30 days</L.H2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["Day 1", "Free survey", "Shadow analysis and a structural check of your roof."], ["Day 10", "Installation", "Panels, structure and inverter in about three days."], ["Day 24", "Net meter", "DISCOM paperwork and subsidy claim filed for you."], ["Day 30", "Savings", "Track generation on the app."]].map(([d, h, x]) => <li key={d} className="rounded-[14px] bg-white p-5"><p className="text-sm font-semibold text-[#0369a1]">{d}</p><p className="mt-1 font-sora text-lg font-bold">{h}</p><p className="mt-1 text-sm opacity-75">{x}</p></li>)}
        </ol>
      </L.Section>
      <L.Section tone="white">
        <L.H2>Our team</L.H2>
        <div className="mt-10"><L.Team round items={[{ name: "Hardik Patel", role: "Founder & solar engineer", photo: p.team[0] }, { name: "Jignesh Shah", role: "Head of projects", photo: p.team[1] }, { name: "Ravi Chauhan", role: "Installation & safety lead", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>Recent installations</L.H2>
        <div className="mt-10"><L.Reviews items={[["5 kW on our bungalow in Bodakdev. The bill went from ₹5,600 to about ₹500 a month.", "Bungalow owner, Bodakdev"], ["50 kW on our textile unit in Surat, saving around ₹4.6 lakh a year.", "Factory owner, Surat"], ["3 kW on our row house. They handled the subsidy; we just signed.", "Row house, Vadodara"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Does solar work on cloudy days?", "Yes, at lower output. Our yearly estimates already include local weather."], ["What happens in a power cut?", "Grid-tied systems switch off for safety. Add a hybrid inverter and battery if you need backup."], ["How much roof do I need?", "About 80–100 sq ft of shadow-free roof per kW."], ["How are payments staged?", "20% to book, 70% on delivery of panels and inverter, 10% after commissioning."]]} /></div>
      </L.Section>
      <L.Contact
        tone="soft"
        title="Book a free roof survey"
        sub="An engineer checks your roof and sends a written proposal with generation, subsidy and payback."
        fields={[...nameFields, { name: "property", label: "Property", type: "select", options: services.slice(0, 4).map((s) => s.title), half: true }, { name: "city", label: "City / area", type: "text", half: true }, { name: "notes", label: "Average monthly bill (optional)", type: "text" }]}
        submit="Book my survey"
        success="Thank you. We'll call you to confirm the survey."
      />
    </L.Root>
  );
}
