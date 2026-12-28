import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { SplitWords } from "@/components/animations/Motion";
import { vars } from "@/lib/utils";
/* Saanjh Ethnic — "Festive Heritage": maroon & gold, Cinzel + Lora, motif borders and collection rails. */

const p = getPhotos("boutique-02");
const links = [
  { label: "Collections", href: "#collections" },
  { label: "Heritage", href: "#heritage" },
  { label: "Festive edit", href: "#edit" },
  { label: "Visit", href: "#visit" },
];
const motif = "bg-[radial-gradient(circle,#d4a64a_1.5px,transparent_2px)] bg-[size:14px_14px]";

function Border() {
  return <div aria-hidden className={`h-3 ${motif} opacity-70`} />;
}

function Header() {
  return (
    <header className="bg-[#4a0e17] font-lora text-[#fbf3e4]">
      <Border />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <nav aria-label="Primary" className="hidden gap-8 text-sm md:flex">
          {links.slice(0, 2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#d4a64a]">{l.label}</a>
          ))}
        </nav>
        <a href="#top" className="text-center">
          <span className="block font-cinzel text-3xl tracking-[0.25em] text-[#d4a64a]">SAANJH</span>
          <span className="block text-[10px] tracking-[0.4em] uppercase">Ethnic couture · Jaipur</span>
        </a>
        <nav aria-label="Secondary" className="hidden gap-8 text-sm md:flex">
          {links.slice(2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#d4a64a]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#d4a64a]" panelClassName="bg-[#4a0e17] text-[#fbf3e4]" linkClassName="font-cinzel text-2xl tracking-widest" />
      </div>
    </header>
  );
}

function Hero() {
  /* Pleats of a saree: the photo is seen through folds of silk that open on load. */
  return (
    <section id="top" className="relative overflow-clip bg-[#4a0e17] text-[#fbf3e4]">
      <div className="relative mx-auto min-h-[88svh] max-w-[1600px] lg:grid lg:grid-cols-[1.15fr_1fr]">
        <div className="relative z-10 flex flex-col justify-center px-5 pt-14 pb-10 md:px-10 lg:py-20">
          <p className="font-cinzel text-sm tracking-[0.25em] text-[#e8c074]">Diwali · Wedding · Teej 2026</p>
          <h1 className="mt-5 font-cinzel text-[clamp(3rem,8.4vw,8.4rem)] leading-[0.95] tracking-[-0.045em]">
            <SplitWords text="Woven" className="block" />
            <SplitWords text="at dusk," className="block" delay={0.1} />
            <span className="mt-3 block text-[0.46em] tracking-[-0.02em] text-[#e8c074]">worn for a lifetime.</span>
          </h1>
          <p className="mt-7 max-w-md font-lora text-lg italic">Banarasi, Kanjeevaram, bandhej and gota-patti — sourced directly from 46 weaver families across India.</p>
          <a href="#collections" className="mt-8 inline-block w-fit border border-[#e8c074] px-8 py-3.5 font-cinzel tracking-widest text-[#e8c074] transition hover:bg-[#e8c074] hover:text-[#4a0e17]">Explore the edit</a>
        </div>
        <div className="relative h-[70vh] lg:h-auto">
          <Photo photo={p.tall} priority sizes="(min-width:1024px) 50vw, 100vw" frameClassName="absolute inset-0" />
          <div className="absolute inset-0 flex" aria-hidden>
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} className="h-full flex-1 origin-right animate-[pleat_2.6s_cubic-bezier(.7,0,.15,1)_both] border-r-[6px] border-[#d4a64a] bg-[linear-gradient(90deg,#2c070d,#8a1c2b_45%,#b13446_55%,#3a0a12)]" style={{ animationDelay: `${0.25 + (8 - i) * 0.09}s` }} />
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-6 bg-[repeating-linear-gradient(0deg,#d4a64a_0_10px,#4a0e17_10px_14px,#e8c074_14px_18px,#4a0e17_18px_24px)]" aria-hidden />
        </div>
      </div>
    </section>
  );
}

function Rail({ items }: { items: { t: string; pr: string; photo: typeof p.hero }[] }) {
  return (
    <ul className="scrollbar-none -mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4">
      {items.map((x) => (
        <li key={x.t} className="w-64 shrink-0 snap-start">
          <div className="border border-[#d4a64a]/50 bg-white p-2">
            <Photo photo={x.photo} sizes="256px" frameClassName="aspect-[3/4]" />
          </div>
          <p className="mt-3 font-cinzel text-lg text-[#4a0e17]">{x.t}</p>
          <p className="font-lora text-sm text-[#4a0e17]/60">{x.pr}</p>
        </li>
      ))}
    </ul>
  );
}

function Collections() {
  return (
    <section id="collections" className="bg-[#fbf3e4] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-cinzel text-4xl tracking-widest text-[#4a0e17]">Collections</h2>
        <p className="mt-2 text-center font-lora text-[#4a0e17]/60 italic">Swipe through each rail</p>
        <Tabs
          listClassName="mt-10 mb-10 justify-center gap-2"
          tabClassName="px-5 py-2 font-cinzel text-sm tracking-widest text-[#4a0e17]"
          activeClassName="text-[#fbf3e4]!"
          indicatorClassName="bg-[#4a0e17]"
          tabs={[
            { label: "Sarees", content: <Rail items={[{ t: "Banarasi Kadhua", pr: "₹42,000", photo: p.gallery[0] }, { t: "Bandhej Georgette", pr: "₹14,500", photo: p.tall }, { t: "Kanjeevaram Silk", pr: "₹68,000", photo: p.s.ethnic }, { t: "Chanderi Tissue", pr: "₹18,900", photo: p.gallery[1] }]} /> },
            { label: "Lehengas", content: <Rail items={[{ t: "Gota-patti Lehenga", pr: "₹1,24,000", photo: p.hero }, { t: "Mirror-work Ghagra", pr: "₹58,000", photo: p.gallery[4] }, { t: "Velvet Zardozi", pr: "₹1,65,000", photo: p.s.dresses }]} /> },
            { label: "Jewellery", content: <Rail items={[{ t: "Kundan Haathphool", pr: "₹22,500", photo: p.gallery[3] }, { t: "Gold-plated Chandbali", pr: "₹9,800", photo: p.s.jewelry }]} /> },
          ]}
        />
      </div>
    </section>
  );
}

function Heritage() {
  return (
    <section id="heritage" className="relative bg-[#4a0e17] px-5 py-24 text-[#fbf3e4]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.hero} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3]" />
        </Reveal>
        <div>
          <h2 className="font-cinzel text-4xl tracking-wider text-[#d4a64a]">Our heritage</h2>
          <p className="mt-6 font-lora text-lg leading-relaxed text-[#fbf3e4]/80">
            Saanjh began in 1971 as a single almirah of sarees in Johari Bazaar. Three generations later we still buy directly from the looms, pay weavers before the sale, and stitch every blouse in our own workshop above the shop.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4 text-center">
            {[["1971", "Est."], ["46", "Weaver families"], ["12", "Craft clusters"]].map(([v, l]) => (
              <div key={l} className="border border-[#d4a64a]/40 p-4">
                <dd className="font-cinzel text-3xl text-[#d4a64a]">{v}</dd>
                <dt className="font-lora text-xs">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Edit() {
  return (
    <section id="edit" className="relative overflow-clip bg-[#fbf3e4] py-24 text-[#4a0e17] md:py-36">
      <h2 className="sr-only">Festive edit</h2>
      <Marquee className="font-cinzel text-7xl tracking-[-0.03em] md:text-[13vw] md:leading-none" speed={50}>
        {["Banarasi", "Kanjeevaram", "Bandhej", "Leheriya", "Gota-patti", "Chikankari", "Paithani", "Ikat"].map((t) => (
          <span key={t} className="mx-8 flex items-center gap-16">{t}<span className="text-[0.4em] text-[#b8862c]">✦</span></span>
        ))}
      </Marquee>
      {/* three jharokha windows float over the running names */}
      <div className="relative mx-auto -mt-6 flex max-w-6xl items-start justify-center gap-3 px-3 md:-mt-[7vw] md:gap-10">
        {[p.s.dresses, p.gallery[1], p.gallery[4]].map((ph, i) => (
          <div key={ph.id || i} className={`fx-rise w-1/3 ${i === 1 ? "md:mt-0" : "mt-16 md:mt-40"}`} style={vars({ "--fx-y": `${[120, 40, 170][i]}px` })}>
            <div className="rounded-t-full border-[3px] border-[#b8862c] bg-[#fbf3e4] p-1.5 md:p-3"><Photo photo={ph} sizes="(min-width:768px) 30vw, 33vw" frameClassName="aspect-[3/5] rounded-t-full" /></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="bg-[#4a0e17] text-[#fbf3e4]">
      <Border />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-2">
        <div>
          <h2 className="font-cinzel text-4xl tracking-wider text-[#d4a64a]">Visit the haveli</h2>
          <p className="mt-6 font-lora text-[#fbf3e4]/80">Shop No. 214, Johari Bazaar, Jaipur 302003. Open 11am – 9pm, closed Tuesdays. Book a private viewing for weddings and trousseau.</p>
        </div>
        <ContactForm
          className="font-lora"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "for", label: "Shopping for", type: "select", options: ["My wedding", "Family wedding", "Festive wear", "Gifting"], required: true, half: true },
            { name: "date", label: "Visit date", type: "date", required: true, half: true },
          ]}
          labelClassName="font-cinzel text-xs tracking-widest text-[#d4a64a]"
          inputClassName="border border-[#d4a64a]/40 bg-[#5a1520] px-4 py-3 text-[#fbf3e4] focus:border-[#d4a64a]"
          buttonClassName="w-full bg-[#d4a64a] py-4 font-cinzel tracking-widest text-[#4a0e17] hover:bg-[#fbf3e4]"
          submitLabel="Book private viewing"
          successTitle="Padhariye! 🙏"
          successMessage="We'll call to confirm and keep chai ready."
        />
      </div>
      <Border />
      <p className="py-6 text-center font-cinzel text-xs tracking-[0.3em] text-[#fbf3e4]/60">© 2026 SAANJH · JOHARI BAZAAR · <a href="tel:+911412577171" className="hover:text-[#d4a64a]">0141 257 7171</a></p>
    </section>
  );
}

function Occasions() {
  const o = [
    ["Diwali", "Silk kurtas and gold-bordered sarees in deep jewel tones.", "#7a1426"],
    ["Weddings", "Lehengas, sherwanis and coordinated family sets.", "#b3541e"],
    ["Eid", "Pastel anarkalis and chikankari in soft mul cotton.", "#1f5c4d"],
    ["Navratri", "Mirror-work chaniya cholis in nine festival colours.", "#5b2160"],
  ];
  return (
    <section id="occasions" className="bg-[#4a0e17] text-[#fbf3e4]">
      <h2 className="px-5 pt-20 pb-10 text-center font-cinzel text-4xl tracking-[-0.03em] md:text-7xl">Dress for the occasion</h2>
      {/* folded lengths of silk; open one */}
      <div className="fx-panels flex h-[110vh] flex-col md:h-[70vh] md:flex-row" style={vars({ "--fx-open": 3.4 })}>
        {o.map(([t, d, c]) => (
          <article key={t} tabIndex={0} className="group relative overflow-hidden" style={{ background: `repeating-linear-gradient(90deg, #0003 0 2px, transparent 2px 34px, #fff1 36px 40px, transparent 42px 60px), ${c}` }}>
            <span className="absolute inset-x-0 bottom-0 h-14 border-t-4 border-[#e8c074] bg-[repeating-conic-gradient(from_45deg_at_50%_50%,#e8c074_0_25%,transparent_0_50%)] bg-[length:28px_28px]" aria-hidden />
            <div className="flex h-full flex-col justify-between p-6 pb-20 md:p-8 md:pb-24">
              <h3 className="font-cinzel text-4xl whitespace-nowrap md:text-5xl md:[writing-mode:vertical-rl] md:group-hover:[writing-mode:horizontal-tb] md:group-focus:[writing-mode:horizontal-tb]">{t}</h3>
              <p className="fx-open max-w-xs font-lora text-xl italic">{d}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Care() {
  const c = [
    ["Dry clean only", "For zari, zardozi and anything embroidered with metal thread."],
    ["Fold in muslin", "Wrap silk in soft cotton, never plastic, so it can breathe."],
    ["Refold every season", "Change the fold lines so the silk never cracks along a crease."],
    ["Keep away from perfume", "Spray before you dress. Alcohol tarnishes zari over time."],
  ];
  return (
    <section id="care" className="bg-[#4a0e17] px-5 py-24 text-[#fbf3e4]">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-cinzel text-4xl tracking-widest text-[#d4a64a]">Caring for heirlooms</h2>
        <div className="mt-14 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {c.map(([t, d], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.08} className="flex gap-5">
              <span className="font-cinzel text-3xl text-[#d4a64a]">{["I", "II", "III", "IV"][i]}</span>
              <div>
                <h3 className="font-cinzel text-xl tracking-wider">{t}</h3>
                <p className="mt-2 font-lora text-[#fbf3e4]/75">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Words() {
  const q = [
    ["My mother's wedding saree was restored here and then matched with a new blouse. I wore it at my own sangeet.", "Priya, Lucknow"],
    ["They styled our whole family for my brother's wedding, eleven of us, and every colour worked together.", "Aditya, Kanpur"],
    ["The chikankari is the finest I've found outside of my nani's trunk.", "Farah, Delhi"],
  ];
  return (
    <section id="words" className="bg-[#fbf3e4] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-cinzel text-4xl tracking-widest text-[#4a0e17]">From our patrons</h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {q.map(([t, n], i) => (
            <Reveal key={n} delay={i * 0.1} className="border-t-2 border-[#d4a64a] pt-6">
              <p className="font-lora text-lg text-[#4a0e17] italic">&ldquo;{t}&rdquo;</p>
              <p className="mt-4 font-cinzel text-sm tracking-widest text-[#4a0e17]/60">{n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Boutique02() {
  return (
    <div className="bg-[#fbf3e4]">
      <Header />
      <main>
        <Hero />
        <Collections />
        <Heritage />
        <Edit />
        <Occasions />
        <Care />
        <Words />
      </main>
      <footer>
        <Visit />
      </footer>
    </div>
  );
}
