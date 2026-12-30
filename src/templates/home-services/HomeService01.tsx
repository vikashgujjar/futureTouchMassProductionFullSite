import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* SparkleClean Home Services — a home cleaning company in Bengaluru. Realistic one-page site: cleans, room-based prices and add-ons, why customers stay, reviews, FAQ and a booking form. Poppins, fresh green. */

const p = getPhotos("home-service-01");
const L = realLanding({
  name: "SparkleClean",
  sub: "Home cleaning · Bengaluru",
  links: [{ label: "Services", href: "#services" }, { label: "Prices", href: "#prices" }, { label: "Why us", href: "#why" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a clean",
  head: "font-poppins font-semibold",
  body: "font-poppins",
  colors: { ac: "#15803d", acDark: "#116a32", ink: "#122017", bg: "#ffffff", soft: "#edf7f0", dark: "#122017" },
  radius: "14px",
  button: "999px",
  phone: "+91 99001 12233",
  whatsapp: true,
  address: "14th Main, Sector 4, HSR Layout, Bengaluru 560102",
  hours: [["Cleaning slots", "8 am – 6 pm, 7 days"], ["Phone & WhatsApp", "8 am – 8 pm"], ["Re-clean requests", "Within 24 hours"]],
  email: "hello@sparkleclean.in",
  legal: "SparkleClean Home Services",
});

export default function HomeService01() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Home cleaning · across Bengaluru"} title={"Come home to a spotless home."} text={"Regular, deep and move-out cleans by background-checked cleaners who bring everything they need. See the price before you book and pay after the clean."} photos={[p.hero, p.gallery[0], p.gallery[3]]} actions={<><L.Btn href="#contact">{"Book a clean"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Our cleans"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "Regular clean", text: "Dusting, mopping, bathrooms and kitchen surfaces, weekly or fortnightly.", meta: "From ₹899", photo: p.gallery[0] }, { title: "Deep clean", text: "Top-to-bottom cleaning with machines, from fans and grilles to grout.", meta: "From ₹2,499", photo: p.s.cleaning }, { title: "Kitchen deep clean", text: "Degreasing cabinets, chimney exterior and filter, tiles and appliances.", meta: "From ₹1,799", photo: p.gallery[3] }, { title: "Bathroom deep clean", text: "Descaling, grout scrubbing and sanitising every fixture.", meta: "From ₹599 per bathroom", photo: p.gallery[4] }, { title: "Move-in / move-out", text: "An empty-home clean, top to bottom, so you hand over or move in with confidence.", meta: "From ₹3,499", photo: p.about }]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft"><L.H2 sub={"Count bedrooms, the living room and the kitchen as rooms. Bathrooms are included. Prices include GST."}>{"Prices"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Regular clean", "₹899 + ₹250 per room", "From ₹899"], ["Deep clean", "₹2,499 + ₹650 per room", "From ₹2,499"], ["Move-in / move-out clean", "₹3,499 + ₹800 per room", "From ₹3,499"], ["Inside fridge", "Add-on", "₹349"], ["Inside oven", "Add-on", "₹399"], ["Balcony", "Add-on", "₹299"], ["Sofa shampoo", "3-seater, add-on", "₹899"]]} /></div><div className="mt-14"><L.H2>{"What a deep clean covers"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Room"}</th><th scope="col" className="px-4 py-3 font-semibold">{"What we do"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Kitchen"}</th><td className="px-4 py-3 opacity-80">{"Degrease hob and chimney filter, inside microwave, cabinet fronts and tiles"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Bathrooms"}</th><td className="px-4 py-3 opacity-80">{"Descale taps and showers, scrub grout and floor, disinfect toilet and basin"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Living & bedrooms"}</th><td className="px-4 py-3 opacity-80">{"Dust fans, lights and ledges, vacuum sofa and mattress, mop floors"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Throughout"}</th><td className="px-4 py-3 opacity-80">{"Switchboards, doors, window grilles and skirting wiped"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="why" tone="white"><L.Split photo={p.gallery[1]}><L.H2>{"Why people stay with us"}</L.H2><div className="mt-6"><L.Ticks items={["Every cleaner is police-verified and trained in-house for three weeks", "Plant-based products that are safe around children and pets", "We bring machines, cloths and all supplies", "A 30-minute arrival window", "Not happy? We come back within 24 hours, free"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our customers"}</L.H2><div className="mt-10"><L.Reviews items={[["Two people, four hours, and our 3BHK looked new before Diwali.", "Pallavi, Whitefield"], ["They moved every piece of furniture. Found my missing earring under the bed!", "Sameer, Indiranagar"], ["Booked at 9, cleaners arrived by 11. Fair price, no add-on surprises.", "Leela, HSR Layout"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["When do I pay?", "After the clean, by UPI, card or cash. Nothing is charged when you book."], ["How is the price worked out?", "Each type of clean has a base price plus a price per room. Bathrooms are included."], ["Do I need to provide cleaning supplies?", "No. Our team brings eco-friendly products, machines and microfibre cloths."], ["Do I need to be home?", "Only to let the team in and do a walk-through at the end. Many customers leave a key with security."]]} /></div></L.Section>
      <L.Contact title={"Book a clean"} sub={"We'll confirm by SMS and send your cleaner's name and photo the evening before."} fields={[...nameFields, {"name": "clean", "label": "Type of clean", "type": "select", "half": true, "options": ["Regular clean", "Deep clean", "Kitchen deep clean", "Bathroom deep clean", "Move-in / move-out"]}, {"name": "rooms", "label": "Rooms", "type": "select", "half": true, "options": ["1 BHK", "2 BHK", "3 BHK", "4 BHK or villa"]}]} submit={"Confirm booking"} success={"Booked. We'll SMS your cleaner's name and photo the evening before."} />
    </L.Root>
  );
}
