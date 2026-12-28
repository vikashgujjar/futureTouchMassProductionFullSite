import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Knockout Boxing Club — "Fight Poster": cream paper, red & black, Bebas + Oswald poster type. */

const p = getPhotos("gym-05");
const links = [
  { label: "Fight card", href: "#card" },
  { label: "Classes", href: "#classes" },
  { label: "Coaches", href: "#coaches" },
  { label: "Sign up", href: "#signup" },
];

function Header() {
  return (
    <header className="border-b-8 border-double border-[#121212] bg-[#efe5d2] font-oswald">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-bebas text-3xl tracking-wider text-[#121212]">Knockout <span className="text-[#c8102e]">B.C.</span></a>
        <nav aria-label="Primary" className="hidden gap-8 tracking-widest text-[#121212] uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c8102e]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#121212]" panelClassName="bg-[#c8102e] text-[#efe5d2]" linkClassName="font-bebas text-7xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-[#c8102e] text-[#efe5d2]">
      {/* poster sunburst */}
      <div className="fx-orbit absolute top-1/2 left-1/2 size-[190vmax] -translate-1/2 bg-[repeating-conic-gradient(#a90c25_0_7.5deg,#c8102e_7.5deg_15deg)]" style={vars({ "--fx-t": "140s" })} aria-hidden />
      <div className="relative mx-auto min-h-[92svh] max-w-[1500px] px-5 pt-10 pb-24">
        <p className="text-center font-oswald text-sm tracking-[0.35em] uppercase md:text-lg">★ Boxing in Bandra since 1994 ★</p>
        <h1 className="relative z-10 mt-2 text-center font-bebas leading-[0.78]">
          <Reveal as="span" variant="left" className="block text-[clamp(5rem,min(18vw,26vh),18rem)] [text-shadow:6px_6px_0_#121212]">Step into</Reveal>
          <Reveal as="span" variant="right" delay={0.1} className="block text-[clamp(5rem,min(18vw,26vh),18rem)] text-[#121212] [text-shadow:5px_5px_0_#efe5d2]">the ring</Reveal>
        </h1>
        <div className="relative z-20 mx-auto -mt-[1vw] w-[min(100%,58rem)]">
          <Reveal variant="scale"><Photo photo={p.hero} priority sizes="(min-width:960px) 58rem, 100vw" frameClassName="aspect-[2/1] border-[10px] border-[#121212]" className="contrast-125 grayscale" /></Reveal>
          {/* the ropes */}
          <div className="absolute inset-y-6 -inset-x-[60vw]" aria-hidden>
            {["#efe5d2", "#c8102e", "#efe5d2"].map((c, i) => (<span key={i} className="fx-bob absolute inset-x-0 h-2.5 shadow-[0_5px_6px_#0007] md:h-3.5" style={{ top: `${28 + i * 26}%`, background: c, ...vars({ "--fx-y": `${3 + i * 2}px`, "--fx-t": `${2.2 + i * 0.4}s` }) }} />))}
          </div>
          {/* a heavy bag hangs beside the ring */}
          <div className="fx-sway absolute -top-[60vh] -right-[13vw] hidden w-28 flex-col items-center lg:flex" style={vars({ "--fx-deg": "7deg", "--fx-t": "2.6s", "--fx-o": "50% 0%" })} aria-hidden>
            <span className="h-[56vh] w-1 bg-[repeating-linear-gradient(#121212_0_8px,#777_8px_12px)]" />
            <span className="grid h-72 w-28 place-items-center rounded-[2.5rem] border-4 border-[#121212] bg-[linear-gradient(90deg,#000,#3a3a3a_35%,#111)]"><span className="-rotate-90 font-bebas text-4xl whitespace-nowrap text-[#efe5d2]">Est. 1994</span></span>
          </div>
        </div>
        <div className="relative z-20 mx-auto mt-8 flex max-w-[58rem] flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-oswald text-lg tracking-widest uppercase">Beginners · Amateurs · Pros · Six days a week</p>
          <a href="#signup" className="bg-[#121212] px-8 py-3 font-bebas text-3xl tracking-wider transition hover:bg-[#efe5d2] hover:text-[#121212]">First round free</a>
        </div>
      </div>
    </section>
  );
}

function Card() {
  const bouts = [
    ["6:00 AM", "Fundamentals", "Your bad habits"],
    ["7:30 AM", "Bag & pads", "Your excuses"],
    ["6:30 PM", "Technical sparring", "Your comfort zone"],
    ["8:00 PM", "Fight conditioning", "Your limits"],
  ];
  return (
    <section id="card" className="overflow-clip bg-[#121212] py-24 text-[#efe5d2]">
      <h2 className="text-center font-bebas text-8xl leading-none md:text-[13vw]">Tonight&apos;s <span className="text-[#ef2b48]">fight card</span></h2>
      {/* red corner against black corner */}
      <ul className="mt-8">
        {bouts.map(([time, a, b]) => (
          <li key={time} className="relative grid border-b-4 border-[#121212] md:grid-cols-2">
            <Reveal variant="left" className="bg-[#c8102e] py-5 pr-5 pl-5 md:pr-28 md:text-right">
              <span className="font-bebas text-5xl md:text-7xl">{a}</span>
              <span className="block font-oswald text-sm tracking-widest">{time}</span>
            </Reveal>
            <Reveal variant="right" className="flex items-center bg-[#efe5d2] py-5 pr-5 pl-5 text-[#121212] md:pl-28">
              <span className="font-bebas text-5xl line-through decoration-[#c8102e] decoration-4 md:text-7xl">{b}</span>
            </Reveal>
            <span className="absolute top-1/2 left-1/2 hidden size-24 -translate-1/2 rotate-[-8deg] place-items-center rounded-full border-4 border-[#efe5d2] bg-[#121212] font-bebas text-4xl md:grid">VS.</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Classes() {
  const c = [
    { t: "Boxing 101", d: "Stance, guard, jab-cross. 6-week course for absolute beginners.", pr: "₹6,000", photo: p.s.boxing },
    { t: "Fight Fit", d: "Rounds of bag, skipping and conditioning. No contact.", pr: "₹4,500/mo", photo: p.s.hiit },
    { t: "Amateur Squad", d: "Sparring and bout prep for state-level competition.", pr: "₹7,500/mo", photo: p.s.coaching },
  ];
  return (
    <section id="classes" className="bg-[#efe5d2] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-bebas text-8xl leading-none text-[#121212]">Classes</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {c.map((x, i) => (
            <Reveal key={x.t} variant="up" delay={i * 0.1} className="border-4 border-[#121212] bg-[#f7f0e2]">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3] border-b-4 border-[#121212]" className="contrast-125 grayscale sepia-[0.3]" />
              <div className="p-5 text-center">
                <h3 className="font-bebas text-5xl text-[#c8102e]">{x.t}</h3>
                <p className="mt-2 font-oswald text-[#121212]/75">{x.d}</p>
                <p className="mt-4 font-bebas text-3xl text-[#121212]">{x.pr}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coaches() {
  const c = [
    { n: "\"Iron\" Rahul Shetty", r: "Head coach · former national-level boxer", photo: p.team[0] },
    { n: "Fatima \"Flash\" Khan", r: "Women's programme · head of women's boxing", photo: p.gallery[0] },
    { n: "Joseph D'Souza", r: "Founder · coaching since 1994", photo: p.team[1] },
  ];
  return (
    <section id="coaches" className="bg-[#c8102e] px-5 py-24 text-[#efe5d2]">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-bebas text-8xl leading-none">In your corner</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {c.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1}>
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[3/4] border-4 border-[#121212]" className="contrast-125 grayscale" />
              <h3 className="mt-4 font-bebas text-4xl">{x.n}</h3>
              <p className="font-oswald tracking-wider uppercase opacity-80">{x.r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Signup() {
  return (
    <section id="signup" className="bg-[#efe5d2] px-5 py-24">
      <div className="mx-auto max-w-3xl border-8 border-double border-[#121212] p-8 md:p-12">
        <h2 className="text-center font-bebas text-7xl leading-none text-[#121212]">Sign the <span className="text-[#c8102e]">contract</span></h2>
        <p className="mt-2 text-center font-oswald tracking-widest text-[#121212]/60 uppercase">Your first round is free. Gloves &amp; wraps provided.</p>
        <ContactForm
          className="mt-10 font-oswald"
          fields={[
            { name: "name", label: "Fighter name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "class", label: "Class", type: "select", options: ["Boxing 101", "Fight Fit", "Amateur Squad"], required: true, half: true },
            { name: "weight", label: "Weight (kg)", type: "number", half: true },
          ]}
          labelClassName="tracking-widest text-[#121212] uppercase"
          inputClassName="border-b-4 border-[#121212] bg-transparent px-1 py-2 text-lg text-[#121212] focus:border-[#c8102e]"
          buttonClassName="w-full bg-[#121212] py-4 font-bebas text-3xl tracking-wider text-[#efe5d2] hover:bg-[#c8102e]"
          submitLabel="Ding ding!"
          successTitle="Welcome to the club."
          successMessage="Coach Rahul will call you before your first round."
        />
      </div>
    </section>
  );
}

function Rules() {
  const r = [
    "Respect the coach, respect your partner",
    "Wraps on before you touch a bag",
    "No ego in sparring, ever",
    "Mouthguard in the ring, no exceptions",
    "Wipe the gloves, wipe the mat",
    "Leave it all in the gym",
  ];
  return (
    <section id="rules" className="bg-[#121212] px-5 py-24 text-[#efe5d2]">
      <div className="mx-auto max-w-6xl">
        <p className="font-oswald text-sm tracking-[0.4em] text-[#c8102e] uppercase">House rules</p>
        <h2 className="font-bebas text-8xl leading-none">Rules of the club</h2>
        <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
          {r.map((x, i) => (
            <Reveal as="li" key={x} variant="left" delay={i * 0.06} className="flex items-baseline gap-6 border-b border-[#efe5d2]/20 py-5">
              <span className="font-bebas text-5xl text-[#c8102e]">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-oswald text-xl uppercase">{x}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Fees() {
  const f = [
    ["Day pass", "₹500", "One session, gloves provided", "Row A"],
    ["Monthly", "₹4,500", "Unlimited classes and open gym", "Ringside"],
    ["Fight team", "₹7,500", "Sparring, pad work and corner on fight night", "Corner"],
  ];
  return (
    <section id="fees" className="overflow-clip bg-[#efe5d2] px-5 py-24 text-[#121212]">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-bebas text-8xl leading-none md:text-[11rem]">Ticket <span className="text-[#c8102e]">prices</span></h2>
        <ul className="mt-10 space-y-5">
          {f.map(([n, pr, d, seat], i) => (
            <li key={n} style={{ marginLeft: `${i * 3}%` }}>
              <Reveal variant="left" delay={i * 0.1} className="group flex drop-shadow-[6px_8px_0_#12121255]">
                <div className="flex flex-1 flex-col justify-between gap-2 bg-[#121212] p-6 text-[#efe5d2] [mask-image:radial-gradient(circle_14px_at_100%_0,transparent_98%,#000),radial-gradient(circle_14px_at_100%_100%,transparent_98%,#000)] [mask-composite:intersect] md:flex-row md:items-center md:p-8">
                  <div><h3 className="font-bebas text-5xl leading-none md:text-7xl">{n}</h3><p className="mt-1 font-oswald uppercase">{d}</p></div>
                  <p className="font-bebas text-6xl leading-none text-[#ff5a72] md:text-8xl">{pr}</p>
                </div>
                <div className="grid w-20 place-items-center border-l-4 border-dashed border-[#efe5d2] bg-[#c8102e] text-[#efe5d2] transition duration-500 group-hover:translate-x-3 group-hover:rotate-3 md:w-32"><span className="-rotate-90 font-bebas text-2xl whitespace-nowrap md:text-4xl">{seat}</span></div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#121212] px-5 py-10 text-center font-oswald text-sm tracking-widest text-[#efe5d2]/60 uppercase">
      <p className="font-bebas text-5xl tracking-wider text-[#efe5d2]">Knockout <span className="text-[#c8102e]">Boxing Club</span></p>
      <p className="mt-3">Behind St. Andrew&apos;s Church, Hill Road, Bandra West, Mumbai · <a href="tel:+912226401994" className="hover:text-[#c8102e]">022 2640 1994</a></p>
      <p className="mt-4 text-xs">© 2026 · Protect yourself at all times</p>
    </footer>
  );
}

export default function Gym05() {
  return (
    <div className="bg-[#efe5d2]">
      <Header />
      <main>
        <Hero />
        <Card />
        <Classes />
        <Coaches />
        <Rules />
        <Fees />
        <Signup />
      </main>
      <Footer />
    </div>
  );
}
