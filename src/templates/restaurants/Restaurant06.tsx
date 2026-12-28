import { Bike, Leaf, Recycle, Sprout } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { BowlBuilder } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Green Bowl Kitchen — "Fresh Healthy": mint white, leaf green, rounded blobs, Bricolage Grotesque + Figtree. */

const p = getPhotos("restaurant-06");
const links = [
  { label: "Build a bowl", href: "#build" },
  { label: "Favourites", href: "#favourites" },
  { label: "Why us", href: "#why" },
  { label: "Order", href: "#order" },
];

const favs = [
  { n: "Poke Power", kcal: 540, tag: "High protein", ph: p.gallery[1], pr: "₹449" },
  { n: "Garden Glow", kcal: 380, tag: "Vegan", ph: p.gallery[0], pr: "₹369" },
  { n: "Harvest Grain", kcal: 610, tag: "Post-workout", ph: p.gallery[4], pr: "₹429" },
  { n: "Berry Recovery", kcal: 290, tag: "Smoothie", ph: p.gallery[5], pr: "₹249" },
];

function Header() {
  return (
    <header className="sticky top-3 z-30 px-3 font-figtree">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/90 px-5 py-3 shadow-[0_8px_30px_rgba(20,48,28,0.08)] backdrop-blur">
        <a href="#top" className="flex items-center gap-2 font-bricolage text-xl font-extrabold text-[#14301c]">
          <span className="grid size-9 place-items-center rounded-full bg-[#2e9e49] text-white"><Leaf className="size-5" aria-hidden /></span>
          green bowl
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-semibold text-[#14301c]/80 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#2e9e49]">{l.label}</a>)}
          <a href="#order" className="rounded-full bg-[#2e9e49] px-5 py-2.5 text-white hover:bg-[#14301c]">Order now</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#14301c]" panelClassName="mt-2 rounded-3xl bg-white text-[#14301c] shadow-xl" linkClassName="font-bricolage text-2xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  const rings = [
    ["#e5484d", 340, "Tomato", 24, 15],
    ["#f28c28", 305, "Carrot", 30, 130],
    ["#f7c948", 270, "Sweetcorn", 26, 235],
    ["#2e9e49", 235, "Baby spinach", 34, 320],
    ["#8e4585", 200, "Beetroot", 28, 80],
  ] as const;
  return (
    <section id="top" className="relative overflow-hidden bg-[#f7fbf2] px-5 pt-10 pb-24 md:px-10">
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#d9f5d0] px-4 py-1.5 font-figtree text-sm font-semibold text-[#14301c]"><Sprout className="size-4" aria-hidden /> Farm to bowl in 24 hours</span>
          <h1 className="mt-6 font-bricolage text-[clamp(3.6rem,8.4vw,8.2rem)] leading-[0.86] font-extrabold tracking-[-0.04em] text-[#14301c]">
            Eat the{" "}
            <span className="block">
              {"rainbow,".split("").map((c, i) => (
                <span key={i} className="inline-block animate-[plate-r_0.9s_cubic-bezier(0.16,1,0.3,1)_both]" style={{ color: ["#d93a40", "#e2761b", "#cf9a12", "#2e9e49", "#1f8a7a", "#3b6fc4", "#8e4585", "#14301c"][i], animationDelay: `${i * 0.05}s` }}>{c}</span>
              ))}
            </span>{" "}
            your way.
          </h1>
          <p className="mt-6 max-w-md font-figtree text-lg text-[#14301c]/80">Build-your-own bowls with greens from our partner farms in Nashik. Every bowl comes with live calories and macros.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-figtree font-bold">
            <a href="#build" className="rounded-full bg-[#1f7d36] px-7 py-4 text-white hover:bg-[#14301c]">Build my bowl</a>
            <a href="#favourites" className="rounded-full border-2 border-[#14301c] px-7 py-4 text-[#14301c] hover:bg-[#14301c] hover:text-white">See favourites</a>
          </div>
        </div>
        {/* the rainbow, in rings around the bowl */}
        <div className="relative mx-auto aspect-square w-full max-w-[44rem] lg:-mr-24 lg:w-[112%]">
          <svg viewBox="0 0 720 720" className="absolute inset-0 size-full" aria-hidden>
            {rings.map(([c, r, , t, a], i) => (
              <g key={c} className={i % 2 ? "fx-orbit-rev" : "fx-orbit"} style={{ ...vars({ "--fx-t": `${t}s` }), transformBox: "view-box", transformOrigin: "360px 360px" }}>
                <circle cx="360" cy="360" r={r} fill="none" stroke={c} strokeWidth="26" strokeLinecap="round" pathLength={360} strokeDasharray="250 110" transform={`rotate(${a} 360 360)`} />
                <circle cx={360 + r * Math.cos(((a - 26) * Math.PI) / 180)} cy={360 + r * Math.sin(((a - 26) * Math.PI) / 180)} r="13" fill={c} />
              </g>
            ))}
          </svg>
          <div className="absolute inset-[26%] overflow-hidden rounded-full border-8 border-white shadow-2xl">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 26vw, 50vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <p className="absolute top-[9%] left-[2%] rounded-2xl bg-white p-4 font-figtree text-xs text-[#14301c]/80 shadow-lg">Protein<span className="block font-bricolage text-3xl font-bold text-[#1f7d36]">32g</span></p>
          <p className="absolute right-[2%] bottom-[9%] rounded-2xl bg-[#14301c] p-4 font-figtree text-xs text-white/80 shadow-lg lg:right-[14%]">Calories<span className="block font-bricolage text-3xl font-bold text-white">485</span></p>
        </div>
      </div>
      <ul className="mx-auto mt-10 flex max-w-7xl flex-wrap gap-x-6 gap-y-2 font-figtree text-sm font-semibold text-[#14301c]">
        {rings.map(([c, , n]) => <li key={n} className="flex items-center gap-2"><span className="size-3 rounded-full" style={{ background: c }} />{n}</li>)}
      </ul>
    </section>
  );
}

function Build() {
  return (
    <section id="build" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-bricolage text-5xl font-extrabold text-[#14301c]">Build your bowl</h2>
          <p className="mt-3 font-figtree text-[#14301c]/70">Tap to choose. Your calories, protein and price update as you go. Every bowl starts at ₹249.</p>
        </Reveal>
        <BowlBuilder />
      </div>
    </section>
  );
}

function Favourites() {
  const bg = ["#ffd9a8", "#cdeec2", "#ffe99a", "#efc4e4"];
  return (
    <section id="favourites" className="overflow-clip bg-[#f7fbf2] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-bricolage text-5xl font-extrabold tracking-[-0.03em] text-[#14301c] md:text-8xl">Crowd favourites</h2>
        {/* round bowls that spin as you reach for them */}
        <div className="mt-24 grid gap-x-6 gap-y-28 sm:grid-cols-2 lg:grid-cols-4">
          {favs.map((f, i) => (
            <Reveal key={f.n} as="article" delay={i * 0.08} className="group relative rounded-[2.5rem] px-6 pt-44 pb-6 font-figtree text-[#14301c]">
              <span className="absolute inset-0 -z-0 rounded-[2.5rem]" style={{ background: bg[i] }} aria-hidden />
              <div className="absolute -top-16 left-1/2 size-56 -translate-x-1/2 overflow-hidden rounded-full border-8 border-white shadow-[0_24px_40px_-12px_#14301c66] transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:rotate-[60deg]">
                <Photo photo={f.ph} sizes="240px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="relative">
                <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold">{f.tag}</span>
                <h3 className="mt-3 font-bricolage text-3xl leading-none font-extrabold">{f.n}</h3>
                <div className="mt-4 flex items-center justify-between font-semibold">
                  <span>{f.kcal} kcal</span>
                  <span className="font-bricolage text-2xl font-bold">{f.pr}</span>
                </div>
                <div className="mt-2 h-2.5 overflow-clip rounded-full bg-white" aria-hidden><span className="fx-fill-x block h-full origin-left rounded-full bg-[#14301c]" style={{ width: `${(f.kcal / 700) * 100}%` }} /></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    [Sprout, 12, "", "partner farms within 200 km"],
    [Recycle, 100, "%", "compostable packaging"],
    [Bike, 25, " min", "average delivery in Pune West"],
  ] as const;
  return (
    <section id="why" className="bg-[#14301c] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Photo photo={p.about} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-bricolage text-5xl font-extrabold text-white">Good for you. Good for the planet.</h2></Reveal>
          <div className="mt-10 space-y-6">
            {items.map(([Icon, n, suf, t]) => (
              <Reveal key={t} className="flex items-center gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#2e9e49] text-white"><Icon className="size-6" aria-hidden /></span>
                <p className="font-figtree text-white/70"><CountUp to={n} suffix={suf} className="mr-2 font-bricolage text-3xl font-bold text-white" />{t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Order() {
  return (
    <section id="order" className="bg-[#d9f5d0] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-3xl rounded-[2.5rem] bg-white p-8 shadow-xl md:p-12">
        <Reveal className="text-center">
          <h2 className="font-bricolage text-4xl font-extrabold text-[#14301c] md:text-5xl">Order for pickup or delivery</h2>
          <p className="mt-3 font-figtree text-[#14301c]/60">Baner · Aundh · Hinjewadi — 11am to 10pm</p>
        </Reveal>
        <ContactForm
          className="mt-10 font-figtree"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "mode", label: "Pickup or delivery", type: "select", options: ["Pickup — Baner", "Pickup — Aundh", "Delivery"], required: true, half: true },
            { name: "time", label: "When", type: "time", required: true, half: true },
            { name: "order", label: "Your order (or paste your custom bowl)", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="text-sm font-semibold text-[#14301c]"
          inputClassName="rounded-2xl border-2 border-[#14301c]/10 bg-[#f7fbf2] px-4 py-3 text-[#14301c] focus:border-[#2e9e49]"
          buttonClassName="w-full rounded-full bg-[#2e9e49] py-4 font-bold text-white hover:bg-[#14301c]"
          submitLabel="Place order"
          successClassName="text-center text-[#14301c]"
          successTitle="Order received 🌱"
          successMessage="We'll text you when it's being packed."
        />
      </div>
    </section>
  );
}

function Plans() {
  const pl = [
    ["5 bowls / week", "₹1,995", "Weekday lunches, delivered by noon", 5, "#f7c948"],
    ["10 bowls / week", "₹3,690", "Lunch and dinner, Monday to Friday", 10, "#2e9e49"],
    ["Office pack", "₹169 / bowl", "15+ bowls for your team, one invoice", 15, "#f28c28"],
  ] as const;
  return (
    <section id="plans" className="bg-white px-5 py-24 font-figtree md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4 text-[#14301c]">
          <h2 className="font-bricolage text-5xl font-extrabold tracking-[-0.03em] md:text-8xl">Weekly meal plans</h2>
          <p className="max-w-xs">Pause or skip any week. Swap bowls up to 9 p.m. the night before.</p>
        </div>
        {/* you can count the bowls */}
        <div className="mt-14 divide-y-2 divide-[#14301c] border-y-2 border-[#14301c] text-[#14301c]">
          {pl.map(([t, pr, d, n, c]) => (
            <div key={t} className="group grid items-center gap-6 py-8 transition-colors hover:bg-[#f7fbf2] md:grid-cols-[16rem_1fr_15rem]">
              <div>
                <h3 className="font-bricolage text-3xl font-extrabold">{t}</h3>
                <p className="mt-1">{d}</p>
              </div>
              <div className="flex flex-wrap gap-2" aria-hidden>
                {Array.from({ length: n }, (_, k) => (
                  <svg key={k} viewBox="0 0 60 44" className="w-11 transition-transform duration-500 group-hover:-translate-y-2 md:w-14" style={{ transitionDelay: `${k * 25}ms` }}>
                    <path d="M12 15c2-9 10-11 14-6 3-7 13-7 15 0 5-4 9 0 8 6Z" fill={["#2e9e49", "#e5484d", "#8e4585"][k % 3]} />
                    <path d="M2 16H58C57 32 46 42 30 42S3 32 2 16Z" fill={c} />
                  </svg>
                ))}
              </div>
              <p className="font-bricolage text-4xl font-extrabold whitespace-nowrap md:text-right">{pr}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7fbf2] px-5 py-24 font-figtree md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-bricolage text-5xl font-extrabold text-[#14301c]">Good questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Are your bowls gluten-free?", content: "Most are. Every bowl lists allergens, and our builder flags gluten, dairy and nuts as you pick." },
              { title: "Where do you deliver?", content: "Within 6 km of our Baner, Aundh and Hinjewadi kitchens, in compostable bowls." },
              { title: "Can I see the nutrition info?", content: "Yes. Calories, protein, carbs and fat update live as you build your bowl." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-5 font-bricolage text-lg font-bold text-[#14301c]"
            panelClassName="px-6 pb-5 text-[#14301c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f7fbf2] px-5 py-10 font-figtree text-sm text-[#14301c]/60 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-bricolage text-xl font-extrabold text-[#14301c]">green bowl kitchen</p>
        <a href="mailto:hello@greenbowl.in" className="hover:text-[#2e9e49]">hello@greenbowl.in</a>
        <p>© 2026 · Made fresh in Pune</p>
      </div>
    </footer>
  );
}

export default function Restaurant06() {
  return (
    <div className="bg-[#f7fbf2]">
      <Header />
      <main>
        <Hero />
        <Build />
        <Favourites />
        <Why />
        <Plans />
        <Faq />
        <Order />
      </main>
      <Footer />
    </div>
  );
}
