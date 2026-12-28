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
    ["Maison Velour", "Editorial Noir", "A fashion-magazine hair house with oversized serif headlines, full-bleed portraiture and a black-tie colour story.", ["Luxury", "Editorial", "Dark"], ["#0e0d0c", "#c9a86a", "#f4efe6"], "Bodoni Moda · Manrope"],
    ["Bloom & Bare", "Soft Botanical", "Arched image masks, sage and blush tones and a floating pill navigation for a natural beauty studio.", ["Organic", "Soft", "Light"], ["#eef0e6", "#d79c8c", "#2f3a2c"], "Fraunces · DM Sans"],
    ["Studio Kesh", "Swiss Index", "A strict typographic grid with numbered service indexes and red signal accents for a modern cutting studio.", ["Minimal", "Grid", "Typographic"], ["#f6f5f2", "#e3321b", "#111111"], "Space Grotesk"],
    ["Aurelia Bridal Atelier", "Bridal Romance", "Overlapping portrait collages, champagne neutrals and script-like serifs for a bridal makeup atelier.", ["Bridal", "Romantic", "Elegant"], ["#f7efe7", "#b88a6a", "#3a2a22"], "Cormorant Garamond · Montserrat"],
    ["Glow Theory", "Gen-Z Pop", "Sticker cards, chunky type, lilac and acid-lime with a looping marquee for a playful beauty bar.", ["Playful", "Bold", "Colourful"], ["#e9e1ff", "#d4ff4f", "#1b1530"], "Unbounded · Outfit"],
    ["The Barber Guild", "Heritage Barbershop", "Oxblood and cream heritage poster typography with a price-board layout for a classic barbershop.", ["Heritage", "Men", "Vintage"], ["#efe6d6", "#7a1f1f", "#1d1714"], "Abril Fatface · Work Sans"],
    ["Lumière Skin & Spa", "Clinical Calm", "Glass navigation, misty blue gradients and a treatment-menu accordion for a skin clinic and spa.", ["Calm", "Clinical", "Glass"], ["#eaf1f5", "#6e94ad", "#18323f"], "Tenor Sans · Hanken Grotesk"],
    ["Nail Society", "Candy Gallery", "Peach and cobalt colour blocking with a masonry nail-art gallery and price chips.", ["Colourful", "Gallery", "Fun"], ["#ffe3d3", "#2747d8", "#1a1a1a"], "Syne · Figtree"],
    ["Ojas Ayurvedic Spa", "Earthen Ritual", "Terracotta and sand tones, a vertical sidebar navigation and ritual-led storytelling for an Ayurvedic spa.", ["Wellness", "Earthy", "Sidebar"], ["#efe4d4", "#b8583a", "#3b2a1f"], "Marcellus · Mulish"],
    ["Halo Hair Lab", "Dark Glass Luxe", "Copper on black with a full-screen menu overlay and cinematic stacked imagery for a colour lab.", ["Dark", "Cinematic", "Luxury"], ["#0b0b0c", "#d28a5c", "#f2ece4"], "Italiana · Inter Tight"],
  ],
  "plumbers-electricians": [
    ["FlowRight Plumbing", "Emergency Bold", "A 24/7 call bar, safety-yellow CTAs and a fast quote form for an emergency plumbing team.", ["Emergency", "Bold", "Conversion"], ["#0d1b2e", "#ffcc00", "#ffffff"], "Archivo Black · Archivo"],
    ["Volt & Wire Electricals", "Blueprint Tech", "A dark blueprint grid with electric-cyan lines and spec-sheet service cards for licensed electricians.", ["Technical", "Dark", "Grid"], ["#071425", "#38e1ff", "#d8ecff"], "Chakra Petch · IBM Plex Sans"],
    ["Sharma & Sons Plumbing", "Family Trust", "Warm cream, teal and a friendly serif for a three-generation family plumbing business.", ["Family", "Warm", "Local"], ["#f8f1e4", "#0f766e", "#1f2a2a"], "Young Serif · Nunito"],
    ["Spark Electric Co.", "High-Voltage Mono", "Black and yellow hazard stripes, condensed type and a tick-list of certifications.", ["Bold", "Industrial", "Contrast"], ["#0a0a0a", "#ffe600", "#ffffff"], "Bebas Neue · Inter Tight"],
    ["AquaFix Pro", "Clean Water", "Fresh aqua gradients, glass cards and a leak-check booking widget for a residential plumbing brand.", ["Fresh", "Glass", "Modern"], ["#effaff", "#00a6d6", "#06344a"], "Sora"],
    ["Circuit House", "Smart Home", "Product-style storytelling for smart-home automation, EV chargers and lighting upgrades.", ["Smart Home", "Product", "Clean"], ["#f5f4f0", "#4338ca", "#16153a"], "Red Hat Display"],
    ["PipeLine Masters", "Corporate Utility", "Slate and orange corporate layout with sector tabs and a multi-column footer for commercial plumbing.", ["Commercial", "Corporate", "B2B"], ["#1e2833", "#ff7a1a", "#f2f4f6"], "Manrope"],
    ["BrightSpark Solar", "Solar Energy", "Sun-orange and forest tones with a savings calculator for a solar and electrical installer.", ["Solar", "Eco", "Calculator"], ["#fff6e8", "#ff8a00", "#173b2b"], "Outfit"],
    ["DrainPro Rapid Response", "Service Ticket", "A dispatch-ticket aesthetic with live ETA chips and a booking-first hero.", ["Emergency", "Booking", "Red"], ["#ffffff", "#e11d2e", "#141414"], "Rajdhani · Rubik"],
    ["Ohm & Co.", "Craftsman Editorial", "An editorial, magazine-style electrician brand with copper accents and long-form craft stories.", ["Editorial", "Premium", "Craft"], ["#f3efe9", "#b4652d", "#1c1a17"], "Newsreader · Hanken Grotesk"],
  ],
  "car-workshops": [
    ["Torque Garage", "Industrial Grit", "Black steel, orange sparks and condensed headlines for an independent repair workshop.", ["Industrial", "Dark", "Bold"], ["#0f0f10", "#ff6a13", "#f3f3f3"], "Anton · Barlow Condensed"],
    ["Precision Motorworks", "Performance Luxury", "Graphite and racing red with wide-tracked type for a German performance specialist.", ["Luxury", "Performance", "Dark"], ["#16171a", "#d7262e", "#eaeaea"], "Michroma · Manrope"],
    ["Shine Lab Detailing", "Gloss Detailing", "Mirror-black surfaces with chrome-blue highlights and before/after detailing packages.", ["Detailing", "Gloss", "Premium"], ["#050608", "#5fb4ff", "#f5f7fa"], "Syncopate · Outfit"],
    ["Pit Stop Express", "Fast Service", "Checkered flags, yellow-and-black italic type and a 30-minute service promise.", ["Fast", "Playful", "Yellow"], ["#ffd400", "#111111", "#ffffff"], "Kanit"],
    ["Heritage Restorations", "Vintage Restoration", "Racing green and cream with a serif storytelling layout for classic car restoration.", ["Vintage", "Heritage", "Editorial"], ["#f4eedf", "#1f4d3a", "#1d1b16"], "Playfair Display · Lora"],
    ["EV Care Hub", "Electric Future", "Clean white surfaces with electric-green data accents for an EV servicing centre.", ["EV", "Clean", "Tech"], ["#f7f9f8", "#16c172", "#0d1f17"], "Space Grotesk"],
    ["Highway Tyres & Alignment", "Utility Grid", "Bold blue and yellow utility grid with a tyre-size finder and branch locations.", ["Utility", "Retail", "Grid"], ["#0b3d91", "#ffc727", "#ffffff"], "Oswald · Rubik"],
    ["Kolor Kustoms", "Spray Booth Colour", "Magenta and cyan colour clashes with a paint-chip gallery for a body and paint studio.", ["Colourful", "Creative", "Paint"], ["#111014", "#ff2e93", "#f6f1ff"], "Bricolage Grotesque"],
    ["FleetCare Workshop", "Fleet Ops Dashboard", "A dashboard-inspired UI with uptime stats for a commercial fleet maintenance workshop.", ["Commercial", "Dashboard", "Data"], ["#101418", "#b7f34a", "#e6ebef"], "IBM Plex Sans · IBM Plex Mono"],
    ["Gearhead Collective", "Garage Zine", "Concrete grey, red stamps and a photocopied zine aesthetic for an enthusiast garage.", ["Zine", "Raw", "Community"], ["#d9d6d0", "#e0301e", "#151515"], "Archivo Black · JetBrains Mono"],
  ],
  "gyms-fitness": [
    ["IRONCLAD", "Brutal Strength", "Black and blood red, huge compressed type and a membership tier stack for a strength gym.", ["Strength", "Dark", "Brutal"], ["#0a0a0a", "#e10600", "#f5f5f5"], "Anton · Inter Tight"],
    ["Flow Yoga Loft", "Mindful Minimal", "Sand and olive minimalism with a weekly class schedule for a boutique yoga studio.", ["Yoga", "Calm", "Minimal"], ["#f2ece1", "#6b7046", "#2d2a22"], "Cormorant Garamond · Manrope"],
    ["Pulse HIIT Studio", "Neon Energy", "Neon pink on black with kinetic marquees and class intensity meters.", ["HIIT", "Neon", "Energetic"], ["#08070b", "#ff2fa6", "#ffffff"], "Unbounded · DM Sans"],
    ["Peak Performance Lab", "Sports Science", "Data-led athletic performance lab with metric cards and testing protocols.", ["Science", "Data", "Clean"], ["#f4f7fb", "#1f6bff", "#0b1a33"], "Sora · IBM Plex Mono"],
    ["Knockout Boxing Club", "Fight Poster", "Vintage fight-poster typography in cream, red and black for a boxing gym.", ["Boxing", "Poster", "Vintage"], ["#efe5d2", "#c8102e", "#121212"], "Bebas Neue · Oswald"],
    ["Core Pilates Studio", "Soft Sculpt", "Blush and cream with soft curves and reformer class packs for a pilates studio.", ["Pilates", "Soft", "Feminine"], ["#f8ece6", "#c97c68", "#3d2b26"], "Fraunces · Figtree"],
    ["Ascend Box", "Box Community", "Concrete textures, orange highlights and a WOD board for a functional-fitness box.", ["Functional fitness", "Community", "Raw"], ["#1a1a1a", "#ff7b00", "#ececec"], "Barlow Condensed · Work Sans"],
    ["Velocity Spin", "Rhythm Ride", "Ultraviolet gradients and beat-synced copy for an indoor cycling studio.", ["Cycling", "Gradient", "Music"], ["#12002b", "#9b5cff", "#ffffff"], "Syne · Outfit"],
    ["Coach Arjun Rao", "Coach Personal Brand", "A personal trainer brand with editorial serif accents and transformation stories.", ["Personal", "Editorial", "Coach"], ["#f5f3ee", "#111111", "#d4502b"], "Archivo · Instrument Serif"],
    ["Summit Fitness Club", "Members Club Luxe", "Deep green and brushed gold for a premium members-only fitness club and spa.", ["Luxury", "Club", "Premium"], ["#0f2a22", "#c8a96a", "#f1ece1"], "Prata · Plus Jakarta Sans"],
  ],
  boutiques: [
    ["Noor Couture", "Haute Editorial", "A magazine-cover homepage with masthead typography for a couture label.", ["Couture", "Editorial", "Luxury"], ["#f6f2ea", "#141414", "#9b7b56"], "Bodoni Moda · Plus Jakarta Sans"],
    ["Saanjh Ethnic", "Festive Heritage", "Maroon and gold heritage motifs with collection rails for an ethnic wear boutique.", ["Ethnic", "Festive", "Heritage"], ["#4a0e17", "#d4a64a", "#fbf3e4"], "Cinzel · Lora"],
    ["Thread & Theory", "Streetwear Drop", "A countdown-driven streetwear drop page with brutalist grids and orange tags.", ["Streetwear", "Brutalist", "Drop"], ["#ffffff", "#ff4d00", "#0a0a0a"], "Archivo Black · Space Grotesk"],
    ["Vivaah Bridal House", "Bridal Grandeur", "Blush and gold bridal storytelling with a trousseau appointment form.", ["Bridal", "Grand", "Romantic"], ["#fbf0ee", "#b98a4b", "#3b1f22"], "Playfair Display · Josefin Sans"],
    ["Linen Loom", "Slow Fashion Natural", "Oat and olive slow-fashion journal with fabric provenance stories.", ["Sustainable", "Natural", "Journal"], ["#efe9dd", "#5c6b3a", "#2a2720"], "Newsreader · Instrument Sans"],
    ["Monochrome Men", "Tailored Menswear", "Charcoal and camel with sharp tailoring details and a made-to-measure process.", ["Menswear", "Tailoring", "Sharp"], ["#1b1b1d", "#c19a6b", "#f2efe9"], "Gloock · Inter Tight"],
    ["Kala Accessories", "Jewel Box", "Emerald velvet and gold leaf for a jewellery and handbag boutique.", ["Jewellery", "Luxury", "Jewel"], ["#0d3b2e", "#e2c275", "#f6f0e2"], "Prata · Manrope"],
    ["Petite Pastel", "Playful Pastel", "Bubbly pastel blocks and rounded type for a children's clothing boutique.", ["Kids", "Pastel", "Playful"], ["#fff4ea", "#7fc8f8", "#33334d"], "Fredoka · Nunito"],
    ["Atelier Rue", "Parisian Minimal", "White space, navy hairlines and an asymmetric lookbook for a French-inspired boutique.", ["Minimal", "Lookbook", "Chic"], ["#ffffff", "#1c2b4a", "#111111"], "Italiana · Montserrat"],
    ["Rang Mahal Textiles", "Vibrant Bazaar", "Saffron, rani pink and teal blocks for a vibrant handloom and textile store.", ["Vibrant", "Handloom", "Colour"], ["#fff3e0", "#e6007e", "#0b5563"], "Abril Fatface · Poppins"],
  ],
  restaurants: [
    ["Ember & Oak", "Wood-fire Dark", "Charcoal surfaces, ember highlights and a cinematic tasting journey for a wood-fire grill.", ["Dark", "Grill", "Cinematic"], ["#141110", "#e8743b", "#f3ebe1"], "DM Serif Display · Inter Tight"],
    ["Masala Darbar", "Royal Indian", "Deep teal and antique gold with ornamental frames for a royal Indian dining room.", ["Indian", "Royal", "Ornate"], ["#0e2f33", "#d6aa55", "#f7efe0"], "Cormorant Garamond · Mulish"],
    ["Trattoria Nonna", "Rustic Italian", "Terracotta, hand-set menus and family recipes for a neighbourhood trattoria.", ["Italian", "Rustic", "Warm"], ["#f6ead9", "#c0522b", "#2b1d14"], "Young Serif · Work Sans"],
    ["Kōji Ramen Bar", "Tokyo Night", "Neon red on ink black with vertical type and a counter-seat booking for a ramen bar.", ["Ramen", "Night", "Neon"], ["#0b0b0d", "#ff3b30", "#f2f2f2"], "Six Caps · Space Grotesk"],
    ["Brew Theory Coffee", "Third-Wave Café", "Roasted browns and oat cream with origin cards for a specialty coffee house.", ["Café", "Coffee", "Warm"], ["#f1e7da", "#6b3e26", "#1f150f"], "Fraunces · Space Grotesk"],
    ["Green Bowl Kitchen", "Fresh Healthy", "Leaf green and crisp white bowl-builder layout for a healthy eatery.", ["Healthy", "Fresh", "Bright"], ["#f7fbf2", "#2e9e49", "#14301c"], "Bricolage Grotesque · Figtree"],
    ["The Saffron Table", "Tasting Menu Minimal", "Gallery-like whitespace and a seasonal tasting menu for a chef's table.", ["Fine Dining", "Minimal", "Gallery"], ["#faf8f4", "#b0852c", "#151412"], "Instrument Serif · Inter Tight"],
    ["Coastal Catch", "Seaside Seafood", "Navy and sand with a daily catch board for a seaside seafood restaurant.", ["Seafood", "Coastal", "Fresh"], ["#f4ede1", "#123a5a", "#0f1d2b"], "Playfair Display · DM Sans"],
    ["Smoke Street BBQ", "Street Food Loud", "Mustard and black, sticker type and combo deals for a street BBQ kitchen.", ["Street Food", "Loud", "Fun"], ["#ffcb2f", "#111111", "#d7261e"], "Anton · Rubik"],
    ["Patisserie Lune", "Pastel Patisserie", "Pistachio and rose pastel pages with a pre-order cake menu for a patisserie.", ["Patisserie", "Pastel", "Sweet"], ["#fdf1f3", "#8cbf9f", "#4a2f35"], "Italiana · Josefin Sans"],
  ],
  "car-rentals": [
    ["DriveLux", "Luxury Showroom", "A black showroom with silver typography and fleet spotlights for luxury rentals.", ["Luxury", "Dark", "Showroom"], ["#060606", "#c9ccd1", "#f5f5f5"], "Syncopate · Manrope"],
    ["RoadTrip Rentals", "Adventure Road", "Sunset orange and teal with itinerary cards for road-trip self-drive rentals.", ["Adventure", "Travel", "Warm"], ["#fff1e6", "#ff6b35", "#0f4c5c"], "Bebas Neue · Outfit"],
    ["CityHop", "App-like Booking", "App-style booking widget, violet accents and instant pricing for city car hire.", ["Booking", "App", "Clean"], ["#f6f5ff", "#6d4aff", "#16123a"], "Plus Jakarta Sans"],
    ["Elite Chauffeurs", "Black Tie Chauffeur", "Black and gold with an elegant concierge request form for chauffeur services.", ["Chauffeur", "Elegant", "Gold"], ["#0b0b0b", "#c8a55a", "#f3eee4"], "Cormorant Garamond · Montserrat"],
    ["AirportGo", "Transit Signage", "Airport wayfinding signage aesthetics with flight-linked pickups.", ["Airport", "Signage", "Yellow"], ["#111111", "#ffd000", "#ffffff"], "Barlow Condensed · Inter Tight"],
    ["SUV Trails", "Off-Road Rugged", "Olive and khaki rugged layouts with terrain-ready fleet specs.", ["Off-Road", "Rugged", "Outdoor"], ["#e9e4d4", "#4b5320", "#1e1f16"], "Teko · Rubik"],
    ["GreenMile EV Rentals", "EV Clean", "Bright white and electric green with range and charging data for EV rentals.", ["EV", "Eco", "Clean"], ["#ffffff", "#00c46a", "#0c1f16"], "Urbanist"],
    ["Royal Wedding Cars", "Wedding Vintage", "Ivory and burgundy wedding-car hire with ceremony packages.", ["Wedding", "Vintage", "Romantic"], ["#fbf6ee", "#7a1e33", "#2e1a1d"], "Prata · Lora"],
    ["FleetLease Corporate", "Corporate Lease", "Navy and sky corporate leasing with fleet calculators and SLA tables.", ["Corporate", "B2B", "Data"], ["#f3f7fb", "#0a3d91", "#0b1b33"], "IBM Plex Sans"],
    ["Velocity Supercars", "Supercar Motion", "Black and neon yellow with speed lines for supercar experience rentals.", ["Supercar", "Neon", "Motion"], ["#050505", "#e6ff00", "#ffffff"], "Unbounded · Inter Tight"],
  ],
  clinics: [
    ["CarePoint Family Clinic", "Friendly Care", "Soft teal and coral with friendly rounded type for a neighbourhood family clinic.", ["Family", "Friendly", "Warm"], ["#f3fbfa", "#ff7a59", "#0f3d3a"], "Nunito · Fraunces"],
    ["PathLab Diagnostics", "Lab Precision", "Clinical white and cobalt with a test-finder search and home collection booking.", ["Diagnostics", "Search", "Precise"], ["#ffffff", "#1554e5", "#0a1a3a"], "IBM Plex Sans · IBM Plex Mono"],
    ["SmileCraft Dental", "Bright Dental", "Mint and white with smile-makeover stories for a modern dental studio.", ["Dental", "Bright", "Fresh"], ["#f2fbf8", "#14b8a6", "#0b2a26"], "Outfit"],
    ["Heartline Cardiology", "Specialist Authority", "Navy and cardiac red with credentials-first layouts for a cardiology practice.", ["Specialist", "Authority", "Navy"], ["#f6f7fb", "#c8102e", "#0c1b3a"], "Libre Baskerville · Inter Tight"],
    ["Little Sprouts Pediatrics", "Playful Pediatric", "Sunny yellow and sky blue with playful shapes for a children's clinic.", ["Pediatric", "Playful", "Kids"], ["#fffbea", "#3aa0ff", "#1f2d4d"], "Fredoka"],
    ["Clarity Eye Centre", "Optical Clarity", "Crisp white and cobalt with lens-inspired circles for an eye care centre.", ["Eye Care", "Clean", "Circular"], ["#fbfcff", "#2340ff", "#0a1030"], "Sora"],
    ["Derma Studio", "Derm Minimal", "Beige and dusty rose minimal layouts for a dermatology clinic.", ["Dermatology", "Minimal", "Soft"], ["#f5eee8", "#b97c7c", "#3a2b2b"], "Tenor Sans · Manrope"],
    ["OrthoMove Physio", "Movement", "Black and lime kinetic layouts for a sports physiotherapy clinic.", ["Physio", "Sport", "Kinetic"], ["#0e0e0e", "#c8f560", "#f4f4f4"], "Archivo · Barlow Condensed"],
    ["Sanjeevani Multispeciality", "Hospital Corporate", "Blue and green corporate healthcare with departments, doctors and emergency info.", ["Hospital", "Corporate", "Departments"], ["#f4f9ff", "#0067c5", "#0b2440"], "Red Hat Display"],
    ["MindSpace Therapy", "Calm Wellbeing", "Lavender and sage with gentle serif typography for a therapy practice.", ["Therapy", "Calm", "Gentle"], ["#f3f0f8", "#7d9b76", "#2d2838"], "Newsreader · DM Sans"],
  ],
  "home-services": [
    ["SparkleClean", "Fresh Clean", "Aqua and white with instant cleaning quotes for a home cleaning company.", ["Cleaning", "Fresh", "Booking"], ["#f2fbff", "#00b4d8", "#03324a"], "Poppins"],
    ["PestShield", "Protection Bold", "Shield-green and black with pest-specific treatment plans.", ["Pest Control", "Bold", "Trust"], ["#0f1a12", "#5dd62c", "#f4f7f2"], "Archivo Black · Inter Tight"],
    ["CoolAir HVAC", "Cool Tech", "Ice blue and navy with AMC plans for an air conditioning and HVAC company.", ["HVAC", "Tech", "Cool"], ["#eef6ff", "#2563eb", "#0b1d3d"], "Space Grotesk"],
    ["Verdant Landscapes", "Garden Editorial", "Lush greens and cream editorial spreads for a landscape design studio.", ["Landscaping", "Editorial", "Green"], ["#f3efe2", "#2f5d3a", "#1b2a1e"], "Fraunces · Instrument Sans"],
    ["Studio Nest Interiors", "Interior Editorial", "Warm white and terracotta with room-by-room portfolios for an interior studio.", ["Interiors", "Editorial", "Warm"], ["#f7f3ee", "#c2643f", "#2a211c"], "Gloock · Hanken Grotesk"],
    ["BuildRight Renovations", "Construction Bold", "Caution yellow and charcoal with project timelines for a renovation contractor.", ["Renovation", "Bold", "Construction"], ["#1c1c1c", "#ffc400", "#f5f5f5"], "Oswald · Work Sans"],
    ["Handy Hero", "Friendly Handyman", "Orange and blue cheerful layouts with fixed-price odd jobs for a handyman service.", ["Handyman", "Friendly", "Pricing"], ["#fff8f0", "#ff6b00", "#1d3a8a"], "Bricolage Grotesque"],
    ["OfficePro Facility Services", "Commercial Facility", "Slate and emerald facility management with sector coverage and compliance.", ["Commercial", "Facility", "Corporate"], ["#f4f6f8", "#059669", "#0f1f2e"], "Manrope"],
    ["PaintPerfect", "Colour Swatch", "A living colour-swatch palette for a residential and commercial painting company.", ["Painting", "Colourful", "Swatch"], ["#fbfaf7", "#ef476f", "#1a1a2e"], "Syne · Figtree"],
    ["TotalHome Care", "Subscription Plans", "Indigo and peach subscription-style home maintenance plans.", ["Maintenance", "Subscription", "Plans"], ["#f6f5ff", "#4f46e5", "#1b1846"], "Plus Jakarta Sans"],
  ],
  "b2b-industrial": [
    ["Apex Precision Engineering", "Engineering Precision", "Steel greys, tolerances in mono type and an RFQ form for a CNC machining shop.", ["Engineering", "Precision", "RFQ"], ["#eef0f2", "#ff5f1f", "#14181c"], "IBM Plex Sans · JetBrains Mono"],
    ["Bharat Steel Traders", "Heavy Industry", "Black, steel and hazard yellow heavy-industry layouts for a steel wholesaler.", ["Steel", "Heavy", "Bold"], ["#0d0d0d", "#ffcc00", "#e9e9e9"], "Anton · Inter Tight"],
    ["PackRight Packaging", "Packaging Kraft", "Kraft brown and ink stamps for a corrugated packaging manufacturer.", ["Packaging", "Kraft", "Tactile"], ["#e8d9c0", "#1f1f1f", "#b5441b"], "Bricolage Grotesque · Space Grotesk"],
    ["Nova Polymers", "Material Science", "White and violet material-science layouts for a polymer compounder.", ["Polymers", "Science", "Clean"], ["#fbfaff", "#6b2bd9", "#150b33"], "Sora"],
    ["Shree Textile Mills", "Textile Heritage", "Indigo and cream with weave patterns for a textile mill and exporter.", ["Textiles", "Heritage", "Export"], ["#f4efe4", "#233d7a", "#1a1d2b"], "Cormorant Garamond · Archivo"],
    ["FreightLink Logistics", "Logistics Map", "Navy and signal orange with route maps and shipment tracking.", ["Logistics", "Tracking", "Map"], ["#0b1c33", "#ff7a00", "#eef3f9"], "Barlow Condensed · Inter Tight"],
    ["AgroPure Foods", "Agri Wholesale", "Fresh green and harvest yellow for a food processing and agri wholesaler.", ["Agri", "Food", "Wholesale"], ["#f6f8ee", "#3f7d20", "#1d2a14"], "Young Serif · Rubik"],
    ["Kinetic Automation", "Automation Futurist", "Black and cyan futurist layouts for an industrial automation integrator.", ["Automation", "Futurist", "Dark"], ["#06090c", "#00e0ff", "#e8f7fb"], "Unbounded · Manrope"],
    ["Metro Wholesale Supplies", "Catalog Wholesale", "A catalogue-first wholesale site with category tables and bulk pricing.", ["Wholesale", "Catalog", "Pricing"], ["#ffffff", "#d62828", "#1b1b1b"], "Work Sans"],
    ["Ironworks Fabrication", "Fabrication Raw", "Rust and black raw-metal aesthetic for a structural steel fabricator.", ["Fabrication", "Raw", "Metal"], ["#141210", "#c2551a", "#ece5dc"], "Bebas Neue · IBM Plex Mono"],
  ],
  "professional-services": [
    ["Mehta & Associates", "Legal Authority", "Navy and burgundy with classical serif authority for a law chamber.", ["Legal", "Authority", "Classic"], ["#f7f5f0", "#6d1a2a", "#0f1b33"], "EB Garamond · Inter Tight"],
    ["Form Studio Architects", "Architect Minimal", "A gallery-white grid with project index and plan drawings for an architecture studio.", ["Architecture", "Minimal", "Grid"], ["#fafafa", "#111111", "#8a8a8a"], "Syne · Inter Tight"],
    ["Ledger & Co.", "Finance Trust", "Forest green and cream for a chartered accountancy and bookkeeping firm.", ["Accounting", "Trust", "Green"], ["#f5f1e6", "#1f4d3b", "#16211c"], "Fraunces · Manrope"],
    ["Northstar Consulting", "Consulting Corporate", "Navy and teal corporate consulting with case-study metrics.", ["Consulting", "Corporate", "Metrics"], ["#f4f7fa", "#0f8b8d", "#0b1f33"], "Plus Jakarta Sans"],
    ["Frame & Light", "Photo Portfolio", "A black-box portfolio with ultra-condensed type for a photography studio.", ["Photography", "Portfolio", "Dark"], ["#0a0a0a", "#f2f2f2", "#7a7a7a"], "Six Caps · Inter Tight"],
    ["Verma Tax Advisory", "CA Practice", "Calm blue and white with compliance calendars for a tax advisory practice.", ["Tax", "Compliance", "Calm"], ["#f5f9ff", "#1d4ed8", "#0b1a33"], "Lora · Rubik"],
    ["Clarity Business Coaching", "Personal Brand", "Warm beige and orange with an editorial personal brand for a business coach.", ["Coaching", "Personal", "Warm"], ["#f3ece2", "#e2582c", "#1c1714"], "Instrument Serif · Figtree"],
    ["Pixel & Pine", "Creative Agency", "Neon lime and off-black with playful case studies for a design agency.", ["Agency", "Creative", "Bold"], ["#101010", "#c6ff00", "#f7f7f2"], "Bricolage Grotesque · Space Grotesk"],
    ["Keystone Realty Advisors", "Real Estate Premium", "Black and champagne gold for a premium property advisory.", ["Real Estate", "Premium", "Dark"], ["#0f0e0c", "#cfae6e", "#f4efe6"], "Bodoni Moda · Manrope"],
    ["Insight HR Partners", "People First", "Coral and white people-first layouts for an HR and recruitment consultancy.", ["HR", "People", "Friendly"], ["#fff8f5", "#ff5a4e", "#2a1f2d"], "Urbanist · Newsreader"],
  ],
  "coaching-academies": [
    ["Apex IIT-JEE Academy", "Results Focused", "Blue and yellow results-led layouts with toppers and batch schedules.", ["Exam Prep", "Results", "Bold"], ["#f5f8ff", "#ffc300", "#0b2a6f"], "Archivo · Inter Tight"],
    ["CodeCraft Bootcamp", "Terminal Dev", "A terminal-inspired bootcamp site with syntax-coloured curriculum.", ["Coding", "Terminal", "Dark"], ["#0b0f0c", "#39ff88", "#e6f4ea"], "JetBrains Mono · Space Grotesk"],
    ["Swara Music School", "Music Editorial", "Burgundy and cream editorial layouts for a classical and contemporary music school.", ["Music", "Editorial", "Warm"], ["#f6efe4", "#7b1e3a", "#24161b"], "Playfair Display · DM Sans"],
    ["Nritya Dance Academy", "Dance Motion", "Magenta and black with motion-blur typography for a dance academy.", ["Dance", "Motion", "Bold"], ["#0d0a0f", "#ff2d87", "#f7f1f5"], "Syne · Outfit"],
    ["Canvas Art Studio", "Art Workshop", "Paper textures, handwritten notes and paint splashes for an art academy.", ["Art", "Handmade", "Playful"], ["#fbf7ef", "#ff5d3a", "#22201c"], "Caveat · Bricolage Grotesque"],
    ["Little Einsteins", "Kids Playful", "Primary colours and rounded shapes for a kids' learning centre.", ["Kids", "Playful", "Colourful"], ["#fffdf5", "#ff4f5e", "#1d2b53"], "Fredoka · Nunito"],
    ["Champions Sports Academy", "Sports Academy", "Pitch green and white with programme cards for a multi-sport academy.", ["Sports", "Athletic", "Green"], ["#f3f8f2", "#0c8a3e", "#0d1f14"], "Teko · Kanit"],
    ["LinguaPro Institute", "Global Language", "Red, white and ink for a language institute with level paths.", ["Languages", "Global", "Paths"], ["#ffffff", "#e63946", "#1d3557"], "Red Hat Display · Fraunces"],
    ["Grandmaster Chess Club", "Strategic Mono", "Strict black and white checker motifs for a chess academy.", ["Chess", "Mono", "Strategic"], ["#f4f4f1", "#0d0d0d", "#9c8b6e"], "Gloock · IBM Plex Mono"],
    ["Elevate IELTS & Careers", "Career Pathway", "Violet and white pathway layouts for an IELTS and study-abroad academy.", ["IELTS", "Career", "Pathway"], ["#f8f6ff", "#5b2be0", "#170f3a"], "Sora · Newsreader"],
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
