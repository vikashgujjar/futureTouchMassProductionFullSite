import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Velocity Supercars — supercar self-drive days and experiences in Bengaluru. Realistic one-page site:
   the garage with day rates, experiences with prices, track days, requirements, FAQ and a booking form. Unbounded + Manrope, neon yellow. */

const p = getPhotos("car-rental-10");
const L = realLanding({
  name: "Velocity",
  sub: "Supercar rentals · Bengaluru",
  links: [{ label: "Garage", href: "#garage" }, { label: "Experiences", href: "#experiences" }, { label: "Requirements", href: "#rules" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a drive",
  head: "font-unbounded font-bold",
  body: "font-manrope",
  colors: { ac: "#e6ff00", acDark: "#cde300", ink: "#0d0d0d", bg: "#ffffff", soft: "#f3f3f1", dark: "#0d0d0d", onAc: "#0d0d0d" },
  radius: "6px",
  button: "6px",
  phone: "+91 80 4600 1010",
  whatsapp: true,
  address: "Old Airport Road, Bengaluru 560017 (garage by appointment)",
  hours: [["Garage", "Tue – Sun, by appointment"], ["Bookings", "9 am – 9 pm daily"], ["Closed", "Mondays"]],
  email: "drive@velocitysupercars.in",
  legal: "Velocity Supercars",
  header: "dark",
});

export default function CarRental10() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Supercar rentals · Bengaluru"
        title="0–100 in 2.8 seconds. Your turn."
        text="Self-drive days and driving experiences in real supercars, fully insured, with a briefing before every drive and an instructor if you want one."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Book a drive</L.Btn><L.Btn href="#garage" kind="light">Enter the garage</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="garage" tone="white">
        <L.H2 sub="Day rates, fully insured.">The garage</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[
          { title: "Flat-six track coupé", text: "518 hp · 0–100 in 3.2 s", price: "₹2,10,000/day", photo: p.tall },
          { title: "Twin-turbo V8 coupé", text: "710 hp · 0–100 in 2.9 s", price: "₹2,80,000/day", photo: p.gallery[4] },
          { title: "Lightweight V8 special", text: "765 hp · 0–100 in 2.8 s", price: "₹3,20,000/day", photo: p.gallery[1] },
          { title: "Track-only hypercar", text: "800+ hp · 0–100 in 2.5 s", price: "Track days only", photo: p.gallery[3] },
        ]} /></div>
      </L.Section>
      <L.Section id="experiences" tone="soft">
        <div className="max-w-3xl">
          <div><L.H2>Experiences</L.H2><div className="mt-6"><L.PriceList items={[["Nandi Hills sunrise run", "2 hrs · self-drive with lead car", "₹38,000"], ["Coorg weekend", "48 hrs · route, stays & fuel", "₹3,90,000"], ["Track day", "Half day at a racing circuit · instructor", "₹65,000"], ["Proposal package", "Supercar + chauffeur + florals", "₹1,20,000"]]} /></div></div>
        </div>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.gallery[2]} flip>
          <L.H2>Track days</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Six timed laps with a racing instructor beside you and telemetry on every lap, then a hot lap with a professional driver. The track-only hypercar runs on circuit days for members.</p>
        </L.Split>
      </L.Section>
      <L.Section id="rules" tone="soft">
        <L.H2>Before you launch</L.H2>
        <div className="mt-8"><L.Ticks cols items={["Age 25+, with a full licence held for at least 5 years", "A 30-minute handover and controls walkthrough", "₹5 lakh security hold on a credit card, released after return", "Some cars are driven only on circuit days, with an instructor"]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Is the deposit charged?", "No. It's pre-authorised on your card and released after the car is returned and checked."], ["Can I bring a passenger?", "Yes, one passenger on self-drive days and hill runs."], ["Do I need racing experience for a track day?", "No. The instructor adjusts the pace to you."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book your drive"
        sub="A Velocity host will call within the hour to confirm."
        fields={[...nameFields, { name: "type", label: "Experience", type: "select", options: ["Self-drive day", "Nandi Hills run", "Coorg weekend", "Track day", "Proposal package"], half: true }, { name: "date", label: "Date", type: "date", half: true }]}
        submit="Request booking"
        success="Engines warming. A Velocity host will call within the hour to confirm."
      />
    </L.Root>
  );
}
