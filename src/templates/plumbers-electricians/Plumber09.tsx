import { getPhotos } from "@/lib/images";
import { nameFields, realLanding } from "@/components/real/landing";
/* DrainPro — 24-hour drain unblocking in Kolkata. Realistic one-page site: fixed price list, arrival times by
   zone, services, recent jobs and a dispatch form. Rubik, emergency red on white. */

const p = getPhotos("plumber-09");
const L = realLanding({
  name: "DrainPro",
  sub: "24-hour drain unblocking",
  links: [{ label: "Prices", href: "#prices" }, { label: "Services", href: "#services" }, { label: "Areas", href: "#areas" }, { label: "FAQ", href: "#faq" }],
  cta: "Call now",
  ctaHref: "tel:8888112112",
  head: "font-rubik font-bold",
  body: "font-rubik",
  colors: { ac: "#d62828", acDark: "#b01f1f", ink: "#1d1d1f", bg: "#ffffff", soft: "#f6f1f0", dark: "#1d1d1f" },
  radius: "8px",
  button: "8px",
  phone: "88881 12112",
  whatsapp: true,
  address: "14/2 EM Bypass, Kolkata 700107",
  hours: [["Dispatch", "24 hours, every day"], ["Night surcharge", "+₹400, 11 pm – 6 am"]],
  email: "dispatch@drainpro.in",
  legal: "DrainPro Services Pvt. Ltd.",
});

const services = [
  { title: "Sink & basin unblocking", text: "Spring rods and a hot-water flush, never acid.", price: "₹699", meta: "60 min", photo: p.gallery[4] },
  { title: "Toilet / WC unblocking", text: "WC auger and pressure plunger; pan re-seal included if needed.", price: "₹899", meta: "60 min", photo: p.s.bath },
  { title: "Sewer & main-line jetting", text: "3,000 PSI jetting for chambers and society lines, up to 30 m.", price: "₹2,499", meta: "30 min", photo: p.s.pipes },
  { title: "CCTV drain survey", text: "Camera inspection with a video and a PDF report.", price: "₹3,499", meta: "Next day", photo: p.gallery[1] },
  { title: "Grease traps & septic tanks", text: "Scheduled pump-out and cleaning, with a service log.", price: "₹1,999", meta: "Same day", photo: p.gallery[0] },
  { title: "Floor traps & bathroom drains", text: "Overflowing floor traps cleared and flushed.", price: "₹699", meta: "60 min", photo: p.gallery[5] },
];

export default function Plumber09() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Kolkata & Howrah · 24 hours, every day"
        title="Blocked drain? A crew in under an hour, at a fixed price."
        text="Sinks, toilets, floor traps and society sewer lines. No acid, no hourly rates, no deposit. 30-day guarantee on every unblocking."
        photo={p.hero}
        actions={<><L.Btn href={L.tel}>Call 88881 12112</L.Btn><L.Btn href={L.wa} kind="light">WhatsApp us</L.Btn></>}
      />
      <L.Facts items={[["Sewage backflow", "Crew within 30 minutes"], ["Blocked toilet or sink", "Crew within 60 minutes"], ["Call-out ₹299", "Waived when you book the work"]]} />
      <L.Section id="prices" tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <L.H2>Fixed price list</L.H2>
            <div className="mt-6"><L.PriceList items={[["Call-out & diagnosis", "Waived if job booked", "₹299"], ["Sink / basin unblock", undefined, "₹699"], ["WC unblock", "Incl. pan re-seal", "₹899"], ["Grease trap clean", "Up to 100 litres", "₹1,999"], ["Main-line jetting", "Up to 30 m", "₹2,499"], ["CCTV inspection + report", undefined, "₹3,499"], ["Night surcharge", "11 pm – 6 am, flat", "+₹400"]]} note="Pay after the job. If it turns out bigger, we quote before doing more." /></div>
          </div>
          <div id="areas">
            <L.H2>Average arrival by area</L.H2>
            <div className="mt-6"><L.PriceList items={[["Salt Lake · New Town · Rajarhat", "8 vans", "35 min"], ["Park Street · Ballygunge · Bhowanipore", "6 vans", "40 min"], ["Behala · Tollygunge · Jadavpur", "5 vans", "45 min"], ["Howrah · Dum Dum · Barasat", "5 vans", "50 min"]]} /></div>
          </div>
        </div>
      </L.Section>
      <L.Section id="services" tone="soft">
        <L.H2>What we clear</L.H2>
        <div className="mt-10"><L.Cards items={services} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.Split photo={p.s.pipes}>
          <L.H2>Why people call us at 2 am</L.H2>
          <div className="mt-6"><L.Ticks items={["Dispatch answers 24 hours, including Durga Puja", "SMS with your crew's name and arrival time", "Mechanical clearing only, never acid", "Photos of the finished job by SMS", "Same line blocks again within 30 days? We come back free"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>Recent jobs</L.H2>
        <div className="mt-10"><L.Reviews items={[["Kitchen sink cleared in 38 minutes. Lovely chap, explained everything.", "Ananya, Ballygunge"], ["Came at 2 am for an overflowing floor trap, sorted by 3. Saved our flat below.", "Rohit, Jadavpur"], ["The CCTV survey showed root ingress in our society line. Fixed the same day.", "Secretary, Lake Gardens"]]} /></div>
      </L.Section>
      <L.Section tone="white">
        <L.H2>Some of our crew</L.H2>
        <div className="mt-10"><L.Team items={[{ name: "Sujoy Das", role: "Jetting van lead", photo: p.team[0] }, { name: "Abdul Rahim", role: "Senior drain technician", photo: p.team[1] }, { name: "Partha Ghosh", role: "CCTV survey specialist", photo: p.team[2] }]} /></div>
      </L.Section>
      <L.Section id="faq" tone="soft" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["Are the prices really fixed?", "Yes. The price list is what you pay, with no hourly rates."], ["Do you work on holidays?", "Yes, 24 hours every day. A flat ₹400 surcharge applies from 11 pm to 6 am."], ["Who pays for a society line?", "Usually the society. We invoice the RWA directly and send the secretary the report."]]} /></div>
      </L.Section>
      <L.Contact
        title="Send to dispatch"
        sub="Dispatch calls you back within minutes, any time. For sewage backing up, call now."
        fields={[...nameFields, { name: "service", label: "Problem", type: "select", options: services.map((s) => s.title), half: true }, { name: "area", label: "Area", type: "text", half: true }, { name: "address", label: "Address or landmark", type: "text" }]}
        submit="Send"
        success="Thanks. Dispatch will call you back in a few minutes."
      />
    </L.Root>
  );
}
