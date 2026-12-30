import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* The Saffron Table — a twenty-seat tasting-menu dining room in Khotachiwadi. Realistic one-page site: the six courses,
   prices and pairings, how booking works, gift seats and a seat-request form. Cormorant + Josefin Sans, wine red. */

const p = getPhotos("restaurant-07");
const L = realLanding({
  name: "The Saffron Table",
  sub: "Tasting menu · Girgaon, Mumbai",
  links: [{ label: "Menu", href: "#menu" }, { label: "Prices", href: "#prices" }, { label: "Booking", href: "#booking" }, { label: "FAQ", href: "#faq" }],
  cta: "Request seats",
  head: "font-cormorant font-semibold",
  body: "font-josefin",
  colors: { ac: "#6d2335", acDark: "#561b2a", ink: "#1e1a1c", bg: "#fffdfa", soft: "#f5eeea", dark: "#1e1a1c" },
  radius: "2px",
  button: "2px",
  phone: "+91 22 2385 7140",
  whatsapp: true,
  address: "Khotachiwadi, Girgaon, Mumbai 400004",
  hours: [["Wed – Sun", "One sitting, 8 pm"], ["Duration", "About 2½ hours"], ["Bookings", "Open on the 1st"]],
  email: "table@saffrontable.in",
  legal: "The Saffron Table",
  header: "dark",
});

export default function Restaurant07() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Khotachiwadi, Girgaon"
        title="One table. Six courses. Twenty guests."
        text="A tasting menu that travels across India, one region per course, served at a single sitting at 8 pm, Wednesday to Sunday. ₹7,500 per guest."
        photos={[p.about]}
        actions={<><L.Btn href="#contact">Request seats</L.Btn><L.Btn href="#menu" kind="outline">See the menu</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="menu" tone="white">
        <L.H2 sub="The winter menu.">Six courses</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["I. Kashmiri saffron", "Saffron consommé, morel, toasted walnut", "8:00"], ["II. Coastal", "Kokum-cured kingfish, coconut, curry leaf ash", "8:25"], ["III. Garden", "Heirloom carrot, smoked yoghurt, nigella", "8:50"], ["IV. Clay", "Duck, black lime, jamun glaze, kohlrabi", "9:15"], ["V. Monsoon", "Rice kheer, jaggery foam, sea salt", "9:50"], ["VI. Mignardise", "Saffron pâte de fruit, cardamom truffle", "10:15"]]} note="A vegetarian menu is available with 48 hours' notice." /></div>
      </L.Section>
      <L.Section id="prices" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Prices</L.H2><div className="mt-6"><L.PriceList items={[["Tasting menu", "Per guest", "₹7,500"], ["Vegetarian menu", "Per guest, 48 hours' notice", "₹7,500"], ["Wine pairing", "Six pours", "₹4,200"], ["Temperance pairing", "Six drinks, no alcohol", "₹2,400"]]} /></div></div>
          <div><L.H2>Gift a seat</L.H2><div className="mt-6"><L.PriceList items={[["One seat", undefined, "₹7,500"], ["With wine pairing", undefined, "₹11,700"], ["With temperance pairing", undefined, "₹9,900"]]} note="Valid for 12 months." /></div></div>
        </div>
      </L.Section>
      <L.Section id="booking" tone="white">
        <L.H2>How booking works</L.H2>
        <div className="mt-8"><L.Ticks cols items={["Bookings open on the 1st for the following month", "We email a payment link when we confirm", "Refundable up to 72 hours before", "Transferable to a friend at any time", "Arrive by 7:50 pm; we start at 8 pm sharp", "Guests aged 12 and over, smart casual"]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.Split photo={p.gallery[1]} flip>
          <L.H2>Our producers</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Saffron hand-picked in Pampore, Gandhakasala rice from a Wayanad co-operative, goat cheese from a two-person dairy in the Kodaikanal hills, and sea salt raked at Marakkanam.</p>
        </L.Split>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do you cater for dietary needs?", "Vegetarian, pescatarian, gluten-free and nut allergies, with notice when booking."], ["Can I cancel?", "Refundable up to 72 hours before your date, or transferable to a friend."], ["How long is dinner?", "About two and a half hours."], ["Is there a non-alcoholic pairing?", "Yes, the temperance pairing, ₹2,400."]]} /></div>
      </L.Section>
      <L.Contact
        title="Request seats"
        sub="Send your preferred date and we'll email you to confirm."
        fields={[...nameFields, { name: "guests", label: "Guests", type: "number", half: true }, { name: "date", label: "Date (Wed – Sun)", type: "date", half: true }]}
        submit="Request seats"
        success="Thank you. We'll email you to confirm."
      />
    </L.Root>
  );
}
