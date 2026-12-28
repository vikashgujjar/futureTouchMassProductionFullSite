import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";
import { vars } from "@/lib/utils";
/* Noor Couture — "Haute Editorial": a magazine-cover homepage, Bodoni masthead, cover lines. */

const p = getPhotos("boutique-01");
const links = [
  { label: "Collection", href: "#collection" },
  { label: "Atelier", href: "#atelier" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Appointments", href: "#appointments" },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 font-jakarta">
      <div className="flex items-center justify-between px-5 py-4 text-[10px] tracking-[0.35em] text-[#f6f2ea] uppercase md:px-10">
        <span>Issue Nº 14 · Winter 2026</span>
        <nav aria-label="Primary" className="hidden gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#d9c1a0]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f6f2ea]" panelClassName="bg-[#141414] text-[#f6f2ea]" linkClassName="font-bodoni text-5xl italic" />
      </div>
    </header>
  );
}

function Cover() {
  /* The masthead is cut out of black cloth: the photograph shows only through the letters, which are then hand-stitched. */
  return (
    <section id="top" className="relative isolate min-h-svh overflow-clip bg-[#141414] text-[#f6f2ea]">
      <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="animate-[step-in_6s_cubic-bezier(.2,.7,.2,1)_both] object-[50%_30%]" />
      <div className="relative flex min-h-svh flex-col">
        <h1 className="relative bg-[#141414] pt-14 text-center mix-blend-multiply md:pt-10">
          <span className="block font-bodoni text-[31vw] leading-[1.05] font-bold tracking-[-0.075em] text-white md:text-[33vw]">NOOR</span>
        </h1>
        <svg viewBox="0 0 1000 330" className="pointer-events-none absolute inset-x-0 top-14 w-full md:top-10" fill="none" aria-hidden>
          <path className="animate-[stitch_9s_linear_both]" d="M20 318H980" stroke="#d9c1a0" strokeWidth="1.4" strokeDasharray="9 6" />
          <g className="animate-[needle_9s_linear_both]"><path d="M0 318l34-9" stroke="#f6f2ea" strokeWidth="1.8" strokeLinecap="round" /></g>
        </svg>
        <div className="flex flex-1 flex-col justify-end gap-8 bg-[linear-gradient(transparent,#141414e6)] px-5 pt-24 pb-24 md:flex-row md:items-end md:justify-between md:px-10">
          <Reveal variant="up" className="max-w-md">
            <p className="font-jakarta text-xs tracking-[0.3em] text-[#ecd9bf] uppercase">The cover story</p>
            <p className="mt-3 font-bodoni text-4xl leading-[1.02] italic md:text-6xl">Couture, quietly. The winter collection in 31 looks.</p>
          </Reveal>
          <ul className="hidden gap-8 font-jakarta text-sm md:flex">
            {[["p. 12", "Hand-embroidered in Lucknow: inside the chikankari studio"], ["p. 28", "The new bridal — ivory, not red"], ["p. 44", "Five pieces to own forever"]].map(([pg, t]) => (
              <li key={pg} className="w-40 border-t border-[#d9c1a0] pt-3"><span className="text-[#ecd9bf]">{pg}</span><p className="leading-snug">{t}</p></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Collection() {
  const looks = [
    { n: "Look 04", t: "Silk column gown, onyx", pr: "₹1,85,000", photo: p.s.dresses },
    { n: "Look 11", t: "Hand-beaded bridal lehenga", pr: "₹6,40,000", photo: p.s.bridal },
    { n: "Look 19", t: "Velvet anarkali, garnet", pr: "₹2,20,000", photo: p.s.ethnic },
  ];
  return (
    <section id="collection" className="bg-[#f6f2ea] px-5 py-24 md:px-10">
      <div className="flex items-end justify-between border-b border-[#141414] pb-4">
        <h2 className="font-bodoni text-5xl text-[#141414] italic md:text-7xl">The Collection</h2>
        <p className="hidden font-jakarta text-xs tracking-[0.3em] text-[#9b7b56] uppercase md:block">Winter · 31 looks</p>
      </div>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {looks.map((l, i) => (
          <Reveal key={l.n} as="article" delay={i * 0.12} className={i === 1 ? "md:mt-24" : ""}>
            <Photo photo={l.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[3/4]" />
            <p className="mt-4 font-jakarta text-[10px] tracking-[0.35em] text-[#9b7b56] uppercase">{l.n}</p>
            <h3 className="mt-1 font-bodoni text-2xl text-[#141414]">{l.t}</h3>
            <p className="font-jakarta text-sm text-[#141414]/60">{l.pr}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Atelier() {
  return (
    <section id="atelier" className="bg-[#141414] px-5 py-28 text-[#f6f2ea] md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal variant="clip">
            <Photo photo={p.tall} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[3/4]" />
          </Reveal>
        </div>
        <div className="flex flex-col justify-center md:col-span-7">
          <p className="font-jakarta text-[10px] tracking-[0.35em] text-[#d9c1a0] uppercase">From the editor</p>
          <p className="mt-6 font-bodoni text-[clamp(1.8rem,3.2vw,2.8rem)] leading-snug first-letter:float-left first-letter:mr-3 first-letter:text-8xl first-letter:leading-[0.8] first-letter:text-[#9b7b56]">
            Every Noor piece passes through eleven pairs of hands — pattern master, cutter, karigars, finisher — before it reaches yours. We make fewer than four hundred garments a year, and we know each one by name.
          </p>
          <p className="mt-8 font-jakarta text-sm text-[#f6f2ea]/60">— Noor Siddiqui, founder &amp; creative director</p>
        </div>
      </div>
    </section>
  );
}

function Lookbook() {
  const plates = [p.s.jewelry, p.s.menswear, p.gallery[2], p.about];
  return (
    <section id="lookbook" className="fx-rail bg-[#d9c1a0] text-[#141414]" style={vars({ "--fx-len": "300vh" })}>
      <div className="fx-rail-pin flex flex-col justify-center py-16">
        <div className="fx-rail-track items-center gap-6 px-5 md:gap-14 md:px-10" tabIndex={0} aria-label="Lookbook, scroll sideways">
          <h2 className="shrink-0 pr-6 font-bodoni text-[24vw] leading-[0.8] font-bold tracking-[-0.07em] md:text-[19vw]">Look<br /><span className="font-normal italic">book</span></h2>
          {plates.map((ph, i) => (
            <figure key={ph.id || i} className={`shrink-0 ${i % 2 ? "md:mt-40" : "md:mb-24"}`}>
              <Photo photo={ph} sizes="(min-width:768px) 38vw, 74vw" frameClassName={i % 2 ? "h-[48vh] w-[74vw] md:w-[24vw]" : "h-[62vh] w-[74vw] md:w-[36vw]"} />
              <figcaption className="mt-3 flex justify-between font-bodoni text-2xl italic"><span>Plate {i + 1}</span><span aria-hidden>{["i", "ii", "iii", "iv"][i]}</span></figcaption>
            </figure>
          ))}
          <p className="w-[70vw] shrink-0 pr-10 font-bodoni text-5xl leading-none italic md:w-[30vw] md:text-7xl">Fewer pieces. Longer lives.</p>
        </div>
      </div>
    </section>
  );
}

function Appointments() {
  return (
    <section id="appointments" className="border-t border-[#141414] bg-[#f6f2ea] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-bodoni text-5xl text-[#141414] italic">By appointment</h2>
          <p className="mt-6 font-jakarta text-[#141414]/70">Private fittings at our Lodhi Colony salon, or at home in Delhi NCR. Bridal consultations last two hours, with tea.</p>
          <p className="mt-8 font-jakarta text-xs tracking-[0.3em] text-[#9b7b56] uppercase">Tuesday – Sunday · 11am – 7pm</p>
        </div>
        <ContactForm
          className="font-jakarta"
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "occasion", label: "Occasion", type: "select", options: ["Bridal", "Trousseau", "Evening & occasion", "Private shopping"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
          ]}
          labelClassName="text-[10px] tracking-[0.3em] text-[#141414]/60 uppercase"
          inputClassName="border-0 border-b border-[#141414]/30 bg-transparent px-0 py-3 text-[#141414] focus:border-[#141414]"
          buttonClassName="bg-[#141414] px-10 py-4 text-[11px] tracking-[0.35em] text-[#f6f2ea] uppercase hover:bg-[#9b7b56]"
          submitLabel="Request appointment"
          successTitle="Thank you."
          successMessage="Our client advisor will confirm your fitting within the day."
        />
      </div>
    </section>
  );
}

function Contents() {
  const c = [
    ["12", "The Sapphire Lehenga", "Hand-dyed raw silk with zardozi worked over 900 hours."],
    ["28", "Ivory, reconsidered", "Seven pieces for the bride who skips red."],
    ["41", "In the atelier", "Meet the master cutter who drafts every pattern by hand."],
    ["56", "The fitting diaries", "Three brides, three fittings, one perfect drape."],
  ];
  return (
    <section id="contents" className="overflow-clip bg-[#141414] px-5 py-24 text-[#f6f2ea] md:px-10 md:py-36">
      <h2 className="sr-only">Contents</h2>
      <ol>
        {c.map(([pg, t, d]) => (
          <li key={t} className="group relative grid items-baseline gap-2 border-t border-[#f6f2ea]/25 py-6 transition-colors duration-500 last:border-b hover:bg-[#d9c1a0] hover:text-[#141414] md:grid-cols-[1.1fr_3fr_1.2fr] md:gap-8 md:py-4">
            <span className="font-bodoni text-6xl leading-none font-bold tracking-[-0.06em] text-[#d9c1a0] transition-all duration-500 group-hover:pl-6 group-hover:text-[#141414] md:text-[10vw]">{pg}</span>
            <h3 className="font-bodoni text-4xl leading-none italic md:text-[5vw]">{t}</h3>
            <p className="font-jakarta md:pr-6">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f6f2ea] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-bodoni text-5xl text-[#141414] italic md:text-7xl">Couture questions</h2>
        <Reveal className="mt-12">
          <Accordion
            items={[
              { title: "How far ahead should I order?", content: "Bridal couture takes 12 to 16 weeks with three fittings. For festive wear, six weeks is usually enough." },
              { title: "Can you design from my reference?", content: "Yes. Bring images, fabric swatches or a family heirloom, and our designer sketches a piece that is entirely yours." },
              { title: "Do you ship abroad?", content: "We ship insured to the UK, US, UAE and Singapore, with a virtual final fitting by video." },
              { title: "What does a consultation cost?", content: "Your first consultation is complimentary, with no obligation to order." },
            ]}
            itemClassName="border-b border-[#141414]/20"
            buttonClassName="py-5 font-bodoni text-2xl text-[#141414] italic"
            panelClassName="pb-5 font-jakarta text-[#141414]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#141414] px-5 pt-16 pb-8 font-jakarta text-xs tracking-[0.2em] text-[#f6f2ea]/55 uppercase md:px-10">
      <p className="font-bodoni text-[clamp(3rem,16vw,14rem)] leading-none font-bold tracking-tight text-[#f6f2ea] normal-case">Noor</p>
      <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#f6f2ea]/15 pt-6 md:flex-row">
        <p>18 Lodhi Colony Market, New Delhi 110003</p>
        <a href="mailto:atelier@noorcouture.in" className="hover:text-[#d9c1a0]">atelier@noorcouture.in</a>
        <p>© 2026 Noor Couture</p>
      </div>
    </footer>
  );
}

export default function Boutique01() {
  return (
    <div className="bg-[#f6f2ea]">
      <Header />
      <main>
        <Cover />
        <Collection />
        <Atelier />
        <Lookbook />
        <Contents />
        <Faq />
        <Appointments />
      </main>
      <Footer />
    </div>
  );
}
