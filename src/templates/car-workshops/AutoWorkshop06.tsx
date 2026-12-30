import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* EV Care Hub — an independent electric-car workshop in Baner, Pune. Realistic one-page site: services with prices,
   the battery health check, annual plans and a booking form. Bricolage Grotesque + Manrope, white and electric blue. */

const p = getPhotos("auto-workshop-06");
const L = realLanding({
  name: "EV Care Hub",
  sub: "Electric car service · Pune",
  links: [{ label: "Services", href: "#services" }, { label: "Battery check", href: "#battery" }, { label: "Plans", href: "#plans" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a health check",
  head: "font-bricolage font-bold",
  body: "font-manrope",
  colors: { ac: "#0a64d8", acDark: "#084fab", ink: "#0e1726", bg: "#ffffff", soft: "#eef4fd", dark: "#0c1a2e" },
  radius: "14px",
  button: "10px",
  phone: "+91 20 6711 2200",
  address: "Survey No. 61, Baner–Balewadi Road, Pune 411045",
  hours: [["Mon – Sat", "9 am – 7 pm"], ["Sunday", "10 am – 2 pm, health checks only"], ["Roadside help", "Pune city, 8 am – 10 pm"]],
  email: "service@evcarehub.in",
  legal: "EV Care Hub Pvt. Ltd.",
});

const services = [
  { title: "Battery health check", text: "BMS data, module voltages under load and an insulation test, in a written report.", price: "₹1,499 · 90 min", photo: p.about },
  { title: "Battery module repair", text: "Only the faulty modules replaced and balanced, instead of a whole new pack.", price: "Quoted after diagnosis", photo: p.s.tyres },
  { title: "Software & updates", text: "Missed manufacturer updates and BMS resets, with a backup first.", price: "₹999 · 45 min", photo: p.s.detailing },
  { title: "Brakes & suspension", text: "Callipers cleaned and greased, suspension checked for the extra weight.", price: "₹2,499 · 3 hours", photo: p.s.repair },
  { title: "Thermal system", text: "Battery coolant flush and heat-pump service for Pune summers.", price: "₹3,499 · 2 hours", photo: p.cta },
  { title: "Roadside help", text: "Low charge or a warning light in Pune city? Call and we'll come to you.", price: "8 am – 10 pm", photo: p.gallery[1] },
];

export default function AutoWorkshop06() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Independent EV workshop · Baner, Pune"
        title="Electric car service, from people who only work on EVs."
        text="Tata, MG, Hyundai, Kia, BYD, Mahindra and Citroën EVs. Battery diagnostics, module repair, software, brakes and cooling, in an isolated high-voltage bay."
        photos={[p.hero, p.gallery[4], p.tall]}
        actions={<><L.Btn href="#contact">Book a health check</L.Btn><L.Btn href={L.tel} kind="outline">Call +91 20 6711 2200</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Prices are for labour. Parts and modules are quoted after diagnosis.">Services</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="battery" tone="soft">
        <L.Split photo={p.about}>
          <L.H2>How healthy is your battery?</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">The battery is most of an EV&apos;s value. In 90 minutes we read the battery management system, measure every module under load and test insulation, then give you a plain-language report you can share with an insurer or a buyer.</p>
          <div className="mt-6"><L.Ticks items={["State of health as % of original capacity", "Balance between modules", "Insulation resistance to chassis", "Cooling system and sensors checked"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section id="plans" tone="white">
        <L.H2 center sub="Yearly care for one car, or a fleet.">Annual plans</L.H2>
        <div className="mt-10"><L.PriceList items={[["Essential", "Annual battery report · brake & suspension check · software update help", "₹2,499 / year"], ["Plus", "Everything in Essential · coolant & cabin filter · free pickup and drop twice", "₹5,999 / year"], ["Fleet", "Uptime SLA · battery alerts · dedicated service bay", "Custom"]]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>The team</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Omkar Joshi", role: "Founder · high-voltage technician", photo: p.team[2] }, { name: "Neha Kulkarni", role: "Battery lab lead", photo: p.team[0] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What owners say</L.H2>
        <div className="mt-10"><L.Reviews items={[["One faulty module replaced instead of a whole new pack. Saved me a fortune.", "Siddharth P., Nexon EV"], ["The health report helped me sell my car at a fair price.", "Meera J., ZS EV"], ["Finally a workshop that understands EVs and explains things clearly.", "Arvind K., Kona"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Will servicing here void my warranty?", "No. Routine maintenance with approved parts and procedures doesn't, and we document everything."], ["What if my battery is still under warranty?", "Claim a fault with the manufacturer first. Our report can help."], ["Can I charge while I wait?", "Yes. The workshop runs on solar power and has chargers for customers."], ["Is an advance needed?", "Only for module repairs: 30% once you approve the quote."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a visit"
        sub="Choose a service and we'll call to confirm the date and how long the car will be with us."
        fields={[...nameFields, { name: "car", label: "EV make & model", type: "text", half: true }, { name: "service", label: "Service", type: "select", options: services.map((s) => s.title), half: true }, { name: "notes", label: "Any warnings or issues? (optional)", type: "textarea", rows: 3 }]}
        submit="Request a booking"
        success="Thanks. We'll call you to confirm."
      />
    </L.Root>
  );
}
