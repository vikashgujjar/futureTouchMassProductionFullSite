import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* DriveLux — luxury and sports car rentals in Mumbai, Delhi and Goa, delivered to your door. Realistic one-page site:
   the fleet with day rates, what's included, membership, client reviews and a reservation form. Prata + Manrope, navy. */

const p = getPhotos("car-rental-01");
const L = realLanding({
  name: "DriveLux",
  sub: "Luxury car rentals · Mumbai · Delhi · Goa",
  links: [{ label: "Fleet", href: "#fleet" }, { label: "Included", href: "#included" }, { label: "Membership", href: "#membership" }, { label: "FAQ", href: "#faq" }],
  cta: "Reserve",
  head: "font-prata",
  body: "font-manrope",
  colors: { ac: "#1f2a44", acDark: "#141c30", ink: "#16181d", bg: "#ffffff", soft: "#f1f2f5", dark: "#16181d" },
  radius: "6px",
  button: "6px",
  phone: "+91 22 6611 2200",
  whatsapp: true,
  address: "Worli Sea Face, Mumbai 400030 (showroom by appointment)",
  hours: [["Showroom", "10 am – 8 pm, by appointment"], ["Concierge", "24 hours, every day"], ["Cities", "Mumbai · Delhi · Goa"]],
  email: "concierge@drivelux.in",
  legal: "DriveLux Mobility",
  header: "dark",
});

export default function CarRental01() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Luxury & sports car rentals · Mumbai · Delhi · Goa"
        title="Drive the car you've only dreamed about."
        text="Grand tourers, coupés and luxury SUVs by the day, delivered detailed and fuelled to your home, hotel or airport gate."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Reserve a car</L.Btn><L.Btn href="#fleet" kind="light">View the fleet</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="fleet" tone="white">
        <L.H2 sub="Per-day rates · 250 km included · exact models vary by city">The fleet</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[
          { title: "Open-top grand tourer", text: "503 hp · seats 2+2", price: "₹1,45,000/day", photo: p.gallery[1] },
          { title: "Italian V8 coupé", text: "612 hp · seats 2+2", price: "₹1,80,000/day", photo: p.s.luxury },
          { title: "Performance saloon", text: "617 hp · seats 4", price: "₹95,000/day", photo: p.gallery[4] },
          { title: "Seven-seat luxury SUV", text: "400 hp · seats 7", price: "₹45,000/day", photo: p.s.suv },
        ]} /></div>
      </L.Section>
      <L.Section id="included" tone="soft">
        <L.Split photo={p.s.interior}>
          <L.H2>Always included</L.H2>
          <div className="mt-6"><L.Ticks items={["Doorstep delivery, detailed and fuelled", "Zero-depreciation insurance, ₹25,000 maximum liability", "250 km a day; unlimited within the state on 3+ days", "A second driver at no charge", "24-hour concierge on one number"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section id="membership" tone="white">
        <L.H2 sub="Membership is optional. Every new client starts on Silver.">Membership</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Silver", "Pay per rental · standard fleet · Mumbai · 48 hours' notice", "Free"], ["Platinum", "Full fleet · same-day delivery · all three cities", "₹1,20,000/yr"], ["Concierge", "Guaranteed availability · airport handover", "By invitation"]]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From our clients</L.H2>
        <div className="mt-10"><L.Reviews items={[["The car arrived at our hotel in Goa spotless, and the handover took ten minutes.", "Rohan, Bengaluru"], ["Rented the SUV for a family week. The concierge even booked our lunch stops.", "Priya, Mumbai"], ["Clear about the deposit, and it was released two days after we returned the car.", "Aditya, Delhi"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["What do I need to rent?", "A driving licence held for at least three years, a government ID and a credit card for the deposit. Minimum age is 25."], ["How much is the security deposit?", "From ₹1 lakh to ₹3 lakh depending on the car, held on your card and released within 48 hours of return."], ["Can I add a second driver?", "Yes, free of charge, if they meet the same licence and age rules."], ["Can I see the car first?", "Yes, book a private viewing at our Worli Sea Face showroom."]]} /></div>
      </L.Section>
      <L.Contact
        title="Reserve or book a private viewing"
        sub="Your concierge calls within 30 minutes to confirm."
        fields={[...nameFields, { name: "car", label: "Car", type: "select", options: ["Open-top grand tourer", "Italian V8 coupé", "Performance saloon", "Seven-seat luxury SUV"], half: true }, { name: "date", label: "Pickup date", type: "date", half: true }]}
        submit="Request reservation"
        success="Request received. Your DriveLux concierge will call within 30 minutes."
      />
    </L.Root>
  );
}
