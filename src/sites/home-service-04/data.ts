import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Verdant Landscapes: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("home-service-04");
export const to = sitePaths("home-service-04");

export const info: SiteInfo = {
  business: "Verdant Landscapes",
  legalName: "Verdant Landscapes",
  industry: "home-services",
  address: "Studio 3, ITI Road, Aundh, Pune 411007",
  city: "Pune",
  phone: "+91 20 2588 4410",
  email: "studio@verdant.in",
  hours: [["Studio", "Mon – Fri, 10 am – 6 pm"], ["Site visits", "Mon – Sat, by appointment"], ["Garden care", "Visits Mon – Sat"]],
  updated: "1 December 2026",
  deposit: "Design work starts with a 30% advance on the design fee. Build costs are paid in stages set out in your quote.",
};

export const links = [
  { label: "Services & fees", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = { slug: string; name: string; tag: string; photo: PhotoData; line: string; lead: string; facts: [string, string][]; faq: [string, string][] };

export const services: Service[] = [
  {
    slug: "garden-design",
    name: "Garden design",
    tag: "From ₹45,000",
    photo: p.gallery[0],
    line: "A layout and planting plan built on a soil test and a study of sun and shade.",
    lead: "We start with a site visit and a soil test, then study how sun and shade move across the garden through the year. The design covers the layout, paths, seating, water and a full planting plan, with two rounds of changes. We can then build it with our own team.",
    facts: [["From", "₹45,000 up to 2,000 sq ft"], ["Includes", "Soil test, layout, planting plan"], ["Revisions", "Two rounds"], ["Advance", "30% of the design fee"]],
    faq: [["Can you work with an existing garden?", "Yes, we often keep mature trees and redesign around them."], ["Do I have to use you for the build?", "No, but most clients do, and our aftercare applies only to gardens we build."]],
  },
  {
    slug: "native-planting",
    name: "Native planting",
    tag: "Part of every design",
    photo: p.gallery[4],
    line: "Plants that belong here: frangipani, curry leaf, vetiver and jasmine.",
    lead: "Native and well-adapted plants cope with April heat and monsoon downpours without constant watering. We plant fewer species in bigger drifts: frangipani for fragrant shade, curry leaf for the kitchen garden, vetiver to hold soil and jasmine along walls and pergolas.",
    facts: [["Favourites", "Frangipani, curry leaf, vetiver, jasmine"], ["Approach", "Fewer species, bigger drifts"], ["Water", "Less each year as plants establish"], ["Wildlife", "Birds and butterflies"]],
    faq: [["Will a native garden look untidy?", "Not with good design and regular care; drifts and clear edges keep it looking intentional."], ["Can I still have a lawn?", "Yes, usually a smaller one, with meadow or ground cover around it."]],
  },
  {
    slug: "rain-gardens",
    name: "Rain gardens",
    tag: "Quoted after site visit",
    photo: p.gallery[2],
    line: "Planted hollows that slow monsoon run-off and soak water into the ground.",
    lead: "A rain garden is a shallow planted hollow that catches water from roofs and paths during the monsoon and lets it soak in slowly. It reduces flooding and run-off and keeps the garden greener into the dry months.",
    facts: [["Price", "Quoted after site visit"], ["Best built", "Before the monsoon"], ["Plants", "Species that handle wet and dry spells"], ["Upkeep", "Included in care plans"]],
    faq: [["Will it breed mosquitoes?", "No, a well-built rain garden drains within a day or two."], ["Does it need much space?", "Even a small one near a downpipe helps."]],
  },
  {
    slug: "garden-care",
    name: "Garden care",
    tag: "From ₹4,500 a month",
    photo: p.gallery[1],
    line: "Fortnightly or weekly visits by our own gardeners, season by season.",
    lead: "Our gardeners visit fortnightly or weekly to prune, weed, feed and check for pests, and follow a seasonal plan: mulching in spring, planting in the monsoon, seed collection in autumn and tree work in winter. Estates can have a resident gardener with monthly visits from a designer.",
    facts: [["Fortnightly", "₹4,500 a month"], ["Weekly", "₹7,800 a month (includes mowing)"], ["Estate care", "On request"], ["Notice", "One month to stop"]],
    faq: [["Do you look after gardens you didn't design?", "Yes, after a first visit to see what's there."], ["Are plants included?", "Seasonal planting is included on weekly care; new plants are charged at cost."]],
  },
];

export const faq: Record<string, [string, string][]> = {
  "Design": [["What does a design cost?", "From ₹45,000 for gardens up to 2,000 sq ft. Larger gardens and estates are quoted after a site visit."], ["How long does a garden take?", "Design takes three to six weeks; the build depends on size and season."]],
  "Planting": [["Why native plants?", "They cope with our heat and monsoon, need less water and support local wildlife."]],
  "Care": [["Do you look after the garden afterwards?", "Yes, every garden we build gets two years of aftercare, and care plans after that."]],
};
