import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Gearhead Collective — a members' DIY garage on Baner Road, Pune. Realistic one-page site: what you can book,
   membership prices, upcoming events and a bay booking form. Archivo Black + Manrope, white, black and red. */

const p = getPhotos("auto-workshop-10");
const L = realLanding({
  name: "Gearhead Collective",
  sub: "DIY garage · Pune",
  links: [{ label: "Book", href: "#book" }, { label: "Membership", href: "#membership" }, { label: "Events", href: "#events" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a bay",
  head: "font-archivo-black",
  body: "font-manrope",
  colors: { ac: "#d7261e", acDark: "#b31e17", ink: "#151515", bg: "#ffffff", soft: "#f4f2ee", dark: "#151515" },
  radius: "10px",
  button: "6px",
  phone: "+91 98220 41017",
  whatsapp: true,
  address: "Unit 9, Kumar Industrial Estate, Baner Road, Pune 411045",
  hours: [["Tue – Sun", "10 am – 11 pm"], ["Mechanic on the floor", "4 pm – 11 pm"], ["Monday", "Closed"]],
  email: "bay@gearheadcollective.in",
  legal: "Gearhead Collective",
  header: "dark",
});

const book = [
  { title: "DIY bay hire", text: "A lit bay with a bench, tool trolley and jacks. Bring your car or bike.", price: "₹300 / hour · 2-hr minimum", photo: p.about },
  { title: "Tool library", text: "2,000+ tools, from spring compressors to an engine hoist.", price: "Free for members", photo: p.gallery[1] },
  { title: "Guided wrenching", text: "A mechanic beside you, talking you through the job step by step.", price: "₹600 / hour + bay", photo: p.team[1] },
  { title: "Welding & fabrication", text: "MIG welder, lathe and fabrication bench, after a safety induction.", price: "₹450 / hour", photo: p.hero },
  { title: "Evening classes", text: "Car basics, brakes, carburettors and Welding 101, eight seats each.", price: "₹1,200 / class", photo: p.s.repair },
  { title: "First hour free", text: "New here? Fill in the membership card and your first bay hour is on us.", price: "Free", photo: p.gallery[0] },
];

export default function AutoWorkshop10() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="DIY garage & tool library · Baner, Pune"
        title="Your garage, without owning a garage."
        text="Hire a bay by the hour, borrow from 2,000+ tools and ask the mechanic on the floor when you get stuck. Cars, bikes and scooters welcome."
        photo={p.about}
        actions={<><L.Btn href="#contact">Book a bay</L.Btn><L.Btn href={L.wa} kind="ghost">WhatsApp us</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="book" tone="white">
        <L.H2 sub="Pay as you go, or join for bay time and the tool library.">What you can book</L.H2>
        <div className="mt-10"><L.Cards items={book} /></div>
      </L.Section>
      <L.Section id="membership" tone="soft">
        <L.H2 center sub="Billed monthly. Pause once a year for up to two months, free.">Membership</L.H2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {([["Lurker", "Free", ["Meetup invites", "Monthly zine (PDF)", "Day-pass bay booking"]], ["Wrench", "₹999 / month", ["4 hours of bay time a month", "Tool library access", "Printed zine", "20% off classes"]], ["Lifer", "₹4,999 / month", ["Unlimited bay time", "Lift & welder sessions", "Locker and project storage", "Club jacket and stickers"]]] as const).map(([n, pr, f]) => (
            <div key={n} className="rounded-[10px] bg-white p-7"><p className="font-archivo-black text-xl">{n}</p><p className="mt-2 text-2xl font-bold text-[#d7261e]">{pr}</p><div className="mt-5"><L.Ticks items={[...f]} /></div></div>
          ))}
        </div>
      </L.Section>
      <L.Section id="events" tone="white">
        <L.H2 sub="Open to members and friends. Sign up at the counter or on WhatsApp.">Coming up</L.H2>
        <ul className="mt-8 divide-y divide-black/10 border-y border-black/10">
          {[["Sat 9 Jan", "Cold-start breakfast run to Lavasa", "Meet 6 am at the garage"], ["Thu 14 Jan", "Welding 101 (bring gloves)", "7 pm · 8 seats"], ["Sun 24 Jan", "Swap meet + chai", "10 am – 2 pm · free"], ["Sat 13 Feb", "Track day, circuit announced on sign-up", "₹4,500 · 20 slots"]].map(([d, t, x]) => <li key={t} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr_auto] sm:gap-6"><span className="font-semibold">{d}</span><span>{t}</span><span className="text-sm opacity-65">{x}</span></li>)}
        </ul>
      </L.Section>
      <L.Section tone="soft">
        <L.Split photo={p.team[1]}>
          <L.H2>Never wrenched before?</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Half our members started by changing their own oil here. Ishita Rao, our floor mechanic, is around every evening from 4 pm, and a guided session puts her right beside you for the whole job.</p>
          <div className="mt-6"><L.Ticks items={["Overalls and gloves to borrow", "Torque specs for your vehicle", "A safety check before you drive out", "Waste oil and coolant disposal included"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From members</L.H2>
        <div className="mt-10"><L.Reviews items={[["Did my first brake job here with Ishita watching. Felt like a superpower.", "Tanvi, Wrench member"], ["The tool library alone is worth it. I borrowed an engine hoist for a weekend.", "Nikhil, Lifer member"], ["Restored my scooter over six Sundays. Great people, great chai.", "Farhan, Wrench member"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need to know how to wrench?", "No. Someone is always around to help, and guided sessions start from scratch."], ["Can I bring any vehicle?", "Cars, bikes and scooters. If it fits through the shutter and doesn't leak on the floor, it's welcome."], ["Is it safe?", "Lift and welding sessions need a short induction first. Closed-toe shoes are required."], ["Is there a deposit?", "Tool-library items need a refundable ₹2,000 deposit on your first borrow."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a bay"
        sub="Pick a day and how long you need. We'll confirm on WhatsApp."
        fields={[...nameFields, { name: "what", label: "What do you want to book?", type: "select", options: book.map((b) => b.title), half: true }, { name: "date", label: "Date", type: "date", half: true }, { name: "job", label: "What's the job? (optional)", type: "textarea", rows: 3 }]}
        submit="Request a booking"
        success="Thanks. We'll confirm your bay on WhatsApp."
      />
    </L.Root>
  );
}
