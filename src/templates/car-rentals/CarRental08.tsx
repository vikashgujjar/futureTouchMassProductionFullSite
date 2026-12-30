import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Royal Wedding Cars — vintage wedding cars in Jaipur since 1998. Realistic one-page site:
   the collection, ceremony packages with prices, the wedding day by car, reviews, FAQ and a date-check form. Cormorant + Montserrat, gold. */

const p = getPhotos("car-rental-08");
const L = realLanding({
  name: "Royal Wedding Cars",
  sub: "Vintage wedding cars · Jaipur",
  links: [{ label: "Collection", href: "#collection" }, { label: "Packages", href: "#packages" }, { label: "Your day", href: "#day" }, { label: "FAQ", href: "#faq" }],
  cta: "Check your date",
  head: "font-cormorant font-semibold",
  body: "font-montserrat",
  colors: { ac: "#a07c3a", acDark: "#84652d", ink: "#231f1b", bg: "#ffffff", soft: "#f7f3ec", dark: "#231f1b" },
  radius: "8px",
  button: "4px",
  phone: "+91 141 237 8899",
  whatsapp: true,
  address: "C-Scheme, Jaipur, Rajasthan 302001",
  hours: [["Enquiries", "10 am – 7 pm daily"], ["Garage visits", "By appointment"], ["Wedding season", "November – February"]],
  email: "bookings@royalweddingcars.in",
  legal: "Royal Wedding Cars",
});

export default function CarRental08() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Est. 1998 · Jaipur"
        title="Your grand arrival, in a classic."
        text="Hand-restored vintage cars, a uniformed chauffeur, ribbons and fresh florals, from the baraat to the vidaai."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Check your date</L.Btn><L.Btn href="#packages" kind="light">See packages</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="collection" tone="white">
        <L.H2 center>The collection</L.H2>
        <div className="mt-10"><L.Cards cols={3} aspect="aspect-[4/5]" items={[
          { title: "1967 classic coupé", text: "Candy-apple red · seats 2. The couple's favourite for photographs.", photo: p.tall },
          { title: "1966 fastback", text: "White with blue stripes · seats 2. For the groom who wants a little drama.", photo: p.gallery[1] },
          { title: "Chrome-finned classic", text: "Ruby red · seats 4. Perfect for a sunset vidaai.", photo: p.gallery[5] },
        ]} /></div>
      </L.Section>
      <L.Section id="packages" tone="soft">
        <L.H2 sub="Prices include the chauffeur, fuel and décor in Jaipur.">Ceremony packages</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Shagun", text: "One vintage car for 4 hours · ribbon & rose décor · uniformed chauffeur", price: "₹35,000" },
          { title: "Maharaja", text: "Couple car + 2 family cars · full fresh-flower décor · champagne toast at vidaai · photographer stop", price: "₹85,000" },
          { title: "Rajwada", text: "Three-day convoy · mehendi, baraat & reception · custom décor · dedicated coordinator", price: "₹1,60,000" },
        ]} /></div>
      </L.Section>
      <L.Section id="day" tone="white">
        <L.Split photo={p.gallery[2]}>
          <L.H2>Your wedding day, by car</L.H2>
          <div className="mt-6"><L.Ticks items={["The car arrives at the bride's home, decorated with fresh flowers", "Baraat procession, with the chauffeur at walking pace", "Couple portraits with the car at your photographer's location", "The vidaai: a grand exit from the venue to your new home"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>With love, from our couples</L.H2>
        <div className="mt-10"><L.Reviews items={[["The vintage convertible was the talk of the wedding. Our chauffeur even helped with my lehenga.", "Ishita & Varun"], ["Flowers matched our mandap perfectly, and the car arrived 20 minutes early.", "Neha & Kabir"], ["They brought three cars to Udaipur on a covered truck. Not a scratch.", "Riya & Arjun"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Before you book</L.H2>
        <div className="mt-8"><L.Faq items={[["How far ahead should we book?", "Wedding season (November to February) books 6–9 months ahead. Off-season dates are often available within a month."], ["Do you travel outside Jaipur?", "Yes: Udaipur, Jodhpur and Delhi NCR on covered transporters. Transit is charged at cost."], ["Can the décor match our theme?", "Yes. Our florist works from your colour palette."], ["What if a car breaks down?", "A backup classic and a mechanic follow every convoy."]]} /></div>
      </L.Section>
      <L.Contact
        title="Is your date available?"
        sub="Tell us the date and the package. We'll check and call you within a day."
        fields={[...nameFields, { name: "package", label: "Package", type: "select", options: ["Shagun", "Maharaja", "Rajwada", "Not sure yet"], half: true }, { name: "date", label: "Wedding date", type: "date", half: true }]}
        submit="Send enquiry"
        success="Congratulations! We'll check your date and call you within a day."
      />
    </L.Root>
  );
}
