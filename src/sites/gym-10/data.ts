import "server-only";
import { getPhotos } from "@/lib/images";
import { sitePaths } from "@/lib/site";
import type { SiteInfo } from "@/types/site";
import type { Photo as PhotoData } from "@/types/template";

/* Summit Fitness Club: the business behind the website. Facts shared with its landing page. */

export const p = getPhotos("gym-10");
export const to = sitePaths("gym-10");

export const info: SiteInfo = {
  business: "Summit Fitness Club",
  legalName: "Summit Fitness Club",
  industry: "gyms-fitness",
  address: "Road No. 45, Jubilee Hills, Hyderabad 500033",
  city: "Hyderabad",
  phone: "040 2354 1000",
  email: "membership@summitclub.in",
  hours: [["Gym & pool", "5:30 am – 11 pm"], ["Tennis & squash", "6 am – 10 pm"], ["Members' dining", "7 am – 10:30 pm"], ["Spa & hammam", "8 am – 9 pm, Tue – Sun"]],
  updated: "1 December 2026",
  deposit: "Membership is an annual subscription paid in advance, with a one-time joining fee of ₹1.5 L, and is subject to committee approval. Personal-training and spa bookings can be changed up to 12 hours before.",
};

export const links = [
  { label: "Facilities & membership", href: to.services, key: "services" },
  { label: "About us", href: to.about, key: "about" },
  { label: "FAQ", href: to.faq, key: "faq" },
  { label: "Contact", href: to.contact, key: "contact" },
];

export type Service = {
  slug: string;
  name: string;
  room: string;
  hours: string;
  photo: PhotoData;
  line: string;
  lead: string;
  details: [string, string][];
  day: [string, string][];
  faq: [string, string][];
};

export const services: Service[] = [
  {
    slug: "training-floor",
    name: "Training floor & PT",
    room: "Training floor",
    hours: "5:30 am – 11 pm",
    photo: p.s.cardio,
    line: "Premium machines, lifting platforms and private PT studios. Never a queue.",
    lead: "Ten thousand square feet of training floor across two levels, with cardio by the windows, a free-weights hall, lifting platforms and four private PT studios. Every membership includes personal-training sessions and an annual fitness assessment.",
    details: [["Size", "10,000 sq ft, two levels"], ["Studios", "4 private PT rooms"], ["Included", "4–8 PT sessions a year"], ["Extra PT", "₹2,500 a session"]],
    day: [["5:30 am", "Doors open"], ["7 am", "Busiest hour, still no queues"], ["12 pm", "Quiet lunchtime floor"], ["7 pm", "Evening classes"], ["11 pm", "Last entry 10:15 pm"]],
    faq: [
      ["Who are the trainers?", "A team of full-time coaches led by Karan Reddy. Your membership director will match you with one."],
      ["Is there an assessment?", "Yes. Every member has a fitness and body-composition assessment on joining and once a year."],
    ],
  },
  {
    slug: "saline-pool",
    name: "Saline pool & swim school",
    room: "Pool hall",
    hours: "5:30 am – 11 pm",
    photo: p.gallery[1],
    line: "A heated 25-metre saline lap pool, a children's pool and lessons for every age.",
    lead: "A 25-metre, six-lane saline pool heated year-round, under a glass roof. Lanes are marked for pace, a children's pool sits behind glass for families, and our swim school teaches everyone from toddlers to triathletes.",
    details: [["Lap pool", "25 m · 6 lanes · 28°C"], ["Children's pool", "Shallow, heated"], ["Swim school", "Included for family members"], ["Adult lessons", "₹1,800 a session"]],
    day: [["5:30 am", "Lane swimming"], ["10 am", "Aqua class"], ["4 pm", "Swim school"], ["8 pm", "Lane swimming"], ["11 pm", "Pool closes"]],
    faq: [
      ["Why saline?", "Saline water is gentler on skin and eyes, and doesn't smell of chlorine."],
      ["Can my children swim alone?", "Children under 12 need an adult in the pool hall; lifeguards are on duty all day."],
    ],
  },
  {
    slug: "hydro-spa",
    name: "Hydro spa & hammam",
    room: "Spa",
    hours: "8 am – 9 pm, Tue – Sun",
    photo: p.gallery[4],
    line: "Steam, sauna, cold plunge, a hammam and treatment rooms.",
    lead: "Recovery is half of training. Our spa has a steam room, a cedar sauna, a cold plunge, a hammam and six treatment rooms for massage and physiotherapy. Thermal areas are included in membership; treatments are booked separately.",
    details: [["Thermal", "Steam, sauna, plunge, hammam"], ["Treatment rooms", "6"], ["Massage", "From ₹3,200"], ["Physio", "By referral or assessment"]],
    day: [["8 am", "Thermal suite opens"], ["10 am", "Morning treatments"], ["2 pm", "Quiet hours"], ["6 pm", "Post-training recovery"], ["9 pm", "Spa closes"]],
    faq: [
      ["Do I need to book the thermal suite?", "No. Treatments need booking, up to seven days ahead."],
      ["Is the spa mixed?", "Thermal suites are separate for men and women; the hammam has women-only hours on Tuesday and Thursday mornings."],
    ],
  },
  {
    slug: "mind-movement",
    name: "Mind & movement",
    room: "Studios",
    hours: "6 am – 9 pm",
    photo: p.s.yoga,
    line: "Yoga, Pilates and breathwork studios, with 60 classes a week.",
    lead: "Three studios looking onto the garden: a yoga shala with a sprung wooden floor, a reformer Pilates studio and a small, dim breathwork room. Around sixty classes a week, all included in membership.",
    details: [["Studios", "Yoga, reformer, breathwork"], ["Classes", "About 60 a week"], ["Class size", "12 yoga · 8 reformer"], ["Price", "Included"]],
    day: [["6 am", "Sunrise yoga"], ["9 am", "Reformer"], ["12 pm", "Lunchtime flow"], ["6 pm", "Mobility"], ["8 pm", "Breathwork & rest"]],
    faq: [
      ["Do I need to book classes?", "Yes, in the members' app, up to seven days ahead. Please cancel at least 4 hours before."],
      ["Are reformer classes extra?", "No, all classes are included in membership."],
    ],
  },
  {
    slug: "members-lounge",
    name: "Members' lounge & dining",
    room: "Lounge",
    hours: "7 am – 10:30 pm",
    photo: p.gallery[5],
    line: "Nutritionist-designed menus served all day, a library and quiet work booths.",
    lead: "The lounge is where the club slows down: a kitchen serving nutritionist-designed breakfasts, lunches and dinners, a juice bar after training, a library with call booths and a garden terrace. Meals are billed to your member account.",
    details: [["Kitchen", "7 am – 10:30 pm"], ["Menus", "Designed with our nutritionist"], ["Library", "Quiet work & call booths"], ["Billing", "To your member account"]],
    day: [["7 am", "Breakfast & juice bar"], ["10 am", "Coffee & work booths"], ["1 pm", "Lunch on the terrace"], ["5 pm", "Post-training plates"], ["10:30 pm", "Kitchen closes"]],
    faq: [
      ["Is there a dress code?", "Smart casual in the lounge and dining room; athletic wear is fine at the juice bar."],
      ["Can guests dine?", "Yes, when you bring them as one of your four guest visits a year."],
    ],
  },
];

export const tiers = [
  { n: "Individual", pr: "₹3.6 L", f: ["Full club, spa & pool access", "4 PT sessions a year", "Annual assessment"] },
  { n: "Couple", pr: "₹6.4 L", f: ["Two members", "8 PT sessions a year", "Guest passes"], hot: true },
  { n: "Family", pr: "₹8.2 L", f: ["Two adults & two children under 18", "Swim school included", "8 PT sessions a year"] },
];

export const etiquette: [string, string][] = [
  ["Dress", "Athletic wear on the floor; smart casual in the lounge and dining room."],
  ["Phones", "On silent. Calls are taken in the library booths."],
  ["Guests", "Four guest visits a year, introduced by the member in person."],
  ["Courts", "Book up to seven days ahead; play in whites on grass weekends."],
];

export const team = [
  { n: "Karan Reddy", r: "Head of training", photo: p.team[0] },
  { n: "Farhan Ali", r: "Strength coach", photo: p.team[1] },
  { n: "Vivek Menon", r: "Performance coach", photo: p.team[2] },
];

export const faq: Record<string, [string, string][]> = {
  "Membership": [
    ["How do I become a member?", "Book a private tour. After your visit, our membership director will invite you to apply; applications are approved by the membership committee."],
    ["Do I need a referral?", "A referral from a member helps but isn't required."],
    ["How much does it cost?", "Annual memberships are ₹3.6 L individual, ₹6.4 L for a couple and ₹8.2 L for a family, plus a one-time joining fee of ₹1.5 L."],
    ["Is there a waiting list?", "Membership is capped at 800. When we're full, approved applicants join a short waiting list."],
  ],
  "At the club": [
    ["What are the hours?", "Gym and pool 5:30 am – 11 pm, courts 6 am – 10 pm, dining 7 am – 10:30 pm, and the spa 8 am – 9 pm, Tuesday to Sunday."],
    ["Can I bring guests?", "Four guest visits a year, introduced by you in person."],
    ["Is there parking?", "Yes, valet parking for members and guests."],
  ],
  "Bookings": [
    ["How far ahead can I book?", "Classes, courts and treatments can be booked up to seven days ahead in the members' app."],
    ["What if I need to cancel?", "Please cancel classes 4 hours before and PT, courts or treatments 12 hours before, so another member can use the slot."],
  ],
};
