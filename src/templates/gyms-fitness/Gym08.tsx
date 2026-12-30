import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Velocity Spin — an indoor cycling studio in Lower Parel. Realistic one-page site: ride types, weekly schedule,
   prices, instructors, first-ride tips and a free-ride form. Syne + Manrope, near-black with a lime accent. */

const p = getPhotos("gym-08");
const L = realLanding({
  name: "Velocity Spin",
  sub: "Indoor cycling · Lower Parel",
  links: [{ label: "Rides", href: "#rides" }, { label: "Theme Night", href: "#theme" }, { label: "Prices", href: "#prices" }, { label: "FAQ", href: "#faq" }],
  cta: "First ride free",
  head: "font-syne font-bold",
  body: "font-manrope",
  colors: { ac: "#a3e635", acDark: "#84cc16", ink: "#141414", bg: "#ffffff", soft: "#f2f4ef", dark: "#141414", onAc: "#141414" },
  radius: "10px",
  button: "999px",
  phone: "+91 22 4970 5252",
  whatsapp: true,
  address: "Senapati Bapat Marg, Lower Parel, Mumbai 400013",
  hours: [["Mon – Fri", "6:30 am – 9:30 pm"], ["Saturday", "7 am – 1 pm"], ["Sunday", "8 – 11 am"]],
  email: "ride@velocityspin.in",
  legal: "Velocity Spin Studio",
  header: "dark",
});

export default function Gym08() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Indoor cycling studio · Lower Parel, Mumbai"
        title="45 minutes, one bike, a great playlist."
        text="Rhythm rides, heavy climbs and power intervals in the dark, with an instructor at the front and shoes and towels ready for you. Your first ride is free."
        photos={[p.hero, p.gallery[1], p.gallery[3]]}
        actions={<><L.Btn href="#contact">Book a free ride</L.Btn><L.Btn href="#prices" kind="outline">See prices</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="rides" tone="white">
        <L.H2 sub="All rides suit beginners: you control the resistance.">Ride types</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[
          { title: "Rhythm 45", text: "Our signature ride: 45 minutes in the dark, riding to the beat.", meta: "Pop · house", photo: p.gallery[0] },
          { title: "Climb", text: "Long, heavy climbs to rock anthems. Slower, and many beginners find it easier.", meta: "Rock", photo: p.gallery[5] },
          { title: "Power Intervals", text: "Short, sharp intervals set from your own power numbers, shown on your bike.", meta: "Electronic", photo: p.about },
        ]} /></div>
      </L.Section>
      <L.Section id="theme" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Theme Night</L.H2><p className="mt-5 text-lg leading-relaxed opacity-80">Every Friday at 8 pm: one theme, one playlist and a lot of glow sticks. Bollywood night, 2000s night, techno night; Ishaan announces the theme on Monday. You can also book the whole room for a private Theme Night on Saturdays.</p></div>
          <div><L.H2>Your first ride</L.H2><div className="mt-6"><L.Ticks items={["Arrive 15 minutes early so we can fit your bike", "We lend clip-in shoes in every size, plus a towel and water", "We teach you the basic positions before you start", "A short, friendly 30-minute class with other first-timers"]} /></div></div>
        </div>
      </L.Section>
      <L.Section id="prices" tone="white">
        <L.H2>Prices</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["First ride", "For new riders, once", "Free"], ["Single ride", "Any ride", "₹950"], ["10 rides", "Valid 90 days", "₹8,000"], ["Unlimited", "Every ride for 30 days", "₹9,500"]]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Instructors</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Zubin Mistry", role: "Pop and house rides", photo: p.team[0] }, { name: "Ishaan Kapoor", role: "Bollywood and hip-hop rides", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From riders</L.H2>
        <div className="mt-10"><L.Reviews items={[["I came for the free ride and signed up the same evening. Best 45 minutes of my day.", "Pooja, 30"], ["The Power Intervals rides have made me a much stronger road cyclist.", "Karan, 38"], ["Theme Night on Fridays is the most fun I've had exercising.", "Simran, 26"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Is it hard?", "As hard as you make it: the resistance knob is yours."], ["Do I need cycling shoes?", "No. We lend clip-in shoes in every size."], ["Do I have to be on the leaderboard?", "No. Choose a nickname or turn it off on your bike screen."], ["Is the first ride really free?", "Yes, one free ride per new rider. Shoes, towel and water included."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book your free first ride"
        sub="Tell us which ride and we'll hold a bike for you."
        fields={[...nameFields, { name: "ride", label: "Ride", type: "select", options: ["First Ride", "Rhythm 45", "Climb", "Power Intervals", "Theme Night"], half: true }, { name: "date", label: "Date", type: "date", half: true }, { name: "shoe", label: "Shoe size (UK)", type: "number", half: true }]}
        submit="Hold my bike"
        success="Your bike is held. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
