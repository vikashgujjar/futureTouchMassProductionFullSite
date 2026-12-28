import { BadgeCheck, Clock, Leaf, ShieldCheck, Star } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { CleanQuote } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* SparkleClean — "Fresh Clean": aqua, white, bubbles, instant quote widget. Poppins. */

const p = getPhotos("home-service-01");
const links = [
  { label: "Quote", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Why us", href: "#why" },
  { label: "Book", href: "#book" },
];

function Bubbles() {
  return (
    <>
      {[["top-16 left-[6%] size-10", 5], ["top-40 left-[40%] size-6", 4], ["bottom-20 left-[12%] size-14", 7], ["top-10 right-[8%] size-8", 6]].map(([c, d], i) => (
        <Float key={i} duration={d as number} className={`absolute rounded-full border-2 border-[#00b4d8]/30 bg-white/40 ${c}`}><span /></Float>
      ))}
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#f2fbff]/90 font-poppins backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-bold text-[#03324a]">
          <span className="grid size-9 place-items-center rounded-full bg-[#00b4d8] text-white">✦</span> SparkleClean
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-[#03324a]/70 md:flex">
          {links.slice(1, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#00b4d8]">{l.label}</a>)}
          <a href="tel:+919900112233" className="font-semibold text-[#03324a]">99001 12233</a>
          <a href="#book" className="rounded-full bg-[#00b4d8] px-5 py-2.5 font-semibold text-white hover:bg-[#03324a]">Book a clean</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#03324a]" panelClassName="bg-white text-[#03324a] shadow-lg" linkClassName="text-2xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f2fbff] px-5 pt-8 pb-20 font-poppins text-[#03324a] md:px-10">
      <Bubbles />
      <div className="relative mx-auto max-w-[92rem]">
        <p className="flex items-center gap-1.5 text-sm font-medium"><Star className="size-4 fill-[#ffb703] text-[#ffb703]" aria-hidden /> 4.9 · 18,000 homes cleaned in Bengaluru</p>
        <h1 className="mt-3 text-[clamp(3.1rem,9.6vw,9.6rem)] leading-[0.92] font-bold tracking-[-0.055em]">Come home to <span className="text-[#0086a3]">sparkling.</span></h1>
        {/* a grimy window, wiped clear by a squeegee */}
        <div className="relative mt-8 aspect-[4/3] overflow-clip rounded-[2rem] border-[10px] border-white bg-white shadow-[0_40px_90px_-40px_#03324a99] md:aspect-[21/9] md:border-[18px]">
          <Photo photo={p.hero} priority sizes="(min-width:1472px) 1472px, 100vw" className="object-cover object-[50%_35%]" frameClassName="absolute inset-0" />
          <div className="absolute inset-0 animate-[wipe-off_3.4s_cubic-bezier(0.5,0,0.2,1)_0.7s_both] bg-[radial-gradient(circle_at_20%_30%,#d9e9ec_0_4%,transparent_5%),radial-gradient(circle_at_70%_60%,#e6f1f2_0_6%,transparent_7%),linear-gradient(#cfdfe0ee,#b9cfd3f2)] backdrop-blur-md" aria-hidden />
          <div className="absolute inset-y-0 left-0 w-full animate-[squeegee_3.4s_cubic-bezier(0.5,0,0.2,1)_0.7s_both]" aria-hidden>
            <span className="absolute inset-y-[2%] left-0 w-4 rounded-full bg-[#03324a] md:w-6" />
            <span className="absolute top-1/2 left-3 h-6 w-40 -translate-y-1/2 rounded-full bg-[#00b4d8] md:left-5 md:h-10 md:w-72" />
          </div>
          {["left-[12%] top-[18%]", "left-[38%] top-[60%]", "right-[14%] top-[24%]"].map((c, i) => (
            <svg key={c} viewBox="0 0 40 40" className={`absolute w-10 animate-[twinkle_2.8s_ease-in-out_infinite] md:w-20 ${c}`} style={{ animationDelay: `${4 + i * 0.7}s` }} aria-hidden><path d="M20 0C21 14 26 19 40 20 26 21 21 26 20 40 19 26 14 21 0 20 14 19 19 14 20 0Z" fill="#fff" /></svg>
          ))}
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_32rem] lg:px-14">
          <p className="max-w-xl text-xl leading-relaxed font-medium md:text-2xl">Background-verified cleaners, eco-friendly products and a price you see before you book. Pick a slot — we&apos;ll handle the rest.</p>
          <div className="relative z-10 lg:-mt-44"><CleanQuote /></div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    [p.gallery[0], "Regular home clean", "Dusting, mopping, bathrooms and kitchen surfaces — weekly or fortnightly."],
    [p.gallery[3], "Kitchen deep clean", "Degreasing cabinets, chimney exterior, tiles and appliances."],
    [p.gallery[4], "Bathroom deep clean", "Descaling, grout scrubbing and sanitising fixtures."],
    [p.about, "Move-in / move-out", "An empty-home top-to-bottom clean so you get your deposit back."],
  ] as const;
  return (
    <section id="services" className="overflow-hidden bg-[#8fe0f2] py-24 font-poppins text-[#03324a] md:py-32">
      <h2 className="px-5 text-center text-5xl leading-[0.95] font-bold tracking-[-0.05em] md:text-8xl">Cleans for every corner</h2>
      {/* pegged out on a washing line */}
      <div className="relative mx-auto mt-16 max-w-[92rem] px-5 md:px-10">
        <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-10 w-full lg:block" aria-hidden><path d="M0 6Q500 46 1000 6" fill="none" stroke="#fff" strokeWidth="4" vectorEffect="non-scaling-stroke" /></svg>
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([ph, t, d], i) => (
            <li key={t} className={`relative ${["lg:mt-4", "lg:mt-7", "lg:mt-7", "lg:mt-4"][i]}`}>
              <div className="fx-sway relative bg-white p-4 pb-7 shadow-[0_24px_40px_-24px_#03324a]" style={vars({ "--fx-deg": `${1.2 + (i % 3) * 0.5}deg`, "--fx-t": `${3.6 + i * 0.5}s` })}>
                {["left-7", "right-7"].map((c) => <span key={c} className={`absolute -top-6 h-12 w-4 rounded-sm bg-[#ffb703] ring-1 ring-[#03324a]/20 ${c}`} aria-hidden />)}
                <div className="relative aspect-[4/5] overflow-hidden"><Photo photo={ph} sizes="(min-width:1024px) 23vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
                <h3 className="mt-5 text-2xl leading-tight font-bold tracking-tight">{t}</h3>
                <p className="mt-2 text-base">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Why() {
  const w = [
    [BadgeCheck, "Verified pros", "Police-verified, trained in-house for 60 hours."],
    [Leaf, "Eco products", "Plant-based, child- and pet-safe cleaners."],
    [ShieldCheck, "Re-clean guarantee", "Not happy? We come back within 24 hours, free."],
    [Clock, "On time, every time", "Arrival window of 30 minutes, tracked live."],
  ] as const;
  return (
    <section id="why" className="bg-[#03324a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal><h2 className="font-poppins text-4xl font-bold text-white md:text-5xl">Why 18,000 homes trust us</h2></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {w.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="rounded-3xl bg-white/5 p-6 font-poppins">
                <Icon className="size-7 text-[#00b4d8]" aria-hidden />
                <h3 className="mt-4 font-semibold text-white">{t}</h3>
                <p className="mt-1 text-sm text-white/60">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
          <Photo photo={p.gallery[1]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#f2fbff] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-poppins text-4xl font-bold text-[#03324a] md:text-5xl">Lock in your slot</h2>
          <p className="mt-4 font-poppins text-[#03324a]/65">Slots from 8am to 6pm, 7 days a week across Bengaluru. Pay after the clean.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem]">
            <Photo photo={p.gallery[2]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-poppins shadow-sm md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "Cleaning type", type: "select", options: ["Regular clean", "Deep clean", "Move-in / out", "Kitchen only", "Bathrooms only"], required: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Start time", type: "time", required: true, half: true },
            { name: "address", label: "Address & landmark", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="text-sm font-medium text-[#03324a]"
          inputClassName="rounded-2xl border-2 border-[#03324a]/10 bg-[#f2fbff] px-4 py-3 text-[#03324a] focus:border-[#00b4d8]"
          buttonClassName="w-full rounded-full bg-[#00b4d8] py-4 font-semibold text-white hover:bg-[#03324a]"
          submitLabel="Confirm booking"
          successClassName="text-[#03324a]"
          successTitle="Sparkle incoming ✨"
          successMessage="We'll SMS your cleaner's name and photo the evening before."
        />
      </div>
    </section>
  );
}

function Checklist() {
  const c = [
    ["Kitchen", ["Degrease hob and chimney filter", "Inside microwave and fridge", "Cabinet fronts and tiles"]],
    ["Bathrooms", ["Descale taps and showers", "Scrub grout and floor", "Disinfect toilet and basin"]],
    ["Living & bedrooms", ["Dust fans, lights and ledges", "Vacuum sofa and mattress", "Mop and polish floors"]],
  ] as const;
  return (
    <section id="checklist" className="bg-white px-5 py-24 font-poppins text-[#03324a] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.2fr]">
        <h2 className="text-5xl leading-[0.95] font-bold tracking-[-0.05em] md:text-8xl lg:sticky lg:top-28 lg:self-start">What a deep clean covers</h2>
        {/* a clipboard you can really tick */}
        <div className="relative rounded-[2rem] bg-[#ffb703] p-4 pt-16 shadow-[0_40px_80px_-40px_#03324a] md:p-7 md:pt-20">
          <span className="absolute top-4 left-1/2 h-9 w-44 -translate-x-1/2 rounded-xl bg-[#03324a] md:h-11" aria-hidden />
          <div className="rounded-xl bg-white px-6 py-8 md:px-12">
            {c.map(([room, items]) => (
              <fieldset key={room} className="border-b-2 border-dashed border-[#03324a]/20 py-7 last:border-0">
                <legend className="float-left mb-4 w-full text-2xl font-bold">{room}</legend>
                <div className="clear-both space-y-1">
                  {items.map((x) => (
                    <label key={x} className="group flex cursor-pointer items-center gap-4 py-2 text-lg md:text-xl">
                      <input type="checkbox" className="peer sr-only" />
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg border-[3px] border-[#03324a] text-transparent transition peer-checked:border-[#0086a3] peer-checked:bg-[#0086a3] peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#0086a3]" aria-hidden>✓</span>
                      <span className="bg-[linear-gradient(#0086a3,#0086a3)] bg-[length:0%_3px] bg-left bg-no-repeat transition-[background-size] duration-500 peer-checked:bg-[length:100%_3px]">{x}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const q = [
    ["Two people, four hours, and our 3BHK looked brand new before Diwali.", "Pallavi · Whitefield"],
    ["They moved every piece of furniture. Found my missing earring under the bed!", "Sameer · Indiranagar"],
    ["Booked at 9, cleaners arrived by 11. Fair price, no add-on surprises.", "Leela · HSR Layout"],
  ];
  return (
    <section id="reviews" className="relative overflow-hidden bg-[#03324a] px-5 py-24 font-poppins text-white md:px-10 md:py-32">
      <h2 className="text-center text-5xl leading-[0.95] font-bold tracking-[-0.05em] md:text-8xl">Sparkling reviews</h2>
      {/* each one floats past inside a soap bubble */}
      <div className="mx-auto mt-16 flex max-w-[92rem] flex-wrap items-start justify-center gap-6 lg:flex-nowrap">
        {q.map(([t, n], i) => (
          <figure key={n} className={`fx-bob relative grid aspect-square w-full max-w-[23rem] shrink place-content-center rounded-full bg-[radial-gradient(circle_at_32%_24%,#ffffff55_0_6%,transparent_18%),radial-gradient(circle_at_50%_50%,transparent_52%,#7be0ff55_62%,#ffb3e655_67%,#fff3a855_70%)] p-14 text-center ring-1 ring-white/40 lg:max-w-[28rem] ${["", "lg:mt-20", "lg:mt-6"][i]}`} style={vars({ "--fx-y": "-22px", "--fx-t": `${4 + i}s` })}>
            <p className="text-[#ffb703]" aria-label="5 out of 5 stars">★★★★★</p>
            <blockquote className="mt-3 text-lg leading-snug font-medium md:text-xl">&ldquo;{t}&rdquo;</blockquote>
            <figcaption className="mt-3 text-sm text-[#8fe0f2]">{n}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-poppins md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-poppins text-4xl font-bold text-[#03324a] md:text-5xl">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need to provide cleaning supplies?", content: "No. Our team brings eco-friendly products, machines and microfibre cloths." },
              { title: "Do I need to be home?", content: "Only to let the team in and do a walk-through at the end. Many customers leave a key with security." },
              { title: "Are your cleaners verified?", content: "Every cleaner is police-verified, trained in-house for three weeks and insured." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-[#f2fbff]"
            buttonClassName="px-6 py-5 font-semibold text-[#03324a]"
            panelClassName="px-6 pb-5 text-[#03324a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-5 py-10 font-poppins text-sm text-[#03324a]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-bold text-[#03324a]">SparkleClean Home Services</p>
        <a href="mailto:hello@sparkleclean.in" className="hover:text-[#00b4d8]">hello@sparkleclean.in</a>
        <p>© 2026 · Bengaluru</p>
      </div>
    </footer>
  );
}

export default function HomeService01() {
  return (
    <div className="bg-[#f2fbff]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Why />
        <Checklist />
        <Reviews />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
