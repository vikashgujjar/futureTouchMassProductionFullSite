import { Anchor, Fish, Sun, Waves } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Coastal Catch — "Seaside Seafood": sand, navy, rope lines, daily catch board, Playfair Display + DM Sans. */

const p = getPhotos("restaurant-08");
const links = [
  { label: "Today's catch", href: "#catch" },
  { label: "Plates", href: "#plates" },
  { label: "Deck", href: "#deck" },
  { label: "Book", href: "#book" },
];

const catchBoard = [
  ["Pomfret (silver)", "Malvan", "Tawa fry or Goan curry", "₹1,350", "Plenty"],
  ["Tiger prawns", "Ratnagiri", "Butter garlic or koliwada", "₹1,180", "Plenty"],
  ["Lobster", "Vengurla", "Grilled, lime-chilli butter", "₹3,200", "Limited"],
  ["Rock oysters", "Karwar", "Raw, kokum mignonette", "₹180 ea", "Low"],
  ["Kingfish (surmai)", "Malvan", "Rava fry, recheado", "₹980", "Plenty"],
  ["Mud crab", "Alibaug", "Pepper masala", "₹2,400", "Limited"],
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-dm-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-playfair text-2xl font-bold text-white">
          <Anchor className="size-6" aria-hidden /> Coastal Catch
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-white/90 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#f4ede1]">{l.label}</a>)}
          <a href="#book" className="rounded-full bg-[#f4ede1] px-6 py-2.5 font-semibold text-[#123a5a] hover:bg-white">Book a table</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-white" panelClassName="bg-[#123a5a] text-[#f4ede1]" linkClassName="font-playfair text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  const wave = "M0 40c120 30 240 30 360 0s240-30 360 0 240 30 360 0 240-30 360 0 240 30 360 0 240-30 360 0 240 30 360 0 240-30 360 0V400H0Z";
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-[linear-gradient(#f7c98b,#f4a76b_30%,#ee8f62_52%)] px-5 md:px-10">
      <div className="absolute top-[8%] left-1/2 -z-20 size-[62vw] max-h-[34rem] max-w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#fff3d2,#ffd98d_60%,#ffc46b)] md:left-[68%]" aria-hidden />
      <div className="mx-auto w-full max-w-7xl pt-28 md:pt-32">
        <p className="flex items-center gap-2 font-dm-sans text-sm tracking-[0.2em] text-[#0f1d2b] uppercase"><Sun className="size-4" aria-hidden /> Off the boats by 6am · Candolim, Goa</p>
        <h1 className="mt-5 font-playfair text-[clamp(3.3rem,9.4vw,9.4rem)] leading-[0.88] font-bold tracking-[-0.03em] text-[#0f1d2b]">
          <span className="block">From the</span>
          <span className="block">Arabian Sea</span>
          <span className="block text-[#fff8ea]">to your plate.</span>
        </h1>
        <a href="#catch" className="relative z-20 mt-8 inline-flex items-center gap-3 rounded-full bg-[#0f1d2b] px-8 py-4 font-dm-sans font-semibold text-[#f4ede1] hover:bg-[#123a5a]">
          <Fish className="size-5" aria-hidden /> See today&apos;s catch
        </a>
      </div>
      {/* the plate rides the swell like a boat */}
      <div className="relative z-0 mx-auto mt-6 w-[74vw] max-w-[25rem] md:absolute md:right-[7%] md:bottom-[13%] md:mt-0 md:w-[33vw] md:max-w-[29rem]">
        <div className="fx-bob" style={vars({ "--fx-y": "-22px", "--fx-t": "3.4s" })}>
          <div className="fx-sway" style={vars({ "--fx-deg": "4deg", "--fx-t": "4.6s", "--fx-o": "50% 100%" })}>
            <div className="relative aspect-square overflow-hidden rounded-full border-[14px] border-[#fffaf0] shadow-[inset_0_0_0_3px_#123a5a,0_30px_60px_#0f1d2b66]">
              <Photo photo={p.hero} priority sizes="(min-width:768px) 33vw, 74vw" className="object-cover" frameClassName="absolute inset-0" />
            </div>
          </div>
        </div>
      </div>
      {[["#2f8f9d", "h-[36%]", 17, "z-0 opacity-90"], ["#1d6483", "h-[27%]", 12, "z-10 opacity-95"], ["#123a5a", "h-[17%]", 8, "z-10"]].map(([c, h, t, z], i) => (
        <div key={i} className={`pointer-events-none absolute inset-x-0 bottom-0 ${h} ${i === 0 ? "-z-10" : z}`} aria-hidden>
          <svg viewBox="0 0 2880 400" preserveAspectRatio="none" className="h-full w-[200%] animate-[swell_12s_linear_infinite]" style={{ animationDuration: `${t}s`, animationDirection: i % 2 ? "reverse" : "normal" }}><path d={wave} fill={c as string} /></svg>
        </div>
      ))}
      {[[12, 9], [44, 14], [70, 11]].map(([b, t], i) => (
        <svg key={i} viewBox="0 0 90 40" className="pointer-events-none absolute z-10 w-16 animate-[van-cross_14s_linear_infinite] text-[#ffd98d] md:w-20" style={{ bottom: `${3 + i * 4}%`, animationDuration: `${t}s`, animationDelay: `-${b / 5}s` }} aria-hidden>
          <path d="M88 20C70 2 36 2 20 18L2 4v32L20 22C36 38 70 38 88 20Z" fill="currentColor" /><circle cx="70" cy="17" r="3" fill="#0f1d2b" />
        </svg>
      ))}
      <svg className="absolute inset-x-0 -bottom-px z-20 h-10 w-full text-[#f4ede1]" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 40c120 25 240 25 360 0s240-25 360 0 240 25 360 0 240-25 360 0v40H0z" />
      </svg>
    </section>
  );
}

function CatchBoard() {
  return (
    <section id="catch" className="bg-[#f4ede1] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-dm-sans text-sm tracking-[0.25em] text-[#123a5a]/60 uppercase">Updated 6:40am today</p>
            <h2 className="mt-2 font-playfair text-5xl font-bold text-[#0f1d2b] md:text-6xl">The daily catch board</h2>
          </div>
          <p className="max-w-xs font-dm-sans text-sm text-[#0f1d2b]/60">Prices by weight for two. When it&apos;s gone, it&apos;s gone — we never freeze.</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 overflow-x-auto rounded-2xl border-4 border-[#123a5a] bg-[#123a5a] p-2">
          <table className="w-full min-w-[640px] font-dm-sans text-sm text-[#f4ede1]">
            <thead>
              <tr className="text-left text-xs tracking-[0.2em] text-[#f4ede1]/60 uppercase">
                <th className="px-4 py-3">Fish</th><th className="px-4">From</th><th className="px-4">How we cook it</th><th className="px-4">Price</th><th className="px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {catchBoard.map(([f, from, how, pr, st]) => (
                <tr key={f} className="border-t border-dashed border-[#f4ede1]/20">
                  <td className="px-4 py-4 font-playfair text-lg">{f}</td>
                  <td className="px-4 text-[#f4ede1]/70">{from}</td>
                  <td className="px-4 text-[#f4ede1]/70">{how}</td>
                  <td className="px-4 font-semibold">{pr}</td>
                  <td className="px-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${st === "Plenty" ? "bg-[#4fb38a]/20 text-[#7fe0b6]" : "bg-[#f0a54a]/20 text-[#ffc47a]"}`}>{st}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

function Plates() {
  const plates = [
    [p.gallery[3], "Oysters on ice", "Karwar rock oysters, kokum mignonette"],
    [p.gallery[2], "Tiger prawns", "Butter-garlic or crisp koliwada, your pick"],
    [p.tall, "Whole grilled snapper", "Recheado masala, lime, sea salt"],
    [p.gallery[1], "Fish & lemon", "Line-caught, pan-seared, brown butter"],
  ] as const;
  return (
    <section id="plates" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="text-center font-playfair text-5xl font-bold text-[#0f1d2b]">Plates we&apos;re known for</h2></Reveal>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plates.map(([ph, t, d], i) => (
            <StaggerItem key={t} className={i % 2 ? "lg:mt-12" : ""}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-playfair text-2xl text-[#0f1d2b]">{t}</h3>
              <p className="mt-1 font-dm-sans text-sm text-[#0f1d2b]/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Deck() {
  return (
    <section id="deck" className="bg-[#123a5a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <Waves className="size-8 text-[#f4ede1]/60" aria-hidden />
          <h2 className="mt-4 font-playfair text-5xl font-bold text-[#f4ede1]">Sunset on the deck</h2>
          <p className="mt-5 font-dm-sans leading-relaxed text-[#f4ede1]/75">Forty seats on a teak deck, twenty steps from the waterline. Feni sours, kokum spritzes and a live acoustic set every Friday and Saturday from 6pm.</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 font-dm-sans text-sm text-[#f4ede1]">
            {["Golden hour 6 – 7pm", "Live music Fri & Sat", "Kids welcome till 9pm", "Private deck for 30"].map((x) => (
              <li key={x} className="border-l-2 border-[#f4ede1]/40 pl-3">{x}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <Photo photo={p.about} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#f4ede1] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="font-playfair text-5xl font-bold text-[#0f1d2b]">Book a table by the sea</h2>
          <p className="mt-5 font-dm-sans text-[#0f1d2b]/70">Candolim Beach Road, near Fort Aguada, Goa 403515<br />Open daily, 12pm – 11pm</p>
          <a href="tel:+918322489900" className="mt-6 inline-block font-playfair text-3xl text-[#123a5a] underline decoration-1 underline-offset-8">+91 832 248 9900</a>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-white p-6 font-dm-sans shadow-lg md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Time", type: "time", required: true, half: true },
            { name: "seating", label: "Seating", type: "select", options: ["Deck (sea view)", "Indoor", "No preference"], required: true, half: true },
            { name: "guests", label: "Guests", type: "number", required: true, half: true },
            { name: "hold", label: "Hold a fish from the board?", type: "textarea", rows: 2 },
          ]}
          labelClassName="text-sm font-medium text-[#0f1d2b]"
          inputClassName="rounded-xl border border-[#0f1d2b]/15 bg-[#f4ede1]/50 px-4 py-3 text-[#0f1d2b] focus:border-[#123a5a]"
          buttonClassName="w-full rounded-full bg-[#123a5a] py-4 font-semibold text-white hover:bg-[#0f1d2b]"
          submitLabel="Book my table"
          successClassName="text-[#0f1d2b]"
          successTitle="See you by the water"
          successMessage="Your table is booked. We'll WhatsApp you a confirmation."
        />
      </div>
    </section>
  );
}

function Tides() {
  const t = [
    ["Sunset seating", "18:30", "The deck faces west: book this one early.", "left-[6%] top-[60%]"],
    ["High tide", "20:10", "Waves come right up to the rope line.", "left-[31%] top-[26%]"],
    ["Low tide", "02:25", "Morning boats leave at first light.", "left-[73%] top-[42%]"],
  ];
  const curve = "M0 260C120 210 230 90 380 90S640 200 760 290 960 420 1040 420s130-30 160-50";
  return (
    <section id="tides" className="overflow-clip bg-[#123a5a] pt-24 font-dm-sans text-[#f4ede1] md:pt-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <p className="text-xs tracking-[0.3em] text-[#7fe0b6] uppercase">Today on the water</p>
        <h2 className="mt-2 font-playfair text-5xl font-bold md:text-8xl">Tides &amp; sunset</h2>
      </div>
      {/* tonight's tide, drawn as you scroll */}
      <div className="relative mt-10 md:mt-4">
        <svg viewBox="0 0 1200 520" preserveAspectRatio="none" className="h-48 w-full md:h-[34rem]" aria-hidden>
          <path d={`${curve}V520H0Z`} fill="#1d6483" />
          <path d={`${curve}V520H0Z`} fill="#2f8f9d" opacity="0.35" transform="translate(0 50)" />
          <path d={curve} fill="none" stroke="#7fe0b6" strokeWidth="5" vectorEffect="non-scaling-stroke" pathLength={1} className="fx-draw" />
        </svg>
        <div className="grid gap-px bg-[#1d6483] px-5 pb-16 md:static md:block md:p-0">
          {t.map(([n, tm, d, pos]) => (
            <div key={n} className={`border-t border-white/25 py-6 md:absolute md:w-64 md:border-0 md:py-0 ${pos}`}>
              <p className="font-playfair text-6xl font-bold text-[#ffc27a]">{tm}</p>
              <h3 className="mt-1 text-lg font-semibold">{n}</h3>
              <p className="text-[#f4ede1]/90">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const q = [
    ["The pomfret came off a boat that morning, and you could taste it. Sunset on the deck was the cherry on top.", "Neha, Goa", -4],
    ["Ask for the crab butter-garlic. Messy, glorious, worth every napkin.", "Rahul, Pune", 3],
    ["The staff told us exactly which fish came in that day. Honest seafood is rare.", "Sana, Mumbai", -2],
  ] as const;
  return (
    <section id="reviews" className="relative overflow-hidden bg-[linear-gradient(#1d6483_0,#1d6483_7rem,#f0dfbf_7rem)] px-5 pb-28 font-dm-sans md:px-10">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 top-24 h-20 w-full" aria-hidden><path d="M0 0H1440V40C1300 90 1200 20 1040 50S760 90 600 50 300 20 180 60 40 70 0 50Z" fill="#1d6483" /><path d="M0 52C40 72 140 62 180 62 300 22 440 12 600 52S880 92 1040 52 1300 92 1440 42" fill="none" stroke="#fff" strokeWidth="7" opacity="0.85" /></svg>
      <div className="relative mx-auto max-w-7xl pt-56">
        <h2 className="text-center font-playfair text-6xl font-bold text-[#0f1d2b] md:text-9xl">Washed ashore</h2>
        {/* messages in bottles, half buried in the sand */}
        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          {q.map(([t, n, r]) => (
            <figure key={n} className="relative transition-transform duration-700 hover:-translate-y-3 hover:rotate-0" style={{ rotate: `${r}deg` }}>
              <div className="flex items-center" aria-hidden>
                <span className="ml-auto h-9 w-10 rounded-l-md bg-[#b07a45]" />
              </div>
              <div className="relative -mt-9 mr-9 rounded-[3.5rem_2rem_2rem_3.5rem] border-4 border-[#2f8f9d]/60 bg-[linear-gradient(105deg,#ffffffcc,#a9dcd899_20%,#7fc9c777_60%,#ffffff99)] p-6 shadow-[0_30px_30px_-20px_#0f1d2b88]">
                <blockquote className="rounded-sm bg-[#fffaf0] px-6 py-7 text-lg text-[#0f1d2b] shadow-md">
                  <p className="font-playfair text-xl leading-snug">&ldquo;{t}&rdquo;</p>
                  <figcaption className="mt-4 font-semibold text-[#123a5a]">{n} <span className="text-[#b5651d]">★★★★★</span></figcaption>
                </blockquote>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f1d2b] px-5 py-12 font-dm-sans text-sm text-[#f4ede1]/60 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-dashed border-[#f4ede1]/20 pt-8 md:flex-row">
        <p className="flex items-center gap-2 font-playfair text-xl text-[#f4ede1]"><Anchor className="size-5" aria-hidden /> Coastal Catch</p>
        <p>Candolim, Goa · Sustainable catch, no trawler fish</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Restaurant08() {
  return (
    <div className="bg-[#f4ede1]">
      <Header />
      <main>
        <Hero />
        <CatchBoard />
        <Plates />
        <Deck />
        <Tides />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
