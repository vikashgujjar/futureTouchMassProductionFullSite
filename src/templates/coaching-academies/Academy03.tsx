import { CalendarHeart, Music2 } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Swara Music School — "Music Editorial": cream, burgundy, staff-line rules, magazine layout. Playfair Display + DM Sans. */

const p = getPhotos("academy-03");
const links = [
  { label: "Courses", href: "#courses" },
  { label: "Faculty", href: "#faculty" },
  { label: "Recitals", href: "#recitals" },
  { label: "Free trial", href: "#trial" },
];
const staff = "[background-image:repeating-linear-gradient(transparent_0,transparent_11px,#7b1e3a26_11px,#7b1e3a26_12px)] [background-size:100%_60px] bg-no-repeat";

const courses = [
  [p.gallery[1], "Piano", "Trinity & ABRSM grades 1–8, plus pop and film-music tracks.", "Ages 6+", "₹4,200/mo"],
  [p.gallery[0], "Guitar", "Acoustic and electric — chords to lead, with a monthly jam night.", "Ages 8+", "₹3,600/mo"],
  [p.gallery[2], "Violin", "Western classical with a Carnatic-violin option.", "Ages 6+", "₹4,000/mo"],
  [p.gallery[3], "Hindustani vocal", "Gandharva Mahavidyalaya syllabus, riyaz and raga study.", "Ages 7+", "₹3,200/mo"],
] as const;

function Header() {
  return (
    <header className="bg-[#f6efe4] font-dm-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#24161b]/15 px-5 py-6 md:px-10">
        <a href="#top" className="font-playfair text-3xl font-bold text-[#24161b] italic">Swara<span className="text-[#7b1e3a]">.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#24161b]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#7b1e3a]">{l.label}</a>)}
          <a href="#trial" className="rounded-full bg-[#7b1e3a] px-5 py-2.5 text-[#f6efe4] hover:bg-[#24161b]">Book a free trial</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#24161b]" panelClassName="bg-[#f6efe4] text-[#24161b]" linkClassName="font-playfair text-4xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  const y = (x: number) => 210 + 78 * Math.sin(x / 215 + 0.6) + 26 * Math.sin(x / 90);
  const wave = (o: number) => Array.from({ length: 73 }, (_, i) => `${i ? "L" : "M"}${i * 20} ${(y(i * 20) + o).toFixed(1)}`).join("");
  const notes: [number, number, number][] = [[90, 24, 0], [200, 0, 1], [262, -12, 0], [400, 36, 0], [500, 12, 1], [562, 0, 0], [700, -24, 0], [820, 24, 1], [882, 12, 0], [1010, -12, 0], [1120, 0, 1], [1182, -24, 0], [1320, 24, 0]];
  return (
    <section id="top" className="relative overflow-hidden bg-[#f6efe4] pt-10 text-[#24161b] md:pt-14">
      <h1 className="px-5 font-playfair text-[clamp(3.4rem,11.4vw,13.5rem)] leading-[0.82] font-bold tracking-[-0.05em] md:px-10"><SplitWords text="Every great musician was once a beginner." /></h1>
      {/* a phrase of music running under it all */}
      <svg viewBox="0 0 1440 420" className="-mt-4 block w-[210%] max-w-none md:-mt-16 md:w-full" aria-hidden>
        {[-48, -24, 0, 24, 48].map((o, i) => <path key={o} pathLength={1} className="fx-draw-in" style={vars({ "--fx-d": `${i * 0.12}s`, "--fx-t": "2.2s" })} d={wave(o)} fill="none" stroke="#24161b" strokeWidth="2" />)}
        {notes.map(([x, o, beam], i) => {
          const cy = y(x) + o;
          const cy2 = beam ? y(x + 62) + notes[i + 1][1] : 0;
          return (
            <g key={x} className="fx-bob" style={vars({ "--fx-y": "-13px", "--fx-t": "1.1s", "--fx-d": `${(x / 1440) * 2.2}s` })}>
              <ellipse cx={x} cy={cy} rx="17" ry="12.5" transform={`rotate(-22 ${x} ${cy})`} fill="#7b1e3a" />
              <path d={`M${x + 15} ${cy - 4}V${cy - 92}`} stroke="#7b1e3a" strokeWidth="4" />
              {beam === 1 && <path d={`M${x + 13} ${cy - 92}L${x + 79} ${cy2 - 92}V${cy2 - 78}L${x + 13} ${cy - 78}Z`} fill="#7b1e3a" />}
            </g>
          );
        })}
      </svg>
      <div className="grid items-end gap-8 px-5 pb-12 md:grid-cols-[1.4fr_1fr] md:px-10">
        <p className="max-w-2xl font-dm-sans text-xl leading-snug md:text-2xl">Swara has taught piano, guitar, violin and Indian classical vocal in Pune since 2003. Small classes, patient teachers and two recitals a year, where every student plays on a real stage.</p>
        <a href="#trial" className="inline-flex w-fit items-center gap-3 rounded-full bg-[#7b1e3a] px-8 py-5 font-dm-sans text-lg font-semibold text-[#f6efe4] hover:bg-[#24161b] md:justify-self-end"><Music2 className="size-5" aria-hidden /> Book a free trial lesson</a>
      </div>
      <div className="relative h-[60vh] overflow-hidden md:h-[85vh]"><Parallax offset={40} className="absolute inset-0"><Photo photo={p.hero} priority sizes="100vw" className="object-cover object-[50%_35%]" frameClassName="absolute -inset-10" /></Parallax><p className="absolute bottom-0 left-0 bg-[#f6efe4] px-5 py-3 font-dm-sans text-base italic md:px-10">A Sunday family guitar class at our Kothrud studio</p></div>
    </section>
  );
}

function Courses() {
  return (
    <section id="courses" className="overflow-hidden bg-[#7b1e3a] pt-20 md:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-5 px-5 text-[#f6efe4] md:px-10">
        <h2 className="font-playfair text-[clamp(3.6rem,11vw,12.5rem)] leading-[0.82] font-bold tracking-[-0.05em]">Courses</h2>
        <p className="font-dm-sans text-lg">45-minute weekly lessons, 1:1 or in groups of 4</p>
      </div>
      {/* four white keys, three black ones */}
      <div className="relative mt-12 grid gap-1.5 border-t-[14px] border-[#24161b] bg-[#24161b] px-1.5 pb-1.5 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map(([ph, t, d, age, fee], i) => (
          <article key={t} className="group relative flex origin-top flex-col rounded-b-2xl bg-[#fffdf8] font-dm-sans shadow-[inset_0_-14px_0_#e6dccb] transition duration-150 hover:translate-y-2 hover:shadow-[inset_0_-5px_0_#e6dccb] lg:min-h-[46rem]">
            <div className="relative h-72 overflow-hidden lg:h-[22rem]"><Photo photo={ph} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
            {i < 3 && <span className="absolute top-0 -right-[17%] z-10 hidden h-[27rem] w-[33%] rounded-b-xl bg-[linear-gradient(90deg,#0f080b,#3b272e_45%,#150c10)] shadow-[0_18px_22px_-8px_#0009,inset_0_-16px_0_#0a0507] lg:block" aria-hidden />}
            <div className="flex flex-1 flex-col p-5 pb-10 text-[#24161b] md:p-7 md:pb-12 lg:pt-28">
              <h3 className="font-playfair text-4xl leading-[0.92] font-bold tracking-[-0.03em] md:text-5xl">{t}</h3>
              <p className="mt-4 text-lg leading-snug">{d}</p>
              <p className="mt-auto pt-6 text-xl font-bold text-[#7b1e3a]">{fee} <span className="font-normal text-[#24161b]">· {age}</span></p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Faculty() {
  const f = [[p.team[0], "Ronit Fernandes", "Guitar · Berklee online cert."], [p.team[1], "Pt. Anand Kulkarni", "Hindustani vocal · Kirana gharana"], [p.team[2], "Daniel Sequeira", "Piano · LTCL"]] as const;
  return (
    <section id="faculty" className="bg-[#24161b] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-playfair text-5xl font-bold text-[#f6efe4] italic md:text-6xl">The faculty</h2></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {f.map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.1} className="font-dm-sans">
              <div className="relative aspect-[4/5] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover sepia-[.25]" frameClassName="absolute inset-0" /></div>
              <h3 className="mt-5 font-playfair text-2xl text-[#f6efe4]">{n}</h3>
              <p className="text-sm text-[#f6efe4]/60">{r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Recitals() {
  return (
    <section id="recitals" className="bg-[#f6efe4] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <Reveal>
          <CalendarHeart className="size-9 text-[#7b1e3a]" aria-hidden />
          <h2 className="mt-4 font-playfair text-5xl font-bold text-[#24161b]">Recitals &amp; events</h2>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden"><Photo photo={p.gallery[5]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <Reveal delay={0.1} className="self-center">
          <Accordion
            className="font-dm-sans"
            itemClassName="border-b border-[#24161b]/20"
            buttonClassName="py-6 text-left font-playfair text-2xl text-[#24161b]"
            panelClassName="pb-6 text-[#24161b]/70"
            defaultOpen={0}
            items={[
              { title: "Spring Recital", meta: "Sat 18 Apr · Yashwantrao Chavan Auditorium", content: "Every student performs one piece. Free entry for families; doors open 5:30 pm." },
              { title: "Monsoon Raga Baithak", meta: "Sun 26 Jul · Kothrud studio", content: "An intimate evening of Malhar ragas by our vocal and violin students, with chai." },
              { title: "Exam-prep masterclass", meta: "Sat 12 Sep · online", content: "Trinity grade 5–8 candidates play for a visiting examiner and get written feedback." },
              { title: "Winter Showcase", meta: "Sat 12 Dec · Ganesh Kala Krida Manch", content: "Ensembles, bands and soloists — our biggest night of the year." },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

function Trial() {
  return (
    <section id="trial" className="bg-[#7b1e3a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-playfair text-5xl font-bold text-[#f6efe4] italic">Your first lesson is on us.</h2>
          <p className="mt-4 font-dm-sans text-[#f6efe4]/80">A 30-minute trial with a teacher, to see which instrument — and which teacher — fits.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden"><Photo photo={p.s.music} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="bg-[#f6efe4] p-6 font-dm-sans md:p-8"
          fields={[
            { name: "name", label: "Student name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "number", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "instrument", label: "Instrument", type: "select", options: courses.map((c) => c[1]), required: true, half: true },
            { name: "level", label: "Experience", type: "select", options: ["Complete beginner", "Some lessons before", "Preparing for a grade exam"] },
          ]}
          labelClassName="text-xs tracking-[0.2em] text-[#24161b]/70 uppercase"
          inputClassName="border-b-2 border-[#24161b]/20 bg-transparent px-1 py-2.5 text-[#24161b] focus:border-[#7b1e3a]"
          buttonClassName="w-full rounded-full bg-[#7b1e3a] py-4 font-semibold text-[#f6efe4] hover:bg-[#24161b]"
          submitLabel="Book my free trial"
          successClassName="text-[#24161b]"
          successTitle="See you at the studio 🎵"
          successMessage="We'll call to fix a trial slot that suits you."
        />
      </div>
    </section>
  );
}

function Fees() {
  const f = [
    ["Hindustani vocal", "₹3,200", "8 classes a month, groups of 6", 8],
    ["Guitar", "₹3,600", "8 classes a month, groups of 4", 8],
    ["Violin", "₹4,000", "4 private lessons a month", 4],
    ["Piano", "₹4,200", "4 private lessons a month", 4],
  ] as const;
  return (
    <section id="fees" className="bg-[#f6efe4] px-5 py-20 font-dm-sans text-[#24161b] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="font-playfair text-[clamp(3rem,8.4vw,9rem)] leading-[0.86] font-bold tracking-[-0.045em]">Monthly fees</h2>
        <div className="mt-12">
          {f.map(([t, price, d, n]) => (
            <div key={t} className="grid items-center gap-x-8 gap-y-3 py-7 md:grid-cols-[1.3fr_0.7fr_1.5fr]">
              <h3 className="font-playfair text-4xl leading-none font-bold tracking-[-0.03em] md:text-6xl">{t}</h3>
              <p className="font-playfair text-4xl leading-none text-[#7b1e3a] md:text-5xl">{price}</p>
              {/* one note on the stave for each class */}
              <div><div className="relative h-14 bg-[repeating-linear-gradient(#24161b_0_1.5px,transparent_1.5px_13.6px)]" aria-hidden>{Array.from({ length: n }, (_, k) => <span key={k} className="absolute h-3.5 w-5 -rotate-[22deg] rounded-[50%] bg-[#7b1e3a] before:absolute before:right-0 before:bottom-1 before:h-9 before:w-0.5 before:origin-bottom before:rotate-[22deg] before:bg-[#7b1e3a]" style={{ left: `${4 + (k * 92) / n}%`, top: `${[62, 38, 50, 14, 38, 62, 26, 50][k]}%` }} />)}</div><p className="mt-2 text-lg">{d}</p></div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-lg">One-time registration ₹1,000. Siblings get 10% off.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#24161b] px-5 py-24 font-dm-sans text-[#f6efe4] md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-playfair text-5xl font-bold md:text-6xl">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What age can my child start?", content: "Vocal and keyboard from 5, guitar and tabla from 7. Adults of any age are welcome." },
              { title: "Do I need my own instrument?", content: "Not for the first month. Practice rooms with instruments are free to book on weekdays." },
              { title: "Do you prepare students for graded exams?", content: "Yes. Our teachers prepare students for international and national graded music exams at every level." },
            ]}
            itemClassName="border-b border-[#f6efe4]/20"
            buttonClassName="py-5 font-playfair text-xl"
            panelClassName="pb-5 text-[#f6efe4]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#24161b] px-5 py-10 font-dm-sans text-sm text-[#f6efe4]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-playfair text-2xl text-[#f6efe4] italic">Swara Music School</p>
        <p>Karve Road, Kothrud, Pune · graded-exam preparation for all levels</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy03() {
  return (
    <div className="bg-[#f6efe4]">
      <Header />
      <main>
        <Hero />
        <Courses />
        <Faculty />
        <Recitals />
        <Fees />
        <Faq />
        <Trial />
      </main>
      <Footer />
    </div>
  );
}
