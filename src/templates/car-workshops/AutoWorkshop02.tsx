import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Precision Motorworks — an independent German-car specialist in Udyog Vihar, Gurugram. Realistic one-page site:
   makes serviced, starting prices, how the work is run and an appointment form. Space Grotesk + Manrope, graphite and champagne. */

const p = getPhotos("auto-workshop-02");
const L = realLanding({
  name: "Precision Motorworks",
  sub: "German car specialists",
  links: [{ label: "Services", href: "#services" }, { label: "Makes", href: "#makes" }, { label: "About", href: "#about" }, { label: "FAQ", href: "#faq" }],
  cta: "Book an appointment",
  head: "font-space-grotesk font-semibold",
  body: "font-manrope",
  colors: { ac: "#b38b4d", acDark: "#97733c", ink: "#16181b", bg: "#f5f4f1", soft: "#eae7e1", dark: "#1a1c20", onAc: "#16181b" },
  radius: "4px",
  button: "4px",
  phone: "+91 124 456 7800",
  address: "Plot 112, Udyog Vihar Phase IV, Gurugram 122015",
  hours: [["Mon – Sat", "9 am – 7 pm"], ["Collection", "Mon – Sat, 8 am – 8 pm"], ["Sunday", "By appointment"]],
  email: "atelier@precisionmotorworks.in",
  legal: "Precision Motorworks LLP",
  header: "dark",
});

const services = [
  { title: "Scheduled servicing", text: "Condition-based service to the manufacturer's schedule, OEM oils and filters.", price: "from ₹14,500", photo: p.s.oil },
  { title: "Factory-level diagnostics", text: "Dealer-grade systems for each make, faults traced to the wire.", price: "from ₹4,500", photo: p.s.diagnostics },
  { title: "Pre-purchase inspection", text: "Scan, paint-depth readings and a lift check before you buy.", price: "from ₹7,500", photo: p.s.repair },
  { title: "Body & paint", text: "Colour-matched refinishing in a downdraft booth, ADAS recalibrated.", price: "from ₹22,000 / panel", photo: p.s.paint },
  { title: "Performance & track", text: "Calibrations, brakes and geometry, verified on the dyno.", price: "from ₹38,000", photo: p.gallery[4] },
  { title: "Concierge collection", text: "Collected from anywhere in Delhi NCR, with photos at check-in.", price: "On request", photo: p.gallery[2] },
];

export default function AutoWorkshop02() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Independent specialists · Gurugram"
        title="Servicing and repairs for German cars, without the dealer wait."
        text="BMW, Mercedes-Benz, Audi, Porsche, MINI and Volkswagen. Dealer-grade diagnostics, OEM parts with part numbers on every work order, and a fixed price before we start."
        photos={[p.hero, p.tall, p.gallery[0]]}
        actions={<><L.Btn href="#contact">Book an appointment</L.Btn><L.Btn href={L.tel} kind="outline">Call +91 124 456 7800</L.Btn></>}
      />
      <L.Facts items={[["Fixed written prices", "Approved before work starts"], ["OEM parts", "2-year parts warranty"], ["Delhi NCR", "Concierge collection"]]} />
      <L.Section id="services" tone="white">
        <L.H2 sub="Starting prices, before parts and GST.">Services</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="makes" tone="soft">
        <L.H2 sub="We are independent and not affiliated with any manufacturer.">Makes we work on</L.H2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["BMW", "Condition-based service, oil-leak repair, coding"], ["Mercedes-Benz", "Service A & B, air suspension, gearbox service"], ["Audi", "Inspection service, DSG service, quattro drivetrain"], ["Porsche", "Annual and major service, PDK service, inspections"]].map(([h, x]) => <div key={h} className="rounded-[4px] bg-white p-6"><p className="font-space-grotesk text-xl font-semibold">{h}</p><p className="mt-2 text-sm opacity-75">{x}</p></div>)}
        </div>
      </L.Section>
      <L.Section id="about" tone="white">
        <L.Split photo={p.s.repair}>
          <L.H2>Fifteen years on German cars</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Arjun Khanna spent fifteen years as a technician in German-brand dealer workshops before opening Precision Motorworks. You drive the car with the technician, get a signed report, and approve a fixed price before any work.</p>
          <div className="mt-6"><L.Ticks items={["Servicing to schedule keeps your manufacturer warranty valid", "Every part number recorded in your digital service history", "Second road test and sign-off before handover"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Technicians</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Arjun Khanna", role: "Founder · master technician", photo: p.team[1] }, { name: "Harpreet Singh", role: "Performance & dyno", photo: p.team[0] }, { name: "Rohit Sehgal", role: "Diagnostics lead", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From our customers</L.H2>
        <div className="mt-10"><L.Reviews items={[["The only independent I trust with the 911. They found a coolant pipe problem the dealer had missed twice.", "S. Malhotra, Porsche 911"], ["Brake job, alignment and a proper detail. It drove like new.", "A. Rao, BMW 3 Series"], ["Clear report, fixed price, car collected and returned on time.", "N. Gupta, Audi Q5"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Will servicing here affect my warranty?", "No. We follow the manufacturer's schedule with approved parts and fluids, and record every part number."], ["Is the price fixed?", "Yes. After diagnosis you get a written work order. Anything new we find is quoted first."], ["How soon can you see my car?", "Usually within the week. A car that won't start, often the same day."], ["Is an advance needed?", "Performance work, body and paint, and imported parts need a 40% advance."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book an appointment"
        sub="A service advisor will call to confirm the date, collection time and an estimate."
        fields={[...nameFields, { name: "car", label: "Car, model and year", type: "text", half: true }, { name: "service", label: "Service", type: "select", options: services.map((s) => s.title), half: true }, { name: "notes", label: "Anything we should know? (optional)", type: "textarea", rows: 3 }]}
        submit="Request an appointment"
        success="Thank you. A service advisor will call you to confirm."
      />
    </L.Root>
  );
}
