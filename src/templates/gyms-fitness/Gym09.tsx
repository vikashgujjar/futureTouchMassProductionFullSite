import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Coach Arjun Rao — an independent online and in-person personal trainer in Chennai. Realistic one-page site: how
   coaching works, two plans, what's included, about the coach and an application form. Prata + Jakarta, blue. */

const p = getPhotos("gym-09");
const L = realLanding({
  name: "Coach Arjun Rao",
  sub: "Personal training · Chennai & online",
  links: [{ label: "How it works", href: "#how" }, { label: "Plans", href: "#plans" }, { label: "About", href: "#about" }, { label: "FAQ", href: "#faq" }],
  cta: "Apply",
  head: "font-prata",
  body: "font-jakarta",
  colors: { ac: "#1d4ed8", acDark: "#1e40af", ink: "#0f172a", bg: "#ffffff", soft: "#f1f5fb", dark: "#0f172a" },
  radius: "12px",
  button: "10px",
  phone: "+91 98410 52277",
  whatsapp: true,
  address: "2nd Avenue, Anna Nagar, Chennai 600040 (in-person sessions only)",
  hours: [["Check-ins", "Every Sunday, in the app"], ["Replies", "Within 24 hours, Mon – Sat"], ["In person", "Weekdays 6 – 10 am"]],
  email: "coach@arjunrao.fit",
  legal: "Arjun Rao Coaching",
});

export default function Gym09() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Personal trainer · Chennai and online"
        title="A training plan written for you, and a coach who checks in."
        text="Strength training, a simple food plan and a weekly check-in, online from anywhere or in person in Anna Nagar. I take a small number of clients so every message gets a real reply."
        photos={[p.team[0]]}
        actions={<><L.Btn href="#contact">Apply for coaching</L.Btn><L.Btn href={L.wa} kind="outline">WhatsApp me</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="how" tone="white">
        <L.H2 sub="Three months minimum, because that's how long real change takes.">How it works</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[
          { title: "1. Call", text: "A free 20-minute call about your goals, schedule, injuries and food habits.", photo: p.gallery[3] },
          { title: "2. Your plan", text: "A training plan for home or the gym, and food targets that fit how you eat.", photo: p.gallery[1] },
          { title: "3. Check-ins", text: "Log workouts in the app, send a check-in every Sunday, and we adjust together.", photo: p.gallery[4] },
        ]} /></div>
      </L.Section>
      <L.Section id="plans" tone="soft">
        <L.H2>Plans</L.H2>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <L.PriceList title="Online" items={[["Online coaching", "Plan, app, food targets, weekly check-in", "₹9,000 / month"]]} note="Billed monthly, minimum three months." />
          <L.PriceList title="Hybrid" items={[["Hybrid coaching", "Everything online plus two in-person sessions a week in Anna Nagar", "₹18,000 / month"]]} note="In-person sessions on weekday mornings, 6 – 10 am." />
        </div>
        <div className="mt-10"><L.Ticks cols items={["Training plan updated every four weeks", "Exercise videos for every movement", "Food targets, not a strict diet", "Form checks on the videos you send", "Replies within 24 hours, Monday to Saturday", "Cancel after three months with one month's notice"]} /></div>
      </L.Section>
      <L.Section id="about" tone="white">
        <L.Split photo={p.team[1]}>
          <L.H2>About me</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">I&apos;m Arjun. I&apos;ve coached for eight years, first in a gym in Anna Nagar and now independently. Most of my clients are busy people in their 30s and 40s who want to get stronger, lose some weight and keep it off, without living in the gym.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>From clients</L.H2>
        <div className="mt-10"><L.Reviews items={[["Arjun fitted training around my shifts. Eight months in, I'm stronger than I was at 25.", "Priya, 38"], ["The Sunday check-ins kept me honest. Simple food targets, no crash diets.", "Rohan, 44"], ["I train at home with dumbbells and the plan still works.", "Divya, 35"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need a gym?", "No. I can write your plan for a home with dumbbells, or for any gym."], ["Will I get a diet chart?", "You'll get daily food targets and simple meal ideas, built around what you already eat."], ["What results can I expect?", "That depends on your starting point and how consistent you are. Everyone's results are different."], ["Why three months minimum?", "It takes that long to build habits and see real progress."]]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.Split photo={p.tall} flip>
          <L.H2>Not sure yet?</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Book the free call anyway. If coaching isn&apos;t right for you, I&apos;ll tell you, and point you to something that is.</p>
        </L.Split>
      </L.Section>
      <L.Contact
        title="Apply for coaching"
        sub="Tell me a little about yourself and I'll reply within a day to set up a call."
        fields={[...nameFields, { name: "plan", label: "Plan", type: "select", options: ["Online", "Hybrid (Chennai)", "Not sure"], half: true }, { name: "goal", label: "Main goal", type: "select", options: ["Lose weight", "Get stronger", "Get back in shape", "Other"], half: true }, { name: "notes", label: "Anything I should know? (injuries, schedule)", type: "textarea", rows: 3 }]}
        submit="Send application"
        success="Thanks. I'll reply within a day."
      />
    </L.Root>
  );
}
