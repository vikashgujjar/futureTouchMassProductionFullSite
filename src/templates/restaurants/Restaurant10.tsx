import { Cake, Gift, Moon } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion, Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Patisserie Lune — "Pastel Patisserie": blush pink, pistachio, crescent motifs, Italiana + Josefin Sans. */

const p = getPhotos("restaurant-10");
const links = [
  { label: "Vitrine", href: "#vitrine" },
  { label: "Cakes", href: "#cakes" },
  { label: "Salon", href: "#salon" },
  { label: "Pre-order", href: "#preorder" },
];

const cakeMenu: Record<string, [string, string, string][]> = {
  Celebration: [
    ["Lune Signature", "Pistachio sponge, rose crémeux, raspberry", "1 kg · ₹2,400"],
    ["Chocolat Noir", "70% Belgian chocolate, hazelnut praline", "1 kg · ₹2,200"],
    ["Fraisier", "Fresh Mahabaleshwar strawberries, vanilla mousseline", "1 kg · ₹2,600"],
  ],
  Entremets: [
    ["Mangue Passion", "Alphonso mango, passionfruit, coconut dacquoise", "6\" · ₹1,650"],
    ["Earl Grey Pear", "Bergamot mousse, poached pear, almond sablé", "6\" · ₹1,750"],
  ],
  "Boxes & gifts": [
    ["Macaron box (12)", "Rose, pistachio, salted caramel, yuzu & more", "₹1,080"],
    ["Viennoiserie box (6)", "Croissants, pain au chocolat, almond croissant", "₹720"],
    ["Wedding favours", "Mini macaron boxes with ribbon & name tag", "from ₹180 / box"],
  ],
};

function Header() {
  return (
    <header className="bg-[#fdf1f3] font-josefin">
      <div className="mx-auto max-w-6xl px-5 py-6 text-center md:px-10">
        <div className="flex items-center justify-between md:justify-center">
          <a href="#top" className="flex items-center gap-2 font-italiana text-4xl tracking-[0.15em] text-[#4a2f35]">
            <Moon className="size-6 text-[#8cbf9f]" aria-hidden /> LUNE
          </a>
          <MobileMenu links={links} variant="sheet" buttonClassName="text-[#4a2f35]" panelClassName="bg-[#fdf1f3] text-[#4a2f35]" linkClassName="font-italiana text-4xl" />
        </div>
        <p className="mt-1 text-[10px] tracking-[0.5em] text-[#4a2f35]/60 uppercase">Pâtisserie · Salon de thé</p>
        <nav aria-label="Primary" className="mt-6 hidden justify-center gap-12 text-xs tracking-[0.3em] text-[#4a2f35] uppercase md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#8cbf9f]">{l.label}</a>)}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[linear-gradient(#fdf1f3,#fbe0e6)] px-5 pb-20 md:px-10">
      {/* moon phases, made of cake */}
      <div className="relative mx-auto mt-4 aspect-square w-[92vw] max-w-[36rem]">
        <div className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,#fff_40%,#8cbf9f55_62%,transparent_70%)]" aria-hidden />
        <div className="absolute inset-[7%] overflow-hidden rounded-full shadow-[0_40px_90px_-30px_#4a2f3599]">
          <Photo photo={p.hero} priority sizes="(min-width:768px) 38rem, 86vw" className="object-cover" frameClassName="absolute inset-0" />
          <span className="absolute inset-0 animate-[moon-wax_3.2s_cubic-bezier(0.6,0,0.2,1)_both] rounded-full bg-[#4a2f35] shadow-[0_0_60px_30px_#4a2f35]" aria-hidden />
        </div>
        <svg viewBox="0 0 600 600" className="fx-orbit absolute -inset-[4%] size-[108%]" style={vars({ "--fx-t": "70s" })} aria-hidden>
          {Array.from({ length: 12 }, (_, i) => {
            const k = Math.cos((i * Math.PI) / 6);
            return (
              <g key={i} transform={`rotate(${i * 30} 300 300) translate(300 26)`}>
                <circle r="17" fill="#4a2f35" />
                <path d={`M0-17A17 17 0 0 1 0 17A${Math.max(0.1, Math.abs(k) * 17).toFixed(1)} 17 0 0 ${k > 0 ? 0 : 1} 0-17Z`} fill="#fff6e8" />
              </g>
            );
          })}
        </svg>
      </div>
      <div className="relative z-10 mx-auto -mt-24 max-w-6xl text-center md:-mt-32">
        <h1 className="font-italiana text-[clamp(3.4rem,8.4vw,8rem)] leading-[0.92] text-[#4a2f35] [text-shadow:0_0_24px_#fdf1f3,0_0_40px_#fdf1f3,0_0_60px_#fdf1f3,0_0_90px_#fdf1f3]">
          Small cakes, made with <span className="text-[#3f7a55]">moonlight</span> patience.
        </h1>
      </div>
      <div className="mx-auto mt-10 grid max-w-6xl items-end gap-8 font-josefin text-[#4a2f35] md:mt-16 md:grid-cols-[1fr_auto]">
        <div className="max-w-xl">
          <p className="text-lg">Our pastry chef Anaïs Rao trained in Paris and laminates every croissant by hand, three days ahead.</p>
          <p className="mt-3 text-lg">Croissants out at <strong>8:00am</strong></p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm tracking-[0.2em] uppercase">
          <a href="#preorder" className="rounded-full bg-[#4a2f35] px-8 py-4 text-[#fdf1f3] hover:bg-[#3f7a55]">Pre-order a cake</a>
          <a href="#vitrine" className="rounded-full border border-[#4a2f35] px-8 py-4 hover:bg-white">Today&apos;s vitrine</a>
        </div>
      </div>
    </section>
  );
}

function Vitrine() {
  const items = [
    [p.gallery[0], "Macarons", "₹90 each"],
    [p.gallery[1], "Cinnamon rolls", "₹220"],
    [p.gallery[4], "Breads & viennoiserie", "from ₹160"],
    [p.gallery[5], "Gâteau slices", "₹340"],
  ] as const;
  return (
    <section id="vitrine" className="overflow-hidden bg-white px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-josefin text-xs tracking-[0.4em] text-[#3f7a55] uppercase">In the glass case today</p>
          <h2 className="mt-3 font-italiana text-6xl text-[#4a2f35] md:text-9xl">La vitrine</h2>
        </div>
        {/* glass domes on a marble counter; lift one */}
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-8 lg:grid-cols-4">
          {items.map(([ph, n, pr], i) => (
            <div key={n} className={`group text-center ${i % 2 ? "" : "lg:pt-14"}`}>
              <div className="relative">
                <div className="absolute inset-0 z-10 rounded-t-full border-2 border-[#8cbf9f] bg-[linear-gradient(105deg,#ffffff99_8%,transparent_22%_64%,#ffffff66_72%,transparent_80%)] transition duration-700 ease-out group-hover:-translate-y-14 group-hover:opacity-60" aria-hidden>
                  <span className="absolute -top-6 left-1/2 size-6 -translate-x-1/2 rounded-full border-2 border-[#8cbf9f] bg-white" />
                </div>
                <div className={`relative overflow-hidden rounded-t-full bg-[#fdf1f3] ${i % 2 ? "aspect-[3/4.4]" : "aspect-[3/3.8]"}`}>
                  <Photo photo={ph} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover transition duration-1000 group-hover:scale-110" frameClassName="absolute inset-0" />
                </div>
              </div>
              <div className="mx-[-4%] h-3 rounded-full bg-[#4a2f35]" aria-hidden />
              <div className="mx-auto h-8 w-6 bg-[#4a2f35] [clip-path:polygon(25%_0,75%_0,100%_100%,0_100%)]" aria-hidden />
              <div className="mx-auto h-2 w-1/2 rounded-full bg-[#4a2f35]" aria-hidden />
              <h3 className="mt-6 font-italiana text-2xl text-[#4a2f35] md:text-3xl">{n}</h3>
              <p className="mt-1 font-josefin text-[#4a2f35]">{pr}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cakes() {
  return (
    <section id="cakes" className="bg-[#eef6f0] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <Cake className="size-8 text-[#8cbf9f]" aria-hidden />
          <h2 className="mt-4 font-italiana text-5xl text-[#4a2f35]">The cake menu</h2>
          <p className="mt-4 font-josefin text-[#4a2f35]/70">All celebration cakes need 48 hours&apos; notice. Eggless versions of every cake are available.</p>
          <div className="relative mt-10 aspect-square overflow-hidden rounded-[2rem]">
            <Photo photo={p.gallery[2]} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <Tabs
          listClassName="flex flex-wrap gap-2 font-josefin"
          tabClassName="rounded-full px-5 py-2.5 text-xs tracking-[0.2em] uppercase text-[#4a2f35]"
          activeClassName="text-white!"
          indicatorClassName="rounded-full bg-[#4a2f35]"
          panelClassName="mt-8"
          tabs={Object.entries(cakeMenu).map(([label, items]) => ({
            label,
            content: (
              <ul className="space-y-4">
                {items.map(([n, d, pr]) => (
                  <li key={n} className="rounded-3xl bg-white p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-italiana text-2xl text-[#4a2f35]">{n}</p>
                      <p className="font-josefin text-sm font-semibold text-[#8cbf9f]">{pr}</p>
                    </div>
                    <p className="mt-1 font-josefin text-sm text-[#4a2f35]/60">{d}</p>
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

function Salon() {
  return (
    <section id="salon" className="bg-[#fdf1f3] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden rounded-t-full">
          <Photo photo={p.about} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal>
          <h2 className="font-italiana text-5xl text-[#4a2f35]">Le salon de thé</h2>
          <p className="mt-5 font-josefin leading-relaxed text-[#4a2f35]/70">Sit with a pot of Darjeeling first flush and a slice of fraisier under the arched windows. Afternoon tea for two is served 3 – 6pm on weekends.</p>
          <div className="mt-8 rounded-3xl bg-white p-6 font-josefin">
            <p className="flex items-center gap-2 text-sm tracking-[0.2em] text-[#8cbf9f] uppercase"><Gift className="size-4" aria-hidden /> Afternoon tea for two</p>
            <p className="mt-2 font-italiana text-4xl text-[#4a2f35]">₹1,950</p>
            <p className="mt-1 text-sm text-[#4a2f35]/60">Six pastries, two scones, finger sandwiches and a pot of tea each.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Preorder() {
  return (
    <section id="preorder" className="bg-[#4a2f35] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <Moon className="mx-auto size-8 text-[#8cbf9f]" aria-hidden />
          <h2 className="mt-3 font-italiana text-5xl text-[#fdf1f3] md:text-6xl">Pre-order your cake</h2>
          <p className="mt-3 font-josefin text-[#fdf1f3]/70">Collect from Lane 5, Koregaon Park, or get it delivered across Pune in a chilled van for ₹250.</p>
        </Reveal>
        <ContactForm
          className="mt-12 rounded-[2rem] bg-[#fdf1f3] p-6 font-josefin md:p-10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "cake", label: "Cake", type: "select", options: ["Lune Signature", "Chocolat Noir", "Fraisier", "Mangue Passion", "Earl Grey Pear", "Macaron box (12)"], required: true, half: true },
            { name: "size", label: "Size", type: "select", options: ["6 inch (serves 6)", "1 kg (serves 10)", "2 kg (serves 20)"], required: true, half: true },
            { name: "date", label: "Pickup / delivery date", type: "date", required: true, half: true },
            { name: "eggless", label: "Eggless?", type: "select", options: ["No", "Yes, eggless"], half: true },
            { name: "message", label: "Message on cake (max 30 characters)", type: "textarea", rows: 2 },
          ]}
          labelClassName="text-xs tracking-[0.2em] text-[#4a2f35]/70 uppercase"
          inputClassName="rounded-2xl border border-[#4a2f35]/15 bg-white px-4 py-3 text-[#4a2f35] focus:border-[#8cbf9f]"
          buttonClassName="w-full rounded-full bg-[#8cbf9f] py-4 text-sm font-semibold tracking-[0.3em] text-[#4a2f35] uppercase hover:bg-[#4a2f35] hover:text-white"
          submitLabel="Place pre-order"
          successClassName="text-center text-[#4a2f35]"
          successTitle="Merci beaucoup!"
          successMessage="We'll call to confirm details and share a payment link."
        />
      </div>
    </section>
  );
}

function Classes() {
  const c = [
    ["Macarons", "Sat 11:00 · 3 hrs", "₹3,800", "Shells, feet and three fillings. Take home a box of 12.", "#f2b8c6"],
    ["Croissants", "Sun 9:00 · 4 hrs", "₹4,500", "Lamination by hand, from détrempe to golden bake.", "#f3d9a4"],
    ["Kids' cupcakes", "Sat 15:00 · 2 hrs", "₹1,800", "Piping, sprinkles and lots of sugar for ages 6–12.", "#a9d6b8"],
  ];
  return (
    <section id="classes" className="overflow-clip bg-[#eef6f0] px-5 py-24 font-josefin md:px-10 md:py-32">
      <div className="mx-auto max-w-5xl text-center text-[#4a2f35]">
        <p className="text-xs tracking-[0.35em] text-[#3f7a55] uppercase">L&apos;école</p>
        <h2 className="mt-3 font-italiana text-6xl md:text-8xl">Baking classes</h2>
        {/* a stack of macarons: hover one and the shells part */}
        <div className="mt-14 flex flex-col items-center gap-3">
          {c.map(([t, d, pr, s, col], i) => (
            <article key={t} className={`group w-full ${["md:max-w-3xl", "md:max-w-4xl", "md:max-w-5xl"][i]}`}>
              <div className="h-14 rounded-t-[4rem] shadow-[inset_0_14px_20px_#fff9,inset_0_-8px_12px_#0001] transition-transform duration-500 group-hover:-translate-y-2 md:h-20 md:rounded-t-[6rem]" style={{ background: col }} aria-hidden />
              <div className="-mt-1 h-3 rounded-full transition-transform duration-500 group-hover:-translate-y-2" style={{ background: `radial-gradient(circle at 6px 6px, color-mix(in oklab, ${col}, #4a2f35 22%) 6px, transparent 6.5px) 0 0/12px 12px` }} aria-hidden />
              <div className="mx-3 grid items-center gap-3 bg-[#fffaf4] px-6 py-6 md:mx-8 md:grid-cols-[1fr_1.3fr_auto] md:gap-8 md:text-left">
                <div><h3 className="font-italiana text-4xl">{t}</h3><p className="mt-1 text-sm">{d}</p></div>
                <p>{s}</p>
                <p className="font-italiana text-4xl">{pr}</p>
              </div>
              <div className="h-3 rounded-full transition-transform duration-500 group-hover:translate-y-1" style={{ background: `radial-gradient(circle at 6px 6px, color-mix(in oklab, ${col}, #4a2f35 22%) 6px, transparent 6.5px) 0 0/12px 12px` }} aria-hidden />
              <div className="-mt-1 h-10 rounded-b-[4rem] shadow-[inset_0_-14px_20px_#0001] md:h-14 md:rounded-b-[6rem]" style={{ background: col }} aria-hidden />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#fdf1f3] px-5 py-24 font-josefin md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-italiana text-5xl text-[#4a2f35] md:text-6xl">Petites questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How early should I order a celebration cake?", content: "48 hours for our menu cakes, and two weeks for custom tiered or sculpted cakes." },
              { title: "Do you make eggless cakes?", content: "Every cake on the menu has an eggless version at no extra cost. Just tick the box when you order." },
              { title: "Do you deliver?", content: "Yes, in a chilled van across the city for ₹250. Tiered cakes are delivered and set up by our team." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white px-2"
            buttonClassName="px-6 py-4 text-[#4a2f35]"
            panelClassName="px-6 pb-5 text-[#4a2f35]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#fdf1f3] px-5 py-12 text-center font-josefin text-xs tracking-[0.3em] text-[#4a2f35]/60 uppercase md:px-10">
      <p className="font-italiana text-3xl tracking-[0.15em] text-[#4a2f35]">LUNE</p>
      <p className="mt-4">Lane 5, Koregaon Park, Pune · Tue – Sun, 8am – 8pm</p>
      <p className="mt-2"><a href="mailto:bonjour@patisserielune.in" className="hover:text-[#8cbf9f]">bonjour@patisserielune.in</a></p>
    </footer>
  );
}

export default function Restaurant10() {
  return (
    <div className="bg-[#fdf1f3]">
      <Header />
      <main>
        <Hero />
        <Vitrine />
        <Cakes />
        <Salon />
        <Classes />
        <Faq />
        <Preorder />
      </main>
      <Footer />
    </div>
  );
}
