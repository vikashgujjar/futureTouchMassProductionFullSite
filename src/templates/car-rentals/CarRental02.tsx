import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* RoadTrip Rentals — self-drive road-trip cars from Mumbai, Pune, Delhi and Bengaluru. Realistic one-page site:
   ready-made routes, cars with day prices, add-ons, the fine print, reviews and a trip-planning form. Bebas Neue + Outfit, teal. */

const p = getPhotos("car-rental-02");
const L = realLanding({
  name: "RoadTrip Rentals",
  sub: "Self-drive road-trip cars",
  links: [{ label: "Routes", href: "#routes" }, { label: "Cars", href: "#cars" }, { label: "Add-ons", href: "#addons" }, { label: "FAQ", href: "#faq" }],
  cta: "Plan a trip",
  head: "font-bebas tracking-wide",
  body: "font-outfit",
  colors: { ac: "#0f5c6e", acDark: "#0a4654", ink: "#152227", bg: "#ffffff", soft: "#eef5f6", dark: "#152227" },
  radius: "12px",
  button: "10px",
  phone: "+91 20 4855 2400",
  whatsapp: true,
  address: "Baner Road, Baner, Pune 411045",
  hours: [["Pickups & returns", "7 am – 9 pm daily"], ["Trip planners", "9 am – 9 pm on WhatsApp"], ["Cities", "Mumbai · Pune · Delhi · Bengaluru"]],
  email: "hello@roadtriprentals.in",
  legal: "RoadTrip Rentals",
});

export default function CarRental02() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Self-drive from ₹2,400 a day"
        title="The road is calling."
        text="Pick up in Mumbai, Pune, Delhi or Bengaluru. Choose a ready-made route or tell us yours, and a trip planner sends a car, a route and a price within 2 hours."
        photos={[p.hero, p.gallery[3], p.gallery[2]]}
        actions={<><L.Btn href="#contact">Plan a trip</L.Btn><L.Btn href="#routes" kind="outline">See routes</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="routes" tone="white">
        <L.H2 sub="Pick a road. We'll do the rest.">Ready-made routes</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Konkan Coast", text: "Mumbai → Alibaug → Ganpatipule → Goa", meta: "620 km · 5 days", photo: p.gallery[2] },
          { title: "Spiti Circuit", text: "Shimla → Kaza → Chandratal → Manali", meta: "780 km · 9 days", photo: p.gallery[1] },
          { title: "Rann & Rajasthan", text: "Ahmedabad → Bhuj → Jaisalmer → Jodhpur", meta: "1,050 km · 7 days", photo: p.gallery[4] },
        ]} /></div>
      </L.Section>
      <L.Section id="cars" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Cars for the long way round</L.H2><div className="mt-6"><L.PriceList items={[["Hatchback or sedan", "Two to four people", "₹2,400/day"], ["7-seat 4×4 SUV", "Families, hills and long hauls", "₹5,200/day"], ["Coupé for two", "Highway cruising", "₹7,900/day"], ["Convertible muscle car", "Sunset coastal drives", "₹9,500/day"]]} /></div></div>
          <div id="addons"><L.H2>Add-ons for the wild bits</L.H2><div className="mt-6"><L.PriceList items={[["Rooftop tent", "Sleeps two, sets up in 3 minutes", "₹1,200/day"], ["Spiti permit help", "We handle inner-line permits", "Included"], ["Offline route pack", "GPX routes, fuel stops and dhabas", "Free on 3+ days"]]} /></div></div>
        </div>
      </L.Section>
      <L.Section tone="white">
        <L.H2>The fine print, made simple</L.H2>
        <div className="mt-8"><L.Ticks cols items={["Fuel: full to full, or we refill at pump price", "Kilometres: 300 a day included, then ₹9 a km", "Mountains: hill-ready cars only for Ladakh and Spiti, with a 4×4 check", "Deposit: ₹10,000, refunded to your UPI within 24 hours"]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>Postcards from the road</L.H2>
        <div className="mt-10"><L.Reviews items={[["Manali to Leh in the 4×4 with two friends. The car never missed a beat.", "Aakash, Ladakh, 9 days"], ["The coastal route was perfect, and the car came with a cooler box. Small things!", "Shruti, Konkan coast, 5 days"], ["Booked at night, picked up at 7 am, in Coorg by lunch.", "Vikram, Coorg, 3 days"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Can I drop the car in another city?", "Yes, between our four cities. We quote the one-way fee before you book."], ["Do you help with permits?", "Yes, for Spiti and Ladakh inner-line permits."], ["Can I take any car to the mountains?", "No, only hill-ready 4×4s go to Ladakh and Spiti."]]} /></div>
      </L.Section>
      <L.Contact
        title="Tell us where you're headed"
        sub="A trip planner replies on WhatsApp within 2 hours with a car, a route and a price."
        fields={[...nameFields, { name: "trip", label: "Trip", type: "select", options: ["Konkan Coast", "Spiti Circuit", "Rann & Rajasthan", "My own route"], half: true }, { name: "date", label: "Start date", type: "date", half: true }]}
        submit="Plan my road trip"
        success="Bags packed? A trip planner will WhatsApp you within 2 hours."
      />
    </L.Root>
  );
}
