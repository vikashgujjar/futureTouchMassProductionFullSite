import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Core Pilates Studio — a small reformer and mat studio in Khar West. Realistic one-page site: classes, class packs,
   what a first visit looks like, instructors and a trial-class form. Cormorant + Figtree, sage on warm white. */

const p = getPhotos("gym-06");
const L = realLanding({
  name: "Core Pilates Studio",
  sub: "Reformer & mat · Khar West",
  links: [{ label: "Classes", href: "#classes" }, { label: "Prices", href: "#prices" }, { label: "Instructors", href: "#team" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a trial",
  head: "font-cormorant font-semibold",
  body: "font-figtree",
  colors: { ac: "#5f8473", acDark: "#4a6a5b", ink: "#22302a", bg: "#fbfaf7", soft: "#eef2ee", dark: "#22302a" },
  radius: "14px",
  button: "999px",
  phone: "+91 98209 98877",
  whatsapp: true,
  address: "14th Road, Khar West, Mumbai 400052",
  hours: [["Weekdays", "7 am – 8 pm"], ["Saturday", "8 am – 1 pm"], ["Sunday", "Privates by appointment"]],
  email: "studio@corepilates.in",
  legal: "Core Pilates Studio",
});

const classes = [
  { title: "Reformer", text: "Full-body work on the sliding carriage, with springs that support and challenge you.", meta: "Up to 6 people", photo: p.hero },
  { title: "Mat", text: "The classical floor sequence with small props and your breath.", meta: "Up to 10 people", photo: p.gallery[0] },
  { title: "Tower & barre", text: "Standing strength and balance for posture, shoulders and hips.", meta: "Up to 6 people", photo: p.gallery[1] },
  { title: "Pre- & post-natal", text: "Reformer sessions with Meher on Tuesdays and Fridays, with your doctor's clearance.", meta: "Up to 4 people", photo: p.gallery[4] },
  { title: "Private 1:1", text: "The best start after an injury, or if you'd like to learn at your own pace.", meta: "1:1 or duet", photo: p.tall },
  { title: "Intro Trio", text: "Three reformer classes for new clients: set-up, springs and breath.", meta: "₹2,999", photo: p.gallery[3] },
];

export default function Gym06() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Pilates studio · Khar West, Mumbai"
        title="Small reformer classes, taught properly."
        text="Never more than six people on the reformers, so your instructor can watch your form. New to Pilates? Start with the Intro Trio: three classes for ₹2,999."
        photos={[p.about]}
        actions={<><L.Btn href="#contact">Book a trial class</L.Btn><L.Btn href="#prices" kind="outline">See prices</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="classes" tone="white">
        <L.H2 sub="Every class is suitable for beginners unless it says otherwise.">Classes</L.H2>
        <div className="mt-10"><L.Cards items={classes} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Class packs</L.H2><div className="mt-6"><L.PriceList items={[["Intro Trio", "3 classes for new clients, valid 21 days", "₹2,999"], ["Ten Pack", "10 classes, valid 60 days", "₹11,500"], ["Unlimited", "Every group class for 30 days", "₹14,900"]]} note="Cancel up to 12 hours before a reformer, tower or pre-natal class (4 hours for mat) for a full credit." /></div></div>
          <div><L.H2>Your first visit</L.H2><div className="mt-6"><L.Ticks items={["Arrive 10 minutes early to fill in a short health form", "Wear fitted clothes; grip socks are ₹450 at the desk", "Tell your instructor about any injury or pregnancy", "We'll set up the reformer with you before class starts"]} /></div></div>
        </div>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.gallery[3]} flip>
          <L.H2>Why small classes?</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Pilates works when the details are right: where your ribs are, how your pelvis sits, how slowly the carriage returns. With six people or fewer, your instructor can correct each of those things in every class.</p>
        </L.Split>
      </L.Section>
      <L.Section id="team" tone="soft">
        <L.H2>Instructors</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Meher Kapoor", role: "Founder · reformer and pre-natal", photo: p.team[1] }, { name: "Aarav Sinha", role: "Mat and mobility", photo: p.team[0] }]} round /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>From our clients</L.H2>
        <div className="mt-10"><L.Reviews items={[["My lower back pain is much better after three months of Foundations.", "Ritu, 41"], ["Meher's pre-natal classes kept me moving right up to my due date.", "Ananya, 33"], ["Small classes, patient instructors, and the studio is always spotless.", "Dev, 37"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["I've never done Pilates. Where do I start?", "The Intro Trio: three reformer classes where we teach set-up, springs and breath before you join regular classes."], ["Do I need grip socks?", "Yes, for the reformer. You can buy a pair at the desk."], ["I have a back injury. Can I join?", "Often yes, starting with a private session so we can see what's right for you."], ["Can I share my pack?", "Packs are personal, but the Ten Pack includes a bring-a-friend pass."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a trial class"
        sub="Tell us when suits you and we'll confirm on WhatsApp."
        fields={[...nameFields, { name: "class", label: "Class", type: "select", options: classes.map((c) => c.title).filter((t) => t !== "Intro Trio"), half: true }, { name: "date", label: "Preferred date", type: "date", half: true }]}
        submit="Request my class"
        success="Thank you. We'll confirm on WhatsApp."
      />
    </L.Root>
  );
}
