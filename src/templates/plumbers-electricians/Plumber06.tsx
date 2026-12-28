import { Blinds, Cpu, Lightbulb, Lock, Thermometer, Wifi } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Circuit House — "Smart Home": soft off-white, indigo, app-like UI cards and toggles. */

const p = getPhotos("plumber-06");
const links = [
  { label: "Solutions", href: "#solutions" },
  { label: "Scenes", href: "#scenes" },
  { label: "Packages", href: "#packages" },
  { label: "Consult", href: "#consult" },
];

function Toggle({ on }: { on?: boolean }) {
  return (
    <span aria-hidden className={`flex h-6 w-11 items-center rounded-full p-0.5 ${on ? "justify-end bg-[#4338ca]" : "bg-[#16153a]/15"}`}>
      <span className="size-5 rounded-full bg-white shadow" />
    </span>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#f5f4f0]/80 font-red-hat backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold text-[#16153a]">
          <span className="grid size-8 place-items-center rounded-xl bg-[#4338ca] text-white">
            <Cpu className="size-4" aria-hidden />
          </span>
          circuit house
        </a>
        <nav aria-label="Primary" className="hidden rounded-full bg-white p-1 shadow-sm md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-5 py-2 text-sm font-medium text-[#16153a]/70 hover:bg-[#4338ca] hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#consult" className="hidden rounded-full bg-[#16153a] px-5 py-2.5 text-sm font-semibold text-white md:inline-block">
          Free home audit
        </a>
        <MobileMenu
          links={links}
          variant="sheet"
          buttonClassName="text-[#16153a]"
          panelClassName="bg-white text-[#16153a] rounded-t-3xl"
          linkClassName="font-red-hat text-2xl font-semibold"
        />
      </div>
    </header>
  );
}

function Hero() {
  /* A little house you can operate: each switch is a checkbox, the room reacts through CSS :has. */
  const devices = [
    { id: "h-lamp", icon: Lightbulb, t: "Living room", on: true },
    { id: "h-ac", icon: Thermometer, t: "Bedroom AC", on: true },
    { id: "h-curtain", icon: Blinds, t: "Curtains", on: false },
    { id: "h-lock", icon: Lock, t: "Main door", on: true },
  ];
  return (
    <section id="top" className="group/h overflow-clip bg-[#16153a] px-5 pt-8 pb-10 font-red-hat text-white">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="text-[clamp(2.7rem,6.6vw,6.4rem)] leading-[0.86] font-black tracking-[-0.045em]">
            A home that knows<br />you&apos;re home.
          </h1>
          <div className="max-w-sm pb-2">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-[#b9b3ff]">
              <Wifi className="size-4" aria-hidden /> Works with Alexa, Google &amp; Apple Home
            </p>
            <p className="mt-4 text-white/80">
              Circuit House designs and installs smart lighting, climate, security and automation — wired properly,
              behind the walls, by certified electricians in Hyderabad.
            </p>
          </div>
        </div>
        <div className="relative mt-8 overflow-hidden rounded-[2.5rem] bg-[#24225c]">
          <svg viewBox="0 0 1200 560" className="h-auto min-h-[340px] w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a two-room smart home that responds to the switches below">
            <rect width="1200" height="560" fill="#1c1a4b" />
            {[[90, 60], [180, 110], [1100, 70], [1010, 130], [600, 34], [300, 50], [880, 52]].map(([x, y], i) => (
              <circle key={x} cx={x} cy={y} r="2.5" fill="#fff" className="fx-blink" style={vars({ "--fx-t": `${2 + i * 0.4}s` })} />
            ))}
            <path d="M120 170 600 40l480 130v350H120Z" fill="#2f2c74" />
            <path d="M90 186 600 46l510 140" stroke="#8d86ff" strokeWidth="12" strokeLinecap="round" fill="none" />
            {/* living room */}
            <rect x="160" y="210" width="430" height="290" rx="10" className="fill-[#34317f] transition-[fill] duration-700 group-has-[#h-lamp:checked]/h:fill-[#ffd98a]" />
            <g className="opacity-0 transition-opacity duration-700 group-has-[#h-lamp:checked]/h:opacity-100"><path d="M270 320 190 500h200L310 320Z" fill="#fff6d8" fillOpacity="0.75" /></g>
            <path d="M290 210v70" stroke="#16153a" strokeWidth="4" /><path d="M262 320a28 34 0 0 1 56 0Z" fill="#16153a" />
            <path d="M400 430h150a18 18 0 0 1 18 18v40H382v-40a18 18 0 0 1 18-18Zm14-56h122a16 16 0 0 1 16 16v40H398v-40a16 16 0 0 1 16-16Z" fill="#6d5cff" />
            <rect x="430" y="250" width="110" height="80" rx="4" fill="#16153a" /><path d="M438 322l28-34 20 20 18-24 28 38Z" fill="#8d86ff" />
            <path d="M190 500c-6-40 6-60 14-74 10 18 20 36 12 74Z" fill="#3fae7a" />
            {/* bedroom */}
            <rect x="610" y="210" width="300" height="290" rx="10" fill="#3f3b99" />
            <rect x="640" y="240" width="110" height="130" rx="6" fill="#0f0e30" /><circle cx="715" cy="272" r="14" fill="#ffe9a8" />
            <rect x="636" y="236" width="118" height="138" rx="4" fill="#ff8f6b" className="origin-top [transform-box:fill-box] scale-y-[0.12] transition-transform duration-1000 group-has-[#h-curtain:checked]/h:scale-y-100" />
            <rect x="780" y="236" width="104" height="30" rx="8" fill="#fff" />
            <g stroke="#a9ecff" strokeWidth="5" strokeLinecap="round" fill="none" className="opacity-0 transition-opacity duration-500 group-has-[#h-ac:checked]/h:opacity-100">
              <path className="fx-dash" d="M800 282c-8 16 8 24 0 42" /><path className="fx-dash" d="M832 282c-8 16 8 24 0 42" /><path className="fx-dash" d="M864 282c-8 16 8 24 0 42" />
            </g>
            <path d="M640 440h240v60H640Z" fill="#fff" /><path d="M640 426h70v20h-70Z" fill="#c9c5ff" /><path d="M700 446h180v54H700Z" fill="#6d5cff" />
            {/* door */}
            <rect x="930" y="270" width="120" height="230" rx="8" className="fill-[#ff8f6b] transition-[fill] duration-500 group-has-[#h-lock:checked]/h:fill-[#4338ca]" />
            <circle cx="1030" cy="392" r="8" fill="#fff" />
            <g className="transition-opacity duration-500 opacity-0 group-has-[#h-lock:checked]/h:opacity-100"><circle cx="990" cy="330" r="26" fill="#45e0a0" /><path d="m979 330 8 8 15-16" stroke="#16153a" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
            <rect y="500" width="1200" height="60" fill="#0f0e30" />
          </svg>
          <fieldset className="grid grid-cols-2 gap-2 p-3 md:absolute md:inset-x-6 md:bottom-6 md:grid-cols-4 md:p-0">
            <legend className="sr-only">Try the switches</legend>
            {devices.map((d) => (
              <label key={d.id} className="group/d flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-white/95 p-3 text-[#16153a] shadow-xl transition has-checked:bg-[#4338ca] has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 md:p-4">
                <span className="flex items-center gap-3 text-sm font-bold"><d.icon className="size-5" aria-hidden /> {d.t}</span>
                <input id={d.id} type="checkbox" role="switch" defaultChecked={d.on} className="peer sr-only" />
                <span className="relative h-6 w-10 shrink-0 rounded-full bg-[#16153a]/20 transition after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-white after:transition peer-checked:bg-white/30 peer-checked:after:translate-x-4" aria-hidden />
              </label>
            ))}
          </fieldset>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href="#consult" className="rounded-2xl bg-[#6d5cff] px-7 py-4 font-semibold transition hover:bg-white hover:text-[#16153a]">Book a free audit</a>
          <a href="#scenes" className="rounded-2xl bg-white/10 px-7 py-4 font-semibold transition hover:bg-white/20">See it in action</a>
          <p className="ml-auto text-sm text-white/70">Go on, flick the switches. That&apos;s the whole idea.</p>
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  const s = [
    { icon: Lightbulb, t: "Lighting & scenes", d: "Tunable-white LEDs and one-tap scenes for every mood.", photo: p.s.lights },
    { icon: Thermometer, t: "Climate control", d: "Smart IR and VRV integration, schedules and energy reports.", photo: p.s.panel },
    { icon: Lock, t: "Security & access", d: "Video doorbells, smart locks and sensor alerts on your phone.", photo: p.gallery[0] },
    { icon: Cpu, t: "Structured wiring", d: "Cat-6 backbone, mesh Wi-Fi and a neat rack for every device.", photo: p.s.wiring },
  ];
  return (
    <section id="solutions" className="bg-white px-5 py-24 font-red-hat">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-xl text-4xl font-black tracking-tight text-[#16153a] md:text-5xl">One system. Every room.</h2>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map((x, i) => (
            <StaggerItem key={x.t}>
              <Tilt className="h-full rounded-3xl bg-[#f5f4f0] p-3">
                <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-square rounded-2xl" />
                <div className="p-3">
                  <div className="flex items-center justify-between">
                    <x.icon className="size-6 text-[#4338ca]" aria-hidden />
                    <Toggle on={i !== 2} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#16153a]">{x.t}</h3>
                  <p className="mt-1 text-sm text-[#16153a]/60">{x.d}</p>
                </div>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Scenes() {
  const scene = (photo: typeof p.hero, title: string, steps: string[]) => (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <Photo photo={photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-3xl" />
      <div>
        <h3 className="text-3xl font-black text-white">{title}</h3>
        <ol className="mt-6 space-y-3">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 text-white/85">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-[#4338ca]">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
  return (
    <section id="scenes" className="bg-[#16153a] px-5 py-24 font-red-hat">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">Scenes that run your day</h2>
        <Tabs
          listClassName="mt-10 mb-10 inline-flex rounded-full bg-white/10 p-1"
          tabClassName="rounded-full px-5 py-2.5 text-sm font-semibold text-white/70"
          activeClassName="text-[#16153a]!"
          indicatorClassName="rounded-full bg-white"
          tabs={[
            { label: "Good morning", content: scene(p.about, "6:30 am — Good morning", ["Curtains open to 60%", "Geyser switches on for 20 minutes", "Kitchen lights fade up to warm white", "Weather & traffic read out on the speaker"]) },
            { label: "Away", content: scene(p.gallery[1], "Leaving home", ["All lights & ACs switch off", "Door locks and cameras arm", "Water pump cuts out", "Random lights simulate presence at night"]) },
            { label: "Movie night", content: scene(p.gallery[2], "Movie night", ["Ceiling lights off, cove lights to 10%", "Blinds close", "Projector & soundbar power on", "Doorbell goes to phone-only"]) },
          ]}
        />
      </div>
    </section>
  );
}

function Packages() {
  const k = [
    { n: "Starter", pr: "₹85,000", d: "2BHK lighting & climate", f: ["12 smart switches", "2 AC controllers", "App & voice setup"] },
    { n: "Complete", pr: "₹2.4 L", d: "3BHK full automation", f: ["Lighting, climate & curtains", "Smart lock + video doorbell", "Mesh Wi-Fi & Cat-6", "Scene programming"], hot: true },
    { n: "Villa", pr: "Custom", d: "Independent homes", f: ["KNX / wired backbone", "Multi-zone audio", "CCTV & perimeter", "Annual service"] },
  ];
  return (
    <section id="packages" className="bg-[#f5f4f0] px-5 py-24 font-red-hat">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-4xl font-black tracking-tight text-[#16153a] md:text-5xl">Packages</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {k.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className={`flex flex-col rounded-3xl p-8 ${x.hot ? "bg-[#4338ca] text-white" : "bg-white text-[#16153a]"}`}>
              <p className="text-sm font-semibold opacity-70">{x.d}</p>
              <h3 className="mt-2 text-2xl font-black">{x.n}</h3>
              <p className="mt-4 text-4xl font-black">{x.pr}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {x.f.map((f) => (
                  <li key={f} className="flex items-center justify-between gap-3">
                    {f} <Toggle on />
                  </li>
                ))}
              </ul>
              <a href="#consult" className={`mt-8 rounded-2xl py-3 text-center font-semibold ${x.hot ? "bg-white text-[#4338ca]" : "bg-[#16153a] text-white"}`}>
                Get a quote
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="bg-white px-5 py-24 font-red-hat">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-[#16153a] md:text-5xl">Free 45-minute home audit</h2>
          <p className="mt-4 text-[#16153a]/65">An engineer walks your home, checks your wiring readiness and leaves you with a written plan and fixed quote.</p>
          <Reveal variant="clip" className="mt-8">
            <Photo photo={p.cta} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[16/10] rounded-3xl" />
          </Reveal>
        </div>
        <ContactForm
          className="self-center rounded-3xl bg-[#f5f4f0] p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "home", label: "Home type", type: "select", options: ["2BHK apartment", "3BHK apartment", "4BHK+ / penthouse", "Independent villa", "Office"], required: true, half: true },
            { name: "stage", label: "Stage", type: "select", options: ["Under construction", "Interiors in progress", "Already living in"], required: true, half: true },
          ]}
          inputClassName="rounded-2xl border-0 bg-white px-4 py-3 text-[#16153a] shadow-sm"
          labelClassName="text-sm font-semibold text-[#16153a]"
          buttonClassName="w-full rounded-2xl bg-[#4338ca] py-4 font-semibold text-white"
          submitLabel="Book my audit"
          successTitle="Audit requested ✓"
          successMessage="Our team will message you on WhatsApp to pick a slot."
        />
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ["Walkthrough", "A 45-minute home visit to map rooms, switches and what you want automated.", "md:col-span-3", "bg-[#ffd98a]"],
    ["Design", "A room-by-room plan in the app, with a fixed price before anything is drilled.", "md:col-span-2", "bg-[#c9c5ff]"],
    ["Install", "Retrofit smart switches into existing boxes. No re-plastering in most homes.", "md:col-span-2", "bg-[#a9ecff]"],
    ["Handover", "We set up scenes, voice control and family access, then train everyone.", "md:col-span-3", "bg-[#ffb39b]"],
  ];
  return (
    <section id="how" className="overflow-clip bg-white px-5 py-24 font-red-hat text-[#16153a] md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-4xl text-5xl leading-[0.95] font-black tracking-[-0.035em] md:text-7xl">From walkthrough to “lights off” in a week</h2>
        {/* drawn like a floor plan: four rooms, thick walls, door gaps */}
        <ol className="mt-14 grid gap-3 rounded-[2rem] bg-[#16153a] p-3 md:grid-cols-5">
          {steps.map(([t, d, span, bg], i) => (
            <li key={t} className={`group relative min-h-[17rem] overflow-hidden rounded-xl p-7 ${span} ${bg}`}>
              <span className="absolute -right-3 -bottom-14 text-[13rem] leading-none font-black opacity-15 transition-transform duration-700 group-hover:-translate-y-4" aria-hidden>{[1, 2, 4, 6][i]}</span>
              <svg viewBox="0 0 80 80" className="absolute top-0 right-10 size-16" fill="none" stroke="#16153a" strokeWidth="3" aria-hidden><path d="M0 0v60A60 60 0 0 0 60 0" strokeDasharray="5 5" /></svg>
              <p className="w-fit rounded-full bg-[#16153a] px-3 py-1 text-xs font-bold text-white">Day {[1, 2, 4, 6][i]}</p>
              <h3 className="mt-16 text-4xl font-black tracking-tight">{t}</h3>
              <p className="mt-2 max-w-sm">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Voices() {
  return (
    <section id="voices" className="bg-[#16153a] px-5 py-24 font-red-hat text-white">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
        {[
          ["“Goodnight” turns off 23 lights, locks the door and sets the AC to 26°. My dad uses it more than I do.", "Ritika & Sameer", "3BHK, Wakad"],
          ["They kept our old switch plates and made them smart. Nobody can tell, except the electricity bill.", "Farhan Q.", "Villa, Baner"],
        ].map(([q, n, h], i) => (
          <Reveal key={n} delay={i * 0.1} as="figure" className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
            <div className="flex items-center gap-2 text-xs text-white/60">
              <span className="size-2 rounded-full bg-[#4ade80]" aria-hidden /> Scene active
            </div>
            <blockquote className="mt-5 text-2xl font-bold leading-snug">{q}</blockquote>
            <figcaption className="mt-6 text-sm text-white/60">
              {n} · {h}
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#16153a] px-5 py-14 font-red-hat text-white/60">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold text-white">circuit house</p>
          <p className="mt-2 text-sm">Smart homes, wired right. Experience centre open Tue–Sun.</p>
        </div>
        <p className="text-sm">Plot 22, Road No. 36, Jubilee Hills, Hyderabad 500033</p>
        <div className="flex items-start gap-3 text-sm md:justify-end">
          <a href="tel:+914048881122" className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">040 4888 1122</a>
          <a href="mailto:hello@circuithouse.in" className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">Email us</a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs text-white/40">© 2026 Circuit House Automation Pvt. Ltd.</p>
    </footer>
  );
}

export default function Plumber06() {
  return (
    <div className="bg-[#f5f4f0]">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Scenes />
        <Packages />
        <HowItWorks />
        <Voices />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
