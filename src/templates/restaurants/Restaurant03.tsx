import { Clock, MapPin, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { getPhotos } from "@/lib/images";
/* Trattoria Nonna — a realistic neighbourhood-trattoria landing page: real photos, the menu with prices, hours,
   address and phone up front, plain wording and next to no animation. Young Serif + Work Sans, olive and cream. */

const p = getPhotos("restaurant-03");
const links = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Sunday lunch", href: "#sunday" },
  { label: "Visit", href: "#visit" },
];
const phone = "+91 80 4123 7788";
const tel = "tel:+918041237788";
const address = "12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038";
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Trattoria Nonna, ${address}`)}`;

const menu: [string, [string, string, string][]][] = [
  ["Antipasti", [["Bruschetta al pomodoro", "Grilled sourdough, tomato, garlic, basil", "₹320"], ["Burrata", "Roasted cherry tomatoes, olive oil", "₹540"], ["Calamari fritti", "Lemon, aioli", "₹520"]]],
  ["Pasta", [["Tagliatelle al ragù", "Hand-cut egg pasta, beef and pork ragù cooked 6 hours", "₹650"], ["Lasagne della domenica", "Seven layers, slow ragù, béchamel", "₹720"], ["Trofie al pesto", "Basil from our terrace, pine nuts, pecorino", "₹590"]]],
  ["Pizza", [["Margherita", "48-hour dough, fior di latte, basil", "₹540"], ["Diavola", "Spicy salami, chilli oil, mozzarella", "₹690"], ["Quattro formaggi", "Mozzarella, gorgonzola, parmesan, provolone", "₹660"]]],
  ["Dolci", [["Tiramisù", "Nonna's recipe, made every morning", "₹380"], ["Panna cotta", "Vanilla, seasonal fruit", "₹340"], ["Affogato", "Vanilla gelato, hot espresso", "₹260"]]],
];

const reviews: [string, string][] = [
  ["The tagliatelle tasted like it was made an hour ago, because it was. Staff remembered us from our last visit.", "Priya S., Indiranagar"],
  ["We came for Sunday lunch with three kids and both grandparents. Nobody left hungry, and the kids ate free.", "Arjun & family"],
  ["Small, a bit noisy on weekends, and worth it. Book ahead for dinner.", "Meera K."],
];

const hours: [string, string][] = [["Lunch, Tue – Sun", "12 noon – 3:30 pm"], ["Dinner, Tue – Sun", "7 pm – 11 pm"], ["Monday", "Closed"]];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#2b2a1f]/10 bg-[#fbf8f1]/95 font-work-sans backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href="#top" className="font-young-serif text-2xl text-[#2b2a1f] md:text-[28px]">Trattoria Nonna</a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-[15px] text-[#2b2a1f]/80 md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#2b2a1f]">{l.label}</a>)}
          <a href="#book" className="rounded-md bg-[#4a5a2b] px-5 py-2.5 font-semibold text-white hover:bg-[#3a4722]">Book a table</a>
        </nav>
        <MobileMenu
          links={[...links, { label: "Book a table", href: "#book" }]}
          variant="dropdown"
          buttonClassName="text-[#2b2a1f]"
          panelClassName="bg-[#fbf8f1] text-[#2b2a1f] border-t border-[#2b2a1f]/10"
          linkClassName="font-young-serif text-2xl"
          footer={<a href={tel} className="block rounded-md bg-[#4a5a2b] py-3 text-center font-semibold text-white">Call {phone}</a>}
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#fbf8f1] font-work-sans">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-10 pb-14 md:grid-cols-[1fr_1.1fr] md:items-center md:px-8 md:pt-14 md:pb-20">
        <div>
          <p className="text-[15px] font-medium text-[#4a5a2b]">Italian home cooking in Indiranagar, since 1994</p>
          <h1 className="mt-3 font-young-serif text-[clamp(2.5rem,5.2vw,4.2rem)] leading-[1.08] text-[#2b2a1f]">Fresh pasta, wood-fired pizza and Sunday lunch at Nonna&apos;s.</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#2b2a1f]/75">Pasta is rolled by hand every morning and the ragù cooks for six hours. A family trattoria, open for lunch and dinner, Tuesday to Sunday.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="rounded-md bg-[#4a5a2b] px-6 py-3.5 font-semibold text-white hover:bg-[#3a4722]">Book a table</a>
            <a href="#menu" className="rounded-md border border-[#2b2a1f]/25 px-6 py-3.5 font-semibold text-[#2b2a1f] hover:border-[#2b2a1f]">View menu</a>
          </div>
        </div>
        <div className="grid grid-cols-[1.4fr_1fr] gap-3">
          <Photo photo={p.hero} priority sizes="(min-width:768px) 32vw, 60vw" frameClassName="row-span-2 aspect-[3/4] rounded-lg" />
          <Photo photo={p.gallery[3]} sizes="(min-width:768px) 20vw, 40vw" frameClassName="aspect-square rounded-lg" />
          <Photo photo={p.gallery[1]} sizes="(min-width:768px) 20vw, 40vw" frameClassName="aspect-square rounded-lg" />
        </div>
      </div>
      <div className="border-y border-[#2b2a1f]/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-5 text-[15px] text-[#2b2a1f] sm:grid-cols-3 md:px-8">
          <p className="flex items-center gap-3"><Clock className="size-5 shrink-0 text-[#4a5a2b]" aria-hidden /><span><b className="font-semibold">Tue – Sun</b> · 12 – 3:30 pm, 7 – 11 pm</span></p>
          <a href={maps} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:underline"><MapPin className="size-5 shrink-0 text-[#4a5a2b]" aria-hidden /><span>12th Main, HAL 2nd Stage, Indiranagar</span></a>
          <a href={tel} className="flex items-center gap-3 hover:underline"><Phone className="size-5 shrink-0 text-[#4a5a2b]" aria-hidden /><span>{phone}</span></a>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="scroll-mt-20 bg-[#fbf8f1] px-5 py-20 font-work-sans md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-young-serif text-4xl text-[#2b2a1f] md:text-5xl">Menu</h2>
            <p className="mt-2 text-[#2b2a1f]/65">A selection from our menu. Prices in ₹, GST extra. Vegetarian dishes are marked (v).</p>
          </div>
          <p className="text-sm text-[#2b2a1f]/65">Tell us about any allergies when you order.</p>
        </div>
        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {menu.map(([section, items]) => (
            <div key={section}>
              <h3 className="border-b-2 border-[#4a5a2b] pb-2 font-young-serif text-2xl text-[#2b2a1f]">{section}</h3>
              <ul>
                {items.map(([n, d, pr]) => (
                  <li key={n} className="flex gap-4 border-b border-[#2b2a1f]/10 py-3.5">
                    <div className="min-w-0 flex-1"><p className="font-semibold text-[#2b2a1f]">{n}{["Bruschetta al pomodoro", "Burrata", "Trofie al pesto", "Margherita", "Quattro formaggi", "Tiramisù", "Panna cotta", "Affogato"].includes(n) && <span className="ml-1.5 text-sm font-normal text-[#4a5a2b]">(v)</span>}</p><p className="text-sm text-[#2b2a1f]/65">{d}</p></div>
                    <p className="font-semibold text-[#2b2a1f]">{pr}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[p.gallery[0], p.gallery[5], p.gallery[2], p.s.dessert].map((ph) => <Photo key={ph.src} photo={ph} sizes="(min-width:768px) 25vw, 50vw" frameClassName="aspect-square rounded-lg" />)}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white px-5 py-20 font-work-sans md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-lg" />
        <div>
          <h2 className="font-young-serif text-4xl text-[#2b2a1f] md:text-5xl">Our story</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#2b2a1f]/80">
            <p>Nonna Lucia moved from Bologna to Bengaluru in 1994 and opened a small kitchen on 12th Main. Her grandchildren run the trattoria today, and still cook from her notebook.</p>
            <p>We make our pasta every morning at 9, using Italian 00 flour and local eggs. You can watch through the kitchen window.</p>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#2b2a1f]/10 pt-6">
            {[["1994", "Opened"], ["6 hrs", "Ragù cooking time"], ["48 hrs", "Pizza dough rest"]].map(([a, b]) => <div key={b}><dt className="font-young-serif text-3xl text-[#4a5a2b]">{a}</dt><dd className="text-sm text-[#2b2a1f]/65">{b}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Sunday() {
  return (
    <section id="sunday" className="scroll-mt-20 bg-[#4a5a2b] px-5 py-20 font-work-sans text-white md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 className="font-young-serif text-4xl md:text-5xl">Sunday family lunch</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">Long tables, sharing platters and four courses, served the way Nonna did it. Every Sunday from 12 noon.</p>
          <ul className="mt-6 space-y-2 text-white/85">
            <li>₹1,450 per person</li>
            <li>Children under 10 eat free</li>
            <li>Vegetarian menu on request</li>
          </ul>
          <a href="#book" className="mt-8 inline-block rounded-md bg-white px-6 py-3.5 font-semibold text-[#2b2a1f] hover:bg-[#fbf8f1]">Book Sunday lunch</a>
        </div>
        <Photo photo={p.cta} sizes="(min-width:768px) 45vw, 100vw" frameClassName="aspect-[4/3] rounded-lg" />
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="bg-[#fbf8f1] px-5 py-20 font-work-sans md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-young-serif text-4xl text-[#2b2a1f] md:text-5xl">What our guests say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map(([q, w]) => (
            <figure key={w} className="rounded-lg border border-[#2b2a1f]/10 bg-white p-6">
              <p aria-hidden className="text-[#c9962b]">★★★★★</p>
              <blockquote className="mt-3 leading-relaxed text-[#2b2a1f]/85">&ldquo;{q}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-[#2b2a1f]">{w}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function GoodToKnow() {
  const items: [string, string][] = [
    ["Vegetarian?", "Half the menu is vegetarian, and most pasta can be made without meat."],
    ["Allergies", "Tell us when you order and the kitchen will tell you what is safe for you."],
    ["Children", "High chairs and a small kids' menu. Under-10s eat free at Sunday lunch."],
    ["Walk-ins", "Usually fine at lunch. For dinner and weekends, please book."],
  ];
  return (
    <section className="bg-white px-5 py-20 font-work-sans md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-young-serif text-4xl text-[#2b2a1f] md:text-5xl">Good to know</h2>
        <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([t, d]) => <div key={t} className="border-t-2 border-[#4a5a2b] pt-4"><dt className="font-semibold text-[#2b2a1f]">{t}</dt><dd className="mt-1 text-[#2b2a1f]/70">{d}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="scroll-mt-20 bg-[#fbf8f1] px-5 py-20 font-work-sans md:px-8">
      <div id="book" className="mx-auto grid max-w-6xl scroll-mt-20 gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-young-serif text-4xl text-[#2b2a1f] md:text-5xl">Visit us</h2>
          <dl className="mt-8 divide-y divide-[#2b2a1f]/10 border-y border-[#2b2a1f]/10">
            {hours.map(([d, t]) => <div key={d} className="flex justify-between gap-4 py-3"><dt className="text-[#2b2a1f]/70">{d}</dt><dd className="font-semibold text-[#2b2a1f]">{t}</dd></div>)}
          </dl>
          <p className="mt-6 text-[#2b2a1f]"><b className="font-semibold">Address</b><br />{address}</p>
          <a href={maps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-[#4a5a2b] underline underline-offset-4">Get directions</a>
          <p className="mt-6 text-[#2b2a1f]"><b className="font-semibold">Phone</b><br /><a href={tel} className="hover:underline">{phone}</a></p>
          <p className="mt-6 text-sm text-[#2b2a1f]/65">Walk-ins welcome at lunch. For dinner and weekends, we recommend booking.</p>
        </div>
        <div className="rounded-lg border border-[#2b2a1f]/10 bg-white p-6 md:p-8">
          <h3 className="font-young-serif text-2xl text-[#2b2a1f]">Book a table</h3>
          <p className="mt-1 text-sm text-[#2b2a1f]/65">We&apos;ll call you to confirm within an hour during opening times.</p>
          <ContactForm
            className="mt-6"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "date", label: "Date", type: "date", required: true, half: true },
              { name: "time", label: "Time", type: "time", required: true, half: true },
              { name: "guests", label: "Guests", type: "select", options: ["1", "2", "3", "4", "5", "6", "7–10", "More than 10"], required: true, half: true },
              { name: "meal", label: "Occasion", type: "select", options: ["Lunch", "Dinner", "Sunday lunch", "Birthday", "Other"], half: true },
              { name: "notes", label: "Allergies, high chair or anything else (optional)", type: "textarea", rows: 3 },
            ]}
            labelClassName="text-sm font-medium text-[#2b2a1f]"
            inputClassName="rounded-md border border-[#2b2a1f]/20 bg-white px-3 py-2.5 text-[#2b2a1f] focus:border-[#4a5a2b]"
            buttonClassName="w-full rounded-md bg-[#4a5a2b] py-3.5 font-semibold text-white hover:bg-[#3a4722]"
            submitLabel="Request booking"
            successTitle="Thank you!"
            successMessage="We'll call you shortly to confirm your table."
            successClassName="text-[#2b2a1f]"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2b2a1f] px-5 py-10 font-work-sans text-sm text-white/70 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row md:items-center">
        <p><span className="font-young-serif text-xl text-white">Trattoria Nonna</span><br />{address}</p>
        <p>Tue – Sun, 12 – 3:30 pm &amp; 7 – 11 pm · <a href={tel} className="text-white hover:underline">{phone}</a></p>
        <p>© 2026 Trattoria Nonna</p>
      </div>
    </footer>
  );
}

export default function Restaurant03() {
  return (
    <div className="bg-[#fbf8f1]">
      <Header />
      <main>
        <Hero />
        <Menu />
        <About />
        <Sunday />
        <Reviews />
        <GoodToKnow />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
