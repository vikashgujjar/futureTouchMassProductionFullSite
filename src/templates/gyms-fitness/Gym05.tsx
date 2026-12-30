import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Knockout Boxing Club — a boxing gym on Hill Road, Bandra, coaching since 1994. Realistic one-page site: classes,
   prices, the coaches, gym rules and a free-class form. Oswald + Archivo, charcoal and gold. */

const p = getPhotos("gym-05");
const L = realLanding({
  name: "Knockout Boxing Club",
  sub: "Bandra West · since 1994",
  links: [{ label: "Classes", href: "#classes" }, { label: "Prices", href: "#prices" }, { label: "Coaches", href: "#coaches" }, { label: "FAQ", href: "#faq" }],
  cta: "Free class",
  head: "font-oswald font-semibold uppercase",
  body: "font-archivo",
  colors: { ac: "#d4a017", acDark: "#b38712", ink: "#161616", bg: "#ffffff", soft: "#f3f1ec", dark: "#161616", onAc: "#161616" },
  radius: "4px",
  button: "4px",
  phone: "+91 22 2640 1994",
  whatsapp: true,
  address: "Behind St. Andrew's Church, Hill Road, Bandra West, Mumbai 400050",
  hours: [["Mon – Sat", "6 am – 9:30 pm"], ["Open gym", "10 am – 5 pm"], ["Sunday", "Closed"]],
  email: "corner@knockoutboxing.in",
  legal: "Knockout Boxing Club",
  header: "dark",
});

const classes = [
  { title: "Boxing 101", text: "Six weeks, twelve classes, for absolute beginners. Nobody gets hit.", price: "₹6,000 · 6 weeks", photo: p.gallery[2] },
  { title: "Fight Fit", text: "Three-minute rounds of skipping, bags, pads and conditioning. No contact.", price: "₹4,500 / month", photo: p.gallery[3] },
  { title: "Women's boxing", text: "Women-only classes with Coach Fatima, Mon, Wed and Fri at 7 pm.", price: "₹4,500 / month", photo: p.gallery[0] },
  { title: "Amateur squad", text: "Controlled sparring and bout prep, by invitation after a trial.", price: "₹7,500 / month", photo: p.gallery[1] },
  { title: "1:1 pad work", text: "Forty-five minutes on the pads with a coach, at your pace.", price: "₹1,200 / session", photo: p.gallery[5] },
  { title: "Open gym", text: "Bags, skipping and weights between classes, 10 am to 5 pm.", price: "Included", photo: p.s.strength },
];

export default function Gym05() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Boxing gym · Bandra West, Mumbai"
        title="Learn to box. Get fit doing it."
        text="Beginners' courses, no-contact fitness boxing, women-only classes and an amateur squad, coached on Hill Road since 1994. Your first class is free."
        photos={[p.hero, p.gallery[4], p.tall]}
        actions={<><L.Btn href="#contact">Book a free class</L.Btn><L.Btn href={L.wa} kind="outline">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="classes" tone="white">
        <L.H2 sub="Nobody gets hit unless they choose to spar.">Classes</L.H2>
        <div className="mt-10"><L.Cards items={classes} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Membership</L.H2><div className="mt-6"><L.PriceList items={[["Day pass", "Any class or open gym, gloves provided", "₹500"], ["Monthly", "Unlimited classes, open gym, women's programme", "₹4,500"], ["Fight team", "Everything in Monthly, sparring and pad work", "₹7,500"]]} note="Freeze for up to 30 days a year for travel or injury." /></div></div>
          <div><L.H2>Gym rules</L.H2><div className="mt-6"><L.Ticks items={["Respect the coach, respect your partner", "Wraps on before you touch a bag", "No ego in sparring, ever", "Mouthguard in the ring, no exceptions", "Wipe the gloves, wipe the mat"]} /></div></div>
        </div>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.about}>
          <L.H2>Thirty years on Hill Road</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Joseph D&apos;Souza started coaching in Bandra in 1994 with two bags and a borrowed ring. The idea hasn&apos;t changed: teach the basics properly, keep sparring safe and make everyone welcome, from teenagers to members in their sixties.</p>
        </L.Split>
      </L.Section>
      <L.Section id="coaches" tone="soft">
        <L.H2>Coaches</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Rahul Shetty", role: "Head coach · squad and adult classes", photo: p.team[0] }, { name: "Fatima Khan", role: "Head of women's boxing", photo: p.gallery[0] }, { name: "Joseph D'Souza", role: "Founder", photo: p.team[1] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From members</L.H2>
        <div className="mt-10"><L.Reviews items={[["Boxing 101 took me from never having thrown a punch to clean combinations in six weeks.", "Kunal, 32"], ["Fatima's classes gave me fitness and confidence. Sparring is optional and always safe.", "Sana, 27"], ["The hardest hour of cardio I've ever done, and the friendliest gym.", "Michael, 45"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need any experience?", "No. Start with Boxing 101 or any Fight Fit class. Your first class is free."], ["What do I need to bring?", "Gym clothes, trainers and water. Gloves and wraps are provided for your first sessions."], ["Will I get hit?", "Not unless you choose to spar."], ["Do you have showers?", "Yes, and lockers. Bring a padlock."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book your free class"
        sub="Pick a class and we'll confirm on WhatsApp."
        fields={[...nameFields, { name: "class", label: "Class", type: "select", options: classes.map((c) => c.title), half: true }, { name: "exp", label: "Boxing experience", type: "select", options: ["None", "Some", "I've competed"], half: true }]}
        submit="Book my free class"
        success="Done. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
