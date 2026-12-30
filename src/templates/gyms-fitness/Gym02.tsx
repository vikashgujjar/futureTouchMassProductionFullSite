import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Flow Yoga Loft — a small yoga studio in Indiranagar, Bengaluru. Realistic one-page site: classes, the weekly
   timetable, prices, teachers and a mat-booking form. Fraunces + Manrope, cream and dusty rose. */

const p = getPhotos("gym-02");
const L = realLanding({
  name: "Flow Yoga Loft",
  sub: "Yoga studio · Indiranagar",
  links: [{ label: "Classes", href: "#classes" }, { label: "Timetable", href: "#timetable" }, { label: "Prices", href: "#prices" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a class",
  head: "font-fraunces",
  body: "font-manrope",
  colors: { ac: "#a85b6e", acDark: "#8b4859", ink: "#2b2528", bg: "#fbf7f3", soft: "#f4eae6", dark: "#2b2528" },
  radius: "18px",
  button: "999px",
  phone: "+91 80 4112 7788",
  address: "3rd floor, 812 12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560008",
  hours: [["Weekdays", "6:30 am – 8:30 pm"], ["Saturday", "8 am – 11:30 am"], ["Sunday", "8:30 am – 10 am"]],
  email: "hello@flowyogaloft.in",
  legal: "Flow Yoga Loft",
});

const classes = [
  { title: "Hatha & Vinyasa", text: "Steady, breath-led movement for every level.", meta: "45–60 min · Meera & Kiara", photo: p.s.yoga },
  { title: "Ashtanga", text: "Led Primary Series on Tuesdays, Mysore style on Thursdays.", meta: "90 min · Kiara", photo: p.tall },
  { title: "Yin & Sound", text: "Long supported holds, finished with a sound bath.", meta: "75–90 min · Anaya", photo: p.gallery[3] },
  { title: "Pranayama & meditation", text: "Breathwork and a short guided sit, on Wednesday evenings.", meta: "45 min · Anaya", photo: p.gallery[1] },
  { title: "Prenatal yoga", text: "Gentle, supported yoga from 14 weeks, with your doctor's OK.", meta: "60 min · Meera", photo: p.gallery[2] },
  { title: "Beginners' Foundations", text: "Saturday mornings. The best place to start.", meta: "75 min · Meera", photo: p.gallery[0] },
];
const week: [string, string][] = [["Mon", "6:30 am Hatha · 8 am Yin · 6:30 pm Vinyasa"], ["Tue", "6:30 am Ashtanga · 12:30 pm Lunch Flow · 7 pm Restorative"], ["Wed", "6:30 am Hatha · 6:30 pm Pranayama · 7:30 pm Vinyasa"], ["Thu", "6:30 am Mysore · 8 am Prenatal · 7 pm Yin & Sound"], ["Fri", "6:30 am Vinyasa · 6 pm Slow Flow"], ["Sat", "8 am Community Flow · 10 am Beginners' Foundations"], ["Sun", "8:30 am Yin & Sound Bath"]];

export default function Gym02() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Yoga studio · Indiranagar, Bengaluru"
        title="A calm room for your practice, a few floors above 12th Main."
        text="Small yoga classes, never more than 14 mats. Mats, blocks, straps and bolsters are all provided; just bring yourself."
        photos={[p.hero, p.gallery[5], p.tall]}
        actions={<><L.Btn href="#contact">Book a class</L.Btn><L.Btn href="#timetable" kind="outline">See the timetable</L.Btn></>}
        tone="soft"
      />
      <L.Facts />
      <L.Section id="classes" tone="white">
        <L.H2 sub="Every class has options to soften or deepen each pose.">Classes</L.H2>
        <div className="mt-10"><L.Cards items={classes} /></div>
      </L.Section>
      <L.Section id="timetable" tone="soft">
        <L.H2 sub="Reserve your mat online or by phone.">Weekly timetable</L.H2>
        <dl className="mt-8 divide-y divide-black/10 rounded-[18px] bg-white px-6">{week.map(([d, x]) => <div key={d} className="grid gap-1 py-4 sm:grid-cols-[5rem_1fr]"><dt className="font-semibold">{d}</dt><dd className="opacity-80">{x}</dd></div>)}</dl>
      </L.Section>
      <L.Section id="prices" tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Prices</L.H2><div className="mt-6"><L.PriceList items={[["Drop-in", "One class, any class", "₹900"], ["10 classes", "Valid for 3 months", "₹7,500"], ["Unlimited", "Every class, billed monthly", "₹6,000 / month"]]} note="Cancel up to 4 hours before class without losing it from your pack." /></div></div>
          <div><L.H2>Your first class</L.H2><div className="mt-6"><L.Ticks items={["Arrive 10 minutes early to settle in", "Eat lightly two hours before", "Wear soft, close-fitting clothes", "Tell your teacher about any injuries"]} /></div></div>
        </div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Teachers</L.H2>
        <div className="mt-10"><L.Team round items={[{ name: "Meera Iyer", role: "Hatha · Prenatal", photo: p.team[0] }, { name: "Kiara Sethi", role: "Ashtanga · Vinyasa", photo: p.team[1] }, { name: "Anaya Rao", role: "Yin · Sound · Meditation", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From students</L.H2>
        <div className="mt-10"><L.Reviews items={[["Small classes mean Meera actually corrects my posture. My back has never felt better.", "Shreya, Indiranagar"], ["Yin & Sound on Thursday is the calmest hour of my week.", "Varun, Domlur"], ["I started with Beginners' Foundations and now practise four mornings a week.", "Aditi, HAL 2nd Stage"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["I've never done yoga. Where do I start?", "Saturday's Beginners' Foundations, or any Hatha Flow."], ["I'm not flexible. Is that a problem?", "Not at all. Flexibility is something yoga gives you, not something you need to start."], ["How many people are in a class?", "At most 14, so there's room to move."], ["Can I come during pregnancy?", "Join Prenatal yoga from 14 weeks, once your doctor says it's fine."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a class"
        sub="Tell us which class and when, and we'll confirm your mat."
        fields={[...nameFields, { name: "class", label: "Class", type: "select", options: classes.map((c) => c.title), half: true }, { name: "date", label: "Day", type: "date", half: true }, { name: "notes", label: "Injuries or anything we should know? (optional)", type: "textarea", rows: 3 }]}
        submit="Reserve my mat"
        success="Thank you. We'll confirm your mat shortly."
      />
    </L.Root>
  );
}
