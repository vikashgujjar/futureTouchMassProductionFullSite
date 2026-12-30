import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Summit Fitness Club — a private members' club in Jubilee Hills. Realistic one-page site: facilities, opening hours,
   annual membership, the team and a visit-request form. Prata + Manrope, black and warm gold. */

const p = getPhotos("gym-10");
const L = realLanding({
  name: "Summit Fitness Club",
  sub: "Members' club · Jubilee Hills",
  links: [{ label: "Facilities", href: "#facilities" }, { label: "Membership", href: "#membership" }, { label: "Team", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Arrange a visit",
  head: "font-prata",
  body: "font-manrope",
  colors: { ac: "#a37b3c", acDark: "#86632e", ink: "#171513", bg: "#fbf9f5", soft: "#f2ede4", dark: "#171513" },
  radius: "4px",
  button: "2px",
  phone: "040 2354 1000",
  address: "Road No. 45, Jubilee Hills, Hyderabad 500033",
  hours: [["Gym & pool", "5:30 am – 11 pm"], ["Tennis & squash", "6 am – 10 pm"], ["Spa", "8 am – 9 pm, Tue – Sun"]],
  email: "membership@summitclub.in",
  legal: "Summit Fitness Club",
  header: "dark",
});

export default function Gym10() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Private members' club · Jubilee Hills, Hyderabad"
        title="A gym, pool, spa and courts, for members only."
        text="Membership is limited so the club never feels crowded. Visits are by appointment: come and see the gym, the pool and the spa with our membership team."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Arrange a visit</L.Btn><L.Btn href="#membership" kind="light">Membership</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="facilities" tone="white">
        <L.H2 sub="Everything is included in your membership except personal training and spa treatments.">Facilities</L.H2>
        <div className="mt-10"><L.Cards items={[
          { title: "Gym floor", text: "Free weights, racks and cardio, with full-time coaches on hand.", photo: p.gallery[0] },
          { title: "Pool", text: "A 25-metre, six-lane saline pool, plus a children's pool and swim school.", photo: p.gallery[1] },
          { title: "Spa & hammam", text: "Thermal suites, hammam and treatment rooms. Treatments are booked separately.", photo: p.gallery[4] },
          { title: "Changing rooms", text: "Lockers, towels, toiletries and hair dryers.", photo: p.gallery[2] },
          { title: "Members' lounge", text: "A quiet lounge and dining room for breakfast, lunch and dinner.", photo: p.gallery[3] },
          { title: "Studio classes", text: "Yoga, reformer and strength classes, all included. Book in the app.", photo: p.s.yoga },
        ]} /></div>
      </L.Section>
      <L.Section id="membership" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Annual membership</L.H2><div className="mt-6"><L.PriceList items={[["Individual", "One adult", "₹3.6 L / year"], ["Couple", "Two adults at the same address", "₹6.4 L / year"], ["Family", "Two adults and children under 18", "₹8.2 L / year"]]} note="One-time joining fee ₹1.5 L. Membership is subject to committee approval." /></div></div>
          <div><L.H2>Included</L.H2><div className="mt-6"><L.Ticks items={["Gym, pool, tennis and squash courts, and all classes", "Towels, lockers and toiletries", "A fitness assessment on joining and once a year", "Four guest visits a year", "Valet parking for members and guests"]} /></div></div>
        </div>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.about}>
          <L.H2>Why a members&apos; club?</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">We cap membership so there&apos;s always a free rack and a free lane. You&apos;ll get to know the staff by name, and they&apos;ll know your training, your locker and how you take your coffee.</p>
        </L.Split>
      </L.Section>
      <L.Section id="team" tone="soft">
        <L.H2>The team</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Karan Reddy", role: "Head of fitness", photo: p.team[0] }, { name: "Farhan Ali", role: "Personal trainer", photo: p.team[1] }, { name: "Vivek Menon", role: "Strength coach", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From members</L.H2>
        <div className="mt-10"><L.Reviews items={[["I've never waited for a machine here. That alone is worth it.", "Sanjay, 52"], ["Our children learned to swim in the club pool. The coaches are wonderful.", "Lakshmi, 44"], ["Breakfast after a morning swim has become the best part of my week.", "Arjun, 61"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Can I visit before joining?", "Yes. Visits are by appointment with our membership team."], ["Can I bring guests?", "Four guest visits a year, introduced by you in person."], ["Is there an assessment?", "Yes. A fitness and body-composition assessment on joining and once a year."], ["Can my children swim alone?", "Children under 12 need an adult in the pool hall; lifeguards are on duty all day."]]} /></div>
      </L.Section>
      <L.Contact
        title="Arrange a visit"
        sub="Our membership team will call you to find a time."
        fields={[...nameFields, { name: "plan", label: "Interested in", type: "select", options: ["Individual", "Couple", "Family"], half: true }, { name: "date", label: "Preferred date", type: "date", half: true }]}
        submit="Request a visit"
        success="Thank you. Our membership team will call you."
      />
    </L.Root>
  );
}
