import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Flow Yoga Loft — "Mindful Minimal": sand & olive, Cormorant + Manrope, weekly schedule tabs. */

const p = getPhotos("gym-02");
const links = [
  { label: "Practice", href: "#practice" },
  { label: "Schedule", href: "#schedule" },
  { label: "Teachers", href: "#teachers" },
  { label: "Visit", href: "#visit" },
];

const week: Record<string, [string, string, string, string][]> = {
  Mon: [["6:30", "Hatha Flow", "Meera", "60 min"], ["8:00", "Gentle Yin", "Anaya", "75 min"], ["18:30", "Vinyasa", "Kiara", "60 min"]],
  Tue: [["6:30", "Ashtanga Primary", "Kiara", "90 min"], ["12:30", "Lunch Flow", "Meera", "45 min"], ["19:00", "Restorative", "Anaya", "60 min"]],
  Wed: [["6:30", "Hatha Flow", "Meera", "60 min"], ["18:30", "Pranayama & Meditation", "Anaya", "45 min"], ["19:30", "Vinyasa", "Kiara", "60 min"]],
  Thu: [["6:30", "Ashtanga Mysore", "Kiara", "90 min"], ["8:00", "Prenatal", "Meera", "60 min"], ["19:00", "Yin & Sound", "Anaya", "75 min"]],
  Fri: [["6:30", "Vinyasa", "Kiara", "60 min"], ["18:00", "Slow Flow", "Meera", "60 min"]],
  Sat: [["8:00", "Community Flow", "All teachers", "90 min"], ["10:00", "Beginners' Foundations", "Meera", "75 min"]],
  Sun: [["8:30", "Yin & Sound Bath", "Anaya", "90 min"]],
};

function Header() {
  return (
    <header className="bg-[#f2ece1] font-manrope">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
        <a href="#top" className="font-cormorant text-3xl text-[#2d2a22] italic">flow</a>
        <nav aria-label="Primary" className="hidden gap-10 text-xs tracking-[0.3em] text-[#2d2a22]/70 uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#6b7046]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#2d2a22]" panelClassName="bg-[#f2ece1] text-[#2d2a22]" linkClassName="font-cormorant text-3xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  /* The studio window breathes: in for five, out for five. */
  return (
    <section id="top" className="relative overflow-clip bg-[#f2ece1] px-6 text-[#2d2a22]">
      <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col items-center justify-center py-20">
        <div className="relative grid aspect-square w-[min(88vw,72svh)] place-items-center">
          {[0, 1, 2].map((i) => (
            <span key={i} className="absolute rounded-full border border-[#6b7046]/35 bg-[#6b7046]/[0.06] animate-[breathe_10s_ease-in-out_infinite]" style={{ inset: `${-14 - i * 13}%`, animationDelay: `${i * 0.35}s` }} aria-hidden />
          ))}
          <div className="absolute inset-0 animate-[breathe_10s_ease-in-out_infinite] overflow-hidden rounded-full">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 72vh, 88vw" frameClassName="size-full" />
            <div className="absolute inset-0 bg-[#2d2a22]/35" />
          </div>
          <h1 className="absolute top-1/2 left-1/2 w-[96vw] -translate-1/2 text-center font-cormorant text-[clamp(3.4rem,11.5vw,11rem)] leading-[0.86] font-light tracking-[-0.03em] text-white [text-shadow:0_2px_30px_#2d2a2299]">
            <SplitWords text="Breathe in." className="block md:-translate-x-[16%]" />
            <SplitWords text="Slow down." className="block italic" delay={0.9} />
            <SplitWords text="Arrive." className="block md:translate-x-[20%]" delay={1.8} />
          </h1>
        </div>
      </div>
      <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-6 pb-20 font-manrope md:-mt-28 md:flex-row md:items-end">
        <p className="max-w-xs leading-relaxed text-[#2d2a22]/85">A quiet loft above Indiranagar&apos;s 12th Main. Small classes of no more than twelve, natural light, and teachers who know your name.</p>
        <a href="#visit" className="w-fit rounded-full bg-[#5c613b] px-7 py-3.5 text-sm tracking-widest text-[#f2ece1] uppercase transition hover:bg-[#2d2a22]">First class free</a>
      </div>
    </section>
  );
}

function Practice() {
  const s = [
    { t: "Hatha & Vinyasa", d: "Steady, breath-led movement for every level.", photo: p.s.yoga },
    { t: "Yin & Restorative", d: "Long, supported holds that quieten the nervous system.", photo: p.s.coaching },
    { t: "Pranayama", d: "Breathwork and meditation, morning and evening.", photo: p.gallery[0] },
  ];
  return (
    <section id="practice" className="overflow-clip bg-[#e9e1d2] px-6 py-24 text-[#2d2a22] md:py-40">
      <h2 className="sr-only">The practice</h2>
      <div className="mx-auto max-w-7xl space-y-24 md:space-y-10">
        {s.map((x, i) => (
          <article key={x.t} className={`relative flex flex-col items-center gap-6 md:gap-0 ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
            <div className="fx-rise relative w-[78%] shrink-0 md:w-[36%]" style={vars({ "--fx-y": "90px" })}>
              <span className="absolute -inset-5 rounded-full border border-[#6b7046]/40" aria-hidden />
              <Photo photo={x.photo} sizes="(min-width:768px) 36vw, 78vw" frameClassName="aspect-[3/4] rounded-full" />
            </div>
            <div className={`relative z-10 text-center ${i % 2 ? "md:mr-[2vw] md:text-right" : "md:ml-[4vw] md:text-left"}`}>
              <h3 className="font-cormorant text-6xl leading-[0.9] font-light tracking-[-0.03em] md:text-[8.6vw]">{x.t.split(" & ").map((w, k) => (<span key={w} className={`block ${k ? "italic" : ""}`}>{k ? "& " : ""}{w}</span>))}</h3>
              <p className={`mx-auto mt-5 max-w-xs font-manrope text-lg text-[#2d2a22]/80 ${i % 2 ? "md:mr-0 md:ml-auto" : "md:mr-0 md:ml-0"}`}>{x.d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Schedule() {
  return (
    <section id="schedule" className="bg-[#f2ece1] px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-cormorant text-5xl text-[#2d2a22] italic">This week</h2>
        <Tabs
          listClassName="mt-10 mb-8 justify-center gap-1"
          tabClassName="rounded-full px-4 py-2 font-manrope text-sm text-[#2d2a22]/60"
          activeClassName="text-[#f2ece1]!"
          indicatorClassName="rounded-full bg-[#6b7046]"
          tabs={Object.entries(week).map(([day, rows]) => ({
            label: day,
            content: (
              <ul className="divide-y divide-[#2d2a22]/10 border-y border-[#2d2a22]/10 font-manrope">
                {rows.map(([time, cls, teacher, len]) => (
                  <li key={time + cls} className="grid grid-cols-12 items-center gap-2 py-5">
                    <span className="col-span-2 text-[#6b7046]">{time}</span>
                    <span className="col-span-6 font-cormorant text-2xl text-[#2d2a22] md:col-span-5">{cls}</span>
                    <span className="col-span-4 text-sm text-[#2d2a22]/60 md:col-span-3">{teacher}</span>
                    <span className="hidden text-right text-sm text-[#2d2a22]/60 md:col-span-2 md:block">{len}</span>
                  </li>
                ))}
              </ul>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="relative h-[70svh] overflow-hidden">
      <Parallax offset={60} className="absolute inset-0">
        <Photo photo={p.gallery[1]} sizes="100vw" frameClassName="absolute inset-0" />
      </Parallax>
      <div className="absolute inset-0 grid place-items-center bg-[#2d2a22]/40 px-6">
        <p className="max-w-3xl text-center font-cormorant text-[clamp(2rem,4.5vw,3.6rem)] leading-tight text-[#f2ece1] italic">&ldquo;Yoga is not about touching your toes. It is what you learn on the way down.&rdquo;</p>
      </div>
    </section>
  );
}

function Teachers() {
  const t = [
    { n: "Meera Iyer", r: "Hatha · Prenatal · 500 hr RYT" },
    { n: "Kiara Sethi", r: "Ashtanga · Vinyasa · Mysore style" },
    { n: "Anaya Rao", r: "Yin · Sound · Meditation" },
  ];
  return (
    <section id="teachers" className="bg-[#f2ece1] px-6 py-28">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        {t.map((x, i) => (
          <Reveal key={x.n} delay={i * 0.1}>
            <Photo photo={p.team[i]} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/5]" className="grayscale-[0.3]" />
            <h3 className="mt-5 font-cormorant text-3xl text-[#2d2a22]">{x.n}</h3>
            <p className="font-manrope text-xs tracking-[0.2em] text-[#6b7046] uppercase">{x.r}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="bg-[#6b7046] px-6 py-28 text-[#f2ece1]">
      <div className="mx-auto grid max-w-5xl gap-14 md:grid-cols-2">
        <div>
          <h2 className="font-cormorant text-5xl italic">Your first class is on us.</h2>
          <p className="mt-6 font-manrope text-[#f2ece1]/80">Mats, blocks and bolsters provided. Arrive ten minutes early; we&apos;ll have tea ready.</p>
          <dl className="mt-10 space-y-4 font-manrope text-sm">
            <div><dt className="text-xs tracking-[0.3em] uppercase opacity-60">Address</dt><dd>3rd floor, 812 12th Main, HAL 2nd Stage, Indiranagar, Bengaluru</dd></div>
            <div><dt className="text-xs tracking-[0.3em] uppercase opacity-60">Class packs</dt><dd>Drop-in ₹900 · 10 classes ₹7,500 · Unlimited ₹6,000/month</dd></div>
          </dl>
        </div>
        <ContactForm
          className="font-manrope"
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "class", label: "Which class?", type: "select", options: ["Hatha Flow", "Vinyasa", "Gentle Yin", "Beginners' Foundations", "Not sure yet"], required: true },
          ]}
          labelClassName="text-xs tracking-[0.25em] uppercase text-[#f2ece1]/70"
          inputClassName="border-0 border-b border-[#f2ece1]/40 bg-transparent px-0 py-3 text-[#f2ece1] focus:border-[#f2ece1]"
          buttonClassName="rounded-full bg-[#f2ece1] px-10 py-4 text-sm tracking-widest text-[#2d2a22] uppercase"
          submitLabel="Reserve my mat"
          successTitle="Namaste 🙏"
          successMessage="Your mat is reserved. We'll send a gentle reminder the evening before."
        />
      </div>
    </section>
  );
}

function FirstClass() {
  const tips = [
    ["Arrive 10 minutes early", "Time to settle, meet your teacher and mention any injuries.", "md:mt-0"],
    ["Eat light", "A small snack two hours before is plenty. Practice feels better on an easy stomach.", "md:mt-44"],
    ["Wear what moves", "Soft, close-fitting clothes. We practise barefoot.", "md:mt-0"],
    ["Bring nothing", "Mats, blocks, straps and bolsters are washed and ready for you.", "md:mt-44"],
  ];
  return (
    <section id="first-class" className="overflow-clip bg-[#f2ece1] px-6 py-28 text-[#2d2a22]">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-cormorant text-6xl font-light italic md:text-8xl">Your first class</h2>
        <p className="mx-auto mt-4 max-w-xl text-center font-manrope text-[#2d2a22]/80">A few gentle notes, so you can simply arrive and breathe.</p>
        {/* one long breath, drawn as you scroll */}
        <div className="relative mt-20">
          <svg viewBox="0 0 1200 420" preserveAspectRatio="none" className="absolute -inset-x-6 top-0 hidden h-[26rem] w-[calc(100%+3rem)] md:block" fill="none" aria-hidden>
            <path className="fx-draw" pathLength={1} d="M0 210C50 210 90 20 150 20S330 230 450 230 650 20 750 20 930 230 1050 230 1160 160 1200 120" stroke="#6b7046" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
            {tips.map(([t, d, mt], i) => (
              <li key={t} className={`text-center font-manrope ${mt}`}>
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#5c613b] font-cormorant text-3xl text-[#f2ece1] italic">{i + 1}</span>
                <h3 className="mt-5 font-cormorant text-3xl md:text-4xl">{t}</h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-[#2d2a22]/80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f2ece1] px-6 py-14 text-center font-manrope text-xs tracking-[0.2em] text-[#2d2a22]/60 uppercase">
      <p className="font-cormorant text-5xl tracking-normal text-[#2d2a22] normal-case italic">flow</p>
      <p className="mt-4">
        <a href="tel:+918041127788" className="hover:text-[#6b7046]">080 4112 7788</a> · <a href="mailto:hello@flowyogaloft.in" className="hover:text-[#6b7046]">hello@flowyogaloft.in</a>
      </p>
      <p className="mt-6">© 2026 Flow Yoga Loft</p>
    </footer>
  );
}

export default function Gym02() {
  return (
    <div className="bg-[#f2ece1]">
      <Header />
      <main>
        <Hero />
        <Practice />
        <Schedule />
        <Quote />
        <Teachers />
        <FirstClass />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
