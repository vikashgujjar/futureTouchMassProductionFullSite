import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* AquaFix Pro — leak detection, waterproofing and tank cleaning in Besant Nagar, Chennai. Realistic one-page
   site: services, care plans, promises, team and booking. Outfit, deep blue and sky. */

const p = getPhotos("plumber-05");
const L = realLanding({
  name: "AquaFix Pro",
  sub: "Leak detection & water care",
  links: [{ label: "Services", href: "#services" }, { label: "Care plans", href: "#plans" }, { label: "About", href: "#about" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a visit",
  head: "font-outfit font-bold",
  body: "font-outfit",
  colors: { ac: "#1d4ed8", acDark: "#1a3fae", ink: "#13203a", bg: "#f6f9ff", soft: "#e6eefc", dark: "#13203a" },
  radius: "16px",
  button: "12px",
  phone: "044 4211 3300",
  address: "42, 3rd Main Road, Besant Nagar, Chennai 600090",
  hours: [["Mon – Sat", "8 am – 8 pm"], ["Sunday", "9 am – 1 pm"]],
  email: "care@aquafixpro.in",
  legal: "AquaFix Pro Services Pvt. Ltd.",
});

const services = [
  { title: "Acoustic leak detection", text: "Hidden leaks marked to within 10 cm before a tile is lifted.", price: "from ₹1,199", photo: p.gallery[1] },
  { title: "Tap & mixer repair", text: "Cartridges, washers and aerators; low-flow upgrades on request.", price: "from ₹399", photo: p.s.fixtures },
  { title: "Bathroom waterproofing", text: "Crystalline treatment and a 48-hour flood test, 5-year guarantee.", price: "from ₹14,500", photo: p.s.bath },
  { title: "Water-tank cleaning", text: "Six-stage cleaning with UV disinfection, sump and overhead tank.", price: "from ₹1,299", photo: p.gallery[3] },
  { title: "Home water audit", text: "Every tap and flush measured, with a plan to use 15–30% less.", price: "from ₹999", photo: p.gallery[0] },
  { title: "Apartment & RWA contracts", text: "Riser leak audits and annual contracts for gated communities.", price: "On request", photo: p.cta },
];
const plans = [
  { n: "Drop", pr: "₹1,499", f: ["1 inspection visit", "Tap & flush tune-up", "10% off repairs"] },
  { n: "Stream", pr: "₹3,999", f: ["2 inspection visits", "Tank cleaning ×1", "Leak scan of 2 bathrooms", "20% off repairs"] },
  { n: "Ocean", pr: "₹7,499", f: ["4 inspection visits", "Tank cleaning ×2", "Whole-home leak scan", "Free minor parts", "Priority 4-hour response"] },
];

export default function Plumber05() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Plumbing & water care · Chennai"
        title="We find hidden leaks without breaking your floor."
        text="Listening equipment and a thermal camera mark the leak first. We also waterproof bathrooms, clean tanks and fix taps, with a fixed price before we start."
        photos={[p.hero, p.s.fixtures, p.s.bath]}
        actions={<><L.Btn href="#contact">Book a visit</L.Btn><L.Btn href={L.tel} kind="outline">Call 044 4211 3300</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Starting prices including GST.">Services & prices</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="plans" tone="soft">
        <L.H2 sub="Paid yearly in advance.">Annual care plans</L.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((x) => <div key={x.n} className="rounded-[16px] bg-white p-6"><p className="text-xl font-bold">{x.n}</p><p className="mt-1"><b className="text-3xl">{x.pr}</b> <span className="opacity-60">a year</span></p><div className="mt-5"><L.Ticks items={x.f} /></div></div>)}
        </div>
      </L.Section>
      <L.Section id="about" tone="white">
        <L.Split photo={p.about}>
          <L.H2>One tile, not a whole floor</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">K. Senthil Kumar started AquaFix Pro after years of watching plumbers break whole floors to find one leak. We bought listening kits and thermal cameras instead.</p>
          <div className="mt-6"><L.Ticks items={["On time or ₹200 off", "Fixed quote on your phone before work", "Shoe covers, drop sheets and a wipe-down", "90-day guarantee on repairs"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Our team</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "K. Senthil Kumar", role: "Founder & lead technician" }, { name: "Arjun Raman", role: "Waterproofing lead" }, { name: "Divya Krishnan", role: "Water audits & customer care" }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What customers say</L.H2>
        <div className="mt-10"><L.Reviews items={[["The geyser-line leak was found in twenty minutes. One tile lifted, fixed, done.", "Pooja N., Adyar"], ["Booked the care plan after the first visit. Two tank cleanings and a leak fix, no extra cost.", "Harish R., Velachery"], ["The price on my phone was exactly what I paid. The audit halved our tanker orders.", "Leena D., Anna Nagar"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Will you break my tiles?", "Usually only one or two tiles directly over the leak."], ["How long does tank cleaning take?", "About 2–3 hours for a typical 1,000–2,000 litre overhead tank."], ["How often should tanks be cleaned?", "Every six months, ideally before and after the north-east monsoon."], ["Do you serve apartments?", "Yes, including building-wide riser leak audits for RWAs."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a visit"
        sub="We'll confirm by SMS with your technician's name and arrival window."
        fields={[...nameFields, { name: "service", label: "Service", type: "select", options: services.map((s) => s.title), half: true }, { name: "area", label: "Area", type: "text", half: true }, { name: "notes", label: "What have you noticed? (optional)", type: "textarea", rows: 3 }]}
        submit="Request a visit"
        success="Thank you. We'll confirm your technician shortly."
      />
    </L.Root>
  );
}
