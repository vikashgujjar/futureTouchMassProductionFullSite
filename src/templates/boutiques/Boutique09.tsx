import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { SplitWords } from "@/components/animations/Motion";
import { vars } from "@/lib/utils";
/* Atelier Rue — "Parisian Minimal": white space, navy hairlines, asymmetric lookbook, Italiana + Montserrat. */

const p = getPhotos("boutique-09");
const links = [
  { label: "Lookbook", href: "#lookbook" },
  { label: "Essentials", href: "#essentials" },
  { label: "Maison", href: "#maison" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  return (
    <header className="bg-white font-montserrat">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#1c2b4a] px-5 py-6 md:px-10">
        <a href="#top" className="font-italiana text-3xl tracking-[0.15em] text-[#111]">ATELIER RUE</a>
        <nav aria-label="Primary" className="hidden gap-10 text-[11px] tracking-[0.3em] text-[#1c2b4a] uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="border-b border-transparent pb-1 hover:border-[#1c2b4a]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#1c2b4a]" panelClassName="bg-white text-[#111]" linkClassName="font-italiana text-5xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-clip bg-white px-5 pt-6 pb-20 text-[#111] md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <h1 className="relative font-italiana leading-[0.78] tracking-[-0.06em]">
          <SplitWords text="L'élégance," className="relative z-10 block text-[clamp(4.4rem,22.4vw,23rem)] text-[#1c2b4a] mix-blend-multiply" />
          <span className="sr-only"> sans effort.</span>
        </h1>
        <div className="relative -mt-[4vw] grid grid-cols-12 gap-4 md:-mt-[7.5vw] md:gap-6">
          <p className="order-3 col-span-12 self-end font-montserrat leading-relaxed md:order-1 md:col-span-3">Parisian essentials, cut in Pune. Trench coats, Breton stripes and the perfect white shirt.<br /><span className="mt-4 block text-sm">Automne – Hiver 2026</span></p>
          <Reveal variant="clip" className="order-1 col-span-8 md:order-2 md:col-span-5"><Photo photo={p.hero} priority sizes="(min-width:768px) 42vw, 66vw" frameClassName="aspect-[3/4]" /></Reveal>
          <div className="order-2 col-span-4 md:order-3 md:col-span-4 md:pt-[16vw]">
            <div className="fx-drift" style={vars({ "--fx-from": "40px", "--fx-to": "-60px" })}><Photo photo={p.tall} sizes="33vw" frameClassName="aspect-[3/4] md:w-[70%]" /></div>
            <p className="mt-3 font-montserrat text-sm">Look 07 — the green shirt</p>
          </div>
        </div>
        <p className="relative z-10 -mt-[2vw] text-right font-italiana text-[clamp(4.4rem,17vw,18rem)] leading-[0.8] tracking-[-0.06em] md:-mt-[13vw]" aria-hidden><SplitWords text="sans effort." delay={0.3} /></p>
      </div>
    </section>
  );
}

function Lookbook() {
  const looks = [
    { ph: p.s.dresses, span: "md:col-span-5", a: "aspect-[4/5]", n: "01", t: "Le t-shirt blanc" },
    { ph: p.gallery[2], span: "md:col-span-4 md:mt-32", a: "aspect-[3/4]", n: "02", t: "Robe fleurie" },
    { ph: p.gallery[1], span: "md:col-span-3 md:mt-12", a: "aspect-[3/4]", n: "03", t: "Chemise camel" },
    { ph: p.gallery[0], span: "md:col-span-4 md:col-start-2", a: "aspect-[3/4]", n: "04", t: "Résille noire" },
    { ph: p.s.menswear, span: "md:col-span-6 md:mt-24", a: "aspect-[4/3]", n: "05", t: "L'homme" },
  ];
  return (
    <section id="lookbook" className="border-t border-[#1c2b4a] bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-italiana text-6xl text-[#111]">Lookbook</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-12">
          {looks.map((l, i) => (
            <Reveal key={l.n} variant="fade" delay={i * 0.06} className={l.span}>
              <Photo photo={l.ph} sizes="(min-width:768px) 40vw, 100vw" frameClassName={l.a} />
              <p className="mt-3 flex justify-between border-t border-[#1c2b4a] pt-2 font-montserrat text-[11px] tracking-[0.25em] text-[#1c2b4a] uppercase">
                <span>{l.n}</span>
                <span>{l.t}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Essentials() {
  const e = [
    ["Trench « Rive Gauche »", "Cotton gabardine", "₹14,500", "#cbb48f"],
    ["Marinière", "Breton stripe, heavy jersey", "₹3,900", "repeating-linear-gradient(0deg,#1c2b4a 0 9px,#fff 9px 26px)"],
    ["Chemise blanche", "Poplin, mother-of-pearl buttons", "₹5,200", "#fff"],
    ["Pantalon droit", "Wool crepe, high waist", "₹6,800", "#2b2b30"],
    ["Ballerines", "Nappa leather, Agra-made", "₹7,400", "#a8222f"],
  ];
  return (
    <section id="essentials" className="overflow-clip bg-[#f1f2f6] py-24 text-[#111]">
      <h2 className="px-5 font-montserrat text-lg text-[#1c2b4a] md:px-10">Les essentiels</h2>
      {/* a line of cloth for each piece: it unrolls behind the name on hover */}
      <ul className="mt-6 border-b border-[#1c2b4a]">
        {e.map(([n, d, pr, c]) => (
          <li key={n} className="group relative border-t border-[#1c2b4a]">
            <span className="absolute inset-y-0 right-0 w-5 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:w-[36%] md:w-[7%]" style={{ background: c }} aria-hidden />
            <div className="relative grid items-baseline gap-1 py-5 pr-10 pl-5 md:grid-cols-[2.6fr_1fr_1fr] md:px-10 md:py-3">
              <h3 className="font-italiana text-5xl leading-[1.05] tracking-[-0.045em] transition-transform duration-700 group-hover:translate-x-6 md:text-[6.4vw]">{n}</h3>
              <p className="font-montserrat">{d}</p>
              <p className="font-montserrat text-lg text-[#1c2b4a]">{pr}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Maison() {
  return (
    <section id="maison" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3]" />
        </Reveal>
        <div className="md:pl-12">
          <p className="font-montserrat text-[11px] tracking-[0.35em] text-[#1c2b4a] uppercase">La maison</p>
          <p className="mt-6 font-italiana text-4xl leading-snug text-[#111]">After a decade in Paris ateliers, Céline D&apos;Mello came home to Koregaon Park to make the clothes she couldn&apos;t find here: quiet, precise, and meant to be worn for twenty years.</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-[#1c2b4a] bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-italiana text-5xl text-[#111]">Rendez-vous</h2>
          <p className="mt-4 font-montserrat text-sm leading-relaxed text-[#111]/60">Lane 6, Koregaon Park, Pune 411001<br />Mardi – Dimanche, 11h – 20h</p>
        </div>
        <ContactForm
          className="font-montserrat"
          fields={[
            { name: "name", label: "Nom", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "message", label: "Message", type: "textarea", rows: 4, required: true },
          ]}
          labelClassName="text-[10px] tracking-[0.3em] text-[#1c2b4a] uppercase"
          inputClassName="border-0 border-b border-[#1c2b4a]/40 bg-transparent px-0 py-3 text-[#111] focus:border-[#1c2b4a]"
          buttonClassName="border border-[#1c2b4a] px-10 py-3.5 text-[11px] tracking-[0.35em] text-[#1c2b4a] uppercase hover:bg-[#1c2b4a] hover:text-white"
          submitLabel="Envoyer"
          successTitle="Merci."
          successMessage="Nous vous répondrons sous 24 heures."
        />
      </div>
    </section>
  );
}

function Saisons() {
  const s = [
    ["Printemps", "Mars", "Trench coats, striped marinières and soft cotton shirts.", "#d8e6c8", "#1f3a1a"],
    ["Été", "Juin", "Linen dresses, wide trousers and woven espadrilles.", "#ffd84d", "#3a2c00"],
    ["Automne", "Septembre", "Camel wool, cashmere knits and the perfect blazer.", "#b4532a", "#fff"],
    ["Hiver", "Décembre", "Double-faced coats, merino rollnecks and black tailoring.", "#1c2b4a", "#fff"],
  ];
  return (
    <section id="saisons" className="bg-white">
      <h2 className="sr-only">Les saisons</h2>
      <p className="px-5 py-16 font-montserrat text-lg md:px-10">Four small collections a year, released on the first of the month.</p>
      <div className="fx-stack" style={vars({ "--fx-top": "0rem", "--fx-step": "0rem" })}>
        {s.map(([n, m, d, bg, fg], i) => (
          <article key={n} style={{ ...vars({ "--i": i }), background: bg, color: fg }} className="relative flex h-[82vh] min-h-[460px] flex-col justify-between overflow-clip px-5 py-24 md:px-10">
            <p className="flex justify-between font-montserrat text-lg"><span>{m}</span></p>
            <h3 className="font-italiana text-[clamp(5rem,25vw,25rem)] leading-[0.7] tracking-[-0.07em]">{n}</h3>
            <p className="max-w-sm font-montserrat text-lg">{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5f6f9] px-5 py-24 font-montserrat md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-italiana text-6xl text-[#111]">Questions</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Do you ship across India?", content: "Yes, free shipping over ₹5,000, delivered in 3–5 working days in a reusable garment bag." },
              { title: "How do your sizes run?", content: "French sizing, true to size. Each product page lists flat measurements in centimetres." },
              { title: "Can I book a private styling?", content: "Our boutique offers one-hour private sessions on weekday mornings, free with any purchase." },
            ]}
            itemClassName="border-b border-[#1c2b4a]/30"
            buttonClassName="py-5 text-sm tracking-[0.15em] text-[#1c2b4a] uppercase"
            panelClassName="pb-5 text-sm text-[#111]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-5 pb-10 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-[#1c2b4a] pt-6 font-montserrat text-[10px] tracking-[0.3em] text-[#1c2b4a] uppercase md:flex-row">
        <p className="font-italiana text-xl tracking-[0.15em] text-[#111]">ATELIER RUE</p>
        <a href="mailto:bonjour@atelierrue.in" className="hover:underline">bonjour@atelierrue.in</a>
        <p>© 2026 Atelier Rue · Pune</p>
      </div>
    </footer>
  );
}

export default function Boutique09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Lookbook />
        <Essentials />
        <Maison />
        <Saisons />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
