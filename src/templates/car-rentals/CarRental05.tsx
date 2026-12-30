import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* AirportGo — fixed-fare airport pickups and drops at Hyderabad airport. Realistic one-page site:
   fixed fares, how pickup works, finding your driver, reviews, FAQ and a pickup form. Rubik, signage yellow. */

const p = getPhotos("car-rental-05");
const L = realLanding({
  name: "AirportGo",
  sub: "Airport cabs · Hyderabad",
  links: [{ label: "Fares", href: "#fares" }, { label: "How it works", href: "#how" }, { label: "Find your driver", href: "#driver" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a pickup",
  head: "font-rubik font-bold",
  body: "font-rubik",
  colors: { ac: "#ffd000", acDark: "#e6bb00", ink: "#111111", bg: "#ffffff", soft: "#f4f4f2", dark: "#111111", onAc: "#111111" },
  radius: "8px",
  button: "8px",
  phone: "+91 40 6600 1100",
  whatsapp: true,
  address: "Airport Approach Road, Shamshabad, Hyderabad 501218",
  hours: [["Pickups & drops", "24 × 7"], ["Help desk", "24 × 7"], ["Airport", "Hyderabad (RGIA)"]],
  email: "rides@airportgo.in",
  legal: "AirportGo",
  header: "dark",
});

export default function CarRental05() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Hyderabad airport · 24 × 7"
        title="Your driver tracks your flight."
        text="Enter your flight number once. If you land early or late, your car is there anyway, at a fixed fare with no surge. Pay after the ride."
        photos={[p.hero, p.s.airport, p.s.chauffeur]}
        actions={<><L.Btn href="#contact">Book a pickup</L.Btn><L.Btn href={L.tel} kind="outline">Call 24 × 7</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="fares" tone="white">
        <L.H2 sub="Airport ⇄ Hitech City, Gachibowli or Banjara Hills. Tolls and airport parking included.">Fixed fares</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Sedan", text: "3 passengers + 2 bags", price: "₹899", photo: p.s.sedan },
          { title: "SUV", text: "6 passengers + 4 bags", price: "₹1,399", photo: p.s.suv },
          { title: "Premium", text: "3 passengers + 2 bags, GST invoice", price: "₹2,999", photo: p.s.luxury },
        ]} /></div>
      </L.Section>
      <L.Section id="how" tone="soft">
        <L.H2>Landing to leaving</L.H2>
        <div className="mt-8"><L.Ticks cols items={["Flight lands: we track your flight number and adjust for delays", "Walk out: your driver waits at the arrivals exit with a yellow name board", "Meet at the pillar: the car is at the pickup lane, pillar number by SMS", "Pay at the end: fixed fare by UPI, card or cash"]} /></div>
      </L.Section>
      <L.Section id="driver" tone="white">
        <L.Split photo={p.gallery[4]}>
          <L.H2>Find your driver</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Follow the yellow AirportGo signs. Your driver&apos;s name, photo and plate arrive by SMS the moment you land.</p>
          <div className="mt-6"><L.Ticks items={["60 minutes free waiting on international flights", "30 minutes free waiting on domestic flights", "Free child seat for ages 1 to 6", "Free cancellation until landing"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From travellers</L.H2>
        <div className="mt-10"><L.Reviews items={[["Flight was an hour late and the driver was still there with my name board.", "Sameer, Hyderabad"], ["Fixed fare, no haggling at midnight.", "Lakshmi, Gachibowli"], ["Child seat fitted and ready. Made landing with two kids easy.", "Farah, Banjara Hills"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Help desk</L.H2>
        <div className="mt-8"><L.Faq items={[["What if my flight is delayed?", "We track it live. Waiting is free for 60 minutes after landing on international flights and 30 minutes on domestic."], ["Is the fare really fixed?", "Yes. The fare you see at booking is what you pay, including tolls and airport parking."], ["Do you have child seats?", "Free on request for ages 1 to 6. Add it when you book."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a pickup"
        sub="Add your flight and we'll handle the timing. Pay after the ride."
        fields={[...nameFields, { name: "flight", label: "Flight number", type: "text", half: true }, { name: "car", label: "Car", type: "select", options: ["Sedan — ₹899", "SUV — ₹1,399", "Premium — ₹2,999"], half: true }]}
        submit="Confirm pickup"
        success="Pickup confirmed. We'll text your driver's details as soon as your flight lands."
      />
    </L.Root>
  );
}
