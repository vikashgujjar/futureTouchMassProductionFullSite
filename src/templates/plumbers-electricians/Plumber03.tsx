import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Sharma & Sons Plumbing — a family plumbing shop in Lajpat Nagar since 1979. Realistic one-page site: the rate
   card, promises, family story and booking. Young Serif + Nunito, royal blue on white. */

const p = getPhotos("plumber-03");
const L = realLanding({
  name: "Sharma & Sons",
  sub: "Plumbing works since 1979",
  links: [{ label: "Rates", href: "#rates" }, { label: "Our story", href: "#about" }, { label: "Colonies", href: "#areas" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a plumber",
  head: "font-young-serif",
  body: "font-nunito",
  colors: { ac: "#1e4fa8", acDark: "#173f88", ink: "#1b2333", bg: "#ffffff", soft: "#eef2f9", dark: "#18213a" },
  radius: "10px",
  button: "8px",
  phone: "011 2654 3210",
  address: "B-14, Ring Road Market, Lajpat Nagar IV, New Delhi 110024",
  hours: [["Mon – Sat", "8 am – 8 pm"], ["Sunday", "9 am – 2 pm, repairs only"], ["Emergencies", "Any time"]],
  email: "help@sharmaandsons.in",
  legal: "Sharma & Sons Plumbing Works",
});

const services = [
  { title: "Taps, pipes & leaks", text: "Washers, cartridges and fittings carried in the van.", price: "from ₹349", photo: p.gallery[0] },
  { title: "Blocked drains & sinks", text: "Motorised spring or pressure pump, never acid.", price: "from ₹499", photo: p.gallery[4] },
  { title: "Geyser fitting & repair", text: "New installations, elements, thermostats and descaling.", price: "from ₹599", photo: p.hero },
  { title: "Bathroom renovation", text: "New concealed lines, waterproofing and tiles in about two weeks.", price: "from ₹65,000", photo: p.s.bath },
  { title: "RO & purifier fitting", text: "Proper tapping, a separate waste line and a pressure check.", price: "from ₹449", photo: p.s.fixtures },
  { title: "Motors, pumps & tanks", text: "Motor repair, pressure pumps and overhead tank cleaning.", price: "from ₹649", photo: p.s.pipes },
];
const rates: [string, undefined, string][] = [["Tap washer or cartridge", undefined, "₹349"], ["Kitchen sink blockage", undefined, "₹499"], ["WC blockage", undefined, "₹699"], ["New geyser installation", undefined, "₹799"], ["Descaling service", undefined, "₹899"], ["Overhead tank cleaning", undefined, "₹1,299"]];

export default function Plumber03() {
  return (
    <L.Root>
      <L.HeroSplit
        kicker="Family plumbers in South Delhi"
        title="Three generations of fair prices and clean floors."
        text="Taps, drains, geysers, motors and full bathrooms from Jangpura to Saket. Call before 2 pm for a same-day visit."
        photos={[p.hero]}
        actions={<><L.Btn href={L.tel}>Call 011 2654 3210</L.Btn><L.Btn href="#contact" kind="outline">Book online</L.Btn></>}
        tone="soft"
      />
      <L.Facts />
      <L.Section id="rates" tone="white">
        <L.H2 sub="Labour prices from the board in our shop. Parts at shop price, written on your quote.">Services & rates</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
        <div className="mt-12 max-w-2xl"><L.PriceList title="Most-booked jobs" items={rates} note="Visit charge ₹199, waived if you go ahead with the repair." /></div>
      </L.Section>
      <L.Section tone="soft">
        <L.H2>Our promises</L.H2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["On time, or ₹200 off", "If we're late beyond our 30-minute window, your visit gets cheaper."], ["We leave it cleaner", "Shoe covers, drop sheets and a full clean-up."], ["Price before work", "You approve a written quote first."], ["10% off for seniors", "On labour, where everyone at home is over 60."]].map(([h, x]) => <div key={h} className="rounded-[10px] bg-white p-5"><p className="font-young-serif text-lg">{h}</p><p className="mt-2 text-sm opacity-75">{x}</p></div>)}
        </div>
      </L.Section>
      <L.Section id="about" tone="white">
        <L.Split photo={p.about}>
          <L.H2>Since 1979 on Ring Road</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Ram Prakash Sharma started with a bicycle and a toolbag in Lajpat Nagar. His sons Vinod and Sunil opened the shop in 1998, and his grandchildren brought the vans and online booking. Today: twelve vans, 34 plumbers, and a Sharma still on the phone.</p>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>What our neighbours say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Three generations of Sharmas have fixed three generations of our bathrooms.", "Mrs. Kapoor, Defence Colony"], ["Booked at 9 pm and Sunil-ji was here by 10 the next morning. Polite and fair.", "Arjun M., Greater Kailash"], ["Bathroom finished in twelve days, pipes tested for a full day before tiling.", "Mr. Bhatia, Malviya Nagar"]]} /></div>
      </L.Section>
      <L.Section id="areas" tone="white">
        <L.H2 sub="Just outside? Call us; we often still come.">Colonies we cover</L.H2>
        <p className="mt-6 text-lg">Lajpat Nagar · Defence Colony · Greater Kailash · Malviya Nagar · Hauz Khas · Saket · Kalkaji · Green Park · Jangpura · South Extension</p>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How quickly can you come?", "Same day if you call before 2 pm, in a 30-minute arrival window. Emergencies any time."], ["How can I pay?", "UPI, card or cash after the work. Renovations need a 25% advance for materials."], ["What if the problem comes back?", "Call us within the guarantee period (30 days to 2 years, depending on the job) and we fix it free."]]} /></div>
      </L.Section>
      <L.Contact
        title="Book a plumber"
        sub="Send this form and we'll call back within 30 minutes to fix a time."
        fields={[...nameFields, { name: "service", label: "What needs fixing?", type: "select", options: services.map((s) => s.title), half: true }, { name: "colony", label: "Colony", type: "text", half: true }, { name: "notes", label: "Tell us the problem (optional)", type: "textarea", rows: 3 }]}
        submit="Request a visit"
        success="Thank you. We'll call you back within 30 minutes."
      />
    </L.Root>
  );
}
