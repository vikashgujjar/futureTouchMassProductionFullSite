import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Coastal Catch — a seafood restaurant and sunset deck on Candolim Beach Road, Goa. Realistic one-page site: today's
   catch with prices, cooking styles, the deck, the bar and a table form. DM Serif Display + Rubik, sea teal. */

const p = getPhotos("restaurant-08");
const L = realLanding({
  name: "Coastal Catch",
  sub: "Seafood · Candolim, Goa",
  links: [{ label: "Today's catch", href: "#catch" }, { label: "The deck", href: "#deck" }, { label: "Bar", href: "#bar" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a table",
  head: "font-dm-serif",
  body: "font-rubik",
  colors: { ac: "#0e6f8a", acDark: "#0a5669", ink: "#14232b", bg: "#ffffff", soft: "#eef5f7", dark: "#14232b" },
  radius: "14px",
  button: "999px",
  phone: "+91 832 248 9900",
  whatsapp: true,
  address: "Candolim Beach Road, near Fort Aguada, Goa 403515",
  hours: [["Open daily", "12 noon – 11 pm"], ["Golden hour", "6 – 7 pm on the deck"], ["Live music", "Fri & Sat from 6 pm"]],
  email: "ahoy@coastalcatch.in",
  legal: "Coastal Catch",
});

export default function Restaurant08() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Candolim Beach Road, Goa"
        title="Fish off the boats by 6 am, on your plate by lunch."
        text="We buy from small boats at the jetty every morning and never freeze. Pick your fish, pick how it's cooked, and eat on the deck twenty steps from the water."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Book a table</L.Btn><L.Btn href={L.wa} kind="light">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="catch" tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2 sub="Priced by weight, for two. GST extra.">Today&apos;s catch</L.H2><div className="mt-6"><L.PriceList items={[["Pomfret (silver)", "Malvan · tawa fry or Goan curry", "₹1,350"], ["Tiger prawns", "Ratnagiri · butter garlic or koliwada", "₹1,180"], ["Lobster", "Vengurla · lime-chilli butter", "₹3,200"], ["Rock oysters", "Karwar · kokum mignonette", "₹180 each"], ["Kingfish (surmai)", "Malvan · rava fry", "₹980"], ["Mud crab", "Alibaug · pepper masala", "₹2,400"]]} note="When a fish sells out, it comes off the board." /></div></div>
          <div><L.H2>How would you like it?</L.H2><div className="mt-6"><L.PriceList items={[["Tawa fry", "Turmeric, chilli and rava, on a hot iron tawa", "Medium"], ["Recheado", "Red Goan paste of chilli, vinegar and garlic", "Very hot"], ["Goan curry", "Coconut, kokum and red chilli, with rice", "Hot"], ["Butter garlic", "Butter, garlic and green chilli, with pão", "Mild"]]} /></div></div>
        </div>
      </L.Section>
      <L.Section id="deck" tone="soft">
        <L.Split photo={p.about}>
          <L.H2>The sunset deck</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Forty seats on a teak deck, golden hour from 6 to 7 pm, and live music on Friday and Saturday evenings. Book early for sunset. For groups of up to 30, take the private deck with a set menu from ₹2,800 per guest.</p>
        </L.Split>
      </L.Section>
      <L.Section id="bar" tone="white">
        <L.H2>From the kitchen and the bar</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Oysters on ice", text: "Karwar rock oysters with kokum mignonette.", photo: p.gallery[3] },
          { title: "Whole grilled fish", text: "Recheado or with brown butter and lemon.", photo: p.tall },
          { title: "Feni sour", text: "Our signature, or a kokum cooler without alcohol.", photo: p.cta },
        ]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From guests</L.H2>
        <div className="mt-10"><L.Reviews items={[["We picked a pomfret from the board and had it recheado. Best meal of the trip.", "Karan, Delhi"], ["Sunset on the deck with a feni sour. Book ahead!", "Megan, Bengaluru"], ["They told us honestly which fish was best that day.", "Rahul, Pune"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need to book?", "For the deck at sunset, yes. Indoor tables are often free for walk-ins."], ["Are children welcome?", "Yes, till 9 pm."], ["Do you serve trawler fish?", "No, we buy from small boats at the jetty."], ["Can you cater for shellfish allergies?", "Tell us when booking. We can't rule out traces."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a table"
        sub="Tell us where you'd like to sit and we'll confirm on WhatsApp."
        fields={[...nameFields, { name: "where", label: "Seating", type: "select", options: ["Sunset deck", "Indoor", "Private deck"], half: true }, { name: "date", label: "Date", type: "date", half: true }]}
        submit="Request a table"
        success="Thank you. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
