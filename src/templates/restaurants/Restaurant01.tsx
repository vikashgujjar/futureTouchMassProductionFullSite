import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Ember & Oak — a wood-fire restaurant on Chapel Road, Bandra. Realistic one-page site: tonight's menu with prices,
   the counter and bar, private dining, the chef and a table booking form. Fraunces + Figtree, oak brown. */

const p = getPhotos("restaurant-01");
const L = realLanding({
  name: "Ember & Oak",
  sub: "Wood-fire kitchen · Bandra",
  links: [{ label: "Menu", href: "#menu" }, { label: "Dining", href: "#dining" }, { label: "Chef", href: "#chef" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a table",
  head: "font-fraunces font-semibold",
  body: "font-figtree",
  colors: { ac: "#7a4b2a", acDark: "#5f3a20", ink: "#1f1a16", bg: "#ffffff", soft: "#f5efe7", dark: "#1f1a16" },
  radius: "8px",
  button: "6px",
  phone: "+91 22 2640 1122",
  whatsapp: true,
  address: "22 Chapel Road, Bandra West, Mumbai 400050",
  hours: [["Tue – Sun", "7 pm – 12:30 am"], ["Last order", "11:30 pm"], ["Monday", "Closed"]],
  email: "table@emberandoak.in",
  legal: "Ember & Oak",
  header: "dark",
});

export default function Restaurant01() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Bandra West · dinner Tuesday to Sunday"
        title="A kitchen that cooks only on wood and charcoal."
        text="Small plates from the embers, dry-aged ribeye and whole seabass over oak, and desserts that meet the fire last. The menu changes with the market."
        photos={[p.hero, p.gallery[1], p.s.interior]}
        actions={<><L.Btn href="#contact">Book a table</L.Btn><L.Btn href="#menu" kind="outline">See the menu</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="menu" tone="white">
        <L.H2 sub="Prices in ₹, GST extra. About half the small plates are vegetarian.">Tonight&apos;s menu</L.H2>
        <div className="mt-8 grid gap-12 md:grid-cols-3">
          <L.PriceList title="From the embers" items={[["Coal-roasted beetroot", "whipped feta, burnt honey", "₹540"], ["Oak-smoked burrata", "charred peach, basil oil", "₹690"], ["Ember-baked sourdough", "cultured butter", "₹260"]]} />
          <L.PriceList title="Over the oak" items={[["Dry-aged ribeye 350 g", "bone-marrow jus", "₹2,450"], ["Whole grilled seabass", "salsa verde", "₹1,680"], ["Smoked lamb shoulder", "pomegranate, flatbread", "₹1,890"]]} />
          <L.PriceList title="To finish" items={[["Fire-toasted marshmallow tart", undefined, "₹480"], ["Smoked chocolate", "sea salt, crème fraîche", "₹520"]]} />
        </div>
      </L.Section>
      <L.Section id="dining" tone="soft">
        <L.H2>Ways to eat with us</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "The hearth counter", text: "Eight stools facing the fire. Released at 4 pm daily, up to two per booking.", photo: p.s.chef },
          { title: "The smoke bar", text: "Six seats, walk-ins only. Try the smoked old fashioned.", photo: p.s.drinks },
          { title: "Private dining", text: "20 to 48 guests. Set menus from ₹3,500 per guest.", photo: p.cta },
        ]} /></div>
      </L.Section>
      <L.Section id="chef" tone="white">
        <L.Split photo={p.tall}>
          <L.H2>Aditya Rane, chef</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Aditya keeps three woods going every night: oak for the 14-hour lamb shoulder, mango wood for fish and vegetables, and coconut husk for flatbreads and charred greens.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>What guests say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Sit at the counter and watch the fire. It's dinner and theatre.", "Dev, Mumbai"], ["Proper wood-fire cooking, no shortcuts. The bread alone is worth the trip.", "Ankur, Mumbai"], ["The lamb shoulder fed three of us and we still took some home.", "Sneha, Pune"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need to book?", "For tables, yes, especially Thursday to Saturday. The bar is walk-in."], ["Do groups need an advance?", "Groups of 7 or more take ₹2,000 per guest, adjusted against the bill."], ["Is there a service charge?", "No. Tipping is up to you and goes to the team."], ["Is there a dress code?", "No. Expect to smell faintly of woodsmoke afterwards."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a table"
        sub="We'll confirm on WhatsApp and hold your table for 15 minutes."
        fields={[...nameFields, { name: "guests", label: "Guests", type: "number", half: true }, { name: "date", label: "Date", type: "date", half: true }]}
        submit="Request a table"
        success="Thank you. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
