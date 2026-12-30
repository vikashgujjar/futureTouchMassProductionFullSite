import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Smoke Street BBQ — a barbecue food truck on a weekly route around Hyderabad. Realistic one-page site: the route,
   combo prices, sauces, catering and office orders, and a pre-order form. Space Grotesk, black with a mustard accent. */

const p = getPhotos("restaurant-09");
const L = realLanding({
  name: "Smoke Street BBQ",
  sub: "BBQ food truck · Hyderabad",
  links: [{ label: "Route", href: "#route" }, { label: "Combos", href: "#combos" }, { label: "Catering", href: "#catering" }, { label: "FAQ", href: "#faq" }],
  cta: "Pre-order",
  head: "font-space-grotesk font-bold",
  body: "font-space-grotesk",
  colors: { ac: "#e8a500", acDark: "#c48b00", ink: "#141414", bg: "#ffffff", soft: "#f6f3ea", dark: "#141414", onAc: "#141414" },
  radius: "6px",
  button: "6px",
  phone: "+91 40 4900 1234",
  whatsapp: true,
  address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
  hours: [["Mon – Wed", "Jubilee Hills · 6 – 11 pm"], ["Thu – Fri", "HITEC City · 12 – 3, 7 – 11 pm"], ["Sat – Sun", "Gachibowli · 1 pm – midnight"]],
  email: "pit@smokestreet.in",
  legal: "Smoke Street BBQ",
  header: "dark",
});

export default function Restaurant09() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="BBQ food truck · Hyderabad"
        title="Brisket, ribs and burgers, from a truck near you."
        text="Brisket smoked for about 14 hours over hickory and tamarind wood, ribs, pulled pork, smash burgers and wings. Same route every week, so you always know where to find us."
        photos={[p.hero, p.gallery[0], p.gallery[1]]}
        actions={<><L.Btn href="#route">Where&apos;s the truck?</L.Btn><L.Btn href={L.tel} kind="outline">Call to pre-order</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="route" tone="white">
        <L.H2>This week&apos;s route</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Mon – Wed", "Jubilee Hills, Road No. 36", "6 – 11 pm"], ["Thu – Fri", "HITEC City, Madhapur main road", "12 – 3 pm, 7 – 11 pm"], ["Sat – Sun", "Gachibowli Stadium, gate 2", "1 pm – midnight"]]} note="Pre-order by phone and pick up at the hatch." /></div>
      </L.Section>
      <L.Section id="combos" tone="soft">
        <L.H2 sub="All day, every day. Prices include GST.">Combo deals</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "The Pitmaster", text: "Brisket, ribs, pulled pork, two sides.", price: "₹899", meta: "₹1,140 separately", photo: p.gallery[3] },
          { title: "Burger Bros", text: "Two smash burgers, fries, slaw.", price: "₹649", meta: "₹820 separately", photo: p.tall },
          { title: "Rib Riot", text: "A full rack, wings, cornbread.", price: "₹1,099", meta: "₹1,350 separately", photo: p.gallery[0] },
        ]} /></div>
      </L.Section>
      <L.Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>House sauces</L.H2><div className="mt-6"><L.PriceList items={[["Sweet heat", "Jaggery, tamarind, Kashmiri chilli", ""], ["Smoke bomb", "Chipotle, cumin, burnt onion", ""], ["Ghost town", "Bhut jolokia, charred lime", ""], ["Mustard gold", "Kasundi, wildflower honey", ""]]} /></div></div>
          <div><L.H2>The 2 kg challenge</L.H2><p className="mt-5 text-lg leading-relaxed opacity-80">Brisket, ribs, pulled pork, wings and fries. Finish it in 30 minutes and it&apos;s free, plus a spot on the wall of fame. Don&apos;t, and it&apos;s ₹2,499.</p></div>
        </div>
      </L.Section>
      <L.Section id="catering" tone="soft">
        <L.Split photo={p.gallery[2]}>
          <L.H2>Truck catering and office orders</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">We bring the truck and a serving crew to office parties, sangeets and society events for 40 to 400 guests, with a 30% advance to hold your date. Office trays from 15 people, ordered by 6 pm the day before.</p>
        </L.Split>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do you have vegetarian food?", "A smoked jackfruit burger, mac & cheese, slaw, pickles, cornbread and fries."], ["Do you serve pork?", "Yes: ribs, pulled pork and hot links. Brisket, burgers and wings are pork-free."], ["Can I order ahead?", "Yes, call us or use the form and pick up at the hatch."], ["How much is the catering advance?", "30% to hold your date, adjusted against the final bill."]]} /></div>
      </L.Section>
      <L.Contact
        title="Pre-order or book catering"
        sub="Pre-orders are paid at pickup. For catering, tell us the date and headcount."
        fields={[...nameFields, { name: "type", label: "I need", type: "select", options: ["Pre-order for pickup", "Truck catering", "Office order"], half: true }, { name: "date", label: "Date", type: "date", half: true }]}
        submit="Send"
        success="Thanks. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
