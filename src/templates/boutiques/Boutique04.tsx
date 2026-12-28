import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { vars } from "@/lib/utils";
/* Vivaah Bridal House — "Bridal Grandeur": blush & gold, Playfair + Josefin Sans, trousseau appointment. */

const p = getPhotos("boutique-04");
const links = [
  { label: "Bridal", href: "#bridal" },
  { label: "Brides", href: "#brides" },
  { label: "The journey", href: "#journey" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#b98a4b]/30 bg-[#fbf0ee]/95 font-josefin backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-playfair text-2xl text-[#3b1f22] italic">Vivaah</a>
        <nav aria-label="Primary" className="hidden gap-10 text-xs tracking-[0.3em] text-[#3b1f22]/75 uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#b98a4b]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#3b1f22]" panelClassName="bg-[#fbf0ee] text-[#3b1f22]" linkClassName="font-playfair text-3xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  /* Marigold garlands hang over the doorway and sway; three arches wait beneath. */
  return (
    <section id="top" className="relative overflow-clip bg-[#fbf0ee] text-[#3b1f22]">
      {[["left-[3%]", 15, "5.5s"], ["left-[11%] max-md:hidden", 9, "4.6s"], ["right-[3%]", 15, "5.1s"], ["right-[11%] max-md:hidden", 9, "4.2s"]].map(([pos, n, t]) => (
        <div key={pos as string} className={`fx-sway absolute -top-2 z-10 max-md:scale-75 ${pos}`} style={vars({ "--fx-deg": "2.4deg", "--fx-t": t as string, "--fx-o": "50% 0%" })}><Garland n={n as number} /></div>
      ))}
      <div className="relative mx-auto max-w-[1500px] px-5 pt-10 text-center md:pt-14">
        <p className="font-josefin text-xs tracking-[0.35em] text-[#8f6527] uppercase">Bridal couture · Hyderabad</p>
        <h1 className="mx-auto mt-4 max-w-[70vw] font-playfair text-[clamp(2.6rem,8vw,8rem)] leading-[0.92] tracking-[-0.045em]">
          <SplitWords text="For the day you'll" className="block" />
          <SplitWords text="remember forever." className="block text-[#9c1c2e] italic" delay={0.2} />
        </h1>
        <div className="relative mx-auto mt-10 flex max-w-6xl items-end justify-center gap-3 md:gap-8">
          <div className="fx-rise w-[27%]" style={vars({ "--fx-y": "80px" })}><Photo photo={p.tall} sizes="28vw" frameClassName="aspect-[3/5] rounded-t-full" /></div>
          <div className="relative w-[44%] rounded-t-full border-[10px] border-[#f3ddd8] outline outline-[#b98a4b]"><Photo photo={p.hero} priority sizes="(min-width:768px) 45vw, 50vw" frameClassName="aspect-[3/4] rounded-t-full" /></div>
          <div className="fx-rise w-[27%]" style={vars({ "--fx-y": "80px" })}><Photo photo={p.gallery[3]} sizes="28vw" frameClassName="aspect-[3/5] rounded-t-full" /></div>
        </div>
      </div>
      <div className="h-4 bg-[repeating-linear-gradient(90deg,#b98a4b_0_14px,#9c1c2e_14px_28px)]" aria-hidden />
    </section>
  );
}

function Bridal() {
  const c = [
    { t: "Lehengas", d: "Hand-embroidered zardozi, dabka and resham.", from: "from ₹2.8 L", photo: p.s.ethnic },
    { t: "Reception gowns", d: "Tulle, crystal and couture corsetry.", from: "from ₹1.6 L", photo: p.s.dresses },
    { t: "Bridal jewellery", d: "Polki, jadau and temple sets.", from: "from ₹85,000", photo: p.gallery[2] },
  ];
  return (
    <section id="bridal" className="bg-[#3b1f22] text-[#fbf0ee]">
      <h2 className="px-5 pt-24 pb-10 text-center font-playfair text-6xl tracking-[-0.04em] italic md:text-9xl">The bridal house</h2>
      <div className="fx-panels flex h-[130vh] flex-col gap-2 px-2 pb-2 md:h-[88vh] md:flex-row" style={vars({ "--fx-open": 2.6 })}>
        {c.map((x) => (
          <article key={x.t} tabIndex={0} className="group relative overflow-hidden rounded-t-[12rem]">
            <Photo photo={x.photo} sizes="(min-width:768px) 60vw, 100vw" frameClassName="absolute inset-0" className="transition duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3b1f22] via-[#3b1f22]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-center">
              <h3 className="font-playfair text-4xl whitespace-nowrap md:text-2xl xl:text-3xl">{x.t}</h3>
              <p className="mt-2 font-josefin tracking-[0.15em] text-[#f0cf9a]">{x.from}</p>
              <p className="fx-open mx-auto mt-3 max-w-xs font-josefin text-lg">{x.d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Brides() {
  return (
    <section id="brides" className="bg-[#3b1f22] px-5 py-24 text-[#fbf0ee]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.gallery[1]} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5]" />
        </Reveal>
        <div>
          <p className="font-josefin text-xs tracking-[0.4em] text-[#b98a4b] uppercase">Our brides</p>
          <p className="mt-6 font-playfair text-[clamp(1.6rem,3vw,2.6rem)] leading-snug italic">&ldquo;They listened to every little thing — my nani&apos;s colours, my mother&apos;s jewellery, my own crazy ideas — and made it one lehenga. I cried at the final fitting.&rdquo;</p>
          <p className="mt-6 font-josefin text-sm tracking-widest uppercase">— Sanjana Reddy, married Feb 2026</p>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="bg-[#fbf0ee] px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-playfair text-5xl text-[#3b1f22] italic">Your bridal journey</h2>
          <p className="mt-4 font-josefin text-[#3b1f22]/65">Begin 6–8 months before the wedding for fully custom couture.</p>
          <Reveal variant="clip" className="mt-8">
            <Photo photo={p.gallery[5]} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[16/10]" />
          </Reveal>
        </div>
        <Accordion
          defaultOpen={0}
          items={[
            { title: "First consultation", meta: "2 hours", content: "Meet your stylist, share your story, and try silhouettes from the trunk collection with mood boards for every function." },
            { title: "Design & swatches", meta: "Week 2", content: "Hand-drawn sketches, fabric swatches and embroidery samples. We finalise colours against your jewellery." },
            { title: "Three fittings", meta: "From 3 months out", content: "Muslin toile, first embroidered fitting and final fitting with dupatta draping." },
            { title: "Trousseau styling", meta: "Optional", content: "Mehendi, sangeet, reception and honeymoon wardrobes coordinated as one story." },
            { title: "Delivery & draping", meta: "Wedding week", content: "Steamed, packed in muslin and delivered — with a draping artist on the morning itself." },
          ]}
          itemClassName="border-b border-[#b98a4b]/30"
          buttonClassName="py-5 text-left font-playfair text-2xl text-[#3b1f22]"
          panelClassName="pb-5 font-josefin text-[#3b1f22]/70"
        />
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-3xl border border-[#b98a4b]/50 p-8 md:p-14">
        <h2 className="text-center font-playfair text-4xl text-[#3b1f22] italic">Book a trousseau appointment</h2>
        <p className="mt-3 text-center font-josefin text-sm text-[#3b1f22]/60">Complimentary · Bring up to three family members</p>
        <ContactForm
          className="mt-10 font-josefin"
          fields={[
            { name: "bride", label: "Bride's name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "wedding", label: "Wedding date", type: "date", required: true, half: true },
            { name: "functions", label: "Functions", type: "select", options: ["Wedding only", "Wedding + reception", "Full trousseau (4+ functions)"], required: true, half: true },
            { name: "budget", label: "Budget for bridal outfit", type: "select", options: ["₹2–4 lakh", "₹4–7 lakh", "₹7–12 lakh", "₹12 lakh+"], required: true },
            { name: "vision", label: "Tell us your vision", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-xs tracking-[0.3em] text-[#3b1f22]/70 uppercase"
          inputClassName="border-0 border-b border-[#b98a4b]/50 bg-transparent px-0 py-3 text-[#3b1f22] focus:border-[#b98a4b]"
          buttonClassName="mx-auto block bg-[#b98a4b] px-12 py-4 text-xs tracking-[0.35em] text-white uppercase hover:bg-[#3b1f22]"
          submitLabel="Request appointment"
          successTitle="Congratulations! 💛"
          successMessage="Your stylist will call within 24 hours to plan your first visit."
        />
      </div>
    </section>
  );
}

function Timeline() {
  const t = [
    ["6 months before", "First consultation, mood board and colour story."],
    ["5 months", "Fabric approval and embroidery sampling."],
    ["3 months", "First fitting on a toile, adjusted to your posture."],
    ["6 weeks", "Second fitting with embroidery in place."],
    ["2 weeks", "Final fitting, dupatta draping and accessories."],
    ["Wedding week", "Steamed, packed and delivered, with a stylist on call."],
  ];
  return (
    <section id="timeline" className="relative overflow-clip bg-[#fbf0ee] px-5 py-24 text-[#3b1f22] md:py-36">
      <h2 className="text-center font-playfair text-6xl tracking-[-0.04em] italic md:text-9xl">Your bridal timeline</h2>
      <div className="relative mx-auto mt-16 max-w-6xl">
        {/* a gold thread sews one step to the next */}
        <svg viewBox="0 0 1000 1200" preserveAspectRatio="none" className="absolute inset-0 hidden size-full md:block" fill="none" aria-hidden>
          <path className="fx-draw" pathLength={1} style={{ animationRange: "entry 20% exit 5%" }} d="M250 20C620 40 780 120 750 220S200 330 250 430 790 530 750 630 200 730 250 830 780 930 750 1030 560 1180 500 1200" stroke="#b98a4b" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="relative space-y-10 md:space-y-0">
          {t.map(([w, d], i) => (
            <li key={w} className={`md:flex md:h-[200px] md:w-1/2 md:items-start md:justify-center ${i % 2 ? "md:ml-auto" : ""}`}>
              <Reveal variant="scale" className="bg-[#fbf0ee] p-4 text-center">
                <p className="font-playfair text-4xl tracking-[-0.03em] text-[#9c1c2e] italic md:text-6xl">{w}</p>
                <p className="mx-auto mt-2 max-w-xs font-josefin text-lg">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-playfair text-5xl text-[#3b1f22] italic">Bridal questions</h2>
        <Reveal className="mt-12">
          <Accordion
            items={[
              { title: "Can my family come to the appointment?", content: "Of course. Our private suite seats up to six, with chai and mithai while you try on." },
              { title: "What's the price range?", content: "Bridal lehengas start at ₹2.8 lakh, and couture pieces are quoted after the design consultation." },
              { title: "Do you do the groom's outfit too?", content: "Yes. We coordinate sherwanis and family outfits to the bride's colour story." },
              { title: "Are alterations included?", content: "All three fittings and any alterations until the wedding day are included." },
            ]}
            itemClassName="border-b border-[#b98a4b]/40"
            buttonClassName="py-5 font-playfair text-xl text-[#3b1f22]"
            panelClassName="pb-5 font-josefin text-[#3b1f22]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Garland({ className, n = 26 }: { className?: string; n?: number }) {
  return (
    <div className={`flex flex-col items-center ${className ?? ""}`} aria-hidden>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className="-mt-1 size-7 shrink-0 rounded-full bg-[radial-gradient(circle_at_40%_35%,#ffd98a_0_12%,transparent_13%),repeating-conic-gradient(#e88a1a_0_10deg,#f6ab2f_10deg_20deg)] md:size-9" style={i % 5 === 4 ? { background: "radial-gradient(circle at 40% 35%, #ffb3b3 0 12%, transparent 13%), repeating-conic-gradient(#9c1c2e 0 10deg, #c22b40 10deg 20deg)" } : undefined} />
      ))}
      <span className="mt-1 h-10 w-px bg-[#b98a4b]" />
      <span className="size-4 rotate-45 bg-[#b98a4b]" />
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3b1f22] px-5 py-14 text-center font-josefin text-xs tracking-[0.25em] text-[#fbf0ee]/60 uppercase">
      <p className="font-playfair text-5xl tracking-normal text-[#fbf0ee] normal-case italic">Vivaah</p>
      <p className="mt-4">Road No. 10, Banjara Hills, Hyderabad · <a href="tel:+914066554433" className="hover:text-[#b98a4b]">040 6655 4433</a></p>
      <p className="mt-6">© 2026 Vivaah Bridal House</p>
    </footer>
  );
}

export default function Boutique04() {
  return (
    <div className="bg-[#fbf0ee]">
      <Header />
      <main>
        <Hero />
        <Bridal />
        <Brides />
        <Journey />
        <Timeline />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
