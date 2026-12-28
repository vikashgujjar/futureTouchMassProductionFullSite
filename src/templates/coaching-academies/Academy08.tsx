import { Award, Globe2, Video } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { PlacementQuiz } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
/* LinguaPro Institute — "Global Language": crisp white, signal red, ink navy, CEFR level path. Red Hat Display + Fraunces. */

const p = getPhotos("academy-08");
const links = [
  { label: "Languages", href: "#languages" },
  { label: "Levels", href: "#levels" },
  { label: "Placement test", href: "#placement" },
  { label: "Enrol", href: "#enrol" },
];

const languages = [
  ["French", "Bonjour", "DELF / DALF", "#1d3557"],
  ["German", "Hallo", "Goethe-Zertifikat", "#e63946"],
  ["Spanish", "Hola", "DELE", "#f4a261"],
  ["Japanese", "こんにちは", "JLPT N5 – N2", "#2a9d8f"],
  ["Business English", "Hello", "Cambridge B2 / C1", "#457b9d"],
] as const;
const levels = [["A1", "Breakthrough", "Introduce yourself, order food"], ["A2", "Waystage", "Everyday conversations"], ["B1", "Threshold", "Travel, work, opinions"], ["B2", "Vantage", "Meetings, news, nuance"], ["C1", "Advanced", "Fluent professional use"]];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#1d3557]/10 bg-white/95 font-red-hat backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-black text-[#1d3557]">
          <span className="grid size-9 place-items-center rounded-full bg-[#e63946] text-white"><Globe2 className="size-5" aria-hidden /></span> LinguaPro
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1d3557]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#e63946]">{l.label}</a>)}
          <a href="#enrol" className="rounded-full bg-[#e63946] px-5 py-2.5 text-white hover:bg-[#1d3557]">Enrol now</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#1d3557]" panelClassName="bg-white text-[#1d3557] border-b border-[#1d3557]/10" linkClassName="text-2xl font-black" />
      </div>
    </header>
  );
}

function Hero() {
  const hello = [["Bonjour", "#1d3557", "#fff"], ["Hallo", "#e63946", "#fff"], ["¡Hola!", "#f4a261", "#1d3557"], ["こんにちは", "#2a9d8f", "#fff"]];
  return (
    <section id="top" className="relative overflow-hidden bg-[#ffe9d6] pt-6 pb-14 text-[#1d3557] md:pt-8 md:pb-20">
      {/* one bubble, four languages */}
      <div className="relative mx-3 grid h-[52vw] md:mx-10 md:h-[27vw]" aria-hidden>
        {hello.map(([w, bg, fg], i) => (
          <div key={w} className={`relative col-start-1 row-start-1 grid animate-[talk_10s_linear_infinite] place-items-center rounded-[4vw] ${i ? "opacity-0" : ""}`} style={{ background: bg, color: fg, animationDelay: `${i * 2.5 - (i ? 10 : 0)}s` }}>
            <span className={`font-fraunces leading-none font-semibold tracking-[-0.05em] whitespace-nowrap italic ${i === 3 ? "text-[17vw] md:text-[16vw]" : "text-[23vw] md:text-[22vw]"}`}>{w}</span>
            <span className="absolute top-full left-[9%] h-[9vw] w-[11vw] [clip-path:polygon(0_0,100%_0,10%_100%)] md:h-[5vw] md:w-[7vw]" style={{ background: bg }} />
          </div>
        ))}
      </div>
      <div className="mt-[11vw] grid items-end gap-10 px-5 md:mt-[3vw] md:grid-cols-[1.5fr_1fr] md:pr-10 md:pl-[21vw]">
        <h1 className="font-red-hat text-[clamp(3rem,7.4vw,8.4rem)] leading-[0.88] font-black tracking-[-0.055em]">Speak to the world. <span className="font-fraunces font-normal tracking-[-0.04em] text-[#c9202e] italic">Confidently.</span></h1>
        <div className="font-red-hat"><p className="text-xl leading-snug font-medium">French, German, Spanish, Japanese and Business English, from A1 to C1, with native-speaker teachers in Delhi and live online.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-lg font-bold"><a href="#placement" className="rounded-full bg-[#1d3557] px-7 py-4 text-white hover:bg-[#c9202e]">Find my level in 2 min</a><a href="#languages" className="rounded-full border-2 border-[#1d3557] px-7 py-4 hover:bg-[#1d3557] hover:text-white">Browse languages</a></div>
        </div>
      </div>
    </section>
  );
}

function Languages() {
  const more = ["Merci beaucoup", "Vielen Dank", "Muchas gracias", "ありがとう", "Thank you all"];
  return (
    <section id="languages" className="bg-white pt-20 text-[#1d3557] md:pt-28">
      <h2 className="px-5 font-red-hat text-[clamp(3.2rem,10vw,11.5rem)] leading-[0.84] font-black tracking-[-0.06em] md:px-10">Languages</h2>
      <div className="fx-panels mt-12 h-[125vh] flex-col [--fx-open:1.5] md:h-[38rem] md:flex-row md:[--fx-open:3]">
        {languages.map(([n, hello, exam], i) => (
          <article key={n} tabIndex={0} className="relative min-h-0 overflow-hidden outline-none" style={{ background: ["#1d3557", "#c9202e", "#f4a261", "#1f7a70", "#a8dadc"][i], color: i === 2 || i === 4 ? "#1d3557" : "#fff" }}>
            <p className="absolute top-[42%] left-1/2 -translate-1/2 font-fraunces text-[clamp(2.6rem,5.2vw,6rem)] leading-none tracking-[-0.03em] whitespace-nowrap italic md:-rotate-90" aria-hidden><span className="fx-shut">{hello}</span></p>
            <p className="absolute top-[40%] left-6 -translate-y-1/2 font-fraunces text-[clamp(2.8rem,6vw,7rem)] leading-[0.9] tracking-[-0.03em] italic md:left-8" aria-hidden><span className="fx-open block w-[86vw] md:w-[36vw]">{more[i]}</span></p>
            <div className="absolute right-2 bottom-5 left-5 font-red-hat md:bottom-8 md:left-8"><h3 className="text-2xl leading-none font-black tracking-[-0.03em] md:text-3xl">{n}</h3><p className="mt-1.5 text-base md:text-lg">{exam}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Levels() {
  const say = ["Un café, s'il vous plaît.", "Hier, je suis allée au marché avec ma sœur.", "À mon avis, on devrait partir plus tôt pour éviter la foule.", "Bien que le rapport soit clair, je crains que les chiffres ne soient contestés.", "Quoi qu'il en soit, nous aurions tout intérêt à nuancer nos propos avant de trancher."];
  return (
    <section id="levels" className="bg-[#eaf1fb] px-5 py-20 font-red-hat text-[#1d3557] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="max-w-[9em] text-[clamp(3rem,8.4vw,9.4rem)] leading-[0.86] font-black tracking-[-0.06em]">Hear yourself level up</h2>
        {/* the bubble grows with what you can say */}
        <ol className="mt-14 space-y-5">
          {levels.map(([c, n, d], i) => (
            <li key={c} className="grid items-center gap-x-8 gap-y-3 md:grid-cols-[3fr_1.1fr]">
              <Reveal variant="left" delay={0.05}>
                <p className={`relative rounded-[2rem] rounded-bl-none px-6 py-5 font-fraunces leading-[1.02] tracking-[-0.02em] italic md:px-9 md:py-7 ${["w-[62%] text-2xl md:w-[46%] md:text-4xl", "w-[74%] text-2xl md:w-[62%] md:text-4xl", "w-[86%] text-3xl md:w-[76%] md:text-5xl", "w-[94%] text-3xl md:w-[90%] md:text-5xl", "text-3xl md:text-6xl"][i]}`} style={{ background: ["#ffffff", "#ffd9b8", "#a8dadc", "#457b9d", "#c9202e"][i], color: i > 2 ? "#fff" : "#1d3557" }} lang="fr">{say[i]}</p>
              </Reveal>
              <div><h3 className="flex items-baseline gap-3 text-2xl font-black"><span className="font-fraunces text-5xl tracking-[-0.04em] text-[#c9202e]">{c}</span>{n}</h3><p className="text-lg">{d}, about {60 + i * 20} hours</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid gap-6 border-t-4 border-[#1d3557] pt-8 sm:grid-cols-3">
          {([[Video, "Live online or in-class", "Same teachers, same syllabus."], [Award, "Full mock exams", "Timed papers in real exam conditions."], [Globe2, "Conversation clubs", "Free Friday meetups for all levels."]] as const).map(([I, t, d]) => <div key={t} className="flex gap-4"><I className="size-8 shrink-0 text-[#c9202e]" aria-hidden /><div><h3 className="text-xl font-black">{t}</h3><p className="text-lg">{d}</p></div></div>)}
        </div>
      </div>
    </section>
  );
}

function Placement() {
  return (
    <section id="placement" className="bg-[#1d3557] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="font-red-hat text-5xl font-black text-white">Not sure where to start?</h2>
          <p className="mt-4 font-fraunces text-xl text-white/75 italic">Take our six-question French check and we&apos;ll suggest the right batch.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl"><Photo photo={p.gallery[5]} sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <Reveal variant="right" delay={0.1}><PlacementQuiz /></Reveal>
      </div>
    </section>
  );
}

function Teachers() {
  return (
    <section className="bg-white py-24">
      <div className="border-y border-[#1d3557]/10 py-5">
        <Marquee speed={40}>
          {["Merci", "Danke", "Gracias", "ありがとう", "Thank you", "Grazie", "Obrigado"].map((t) => <span key={t} className="mx-8 font-fraunces text-5xl text-[#1d3557]/20 italic">{t}</span>)}
        </Marquee>
      </div>
      <div className="mx-auto mt-16 grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-10">
        {([[p.team[1], "Claire Dubois", "Head of French · 14 years teaching, from Lyon"], [null, "Jonas Becker", "German & Business English · from Hamburg"]] as const).map(([ph, n, r], i) => (
          <Reveal key={n} delay={i * 0.1} className="flex items-center gap-6 font-red-hat">
            <span className="relative grid size-32 shrink-0 place-items-center overflow-hidden rounded-3xl bg-[#1d3557] font-fraunces text-4xl text-white italic">{ph ? <Photo photo={ph} sizes="128px" className="object-cover" frameClassName="absolute inset-0" /> : n.split(" ").map((w) => w[0]).join("")}</span>
            <div><h3 className="text-2xl font-black text-[#1d3557]">{n}</h3><p className="text-[#1d3557]/60">{r}</p></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Enrol() {
  return (
    <section id="enrol" className="bg-[#e63946] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-red-hat text-5xl font-black text-white">Enrol for the July batch</h2>
          <p className="mt-4 font-fraunces text-xl text-white/90 italic">Seats are capped at 12 per batch.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl"><Photo photo={p.s.study} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-white p-6 font-red-hat md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "language", label: "Language", type: "select", options: languages.map((l) => l[0]), required: true, half: true },
            { name: "level", label: "Level", type: "select", options: levels.map((l) => `${l[0]} — ${l[1]}`).concat("Not sure"), required: true, half: true },
            { name: "mode", label: "Mode", type: "select", options: ["In class (Delhi)", "Live online"], required: true, half: true },
          ]}
          labelClassName="text-sm font-bold text-[#1d3557]"
          inputClassName="rounded-xl border-2 border-[#1d3557]/10 bg-[#f1f5fb] px-4 py-3 text-[#1d3557] focus:border-[#e63946]"
          buttonClassName="w-full rounded-full bg-[#1d3557] py-4 font-bold text-white hover:bg-[#e63946]"
          submitLabel="Reserve my seat"
          successClassName="text-[#1d3557]"
          successTitle="Merci ! 🎉"
          successMessage="Your seat is held for 48 hours. We'll send the payment link by email."
        />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f1f5fb] px-5 py-24 font-red-hat md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-red-hat text-5xl font-black text-[#1d3557]">
          Questions? <span className="font-fraunces font-normal text-[#e63946] italic">Réponses.</span>
        </h2>
        <Reveal>
          <Accordion
            items={[
              { title: "How long does each CEFR level take?", content: "About 60 to 80 hours of classes per level, which is roughly three months at three classes a week." },
              { title: "Are classes online or in person?", content: "Both. Every batch runs in our classroom and live online, so you can switch any week." },
              { title: "Will I get a certificate?", content: "Yes, an institute certificate for each level, and we prepare you for the official international exams if you want one." },
            ]}
            itemClassName="mb-3 rounded-2xl border-l-4 border-[#e63946] bg-white"
            buttonClassName="px-6 py-5 font-bold text-[#1d3557]"
            panelClassName="px-6 pb-5 text-[#1d3557]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1d3557] px-5 py-10 font-red-hat text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-black text-white">LinguaPro Institute</p>
        <p>Hauz Khas, New Delhi · hello@linguapro.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy08() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Languages />
        <Levels />
        <Placement />
        <Teachers />
        <Faq />
        <Enrol />
      </main>
      <Footer />
    </div>
  );
}
