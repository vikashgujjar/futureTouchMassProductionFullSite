import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Highway Tyres — a tyre and alignment chain with six branches from Chennai to Madurai. Realistic one-page site:
   services and prices, current offers, the branch list and a reservation form. Anton + IBM Plex Sans, white and orange. */

const p = getPhotos("auto-workshop-07");
const L = realLanding({
  name: "Highway Tyres",
  sub: "Tyres & alignment · 6 branches",
  links: [{ label: "Services", href: "#services" }, { label: "Offers", href: "#offers" }, { label: "Branches", href: "#branches" }, { label: "FAQ", href: "#faq" }],
  cta: "Reserve tyres",
  head: "font-anton uppercase",
  body: "font-plex-sans",
  colors: { ac: "#ef7d00", acDark: "#cc6a00", ink: "#161616", bg: "#ffffff", soft: "#f4f2ef", dark: "#161616", onAc: "#161616" },
  radius: "4px",
  button: "4px",
  phone: "1800 419 9900",
  address: "Head office: 88 Anna Salai, Guindy, Chennai 600032",
  hours: [["All branches", "7 am – 10 pm, 365 days"], ["Helpline", "24 hours, toll-free"]],
  email: "care@highwaytyres.in",
  legal: "Highway Tyres & Alignment Pvt. Ltd.",
  header: "dark",
});

const services = [
  { title: "Tyre replacement", text: "40+ brands in stock. Fitting, valves, balancing and nitrogen free on a set of four.", price: "Free fitting on 4", photo: p.gallery[0] },
  { title: "3D wheel alignment", text: "Camera alignment to your manufacturer's angles, with a printout.", price: "₹699 · 30 min", photo: p.s.tyres },
  { title: "Wheel balancing", text: "Each wheel spun and weighted so the steering doesn't shake at speed.", price: "₹399 · 20 min", photo: p.gallery[1] },
  { title: "Puncture & sidewall check", text: "Repaired from the inside with a patch plug, and an honest safety check.", price: "₹149 · 15 min", photo: p.gallery[5] },
  { title: "Alloy wheel repair", text: "Kerbed and bent alloys straightened and refinished.", price: "from ₹1,800", photo: p.gallery[3] },
  { title: "Suspension check", text: "Shocks, bushes and joints checked so new tyres wear evenly.", price: "₹299 · 20 min", photo: p.s.diagnostics },
];
const branches = [["Chennai, GST Road", "Tambaram, near the toll plaza"], ["Chennai, OMR", "Thoraipakkam, 200 ft Road"], ["Chengalpattu", "NH-32, Paranur"], ["Villupuram", "Trichy Highway bypass"], ["Tiruchirappalli", "Madurai Road, Mannarpuram"], ["Madurai", "Ring Road, Mattuthavani"]];

export default function AutoWorkshop07() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Tyres · Alignment · Balancing"
        title="The right tyres, fitted in 40 minutes."
        text="Six branches on the Chennai–Madurai highway, open 7 am to 10 pm every day of the year. Free fitting on a set of four and 3D alignment from ₹699."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Reserve tyres</L.Btn><L.Btn href={L.tel} kind="ghost">Toll-free 1800 419 9900</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2 sub="The same prices at all six branches.">Services</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section id="offers" tone="soft">
        <L.H2>Current offers</L.H2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[["Buy 3, get 1 free", "On selected 15\" and 16\" tyres. Ask at any branch."], ["Alignment + balancing ₹999", "Instead of ₹1,400, with any tyre purchase."], ["Free nitrogen for life", "On every tyre fitted at our branches."]].map(([h, x]) => <div key={h} className="rounded-[4px] border-t-4 border-[#ef7d00] bg-white p-6"><p className="font-anton text-2xl uppercase">{h}</p><p className="mt-2 opacity-75">{x}</p></div>)}
        </div>
      </L.Section>
      <L.Section id="branches" tone="white">
        <L.H2 sub="All open 7 am – 10 pm, 365 days a year.">Branches</L.H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{branches.map(([n, a]) => <li key={n} className="rounded-[4px] border border-black/10 p-5"><p className="font-semibold">{n}</p><p className="mt-1 text-sm opacity-70">{a}</p></li>)}</ul>
      </L.Section>
      <L.Section tone="soft">
        <L.Split photo={p.tall}>
          <L.H2>Forty years in tyres</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">S. Ramasamy started in a small tyre shop on GST Road. Highway Tyres grew from it into six branches along the road to Madurai, all with the same equipment, the same prices and honest repair-or-replace advice.</p>
          <div className="mt-6"><L.Ticks items={["We never repair a tyre that isn't safe", "Tread depth and tyre age checked free", "Old tyres recycled responsibly"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="white">
        <L.H2 center>What drivers say</L.H2>
        <div className="mt-10"><L.Reviews items={[["Flat tyre near Villupuram at 9 pm. They were open, honest and quick.", "Ganesh V."], ["Alignment printout before and after. My car finally drives straight.", "Lakshmi N."], ["Three price options for every size, no pressure to buy the dearest.", "Rajesh K."]]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["When do tyres need replacing?", "At 1.6 mm tread depth or around 5–6 years of age, whichever comes first."], ["How often should I get wheel alignment?", "Every 5,000 km, after new tyres, or sooner if the steering pulls."], ["Do you fit tyres bought online?", "Yes, ₹250 per tyre including balancing and valves."], ["Can I reserve tyres?", "Yes. We hold your tyres and a bay for 48 hours, no payment needed."]]} /></div>
      </L.Section>
      <L.Contact
        title="Reserve tyres or a bay"
        sub="We hold your tyres and a bay for 48 hours. The branch calls to confirm price and time."
        fields={[...nameFields, { name: "branch", label: "Branch", type: "select", options: branches.map((b) => b[0]), half: true }, { name: "size", label: "Tyre size or car model", type: "text", half: true }, { name: "service", label: "Service", type: "select", options: services.map((s) => s.title) }]}
        submit="Reserve"
        success="Reserved. The branch will call you to confirm."
      />
    </L.Root>
  );
}
