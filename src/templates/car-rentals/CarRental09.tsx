import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* FleetLease Corporate — corporate car leasing with written service levels, BKC Mumbai. Realistic one-page site:
   solutions, indicative monthly pricing, service levels, onboarding, procurement FAQ and a proposal form. Plus Jakarta Sans, teal. */

const p = getPhotos("car-rental-09");
const L = realLanding({
  name: "FleetLease",
  sub: "Corporate car leasing",
  links: [{ label: "Solutions", href: "#solutions" }, { label: "Pricing", href: "#pricing" }, { label: "Service levels", href: "#sla" }, { label: "FAQ", href: "#faq" }],
  cta: "Request proposal",
  head: "font-jakarta font-bold",
  body: "font-jakarta",
  colors: { ac: "#0f766e", acDark: "#0b5c56", ink: "#10201f", bg: "#ffffff", soft: "#eef6f5", dark: "#10201f" },
  radius: "10px",
  button: "8px",
  phone: "+91 22 4970 5500",
  address: "Bandra Kurla Complex, Mumbai 400051",
  hours: [["Office", "Mon – Fri, 9:30 am – 6:30 pm"], ["Breakdown desk", "24 × 7 for clients"], ["Fleets", "5 to 5,000 vehicles"]],
  email: "enterprise@fleetlease.in",
  legal: "FleetLease Corporate Mobility Ltd.",
});

export default function CarRental09() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Corporate leasing · 5 to 5,000 vehicles"
        title="One monthly invoice for your entire fleet."
        text="Vehicles, insurance, maintenance and replacement cars bundled into a fixed rental, with service levels in the contract."
        photos={[p.hero]}
        actions={<><L.Btn href="#contact">Request a proposal</L.Btn><L.Btn href="#pricing" kind="outline">Indicative pricing</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="solutions" tone="white">
        <L.H2>Solutions</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Leadership cars", text: "Premium sedans and SUVs for CXOs, with a chauffeur option.", photo: p.tall },
          { title: "Employee car scheme", text: "Leases through salary restructuring, with one invoice to the company.", photo: p.about },
          { title: "Pool & site fleets", text: "Hatchbacks, SUVs and pickups for plants, sites and field sales.", photo: p.s.suv },
        ]} /></div>
      </L.Section>
      <L.Section id="pricing" tone="soft">
        <L.H2 sub="Per vehicle per month, ex-GST. Your proposal reflects credit terms, lease length and kilometres.">Indicative pricing</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Pool hatchback", "Site pools and field sales", "₹21,900"], ["Executive sedan", "Managers and employee scheme", "₹32,500"], ["Electric sedan", "Employee scheme and ESG targets", "₹54,200"], ["Premium SUV", "Leadership and plant visits", "₹61,800"]]} note="Includes vehicle, insurance, maintenance and tyres, replacement cars and telematics." /></div>
      </L.Section>
      <L.Section id="sla" tone="white">
        <L.H2 sub="Penalties credited automatically if missed.">Service levels, in writing</L.H2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div><L.PriceList title="Essential" items={[["Breakdown (metro)", undefined, "≤ 90 min"], ["Replacement car", undefined, "≤ 24 hrs"], ["Account manager", undefined, "Shared"]]} /></div>
          <div><L.PriceList title="Business" items={[["Breakdown (metro)", undefined, "≤ 60 min"], ["Replacement car", undefined, "≤ 8 hrs"], ["Account manager", undefined, "Dedicated"]]} /></div>
          <div><L.PriceList title="Enterprise" items={[["Breakdown (metro)", undefined, "≤ 45 min"], ["Replacement car", undefined, "≤ 4 hrs"], ["Account manager", undefined, "+ quarterly review"]]} /></div>
        </div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>From first call to keys</L.H2>
        <div className="mt-8"><L.Ticks cols items={["Week 1 · Fleet audit: your vehicles, costs and employee policy", "Week 2 · Proposal: car classes, lease terms and a fixed monthly cost", "Weeks 3–5 · Delivery: registered, insured and delivered to each employee", "Ongoing · One account manager, monthly reports"]} /></div>
        <div className="mt-12 max-w-3xl"><L.Reviews items={[["FleetLease took 140 cars off our balance sheet and our breakdown complaints dropped to almost zero.", "Rakesh Menon, Head of Admin, a Pune IT services firm"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Procurement FAQ</L.H2>
        <div className="mt-8"><L.Faq items={[["Is leasing GST-efficient?", "Lease rentals for business use are typically eligible for input tax credit. Your tax adviser can confirm for your company."], ["What's the minimum fleet size?", "Five vehicles. Fleets of 50 or more get a dedicated account manager and volume pricing."], ["What happens at the end of the term?", "Return, extend or replace with a new model, or buy the vehicle at a pre-agreed residual value."], ["Can employees choose their car?", "Yes. You set the allowed classes and budget; employees pick from the approved list."]]} /></div>
      </L.Section>
      <L.Contact
        title="Request a formal proposal"
        sub="A fleet consultant contacts you within one business day and sends a priced proposal within three."
        fields={[...nameFields, { name: "company", label: "Company", type: "text", half: true }, { name: "size", label: "Fleet size", type: "select", options: ["5–20", "21–100", "101–500", "500+"], half: true }]}
        submit="Submit request"
        success="Request received. A consultant will contact you within one business day."
      />
    </L.Root>
  );
}
