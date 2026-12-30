import type { CategorySlug, TemplateMeta } from "@/types/template";
import { categoryBySlug } from "./categories";

type Row = [
  business: string,
  style: string,
  description: string,
  tags: string[],
  palette: [string, string, string],
  fonts: string,
];

const pad = (n: number) => String(n).padStart(2, "0");

const rows: Record<CategorySlug, Row[]> = {
  "beauty-salons": [
    ["Maison Velour", "Classic Salon", "A hair and beauty salon page with a photo hero, priced services with durations, the team by name, reviews and a booking form.", ["Elegant", "Light", "Photo-led"], ["#fffdf9", "#8a6a43", "#2e2722"], "Cormorant Garamond · DM Sans"],
    ["Bloom & Bare", "Natural Studio", "A natural hair and skin studio with a photo collage hero, service cards and add-on prices, ingredient promises and WhatsApp booking.", ["Organic", "Warm", "Light"], ["#fbf7f2", "#a85a3c", "#2a211c"], "Marcellus · Mulish"],
    ["Studio Kesh", "Modern Cutting Studio", "A cutting and colour studio with a full-photo hero, a fixed price list in three columns, senior stylists and a dark header.", ["Modern", "Minimal", "Price list"], ["#f7f6f2", "#d9a520", "#141414"], "Figtree"],
    ["Aurelia Bridal Atelier", "Bridal Makeup", "A bridal makeup studio with wedding packages and prices, a four-step process, the artists and a wedding-date enquiry form.", ["Bridal", "Elegant", "Packages"], ["#fdfaf5", "#8f6a2e", "#241c16"], "Bodoni Moda · Work Sans"],
    ["Glow Theory", "Late-night Beauty Bar", "A friendly hair, skin and nails salon with a full menu, combo deals, student pricing and a late-opening message.", ["Young", "Friendly", "Colourful"], ["#ffffff", "#6b46d6", "#1c1830"], "Hanken Grotesk"],
    ["The Barber Guild", "Family Barbershop", "A barbershop with a price board, three generations of barbers, walk-in information and simple chair booking.", ["Men", "Classic", "Dark header"], ["#f6f5f2", "#c62f2f", "#16202e"], "Montserrat"],
    ["Lumière Skin & Spa", "Skin Clinic", "A dermatologist-led skin clinic with treatments, downtime and prices in a table, a first-visit guide and the doctors.", ["Clinical", "Calm", "Light"], ["#ffffff", "#3d6680", "#17212b"], "Cormorant Garamond · Figtree"],
    ["Nail Society", "Nail Studio", "A nail studio with sets and prices, hygiene promises, monthly Nail Club plans and WhatsApp booking.", ["Bright", "Friendly", "Light"], ["#fffaf5", "#e0573a", "#22191a"], "Fraunces · Manrope"],
    ["Ojas Ayurvedic Spa", "Ayurveda Spa", "An Ayurvedic spa with therapies and prices, residential retreats, the resident vaidya and consultation booking.", ["Wellness", "Earthy", "Calm"], ["#fbf8f0", "#24513a", "#1f241e"], "Marcellus · Work Sans"],
    ["Halo Hair Lab", "Colour Specialist", "A hair colour salon with services and prices, how a colour appointment works, colourists and a free consultation form.", ["Modern", "Colour", "Dark header"], ["#faf8f7", "#6d2c5a", "#1e1a1d"], "Tenor Sans · Hanken Grotesk"],
  ],
  "plumbers-electricians": [
    ["FlowRight Plumbing", "Emergency Plumber", "A 24-hour plumber page with a full-photo hero, call-out charges up front, priced services, a four-step visit and areas covered.", ["Emergency", "Bold", "Photo-led"], ["#f7f6f4", "#e4572e", "#1f2328"], "Archivo Black · Archivo"],
    ["Volt & Wire Electricals", "Electrical Contractor", "An electrical contractor page with priced services, a four-stage project process, recent jobs and a site-survey form.", ["Professional", "Light", "B2B"], ["#ffffff", "#0f766e", "#16211f"], "Red Hat Display"],
    ["Sharma & Sons Plumbing", "Family Plumber", "A family plumbing shop with a rate card, four plain promises, the story since 1979, colonies covered and booking.", ["Family", "Local", "Light"], ["#ffffff", "#1e4fa8", "#1b2333"], "Young Serif · Nunito"],
    ["Spark Electric Co.", "Licensed Electrician", "A licensed electrician page in black and yellow with prices, safe-working steps, the tests you receive and the team.", ["Bold", "Dark header", "Trust"], ["#fafaf7", "#f5c518", "#141414"], "Bebas Neue · Rubik"],
    ["AquaFix Pro", "Leak & Water Care", "A leak detection and water care page with priced services, three yearly care plans, promises and a booking form.", ["Clean", "Blue", "Plans"], ["#f6f9ff", "#1d4ed8", "#13203a"], "Outfit"],
    ["Circuit House", "Home Automation", "A home automation page with priced services, three packages, a four-step process and a home-visit form.", ["Smart Home", "Warm", "Packages"], ["#faf8f5", "#d97706", "#1c1b19"], "Hanken Grotesk"],
    ["PipeLine Masters", "MEP Contractor", "A corporate MEP contractor page with capabilities, a recent projects list, sectors, safety figures and a proposal form.", ["Corporate", "B2B", "Industrial"], ["#f5f6f7", "#c2410c", "#1e2327"], "Rajdhani · IBM Plex Sans"],
    ["BrightSpark Solar", "Rooftop Solar", "A rooftop solar page with system types, a plain cost, savings and subsidy list, a 30-day timeline and a free survey form.", ["Solar", "Blue", "Pricing"], ["#ffffff", "#0369a1", "#0f1f2e"], "Sora · Manrope"],
    ["DrainPro Rapid Response", "Drain Unblocking", "A 24-hour drain service with a fixed price list, arrival times by area, services, recent jobs and a dispatch form.", ["Emergency", "Red", "Pricing"], ["#ffffff", "#d62828", "#1d1d1f"], "Rubik"],
    ["Ohm & Co.", "Heritage Electrician", "A small studio site for heritage rewiring and handmade lighting, with starting prices, materials, process and a letter form.", ["Craft", "Editorial", "Calm"], ["#f6f3ee", "#155e63", "#1f2423"], "Newsreader · Hanken Grotesk"],
  ],
  "car-workshops": [
    ["Torque Garage", "Workshop Classic", "An independent workshop page with a full-photo hero, labour prices up front, a four-step visit, the team and a booking form.", ["Workshop", "Practical", "Photo-led"], ["#f6f5f2", "#f2a900", "#1c1d20"], "Oswald · Manrope"],
    ["Precision Motorworks", "Specialist Service", "A German-car specialist page with starting prices, makes serviced, the founder's story and an appointment form.", ["Premium", "Light", "Specialist"], ["#f5f4f1", "#b38b4d", "#16181b"], "Space Grotesk · Manrope"],
    ["Shine Lab Detailing", "Detailing Studio", "A detailing studio page with priced packages, a wax-sealant-ceramic comparison, aftercare FAQs and WhatsApp booking.", ["Detailing", "Clean", "Light"], ["#ffffff", "#2b59ff", "#0b0e14"], "Outfit"],
    ["Pit Stop Express", "Quick Service", "A quick-service page with a fixed-price menu, three branches with directions and a bay booking form.", ["Fast", "Retail", "Bold"], ["#ffffff", "#d62828", "#141414"], "Kanit · Rubik"],
    ["Heritage Restorations", "Classic Restoration", "A classic-car restoration page with typical timescales, recent cars, how billing works and an enquiry form.", ["Heritage", "Serif", "Warm"], ["#fbf8f2", "#7a1f2b", "#221c18"], "Playfair Display · Lora"],
    ["EV Care Hub", "EV Service Centre", "An electric-car workshop page with priced services, the battery health check, annual plans and a booking form.", ["EV", "Clean", "Modern"], ["#ffffff", "#0a64d8", "#0e1726"], "Bricolage Grotesque · Manrope"],
    ["Highway Tyres & Alignment", "Tyre Chain", "A tyre chain page with service prices, current offers, six branches and a tyre reservation form.", ["Retail", "Bold", "Multi-branch"], ["#ffffff", "#ef7d00", "#161616"], "Anton · IBM Plex Sans"],
    ["Kolor Kustoms", "Paint & Wrap Shop", "A custom paint shop page with starting prices, recent work, the quote process and a quote form.", ["Creative", "Colourful", "Portfolio"], ["#ffffff", "#6d28d9", "#17131f"], "Abril Fatface · Outfit"],
    ["FleetCare Workshop", "Fleet Maintenance", "A B2B fleet maintenance page with services, written service levels, contract plans and a fleet-audit form.", ["B2B", "Commercial", "Light"], ["#ffffff", "#0f766e", "#111c24"], "IBM Plex Sans"],
    ["Gearhead Collective", "DIY Garage", "A community garage page with bay and tool-library prices, membership plans, events and a bay booking form.", ["Community", "Bold", "Membership"], ["#ffffff", "#d7261e", "#151515"], "Archivo Black · Manrope"],
  ],
  "gyms-fitness": [
    ["IRONCLAD", "Strength Gym", "A strength gym page with a photo hero, membership prices up front, the coaching team, opening hours and a free-session form.", ["Strength", "Practical", "Photo-led"], ["#ffffff", "#f2a900", "#1b1b1b"], "Barlow Condensed · DM Sans"],
    ["Flow Yoga Loft", "Yoga Studio", "A yoga studio page with a weekly timetable, class passes, teachers, first-class tips and a trial booking form.", ["Yoga", "Calm", "Light"], ["#fbf8f5", "#a85b6e", "#2b2326"], "Fraunces · Manrope"],
    ["Pulse HIIT Studio", "HIIT Studio", "A HIIT studio page with class formats, a simple timetable, class packs, coaches and a free-class form.", ["HIIT", "Energetic", "Photo-led"], ["#ffffff", "#f2600c", "#17181b"], "Bebas Neue · Outfit"],
    ["Peak Performance Lab", "Performance Testing", "A sports-testing lab page with priced tests, packages, how to prepare, the scientists and a booking form.", ["Science", "Clean", "Light"], ["#ffffff", "#0f766e", "#0f1f1d"], "Sora"],
    ["Knockout Boxing Club", "Boxing Gym", "A boxing gym page with beginner and fitness classes, monthly prices, gym rules, coaches and a free-class form.", ["Boxing", "Practical", "Dark header"], ["#ffffff", "#d4a017", "#161616"], "Oswald · Archivo"],
    ["Core Pilates Studio", "Pilates Studio", "A small Pilates studio page with reformer and mat classes, class packs, a first-visit guide and a trial form.", ["Pilates", "Soft", "Light"], ["#fbfaf7", "#5f8473", "#22302a"], "Cormorant Garamond · Figtree"],
    ["Ascend Box", "Functional Fitness", "A functional-fitness gym page with a three-step start, class times, memberships, coaches and a free-intro form.", ["Community", "Practical", "Photo-led"], ["#ffffff", "#d9481f", "#1b1d21"], "Archivo"],
    ["Velocity Spin", "Cycling Studio", "An indoor cycling page with ride types, a Friday theme night, ride packs, instructors and a free-ride form.", ["Cycling", "Music", "Dark header"], ["#ffffff", "#a3e635", "#141414"], "Syne · Manrope"],
    ["Coach Arjun Rao", "Personal Trainer", "A personal trainer page with how coaching works, two monthly plans, the coach's story and an application form.", ["Personal", "Coach", "Light"], ["#ffffff", "#1d4ed8", "#0f172a"], "Prata · Plus Jakarta Sans"],
    ["Summit Fitness Club", "Members' Club", "A members' club page with facilities, annual membership, the team and a visit-by-appointment form.", ["Luxury", "Club", "Light"], ["#fbf9f5", "#a37b3c", "#171513"], "Prata · Manrope"],
  ],
  boutiques: [
    ["Noor Couture", "Couture Atelier", "A couture atelier page with starting prices, timelines, how an order works, the founder and a consultation form.", ["Bridal", "Couture", "Light"], ["#ffffff", "#1c1917", "#1c1917"], "Playfair Display · Manrope"],
    ["Saanjh Ethnic", "Family Sari Shop", "A family sari and lehenga shop page with marked prices, a tailoring-room price list, its story and a viewing form.", ["Ethnic", "Heritage", "Photo-led"], ["#fffbf3", "#b45309", "#2b1d14"], "Cinzel · Lora"],
    ["Thread & Theory", "Streetwear Label", "A streetwear label page with the current drop and prices, how drops work, a size guide, the store and an alerts form.", ["Streetwear", "Drops", "Dark header"], ["#ffffff", "#2447f5", "#111111"], "Archivo Black · Space Grotesk"],
    ["Vivaah Bridal House", "Bridal House", "A bridal couture page with starting prices, a month-by-month timeline, the stylists and an appointment form.", ["Bridal", "Elegant", "Light"], ["#fffdf8", "#8a6a2f", "#2b2118"], "Prata · Nunito"],
    ["Linen Loom", "Slow Fashion Label", "A handloom linen label page with priced pieces, free mending and take-back, where to visit and a contact form.", ["Sustainable", "Calm", "Photo-led"], ["#fdfcf8", "#556b2f", "#24261f"], "Lora · Instrument Sans"],
    ["Monochrome Men", "Menswear Tailor", "A made-to-measure tailor page with prices, the four-step process, office and home visits, the tailors and a fitting form.", ["Menswear", "Tailoring", "Dark header"], ["#ffffff", "#22365a", "#16181d"], "Gloock · Montserrat"],
    ["Kala Accessories", "Jewellery Salon", "A jewellery salon page with priced pieces, purity promises, care advice, the founder and a private-viewing form.", ["Jewellery", "Fine", "Light"], ["#ffffff", "#7a2638", "#1f1a1a"], "Bodoni Moda · Josefin Sans"],
    ["Petite Pastel", "Kids' Clothing", "A children's clothing page with shop-by-age, gift boxes with prices, a size-by-height guide and a visit form.", ["Kids", "Friendly", "Light"], ["#ffffff", "#0f7f82", "#263238"], "Fredoka · Nunito"],
    ["Atelier Rue", "Clothing Boutique", "A clothing boutique page with priced essentials, seasonal collections, free private styling and alterations.", ["Classic", "Minimal", "Light"], ["#ffffff", "#2f5d3a", "#1d2420"], "Abril Fatface · Poppins"],
    ["Rang Mahal Textiles", "Fabric Shop", "A handloom fabric shop page with per-metre prices, trade discounts, swatch books, custom colours and a quote form.", ["Textiles", "Trade", "Dark header"], ["#ffffff", "#1f3b6e", "#1a1d24"], "Newsreader · Plus Jakarta Sans"],
  ],
  restaurants: [
    ["Ember & Oak", "Wood-fire Restaurant", "A wood-fire restaurant page with tonight's menu and prices, the counter and bar, private dining, the chef and table booking.", ["Fine dining", "Practical", "Dark header"], ["#ffffff", "#7a4b2a", "#1f1a16"], "Fraunces · Figtree"],
    ["Masala Darbar", "Family Mughlai", "A Mughlai restaurant page with menu favourites and prices, the Sunday thali, private room, catering and reservations.", ["Indian", "Heritage", "Photo-led"], ["#fffdf9", "#1f5f4a", "#1d1a16"], "Playfair Display · Mulish"],
    ["Trattoria Nonna", "Neighbourhood Italian", "A neighbourhood trattoria page with a priced menu, veg and non-veg marks, Sunday lunch, opening hours and table booking.", ["Italian", "Warm", "Light"], ["#fbf8f1", "#4a5a2b", "#2b2a1f"], "Young Serif · Work Sans"],
    ["Kōji Ramen Bar", "Ramen Counter", "A ramen counter page with the four bowls and toppings with prices, late nights, booking the counter and stool booking.", ["Japanese", "Casual", "Dark header"], ["#ffffff", "#2b3a67", "#16171b"], "Anton · DM Sans"],
    ["Brew Theory Coffee", "Café & Roastery", "A café page with brew-bar prices, this month's beans, a coffee subscription, workshops and a booking form.", ["Café", "Calm", "Photo-led"], ["#ffffff", "#2a6f6a", "#1e2422"], "Young Serif · Work Sans"],
    ["Green Bowl Kitchen", "Healthy Delivery", "A healthy bowls page with calories and prices, weekly meal plans, office packs, delivery areas and an order form.", ["Healthy", "Delivery", "Light"], ["#ffffff", "#c2410c", "#1f2421"], "Bricolage Grotesque · DM Sans"],
    ["The Saffron Table", "Tasting Menu", "A tasting-menu page with the six courses, prices and pairings, how booking works, gift seats and a seat-request form.", ["Fine dining", "Ticketed", "Dark header"], ["#fffdfa", "#6d2335", "#1e1a1c"], "Cormorant Garamond · Josefin Sans"],
    ["Coastal Catch", "Beach Seafood", "A seafood restaurant page with today's catch and prices, cooking styles, the sunset deck, the bar and table booking.", ["Seafood", "Beach", "Photo-led"], ["#ffffff", "#0e6f8a", "#14232b"], "DM Serif Display · Rubik"],
    ["Smoke Street BBQ", "Food Truck", "A food-truck page with the weekly route, combo prices, house sauces, catering, office orders and a pre-order form.", ["Street food", "BBQ", "Dark header"], ["#ffffff", "#e8a500", "#141414"], "Space Grotesk"],
    ["Patisserie Lune", "French Bakery", "A patisserie page with celebration cakes and prices, the counter, gift boxes, afternoon tea, classes and a cake order form.", ["Bakery", "Soft", "Light"], ["#ffffff", "#5d7a37", "#23241f"], "Italiana · Figtree"],
  ],
  "car-rentals": [
    ["DriveLux", "Luxury Rentals", "A luxury car rental page with the fleet and day rates, what's included, membership tiers and a reservation form.", ["Luxury", "Delivery", "Dark header"], ["#ffffff", "#1f2a44", "#16181d"], "Prata · Manrope"],
    ["RoadTrip Rentals", "Road-trip Self-drive", "A road-trip rental page with ready-made routes, car prices, add-ons, simple rules and a trip-planning form.", ["Travel", "Self-drive", "Routes"], ["#ffffff", "#0f5c6e", "#152227"], "Bebas Neue · Outfit"],
    ["CityHop", "App Car Hire", "An app-based car hire page with how it works, hourly and daily prices, cities and hubs, and a get-the-app form.", ["App", "Hourly", "Clean"], ["#ffffff", "#0b8f6a", "#13211c"], "Urbanist"],
    ["Elite Chauffeurs", "Chauffeur Service", "A chauffeur service page with services, indicative rates, the fleet, the chauffeurs and a concierge request form.", ["Chauffeur", "Corporate", "Dark header"], ["#ffffff", "#1c2b3a", "#1a1d21"], "Lora · Montserrat"],
    ["AirportGo", "Airport Transfers", "An airport cab page with fixed fares, how pickup works, finding your driver, free waiting and a pickup form.", ["Airport", "Fixed fares", "Yellow"], ["#ffffff", "#ffd000", "#111111"], "Rubik"],
    ["SUV Trails", "4×4 Outfitter", "A 4×4 rental page with rig specs and day rates, graded mountain routes, trail prep and a booking form.", ["Off-road", "Outdoor", "Practical"], ["#ffffff", "#b5541c", "#1f1d1a"], "Teko · Rubik"],
    ["GreenMile EV Rentals", "EV Rentals", "An electric car rental page with range and prices, charging made simple, first-time tips, hubs and a reservation form.", ["EV", "Eco", "Clean"], ["#ffffff", "#0e7490", "#0f1f26"], "Outfit · Plus Jakarta Sans"],
    ["Royal Wedding Cars", "Wedding Cars", "A vintage wedding car page with the collection, ceremony packages and prices, the wedding day by car and a date check.", ["Wedding", "Vintage", "Elegant"], ["#ffffff", "#a07c3a", "#231f1b"], "Cormorant Garamond · Montserrat"],
    ["FleetLease Corporate", "Corporate Leasing", "A corporate leasing page with solutions, indicative monthly pricing, written service levels and a proposal form.", ["Corporate", "B2B", "Data"], ["#ffffff", "#0f766e", "#10201f"], "Plus Jakarta Sans"],
    ["Velocity Supercars", "Supercar Rentals", "A supercar rental page with the garage and day rates, driving experiences, track days and driver requirements.", ["Supercar", "Experiences", "Dark header"], ["#ffffff", "#e6ff00", "#0d0d0d"], "Unbounded · Manrope"],
  ],
  clinics: [
    ["CarePoint Family Clinic", "Family Clinic", "A family clinic page with services, fees and timings, the visit step by step, doctors and an appointment form.", ["Family", "Practical", "Friendly"], ["#ffffff", "#d9573b", "#1d2a2a"], "Fraunces · Nunito"],
    ["PathLab Diagnostics", "Diagnostics Lab", "A diagnostics page with test and package prices, home collection, the sample journey and preparation FAQ.", ["Diagnostics", "Prices", "Clean"], ["#ffffff", "#0f766e", "#0f1f1e"], "Manrope"],
    ["SmileCraft Dental", "Dental Studio", "A dental studio page with treatments, an honest price list, technology, smile stories and a consultation form.", ["Dental", "Prices", "Bright"], ["#ffffff", "#2563eb", "#111827"], "Outfit"],
    ["Heartline Cardiology", "Specialist Practice", "A cardiology practice page with procedures, fees, warning signs, the doctor's training and a consultation request.", ["Specialist", "Trust", "Dark header"], ["#ffffff", "#12264d", "#141a26"], "Libre Baskerville · Manrope"],
    ["Little Sprouts Pediatrics", "Children's Clinic", "A children's clinic page with care, fees, the first-year vaccine chart, doctors and a booking form.", ["Pediatric", "Friendly", "Warm"], ["#ffffff", "#e8590c", "#2a2433"], "Nunito"],
    ["Clarity Eye Centre", "Eye Centre", "An eye centre page with treatments, fees, a LASIK candidate check, the team and an appointment form.", ["Eye Care", "Clean", "Practical"], ["#ffffff", "#0e7490", "#0f1d24"], "Red Hat Display"],
    ["Derma Studio", "Dermatology", "A dermatology page with concerns, per-session prices, a basic routine, dermatologists and a consultation form.", ["Dermatology", "Calm", "Honest"], ["#ffffff", "#5b6b4e", "#22241f"], "Newsreader · DM Sans"],
    ["OrthoMove Physio", "Sports Physio", "A sports physio page with injuries, session rates, the rehab method, physios and an assessment form.", ["Physio", "Sport", "Dark header"], ["#ffffff", "#c8f560", "#121212"], "Barlow Condensed · Archivo"],
    ["Sanjeevani Multispeciality", "Hospital", "A hospital page with departments, patient and visitor information, facilities, doctors and OPD booking.", ["Hospital", "Departments", "Clear"], ["#ffffff", "#0f7a55", "#0f1f1a"], "IBM Plex Sans"],
    ["MindSpace Therapy", "Therapy Practice", "A therapy practice page with ways to work together, fees, what we help with and a gentle contact form.", ["Therapy", "Calm", "Gentle"], ["#ffffff", "#7c6ba8", "#2a2433"], "Fraunces · DM Sans"],
  ],
  "home-services": [
    ["SparkleClean", "Home Cleaning", "A home cleaning page with cleans, room-based prices and add-ons, why customers stay, reviews and a booking form.", ["Cleaning", "Prices", "Fresh"], ["#ffffff", "#15803d", "#122017"], "Poppins"],
    ["PestShield", "Pest Control", "A pest control page with treatments, prices with warranties, the process, technicians and a free-inspection form.", ["Pest Control", "Warranty", "Bold"], ["#ffffff", "#c2410c", "#1a1410"], "Oswald · Work Sans"],
    ["CoolAir HVAC", "AC Service", "An AC service page with repair and cleaning prices, AMC plans, warning signs and a technician booking form.", ["HVAC", "Prices", "Clean"], ["#ffffff", "#0d9488", "#0e1f1e"], "Space Grotesk"],
    ["Verdant Landscapes", "Landscape Studio", "A landscape studio page with design fees, care plans, a native-first approach and an enquiry form.", ["Landscaping", "Studio", "Natural"], ["#ffffff", "#9a4f2c", "#24201b"], "Fraunces · Instrument Sans"],
    ["Studio Nest Interiors", "Interior Studio", "An interior studio page with packages and prices, the workshop, recent projects and a consultation form.", ["Interiors", "Packages", "Warm"], ["#ffffff", "#4d5b3a", "#22231e"], "Gloock · Hanken Grotesk"],
    ["BuildRight Renovations", "Renovation Contractor", "A renovation contractor page with starting prices, payment milestones, the timeline and a site-visit form.", ["Renovation", "Fixed Price", "Bold"], ["#ffffff", "#facc15", "#171717"], "Archivo Black · Work Sans"],
    ["Handy Hero", "Handyman", "A handyman page with a fixed price list, popular jobs, the guarantee, handymen and a booking form.", ["Handyman", "Price List", "Friendly"], ["#ffffff", "#ea580c", "#1f1a17"], "Plus Jakarta Sans"],
    ["OfficePro Facility Services", "Facility Management", "A facility management page with services, sectors, compliance, client feedback and a site-audit form.", ["Commercial", "Facility", "Corporate"], ["#ffffff", "#1e3a8a", "#0f172a"], "Hanken Grotesk"],
    ["PaintPerfect", "House Painting", "A painting company page with per-sq-ft prices, finishes, the process and a colour-consult form.", ["Painting", "Prices", "Clean"], ["#ffffff", "#0369a1", "#0f1a24"], "Syne · Manrope"],
    ["TotalHome Care", "Maintenance Plans", "A home maintenance subscription page with plans, a comparison table, what's covered and a home-check form.", ["Maintenance", "Plans", "Simple"], ["#ffffff", "#d9542f", "#211a17"], "Manrope"],
  ],
  "b2b-industrial": [
    ["Apex Precision Engineering", "CNC Machining", "A precision machining page with capabilities, machine list, quality, customer feedback and an RFQ form.", ["Engineering", "Precision", "RFQ"], ["#ffffff", "#ea580c", "#14181c"], "IBM Plex Sans"],
    ["Bharat Steel Traders", "Steel Stockist", "A steel stockist page with products and sizes, how ordering works, delivery and a bulk-enquiry form.", ["Steel", "Trade", "Bold"], ["#ffffff", "#facc15", "#111111"], "Barlow Condensed · Rubik"],
    ["PackRight Packaging", "Packaging Maker", "A packaging page with box styles, minimum orders and lead times, board grades and a sample-kit form.", ["Packaging", "Lead Times", "Practical"], ["#ffffff", "#166534", "#16201a"], "Work Sans"],
    ["Nova Polymers", "Polymer Compounder", "A technical supplier page with grade families, a grade finder, custom grades and a datasheet form.", ["Polymers", "Technical", "Clean"], ["#ffffff", "#0f766e", "#0f1f1d"], "Sora"],
    ["Shree Textile Mills", "Textile Mill", "A textile mill page with fabrics and minimums, the fibre-to-roll process and a trade enquiry form.", ["Textiles", "Export", "Heritage"], ["#ffffff", "#7f1d1d", "#221a18"], "Cormorant Garamond · Manrope"],
    ["FreightLink Logistics", "Freight & Warehousing", "A logistics page with services, main lanes, industries, shipper feedback and a rate request form.", ["Logistics", "Lanes", "Corporate"], ["#ffffff", "#1d4ed8", "#0f172a"], "Archivo"],
    ["AgroPure Foods", "Agri Wholesale", "A grain wholesaler page with products and lots, quality checks, buyer feedback and a bulk-enquiry form.", ["Agri", "Food", "Wholesale"], ["#ffffff", "#a16207", "#221c12"], "Young Serif · Rubik"],
    ["Kinetic Automation", "Automation Integrator", "An automation page with solutions, recent projects, the plant data stack and an audit request form.", ["Automation", "Engineering", "Modern"], ["#ffffff", "#22d3ee", "#0a0f14"], "Unbounded · Manrope"],
    ["Metro Wholesale Supplies", "Catalog Wholesale", "A wholesale page with categories, a tier price list, how ordering works and an account form.", ["Wholesale", "Catalog", "Pricing"], ["#ffffff", "#1d4ed8", "#111827"], "Manrope"],
    ["Ironworks Fabrication", "Steel Fabricator", "A fabricator page with capabilities, shop facilities, the drawing-to-bolt-up process and a quote form.", ["Fabrication", "Steel", "Bold"], ["#ffffff", "#2563eb", "#121212"], "Bebas Neue · Work Sans"],
  ],
  "professional-services": [
    ["Mehta & Associates", "Law Firm", "A law firm page with practice areas, courts, counsel, a Bar Council disclaimer and a consultation form.", ["Legal", "Classic", "Partner-led"], ["#ffffff", "#1e3a5f", "#121a26"], "EB Garamond · Figtree"],
    ["Form Studio Architects", "Architecture Studio", "An architecture studio page with services, selected projects, process and a project brief form.", ["Architecture", "Minimal", "Projects"], ["#f4f1ec", "#a14d2a", "#1b1917"], "Syne · Manrope"],
    ["Ledger & Co.", "CA Firm", "A chartered accountancy page with services, fixed monthly plans, the CAs and a call booking form.", ["Accounting", "Plans", "Trust"], ["#ffffff", "#0f5e7a", "#132028"], "Fraunces · Rubik"],
    ["Northstar Consulting", "Consultancy", "A consulting page with capabilities, recent work, a 12-week engagement plan and a conversation form.", ["Consulting", "Corporate", "Process"], ["#ffffff", "#3730a3", "#111827"], "Plus Jakarta Sans"],
    ["Frame & Light", "Photo Studio", "A photography studio page with services, rates, the daylight studio and a shoot enquiry form.", ["Photography", "Rates", "Studio"], ["#f5f0e8", "#9a3412", "#1c1917"], "Space Grotesk · Urbanist"],
    ["Verma Tax Advisory", "CA Practice", "A tax practice page with fixed fees, documents to bring, the CAs and an appointment form.", ["Tax", "Fees", "Calm"], ["#ffffff", "#0f766e", "#122524"], "Lora · Rubik"],
    ["Clarity Business Coaching", "Coach", "A founder coaching page with programmes and prices, who it's for, founder stories and a discovery-call form.", ["Coaching", "Personal", "Warm"], ["#f7f5ef", "#3f6212", "#1c1d17"], "Newsreader · Figtree"],
    ["Pixel & Pine", "Design Studio", "A design studio page with services, starting prices, a sprint process and a project form.", ["Agency", "Creative", "Prices"], ["#ffffff", "#1d4ed8", "#111111"], "Bricolage Grotesque · Space Grotesk"],
    ["Keystone Realty Advisors", "Property Advisor", "A private property advisory page with selected residences, services, partners and a viewing form.", ["Real Estate", "Premium", "Private"], ["#f6f3ee", "#1f3a33", "#16201d"], "Bodoni Moda · Manrope"],
    ["Insight HR Partners", "Recruitment", "A recruitment page with services for employers, open roles with salaries, candidate promises and a contact form.", ["HR", "Hiring", "Friendly"], ["#fffaf8", "#e5484d", "#24191c"], "Urbanist · Figtree"],
  ],
  "coaching-academies": [
    ["Apex IIT-JEE Academy", "JEE Coaching", "A JEE coaching page with courses, fees and batch timings, what students get and a scholarship test form.", ["Exam Prep", "Batches", "Practical"], ["#ffffff", "#9a3412", "#1c1410"], "Archivo · DM Sans"],
    ["CodeCraft Bootcamp", "Coding Bootcamp", "A coding bootcamp page with programmes, a week-by-week curriculum, mentors and an application form.", ["Coding", "Curriculum", "Clean"], ["#ffffff", "#6d28d9", "#14111c"], "JetBrains Mono · DM Sans"],
    ["Swara Music School", "Music School", "A music school page with instruments, monthly fees, recitals, the faculty and a free trial form.", ["Music", "Fees", "Warm"], ["#fbfaf7", "#1e3a8a", "#141a2b"], "Playfair Display · DM Sans"],
    ["Nritya Dance Academy", "Dance Academy", "A dance academy page with styles, monthly passes, a weekly timetable, levels and a free trial form.", ["Dance", "Timetable", "Lively"], ["#ffffff", "#e11d48", "#1a1216"], "Syne · Outfit"],
    ["Canvas Art Studio", "Art Studio", "An art studio page with classes, this month's workshops with prices, a kids' club and a booking form.", ["Art", "Workshops", "Friendly"], ["#fdfbf6", "#0f766e", "#16201f"], "Fraunces · Nunito"],
    ["Little Explorers", "Preschool", "A preschool page with programmes and fees, a day at the centre, safety, parent feedback and a visit form.", ["Kids", "Parents", "Safe"], ["#fffaf2", "#ea580c", "#1f1a17"], "Fredoka · Nunito"],
    ["Champions Sports Academy", "Sports Academy", "A sports academy page with programmes by age, monthly fees, coaches and a free trial form.", ["Sports", "Kids", "Fees"], ["#ffffff", "#1d4ed8", "#0f1626"], "Teko · DM Sans"],
    ["LinguaPro Institute", "Language Institute", "A language institute page with languages, fees per level, CEFR levels and an enrolment form.", ["Languages", "Levels", "Clean"], ["#ffffff", "#0e7490", "#12202a"], "Gloock · Red Hat Display"],
    ["Grandmaster Chess Club", "Chess Club", "A chess club page with programmes by rating, fees, tournaments, coaches and an assessment form.", ["Chess", "Classic", "Fees"], ["#f7f3ec", "#7c2d12", "#1c1410"], "Newsreader · Sora"],
    ["Elevate IELTS & Careers", "IELTS & Study Abroad", "An IELTS and study-abroad page with batches and fees, destinations, the steps to campus and a counselling form.", ["IELTS", "Study abroad", "Practical"], ["#ffffff", "#047857", "#0f1f1a"], "Bricolage Grotesque · Outfit"],
  ],
};

export const templates: TemplateMeta[] = (Object.keys(rows) as CategorySlug[]).flatMap((category) => {
  const prefix = categoryBySlug.get(category)!.prefix;
  return rows[category].map(([business, style, description, tags, palette, fonts], i) => ({
    slug: `${prefix}-${pad(i + 1)}`,
    category,
    number: i + 1,
    business,
    style,
    description,
    tags,
    palette,
    fonts,
  }));
});

export const templateBySlug = new Map(templates.map((t) => [t.slug, t]));

export function getTemplate(slug: string): TemplateMeta | undefined {
  return templateBySlug.get(slug);
}

export function getTemplatesByCategory(category: CategorySlug): TemplateMeta[] {
  return templates.filter((t) => t.category === category);
}

/** Previous / next template across the whole library (wraps around). */
export function getSiblings(slug: string) {
  const i = templates.findIndex((t) => t.slug === slug);
  const prev = templates[(i - 1 + templates.length) % templates.length];
  const next = templates[(i + 1) % templates.length];
  return { prev, next };
}
