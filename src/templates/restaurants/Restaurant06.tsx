import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Green Bowl Kitchen — a healthy bowls kitchen with three outlets in Pune West. Realistic one-page site: bowls with
   calories and prices, meal plans, office packs, delivery and an order form. Bricolage Grotesque + DM Sans, orange. */

const p = getPhotos("restaurant-06");
const L = realLanding({
  name: "Green Bowl Kitchen",
  sub: "Healthy bowls · Pune West",
  links: [{ label: "Bowls", href: "#bowls" }, { label: "Meal plans", href: "#plans" }, { label: "Offices", href: "#offices" }, { label: "FAQ", href: "#faq" }],
  cta: "Order now",
  head: "font-bricolage font-bold",
  body: "font-dm-sans",
  colors: { ac: "#c2410c", acDark: "#9a3412", ink: "#1f2421", bg: "#ffffff", soft: "#fdf3ea", dark: "#1f2421" },
  radius: "18px",
  button: "999px",
  phone: "+91 20 6700 4412",
  whatsapp: true,
  address: "Baner Road, Baner, Pune 411045",
  hours: [["Every day", "11 am – 10 pm"], ["Kitchens", "Baner · Aundh · Hinjewadi"], ["Plan swaps", "Till 9 pm the night before"]],
  email: "hello@greenbowl.in",
  legal: "Green Bowl Kitchen",
});

export default function Restaurant06() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Baner · Aundh · Hinjewadi"
        title="Fresh bowls with the calories on the label."
        text="Build your own or pick a signature bowl, with calories and protein for every item. Delivered within 6 km in about 25 minutes, in compostable bowls."
        photos={[p.hero, p.gallery[1], p.gallery[5]]}
        actions={<><L.Btn href="#contact">Order now</L.Btn><L.Btn href="#plans" kind="outline">Meal plans</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="bowls" tone="white">
        <L.H2 sub="Build your own from ₹249. Prices include GST.">Signature bowls</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[
          { title: "Poke Power", text: "540 kcal", price: "₹449", photo: p.gallery[1] },
          { title: "Garden Glow", text: "380 kcal", price: "₹369", photo: p.gallery[0] },
          { title: "Harvest Grain", text: "610 kcal", price: "₹429", photo: p.gallery[3] },
          { title: "Berry Recovery", text: "290 kcal smoothie", price: "₹249", photo: p.gallery[5] },
        ]} /></div>
      </L.Section>
      <L.Section id="plans" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Weekly meal plans</L.H2><div className="mt-6"><L.PriceList items={[["5 bowls a week", "Weekday lunches, delivered by noon", "₹1,995"], ["10 bowls a week", "Weekday lunch and dinner", "₹3,690"]]} note="Paid weekly. Pause or skip any week before Sunday 9 pm." /></div></div>
          <div><L.H2>Add a protein</L.H2><div className="mt-6"><L.PriceList items={[["Grilled paneer", "260 kcal · 18 g protein", "+₹80"], ["Tandoori chicken", "220 kcal · 31 g protein", "+₹110"], ["Chilli tofu", "180 kcal · 16 g protein", "+₹70"], ["Chickpea falafel", "240 kcal · 10 g protein", "+₹60"]]} /></div></div>
        </div>
      </L.Section>
      <L.Section id="offices" tone="white">
        <L.Split photo={p.about}>
          <L.H2>Office packs</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Fifteen bowls or more for your team at ₹169 a bowl, labelled by name and billed on one GST invoice.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From customers</L.H2>
        <div className="mt-10"><L.Reviews items={[["The meal plan saved my weekday lunches. Swapping bowls the night before is so easy.", "Aditi, Baner"], ["Finally a salad place where the calories are actually listed.", "Rohan, Hinjewadi"], ["Our team orders the office pack every Friday.", "Neha, Aundh"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Where do you deliver?", "Within 6 km of our Baner, Aundh and Hinjewadi kitchens."], ["Is there a delivery charge?", "Free above ₹399; ₹40 below that."], ["Are your bowls gluten-free?", "Most are. Every item lists its allergens."], ["Can I pause my plan?", "Yes, any week, before Sunday 9 pm."]]} /></div>
      </L.Section>
      <L.Contact
        title="Order or start a plan"
        sub="Tell us what you'd like and your nearest kitchen."
        fields={[...nameFields, { name: "order", label: "I'd like", type: "select", options: ["A one-off order", "5 bowls a week", "10 bowls a week", "Office pack"], half: true }, { name: "kitchen", label: "Kitchen", type: "select", options: ["Baner", "Aundh", "Hinjewadi"], half: true }]}
        submit="Send"
        success="Thanks. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
