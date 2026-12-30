import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* CoolAir HVAC — an AC service company in Hyderabad. Realistic one-page site: services, prices, signs your AC needs a service, reviews, FAQ and a technician booking form. Space Grotesk, teal. */

const p = getPhotos("home-service-03");
const L = realLanding({
  name: "CoolAir",
  sub: "AC service & repair · Hyderabad",
  links: [{ label: "Services", href: "#services" }, { label: "Prices", href: "#prices" }, { label: "Warning signs", href: "#signs" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a technician",
  head: "font-space-grotesk font-bold",
  body: "font-space-grotesk",
  colors: { ac: "#0d9488", acDark: "#0a776d", ink: "#0e1f1e", bg: "#ffffff", soft: "#ebf6f5", dark: "#0e1f1e" },
  radius: "10px",
  button: "8px",
  phone: "+91 40 2340 1199",
  whatsapp: true,
  address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
  hours: [["Mon – Sun", "8 am – 9 pm"], ["Same-day repair", "Book before 2 pm"], ["AMC callouts", "Within 4 hours"]],
  email: "service@coolairhvac.in",
  legal: "CoolAir HVAC Services",
});

export default function HomeService03() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"AC service & repair · Hyderabad"} title={"Stay cool this summer, without the wait."} text={"Same-day repairs, deep cleaning, gas charging, installation and annual maintenance for homes and offices. The ₹299 visit is waived if you go ahead."} photos={[p.gallery[2]]} actions={<><L.Btn href="#contact">{"Book a technician"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>{"Services"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "AC repair", text: "Not cooling, leaking, tripping or noisy: diagnosed and fixed, usually on the first visit.", meta: "Visit ₹299", photo: p.s.hvac }, { title: "Jet-pump deep clean", text: "Coil and blower cleaned with a foam jet to restore airflow and remove mould.", meta: "₹649", photo: p.gallery[0] }, { title: "Gas charging", text: "Leak test, repair, vacuum and R32 or R410A top-up, with readings on your invoice.", meta: "From ₹2,200", photo: p.gallery[3] }, { title: "Installation", text: "Split, cassette and VRF installation with copper piping and vibration pads.", meta: "₹1,499", photo: p.gallery[5] }, { title: "AMC plans", text: "Scheduled services, gas and spares cover and fast callouts for homes and offices.", meta: "From ₹1,499 a year", photo: p.gallery[4] }]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft"><L.H2 sub={"Spare parts are extra and quoted before fitting. Prices include GST."}>{"Service prices"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Visit and diagnosis", "Waived if you go ahead with the repair", "₹299"], ["Jet-pump deep clean", "Split AC, indoor and outdoor unit", "₹649"], ["Window AC service", "Filter, coil and drain", "₹499"], ["Gas charging", "After leak test, with pressure readings on the invoice", "From ₹2,200"], ["Split AC installation", "With up to 3 m copper piping", "₹1,499"], ["Uninstallation", "Gas saved in the outdoor unit", "₹599"]]} /></div><div className="mt-14"><L.H2>{"Annual maintenance contracts"}</L.H2><div className="mt-6"><div className="overflow-x-auto rounded-[var(--r,12px)] border border-black/10 bg-white"><table className="w-full min-w-[34rem] text-left text-[15px]"><thead className="bg-black/[0.03]"><tr><th scope="col" className="px-4 py-3 font-semibold">{"Plan"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Includes"}</th><th scope="col" className="px-4 py-3 font-semibold">{"Price"}</th></tr></thead><tbody><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Basic"}</th><td className="px-4 py-3 opacity-80">{"2 preventive services, free gas leak check, 10% off spares"}</td><td className="px-4 py-3 opacity-80">{"₹1,499 per AC a year"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Comprehensive"}</th><td className="px-4 py-3 opacity-80">{"3 services including a jet wash, gas top-up, spares and PCB covered, 4-hour response"}</td><td className="px-4 py-3 opacity-80">{"₹3,999 per AC a year"}</td></tr><tr className="border-t border-black/10 align-top"><th scope="row" className="px-4 py-3 font-semibold">{"Commercial"}</th><td className="px-4 py-3 opacity-80">{"VRF, ducted and chillers, monthly visits, energy report, 2-hour response"}</td><td className="px-4 py-3 opacity-80">{"Quoted after a site survey"}</td></tr></tbody></table></div></div></div></L.Section>
      <L.Section id="signs" tone="white"><L.Split photo={p.gallery[0]}><L.H2>{"Signs your AC needs a service"}</L.H2><div className="mt-6"><L.Ticks items={["Weak cooling: the room takes more than 30 minutes to cool", "Water dripping from the indoor unit, usually a blocked drain pipe", "Rattling, buzzing or squealing from either unit", "A bad smell when the AC starts", "Power bills higher than last summer"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our customers"}</L.H2><div className="mt-10"><L.Reviews items={[["AC stopped cooling at 3 pm in May. Technician was here by 6 and it was fixed the same evening.", "Harsha, Madhapur"], ["They found a small gas leak and fixed it instead of just topping up. Fair price.", "Nikhil, Kondapur"], ["We have all eleven office ACs on their AMC. No chasing needed.", "Office manager, Banjara Hills"]]} /></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How often should I service my AC?", "Every 3 to 4 months in heavy summer use, and before the season starts. Rinse filters every two weeks."], ["Is a gas top-up needed every year?", "No. A sealed system shouldn't lose gas. If it's low, there's a leak, and we find and fix it first."], ["What does the visit cost?", "₹299, waived if you go ahead with the repair."], ["Do you service all brands?", "Yes: split, window and cassette units from all major brands, including inverter models."]]} /></div></L.Section>
      <L.Contact title={"Book a technician"} sub={"Visiting charge ₹299, waived if you go ahead with the repair. Your technician's name and arrival time come by SMS."} fields={[...nameFields, {"name": "service", "label": "Service", "type": "select", "half": true, "options": ["AC repair", "Jet-pump deep clean", "Gas charging", "Installation", "AMC plans"]}, {"name": "problem", "label": "Problem", "type": "select", "half": true, "options": ["Not cooling", "Water leaking", "Noise or smell", "Not turning on", "Routine service", "New installation"]}]} submit={"Book technician"} success={"Booked. Your technician's name and arrival time will arrive by SMS."} />
    </L.Root>
  );
}
