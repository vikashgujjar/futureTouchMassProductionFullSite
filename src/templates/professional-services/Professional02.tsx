import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { ScrollZoom } from "@/components/animations/Motion";
import { ProjectIndex } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
import type { IndexProject } from "./ProjectIndex";

/* Form Studio Architects — "Architect Minimal": gallery white, black hairlines, grey captions, project index. Syne + Inter Tight. */

const p = getPhotos("professional-02");
const links = [
  { label: "Index", href: "#index" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const projects: IndexProject[] = [
  { no: "024", name: "Courtyard House", type: "Residential", city: "Ahmedabad", year: "2025", area: "6,400 sq ft", photo: p.gallery[3] },
  { no: "023", name: "Basalt Office", type: "Workplace", city: "Pune", year: "2025", area: "42,000 sq ft", photo: p.gallery[0] },
  { no: "021", name: "Twin Towers, Gift City", type: "Workplace", city: "Gandhinagar", year: "2024", area: "3,10,000 sq ft", photo: p.gallery[1] },
  { no: "019", name: "Colonnade Library", type: "Cultural", city: "Jaipur", year: "2024", area: "18,500 sq ft", photo: p.gallery[4] },
  { no: "017", name: "Long Table Kitchen", type: "Hospitality", city: "Mumbai", year: "2023", area: "3,200 sq ft", photo: p.about },
  { no: "014", name: "Concrete Residence", type: "Residential", city: "Alibaug", year: "2022", area: "8,900 sq ft", photo: p.hero },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#fafafa]/95 font-inter-tight backdrop-blur">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto] items-center px-5 py-5 md:grid-cols-4 md:px-10">
        <a href="#top" className="font-syne text-lg font-bold text-[#111111]">Form Studio</a>
        <p className="hidden text-sm text-[#8a8a8a] md:block">Architecture & Interiors</p>
        <p className="hidden text-sm text-[#8a8a8a] md:block">Ahmedabad / Mumbai</p>
        <nav aria-label="Primary" className="flex justify-end gap-6 text-sm text-[#111111]">
          <span className="hidden gap-6 md:flex">{links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#8a8a8a]">{l.label}</a>)}</span>
          <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#111111]" panelClassName="bg-[#fafafa] text-[#111111]" linkClassName="font-syne text-5xl font-bold" />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-[#fafafa] pt-10 md:pt-14">
      <div className="px-5 md:px-10">
        <h1 className="font-syne text-[clamp(2.7rem,9.6vw,11.5rem)] leading-[0.84] font-bold tracking-[-0.055em] text-[#111111]"><Reveal as="span" className="block">Quiet buildings,</Reveal> <Reveal as="span" delay={0.12} className="block text-[#767676]">built to last.</Reveal></h1>
      </div>
      <div className="mt-6 md:-mt-6"><CourtyardSection /></div>
      <div className="grid gap-8 bg-[#111111] px-5 pt-4 pb-12 font-inter-tight text-lg text-[#fafafa] md:grid-cols-[2fr_1fr] md:px-10 md:text-2xl">
        <p className="max-w-3xl leading-snug">Form Studio is a 22-person practice designing homes, workplaces and cultural buildings across western India, with a preference for local stone, deep shade and very few materials.</p>
        <p className="text-[#b5b5b5] md:text-right">Est. 2009<br />64 built works</p>
      </div>
      <div className="relative h-[60vh] overflow-hidden md:h-[88vh]">
        <ScrollZoom from={1.15} to={1} className="absolute inset-0"><Photo photo={p.gallery[3]} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0" /></ScrollZoom>
        <p className="absolute bottom-0 left-0 bg-[#fafafa] px-5 py-3 font-inter-tight text-base text-[#111111] md:px-10">Courtyard House, Ahmedabad, 2025</p>
      </div>
    </section>
  );
}

function Index() {
  return (
    <section id="index" className="bg-[#fafafa] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-10 flex items-baseline justify-between">
          <h2 className="font-syne text-4xl font-bold text-[#111111] md:text-6xl">Project index</h2>
          <p className="font-inter-tight text-sm text-[#8a8a8a]">(02)</p>
        </Reveal>
        <ProjectIndex projects={projects} />
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-white px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[100rem] gap-10 lg:grid-cols-[1.9fr_1fr]">
        <div>
          <p className="font-syne text-[clamp(1.9rem,4.7vw,4.9rem)] leading-[1.02] font-semibold tracking-[-0.04em]"><span className="fx-ink" style={vars({ "--fx-on": "#111111", "--fx-off": "#c9c9c9" })}>We draw by hand first. Every project begins with a week on site, studying light, wind and how people already use the land.</span></p>
          <div className="mt-14 grid grid-cols-3 gap-3 md:gap-6">
            {([[p.team[0], "Ishaan Shah", "Principal"], [p.team[1], "Meera Joshi", "Partner, Interiors"], [p.team[2], "Tara Kulkarni", "Associate"]] as const).map(([ph, n, r]) => (
              <Reveal key={n} className="font-inter-tight text-sm md:text-base">
                <div className="relative aspect-[3/4] overflow-hidden"><Photo photo={ph} sizes="(min-width:1024px) 20vw, 33vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
                <p className="mt-3 font-semibold text-[#111111]">{n}</p>
                <p className="text-[#666666]">{r}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="fx-grow relative min-h-[26rem] overflow-hidden lg:-mr-10" style={vars({ "--fx-rad": "0px" })}><Photo photo={p.gallery[2]} sizes="(min-width:1024px) 34vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
      </div>
    </section>
  );
}

function Process() {
  const s = [["Site", "Survey, climate study, brief"], ["Sketch", "Hand drawings and massing models"], ["Detail", "Construction drawings, BOQ, approvals"], ["Build", "Site supervision to handover"]];
  const outline = "M40 190V110H130V60H260V190";
  const art = [
    <g key="0" fill="none" stroke="#111" strokeWidth="1.2"><path d="M30 190H270" strokeWidth="2" /><path d="M40 190V60H260V190" strokeDasharray="2 7" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M20 ${222 - k * 9}Q90 ${204 - k * 9} 150 ${220 - k * 9}T280 ${214 - k * 9}`} opacity="0.35" />)}<circle cx="228" cy="38" r="13" /><path d="M228 60L190 150" strokeDasharray="3 5" /></g>,
    <g key="1" fill="none" stroke="#111" strokeLinecap="round">{[0, 1, 2, 3].map((k) => <path key={k} strokeWidth={k ? 0.9 : 2} transform={`rotate(${[0, 1.3, -1, 0.6][k]} 150 130) translate(${[0, 3, -2, 1][k]} ${[0, -3, 2, 3][k]})`} d="M26 191L276 189M41 194Q39 150 41 106M34 110Q85 107 138 111M130 118Q132 90 129 54M122 61Q190 58 268 61M260 54Q262 130 259 196" />)}<path d="M64 188Q63 160 65 140L92 139L93 189M160 90Q190 88 232 91L230 134Q200 136 161 133Z" strokeWidth="1.6" /></g>,
    <g key="2" fill="none" stroke="#111" strokeWidth="1.2"><path d={outline + "Z"} /><path d="M66 190V140H92V190M160 88H232V134H160ZM184 88V134M208 88V134M130 110V190M130 148H260" /><path d="M40 206H260M40 200V212M130 200V212M260 200V212M276 60V190M270 60H282M270 110H282M270 190H282" strokeWidth="0.8" />{Array.from({ length: 11 }, (_, k) => <path key={k} d={`M${134 + k * 11.5} 190L${146 + k * 11.5} 149`} strokeWidth="0.5" />)}<g fontSize="9" stroke="none" fill="#111" fontFamily="var(--font-inter-tight)"><text x="70" y="221">4,500</text><text x="180" y="221">6,500</text></g></g>,
    <g key="3"><path d={outline + "Z"} fill="#111" /><path d="M130 190L130 110H40L20 190ZM260 60L290 190H260Z" fill="#111" opacity="0.18" /><path d="M66 190V140H92V190ZM160 88H232V134H160Z" fill="#ffe894" /><path d="M10 190H295" stroke="#111" strokeWidth="3" /><path d="M66 190H92L104 222H40Z" fill="#ffe894" opacity="0.7" /></g>,
  ];
  return (
    <section id="process" className="bg-[#fafafa]">
      <h2 className="sr-only">Process</h2>
      {/* one house, four drawings of it */}
      <ol className="grid border-y border-[#111111] sm:grid-cols-2 lg:grid-cols-4">
        {s.map(([t, d], i) => (
          <li key={t} className="border-b border-[#111111] p-5 pt-10 sm:odd:border-r lg:border-r lg:border-b-0 lg:p-8 lg:pt-16 lg:last:border-r-0">
            <Reveal delay={i * 0.12} variant="fade" duration={1.1}><svg viewBox="0 0 300 230" className="w-full" aria-hidden>{art[i]}</svg></Reveal>
            <h3 className="mt-8 font-syne text-[clamp(3rem,5.6vw,6rem)] leading-none font-bold tracking-[-0.06em] text-[#111111]">{t}</h3>
            <p className="mt-3 font-inter-tight text-lg text-[#555555]">{d}</p>
          </li>
        ))}
      </ol>
      <div className="relative h-[50vh] overflow-hidden md:h-[80vh]"><Photo photo={p.s.architecture} sizes="100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[#111111] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-4">
        <p className="font-inter-tight text-sm text-[#8a8a8a]">(05) Contact</p>
        <div className="md:col-span-2">
          <Reveal><h2 className="font-syne text-5xl font-bold text-[#fafafa] md:text-7xl">Start a project.</h2></Reveal>
          <ContactForm
            className="mt-10 font-inter-tight"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true, half: true },
              { name: "type", label: "Project type", type: "select", options: ["Residential", "Workplace", "Hospitality", "Cultural", "Interiors only"], required: true, half: true },
              { name: "site", label: "Site location", type: "text", half: true },
              { name: "brief", label: "Tell us about the site and brief", type: "textarea", rows: 4 },
            ]}
            labelClassName="text-xs text-[#8a8a8a]"
            inputClassName="border-b border-[#fafafa]/25 bg-transparent px-0 py-2.5 text-[#fafafa] focus:border-[#fafafa]"
            buttonClassName="border border-[#fafafa] px-8 py-3 text-sm text-[#fafafa] hover:bg-[#fafafa] hover:text-[#111111]"
            submitLabel="Send →"
            successClassName="text-[#fafafa]"
            successTitle="Thank you."
            successMessage="We read every brief personally and reply within a week."
          />
        </div>
        <p className="font-inter-tight text-sm leading-7 text-[#8a8a8a]">studio@formstudio.in<br />+91 79 4890 2210<br /><br />12 Law Garden Road<br />Ahmedabad 380006</p>
      </div>
    </section>
  );
}

function Principles() {
  const rules = [
    ["Light first", "Every plan starts with the sun path. Rooms are placed where light falls best."],
    ["Honest materials", "Exposed concrete, lime plaster and local stone, left to age gracefully."],
    ["Climate as client", "Courtyards, jaalis and cross-ventilation before any air-conditioning."],
    ["Less, better", "Fewer, more generous rooms rather than more square footage."],
  ];
  return (
    <section id="principles" className="bg-white px-5 py-20 font-inter-tight text-[#111111] md:px-10 md:py-32">
      <h2 className="text-xl font-semibold md:text-2xl">What we hold to</h2>
      <ul className="mt-8">
        {rules.map(([t, d]) => (
          <li key={t} className="grid gap-3 border-t border-[#111111] py-6 md:grid-cols-[2.6fr_1fr] md:items-end md:gap-10 md:py-8">
            <h3 className="font-syne text-[clamp(2.3rem,7vw,8rem)] leading-[0.9] font-bold tracking-[-0.06em]"><span className="fx-ink" style={vars({ "--fx-on": "#111111", "--fx-off": "#d4d4d4" })}>{t}</span></h3>
            <p className="max-w-sm text-lg leading-snug">{d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Recognition() {
  const r = [
    ["2025", "Courtyard House, Ahmedabad", "Residential project of the year, regional architecture awards"],
    ["2024", "Stepwell Library, Jodhpur", "Shortlisted, public building category"],
    ["2023", "Brick Pavilion, Pune", "Commendation for sustainable design"],
  ];
  return (
    <section id="recognition" className="bg-[#fafafa] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-syne text-4xl font-bold text-[#111111] md:text-6xl">Recognition</h2>
        <div className="mt-12 border-t border-[#111111]">
          {r.map(([y, p, a], i) => (
            <Reveal key={p} variant="left" delay={i * 0.07} className="grid gap-2 border-b border-[#111111]/20 py-5 md:grid-cols-[100px_1fr_1.5fr]">
              <span className="text-[#8a8a8a]">{y}</span>
              <span className="font-syne font-bold text-[#111111]">{p}</span>
              <span className="text-sm text-[#111111]/65">{a}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CourtyardSection() {
  return (
    <svg viewBox="0 0 1440 460" className="block w-[230%] max-w-none -translate-x-[29%] md:w-full md:translate-x-0" role="img" aria-label="Section drawing of the Courtyard House with sunlight crossing its open court through the day">
      <defs><clipPath id="p02-court"><path d="M560 60H880V400H560Z" /></clipPath></defs>
      {/* the sun, and the light it lets into the court */}
      <path d="M190 260Q720 -200 1250 260" fill="none" stroke="#111" strokeWidth="1" strokeDasharray="2 8" />
      <g className="animate-[lap_11s_ease-in-out_infinite_alternate]" style={{ offsetPath: 'path("M190 260Q720 -200 1250 260")' }}><circle r="24" fill="#ffd95a" /></g>
      <g clipPath="url(#p02-court)"><path d="M610 400L610 -200H830L830 400Z" fill="#ffe894" className="animate-[sunbeam_11s_ease-in-out_infinite_alternate]" style={{ transformOrigin: "720px 400px" }} /></g>
      <g fill="none" stroke="#111" strokeWidth="1.4">
        {[250, 300, 350].map((y) => <path key={y} d={`M0 ${y + 110}Q90 ${y + 96} 170 ${y + 110}`} opacity="0" />)}
        {/* rooms either side */}
        <path pathLength={1} className="fx-draw-in" d="M300 400V170H560V400M300 285H560M430 170V285" />
        <path pathLength={1} className="fx-draw-in" d="M880 400V130H1180V400M880 265H1180M1010 265V400" />
        <path d="M600 400V392H840V400" />
        {/* jaali */}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${892 + i * 12} 145V250M890 ${152 + i * 12}H1000`} strokeWidth="0.8" />)}
        {/* stair, chairs, door */}
        <path d="M320 400V388H338V376H356V364H374V352H392V340H410V328H428V316H446V304H464V292H482" />
        <path d="M1040 400V368H1078M1078 400V346M1110 400V372H1150V400M330 268V240H400V268M345 240V215H385V240" />
        {/* tree in the court */}
        <path d="M720 400C716 350 722 320 720 280M720 330L694 296M720 312L748 278" strokeWidth="2.4" />
        {[[720, 236, 46], [682, 266, 34], [758, 258, 36], [706, 214, 30], [742, 212, 28]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}
        {/* two people under it */}
        <path d="M646 400V362M646 362L636 384M646 362L656 384" /><circle cx="646" cy="354" r="6" />
        <path d="M800 400V370" /><circle cx="800" cy="363" r="5" />
      </g>
      {/* cut slabs and walls */}
      <g fill="#111"><path d="M286 158H560V170H286ZM880 118H1200V130H880ZM288 170H302V400H288ZM553 170H562V285H553ZM878 130H887V265H878ZM1178 130H1192V400H1178ZM300 281H560V289H300ZM880 261H1180V269H880Z" /><path d="M0 400H1440V460H0Z" /></g>
      <g fill="#fafafa" fontFamily="var(--font-inter-tight)" fontSize="17"><text x="300" y="437">Study over kitchen</text><text x="664" y="437">Open court</text><text x="890" y="437">Bedroom over living room</text></g>
    </svg>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111111] px-5 pb-8 font-inter-tight text-xs text-[#8a8a8a] md:px-10">
      <div className="mx-auto flex max-w-[1400px] justify-between border-t border-[#fafafa]/15 pt-6">
        <p>© 2026 Form Studio Architects</p>
        <p>COA Reg. CA/2009/44817</p>
      </div>
    </footer>
  );
}

export default function Professional02() {
  return (
    <div className="bg-[#fafafa]">
      <Header />
      <main>
        <Hero />
        <Index />
        <Studio />
        <Process />
        <Principles />
        <Recognition />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
