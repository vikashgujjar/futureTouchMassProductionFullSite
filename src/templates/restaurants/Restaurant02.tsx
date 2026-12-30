import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Masala Darbar — a Mughlai restaurant in Connaught Place since 1987. Realistic one-page site: menu favourites with
   prices, the Sunday thali, private room and catering, the family and a reservation form. Playfair + Mulish, emerald. */

const p = getPhotos("restaurant-02");
const L = realLanding({
  name: "Masala Darbar",
  sub: "Mughlai · Connaught Place, since 1987",
  links: [{ label: "Menu", href: "#menu" }, { label: "Sunday thali", href: "#thali" }, { label: "Events", href: "#events" }, { label: "FAQ", href: "#faq" }],
  cta: "Reserve",
  head: "font-playfair font-semibold",
  body: "font-mulish",
  colors: { ac: "#1f5f4a", acDark: "#174a39", ink: "#1d1a16", bg: "#fffdf9", soft: "#f3efe4", dark: "#1d1a16" },
  radius: "8px",
  button: "8px",
  phone: "+91 11 2341 5566",
  whatsapp: true,
  address: "N-14 Connaught Place, New Delhi 110001",
  hours: [["Lunch", "12 – 3:30 pm"], ["Dinner", "7 – 11:30 pm"], ["Sunday thali", "12 – 4 pm"]],
  email: "darbar@masaladarbar.in",
  legal: "Masala Darbar",
});

export default function Restaurant02() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Connaught Place, New Delhi · since 1987"
        title="Galouti kebabs, dum biryani and an overnight dal."
        text="Mughlai cooking from three generations of khansamas, a charcoal tandoor from 4 pm and the family's murgh makhani recipe from 1987. All our meat is halal."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Reserve a table</L.Btn><L.Btn href={L.tel} kind="light">Call us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="menu" tone="white">
        <L.H2 sub="Prices in ₹, GST extra.">Favourites</L.H2>
        <div className="mt-8 grid gap-12 md:grid-cols-3">
          <L.PriceList title="Kebabs" items={[["Galouti kebab", "minced lamb, ulte tawe ka paratha", "₹695"], ["Paneer tikka Darbari", "saffron marinade", "₹545"], ["Dahi ke kebab", "hung curd, rose, mint", "₹495"]]} />
          <L.PriceList title="Mains" items={[["Nalli nihari", "eight-hour braise", "₹1,195"], ["Murgh makhani", "family recipe", "₹845"], ["Dal Darbar", "simmered overnight", "₹595"]]} />
          <L.PriceList title="Desserts" items={[["Shahi tukda", "saffron rabdi", "₹445"], ["Gulab-e-gulkand kulfi", "rose, betel, pistachio", "₹395"]]} />
        </div>
      </L.Section>
      <L.Section id="thali" tone="soft">
        <L.Split photo={p.gallery[3]}>
          <L.H2>The Nawabi thali, Sundays only</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Fourteen bowls with refills until you stop us, every Sunday from 12 to 4 pm. ₹1,850 per guest. Please reserve.</p>
        </L.Split>
      </L.Section>
      <L.Section id="events" tone="white">
        <L.H2>Private dining, weddings and catering</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "The Durbar room", text: "Up to 24 guests, with carving at the table.", price: "From ₹3,200 per guest", photo: p.about },
          { title: "Weddings & sangeets", text: "50 to 800 guests, with live tandoor and kebab counters.", price: "Tasting free for the couple", photo: p.gallery[1] },
          { title: "Corporate thali boxes", text: "Minimum 20 boxes, order by 6 pm the day before.", price: "From ₹450 per box", photo: p.gallery[4] },
        ]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>The family</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Ustad Rafiq Qureshi", role: "Head khansama, dum & kebabs", photo: p.s.chef }, { name: "Faisal Qureshi", role: "Third generation, runs the floor", photo: p.team[0] }]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need to reserve?", "For weekend dinners and the Sunday thali, yes. Weekday lunch is usually fine as a walk-in."], ["Is the food very spicy?", "Mughlai food is rich rather than hot. Tell your server and we'll adjust."], ["Is your meat halal?", "Yes, all our meat is halal."], ["How much advance for events?", "30%, adjusted against the final bill."]]} /></div>
      </L.Section>
      <L.Contact
        title="Reserve a table"
        sub="We'll confirm on WhatsApp. For events, tell us the date and headcount."
        fields={[...nameFields, { name: "guests", label: "Guests", type: "number", half: true }, { name: "date", label: "Date", type: "date", half: true }]}
        submit="Request a reservation"
        success="Shukriya. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
