import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Peak Performance Lab — a sports-science testing lab in Gachibowli, Hyderabad. Realistic one-page site: tests,
   packages, how to prepare, the scientists and a booking form. Sora throughout, white and teal. */

const p = getPhotos("gym-04");
const L = realLanding({
  name: "Peak Performance Lab",
  sub: "Sports science testing",
  links: [{ label: "Tests", href: "#tests" }, { label: "Packages", href: "#packages" }, { label: "Prepare", href: "#prepare" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a test",
  head: "font-sora font-semibold",
  body: "font-sora",
  colors: { ac: "#0f766e", acDark: "#0b5d57", ink: "#10201e", bg: "#ffffff", soft: "#eef6f5", dark: "#0f1f1d" },
  radius: "10px",
  button: "6px",
  phone: "+91 40 4567 2210",
  address: "Gachibowli Stadium Road, Hyderabad 500032",
  hours: [["Testing", "Mon – Sat, 6 am – 12 noon"], ["Debriefs", "Mon – Fri, 2 – 7 pm"], ["Squad days", "By arrangement"]],
  email: "lab@peakperformancelab.in",
  legal: "Peak Performance Lab",
});

const tests = [
  { title: "VO₂max & thresholds", text: "Breath-by-breath gas analysis on a treadmill or bike to find your aerobic ceiling.", meta: "About 25 min", photo: p.s.cardio },
  { title: "Blood lactate profile", text: "Step test with a drop of blood between stages to find LT1 and LT2.", meta: "About 45 min", photo: p.gallery[3] },
  { title: "Force-plate jumps", text: "Power, reactive strength and left/right balance from a few jumps.", meta: "About 30 min", photo: p.tall },
  { title: "Body composition (DEXA)", text: "Lean mass, fat mass and bone density, region by region.", meta: "About 15 min", photo: p.s.strength },
  { title: "Return-to-play screen", text: "Strength, jump and hop tests to show when you're ready after injury.", meta: "About 60 min", photo: p.s.coaching },
  { title: "Squad testing days", text: "Whole teams tested in a morning, with a coach dashboard.", meta: "On request", photo: p.gallery[2] },
];

export default function Gym04() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Sports science lab · Gachibowli, Hyderabad"
        title="Lab testing for athletes, runners and anyone who trains."
        text="VO₂max, lactate, force-plate and DEXA testing supervised by exercise physiologists. You get your training zones and a plain-language report within 48 hours."
        photos={[p.hero]}
        actions={<><L.Btn href="#contact">Book a test</L.Btn><L.Btn href={L.tel} kind="outline">Call +91 40 4567 2210</L.Btn></>}
        tone="soft"
      />
      <L.Facts />
      <L.Section id="tests" tone="white">
        <L.H2 sub="Every test is supervised by a physiologist.">Tests</L.H2>
        <div className="mt-10"><L.Cards items={tests} /></div>
      </L.Section>
      <L.Section id="packages" tone="soft">
        <L.H2 center sub="Packages are paid when you book. Slots can be moved free up to 24 hours before.">Packages</L.H2>
        <div className="mx-auto mt-10 max-w-3xl"><L.PriceList items={[["Baseline", "VO₂max test · body composition scan · 45-minute debrief", "₹6,500"], ["Season prep", "Baseline + force-plate profile + lactate profile + re-test after 8 weeks", "₹18,000"], ["Squad", "Testing days, coach dashboard, return-to-play screening", "On request"]]} /></div>
      </L.Section>
      <L.Section id="prepare" tone="white">
        <L.Split photo={p.about} flip>
          <L.H2>How to prepare</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">You&apos;ll get a checklist by email after booking. In short: rest the day before and arrive fresh.</p>
          <div className="mt-6"><L.Ticks items={["No hard training for 24 hours", "A light meal about 3 hours before", "No caffeine on the day of a VO₂max test", "Bring the shoes you train in"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>The scientists</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Kartik Rao", role: "Lead exercise physiologist", photo: p.team[1] }, { name: "Ananya Varma", role: "Strength & conditioning scientist", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From athletes</L.H2>
        <div className="mt-10"><L.Reviews items={[["My training zones were completely wrong. Eight weeks after the lactate test, my 10K time dropped.", "Club runner, Hyderabad"], ["The force-plate test showed a big left-right gap after my knee surgery. Now we track it every month.", "State-level badminton player"], ["Clear report, clear debrief, no jargon.", "Recreational cyclist"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Do I need to be an athlete?", "No. Recreational runners, cyclists and gym-goers test with us too."], ["Is the testing safe?", "Yes. Everyone completes a health questionnaire first, and a physiologist supervises every test."], ["When do I get my report?", "Within 48 hours, with percentile bands and a 12-week focus list."], ["How often should I re-test?", "Every 8 to 12 weeks, under the same conditions."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a test"
        sub="Choose a test or package. We'll confirm your slot and email the checklist."
        fields={[...nameFields, { name: "test", label: "Test or package", type: "select", options: [...tests.slice(0, 5).map((t) => t.title), "Baseline package", "Season prep package"], half: true }, { name: "sport", label: "Your sport", type: "text", half: true }, { name: "notes", label: "Injuries or goals (optional)", type: "textarea", rows: 3 }]}
        submit="Request a slot"
        success="Thanks. We'll confirm your slot by email."
      />
    </L.Root>
  );
}
