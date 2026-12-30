import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Ascend Box — a functional-fitness box in Koramangala. Realistic one-page site: how to start, class times,
   memberships, coaches and a free-intro form. Archivo, white with an orange-red accent. */

const p = getPhotos("gym-07");
const L = realLanding({
  name: "Ascend Box",
  sub: "Functional fitness · Koramangala",
  links: [{ label: "Start here", href: "#start" }, { label: "Times", href: "#times" }, { label: "Prices", href: "#prices" }, { label: "Coaches", href: "#coaches" }],
  cta: "Free intro",
  head: "font-archivo font-extrabold",
  body: "font-archivo",
  colors: { ac: "#d9481f", acDark: "#b53a17", ink: "#1b1d21", bg: "#ffffff", soft: "#f4f3f1", dark: "#1b1d21" },
  radius: "6px",
  button: "6px",
  phone: "+91 80 4126 5530",
  whatsapp: true,
  address: "80 Feet Road, 4th Block, Koramangala, Bengaluru 560034",
  hours: [["Mon – Fri", "6 am – 9 pm"], ["Saturday", "8 am – 12 noon"], ["Sunday", "9 – 10:30 am"]],
  email: "coach@ascendbox.in",
  legal: "Ascend Box Fitness",
});

export default function Gym07() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Group strength & conditioning · Koramangala"
        title="Coached workouts for real people."
        text="One-hour classes with a coach watching every rep: lifting, gymnastics and conditioning, scaled to wherever you are today. Start with a free intro session."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Book a free intro</L.Btn><L.Btn href="#times" kind="light">Class times</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="start" tone="white">
        <L.H2 sub="Nobody goes straight into a full class.">How to start</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[
          { title: "1. Free intro", text: "A 30-minute chat and easy workout with a coach to see where you're at.", photo: p.gallery[1] },
          { title: "2. On-ramp", text: "Eight small-group sessions to learn the main lifts and movements safely. ₹6,000.", photo: p.s.hiit },
          { title: "3. Classes", text: "Join any group class, with every workout scaled to your level.", photo: p.gallery[0] },
        ]} /></div>
      </L.Section>
      <L.Section id="times" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Class times</L.H2><div className="mt-6"><L.PriceList items={[["Mon – Fri", "Group classes", "6, 7, 8 am · 6, 7, 8 pm"], ["Saturday", "Partner workout · open gym", "8 am · 10 am"], ["Sunday", "Community workout, all levels", "9 am"]]} note="Teen classes run twice a week after school." /></div></div>
          <div><L.H2>A typical class</L.H2><div className="mt-6"><L.Ticks items={["10 minutes: warm-up and mobility", "20 minutes: strength or a skill, like squats or pull-ups", "15 minutes: the workout of the day, scaled for you", "5 minutes: cool-down and stretching"]} /></div></div>
        </div>
      </L.Section>
      <L.Section id="prices" tone="white">
        <L.H2 sub="Monthly, paid in advance. Join after the On-ramp and your first month is ₹1,000 less.">Memberships</L.H2>
        <div className="mt-8 max-w-3xl"><L.PriceList items={[["Drop-in", "One class, for visitors who already train", "₹800"], ["3 classes a week", "Any 12 classes a month", "₹5,500 / month"], ["Unlimited", "Every class and open gym", "₹7,500 / month"], ["Teens", "Two classes a week, ages 13–17", "₹3,500 / month"], ["On-ramp", "Eight sessions before your first class", "₹6,000"]]} /></div>
      </L.Section>
      <L.Section id="coaches" tone="soft">
        <L.H2>Coaches</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Nikhil Prasad", role: "Head coach · strength", photo: p.team[1] }, { name: "Tanvi Reddy", role: "Coach · gymnastics and teens", photo: p.team[2] }, { name: "Sameer Joshi", role: "Coach · mobility", photo: p.team[0] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From members</L.H2>
        <div className="mt-10"><L.Reviews items={[["I couldn't do a single push-up when I joined. The On-ramp made the classes far less scary.", "Megha, 34"], ["Coaches actually correct your form. My deadlift has never felt this safe.", "Arvind, 41"], ["The 6 am crew got me out of bed for a whole year.", "Rhea, 29"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need to be fit already?", "No. Every workout scales: lighter weights, fewer reps, simpler movements."], ["Can I skip the On-ramp?", "If you've trained at another box, a single assessment session can replace it."], ["How many times a week?", "Three is a great start. The 3 classes a week membership is ₹5,500 a month."], ["Do I need special shoes?", "No. Flat trainers are fine to start."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book your free intro"
        sub="Pick a time and a coach will confirm on WhatsApp."
        fields={[...nameFields, { name: "time", label: "Best time", type: "select", options: ["Morning", "Afternoon", "Evening"], half: true }, { name: "goal", label: "Main goal", type: "select", options: ["Get fitter", "Get stronger", "Lose weight", "Not sure yet"], half: true }]}
        submit="Book my intro"
        success="Thanks. A coach will confirm on WhatsApp."
      />
    </L.Root>
  );
}
