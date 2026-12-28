import type { ReactNode } from "react";
import { Apple, Bus, Camera, ShieldCheck, Star } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
/* Little Einsteins — "Kids Playful": primary colours, blobs, chunky rounded cards, bouncy floats. Fredoka + Nunito. */

const p = getPhotos("academy-06");
const links = [
  { label: "Programmes", href: "#programmes" },
  { label: "A day here", href: "#day" },
  { label: "Safety", href: "#safety" },
  { label: "Admissions", href: "#admissions" },
];

const programmes = [
  ["Playgroup", "1.5 – 3 yrs", "Sensory play, music and first friendships. 3 hrs a day.", "#ff4f5e", p.gallery[1]],
  ["Nursery & KG", "3 – 6 yrs", "Phonics, numbers and Montessori materials, at their own pace.", "#ffb703", p.hero],
  ["After-school club", "6 – 10 yrs", "Homework help, STEM tinkering, art and outdoor games.", "#219ebc", p.s.art],
] as const;

function Header() {
  return (
    <header className="bg-[#fffdf5] font-nunito">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#top" className="flex items-center gap-2 font-fredoka text-2xl font-semibold text-[#1d2b53]">
          <span className="flex -space-x-1.5" aria-hidden><span className="size-5 rounded-full bg-[#ff4f5e]" /><span className="size-5 rounded-full bg-[#ffb703]" /><span className="size-5 rounded-full bg-[#219ebc]" /></span>
          Little Einsteins
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 font-bold text-[#1d2b53]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff4f5e]">{l.label}</a>)}
          <a href="#admissions" className="rounded-full bg-[#ff4f5e] px-6 py-3 text-white shadow-[0_5px_0_#c73845] hover:translate-y-0.5 hover:shadow-[0_3px_0_#c73845]">Book a visit</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#1d2b53]" panelClassName="rounded-t-[2.5rem] bg-[#fffdf5] text-[#1d2b53]" linkClassName="font-fredoka text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  const letter = "grid place-items-center font-fredoka font-semibold text-white";
  return (
    <section id="top" className="relative overflow-hidden bg-[#bfe9ff] pt-8 text-[#1d2b53] md:pt-12">
      <div className="px-5 text-center">
        <h1 className="mx-auto max-w-[11em] font-fredoka text-[clamp(3.2rem,8.8vw,10.4rem)] leading-[0.86] font-semibold tracking-[-0.04em]">Where curious <span className="inline-block text-[0.62em] text-[#d9303f]">little</span> minds grow <span className="inline-block origin-bottom animate-[grow-big_2.4s_cubic-bezier(.34,1.5,.64,1)_1s_both] text-[1.16em] text-[#0c6f8c]">big.</span></h1>
        <p className="mx-auto mt-6 max-w-2xl font-nunito text-xl leading-snug font-semibold">A play-based preschool and after-school centre in Whitefield, Bengaluru, with small groups, trained teachers and lots of mud on the knees.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 font-nunito text-lg font-extrabold">
          <a href="#admissions" className="rounded-full bg-[#d9303f] px-8 py-4 text-white shadow-[0_6px_0_#8f1b27] hover:translate-y-0.5">Book a school visit</a>
          <a href="#programmes" className="rounded-full bg-white px-8 py-4 shadow-[0_6px_0_#1d2b5333] hover:translate-y-0.5">Our programmes</a>
        </div>
      </div>
      {/* a town made of toy blocks */}
      <div className="relative mt-10 flex h-[78vw] items-end justify-center gap-[0.6vw] md:h-[37vw]">
        <div className="w-[17vw] max-md:hidden">
          <Block d={0.9} className="mx-auto h-[7vw] w-[14vw] bg-[#ffb703] [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          <Block d={0.5} className={`h-[10vw] bg-[#d9303f] text-[7vw] ${letter}`}>A</Block>
          <Block d={0.1} className="relative h-[9vw] bg-[#219ebc]"><span className="absolute bottom-0 left-1/2 h-[6vw] w-[8vw] -translate-x-1/2 rounded-t-full bg-[#bfe9ff]" /></Block>
        </div>
        <div className="w-[58vw] md:w-[27vw]">
          <Block d={1} className="mx-auto h-[14vw] w-[28vw] rounded-t-full bg-[#6fa81f] md:h-[6vw] md:w-[12vw]" />
          <Block d={0.4} className="bg-[#ffb703] px-[7%] pt-[7%]"><div className="relative h-[50vw] overflow-hidden rounded-t-full md:h-[25vw]"><Photo photo={p.tall} priority sizes="(min-width:768px) 25vw, 58vw" className="object-cover" frameClassName="absolute inset-0" /></div></Block>
        </div>
        <div className="w-[13vw] md:w-[9vw]">
          <Block d={1.3} className="mx-auto size-[11vw] rounded-full bg-[#9b5de5] md:size-[7vw]" />
          <Block d={0.8} className={`h-[18vw] bg-[#219ebc] text-[9vw] md:h-[9vw] md:text-[6.5vw] ${letter}`}>b</Block>
          <Block d={0.2} className="h-[22vw] bg-[repeating-linear-gradient(#d9303f_0_2vw,#fff_2vw_4vw)] md:h-[11vw]" />
        </div>
        <div className="w-[23vw] max-md:hidden">
          <Block d={1.1} className="h-[8vw] bg-[#d9303f] [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          <Block d={0.3} className="bg-[#6fa81f] px-[8%] pt-[8%]"><div className="relative h-[16vw] overflow-hidden rounded-t-full"><Photo photo={p.gallery[3]} priority sizes="22vw" className="object-cover" frameClassName="absolute inset-0" /></div></Block>
        </div>
        <div className="flex w-[21vw] items-end">
          {[["1", "h-[14vw] md:h-[7vw] bg-[#9b5de5]"], ["2", "h-[26vw] md:h-[13vw] bg-[#ffb703]"], ["3", "h-[38vw] md:h-[20vw] bg-[#219ebc]"]].map(([n, c], i) => <Block key={n} d={0.2 + i * 0.25} className={`flex-1 items-start! pt-[1vw] text-[6vw] md:text-[5vw] ${letter} ${c}`}>{n}</Block>)}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2 bg-[#6fa81f] px-5 py-6 font-fredoka text-xl font-semibold text-[#14200a] md:text-2xl"><span className="flex items-center gap-2"><Star className="size-6 fill-current" aria-hidden /> 4.9 from 380 parents</span><span>Admissions open for June 2026</span></div>
    </section>
  );
}

function Programmes() {
  const tall = ["md:h-[30rem]", "md:h-[37rem]", "md:h-[45rem]"];
  return (
    <section id="programmes" className="overflow-hidden bg-[#fffdf5] px-5 pt-20 text-[#1d2b53] md:px-10 md:pt-28">
      <h2 className="font-fredoka text-[clamp(3rem,8.4vw,9.4rem)] leading-[0.88] font-semibold tracking-[-0.04em]">Programmes for every age</h2>
      {/* measured against the height chart on the wall */}
      <div className="relative mt-12 md:pl-24">
        <div className="absolute bottom-0 left-0 hidden h-[45rem] w-16 bg-[#ffb703] md:block" aria-hidden>{Array.from({ length: 21 }, (_, i) => <span key={i} className={`absolute right-0 h-1 bg-[#1d2b53] ${i % 5 ? "w-4" : "w-9"}`} style={{ bottom: `${i * 5}%` }} />)}{[60, 90, 120].map((n, i) => <span key={n} className="absolute left-1 font-fredoka text-xl font-semibold" style={{ bottom: `${[26, 51, 76][i]}%` }}>{n}</span>)}</div>
        <div className="grid items-end gap-5 md:grid-cols-3">
          {programmes.map(([t, age, d, col, ph], i) => (
            <Reveal as="article" key={t} delay={i * 0.12} className={`flex flex-col overflow-hidden rounded-t-[3rem] font-nunito ${tall[i]}`}>
              <div className="relative min-h-60 flex-1 overflow-hidden rounded-t-[50%]"><Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <div className="p-6 text-[#1d2b53] md:p-8" style={{ background: ["#ff9aa3", "#ffcf4d", "#7fd3ea"][i], borderTop: `10px solid ${col}` }}>
                <h3 className="font-fredoka text-4xl leading-none font-semibold tracking-[-0.03em] md:text-5xl">{t}</h3>
                <p className="mt-2 font-fredoka text-2xl">{age}</p>
                <p className="mt-2 text-lg leading-snug font-semibold">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="-mx-10 h-5 bg-[#1d2b53]" aria-hidden />
    </section>
  );
}

function Day() {
  const d = [["8:30", "Hello circle & songs", "#ff8b95"], ["9:15", "Discovery corners", "#ffcf4d"], ["10:30", "Fruit break", "#b5e05a"], ["11:00", "Outdoor play", "#7fd3ea"], ["12:00", "Story time", "#c9a4f5"], ["12:30", "Home time hugs", "#ff8b95"]];
  return (
    <section id="day" className="overflow-hidden bg-[#ffcf4d] px-5 py-20 text-[#1d2b53] md:px-10 md:py-28">
      <h2 className="font-fredoka text-[clamp(3rem,8.4vw,9.4rem)] leading-[0.88] font-semibold tracking-[-0.04em]">A day at Little Einsteins</h2>
      {/* a board game with a counter hopping along it */}
      <div className="relative mt-14">
        <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className="absolute inset-0 hidden size-full md:block" aria-hidden><path d="M60 215C160 215 200 85 300 85S440 215 500 215S640 85 700 85S840 215 900 215S1060 85 1140 85" fill="none" stroke="#fffdf5" strokeWidth="26" strokeLinecap="round" /><path d="M60 215C160 215 200 85 300 85S440 215 500 215S640 85 700 85S840 215 900 215S1060 85 1140 85" fill="none" stroke="#1d2b53" strokeWidth="4" strokeDasharray="4 16" strokeLinecap="round" /></svg>
        <ol className="relative grid grid-cols-2 gap-4 md:grid-cols-6 md:gap-3">
          {d.map(([t, a, c], i) => (
            <li key={t} className={i % 2 ? "" : "md:mt-40"}>
              <Reveal variant="scale" delay={i * 0.1} className={`flex aspect-square flex-col items-center justify-center rounded-[2.2rem] border-[6px] border-[#1d2b53] p-3 text-center ${i % 2 ? "rotate-3" : "-rotate-3"}`}>
                <span className="font-fredoka text-[clamp(2.4rem,4.6vw,5rem)] leading-none font-semibold tracking-[-0.04em]">{t}</span><span className="mt-2 font-nunito text-lg leading-tight font-extrabold md:text-xl">{a}</span>
                <span className="absolute inset-0 -z-10 rounded-[1.8rem]" style={{ background: c }} aria-hidden />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-[1fr_1fr_1.6fr]">
        {[p.gallery[0], p.gallery[4], p.gallery[5]].map((ph, i) => <div key={i} className={`relative h-56 overflow-hidden rounded-[2.5rem] border-[8px] border-[#fffdf5] md:h-80 ${i === 2 ? "max-md:col-span-2" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 44vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>)}
      </div>
    </section>
  );
}

function Safety() {
  const s = [[ShieldCheck, "Verified staff", "Police-verified, first-aid trained, 1 adult per 6 children.", "#ff4f5e"], [Camera, "Live CCTV for parents", "Watch the classroom from our parent app.", "#ffb703"], [Apple, "Fresh, nut-free snacks", "Seasonal fruit and home-style meals.", "#8ac926"], [Bus, "GPS-tracked vans", "With a lady attendant on every route.", "#219ebc"]] as const;
  return (
    <section id="safety" className="bg-[#1d2b53] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-fredoka text-5xl font-semibold text-white">Safe, happy, looked after</h2></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([Icon, t, d, c], i) => (
            <Reveal key={t} delay={i * 0.06} className="rounded-[2rem] bg-white/5 p-6 font-nunito ring-1 ring-white/10">
              <span className="grid size-14 place-items-center rounded-2xl" style={{ background: c }}><Icon className="size-7 text-white" aria-hidden /></span>
              <h3 className="mt-4 font-fredoka text-2xl text-white">{t}</h3>
              <p className="mt-1 text-white/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Admissions() {
  return (
    <section id="admissions" className="bg-[#ffb703] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fredoka text-5xl font-semibold text-[#1d2b53]">Come and play with us!</h2>
          <p className="mt-4 font-nunito text-lg text-[#1d2b53]/80">Book a 45-minute visit. Your child joins a class while you meet the head teacher.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem] border-[6px] border-white"><Photo photo={p.team[2]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-[2.5rem] bg-white p-6 font-nunito shadow-[0_10px_0_rgba(29,43,83,0.15)] md:p-8"
          fields={[
            { name: "parent", label: "Parent's name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "child", label: "Child's name", type: "text", required: true, half: true },
            { name: "dob", label: "Child's date of birth", type: "date", required: true, half: true },
            { name: "programme", label: "Programme", type: "select", options: programmes.map((x) => x[0]), required: true },
          ]}
          labelClassName="font-bold text-[#1d2b53]"
          inputClassName="rounded-2xl border-[3px] border-[#1d2b53]/10 bg-[#fffdf5] px-4 py-3 text-[#1d2b53] focus:border-[#219ebc]"
          buttonClassName="w-full rounded-full bg-[#ff4f5e] py-4 font-fredoka text-xl text-white shadow-[0_5px_0_#c73845] hover:translate-y-0.5"
          submitLabel="Book our visit 🎈"
          successClassName="text-[#1d2b53]"
          successTitle="Yay! 🎉"
          successMessage="We'll call to fix a visit time that suits your family."
        />
      </div>
    </section>
  );
}

function Parents() {
  const q = [
    ["My shy daughter now sings at every family dinner. The teachers are magic.", "Shreya, mum of Anaya (4)", "#ff4f5e"],
    ["The daily photo updates make my workday so much easier. I see him laughing every afternoon.", "Rajat, dad of Vihaan (3)", "#219ebc"],
    ["Clean, safe and so much colour. She runs in every morning.", "Pooja, mum of Kiara (5)", "#ffb703"],
  ];
  return (
    <section id="parents" className="bg-[#fffdf5] px-5 py-24 font-nunito md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#1d2b53]">Happy parents</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {q.map(([t, n, c], i) => (
            <Reveal key={n} variant="scale" delay={i * 0.1} className="h-full">
              <div className="h-full rounded-[2rem] border-4 bg-white p-7" style={{ borderColor: c }}>
                <p className="text-lg text-[#1d2b53]">&ldquo;{t}&rdquo;</p>
                <p className="mt-4 font-fredoka font-semibold" style={{ color: c }}>{n}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#eaf6fb] px-5 py-24 font-nunito md:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-fredoka text-5xl font-semibold text-[#1d2b53]">Parent questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What's the teacher-to-child ratio?", content: "One teacher and one helper for every 12 children in pre-nursery, and every 15 in nursery and KG." },
              { title: "Are meals provided?", content: "Yes. A fresh, nut-free morning snack and lunch cooked in our kitchen, with a weekly menu shared on the parent app." },
              { title: "How does settling-in work?", content: "The first week is gradual: one hour on day one, building to the full day, with a parent nearby for the first two days." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-4 font-fredoka text-lg font-semibold text-[#1d2b53]"
            panelClassName="px-6 pb-5 text-[#1d2b53]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Block({ className, d = 0, children }: { className: string; d?: number; children?: ReactNode }) {
  return <div className={`animate-[block-drop_.8s_cubic-bezier(.3,1.3,.6,1)_both] ${className}`} style={{ animationDelay: `${d}s` }}>{children}</div>;
}

function Footer() {
  return (
    <footer className="bg-[#1d2b53] px-5 py-10 font-nunito text-sm text-white/60 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-fredoka text-xl text-white">Little Einsteins Learning Centre</p>
        <p>ITPL Main Road, Whitefield, Bengaluru · 080 4123 9900</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy06() {
  return (
    <div className="bg-[#fffdf5]">
      <Header />
      <main>
        <Hero />
        <Programmes />
        <Day />
        <Safety />
        <Parents />
        <Faq />
        <Admissions />
      </main>
      <Footer />
    </div>
  );
}
