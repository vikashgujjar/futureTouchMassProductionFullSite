import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
/* Grandmaster Chess Club — "Strategic Mono": strict black & white, checker borders, notation in mono, a puzzle board. Gloock + IBM Plex Mono. */

const p = getPhotos("academy-09");
const links = [
  { label: "Programmes", href: "#programmes" },
  { label: "Puzzle", href: "#puzzle" },
  { label: "Coaches", href: "#coaches" },
  { label: "Join", href: "#join" },
];
const checker = "[background-image:conic-gradient(#0d0d0d_25%,#f4f4f1_0_50%,#0d0d0d_0_75%,#f4f4f1_0)] [background-size:16px_16px]";

// Position after 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6?? — White to play and mate in one.
const FEN = "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR";
const glyph: Record<string, string> = { K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙", k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const board = FEN.split("/").map((row) => row.replace(/\d/g, (d) => ".".repeat(Number(d))).split(""));

function Header() {
  return (
    <header className="relative bg-[#f4f4f1] font-plex-mono">
      <div className={`h-4 ${checker}`} aria-hidden />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-3 font-gloock text-2xl text-[#0d0d0d]"><span className="text-3xl" aria-hidden>♚</span> Grandmaster Chess Club</a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-xs tracking-widest text-[#0d0d0d]/70 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#9c8b6e]">{l.label}</a>)}
          <a href="#join" className="bg-[#0d0d0d] px-5 py-2.5 text-[#f4f4f1] hover:bg-[#9c8b6e]">Join the club</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0d0d0d]" panelClassName="bg-[#f4f4f1] text-[#0d0d0d] border-b-2 border-[#0d0d0d]" linkClassName="font-gloock text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  const sq = (c: number, r: number) => ({ left: `calc(var(--q) * ${c})`, top: `calc(var(--q) * ${r})` });
  const trail = [[0, 2], [2, 1], [4, 2], [5, 0]];
  return (
    <section id="top" className="relative overflow-hidden bg-[#f4f4f1] text-[#0d0d0d] [--q:16.6667vw] md:[--q:8.3333vw]">
      {/* the page is the board; the knight is already three moves in */}
      <div className="relative h-[calc(var(--q)*7)] bg-[conic-gradient(#ddd5c3_25%,#f4f4f1_0_50%,#ddd5c3_0_75%,#f4f4f1_0)] [background-size:calc(var(--q)*2)_calc(var(--q)*2)] md:h-[calc(var(--q)*6)]">
        <h1 className="relative z-10 px-[3vw] font-gloock text-[15.6vw] leading-(--q) tracking-[-0.045em] [word-spacing:0.05em] md:px-[1.2vw] md:text-[9.3vw]">Think <br className="md:hidden" />three<br />moves<br /><em className="text-[#6f5a34]">ahead.</em></h1>
        <div className="absolute inset-x-0 top-[calc(var(--q)*4)] md:top-[calc(var(--q)*3)]" aria-hidden>
          {trail.map(([c, r], i) => <span key={c} className="absolute grid size-(--q) place-items-center bg-[#c9a227]/70 font-gloock text-[6vw] text-[#0d0d0d]/45 md:text-[3.4vw]" style={sq(c, r)}>{i || ""}</span>)}
          <span className="absolute z-10 grid size-(--q) animate-[knight_7s_cubic-bezier(.5,0,.2,1)_infinite] place-items-center text-[15vw] leading-none md:text-[7.8vw]" style={sq(0, 2)}>♞</span>
        </div>
        <div className="absolute top-0 right-0 hidden size-[calc(var(--q)*4)] overflow-hidden md:block" style={{ top: "var(--q)" }}><Photo photo={p.hero} priority sizes="34vw" className="object-cover" frameClassName="absolute inset-0" /></div>
      </div>
      <div className="relative aspect-square md:hidden"><Photo photo={p.hero} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
      <div className="grid items-center gap-8 bg-[#0d0d0d] px-5 py-12 font-plex-mono text-[#f4f4f1] md:grid-cols-[1.5fr_1fr] md:px-10">
        <p className="max-w-3xl text-lg leading-relaxed md:text-xl">Structured chess coaching from first moves to FIDE-rated tournament play. Twelve titled coaches, a 40-board club hall in Chennai, and rated games every Sunday. Est. 1988.</p>
        <div className="flex flex-wrap gap-3 text-base md:justify-end">
          <a href="#join" className="bg-[#f4f4f1] px-7 py-4 text-[#0d0d0d] hover:bg-[#c9a227]">Book an assessment</a>
          <a href="#puzzle" className="border-2 border-[#f4f4f1] px-7 py-4 hover:bg-[#f4f4f1] hover:text-[#0d0d0d]">Solve the puzzle</a>
        </div>
      </div>
    </section>
  );
}

function Programmes() {
  const pr = [["♟", "Pawn", "Beginners · ages 5+", "Rules, checkmates, opening principles.", "₹2,800 / mo", "md:pt-52"], ["♞", "Knight", "Rated 800 – 1400", "Tactics, endgames, first tournaments.", "₹3,600 / mo", "md:pt-36"], ["♜", "Rook", "Rated 1400 – 1900", "Openings repertoire, positional play.", "₹4,800 / mo", "md:pt-20"], ["♛", "Queen", "Rated 1900+", "Title-norm prep with a GM mentor.", "By selection", "md:pt-4"]];
  return (
    <section id="programmes" className="overflow-hidden bg-[#c9a227] pt-20 text-[#0d0d0d] md:pt-28">
      <h2 className="max-w-[8em] px-5 font-gloock text-[clamp(3.2rem,9vw,10rem)] leading-[0.88] tracking-[-0.045em] [word-spacing:0.08em] md:px-10">Programmes by rating</h2>
      {/* the pieces climb as the rating does */}
      <div className="mt-10 grid sm:grid-cols-2 md:-mt-10 lg:grid-cols-4">
        {pr.map(([g, t, lvl, d, f, pt], i) => (
          <article key={t} className={`group flex flex-col font-plex-mono ${pt}`}>
            <p className="text-center text-[13rem] leading-[0.95] transition duration-500 group-hover:-translate-y-4 md:text-[clamp(12rem,21vw,24rem)]" aria-hidden>{g}</p>
            <div className={`flex-1 px-6 pt-8 pb-12 md:px-8 ${i % 2 ? "bg-[#f4f4f1]" : "bg-[#0d0d0d] text-[#f4f4f1]"}`}>
              <h3 className="font-gloock text-5xl leading-none tracking-[-0.03em] md:text-6xl">{t}</h3>
              <p className={`mt-3 text-lg ${i % 2 ? "text-[#6f5a34]" : "text-[#e3c35a]"}`}>{lvl}</p>
              <p className="mt-4 text-lg leading-snug">{d}</p>
              <p className="mt-6 text-xl font-semibold">{f}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Puzzle() {
  return (
    <section id="puzzle" className="bg-[#f4f4f1] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="mx-auto grid max-w-md grid-cols-8 border-4 border-[#0d0d0d]" role="img" aria-label="Chess position: White queen on h5, bishop on c4. Black king on e8, knights on c6 and f6, pawn on f7. White to move.">
            {board.flatMap((row, r) => row.map((sq, c) => (
              <div key={`${r}-${c}`} className={`grid aspect-square place-items-center text-[clamp(1.2rem,4.5vw,2.4rem)] leading-none ${(r + c) % 2 ? "bg-[#9c8b6e]" : "bg-[#ece6d8]"} ${r === 1 && c === 5 ? "ring-4 ring-[#0d0d0d] ring-inset" : ""}`}>
                {sq !== "." && <span className={sq === sq.toUpperCase() ? "text-white [text-shadow:0_0_2px_#000,0_0_1px_#000]" : "text-[#0d0d0d]"}>{glyph[sq]}</span>}
              </div>
            )))}
          </div>
          <p className="mt-3 text-center font-plex-mono text-xs text-[#0d0d0d]/60">a–h left to right · White to move</p>
        </Reveal>
        <Reveal delay={0.1} className="font-plex-mono">
          <p className="text-xs tracking-[0.3em] text-[#9c8b6e] uppercase">Puzzle of the week · #214</p>
          <h2 className="mt-3 font-gloock text-5xl text-[#0d0d0d]">White to play. Mate in one.</h2>
          <p className="mt-4 text-sm leading-7 text-[#0d0d0d]/70">Moves so far: 1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6?? — Black has just made a classic beginner&apos;s mistake. Find the finish.</p>
          <details className="group mt-8 border-2 border-[#0d0d0d]">
            <summary className="cursor-pointer list-none bg-[#0d0d0d] px-5 py-4 text-sm tracking-widest text-[#f4f4f1] uppercase">Reveal solution ▸</summary>
            <div className="p-5 text-sm leading-7 text-[#0d0d0d]">
              <p className="font-gloock text-3xl" data-testid="solution">4. Qxf7#</p>
              <p className="mt-2 text-[#0d0d0d]/70">The queen takes on f7, protected by the bishop on c4. The black king has no escape squares — the &ldquo;Scholar&apos;s Mate&rdquo;. Our Pawn programme teaches how to defend it in week one.</p>
            </div>
          </details>
        </Reveal>
      </div>
    </section>
  );
}

function Coaches() {
  return (
    <section id="coaches" className="bg-[#0d0d0d] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Reveal><h2 className="font-gloock text-5xl text-[#f4f4f1]">Titled coaches</h2></Reveal>
            <div className="mt-10 grid grid-cols-2 gap-6 font-plex-mono">
              {[[12, "", "titled coaches"], [310, "", "FIDE-rated students"], [27, "", "state champions"], [2450, "", "top coach rating"]].map(([n, s, l]) => (
                <Reveal key={l as string} className="border-l-2 border-[#9c8b6e] pl-4">
                  <CountUp to={n as number} suffix={s as string} className="font-gloock text-4xl text-[#f4f4f1]" />
                  <p className="text-xs text-[#f4f4f1]/55 uppercase">{l as string}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {([[p.team[0], "WIM Revathi Sundar", "Head coach · FIDE 2210"], [p.team[2], "IM Karthik Raman", "Openings & tournament prep · FIDE 2450"]] as const).map(([ph, n, r], i) => (
              <Reveal key={n} delay={i * 0.1} className="font-plex-mono">
                <div className="relative aspect-[4/5] overflow-hidden"><Photo photo={ph} sizes="(min-width:640px) 30vw, 100vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
                <h3 className="mt-4 font-gloock text-2xl text-[#f4f4f1]">{n}</h3>
                <p className="text-xs text-[#9c8b6e]">{r}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="join" className="bg-[#f4f4f1] px-5 pb-24 md:px-10">
      <div className={`mb-24 h-4 ${checker}`} aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-gloock text-5xl text-[#0d0d0d] md:text-6xl">Book a free assessment game.</h2>
          <p className="mt-4 font-plex-mono text-sm leading-7 text-[#0d0d0d]/70">A 30-minute game with a coach, followed by a written assessment and a recommended programme.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden"><Photo photo={p.gallery[3]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="border-4 border-[#0d0d0d] bg-white p-6 font-plex-mono md:p-8"
          fields={[
            { name: "name", label: "Player name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "number", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "rating", label: "FIDE / online rating", type: "text", placeholder: "e.g. 1350 or unrated", half: true },
            { name: "mode", label: "Mode", type: "select", options: ["At the club (Mylapore)", "Online"], required: true },
          ]}
          labelClassName="text-[11px] tracking-widest text-[#0d0d0d]/70 uppercase"
          inputClassName="border-2 border-[#0d0d0d]/20 bg-[#f4f4f1] px-3.5 py-2.5 text-[#0d0d0d] focus:border-[#0d0d0d]"
          buttonClassName="w-full bg-[#0d0d0d] py-4 text-sm tracking-widest text-[#f4f4f1] uppercase hover:bg-[#9c8b6e]"
          submitLabel="Your move →"
          successClassName="text-[#0d0d0d]"
          successTitle="Game on. ♟"
          successMessage="A coach will call to schedule your assessment."
        />
      </div>
    </section>
  );
}

function Ladder() {
  const l = [
    ["1", "Arnav K.", "2108", "+42"],
    ["2", "Meera S.", "2051", "+18"],
    ["3", "Kabir J.", "1987", "+55"],
    ["4", "Tara N.", "1940", "−6"],
    ["5", "Ishaan P.", "1902", "+21"],
  ];
  return (
    <section id="ladder" className="bg-[#0d0d0d] px-5 py-24 font-plex-mono text-[#f4f4f1] md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-gloock text-5xl text-[#f4f4f1] md:text-6xl">Club ladder</h2>
        <p className="mt-2 text-sm text-[#f4f4f1]/50">Internal rating, updated after every Saturday rapid.</p>
        <div className="mt-10 border-y-4 border-double border-[#f4f4f1]">
          {l.map(([r, n, e, c], i) => (
            <Reveal key={n} variant="fade" delay={i * 0.06} className="grid grid-cols-[40px_1fr_auto_60px] items-center gap-4 border-b border-[#f4f4f1]/10 py-4 last:border-0">
              <span className="text-[#9c8b6e]">{r}.</span>
              <span className="font-gloock text-xl">{n}</span>
              <span>{e}</span>
              <span className={`text-right text-sm ${c.startsWith("+") ? "text-[#ece6d8]" : "text-[#f4f4f1]/40"}`}>{c}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Events() {
  const e = [
    ["10+5", "Rapid arena", "Every Saturday. Seven rounds, all ratings.", 60],
    ["90+30", "Classical open", "Last Sunday of the month. Rated, with a prize fund.", 300],
    ["1 v 25", "Simul vs. head coach", "Every quarter. One coach, 25 boards.", 200],
  ] as const;
  return (
    <section id="events" className="bg-[#f4f4f1] px-5 py-20 font-plex-mono text-[#0d0d0d] md:px-10 md:py-28">
      <div className="mx-auto max-w-[96rem]">
        <h2 className="font-gloock text-[clamp(3.2rem,9vw,10rem)] leading-[0.88] tracking-[-0.045em]">Tournaments</h2>
        {/* one clock for each format */}
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          {e.map(([w, t, d, a], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <svg viewBox="-110 -110 220 220" className="w-full max-w-md" aria-hidden><circle r="104" fill="#0d0d0d" /><circle r="90" fill="#f4f4f1" /><path d={`M0 0V-90A90 90 0 ${a > 180 ? 1 : 0} 1 ${(90 * Math.sin((a * Math.PI) / 180)).toFixed(1)} ${(-90 * Math.cos((a * Math.PI) / 180)).toFixed(1)}Z`} fill="#c9a227" />{Array.from({ length: 12 }, (_, k) => <path key={k} d="M0 -88V-76" stroke="#0d0d0d" strokeWidth="4" transform={`rotate(${k * 30})`} />)}<path d="M0 14V-66" stroke="#0d0d0d" strokeWidth="6" className="animate-[spin_60s_linear_infinite]" /><circle r="8" fill="#0d0d0d" /></svg>
              <p className="mt-6 font-gloock text-7xl leading-none tracking-[-0.05em] md:text-8xl">{w}</p>
              <h3 className="mt-3 text-2xl font-semibold">{t}</h3>
              <p className="mt-1 max-w-sm text-lg leading-snug">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d0d0d] px-5 py-10 font-plex-mono text-xs text-[#f4f4f1]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-gloock text-xl text-[#f4f4f1]">♚ Grandmaster Chess Club</p>
        <p>Luz Church Road, Mylapore, Chennai</p>
        <p>1–0 · © 2026</p>
      </div>
    </footer>
  );
}

export default function Academy09() {
  return (
    <div className="bg-[#f4f4f1]">
      <Header />
      <main>
        <Hero />
        <Programmes />
        <Puzzle />
        <Coaches />
        <Ladder />
        <Events />
        <Join />
      </main>
      <Footer />
    </div>
  );
}
