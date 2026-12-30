import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Handy Hero — a handyman service in Pune. Realistic one-page site: popular jobs, a fixed price list, the guarantee, handymen, reviews, FAQ and a booking form. Plus Jakarta Sans, orange. */

const p = getPhotos("home-service-07");
const L = realLanding({
  name: "Handy Hero",
  sub: "Handyman services · Pune",
  links: [{ label: "Jobs", href: "#jobs" }, { label: "Price list", href: "#prices" }, { label: "Guarantee", href: "#guarantee" }, { label: "FAQ", href: "#faq" }],
  cta: "Book a handyman",
  head: "font-jakarta font-extrabold",
  body: "font-jakarta",
  colors: { ac: "#ea580c", acDark: "#c2490a", ink: "#1f1a17", bg: "#ffffff", soft: "#fdf1e8", dark: "#1f1a17" },
  radius: "18px",
  button: "999px",
  phone: "+91 98220 11223",
  whatsapp: true,
  address: "Baner Road, Baner, Pune 411045",
  hours: [["Visits", "8 am – 8 pm, 7 days"], ["Phone & WhatsApp", "8 am – 8 pm"], ["Same-day jobs", "Book before 1 pm"]],
  email: "hello@handyhero.in",
  legal: "Handy Hero Home Repairs",
});

export default function HomeService07() {
  return (
    <L.Root>
      <L.HeroSplit kicker={"Handyman · Pune"} title={"Fixed prices for the jobs you keep putting off."} text={"TV mounting, lights and fans, leaking taps, sticking doors and flat-pack furniture, by a verified handyman, often the same day."} photos={[p.team[1]]} actions={<><L.Btn href="#contact">{"Book a handyman"}</L.Btn><L.Btn href={L.tel} kind="outline">{"Call us"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="jobs" tone="white">
        <L.H2>{"Popular jobs"}</L.H2>
        <div className="mt-10"><L.Cards cols={3} items={[{ title: "TV mounting", text: "Wall-mount TVs up to 55 inches, level and secure, cables tidied.", meta: "₹699", photo: p.gallery[2] }, { title: "Lights & fans", text: "Ceiling fans, lights, switches and sockets fitted or replaced.", meta: "₹349 per fitting", photo: p.team[2] }, { title: "Plumbing fixes", text: "Leaking taps, flush tanks, shower heads and sink traps.", meta: "From ₹299", photo: p.gallery[3] }, { title: "Furniture assembly", text: "Flat-pack wardrobes, beds, desks and shelves assembled and fixed.", meta: "₹799", photo: p.gallery[4] }, { title: "Doors & locks", text: "Doors that stick or won't close, hinges, handles and locks.", meta: "₹449", photo: p.team[1] }, { title: "Pictures, mirrors & curtains", text: "Frames, mirrors, shelves, curtain rods and blinds put up straight.", meta: "From ₹299", photo: p.about }]} /></div>
      </L.Section>
      <L.Section id="prices" tone="soft"><L.H2 sub={"Prices include labour and a 30-day guarantee. Parts are billed at MRP. Minimum visit ₹299."}>{"Price list"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Fix a leaking tap", "Washer or cartridge", "₹299"], ["Install a light or fan", "Per fitting", "₹349"], ["Hang pictures or mirrors", "Up to 4 items", "₹399"], ["Door that won't close", "Hinge, lock or planing", "₹449"], ["Wall-mount a TV", "Up to 55 inches", "₹699"], ["Assemble flat-pack", "Wardrobe, bed or desk", "₹799"], ["Curtain rods or blinds", "Per window", "₹299"], ["Not listed?", "Describe the job for a fixed price", "Ask us"]]} /></div></L.Section>
      <L.Section id="guarantee" tone="white"><L.Split photo={p.gallery[3]}><L.H2>{"The Hero guarantee"}</L.H2><div className="mt-6"><L.Ticks items={["Fixed price, approved by you before any work starts", "On time, or ₹100 off the bill", "Same problem back within 30 days? We fix it free", "Background-checked handymen", "We clean up before we leave"]} /></div></L.Split></L.Section>
      <L.Section tone="soft"><L.H2 center>{"Happy homes"}</L.H2><div className="mt-10"><L.Reviews items={[["Mounted the TV, fixed two leaky taps and hung 12 frames in one visit.", "Priya, Aundh"], ["The fixed price was exactly what I paid. No 'extra parts' story.", "Kunal, Wakad"], ["Assembled a wardrobe that defeated me for two weekends, in 90 minutes.", "Neha, Kharadi"]]} /></div><div className="mt-14"><L.H2>{"Meet a couple of our handymen"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Ramesh", role: "Carpentry & doors · 19 years", photo: p.team[1] }, { name: "Sunil", role: "Electrical & fittings · 12 years", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["Are prices really fixed?", "Yes. You approve the price before work starts. Parts are billed at MRP."], ["Is there a minimum charge?", "Yes, ₹299 per visit. Add several jobs to one visit."], ["How soon can you come?", "Often the same day if you book before 1 pm."], ["Which areas do you cover?", "Pune city, PCMC and Hinjewadi."]]} /></div></L.Section>
      <L.Contact title={"Book a handyman"} sub={"We'll confirm the slot and your handyman's name by WhatsApp."} fields={[...nameFields, {"name": "job", "label": "Job", "type": "select", "half": true, "options": ["TV mounting", "Electrical fittings", "Plumbing fixes", "Furniture assembly", "Doors & locks", "Wall hanging", "Something else"]}, {"name": "slot", "label": "Slot", "type": "select", "half": true, "options": ["8 – 10 am", "10 am – 12 pm", "12 – 2 pm", "2 – 4 pm", "4 – 6 pm", "6 – 8 pm"]}]} submit={"Book my handyman"} success={"Booked. We'll confirm the slot and your handyman's name by WhatsApp."} />
    </L.Root>
  );
}
