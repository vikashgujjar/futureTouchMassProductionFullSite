import { Baby, Heart, Smile, Star, Sun, Syringe } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Little Sprouts Pediatrics — "Playful Pediatric": sunny yellow, sky blue, floating shapes, chunky rounded cards. Fredoka. */

const p = getPhotos("clinic-05");
const links = [
  { label: "Care", href: "#care" },
  { label: "Vaccines", href: "#vaccines" },
  { label: "Our team", href: "#team" },
  { label: "Book", href: "#book" },
];

const vaccines = [
  ["Birth", "BCG, OPV-0, Hep B-1", "bg-[#ffe27a]"],
  ["6 weeks", "DTaP, IPV, Hib, Hep B, PCV, Rotavirus", "bg-[#bfe3ff]"],
  ["10 weeks", "DTaP, IPV, Hib, PCV, Rotavirus", "bg-[#ffd0dc]"],
  ["14 weeks", "DTaP, IPV, Hib, PCV, Rotavirus", "bg-[#c9f2c7]"],
  ["9 months", "MMR-1, Typhoid conjugate", "bg-[#ffe27a]"],
  ["12 – 15 months", "Hep A, Varicella, MMR-2, PCV booster", "bg-[#bfe3ff]"],
];

function Header() {
  return (
    <header className="bg-[#fffbea] font-fredoka">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#top" className="flex items-center gap-2 text-2xl font-semibold text-[#1f2d4d]">
          <span className="grid size-11 rotate-[-8deg] place-items-center rounded-2xl bg-[#3aa0ff] text-white"><Baby className="size-6" aria-hidden /></span>
          Little <span className="text-[#3aa0ff]">Sprouts</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-lg font-medium text-[#1f2d4d] md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#3aa0ff]">{l.label}</a>)}
          <a href="#book" className="rounded-full border-b-4 border-[#1f6fc0] bg-[#3aa0ff] px-6 py-2.5 text-white hover:translate-y-0.5 hover:border-b-2">Book a visit</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#1f2d4d]" panelClassName="rounded-t-[2.5rem] bg-[#fffbea] text-[#1f2d4d]" linkClassName="text-3xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[linear-gradient(#8fd0ff,#d8f0ff_70%)] px-5 pt-8 pb-56 font-fredoka md:px-8 md:pb-64">
      <svg viewBox="0 0 200 200" className="fx-orbit absolute -top-14 -left-14 w-56 md:w-80" style={vars({ "--fx-t": "40s" })} aria-hidden>
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 8l9 26h-18Z" fill="#ffcc33" transform={`rotate(${i * 30} 100 100)`} />)}<circle cx="100" cy="100" r="58" fill="#ffcc33" />
      </svg>
      {[[14, 26, 0], [34, 34, 12], [5, 42, 25]].map(([t, d, o], i) => (
        <svg key={i} viewBox="0 0 220 90" className="absolute -z-10 w-40 animate-[van-cross_30s_linear_infinite] md:w-64" style={{ top: `${t}%`, animationDuration: `${d}s`, animationDelay: `-${o}s` }} aria-hidden><path d="M30 80a28 28 0 0 1 6-55 44 44 0 0 1 80-8 34 34 0 0 1 52 16 26 26 0 0 1 20 47Z" fill="#fff" /></svg>
      ))}
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-[clamp(3.6rem,9.4vw,9rem)] leading-[0.95] font-semibold text-[#1f2d4d]">
            Growing up{" "}
            <span className="my-1 flex gap-1.5 md:gap-2" aria-label="happy">
              {"happy".split("").map((c, i) => (
                <span key={i} className="fx-bob grid aspect-square w-[1.02em] place-items-center rounded-[0.2em] pb-[0.1em] text-[0.82em] text-white shadow-[0_0.08em_0_#1f2d4d]" style={{ background: ["#e8476b", "#1f7fd6", "#0c9a5b", "#e06a10", "#8a55d6"][i], ...vars({ "--fx-y": "-12px", "--fx-t": "1.4s", "--fx-d": `${i * 0.16}s` }) }} aria-hidden>{c}</span>
              ))}
            </span>{" "}
            &amp; healthy.
          </h1>
          <p className="mt-7 max-w-md text-xl text-[#1f2d4d]">A children&apos;s clinic where the waiting room is a playroom and the doctors speak fluent dinosaur.</p>
          <div className="mt-7 flex flex-wrap gap-3 text-lg font-medium">
            <a href="#book" className="rounded-full border-b-4 border-[#0f2c4d] bg-[#1f6fc0] px-7 py-3.5 text-white hover:translate-y-0.5 hover:border-b-2">Book an appointment</a>
            <a href="#vaccines" className="rounded-full border-b-4 border-[#c48f00] bg-[#ffcc33] px-7 py-3.5 text-[#1f2d4d] hover:translate-y-0.5 hover:border-b-2">Vaccine chart</a>
          </div>
        </div>
        {/* up, up and away */}
        <div className="fx-bob relative mx-auto w-full max-w-[27rem]" style={vars({ "--fx-y": "-26px", "--fx-t": "4s" })}>
          <div className="relative aspect-[1/1.08] overflow-hidden rounded-[50%_50%_46%_46%/48%_48%_52%_52%] border-[12px] border-[#ff8fab] shadow-[0_0_0_8px_#fff,0_30px_60px_#1f2d4d44]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 27rem, 90vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <svg viewBox="0 0 200 150" className="relative -mt-3 ml-[25%] w-1/2" aria-hidden>
            <path d="M34 0 68 74M166 0 132 74M78 8 84 74M122 8l-6 66" stroke="#1f2d4d" strokeWidth="4" />
            <circle cx="86" cy="60" r="15" fill="#b8733e" /><circle cx="75" cy="47" r="6" fill="#b8733e" /><circle cx="97" cy="47" r="6" fill="#b8733e" /><circle cx="81" cy="58" r="2" fill="#1f2d4d" /><circle cx="91" cy="58" r="2" fill="#1f2d4d" />
            <path d="M118 74c-4-24 6-34 16-30 12 4 6 14-2 14l2 16Z" fill="#0c9a5b" /><circle cx="131" cy="50" r="2" fill="#1f2d4d" />
            <path d="M58 72h84l-8 62a12 12 0 0 1-12 10H78a12 12 0 0 1-12-10Z" fill="#d99a4e" stroke="#1f2d4d" strokeWidth="4" /><path d="M62 94h76M65 116h70" stroke="#1f2d4d" strokeWidth="3" />
          </svg>
          <span className="absolute top-2 -right-1 rotate-12 rounded-2xl bg-[#c92f56] px-4 py-2 text-lg font-semibold text-white">Play area! 🧸</span>
        </div>
      </div>
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px -z-10 h-56 w-full md:h-64" aria-hidden>
        <path d="M0 120C240 20 480 40 760 130S1240 170 1440 70V260H0Z" fill="#9be08f" /><path d="M0 190C260 100 520 240 820 170S1260 110 1440 190V260H0Z" fill="#5fc46a" />
      </svg>
    </section>
  );
}

function Care() {
  const items = [
    [Baby, "Newborn care", "Weight checks, jaundice, feeding support and 24/7 nurse line for new parents.", "bg-[#bfe3ff]", p.gallery[0]],
    [Syringe, "Vaccinations", "Painless options, numbing patches and a sticker for every brave arm.", "bg-[#ffe27a]", p.s.pediatrics],
    [Smile, "Growth & development", "Milestone checks, speech and nutrition guidance, from 0 to 16 years.", "bg-[#ffd0dc]", p.gallery[5]],
    [Heart, "Sick visits", "Same-day appointments for fevers, coughs, tummy bugs and rashes.", "bg-[#c9f2c7]", p.gallery[2]],
  ] as const;
  return (
    <section id="care" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-fredoka text-5xl font-semibold text-[#1f2d4d]">How we care for your little ones</h2></Reveal>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2">
          {items.map(([Icon, t, d, bg, ph], i) => (
            <StaggerItem key={t} as="article" className={`grid grid-cols-[1fr_7rem] items-center gap-4 rounded-[2rem] p-6 sm:grid-cols-[1fr_9rem] ${bg} ${i % 2 ? "sm:rotate-1" : "sm:-rotate-1"}`}>
              <div className="font-fredoka">
                <Icon className="size-8 text-[#1f2d4d]" aria-hidden />
                <h3 className="mt-3 text-2xl font-semibold text-[#1f2d4d]">{t}</h3>
                <p className="mt-1 text-[#1f2d4d]/75">{d}</p>
              </div>
              <div className="relative aspect-square overflow-hidden rounded-full border-4 border-white">
                <Photo photo={ph} sizes="144px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Vaccines() {
  const dots = ["#e8476b", "#1f7fd6", "#e06a10", "#0c9a5b", "#8a55d6", "#c48f00"];
  return (
    <section id="vaccines" className="overflow-hidden bg-[#5fc46a] px-5 py-24 font-fredoka text-[#1f2d4d] md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-5xl font-semibold md:text-8xl">First-year vaccine chart</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-xl">As per IAP schedule. We&apos;ll send WhatsApp reminders before every due date.</p>
        {/* a board game: six squares to the finish */}
        <div className="relative mt-14">
          <svg viewBox="0 0 1100 560" preserveAspectRatio="none" className="absolute inset-0 hidden size-full md:block" aria-hidden>
            <path d="M180 140H920C1090 140 1090 420 920 420H180" fill="none" stroke="#fff3cf" strokeWidth="110" strokeLinecap="round" />
            <path d="M180 140H920C1090 140 1090 420 920 420H180" fill="none" stroke="#1f2d4d" strokeWidth="5" strokeDasharray="4 22" strokeLinecap="round" />
          </svg>
          <ol className="relative grid gap-5 md:grid-cols-3 md:gap-x-8 md:gap-y-12">
            {vaccines.map(([age, v], i) => (
              <li key={age} className={`flex min-h-64 flex-col items-center justify-center rounded-[2.5rem] border-[6px] border-white bg-[#fffbea] p-6 text-center shadow-[0_10px_0_#2d7d3a] transition-transform duration-500 hover:scale-105 hover:rotate-0 ${i % 2 ? "rotate-2" : "-rotate-2"} ${["", "", "", "md:order-6", "md:order-5", "md:order-4"][i]}`}>
                <span className="grid size-16 place-items-center rounded-full text-3xl font-semibold text-white" style={{ background: dots[i] }}>{i + 1}</span>
                <h3 className="mt-3 text-4xl font-semibold">{age}</h3>
                <p className="mt-1 text-lg leading-snug">{v}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Team() {
  const docs = [
    [p.team[0], "Dr. Pooja Nair", "Paediatrician · loves dinosaurs"],
    [p.team[1], "Dr. Karan Bhatia", "Neonatologist · magic-trick expert"],
    [p.team[2], "Dr. Shaan Rao", "Child nutrition · smoothie scientist"],
  ] as const;
  return (
    <section id="team" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-fredoka text-5xl font-semibold text-[#1f2d4d]">Say hello to our doctors</h2></Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {docs.map(([ph, n, d], i) => (
            <Reveal key={n} delay={i * 0.1} className="text-center font-fredoka">
              <div className={`relative mx-auto aspect-square w-56 overflow-hidden rounded-[2.5rem] border-8 ${["border-[#ffcc33]", "border-[#3aa0ff]", "border-[#ff8fab]"][i]}`}>
                <Photo photo={ph} sizes="224px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-[#1f2d4d]">{n}</h3>
              <p className="text-[#1f2d4d]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#ffcc33] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fredoka text-5xl font-semibold text-[#1f2d4d]">Book a visit</h2>
          <p className="mt-4 font-fredoka text-xl text-[#1f2d4d]/80">Mon – Sat 9am – 8pm · Sun 10am – 1pm<br />Koregaon Park, Pune</p>
          <p className="mt-6 flex items-center gap-2 font-fredoka text-lg text-[#1f2d4d]"><Star className="size-5 fill-[#1f2d4d]" aria-hidden /> Night fever? Our doctor-on-call line is open till midnight.</p>
        </Reveal>
        <ContactForm
          className="rounded-[2.5rem] border-b-8 border-[#1f6fc0] bg-white p-6 font-fredoka md:p-8"
          fields={[
            { name: "child", label: "Child's name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "text", required: true, half: true, placeholder: "e.g. 18 months" },
            { name: "parent", label: "Parent's phone", type: "tel", required: true },
            { name: "reason", label: "Visit for", type: "select", options: ["Vaccination", "Sick visit", "Growth check", "Newborn visit"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
          ]}
          labelClassName="text-base font-medium text-[#1f2d4d]"
          inputClassName="rounded-2xl border-2 border-[#1f2d4d]/10 bg-[#fffbea] px-4 py-3 text-[#1f2d4d] focus:border-[#3aa0ff]"
          buttonClassName="w-full rounded-full border-b-4 border-[#1f6fc0] bg-[#3aa0ff] py-4 text-lg font-semibold text-white hover:translate-y-0.5 hover:border-b-2"
          submitLabel="Book it! 🎈"
          successClassName="text-[#1f2d4d]"
          successTitle="Yay, you're booked!"
          successMessage="We'll send a reminder (and a colouring sheet) on WhatsApp."
        />
      </div>
    </section>
  );
}

function Comfort() {
  const c = [
    ["Play corner", "Blocks, books and a fish tank to make the wait fly by.", "#ffcc33"],
    ["Brave stickers", "Every vaccine earns a sticker and a spot on the brave wall.", "#3aa0ff"],
    ["Feeding room", "A quiet, private room for nursing and changing.", "#bfe3ff"],
    ["Sick & well rooms", "Separate waiting areas so healthy babies stay healthy.", "#ffcc33"],
  ];
  return (
    <section id="comfort" className="bg-white px-5 py-24 font-fredoka md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#1f2d4d]">Made for little ones</h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.map(([t, d, col]) => (
            <StaggerItem key={t} className="rounded-[2rem] border-4 border-[#1f2d4d] bg-white p-6 shadow-[6px_6px_0_#1f2d4d]">
              <div className="size-12 rounded-2xl" style={{ background: col }} />
              <h3 className="mt-4 text-2xl font-semibold text-[#1f2d4d]">{t}</h3>
              <p className="mt-2 text-[#1f2d4d]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#eaf5ff] px-5 py-24 font-fredoka md:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#1f2d4d]">Parent questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What if my child gets sick at night?", content: "Call our 24-hour paediatric helpline. A doctor will advise you and, if needed, meet you at our partner hospital's emergency." },
              { title: "Do you follow the national vaccine schedule?", content: "Yes, along with the Indian Academy of Pediatrics recommendations. We send reminders a week before each dose." },
              { title: "Can we book a newborn home visit?", content: "Yes, for babies in their first two weeks, within 8 km of the clinic." },
            ]}
            itemClassName="mb-3 rounded-3xl border-4 border-[#1f2d4d] bg-white"
            buttonClassName="px-6 py-4 text-lg font-semibold text-[#1f2d4d]"
            panelClassName="px-6 pb-5 text-[#1f2d4d]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f2d4d] px-5 py-10 font-fredoka text-white/65 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-2xl font-semibold text-white">Little <span className="text-[#3aa0ff]">Sprouts</span></p>
        <a href="tel:+912026154455" className="hover:text-[#ffcc33]">020 2615 4455</a>
        <p>© 2026 · Made with 💛 in Pune</p>
      </div>
    </footer>
  );
}

export default function Clinic05() {
  return (
    <div className="bg-[#fffbea]">
      <Header />
      <main>
        <Hero />
        <Care />
        <Vaccines />
        <Team />
        <Comfort />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
