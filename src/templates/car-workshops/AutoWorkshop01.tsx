import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Torque Garage — an independent multi-brand workshop in Peenya, Bengaluru, since 2004. Realistic one-page site:
   prices up front, how a visit works, the team and a booking form. Oswald + Manrope, charcoal and amber. */

const p = getPhotos("auto-workshop-01");
const L = realLanding({
  name: "Torque Garage",
  sub: "Independent workshop · since 2004",
  links: [{ label: "Services", href: "#services" }, { label: "How it works", href: "#how" }, { label: "About", href: "#about" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a service",
  head: "font-oswald font-semibold uppercase",
  body: "font-manrope",
  colors: { ac: "#f2a900", acDark: "#d69500", ink: "#1c1d20", bg: "#f6f5f2", soft: "#ecebe6", dark: "#1c1d20", onAc: "#1c1d20" },
  radius: "6px",
  button: "4px",
  phone: "+91 98450 12345",
  address: "41, 2nd Stage, Peenya Industrial Area, Bengaluru 560058",
  hours: [["Mon – Sat", "8:30 am – 8 pm"], ["Sunday", "9 am – 2 pm"], ["Pickup", "Free within 10 km"]],
  email: "bays@torquegarage.in",
  legal: "Torque Garage Automotive Pvt. Ltd.",
  header: "dark",
});

const services = [
  { title: "Periodic service", text: "Oil to your manufacturer's grade, filters, plugs and a 60-point check.", price: "from ₹2,899", photo: p.s.oil },
  { title: "Engine diagnostics", text: "Every module scanned, live data on a road test, compression tests.", price: "₹999", photo: p.s.diagnostics },
  { title: "Brakes & suspension", text: "Pads, discs, shocks and bushes, with wheel alignment after.", price: "from ₹2,450", photo: p.s.tyres },
  { title: "Clutch & mechanical", text: "Clutch overhauls, timing belts and gearbox work.", price: "from ₹7,800", photo: p.s.repair },
  { title: "Fabrication & welding", text: "Exhaust repairs, rusted floor pans and custom brackets.", price: "from ₹1,800", photo: p.gallery[1] },
  { title: "Pickup & drop", text: "We collect the car from home or office and bring it back washed.", price: "Free within 10 km", photo: p.cta },
];

export default function AutoWorkshop01() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Multi-brand car workshop · Peenya, Bengaluru"
        title="Car servicing and repairs you can see for yourself."
        text="Every worn part is filmed and sent to your phone with a price before we replace it. Written estimates, old parts returned, and 12 months' warranty on our work."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Book a service</L.Btn><L.Btn href={L.tel} kind="ghost">Call +91 98450 12345</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="Labour prices to start from. Parts are extra and listed on your written estimate.">Services & prices</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="how" tone="soft">
        <L.H2>How a visit works</L.H2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["Book or drive in", "Booked bays go first. Walk-ins whenever a bay is free."], ["Inspection", "The mechanic checks the car on the lift and films anything worn."], ["You approve", "A written estimate on WhatsApp. Nothing is replaced without your OK."], ["Collect", "Road-tested and washed, with your old parts in a bag in the boot."]].map(([h, x], i) => (
            <li key={h} className="rounded-[6px] bg-white p-6"><span className="font-oswald text-3xl font-semibold text-[#d69500]">0{i + 1}</span><p className="mt-2 font-semibold">{h}</p><p className="mt-1 text-sm opacity-75">{x}</p></li>
          ))}
        </ol>
      </L.Section>
      <L.Section id="about" tone="white">
        <L.Split photo={p.tall}>
          <L.H2>Twenty years in Peenya</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Suresh Rao opened Torque Garage in 2004 after twelve years in dealer workshops. Today there are fourteen bays, a diagnostics room and a fabrication bay, and many customers have been coming back for over a decade.</p>
          <div className="mt-6"><L.Ticks items={["Genuine parts by default, OEM-equivalent quoted if you prefer", "Service book stamped, so your warranty stays valid", "Every car road-tested by the mechanic who worked on it"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 sub="The people you'll meet at the service desk and in the workshop.">Our team</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Suresh Rao", role: "Founder", photo: p.team[2] }, { name: "Kavya Reddy", role: "Head of diagnostics", photo: p.team[0] }, { name: "Manjunath Gowda", role: "Workshop foreman", photo: p.team[1] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What customers say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Clutch replaced, and they found a worn engine mount nobody else caught. Fair price, no upsell.", "Vikram, Polo GT"], ["They sent videos of every worn part before touching anything. That's how you earn trust.", "Neha, Creta"], ["Third car I've brought here. I wouldn't take it anywhere else in the city.", "Rahul, Thar"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need an appointment?", "It helps. Booked bays go first, but walk-ins are taken whenever a bay is free."], ["Will the bill match the estimate?", "Yes. Nothing is added without your approval. Prices are labour plus parts, with GST added on the invoice."], ["What warranty do I get?", "12 months on our workmanship, plus the manufacturer's warranty on parts."], ["Is pickup really free?", "Yes, within 10 km of Peenya. Beyond that it's quoted when you book."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a service"
        sub="Tell us about the car. The service desk calls back within working hours to confirm the slot and pickup."
        fields={[...nameFields, { name: "car", label: "Car make & model", type: "text", half: true }, { name: "service", label: "Service", type: "select", options: services.map((s) => s.title), half: true }, { name: "notes", label: "What's the car doing? (optional)", type: "textarea", rows: 3 }]}
        submit="Request a booking"
        success="Thanks. Our service desk will call you to confirm."
      />
    </L.Root>
  );
}
