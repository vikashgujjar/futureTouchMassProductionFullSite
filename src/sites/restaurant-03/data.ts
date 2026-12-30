import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Trattoria Nonna: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("restaurant-03");
export const to = sitePaths("restaurant-03");

export const info: SiteInfo = {
  business: "Trattoria Nonna",
  legalName: "Trattoria Nonna",
  industry: "restaurants",
  address: "12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
  city: "Bengaluru",
  phone: "+91 80 4123 7788",
  email: "ciao@trattorianonna.in",
  hours: [["Lunch, Tue – Sun", "12 noon – 3:30 pm"], ["Dinner, Tue – Sun", "7 pm – 11 pm"], ["Monday", "Closed"]],
  updated: "1 December 2026",
  deposit: "Tables need no advance. Long-table bookings for 12 or more take an advance of ₹1,000 per guest, adjusted against the bill.",
};

export const links = [
  { label: "Menu & dining", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  it: string;
  photo: PhotoData;
  line: string;
  lead: string;
  note: string;
  facts: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "la-cucina",
    name: "Lunch & dinner",
    it: "La cucina",
    photo: p.gallery[0],
    line: "Lasagne, trofie, tagliatelle al ragù and 48-hour Margherita.",
    lead: "Cucina di casa, cooked from Nonna Lucia's notebook: seven-layer lasagne, trofie with basil from our terrace, tagliatelle with a six-hour ragù, and pizza on a 48-hour dough. Bronze-die pasta, Italian 00 flour, local eggs.",
    note: "the ragù never takes less than six hours",
    facts: [["Lunch", "12 noon – 3:30 pm"], ["Dinner", "7 pm – 11 pm"], ["Pasta", "Made the same morning"], ["Second helping of pasta", "Free"]],
    faq: [
      ["Do you have vegetarian dishes?", "Yes, trofie al pesto, the Margherita, ravioli di zucca and most antipasti."],
      ["Is seconds really free?", "It's rule three in Nonna's notebook. Ask for seconds of any pasta."],
    ],
  },
  {
    slug: "oggi",
    name: "Today's specials",
    it: "Oggi",
    photo: p.s.chef,
    line: "Written fresh every morning by Marco, until they run out.",
    lead: "Every morning Marco writes the day's specials on the board by the door, from whatever came in that morning: osso buco with saffron risotto, ravioli di zucca with sage brown butter, and a tray of Nonna's tiramisù that usually goes by evening.",
    note: "only twenty tiramisù a day!",
    facts: [["Written", "Every morning"], ["By", "Marco"], ["Tiramisù", "Limited each day"], ["Osso buco", "₹1,250"]],
    faq: [
      ["Can I reserve a special?", "Call before noon and we'll put one aside for your table."],
      ["Where can I see today's board?", "By the door, or ask us on the phone."],
    ],
  },
  {
    slug: "pranzo-della-domenica",
    name: "Sunday family lunch",
    it: "Ogni domenica",
    photo: p.cta,
    line: "Long tables, sharing platters, no menus. Four courses, ₹1,450.",
    lead: "Long tables, sharing platters and no menus. Four courses, served the way Nonna did: antipasti for the table, lasagne from the big copper tray, slow-roast chicken with rosemary potatoes, and tiramisù with a pot of moka coffee.",
    note: "children under 10 eat free",
    facts: [["Price", "₹1,450 per person"], ["Children", "Under 10 eat free"], ["Courses", "Four"], ["When", "Sundays, from noon"]],
    faq: [
      ["Is there a vegetarian version?", "Yes. Tell us when you book and the secondi becomes melanzane alla parmigiana."],
      ["Can we book a whole table?", "Yes, for 12 or more, with an advance of ₹1,000 per guest."],
    ],
  },
  {
    slug: "la-pasta",
    name: "Fresh pasta to take home",
    it: "La pasta",
    photo: p.tall,
    line: "Rolled every morning at 9. Watch through the window, take some home.",
    lead: "Fresh pasta is rolled every morning at 9, in the window on 12th Main. Come and watch, then take some home: tagliatelle, pappardelle and filled ravioli by the half-kilo, with a tub of ragù or pesto and Nonna's instructions on the label.",
    note: "three minutes in salted water, no more!",
    facts: [["Rolled", "Every morning at 9"], ["Tagliatelle", "₹420 per 500 g"], ["Ravioli", "₹560 per 500 g"], ["Keeps", "2 days, chilled"]],
    faq: [
      ["Can I order fresh pasta ahead?", "Yes, by 6 pm the day before, for collection after 11 am."],
      ["Can I freeze it?", "The tagliatelle freezes well for a month; cook it from frozen."],
    ],
  },
  {
    slug: "tavolata",
    name: "Long tables for celebrations",
    it: "La tavolata",
    photo: p.about,
    line: "One long table for 12 to 30: birthdays, anniversaries, big families.",
    lead: "Push the tables together. For birthdays, anniversaries and big family dinners, we set one long table for 12 to 30 guests and serve the Sunday-lunch way, platters to share, on any day we're open.",
    note: "nobody leaves hungry",
    facts: [["Guests", "12 – 30"], ["Menu", "From ₹1,450 per guest"], ["Advance", "₹1,000 per guest"], ["Cake", "Bring your own, no charge"]],
    faq: [
      ["How far ahead should we book?", "Two weeks for weekends; a few days for weekdays."],
      ["Can you make a birthday tiramisù?", "Yes, a whole tray, with candles, if you tell us when you book."],
    ],
  },
];

export const menu: [string, string, string][] = [
  ["Lasagne della domenica", "Seven layers, slow ragù, béchamel", "₹720"],
  ["Trofie al pesto", "Basil from our terrace, pine nuts, pecorino", "₹590"],
  ["Tagliatelle al ragù", "Hand-cut egg pasta, beef & pork, 6 hours", "₹650"],
  ["Pizza Margherita", "48-hour dough, fior di latte, basil", "₹540"],
];

export const rules = [
  "The pasta is made today, or it isn't served.",
  "The ragù never takes less than six hours.",
  "Nobody leaves hungry. Ask for seconds, it's free.",
];

export const sunday: [string, string][] = [
  ["Antipasti", "Bruschetta, burrata and marinated vegetables for the table"],
  ["Primi", "Nonna's lasagne, baked in the big copper tray"],
  ["Secondi", "Slow-roast chicken with rosemary potatoes"],
  ["Dolci", "Tiramisù and a pot of moka coffee"],
];

export const faq: Record<string, [string, string][]> = {
  "Booking": [
    ["Do I need to book?", "For dinner and Sunday lunch, yes. Weekday lunch is usually fine without."],
    ["How long do you hold a table?", "15 minutes past your booking; ring us if you're running late."],
    ["Are you open on Mondays?", "No, we are closed on Mondays."],
  ],
  "Food & allergies": [
    ["Can you cook for allergies?", "Tell us when you book and when you order. Our kitchen uses gluten, dairy, eggs and nuts every day, so we can't promise a dish is free of traces."],
    ["Do you have gluten-free pasta?", "We have gluten-free penne, cooked in fresh water, but it's made in a kitchen full of flour."],
    ["Is there a service charge?", "No. Tips are welcome and shared with the whole kitchen."],
  ],
};

/* The full menu: section, then [dish, description, price, veg]. */
export const fullMenu: [string, [string, string, string, boolean][]][] = [
  ["Antipasti", [
    ["Bruschetta al pomodoro", "Grilled sourdough, tomato, garlic, basil", "₹320", true],
    ["Burrata", "With roasted cherry tomatoes and olive oil", "₹540", true],
    ["Arancini", "Fried risotto balls, mozzarella centre (3 pcs)", "₹380", true],
    ["Calamari fritti", "Lemon, aioli", "₹520", false],
  ]],
  ["Pasta", [
    ["Tagliatelle al ragù", "Hand-cut egg pasta, beef and pork ragù cooked 6 hours", "₹650", false],
    ["Lasagne della domenica", "Seven layers, slow ragù, béchamel", "₹720", false],
    ["Trofie al pesto", "Basil from our terrace, pine nuts, pecorino", "₹590", true],
    ["Ravioli di zucca", "Pumpkin ravioli, sage brown butter", "₹620", true],
  ]],
  ["Pizza", [
    ["Margherita", "48-hour dough, fior di latte, basil", "₹540", true],
    ["Diavola", "Spicy salami, chilli oil, mozzarella", "₹690", false],
    ["Quattro formaggi", "Mozzarella, gorgonzola, parmesan, provolone", "₹660", true],
  ]],
  ["Dolci", [
    ["Tiramisù", "Nonna's recipe, made every morning", "₹380", true],
    ["Panna cotta", "Vanilla, seasonal fruit", "₹340", true],
    ["Affogato", "Vanilla gelato, hot espresso", "₹260", true],
  ]],
];

export const reviews: [string, string][] = [
  ["The tagliatelle tasted like it was made an hour ago, because it was. Staff remembered us from our last visit.", "Priya S., Indiranagar"],
  ["We came for Sunday lunch with three kids and both grandparents. Nobody left hungry, and the kids ate free.", "Arjun & family"],
  ["Small, a bit noisy on weekends, and worth it. Book ahead for dinner.", "Meera K."],
];
