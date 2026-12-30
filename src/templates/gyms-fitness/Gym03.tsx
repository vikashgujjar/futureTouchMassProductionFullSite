import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Pulse HIIT Studio — a group HIIT studio in Cyber City, Gurugram. Realistic one-page site: classes, the week,
   packs, coaches and a free-class form. Bebas Neue + Outfit, white and orange. */

const p = getPhotos("gym-03");
const L = realLanding({
  name: "Pulse HIIT Studio",
  sub: "Group HIIT · Gurugram",
  links: [{ label: "Classes", href: "#classes" }, { label: "This week", href: "#week" }, { label: "Prices", href: "#prices" }, { label: "FAQ", href: "#faq" }],
  cta: "Free class",
  head: "font-bebas tracking-wide",
  body: "font-outfit",
  colors: { ac: "#f2600c", acDark: "#cc4f08", ink: "#121212", bg: "#ffffff", soft: "#f6f2ee", dark: "#121212" },
  radius: "8px",
  button: "6px",
  phone: "+91 97112 23344",
  whatsapp: true,
  address: "Level 2, Cyber City, DLF Phase 2, Gurugram 122002",
  hours: [["Weekdays", "6 am – 9:30 pm"], ["Saturday", "8 am – 1 pm"], ["Sunday", "Closed"]],
  email: "hello@pulsehiit.in",
  legal: "Pulse HIIT Studio",
  header: "dark",
});

const classes = [
  { title: "Inferno", text: "Treadmill sprints and floor intervals, back to back.", meta: "45 min · our hardest", photo: p.s.cardio },
  { title: "Tabata Tornado", text: "20 seconds on, 10 off, eight rounds at every station.", meta: "40 min", photo: p.s.hiit },
  { title: "Bootcamp", text: "Kettlebells, sleds and team challenges.", meta: "50 min", photo: p.s.boxing },
  { title: "Core Shred", text: "Abs, obliques and posture, short enough for lunch.", meta: "30 min", photo: p.s.strength },
  { title: "Low-Impact Burn", text: "No jumping, no sprinting, still a proper sweat.", meta: "45 min · joint-friendly", photo: p.s.yoga },
  { title: "Heart-rate zones", text: "Wear a strap and see your effort live on the wall screen.", meta: "Straps lent free", photo: p.about },
];

export default function Gym03() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Group HIIT · Cyber City, Gurugram"
        title="Under an hour. Every rep counts."
        text="High-intensity group classes from 30 to 50 minutes, up to 20 people, with easier options called out for every move. Your first class is free."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Book a free class</L.Btn><L.Btn href={L.wa} kind="ghost">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="classes" tone="white">
        <L.H2 sub="You set the intensity; the coach and the playlist do the rest.">Classes</L.H2>
        <div className="mt-10"><L.Cards items={classes} /></div>
      </L.Section>
      <L.Section id="week" tone="soft">
        <L.H2>This week</L.H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[["Mon", "Tabata Tornado", "6:30 am & 7 pm"], ["Tue", "Bootcamp", "7 am & 7:30 pm"], ["Wed", "Inferno", "6:30 am & 8 pm"], ["Thu", "Core Shred + Low-Impact", "7 am & 7 pm"], ["Fri", "Inferno", "6:30 am & 6:30 pm"], ["Sat", "Bootcamp party", "9 am & 11 am"]].map(([d, c, t]) => <li key={d} className="rounded-[8px] bg-white p-5"><p className="font-bebas text-2xl tracking-wide text-[#f2600c]">{d}</p><p className="font-semibold">{c}</p><p className="text-sm opacity-70">{t}</p></li>)}</ul>
      </L.Section>
      <L.Section id="prices" tone="white">
        <L.H2 center sub="Free cancellation up to 4 hours before class.">Packs & membership</L.H2>
        <div className="mx-auto mt-10 max-w-2xl"><L.PriceList items={[["First class", "Any class, no card needed", "Free"], ["Spark", "4 classes, valid 45 days", "₹2,400"], ["Charge", "12 classes, valid 90 days", "₹5,900"], ["Unlimited", "Every class, billed monthly", "₹7,900 / month"]]} /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.Split photo={p.tall}>
          <L.H2>New to HIIT?</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Arrive ten minutes early and your coach will show you the stations and the screen. Every interval has a walk, jog or no-jump option. Most people take two or three classes to find their pace.</p>
          <div className="mt-6"><L.Ticks items={["Lockers, showers and towel service", "Classes capped at 20", "Closed Sundays for recovery"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="white">
        <L.H2>Coaches</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Aryan Malhotra", role: "Head coach · Inferno", photo: p.team[0] }, { name: "Dev Chauhan", role: "Bootcamp & Tabata", photo: p.team[1] }, { name: "Nikhil Batra", role: "Core Shred & Low-Impact", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Is HIIT okay for beginners?", "Yes. Every move has an easier option, called out live."], ["What should I bring?", "Trainers, a towel and water. Lockers, showers and towels are on site."], ["Is the first class really free?", "Yes, any class, no card needed."], ["Do I need a heart-rate strap?", "No. We lend them free, or you can train without one."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book your free class"
        sub="Pick a class and a day. We'll confirm on WhatsApp."
        fields={[...nameFields, { name: "class", label: "Class", type: "select", options: classes.slice(0, 5).map((c) => c.title), half: true }, { name: "date", label: "Day", type: "date", half: true }]}
        submit="Book free class"
        success="You're in. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
