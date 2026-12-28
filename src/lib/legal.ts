import type { CategorySlug } from "@/types/template";
import type { SiteInfo } from "@/types/site";

/*
 * Privacy policy and terms for the fictional businesses, written for India (Digital Personal Data Protection Act,
 * 2023; Information Technology Act, 2000) and adjusted per industry. Every website lays the sections out in its own
 * design. They are realistic starting points for a client's real policy, not legal advice.
 */

export type LegalBlock = string | { list: string[] };
export type LegalSection = { id: string; title: string; body: LegalBlock[] };

type IndustryText = {
  /** What a customer does with the business, e.g. "book an appointment". */
  booking: string;
  /** Extra personal data this kind of business handles. */
  collect: string[];
  /** Extra privacy section, if the industry needs one. */
  privacyExtra?: LegalSection;
  /** Booking, cancellation and conduct rules. */
  terms: { bookings: LegalBlock[]; deposit?: string; cancellations: LegalBlock[]; yours: string[]; quality: LegalBlock[] };
};

const INDUSTRY: Partial<Record<CategorySlug, IndustryText>> & { default: IndustryText } = {
  "beauty-salons": {
    booking: "book an appointment",
    collect: [
      "Hair, skin and nail history you share at consultation, such as allergies, sensitivities, recent treatments and medication that affects treatment (for example isotretinoin or blood thinners).",
      "Patch-test dates and results, colour formulas and treatment notes, so the next visit starts where the last one ended.",
      "Before-and-after photographs, only if you agree to them being taken.",
    ],
    privacyExtra: {
      id: "photos",
      title: "Photographs and your hair or skin notes",
      body: [
        "Treatment notes and allergy information are health-related, so we keep them only on our booking system, visible to the artist treating you and the salon manager.",
        "We photograph your hair, skin or nails only with your permission. Photographs used for our own records stay private. We never post a photograph of you on social media or in our portfolio unless you have said yes to that specific photograph, and you can ask us to take it down at any time.",
      ],
    },
    terms: {
      bookings: [
        "Appointments can be booked by phone, WhatsApp, this website or in person. A booking is confirmed once we send you a confirmation message.",
        "Colour, chemical and bridal services may need a consultation first. Prices on this website are starting prices; your artist confirms the final price after consultation and before starting.",
      ],
      deposit: "Bridal and occasion bookings are held with a non-refundable deposit of 25% of the package price, which is adjusted against the final bill.",
      cancellations: [
        "Please give us at least 24 hours' notice to cancel or move an appointment, and 30 days' notice for bridal bookings.",
        { list: ["Less than 24 hours' notice, or not arriving: we may charge 50% of the booked service.", "More than 15 minutes late: we may shorten the service so the next guest isn't kept waiting, at the full price, or move you to the next free slot.", "Bridal bookings cancelled less than 30 days before the date: the deposit is kept."] },
      ],
      yours: [
        "Tell us about allergies, sensitivities, pregnancy, skin conditions and medication before your service. We may decline or postpone a treatment if it isn't safe.",
        "Take a patch test at least 48 hours before any colour, lash or brow tint service when we ask for one. We will not carry out these services without a valid patch test.",
        "Follow the aftercare advice your artist gives you.",
        "Children under 16 must be accompanied by a parent or guardian.",
      ],
      quality: [
        "If you are unhappy with a service, tell us within 7 days. We will look at it with you and, where the result isn't what was agreed, correct it free of charge with the same artist or another of your choice.",
        "We cannot offer refunds for services already carried out, or for results affected by not following aftercare advice or by home colouring after the visit.",
      ],
    },
  },
  "plumbers-electricians": {
    booking: "book a visit or request a quote",
    collect: [
      "The address of the property, access instructions (gate codes, lift or society rules) and the best times to visit.",
      "Photographs or videos of the problem that you send us, and photographs our technician takes of the work before and after.",
      "Details of the job: the fault, parts used, test readings and any warranty registered in your name.",
    ],
    privacyExtra: {
      id: "visits",
      title: "Visits to your home or site",
      body: [
        "Your address and access details are shared only with the technician assigned to your job and our dispatch team, and only for as long as the job is open.",
        "Technicians photograph the work so we can quote, check quality and honour warranties. These photographs stay in your job file. We never show a photograph of your home in our marketing without your written permission, and never one that shows your address, people or belongings.",
      ],
    },
    terms: {
      bookings: [
        "Visits can be booked by phone, WhatsApp or this website. A booking is confirmed once we send you the visit window and the technician's name.",
        "A call-out or inspection fee applies where stated. We diagnose the problem and give you a written quote before any work starts; nothing is charged beyond the call-out fee without your approval.",
        "Prices on this website are starting prices. The final price depends on the site, the parts needed and the work involved, and is always agreed with you first.",
      ],
      deposit: "Larger jobs that need materials to be ordered (for example rewiring, solar systems or bathroom refits) may need an advance, stated in your quote and adjusted against the final bill.",
      cancellations: [
        "Please give us at least 4 hours' notice to cancel or move a visit, and 48 hours for scheduled projects.",
        { list: ["If our technician arrives and cannot get access, the call-out fee may be charged.", "Materials ordered specially for your job can be returned only where the supplier accepts the return; any restocking charge is passed on at cost."] },
      ],
      yours: [
        "Give us safe access to the work area, and tell us about any hazards we should know of, such as damaged wiring, asbestos sheets, structural cracks or pets.",
        "Get any society or landlord permission the work needs before our visit.",
        "Do not use an installation that our technician has marked unsafe until it has been repaired.",
      ],
      quality: [
        "Our workmanship is guaranteed for the period stated on your invoice. If the same fault returns within that period, we come back and fix it free of charge.",
        "Parts and appliances carry their manufacturer's warranty, which we register in your name where possible. The workmanship guarantee does not cover damage from misuse, later work by others, or faults in parts of the system we did not work on.",
      ],
    },
  },
  "car-workshops": {
    booking: "book a service, repair or inspection",
    collect: [
      "Your vehicle's registration number, make, model, odometer reading and, where you share them, its service history and insurance details.",
      "Photographs and videos of your vehicle that our technicians take at check-in and during the work, and the diagnostic readings from your vehicle.",
      "Pick-up and drop addresses if you use our collection service, and the name of anyone you authorise to hand over or collect the vehicle.",
    ],
    privacyExtra: {
      id: "vehicles",
      title: "Your vehicle and its data",
      body: [
        "Check-in photographs and diagnostic readings are kept in your job card so we can show you what we found, honour warranties and settle any question about the vehicle's condition. We never use a photograph of your vehicle in marketing in a way that shows its number plate, without your written permission.",
        "If your claim involves an insurer, we share the job card, photographs and estimates with that insurer only, and only for that claim.",
      ],
    },
    terms: {
      bookings: [
        "Services and repairs can be booked by phone, WhatsApp or this website. A booking is confirmed once we send you the date, time and job card number.",
        "We inspect the vehicle and give you an estimate before any work starts. Additional work found during the job is done only after you approve it by phone, message or in the app.",
        "Prices on this website are starting prices for the stated vehicle category. The final price depends on your vehicle, the parts needed and the work involved.",
      ],
      deposit: "Major repairs, body work and parts that must be specially ordered may need an advance, stated on your estimate and adjusted against the final invoice.",
      cancellations: [
        "Please give us at least 4 hours' notice to cancel or move a booking. Pick-up appointments missed without notice may be charged the pick-up fee.",
        { list: ["Vehicles not collected within 3 days of our telling you they are ready may be charged a daily parking fee, stated on your job card.", "Parts ordered specially for your vehicle can be returned only where the supplier accepts the return; any restocking charge is passed on at cost."] },
      ],
      yours: [
        "Remove valuables from the vehicle before handing it over; we are not responsible for items left inside.",
        "Tell us about any known faults, warning lights or previous accident repairs.",
        "Make sure the vehicle's registration and insurance are valid when we road-test it or drive it under our collection service.",
      ],
      quality: [
        "Our workmanship is guaranteed for the period or distance stated on your invoice. If the same fault returns within that period, we inspect and fix it free of charge.",
        "Parts carry their manufacturer's warranty. The workmanship guarantee does not cover damage from accidents, misuse, later work by others, or parts of the vehicle we did not work on.",
      ],
    },
  },
  "gyms-fitness": {
    booking: "book a class, trial or training session",
    collect: [
      "Health and fitness information you share at your assessment, such as injuries, medical conditions, pregnancy, medication that affects exercise, and your goals.",
      "Body measurements, weight, body-composition readings, performance results and, only if you agree, progress photographs.",
      "Class bookings, attendance and check-in times, and an emergency contact's name and phone number.",
    ],
    privacyExtra: {
      id: "health",
      title: "Your health and progress records",
      body: [
        "Health questionnaires, injury notes and body measurements are sensitive, so we keep them on our member system, visible only to your coach or trainer and the studio manager, and use them only to keep your training safe and track your progress.",
        "Progress photographs stay private unless you say yes, in writing, to a specific photograph being used in our marketing, and you can ask us to take it down at any time. We never share your health information with employers, insurers or brands.",
      ],
    },
    terms: {
      bookings: [
        "Memberships, class packs and sessions can be bought at the front desk, by phone or on this website. A booking is confirmed once we send you a confirmation by message or email.",
        "Before your first session you must complete our health questionnaire. Where you have a medical condition, injury or are pregnant, we may ask for your doctor's clearance before you train.",
        "Prices on this website are current rates. We give at least 30 days' notice before changing the price of an active membership.",
      ],
      deposit: "Memberships and class packs are paid in advance. Personal-training packs are valid for the period stated when you buy them.",
      cancellations: [
        "Please cancel a group class at least 4 hours before it starts, and a personal-training session or small-group equipment class (such as reformer Pilates) at least 12 hours before, unless your booking confirmation states otherwise. Late cancellations and no-shows use up that class or session.",
        { list: ["Memberships can be frozen for the period stated on your plan, for travel or medical reasons.", "Monthly memberships can be cancelled with 30 days' notice. Fees already paid for a fixed-term plan are refundable only where the law requires, or for medical reasons with a doctor's certificate."] },
      ],
      yours: [
        "Tell your coach about any injury, illness, pregnancy or change in your health before you train.",
        "Follow your coach's instructions, use equipment only as shown, and stop and tell us if you feel pain, dizziness or discomfort.",
        "Wear suitable clothing and shoes, wipe down equipment after use, and respect other members and staff.",
      ],
      quality: [
        "Our coaches are trained and qualified for the classes and sessions they lead, and we maintain our equipment regularly.",
        "Exercise carries a risk of injury. We are not responsible for injuries caused by not following instructions, hiding a health condition, or using equipment unsupervised in a way we did not show you. Results vary from person to person and are not guaranteed.",
      ],
    },
  },
  boutiques: {
    booking: "book a styling or fitting appointment, or place an order",
    collect: [
      "Your measurements, sizes, fit preferences and, for made-to-order pieces, design notes, sketches and fabric choices.",
      "Your order and appointment history, delivery address, and the occasions or dates you are shopping for.",
      "Photographs from fittings, taken only with your permission, so our tailors can check the fit.",
    ],
    privacyExtra: {
      id: "fittings",
      title: "Your measurements and fitting photos",
      body: [
        "Measurements and fitting photographs are kept on our order system and shared only with the tailors and karigars working on your piece. We delete fitting photographs once your order is delivered and any alterations are done, unless you ask us to keep them for future orders.",
        "We never post photographs of you wearing our pieces, including at your wedding or event, unless you say yes in writing, and you can ask us to take any photograph down at any time.",
      ],
    },
    terms: {
      bookings: [
        "You can shop in store, book a styling or fitting appointment, or order by phone, message or this website. An order is confirmed once we send you a confirmation with the price, delivery date and any deposit.",
        "Colours on screen can differ slightly from the fabric. Handloom, hand-dyed and hand-embroidered pieces vary a little from piece to piece; this is a mark of handwork, not a defect.",
        "Prices on this website are current prices and include GST unless stated otherwise.",
      ],
      deposit: "Made-to-order and customised pieces need an advance, usually 50% of the price, before we cut fabric. The balance is due before delivery.",
      cancellations: [
        "Please give at least 24 hours' notice to change or cancel an appointment. A made-to-order piece can be cancelled before fabric is cut for a full refund of the advance; after that, the advance covers work already done and is not refundable.",
        { list: ["Ready-to-wear pieces can be exchanged or returned within 7 days of purchase or delivery, unworn, unwashed and with tags attached.", "Made-to-order, altered, customised and sale pieces cannot be returned, but we will put right any fault in our work or a fit problem against the measurements we took.", "Refunds go back to the original payment method within 7 working days of us receiving the piece."] },
      ],
      yours: [
        "Give us accurate measurements, or come in for a fitting, and tell us your event date when you order.",
        "Collect or accept delivery of your order within 30 days of it being ready, or let us know if you need us to hold it longer.",
        "Follow the care instructions on the label; damage from washing or wear against those instructions is not a fault.",
      ],
      quality: [
        "We check every piece before it leaves us and offer one free alteration on made-to-order pieces within 30 days of delivery.",
        "We are not responsible for delays caused by late measurements, design changes after cutting, or courier delays outside our control, but we will always tell you as soon as we know.",
      ],
    },
  },
  restaurants: {
    booking: "reserve a table, book a private event, or order for delivery or takeaway",
    collect: [
      "Your reservation details: date, time, party size, seating preferences and the occasion, if you tell us.",
      "Allergies and dietary needs you share with us, so the kitchen can prepare your food safely.",
      "Delivery address and order history for takeaway and delivery orders.",
    ],
    privacyExtra: {
      id: "allergies",
      title: "Allergies and dietary information",
      body: [
        "Allergy and dietary information is shared only with the staff serving you and the kitchen preparing your food, and is kept with your reservation so we remember it next time, unless you ask us to delete it.",
        "We never use this information for marketing.",
      ],
    },
    terms: {
      bookings: [
        "A reservation is confirmed once we send you a confirmation by message or email. We hold tables for 15 minutes after the booked time; after that we may give the table to waiting guests.",
        "Menus, dishes and prices on this website can change with the season and the market. Prices include GST unless stated otherwise; a service charge, where we add one, is optional and shown on your bill.",
        "Please tell us about any allergies when you book and again when you order. Our kitchen handles common allergens, including nuts, gluten, dairy, eggs, soy and shellfish, and we cannot guarantee any dish is completely free of traces.",
      ],
      deposit: "Large groups, set menus and private events may need an advance, shown in your confirmation, which is adjusted against your final bill.",
      cancellations: [
        "Please give us at least 4 hours' notice to cancel or change a table reservation, and 72 hours' notice for groups and private events. Classes, workshops, made-to-order cakes and subscriptions follow the notice shown on our website or in your confirmation.",
        { list: ["Group and event advances are refunded in full with 72 hours' notice; with less notice we may keep the advance to cover food already prepared.", "Delivery orders can be cancelled until the kitchen starts preparing them.", "If something is wrong with your food, tell us while you're with us, or within 2 hours for delivery, and we will replace it or refund it."] },
      ],
      yours: [
        "Arrive on time and let us know if you'll be late or your party size changes.",
        "Tell us about allergies and dietary needs before you order.",
        "Treat our team and other guests with respect. We may refuse service to anyone who is abusive or intoxicated.",
      ],
      quality: [
        "We cook every dish to order from fresh ingredients and take food safety seriously.",
        "We are not responsible for delivery delays caused by traffic, weather or delivery partners, but we will always tell you as soon as we know.",
      ],
    },
  },
  default: {
    booking: "make a booking or enquiry",
    collect: [],
    terms: {
      bookings: ["A booking or order is confirmed once we send you a written confirmation by message or email."],
      cancellations: ["Please give us at least 24 hours' notice to cancel or change a booking. Late cancellations may be charged as described in your confirmation."],
      yours: ["Give us accurate information when you book.", "Treat our team and other customers with respect."],
      quality: ["If something isn't right, tell us within 7 days and we will put it right where the problem is ours."],
    },
  },
};

const text = (industry: CategorySlug) => INDUSTRY[industry] ?? INDUSTRY.default;

export function privacyPolicy(info: SiteInfo): LegalSection[] {
  const t = text(info.industry);
  return [
    {
      id: "who",
      title: "Who we are",
      body: [
        `This policy explains how ${info.legalName} ("${info.business}", "we") collects and uses personal data when you visit our website, ${t.booking} or visit us at ${info.address}.`,
        "We are the Data Fiduciary for this information under the Digital Personal Data Protection Act, 2023.",
      ],
    },
    {
      id: "collect",
      title: "What we collect",
      body: [
        { list: [
          "Your name, phone number and email address when you contact us or book.",
          "Booking details: the service, date, time and any notes you add.",
          ...t.collect,
          "Payment records such as the amount, method and date. Card and UPI payments are handled by our payment provider; we never see or store full card numbers.",
          "Basic technical data when you use this website, such as browser type and pages visited, collected through essential cookies.",
        ] },
      ],
    },
    {
      id: "use",
      title: "How we use it",
      body: [
        { list: [
          "To confirm, remind you about and manage your bookings.",
          "To provide the service safely and keep a record of what we did.",
          "To answer your questions and handle complaints.",
          "To send offers and news, only if you have opted in. Every message tells you how to stop them.",
          "To meet our legal obligations, such as tax and accounting records.",
        ] },
        "We do not sell your personal data, and we do not use it for automated decisions about you.",
      ],
    },
    ...(t.privacyExtra ? [t.privacyExtra] : []),
    {
      id: "share",
      title: "Who we share it with",
      body: [
        "Only with service providers that help us run the business, under contracts that require them to protect it: our booking and messaging software, payment provider, website host and accountants. We also share data where the law requires us to, for example with tax authorities.",
      ],
    },
    {
      id: "keep",
      title: "How long we keep it",
      body: [
        "Booking and treatment records are kept for 3 years after your last visit, so we can look after you if you return or raise a concern. Accounting records are kept for 8 years, as the law requires. Enquiries that don't lead to a booking are deleted after 12 months.",
      ],
    },
    {
      id: "security",
      title: "Keeping it safe",
      body: ["Access to your data is limited to the staff who need it, protected by individual logins. Our systems are encrypted in transit, and paper records, if any, are kept locked."],
    },
    {
      id: "rights",
      title: "Your rights",
      body: [
        "You can ask us to:",
        { list: ["Tell you what personal data we hold about you and how we use it.", "Correct or complete it.", "Delete it, unless we must keep it by law.", "Stop sending you marketing, at any time.", "Withdraw a consent you gave, such as for photographs."] },
        `Write to ${info.email}. We will reply within 30 days. You can also nominate someone to exercise these rights on your behalf.`,
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      body: ["This website uses only the cookies it needs to work and to remember your choices. We do not use advertising cookies. You can block cookies in your browser settings; some parts of the site may then stop working."],
    },
    {
      id: "children",
      title: "Children",
      body: ["We collect data about children under 18 only with a parent or guardian's consent, usually when the parent books for them."],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [`We may update this policy. The date at the top shows when it last changed: ${info.updated}.`],
    },
    {
      id: "contact",
      title: "Questions and complaints",
      body: [
        `Our Grievance Officer is the manager of ${info.business}, reachable at ${info.email} or ${info.phone}, ${info.address}. If you're not satisfied with our answer, you may complain to the Data Protection Board of India.`,
      ],
    },
  ];
}

export function termsAndConditions(info: SiteInfo): LegalSection[] {
  const t = text(info.industry);
  return [
    {
      id: "about",
      title: "About these terms",
      body: [`These terms apply when you use this website or ${t.booking} with ${info.legalName}, trading as ${info.business}, at ${info.address}. By booking, you agree to them.`],
    },
    { id: "bookings", title: "Bookings", body: [...t.terms.bookings, ...[info.deposit ?? t.terms.deposit].filter((x): x is string => !!x)] },
    {
      id: "prices",
      title: "Prices and payment",
      body: ["Prices are in Indian Rupees and include GST unless stated otherwise. We accept UPI, debit and credit cards and cash. We may change prices from time to time; the price confirmed at booking is the one you pay."],
    },
    { id: "cancellations", title: "Cancellations, late arrival and no-shows", body: t.terms.cancellations },
    { id: "yours", title: "What we ask of you", body: [{ list: t.terms.yours }] },
    { id: "quality", title: "If you're not happy", body: t.terms.quality },
    {
      id: "vouchers",
      title: "Gift vouchers",
      body: ["Gift vouchers are valid for 12 months from purchase, can be used for any service, and can't be exchanged for cash. Lost vouchers can be reissued if you have proof of purchase."],
    },
    {
      id: "liability",
      title: "Our responsibility",
      body: ["We carry out every service with reasonable care and skill. We are not responsible for reactions or results caused by information you didn't share with us, or by not following our advice. Nothing in these terms limits your rights under the Consumer Protection Act, 2019."],
    },
    {
      id: "website",
      title: "Using this website",
      body: ["The text, photographs and design of this website belong to us or our licensors and may not be copied for commercial use. We try to keep the information here accurate, but services, timings and prices may change without notice."],
    },
    { id: "law", title: "Governing law", body: [`These terms are governed by the laws of India. Any dispute will be handled by the courts of ${info.city}.`] },
    {
      id: "contact",
      title: "Contact",
      body: [`Questions about these terms: ${info.email} or ${info.phone}. Last updated ${info.updated}.`],
    },
  ];
}
