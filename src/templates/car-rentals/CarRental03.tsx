import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* CityHop — app-based self-drive car hire by the hour, day or week in six cities. Realistic one-page site:
   how it works, prices, cities and hubs, reviews, FAQ and a "text me the app" form. Urbanist, green. */

const p = getPhotos("car-rental-03");
const L = realLanding({
  name: "CityHop",
  sub: "Self-drive cars by the hour",
  links: [{ label: "How it works", href: "#how" }, { label: "Prices", href: "#prices" }, { label: "Cities", href: "#cities" }, { label: "FAQ", href: "#faq" }],
  cta: "Get the app",
  head: "font-urbanist font-extrabold",
  body: "font-urbanist",
  colors: { ac: "#0b8f6a", acDark: "#087054", ink: "#13211c", bg: "#ffffff", soft: "#eef7f3", dark: "#13211c" },
  radius: "18px",
  button: "999px",
  phone: "+91 80 4718 3300",
  address: "80 Feet Road, Koramangala, Bengaluru 560034",
  hours: [["Hubs", "Open 24/7"], ["In-app chat", "24/7"], ["Phone support", "8 am – 10 pm"]],
  email: "support@cityhop.in",
  legal: "CityHop Mobility Pvt. Ltd.",
});

export default function CarRental03() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="38 hubs · 6 cities · open 24/7"
        title="A car in minutes. No counters, no queues."
        text="Pick a car, see the exact price and unlock it with your phone. Hourly, daily or weekly, with fuel and insurance included."
        photos={[p.gallery[0]]}
        actions={<><L.Btn href="#contact">Get the app</L.Btn><L.Btn href="#prices" kind="outline">See prices</L.Btn></>}
      />
      <L.Facts items={[["From ₹249", "an hour"], ["Fuel", "always included"], ["3 minutes", "licence check, once"]]} />
      <L.Section id="how" tone="white">
        <L.H2 center>How it works</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "1. Pick & pay", text: "Choose a car and hub, pay by UPI or card. Your licence is verified once.", photo: p.s.interior },
          { title: "2. Walk up & unlock", text: "Find the car at your hub and tap Unlock. The key is inside.", photo: p.about },
          { title: "3. Drive & drop", text: "Fuel and cover included. Park back at any CityHop hub.", photo: p.s.sedan },
        ]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft">
        <L.H2 sub="Fuel and insurance included. Prices include GST.">Prices</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Hourly", "Any hatchback or sedan", "from ₹249/hr"], ["Sedans", "Daily or weekly", "from ₹2,199/day"], ["SUVs", "Five and seven seaters", "from ₹2,899/day"], ["Premium", "Executive sedans and SUVs", "from ₹6,500/day"], ["Weekend coupés", "Friday evening to Monday morning", "from ₹9,900/day"]]} note="Deposit ₹2,000 for hatchbacks and sedans, ₹5,000 for SUVs, refunded within 48 hours." /></div>
      </L.Section>
      <L.Section id="cities" tone="white">
        <L.H2>1,200 cars across 38 hubs</L.H2>
        <div className="mt-8"><L.PriceList items={[["Bengaluru", "Koramangala, Whitefield, HSR", "420 cars"], ["Mumbai", "Andheri, Powai, Lower Parel", "380 cars"], ["Delhi NCR", "Gurugram, Noida, Saket", "340 cars"], ["Hyderabad", "HITEC City, Gachibowli", "260 cars"], ["Pune", "Baner, Kharadi, Viman Nagar", "210 cars"], ["Chennai", "OMR, Anna Nagar, T. Nagar", "150 cars"]]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From riders</L.H2>
        <div className="mt-10"><L.Reviews items={[["Unlocked the car with the app in 20 seconds. No counter, no paperwork.", "Divya, Bengaluru"], ["Hourly pricing is perfect for a furniture run. ₹249 and done.", "Kunal, Pune"], ["Fuel's included and the cars are always clean.", "Aisha, Mumbai"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions, answered</L.H2>
        <div className="mt-8"><L.Faq items={[["What documents do I need?", "A valid Indian driving licence held for at least a year, and Aadhaar or a passport. Verification takes about 3 minutes in the app."], ["Is fuel included?", "Yes. Return with at least the same level, or we top up at pump price plus ₹100."], ["Can I take the car out of the state?", "Yes. Interstate permits are paid by you at the border; the app shows the amount."]]} /></div>
      </L.Section>
      <L.Contact
        title="Get ₹500 off your first trip"
        sub="Leave your number and we'll text you the app link and a first-trip code."
        fields={[...nameFields, { name: "city", label: "City", type: "select", options: ["Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Pune", "Chennai"] }]}
        submit="Text me the link"
        success="Check your phone. Your code CITYHOP500 is on its way."
      />
    </L.Root>
  );
}
