import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Kōji Ramen Bar — a twelve-stool ramen counter in Kamala Mills. Realistic one-page site: the four bowls and toppings
   with prices, late nights, booking the counter and a stool booking form. Anton + DM Sans, indigo, dark header. */

const p = getPhotos("restaurant-04");
const L = realLanding({
  name: "Kōji Ramen Bar",
  sub: "Ramen counter · Lower Parel",
  links: [{ label: "Bowls", href: "#bowls" }, { label: "Late nights", href: "#late" }, { label: "Counter", href: "#counter" }, { label: "FAQ", href: "#faq" }],
  cta: "Book stools",
  head: "font-anton uppercase",
  body: "font-dm-sans",
  colors: { ac: "#2b3a67", acDark: "#1f2b4d", ink: "#16171b", bg: "#ffffff", soft: "#f1f2f6", dark: "#16171b" },
  radius: "4px",
  button: "4px",
  phone: "+91 22 4971 2233",
  whatsapp: true,
  address: "Kamala Mills, Lower Parel, Mumbai 400013",
  hours: [["Sun – Wed", "7 pm – midnight"], ["Thu – Sat", "7 pm – 2 am"], ["Stools held", "10 min past your slot"]],
  email: "slurp@kojiramen.in",
  legal: "Kōji Ramen Bar",
  header: "dark",
});

export default function Restaurant04() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Kamala Mills, Lower Parel"
        title="Ramen at the counter, till 2 am on weekends."
        text="Four bowls, an 18-hour tonkotsu broth and twelve stools around an open kitchen. Walk in, or book up to four stools."
        photos={[p.tall, p.gallery[3], p.gallery[0]]}
        actions={<><L.Btn href="#contact">Book stools</L.Btn><L.Btn href="#bowls" kind="outline">See the bowls</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="bowls" tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2 sub="Prices in ₹, GST extra.">The four bowls</L.H2><div className="mt-6"><L.PriceList items={[["Tonkotsu Kuro", "18-hour pork broth, black garlic oil, chashu, egg", "₹690"], ["Shoyu Classic", "Chicken & dashi, aged soy, menma, nori", "₹590"], ["Spicy Miso", "Red miso, chilli oil, minced pork, corn", "₹640"], ["Yasai Shio", "Kombu & shiitake, greens, tofu (vegetarian)", "₹540"]]} note="Noodles are wheat. The shio can be served with rice." /></div></div>
          <div><L.H2>Toppings & sides</L.H2><div className="mt-6"><L.PriceList items={[["Gyoza (6)", undefined, "₹340"], ["Chashu (2 slices)", undefined, "₹180"], ["Extra noodles", undefined, "₹110"], ["Ajitama egg", undefined, "₹90"], ["Black garlic oil", undefined, "₹60"]]} /></div></div>
        </div>
      </L.Section>
      <L.Section id="late" tone="soft">
        <L.Split photo={p.gallery[4]}>
          <L.H2>Late nights, Thursday to Saturday</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">The kitchen stays open till 2 am, with the last bowl at 1:30 am and vinyl at the counter. Walk-ins welcome.</p>
        </L.Split>
      </L.Section>
      <L.Section id="counter" tone="white">
        <L.H2>Book the whole counter</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Full counter", "Up to 12 guests, Sunday to Wednesday", "₹1,500 per guest"], ["Advance", "Adjusted against the bill", "₹12,000"]]} note="Bowls and gyoza for everyone. Good for birthdays and team nights." /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From the counter</L.H2>
        <div className="mt-10"><L.Reviews items={[["The tonkotsu is the real thing. Order the extra noodles.", "Kunal, Mumbai"], ["Perfect after a late show on a Friday.", "Tanya, Mumbai"], ["The vegetarian shio is genuinely good, not an afterthought.", "Rhea, Mumbai"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need to book?", "No, walk-ins are welcome. Booking holds your stools for ten minutes."], ["Is there a vegetarian broth?", "Yes, the yasai shio, made from kombu and shiitake."], ["Can you cook for allergies?", "Tell us when you book. Traces of pork, fish, soy, wheat and sesame are possible in every bowl."], ["Is there a service charge?", "No. Tips are shared with the kitchen."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book stools"
        sub="Up to four stools. We hold them for ten minutes past your slot."
        fields={[...nameFields, { name: "guests", label: "Stools", type: "select", options: ["1", "2", "3", "4"], half: true }, { name: "date", label: "Date", type: "date", half: true }]}
        submit="Book"
        success="Done. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
