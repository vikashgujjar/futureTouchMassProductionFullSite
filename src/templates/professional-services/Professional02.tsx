import { getPhotos } from "@/lib/images";
import { realLanding, nameFields } from "@/components/real/landing";
/* Form Studio Architects — an architecture studio in Ahmedabad. Realistic one-page site: services, selected projects, process, client feedback, FAQ and a brief form. Syne and Manrope, terracotta. */

const p = getPhotos("professional-02");
const L = realLanding({
  name: "Form Studio",
  sub: "Architecture & interiors · Ahmedabad / Mumbai",
  links: [{ label: "Work", href: "#work" }, { label: "Projects", href: "#projects" }, { label: "Principles", href: "#principles" }, { label: "FAQ", href: "#faq" }],
  cta: "Start a project",
  head: "font-syne font-bold",
  body: "font-manrope",
  colors: { ac: "#a14d2a", acDark: "#843e21", ink: "#1b1917", bg: "#f4f1ec", soft: "#e9e3da", dark: "#1b1917", onAc: "#ffffff" },
  radius: "0px",
  button: "0px",
  phone: "+91 79 4890 2210",
  address: "12 Law Garden Road, Ahmedabad 380006",
  hours: [["Studio", "Mon – Fri, 10 am – 7 pm"], ["Saturday", "10 am – 2 pm"], ["Briefs", "Answered within a week"]],
  email: "studio@formstudio.in",
  legal: "Form Studio Architects",
});

export default function Professional02() {
  return (
    <L.Root>
      <L.HeroFull kicker={"Form Studio Architects · Ahmedabad / Mumbai"} title={"Architecture shaped by light and climate."} text={"A 22-person studio designing homes, workplaces and cultural buildings across western India since 2009."} photo={p.gallery[3]} actions={<><L.Btn href="#contact">{"Start a project"}</L.Btn><L.Btn href={L.tel} kind="light">{"Call the studio"}</L.Btn></>} />
      <L.Facts />
      <L.Section id="work" tone="white">
        <L.H2>{"What we design"}</L.H2>
        <div className="mt-10"><L.Cards cols={4} items={[{ title: "Residences", text: "Courtyard homes and villas shaped by light and climate.", meta: "Homes", photo: p.about }, { title: "Workplaces", text: "Offices people want to come to.", meta: "Offices & studios", photo: p.gallery[3] }, { title: "Cultural & public", text: "Libraries, pavilions and community buildings.", meta: "Libraries, pavilions", photo: p.gallery[4] }, { title: "Interiors", text: "Interiors for homes and workplaces, detailed to the last joint.", meta: "Interiors only", photo: p.gallery[2] }]} /></div>
      </L.Section>
      <L.Section id="projects" tone="soft"><L.H2>{"Selected projects"}</L.H2><div className="mt-8 max-w-3xl"><L.PriceList items={[["Courtyard House, Ahmedabad", "Residence", "2025"], ["Stepwell Library, Jodhpur", "Cultural", "2024"], ["Brick Pavilion, Pune", "Public pavilion", "2023"], ["Studio Offices, Mumbai", "Workplace interiors", "2023"]]} /></div></L.Section>
      <L.Section id="principles" tone="white"><L.H2>{"Process"}</L.H2><div className="mt-8"><L.Ticks cols items={["Listen: Survey, climate study and brief, starting with a week on site.", "Sketch: Hand drawings and massing models.", "Detail: Construction drawings, quantities and approvals.", "Build: Site supervision through to handover."]} /></div></L.Section>
      <L.Section tone="soft"><L.H2 center>{"From our clients"}</L.H2><div className="mt-10"><L.Reviews items={[["The house stays cool through May with the fans barely on.", "Client, Courtyard House"], ["They spent a week on our site before drawing anything. It shows.", "Client, private residence, Vadodara"], ["Our team actually likes coming to the office now.", "Founder, design company, Mumbai"]]} /></div><div className="mt-14"><L.H2>{"The studio"}</L.H2><div className="mt-8 max-w-4xl"><L.Team items={[{ name: "Ishaan Shah", role: "Principal", photo: p.team[0] }, { name: "Meera Joshi", role: "Partner, Interiors", photo: p.team[1] }, { name: "Tara Kulkarni", role: "Associate", photo: p.team[2] }]} /></div></div></L.Section>
      <L.Section id="faq" tone="white" narrow><L.H2>{"Questions"}</L.H2><div className="mt-8"><L.Faq items={[["How do your fees work?", "We agree fees in an appointment letter once we understand the brief, and bill by stage."], ["Do you visit the site?", "Always: every project starts with a week on site, and we supervise construction."], ["Where do you work?", "Across western India, from our studios in Ahmedabad and Mumbai."], ["How long does a house take?", "Usually 12 to 24 months from first sketch to handover, depending on size and approvals."]]} /></div></L.Section>
      <L.Contact title={"Start a project"} sub={"Tell us about the site and what you'd like to build. We read every brief personally and reply within a week."} fields={[...nameFields, {"name": "type", "label": "Project", "type": "select", "half": true, "options": ["Residences", "Workplaces", "Cultural & public", "Interiors"]}, {"name": "location", "label": "Site location", "type": "text", "half": true}]} submit={"Send brief"} success={"Thank you. We read every brief personally and reply within a week."} />
    </L.Root>
  );
}
