import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* GreenMile EV Rentals — an all-electric rental fleet in Pune and Mumbai. Realistic one-page site:
   EVs by range with day prices, charging made simple, first-time tips, hubs, FAQ and a reservation form. Outfit + Jakarta, teal-blue. */

const p = getPhotos("car-rental-07");
const L = realLanding({
  name: "GreenMile",
  sub: "EV rentals · Pune & Mumbai",
  links: [{ label: "EVs", href: "#evs" }, { label: "Charging", href: "#charging" }, { label: "First time?", href: "#first" }, { label: "FAQ", href: "#faq" }],
  cta: "Reserve an EV",
  head: "font-outfit font-semibold",
  body: "font-jakarta",
  colors: { ac: "#0e7490", acDark: "#0b5c73", ink: "#0f1f26", bg: "#ffffff", soft: "#ecf6f8", dark: "#0f1f26" },
  radius: "16px",
  button: "999px",
  phone: "+91 20 4912 6600",
  whatsapp: true,
  address: "Baner Road, Baner, Pune 411045",
  hours: [["Hubs", "8 am – 9 pm daily"], ["Charging help", "24 hours"], ["Hubs", "Baner, Kalyani Nagar · BKC, Powai"]],
  email: "drive@greenmile.in",
  legal: "GreenMile EV Rentals",
});

export default function CarRental07() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="100% electric fleet · Pune & Mumbai"
        title="Drive clean. We'll handle the charging."
        text="Every car leaves fully charged with a charging card. Tell us where you're going and we'll plan your stops. Bring it back at any charge above 20%."
        photos={[p.hero, p.gallery[4], p.s.suv]}
        actions={<><L.Btn href="#contact">Reserve an EV</L.Btn><L.Btn href="#evs" kind="outline">See the EVs</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="evs" tone="white">
        <L.H2 sub="Certified range. Real-world is about 80%.">Choose by range</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[
          { title: "Compact electric SUV", text: "437 km range · 10–80% in 56 min", price: "₹2,600/day", photo: p.s.suv },
          { title: "Electric crossover", text: "461 km range · 10–80% in 60 min", price: "₹3,200/day", photo: p.cta },
          { title: "Luxury electric sedan", text: "550 km range · 10–80% in 32 min", price: "₹9,900/day", photo: p.s.chauffeur },
          { title: "Sport electric sedan", text: "650 km range · 10–80% in 26 min", price: "₹8,400/day", photo: p.s.luxury },
        ]} /></div>
      </L.Section>
      <L.Section id="charging" tone="soft">
        <L.Split photo={p.gallery[4]}>
          <L.H2>Charging, handled</L.H2>
          <div className="mt-6"><L.Ticks items={["Free charging at our hubs", "Charging card for public fast chargers, billed at cost", "Route planned for you, with café and toilet stops", "Return at any charge above 20%, no extra fee"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section id="first" tone="white">
        <L.H2>First time in an EV?</L.H2>
        <p className="mt-4 max-w-2xl text-lg opacity-80">A 10-minute handover covers regenerative braking, charging and the app.</p>
        <div className="mt-8"><L.Ticks cols items={["Charge overnight from any 15 A socket; the cable is in the boot", "Fast chargers take you from 20 to 80% in about 40 minutes", "Eco mode and regenerative braking add range as you slow down", "Bring it back at 20% or more"]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Four hubs</L.H2>
        <div className="mt-8 max-w-2xl"><L.PriceList items={[["Baner", "Pune", "8 am – 9 pm"], ["Kalyani Nagar", "Pune", "8 am – 9 pm"], ["BKC", "Mumbai", "8 am – 9 pm"], ["Powai", "Mumbai", "8 am – 9 pm"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>EV questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Who pays for charging?", "Charging at our hubs is free. Public fast charging is billed at cost through the app."], ["How far can I go on one charge?", "Between 250 and 450 km depending on the car, the speed and how much you use the AC."], ["Can I take it out of the city?", "Yes. Popular routes such as Pune–Mumbai have fast chargers along the way."]]} /></div>
      </L.Section>
      <L.Contact
        title="Reserve an EV"
        sub="We'll email your booking details and meet you at the hub for the handover."
        fields={[...nameFields, { name: "hub", label: "Hub", type: "select", options: ["Baner, Pune", "Kalyani Nagar, Pune", "BKC, Mumbai", "Powai, Mumbai"], half: true }, { name: "date", label: "Pickup date", type: "date", half: true }]}
        submit="Reserve"
        success="Charged and waiting. Your booking details are on their way by email."
      />
    </L.Root>
  );
}
