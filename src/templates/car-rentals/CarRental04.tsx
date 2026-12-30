import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Elite Chauffeurs — chauffeur-driven cars in New Delhi and NCR. Realistic one-page site:
   services, the fleet and indicative rates, the chauffeurs, four promises and a concierge request form. Lora + Montserrat, slate. */

const p = getPhotos("car-rental-04");
const L = realLanding({
  name: "Elite Chauffeurs",
  sub: "Chauffeur-driven · New Delhi & NCR",
  links: [{ label: "Services", href: "#services" }, { label: "Rates", href: "#rates" }, { label: "Chauffeurs", href: "#chauffeurs" }, { label: "FAQ", href: "#faq" }],
  cta: "Request a chauffeur",
  head: "font-lora",
  body: "font-montserrat",
  colors: { ac: "#1c2b3a", acDark: "#121d28", ink: "#1a1d21", bg: "#ffffff", soft: "#f2f3f4", dark: "#1a1d21" },
  radius: "4px",
  button: "4px",
  phone: "+91 11 4100 9900",
  whatsapp: true,
  address: "Lodhi Road, New Delhi 110003",
  hours: [["Bookings", "24 hours, every day"], ["Office", "Mon – Sat, 9 am – 7 pm"], ["Area", "Delhi NCR, outstation on request"]],
  email: "concierge@elitechauffeurs.in",
  legal: "Elite Chauffeurs",
  header: "dark",
});

export default function CarRental04() {
  return (
    <L.Root>
      <L.HeroFull
        kicker="Chauffeur-driven · New Delhi & NCR"
        title="Arrive as though it were effortless."
        text="Airport transfers, corporate days, weddings and evenings out, with police-verified chauffeurs who arrive fifteen minutes early."
        photo={p.hero}
        actions={<><L.Btn href="#contact">Request a chauffeur</L.Btn><L.Btn href={L.tel} kind="light">Call 24 hours</L.Btn></>}
      />
      <L.Facts />
      <L.Section id="services" tone="white">
        <L.H2>At your service</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[
          { title: "Airport transfers", text: "Meet-and-greet at IGI arrivals with a name card; flight tracked live.", price: "From ₹3,500", photo: p.s.airport },
          { title: "Corporate roadshows", text: "One car, one chauffeur, a full day of meetings across Delhi and Gurugram.", price: "From ₹10,500", photo: p.gallery[2] },
          { title: "Weddings & events", text: "Your chauffeur waits, however late it runs.", price: "From ₹42,000", photo: p.gallery[1] },
          { title: "Outstation", text: "Agra, Jaipur or the hills, at a fixed quote.", price: "On request", photo: p.s.suv },
        ]} /></div>
      </L.Section>
      <L.Section id="rates" tone="soft">
        <div className="grid gap-12 md:grid-cols-2">
          <div><L.H2>Indicative rates</L.H2><div className="mt-6"><L.PriceList items={[["Airport transfer", "IGI to Delhi, Gurugram or Noida", "₹3,500"], ["Half day", "4 hours / 40 km", "₹6,000"], ["Full day", "8 hours / 80 km", "₹10,500"], ["Full day, luxury SUV", "8 hours / 80 km", "₹16,000"]]} note="Including chauffeur, fuel and taxes. Tolls and parking billed at cost." /></div></div>
          <div><L.H2>The fleet</L.H2><div className="mt-6"><L.PriceList items={[["Executive saloon", "Up to 3 guests", "₹18,000 / 8 hrs"], ["Sport saloon", "Up to 3 guests", "₹24,000 / 8 hrs"], ["Stretch limousine", "Up to 8 guests", "₹42,000 / 6 hrs"], ["Vintage 1950s limousine", "Bride & groom", "₹55,000 / event"]]} /></div></div>
        </div>
      </L.Section>
      <L.Section id="chauffeurs" tone="white">
        <L.Split photo={p.gallery[5]}>
          <L.H2>Our chauffeurs</L.H2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">Trained to be noticed only when needed.</p>
          <div className="mt-6"><L.Ticks items={["Average 11 years behind the wheel", "Police-verified, uniformed, multilingual", "Defensive-driving training every year", "Confidentiality agreement for every corporate client"]} /></div>
        </L.Split>
      </L.Section>
      <L.Section tone="soft">
        <L.H2 center>Four promises</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Punctuality", text: "Your chauffeur arrives 15 minutes early, every time." }, { title: "Discretion", text: "Every chauffeur signs a confidentiality agreement." }, { title: "Presentation", text: "Black suit, polished shoes and a car detailed before every trip." }, { title: "Comfort", text: "Chilled water, Wi-Fi, chargers and today's papers." }]} /></div>
      </L.Section>
      <L.Section id="faq" tone="white" narrow>
        <L.H2>Questions</L.H2>
        <div className="mt-8"><L.Faq items={[["How quickly do you confirm?", "A duty manager confirms every request personally within 15 minutes."], ["What do the rates include?", "The chauffeur, fuel and taxes. Tolls and parking are billed at cost."], ["Do weddings need an advance?", "Yes, 30% for weddings, events and outstation trips."]]} /></div>
      </L.Section>
      <L.Contact
        title="Concierge request"
        sub="A duty manager confirms every request personally within 15 minutes."
        fields={[...nameFields, { name: "service", label: "Service", type: "select", options: ["Airport transfer", "Half or full day", "Corporate roadshow", "Wedding / event", "Outstation"], half: true }, { name: "date", label: "Date", type: "date", half: true }]}
        submit="Send request"
        success="With pleasure. Your duty manager will call to confirm shortly."
      />
    </L.Root>
  );
}
