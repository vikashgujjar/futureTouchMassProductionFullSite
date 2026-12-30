import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Pit Stop Express — quick-service car care with three Mumbai branches. Realistic one-page site: a fixed-price
   menu, branches with directions, and a bay booking form. Kanit + Rubik, white and signal red. */

const p = getPhotos("auto-workshop-04");
const L = realLanding({
  name: "Pit Stop Express",
  sub: "30-minute car care · Mumbai",
  links: [{ label: "Menu", href: "#menu" }, { label: "Branches", href: "#branches" }, { label: "About", href: "#about" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a bay",
  head: "font-kanit font-bold",
  body: "font-rubik",
  colors: { ac: "#d62828", acDark: "#b01f1f", ink: "#141414", bg: "#ffffff", soft: "#f5f3f1", dark: "#141414" },
  radius: "10px",
  button: "8px",
  phone: "+91 86550 30030",
  whatsapp: true,
  address: "New Link Road, Andheri West, Mumbai 400053",
  hours: [["Andheri West & Thane", "7 am – 10 pm, 7 days"], ["Navi Mumbai", "8 am – 9 pm, 7 days"]],
  email: "hello@pitstopexpress.in",
  legal: "Pit Stop Express Car Care Pvt. Ltd.",
});

const menu = [
  { title: "Express oil change", text: "Approved oil from a sealed can, new filter and a 21-point check.", price: "₹1,999 · ~20 min", photo: p.gallery[0] },
  { title: "Battery swap & test", text: "Battery, alternator and starter tested; old battery recycled.", price: "from ₹3,899 · ~15 min", photo: p.s.diagnostics },
  { title: "Tyre rotation & balance", text: "Tread measured, wheels balanced and pressures set.", price: "₹799 · ~25 min", photo: p.s.tyres },
  { title: "AC gas top-up", text: "Leak check and gas topped up to the weight on your car's label.", price: "₹1,499 · ~30 min", photo: p.s.repair },
  { title: "Wiper & bulb replacement", text: "Right parts for your model, headlight aim checked.", price: "from ₹499 · ~10 min", photo: p.gallery[5] },
  { title: "Express wash & vacuum", text: "Foam wash, hand dry, glass and a full cabin vacuum.", price: "₹399 · ~20 min", photo: p.s.paint },
];
const branches = [["Andheri West", "New Link Road", "7 am – 10 pm", "https://maps.google.com/?q=New+Link+Road+Andheri+West+Mumbai"], ["Thane", "Ghodbunder Road, Kasarvadavali", "7 am – 10 pm", "https://maps.google.com/?q=Ghodbunder+Road+Kasarvadavali+Thane"], ["Navi Mumbai", "Palm Beach Road, Sanpada", "8 am – 9 pm", "https://maps.google.com/?q=Palm+Beach+Road+Sanpada+Navi+Mumbai"]];

export default function AutoWorkshop04() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Quick car care · Andheri, Thane & Navi Mumbai"
        title="Oil, battery, tyres or AC. Done in about 30 minutes."
        text="Drive in, no appointment needed. Fixed menu prices on the board, approved parts, and a report on WhatsApp before you leave."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Book a bay</L.Btn><L.Btn href={L.wa} kind="ghost">WhatsApp us</L.Btn></>}
      />
      <L.Facts items={[["About 30 minutes", "Or that menu service is free"], ["Open 7 days", "From 7 am at Andheri & Thane"], ["No appointment", "Booked bays go first"]]} />
      <L.Section id="menu" tone="white">
        <L.H2 sub="The same prices at every branch. Batteries and parts are priced for your car before fitting.">The menu</L.H2>
        <div className="mt-10"><L.Cards items={menu} /></div>
      </L.Section>
      <L.Section id="branches" tone="soft">
        <L.H2 sub="The board at each entrance shows the current wait.">Our branches</L.H2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {branches.map(([n, a, h, m]) => <div key={n} className="rounded-[10px] bg-white p-6"><p className="font-kanit text-xl font-bold">{n}</p><p className="mt-1 opacity-75">{a}</p><p className="mt-3 text-sm">Open {h}, every day</p><a href={m} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-[#d62828] underline underline-offset-4">Get directions</a></div>)}
        </div>
      </L.Section>
      <L.Section id="about" tone="white">
        <L.Split photo={p.tall}>
          <L.H2>Quick, but done properly</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Speed comes from a trained crew and the right parts on the shelf, not from skipping steps. If our check finds something bigger, we tell you and quote it; you decide where to get it fixed.</p>
          <div className="mt-6"><L.Ticks items={["Oil grade approved for your exact model", "Service record stamped, so your warranty stays valid", "Card, UPI or cash at the window"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>The crew</L.H2>
        <div className="mt-10 max-w-3xl"><L.Team items={[{ name: "Aditya Patil", role: "Operations · Andheri", photo: p.team[2] }, { name: "Sameer Shaikh", role: "Crew chief · Thane", photo: p.team[1] }]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What drivers say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Oil change on the way to work. In and out in 25 minutes, report on WhatsApp.", "Rohan D., Andheri"], ["Battery died on a Sunday morning. They tested it, swapped it and kept my settings.", "Priya K., Thane"], ["They showed me the AC leak instead of just filling gas. Honest.", "Imtiaz S., Sanpada"]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["What if it takes longer than 30 minutes?", "If a menu service runs past 30 minutes from when your car reaches the bay, that service is on us."], ["Do I need an appointment?", "No. Pull into any lane. Booking just gets you to the front of the queue."], ["Which oil do you use?", "Manufacturer-approved grades for your model, from sealed containers opened in front of you."], ["Can you reserve a battery or tyres?", "Yes, held for 24 hours with a booked bay, no payment needed."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a bay"
        sub="Pick a branch and a time and we'll confirm on WhatsApp."
        fields={[...nameFields, { name: "branch", label: "Branch", type: "select", options: branches.map((b) => b[0]), half: true }, { name: "service", label: "Service", type: "select", options: menu.map((s) => s.title), half: true }, { name: "date", label: "Date", type: "date", half: true }, { name: "time", label: "Time", type: "time", half: true }]}
        submit="Book my bay"
        success="Booked. You'll get a WhatsApp confirmation."
      />
    </L.Root>
  );
}
