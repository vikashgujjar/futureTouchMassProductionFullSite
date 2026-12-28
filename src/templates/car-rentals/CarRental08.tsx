import { Flower2, Heart, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Royal Wedding Cars — "Wedding Vintage": ivory, burgundy, ornamental rules, invitation-card layouts. Prata + Lora. */

const p = getPhotos("car-rental-08");
const links = [
  { label: "Collection", href: "#collection" },
  { label: "Packages", href: "#packages" },
  { label: "Questions", href: "#questions" },
  { label: "Enquire", href: "#enquire" },
];

function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-[#7a1e33] ${className}`} aria-hidden>
      <span className="h-px w-16 bg-[#7a1e33]/40" />
      <Flower2 className="size-4" />
      <span className="h-px w-16 bg-[#7a1e33]/40" />
    </div>
  );
}

function Header() {
  return (
    <header className="bg-[#fbf6ee] font-lora">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-10">
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#2e1a1d] italic md:flex">
          {links.slice(0, 2).map((l) => <a key={l.href} href={l.href} className="hover:text-[#7a1e33]">{l.label}</a>)}
        </nav>
        <a href="#top" className="text-center font-prata text-[#2e1a1d]">
          <span className="block text-2xl md:text-3xl">Royal Wedding Cars</span>
          <span className="block font-lora text-[11px] tracking-[0.4em] text-[#7a1e33] uppercase">Est. 1998 · Jaipur</span>
        </a>
        <nav aria-label="Secondary" className="hidden gap-8 text-sm text-[#2e1a1d] italic md:flex">
          {links.slice(2).map((l) => <a key={l.href} href={l.href} className="hover:text-[#7a1e33]">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#7a1e33]" panelClassName="bg-[#fbf6ee] text-[#2e1a1d]" linkClassName="font-prata text-4xl" />
      </div>
      <Ornament />
    </header>
  );
}

function Hero() {
  const petals = [[4, 9, 0], [13, 12, 3], [22, 10, 6], [31, 13, 1], [42, 9, 4], [53, 12, 7], [61, 10, 2], [70, 13, 5], [79, 9, 8], [88, 11, 3], [95, 12, 6]];
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#fbf6ee] px-5 pt-10 pb-20 text-center md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="font-lora text-lg text-[#7a1e33] italic">Your grand arrival</p>
        <h1 className="mx-auto mt-4 max-w-5xl font-prata text-[clamp(2.7rem,7.2vw,6.8rem)] leading-[1] tracking-[-0.03em] text-[#2e1a1d]">Vintage cars for the day you&apos;ll <span className="text-[#7a1e33]">always remember.</span></h1>
      </div>
      {/* the car, dressed: a wine ribbon from each corner to a bow at the bumper */}
      <div className="relative mx-auto mt-10 aspect-[4/5] max-w-6xl overflow-hidden rounded-[50%_50%_1.5rem_1.5rem/28%_28%_1.5rem_1.5rem] shadow-[0_40px_80px_-30px_#7a1e33aa] md:aspect-[2/1] md:rounded-[50%_50%_2rem_2rem/60%_60%_2rem_2rem]">
        <Photo photo={p.hero} priority sizes="(min-width:1152px) 1152px, 100vw" className="object-cover object-[50%_70%]" frameClassName="absolute inset-0" />
        <svg viewBox="0 0 1152 576" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          {[["M40 250C260 330 430 470 576 548", 34], ["M1112 250C892 330 722 470 576 548", 34]].map(([d, w]) => (
            <g key={d} fill="none" strokeLinecap="round">
              <path d={d as string} stroke="#5d1325" strokeWidth={w} pathLength={1} className="fx-draw-in" />
              <path d={d as string} stroke="#8f2440" strokeWidth={Number(w) - 10} pathLength={1} className="fx-draw-in" />
              <path d={d as string} stroke="#d9869a" strokeWidth="3" pathLength={1} className="fx-draw-in" />
            </g>
          ))}
        </svg>
        <svg viewBox="0 0 240 150" className="fx-pop absolute bottom-0 left-1/2 w-44 -translate-x-1/2 md:w-60" style={vars({ "--fx-d": "1.5s" })} aria-hidden>
          <path d="M112 76 70 148 98 138 118 88ZM128 76l42 72-28-10-20-50Z" fill="#5d1325" />
          <path d="M116 70C70 10 12 20 14 62s58 52 102 16Z" fill="#8f2440" /><path d="M124 70c46-60 104-50 102-8s-58 52-102 16Z" fill="#8f2440" />
          <path d="M112 72C80 42 44 42 36 60M128 72c32-30 68-30 76-12" fill="none" stroke="#5d1325" strokeWidth="5" />
          <rect x="104" y="58" width="32" height="34" rx="9" fill="#a83351" />
        </svg>
      </div>
      <div className="mx-auto mt-10 grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_auto_1fr] md:text-left">
        <p className="font-lora text-lg leading-relaxed text-[#2e1a1d]">Hand-restored classics, a uniformed chauffeur, ribbons and fresh florals — from the baraat to the vidaai.</p>
        <a href="#enquire" className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#7a1e33] px-8 py-4 font-lora text-[#fbf6ee] hover:bg-[#2e1a1d]"><Heart className="size-4 fill-current" aria-hidden /> Check your date</a>
        <p className="font-prata text-[#7a1e33] md:text-right"><span className="text-4xl">2,400+</span> <span className="font-lora italic">weddings</span></p>
      </div>
      {petals.map(([x, t, d]) => (
        <span key={x} className="pointer-events-none absolute -top-8 z-10 h-4 w-3 animate-[petal_10s_linear_infinite] rounded-[80%_10%_80%_30%] bg-[#c94b68]" style={{ left: `${x}%`, animationDuration: `${t}s`, animationDelay: `-${d}s` }} aria-hidden />
      ))}
    </section>
  );
}

function Collection() {
  const cars = [
    [p.tall, "1967 Ford Mustang", "Candy-apple red · seats 2", "The couple's favourite for photographs."],
    [p.gallery[1], "1966 Mustang Fastback", "Wimbledon white, blue stripes", "For the groom who wants a little drama."],
    [p.gallery[5], "1959 Classic Cruiser", "Ruby red · chrome fins", "Perfect for a sunset vidaai."],
  ] as const;
  return (
    <section id="collection" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-prata text-5xl text-[#2e1a1d]">The collection</h2>
          <Ornament className="mt-5" />
        </Reveal>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-3">
          {cars.map(([ph, n, d, q]) => (
            <StaggerItem key={n} className="text-center">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] border border-[#7a1e33]/30 p-2">
                <div className="relative h-full overflow-hidden rounded-t-[999px]">
                  <Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
              </div>
              <h3 className="mt-6 font-prata text-2xl text-[#2e1a1d]">{n}</h3>
              <p className="mt-1 font-lora text-sm text-[#7a1e33]">{d}</p>
              <p className="mt-2 font-lora text-sm text-[#2e1a1d]/60 italic">{q}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Packages() {
  const pk = [
    ["Shagun", "₹35,000", ["One vintage car, 4 hours", "Ribbon & rose décor", "Uniformed chauffeur"]],
    ["Maharaja", "₹85,000", ["Couple car + 2 family cars", "Full fresh-flower décor", "Champagne toast at vidaai", "Photographer stop on route"]],
    ["Rajwada", "₹1,60,000", ["Three-day convoy", "Mehendi, baraat & reception", "Custom décor to your theme", "Dedicated coordinator"]],
  ] as const;
  return (
    <section id="packages" className="bg-[#fbf6ee] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-prata text-5xl text-[#2e1a1d]">Ceremony packages</h2>
          <Ornament className="mt-5" />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pk.map(([n, pr, items], i) => (
            <Reveal key={n} delay={i * 0.1} className={`relative border p-2 ${i === 1 ? "border-[#7a1e33] md:-translate-y-4" : "border-[#7a1e33]/25"}`}>
              <div className={`h-full border px-7 py-10 text-center ${i === 1 ? "border-[#7a1e33] bg-[#7a1e33] text-[#fbf6ee]" : "border-[#7a1e33]/25 bg-white text-[#2e1a1d]"}`}>
                {i === 1 && <Sparkles className="mx-auto mb-3 size-5" aria-hidden />}
                <h3 className="font-prata text-3xl">{n}</h3>
                <p className={`mt-2 font-lora text-xl italic ${i === 1 ? "text-[#fbf6ee]/85" : "text-[#7a1e33]"}`}>{pr}</p>
                <ul className="mt-8 space-y-3 font-lora text-sm">
                  {items.map((x) => <li key={x} className={`border-b pb-3 ${i === 1 ? "border-white/20" : "border-[#7a1e33]/15"}`}>{x}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="questions" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-square overflow-hidden rounded-full border-8 border-[#fbf6ee]">
          <Photo photo={p.gallery[3]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-prata text-4xl text-[#2e1a1d]">Before you book</h2></Reveal>
          <Accordion
            className="mt-8 font-lora"
            itemClassName="border-b border-[#7a1e33]/20"
            buttonClassName="py-5 text-left font-prata text-xl text-[#2e1a1d]"
            panelClassName="pb-5 text-[#2e1a1d]/70"
            defaultOpen={0}
            items={[
              { title: "How far ahead should we book?", content: "Wedding season (Nov – Feb) books 6–9 months ahead. Off-season dates are often available within a month." },
              { title: "Do you travel outside Jaipur?", content: "Yes — Udaipur, Jodhpur and Delhi NCR on covered transporters. Transit is charged at cost." },
              { title: "Can the décor match our theme?", content: "Absolutely. Our florist works from your colour palette; Maharaja and Rajwada include custom décor." },
              { title: "What happens if a car breaks down?", content: "A backup classic and mechanic follow every convoy. In 26 years we've never missed an arrival." },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function Enquire() {
  return (
    <section id="enquire" className="bg-[#7a1e33] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-3xl bg-[#fbf6ee] p-3">
        <div className="border border-[#7a1e33]/40 px-6 py-12 md:px-12">
          <Reveal className="text-center">
            <p className="font-lora text-sm tracking-[0.35em] text-[#7a1e33] uppercase italic">The pleasure of your enquiry</p>
            <h2 className="mt-3 font-prata text-4xl text-[#2e1a1d] md:text-5xl">Is your date available?</h2>
            <Ornament className="mt-5" />
          </Reveal>
          <ContactForm
            className="mt-10 font-lora"
            fields={[
              { name: "names", label: "Couple's names", type: "text", required: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "date", label: "Wedding date", type: "date", required: true, half: true },
              { name: "city", label: "City / venue", type: "text", required: true, half: true },
              { name: "package", label: "Package", type: "select", options: ["Shagun", "Maharaja", "Rajwada", "Not sure yet"], half: true },
              { name: "notes", label: "Your dream arrival", type: "textarea", rows: 3 },
            ]}
            labelClassName="text-sm text-[#7a1e33] italic"
            inputClassName="border-0 border-b border-[#7a1e33]/30 bg-transparent px-0 py-3 text-[#2e1a1d] focus:border-[#7a1e33]"
            buttonClassName="mx-auto block rounded-full bg-[#7a1e33] px-12 py-4 text-[#fbf6ee] hover:bg-[#2e1a1d]"
            submitLabel="Send enquiry"
            successClassName="text-center text-[#2e1a1d]"
            successTitle="Congratulations!"
            successMessage="We'll check your date and call you within a day."
          />
        </div>
      </div>
    </section>
  );
}

function Day() {
  const d = [
    ["9:00", "Car arrives at the bride's home, decorated with fresh flowers"],
    ["11:30", "Baraat procession, with the chauffeur at walking pace"],
    ["16:00", "Couple portraits with the car at your photographer's location"],
    ["21:00", "The vidaai: a grand exit from the venue to your new home"],
  ];
  const road = "M-20 210C140 60 260 60 380 180S620 330 760 200 980 50 1220 190";
  return (
    <section id="day" className="overflow-hidden bg-[#7a1e33] px-5 py-24 font-lora text-[#fbf6ee] md:px-10 md:py-32">
      <h2 className="text-center font-prata text-5xl md:text-8xl">Your wedding day, by car</h2>
      {/* the route, with the car on it */}
      <div className="relative mx-auto mt-10 hidden max-w-7xl md:block" aria-hidden>
        <svg viewBox="0 0 1200 360" className="w-full overflow-visible">
          <path d={road} fill="none" stroke="#5d1325" strokeWidth="44" strokeLinecap="round" />
          <path d={road} fill="none" stroke="#f3cdb0" strokeWidth="3" strokeDasharray="16 16" />
          {[[150, 95], [400, 197], [760, 200], [1050, 116]].map(([x, y], i) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <circle r="33" fill="#fbf6ee" /><circle r="27" fill="none" stroke="#7a1e33" />
              <g fill="none" stroke="#7a1e33" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={["M-14 2 0-12 14 2M-9-2V13H9V-2", "M-14 6C-8-12 8-12 14 6ZM-14 10H14M0-7V-14", "M-14-8H14V11H-14ZM-5-8-2-13H4L6-8M0 7a6 6 0 1 0 0-12 6 6 0 0 0 0 12", "M0 12C-22-4-8-18 0-7 8-18 22-4 0 12Z"][i]} />
              </g>
            </g>
          ))}
          <g className="animate-[lap_16s_ease-in-out_infinite_alternate]" style={{ offsetPath: `path("${road}")` }}>
            <path d="M-40 8C-40-4-26-6-18-8L-8-20H14L24-7C36-6 42-2 42 8Z" fill="#fbf6ee" /><path d="M-10-8-4-16H11L18-8Z" fill="#7a1e33" /><circle cx="-22" cy="9" r="8" fill="#2e1a1d" /><circle cx="25" cy="9" r="8" fill="#2e1a1d" /><circle cx="-22" cy="9" r="3" fill="#fbf6ee" /><circle cx="25" cy="9" r="3" fill="#fbf6ee" />
          </g>
        </svg>
      </div>
      <ol className="mx-auto mt-12 grid max-w-7xl gap-10 md:mt-0 md:grid-cols-4 md:gap-8">
        {d.map(([t, x], i) => (
          <li key={t} className={`border-l border-[#f3cdb0] pl-5 ${["", "md:mt-14", "md:mt-14", ""][i]}`}>
            <span className="font-prata text-5xl text-[#ffd9bd]">{t}</span>
            <p className="mt-3 text-lg">{x}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Couples() {
  const q = [
    ["The vintage convertible was the talk of the wedding. Our chauffeur even helped with my lehenga.", "Ishita & Varun", "I", "V"],
    ["Flowers matched our mandap perfectly, and the car arrived 20 minutes early.", "Neha & Kabir", "N", "K"],
  ];
  return (
    <section id="couples" className="overflow-hidden bg-white px-5 py-24 font-lora md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-prata text-5xl text-[#2e1a1d] md:text-7xl">With love, from our couples</h2>
        {/* envelopes: the note slides out */}
        <div className="mt-24 grid gap-24 md:grid-cols-2 md:gap-10">
          {q.map(([t, n, a, b]) => (
            <figure key={n} className="group relative pt-8 pb-40">
              <div className="absolute inset-x-0 bottom-0 h-64 rounded-xl bg-[#5d1325]" aria-hidden />
              <div className="relative mx-6 min-h-64 bg-[#fffaf2] px-8 pt-9 pb-20 text-center shadow-lg outline-1 -outline-offset-8 outline-[#7a1e33]/50 transition-transform duration-700 ease-out group-hover:-translate-y-10 md:mx-9">
                <blockquote className="text-xl leading-relaxed text-[#2e1a1d] italic">&ldquo;{t}&rdquo;</blockquote>
                <figcaption className="mt-4 font-prata text-lg text-[#7a1e33]">{n}</figcaption>
              </div>
              <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-52 w-full" aria-hidden>
                <path d="M0 0 250 130 500 0V188a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12Z" fill="#8f2440" /><path d="M2 196 210 92M498 196 290 92" stroke="#6d1830" strokeWidth="2" />
              </svg>
              <span className="absolute bottom-10 left-1/2 grid size-24 -translate-x-1/2 place-items-center rounded-[46%_54%_50%_50%/52%_48%_54%_46%] bg-[radial-gradient(circle_at_35%_30%,#e6b665,#b07d2c)] font-prata text-xl text-[#5d1325] shadow-lg" aria-hidden>{a}&amp;{b}</span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2e1a1d] px-5 py-12 text-center font-lora text-sm text-[#fbf6ee]/60 md:px-10">
      <p className="font-prata text-2xl text-[#fbf6ee]">Royal Wedding Cars</p>
      <p className="mt-3">C-Scheme, Jaipur, Rajasthan · <a href="tel:+911412378899" className="hover:text-white">+91 141 237 8899</a></p>
      <p className="mt-2 italic">© 2026 · With love, since 1998</p>
    </footer>
  );
}

export default function CarRental08() {
  return (
    <div className="bg-[#fbf6ee]">
      <Header />
      <main>
        <Hero />
        <Collection />
        <Packages />
        <Day />
        <Couples />
        <Questions />
        <Enquire />
      </main>
      <Footer />
    </div>
  );
}
