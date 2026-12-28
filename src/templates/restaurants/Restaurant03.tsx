import { Heart, Wheat } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Trattoria Nonna — "Rustic Italian": parchment, terracotta, chalk-written specials, Young Serif + Work Sans. */

const p = getPhotos("restaurant-03");
const links = [
  { label: "Nonna", href: "#nonna" },
  { label: "Pasta", href: "#pasta" },
  { label: "Specials", href: "#specials" },
  { label: "Prenota", href: "#prenota" },
];

const dishes = [
  { ph: p.gallery[0], n: "Lasagne della domenica", d: "Seven layers, slow ragù, béchamel", pr: "₹720" },
  { ph: p.gallery[5], n: "Trofie al pesto", d: "Basil from our terrace, pine nuts, pecorino", pr: "₹590" },
  { ph: p.gallery[3], n: "Tagliatelle al ragù", d: "Hand-cut egg pasta, beef & pork, 6 hours", pr: "₹650" },
  { ph: p.gallery[2], n: "Pizza Margherita", d: "48-hour dough, fior di latte, basil", pr: "₹540" },
];

function Header() {
  return (
    <header className="relative bg-[#f6ead9] font-work-sans">
      <div className="bg-[#c0522b] py-2 text-center text-xs tracking-wider text-[#f6ead9]">Fresh pasta rolled every morning at 9 — come watch through the window</div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#top" className="font-young-serif text-3xl text-[#2b1d14]">Trattoria <span className="text-[#c0522b]">Nonna</span></a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm font-medium text-[#2b1d14] md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="underline-offset-8 hover:text-[#c0522b] hover:underline">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#2b1d14]" panelClassName="bg-[#f6ead9] text-[#2b1d14] border-t border-[#2b1d14]/10" linkClassName="font-young-serif text-2xl" />
      </div>
    </header>
  );
}

function Hero() {
  const swirl = Array.from({ length: 150 }, (_, i) => {
    const a = i * 0.32;
    const r = 60 + i * 1.12 + Math.sin(i * 1.7) * 7;
    return `${i ? "L" : "M"}${(300 + r * Math.cos(a)).toFixed(1)} ${(300 + r * Math.sin(a)).toFixed(1)}`;
  }).join("");
  return (
    <section id="top" className="relative overflow-hidden bg-[#f9f1e4] px-5 py-16 md:px-8 md:py-20" style={{ backgroundImage: "linear-gradient(90deg, #c0522b59 50%, transparent 50%), linear-gradient(#c0522b59 50%, transparent 50%)", backgroundSize: "88px 88px" }}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        {/* the menu card */}
        <div className="relative z-10 -rotate-1 bg-[#fffaf0] p-8 shadow-[0_30px_60px_-20px_#2b1d1499] md:p-12 lg:-mr-28">
          <div className="pointer-events-none absolute inset-3 border-2 border-double border-[#c0522b]/60" aria-hidden />
          <p className="flex items-center gap-2 font-work-sans text-sm text-[#a8431f]"><Heart className="size-4 fill-current" aria-hidden /> Cucina di casa · Indiranagar, Bengaluru</p>
          <h1 className="mt-5 font-young-serif text-[clamp(2.7rem,5.6vw,5.2rem)] leading-[1] text-[#2b1d14]">Like Sunday lunch at <span className="text-[#c0522b]">Nonna&apos;s,</span> every day.</h1>
          <p className="mt-6 max-w-md font-work-sans text-lg leading-relaxed text-[#2b1d14]/80">Nonna Lucia came from Bologna in 1994 with a rolling pin and a notebook. Her grandchildren still cook from it.</p>
          <a href="#prenota" className="mt-8 inline-block rounded-full bg-[#c0522b] px-8 py-4 font-work-sans font-semibold text-[#fffaf0] hover:bg-[#2b1d14]">Prenota un tavolo</a>
        </div>
        {/* a plate, a photo and one very long strand of spaghetti */}
        <div className="relative mx-auto aspect-square w-full max-w-[42rem]">
          <div className="absolute inset-0 animate-[tyre-in_1.6s_cubic-bezier(0.16,1,0.3,1)_both] rounded-full bg-[radial-gradient(circle,#fff_60%,#efe6d8_61%,#fffdf8_66%,#fffdf8_96%,#d9cbb6)] shadow-[0_40px_70px_-20px_#2b1d14aa]">
            <svg viewBox="0 0 600 600" className="absolute inset-0 size-full" aria-hidden>
              <circle cx="300" cy="300" r="276" fill="none" stroke="#2f5d7c" strokeWidth="5" />
              <circle cx="300" cy="300" r="262" fill="none" stroke="#2f5d7c" strokeWidth="2" strokeDasharray="3 13" />
              <path d={swirl} fill="none" stroke="#b9822d" strokeWidth="11" strokeLinejoin="round" strokeLinecap="round" pathLength={1} className="fx-draw-in" style={vars({ "--fx-d": "0.6s" })} />
              <path d={swirl} fill="none" stroke="#f0c468" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" pathLength={1} className="fx-draw-in" style={vars({ "--fx-d": "0.6s" })} />
            </svg>
          </div>
          <div className="absolute inset-[24%] overflow-hidden rounded-full border-[6px] border-[#c0522b]">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 24vw, 50vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          {/* basil */}
          {[["12%", "64%", 20], ["70%", "14%", -40], ["78%", "72%", 100]].map(([l, t, r], i) => (
            <svg key={i} viewBox="0 0 60 40" className="absolute w-16 md:w-24" style={{ left: l, top: t, rotate: `${r}deg` }} aria-hidden>
              <path d="M2 20C14 0 44 0 58 20 44 40 14 40 2 20Z" fill="#4f7d3a" />
              <path d="M2 20H56M20 20l8-10M20 20l8 10M34 20l8-8M34 20l8 8" stroke="#a7c98a" strokeWidth="1.6" fill="none" />
            </svg>
          ))}
          <p className="fx-sway absolute -top-2 right-0 rounded-[50%] bg-[#2b1d14] px-7 py-6 font-caveat text-3xl leading-none text-[#fffaf0] md:text-4xl" style={vars({ "--fx-deg": "5deg" })}>“Mangia, mangia!”</p>
        </div>
      </div>
    </section>
  );
}

function Nonna() {
  return (
    <section id="nonna" className="border-y-2 border-dashed border-[#c0522b]/30 bg-[#efe0c9] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.2fr]">
        <Reveal variant="clip" className="relative aspect-square overflow-hidden rounded-full">
          <Photo photo={p.tall} sizes="(min-width:768px) 40vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal>
          <h2 className="font-young-serif text-4xl text-[#2b1d14] md:text-5xl">Three rules from Nonna&apos;s notebook</h2>
          <ol className="mt-8 space-y-6 font-work-sans text-[#2b1d14]/80">
            {[
              ["Uno", "The pasta is made today, or it isn't served."],
              ["Due", "The ragù never takes less than six hours."],
              ["Tre", "Nobody leaves hungry. Ask for seconds — it's free."],
            ].map(([n, t]) => (
              <li key={n} className="flex gap-5">
                <span className="font-young-serif text-2xl text-[#c0522b]">{n}.</span>
                <span className="pt-1 text-lg">{t}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function Pasta() {
  return (
    <section id="pasta" className="bg-[#f6ead9] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-young-serif text-5xl text-[#2b1d14]">Dalla cucina</h2>
          <p className="flex items-center gap-2 font-work-sans text-sm text-[#2b1d14]/60"><Wheat className="size-4" aria-hidden /> Bronze-die pasta, Italian 00 flour, local eggs</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((d, i) => (
            <StaggerItem key={d.n}>
              <Tilt className={i % 2 ? "rotate-1" : "-rotate-1"}>
                <article className="bg-white p-3 pb-5 shadow-md">
                  <div className="relative aspect-square overflow-hidden">
                    <Photo photo={d.ph} sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
                  </div>
                  <h3 className="mt-4 font-young-serif text-xl text-[#2b1d14]">{d.n}</h3>
                  <p className="mt-1 font-work-sans text-sm text-[#2b1d14]/60">{d.d}</p>
                  <p className="mt-3 font-work-sans font-semibold text-[#c0522b]">{d.pr}</p>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Specials() {
  return (
    <section id="specials" className="bg-[#f6ead9] px-5 pb-24 md:px-8">
      <Reveal className="mx-auto max-w-4xl rounded-md border-[14px] border-[#7a4a2a] bg-[#2a2a28] p-8 shadow-2xl md:p-12">
        <p className="text-center font-caveat text-5xl text-[#f6ead9]">Oggi — today&apos;s specials</p>
        <ul className="mt-8 space-y-5 font-caveat text-3xl text-[#f6ead9]/90">
          {[
            ["Osso buco alla milanese, saffron risotto", "₹1,250"],
            ["Ravioli di zucca, sage brown butter", "₹680"],
            ["Tiramisù della Nonna (only 20!)", "₹380"],
          ].map(([n, pr]) => (
            <li key={n} className="flex flex-wrap justify-between gap-x-6 border-b border-dashed border-[#f6ead9]/20 pb-3">
              <span>{n}</span>
              <span className="text-[#f0a37f]">{pr}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center font-work-sans text-xs tracking-widest text-[#f6ead9]/50 uppercase">Written fresh every morning by Marco</p>
      </Reveal>
    </section>
  );
}

function Prenota() {
  return (
    <section id="prenota" className="bg-[#c0522b] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-young-serif text-5xl text-[#f6ead9]">Prenota un tavolo</h2>
          <p className="mt-5 font-work-sans text-lg text-[#f6ead9]/80">12th Main, HAL 2nd Stage, Indiranagar, Bengaluru<br />Tue – Sun · 12 – 3:30pm &amp; 7 – 11pm</p>
          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-sm border-8 border-[#f6ead9]">
            <Photo photo={p.cta} sizes="(min-width:768px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-sm bg-[#f6ead9] p-6 font-work-sans md:p-8"
          fields={[
            { name: "name", label: "Nome", type: "text", required: true },
            { name: "phone", label: "Telefono", type: "tel", required: true, half: true },
            { name: "guests", label: "Ospiti", type: "number", required: true, half: true },
            { name: "date", label: "Data", type: "date", required: true, half: true },
            { name: "time", label: "Ora", type: "time", required: true, half: true },
            { name: "notes", label: "Birthday? High chair? Tell us", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-medium text-[#2b1d14]"
          inputClassName="rounded-md border border-[#2b1d14]/20 bg-white px-4 py-3 text-[#2b1d14] focus:border-[#c0522b]"
          buttonClassName="w-full rounded-full bg-[#2b1d14] py-4 font-semibold text-[#f6ead9] hover:bg-[#c0522b]"
          submitLabel="Prenota"
          successClassName="text-[#2b1d14]"
          successTitle="Grazie mille!"
          successMessage="Nonna is expecting you. We'll text a confirmation shortly."
        />
      </div>
    </section>
  );
}

function Sunday() {
  const c = [
    ["Antipasti", "Bruschetta, burrata and marinated vegetables for the table", "13:00"],
    ["Primi", "Nonna's lasagne, baked in the big copper tray", "13:45"],
    ["Secondi", "Slow-roast chicken with rosemary potatoes", "14:30"],
    ["Dolci", "Tiramisù and a pot of moka coffee", "15:30"],
  ];
  return (
    <section id="sunday" className="overflow-hidden bg-[#4f7d3a] py-24 font-work-sans md:py-32" style={{ backgroundImage: "radial-gradient(#3f6a2d 2px, transparent 2.5px)", backgroundSize: "26px 26px" }}>
      <div className="mx-auto max-w-4xl px-5 text-center text-[#fffaf0]">
        <p className="font-caveat text-4xl text-[#ffe2a8]">ogni domenica</p>
        <h2 className="font-young-serif text-5xl md:text-7xl">Sunday family lunch</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg">Long tables, sharing platters and no menus. Four courses, served the way Nonna did. ₹1,450 per person, children under 10 eat free.</p>
      </div>
      {/* one long table in the garden, from above */}
      <div className="mt-16 px-3 md:px-0">
        <div className="hidden justify-around px-10 md:flex" aria-hidden>
          {Array.from({ length: 7 }, (_, i) => <span key={i} className="h-14 w-24 translate-y-4 rounded-t-3xl border-4 border-[#6d4020] bg-[#a2683a]" />)}
        </div>
        <Reveal variant="clip-x" duration={1.4} className="relative border-y-[14px] border-[#8a5229] bg-[#b9793f] bg-[repeating-linear-gradient(0deg,transparent_0_70px,#8a522966_70px_73px)] py-8 md:-mx-4 md:py-12">
          <div className="absolute inset-y-0 left-1/2 w-32 -translate-x-1/2 bg-[#fffaf0] bg-[linear-gradient(90deg,#c0522b66_50%,transparent_50%),linear-gradient(#c0522b66_50%,transparent_50%)] bg-[length:32px_32px] md:inset-x-0 md:top-1/2 md:h-28 md:w-auto md:translate-x-0 md:-translate-y-1/2" aria-hidden />
          <ol className="relative mx-auto grid max-w-7xl gap-6 md:grid-cols-4 md:px-6">
            {c.map(([t, d, h], i) => (
              <li key={t} className={`mx-auto grid aspect-square w-full max-w-[19rem] place-content-center rounded-full border-[14px] border-[#fffdf8] bg-[#fbf3e4] px-7 text-center shadow-[0_16px_30px_#0007,inset_0_0_0_3px_#2f5d7c] ${i % 2 ? "md:translate-y-6" : "md:-translate-y-6"}`}>
                <span className="font-caveat text-2xl text-[#2f5d7c]">{h}</span>
                <h3 className="font-young-serif text-3xl text-[#c0522b]">{t}</h3>
                <p className="mt-2 text-sm leading-snug text-[#2b1d14]">{d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <div className="hidden justify-around px-10 md:flex" aria-hidden>
          {Array.from({ length: 7 }, (_, i) => <span key={i} className="h-14 w-24 -translate-y-4 rounded-b-3xl border-4 border-[#6d4020] bg-[#a2683a]" />)}
        </div>
      </div>
    </section>
  );
}

function Hours() {
  const h = [
    ["Pranzo", "Tue – Sun", "12:00 – 15:30"],
    ["Cena", "Tue – Sun", "19:00 – 23:00"],
    ["Chiuso", "Monday", "Nonna rests"],
  ];
  return (
    <section id="hours" className="bg-[#f6ead9] px-5 py-24 font-work-sans md:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-young-serif text-4xl text-[#2b1d14] md:text-5xl">When we&apos;re open</h2>
        <p className="mt-2 font-caveat text-2xl text-[#7a4a2a]">12th Main, HAL 2nd Stage, Indiranagar</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {h.map(([t, d, tm], i) => (
            <Reveal key={t} variant="up" delay={i * 0.08} className="rounded-2xl bg-[#efe0c9] p-6">
              <p className="font-caveat text-3xl text-[#c0522b]">{t}</p>
              <p className="mt-1 font-young-serif text-lg text-[#2b1d14]">{d}</p>
              <p className="text-sm text-[#2b1d14]/70">{tm}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2b1d14] px-5 py-10 font-work-sans text-sm text-[#f6ead9]/60 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-young-serif text-2xl text-[#f6ead9]">Trattoria Nonna</p>
        <p>Fatto con amore in Bengaluru · <a href="tel:+918041237788" className="hover:text-[#f0a37f]">+91 80 4123 7788</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Restaurant03() {
  return (
    <div className="bg-[#f6ead9]">
      <Header />
      <main>
        <Hero />
        <Nonna />
        <Pasta />
        <Specials />
        <Sunday />
        <Hours />
        <Prenota />
      </main>
      <Footer />
    </div>
  );
}
