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
  /** Business-to-business supplier: no gift vouchers or children's data, prices before GST, orders instead of bookings. */
  b2b?: boolean;
  /** Fee-based professional firm: fees quoted before GST and no gift vouchers. */
  professional?: boolean;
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
  "car-rentals": {
    booking: "rent a car, book a chauffeur or airport transfer, or ask for a corporate or event quote",
    collect: [
      "Your driving licence, government ID and, for self-drive rentals, the details we need to verify them.",
      "Trip details: pickup and return dates, places, flight numbers and the number of passengers.",
      "Security deposit records, and fuel, charge, kilometre, toll, fine and damage records linked to your rental.",
      "Vehicle location and driving data from the car's tracking system while the car is rented to you.",
    ],
    privacyExtra: {
      id: "vehicle-data",
      title: "Licences and vehicle tracking",
      body: [
        "We check your licence and ID before handing over a self-drive car and keep copies only for as long as the law and our insurer require.",
        "Our cars carry a tracking device for safety, theft recovery and billing of kilometres. We look at this data to help you after a breakdown or accident, to recover a stolen car, or to settle a dispute about your rental, never to market to you.",
        "We share your details with the police, a court, the transport department or our insurer only when the law requires it, or to deal with an accident, a traffic fine or a claim on your rental.",
      ],
    },
    terms: {
      bookings: [
        "A booking is confirmed once we send you a written confirmation by message or email. The car class is guaranteed; a particular model or colour is a preference we try to meet.",
        "Self-drive renters must meet the age and licence rules shown on our website and bring the original licence and ID at handover. We may refuse a car if the documents don't match or the driver isn't fit to drive.",
        "Prices on this website include GST unless stated otherwise. Fuel, charging, extra kilometres, tolls, parking, interstate permits and traffic fines are charged as described in your confirmation.",
      ],
      deposit: "Self-drive rentals need a refundable security deposit, shown in your confirmation, held or collected before handover and released after the car is returned and checked.",
      cancellations: [
        "You can cancel or change a booking free of charge up to 24 hours before pickup unless your confirmation says otherwise. Chauffeur, wedding, event and corporate bookings follow the notice period in your confirmation.",
        { list: ["Late returns are charged by the hour, and after a few hours as an extra day.", "If we can't provide the booked car, we will offer the same class or better at no extra cost, or a full refund.", "If the car breaks down through no fault of yours, we will arrange roadside help and a replacement where we can, and refund the time lost."] },
      ],
      yours: [
        "Drive lawfully and only on roads and routes allowed in your confirmation; no racing, towing or driving under the influence.",
        "Only the drivers named in the booking may drive the car.",
        "Return the car on time, at the agreed place, in the condition it was handed over, with the agreed fuel or charge level.",
        "Report any accident, damage, theft or warning light to us straight away, and to the police where the law requires.",
      ],
      quality: [
        "Every car is cleaned, checked and insured before it is handed over. Damage is covered as described in your confirmation, up to the stated amount you are liable for.",
        "You are responsible for damage, fines and costs caused by misuse or by breaking these terms, as far as the law allows.",
      ],
    },
  },
  clinics: {
    booking: "book an appointment, a test, a home visit or a session",
    collect: [
      "Health information you or your doctor share with us: symptoms, medical history, medicines, allergies, test results, scans and treatment notes.",
      "Details of family members or children you book for, provided by you as their parent or guardian.",
      "Insurance and TPA details, where you ask us to process a cashless or reimbursement claim.",
    ],
    privacyExtra: {
      id: "health-records",
      title: "Your health records",
      body: [
        "Your health information is used only to care for you, to keep the medical records the law requires, and to process insurance claims you ask us to make. It is seen only by the clinicians and staff involved in your care.",
        "We never use health information for marketing, and we never share it with employers, family members or anyone else without your consent, except where the law requires it or where someone's life is at immediate risk.",
        "Medical records are kept for the period required by medical regulations, usually at least three years after your last visit, and longer for children. You can ask for a copy of your records at any time.",
      ],
    },
    terms: {
      bookings: [
        "An appointment is confirmed once we send you a confirmation by message or email. We try hard to run to time; emergencies can occasionally cause delays, and we will tell you if your doctor is running late.",
        "Information on this website is general and is not a substitute for advice from a qualified professional who has examined you. Treatment plans, results and recovery times vary from person to person.",
        "Fees shown on this website are indicative and include taxes where applicable. Your clinician will explain the cost of any test, procedure or treatment plan before it starts.",
      ],
      deposit: "Some procedures and treatment plans need an advance, which is shown in your written estimate and adjusted against your final bill.",
      cancellations: [
        "Please give us at least 4 hours' notice to cancel or move an appointment, so we can offer the slot to someone else. Procedures and packages follow the notice in your estimate.",
        { list: ["Advances are refunded in full if you cancel before the procedure is scheduled; after that, costs already incurred may be deducted.", "If we have to cancel, we will offer the earliest new slot or a full refund.", "If you are unhappy with any part of your care, tell us and we will review it with you."] },
      ],
      yours: [
        "Give us accurate and complete information about your health, medicines and allergies.",
        "Follow the preparation instructions you are given, such as fasting before a test.",
        "Treat our team and other patients with respect.",
        "In an emergency, call 112 or 108, or go to the nearest hospital emergency department.",
      ],
      quality: [
        "Our clinicians are qualified and registered with the relevant councils, and we follow accepted clinical practice and infection-control standards.",
        "We are not responsible for outcomes affected by information withheld from us or by advice not followed, as far as the law allows.",
      ],
    },
  },
  "home-services": {
    booking: "book a visit, an inspection, a quote, a project or a maintenance plan",
    collect: [
      "The address of the property, access instructions, and details about it that you share with us, such as its size, layout and the problem to be fixed.",
      "Photos or videos of the property you send us for a quote, and before-and-after photos our team takes on the job.",
      "For plans and contracts, the schedule of visits and the service history of your appliances and property.",
    ],
    privacyExtra: {
      id: "your-home",
      title: "Your home and your keys",
      body: [
        "Your address and access details are shared only with the team assigned to your job, and only for the time they need them.",
        "If you leave a key or access code with us, it is logged, kept securely and returned or deleted when the job ends.",
        "Photos of your home are used to quote, plan and record the work. We use them in our marketing only if you agree in writing, and never with your address.",
      ],
    },
    terms: {
      bookings: [
        "A booking is confirmed once we send you a confirmation by message or email. We give you an arrival window, and we will tell you if we are running late.",
        "Fixed prices shown on this website cover the work described. If we find something different on site, we explain it and give you a price before doing any extra work.",
        "Larger projects follow a written quote or contract that sets out the scope, the price, the timeline and the payment milestones.",
      ],
      deposit: "Some projects need an advance, which is set out in your written quote and adjusted against the final bill.",
      cancellations: [
        "Please give us at least 12 hours' notice to cancel or move a visit. Projects and plans follow the cancellation terms in your quote or contract.",
        { list: ["Advances are refunded in full if you cancel before materials are ordered or work starts; after that, costs already incurred may be deducted.", "If we have to cancel, we will offer the earliest new slot or a full refund.", "Plans can be cancelled as described on the plan page, with any refund worked out pro rata."] },
      ],
      yours: [
        "Give us safe access to the work area at the agreed time, with water and power where the job needs them.",
        "Tell us about anything that affects safety, such as known leaks, damaged wiring, pets or people with allergies.",
        "Get any society or building permissions that are yours to get, unless we have agreed to handle them.",
      ],
      quality: [
        "Our team members are background-checked and trained, and we use safe, suitable materials for every job.",
        "Workmanship is guaranteed for the period shown for each service. If the same problem comes back within that period, we return to fix it at no charge.",
        "Our guarantee does not cover damage from misuse, from work done by others after us, or from parts and materials you supplied.",
      ],
    },
  },
  "b2b-industrial": {
    b2b: true,
    booking: "request a quote, place an order, open a trade account or book a site visit",
    collect: [
      "Your company name, GST number, billing and delivery addresses, and the names and contact details of the people who order from us.",
      "Drawings, specifications, samples and volumes you share with us for a quote or an order.",
      "For credit accounts, the business documents and references needed for a credit check.",
    ],
    privacyExtra: {
      id: "confidential-information",
      title: "Your drawings and business information",
      body: [
        "Drawings, specifications and commercial details you share are used only to quote, make and deliver your order. They are seen only by the staff who need them.",
        "We do not share your drawings or prices with other customers or suppliers, and we will sign a non-disclosure agreement on request.",
        "We keep order and quality records for the period required by tax law and by our quality system, and then delete or return them.",
      ],
    },
    terms: {
      bookings: [
        "Quotes are valid for the period shown on them. An order is confirmed once we accept your purchase order or written confirmation.",
        "Prices on this website are indicative and exclude GST, freight and insurance unless stated. Your quote or order confirmation sets out the final price.",
        "Technical data, weights and sizes are typical values; the specification agreed in your order is the one that applies.",
      ],
      deposit: "Some orders need an advance, which is shown on your quote. Credit terms are offered to approved accounts only.",
      cancellations: [
        "Orders can be changed or cancelled free of charge until materials are bought or production starts. After that, costs already incurred are charged.",
        { list: ["Made-to-order and custom products cannot be returned unless they are faulty or do not meet the agreed specification.", "Report shortages or transit damage within 48 hours of delivery, with photos.", "If we cannot meet an agreed delivery date, we will tell you as early as possible and agree a new date or cancel without charge."] },
      ],
      yours: [
        "Give us complete, correct drawings, specifications and quantities, and approve samples or first articles promptly.",
        "Provide safe access and unloading at the delivery site, unless we have agreed to handle it.",
        "Pay invoices within the agreed terms.",
      ],
      quality: [
        "Products are made and inspected to the specification agreed in your order, with test reports or certificates where agreed.",
        "If a product does not meet the agreed specification, we will repair, replace or credit it. Our liability is limited to the value of the affected order, as far as the law allows.",
      ],
    },
  },
  "professional-services": {
    professional: true,
    booking: "book a consultation, request a proposal or engage us",
    collect: [
      "Information about your matter, business, finances or project that you share so we can advise you, including documents you send us.",
      "Identity and address documents where the law or our professional rules require us to verify who our clients are.",
      "For job seekers who contact a recruitment firm, your CV and career details, shared with employers only with your permission.",
    ],
    privacyExtra: {
      id: "confidentiality",
      title: "Client confidentiality",
      body: [
        "Everything you tell us about your matter is treated as confidential and is seen only by the people working on it. Where professional privilege or secrecy rules apply, we follow them.",
        "We do not share your information with anyone else without your consent, except where the law or a court requires it.",
        "We keep files for the period our professional rules and tax law require, usually at least eight years, and then destroy them securely.",
      ],
    },
    terms: {
      bookings: [
        "A consultation is confirmed once we send you a confirmation. Before we take on ongoing work, we agree the scope, fees and timelines in writing in an engagement letter or proposal.",
        "Information on this website is general and is not advice for your situation. We are responsible only for advice given to you after we agree to act for you.",
        "We may need to run a conflict check or verify your identity before we can act for you.",
      ],
      deposit: "Some engagements need an advance or a retainer, which is set out in your engagement letter and adjusted against our invoices.",
      cancellations: [
        "Please give us at least 24 hours' notice to cancel or move a consultation. You can end an engagement at any time by writing to us; fees for work already done remain payable.",
        { list: ["Retainers or advances for work not yet done are refunded when an engagement ends.", "If we have to cancel a meeting, we will offer the earliest new time.", "We may stop acting for you where our professional rules require it, and will tell you in writing."] },
      ],
      yours: [
        "Give us complete and accurate information and documents, on time.",
        "Tell us promptly about anything that changes your situation or instructions.",
        "Pay invoices within the agreed terms.",
      ],
      quality: [
        "We carry out every engagement with reasonable care and skill and in line with the rules of our profession.",
        "If you are unhappy with our work, tell the partner or person responsible and we will review it with you.",
        "Our liability is limited as set out in your engagement letter, as far as the law allows.",
      ],
    },
  },
  "coaching-academies": {
    booking: "enrol, book a trial class or register for a test",
    collect: [
      "The student's name, age, school or class, and the parent's or guardian's contact details.",
      "Attendance, test scores, progress notes and, where relevant, photographs or videos of performances and events.",
      "Any medical conditions or allergies you tell us about, so teachers and coaches can keep the student safe.",
    ],
    privacyExtra: {
      id: "students",
      title: "Students and progress records",
      body: [
        "Progress reports, test scores and attendance are shared only with the student and, for students under 18, with their parent or guardian.",
        "We publish a student's name, photograph, results or performance video only with written consent, which you can withdraw at any time.",
        "Records are kept while the student is enrolled and for up to three years afterwards, so we can issue certificates and references, and are then deleted.",
      ],
    },
    terms: {
      bookings: [
        "A seat in a batch, class or programme is confirmed once the registration form is complete and the first fee instalment is paid.",
        "Batch timings, teachers and venues may change occasionally. We will tell you in advance and offer a suitable alternative.",
        "Trial classes and assessments are free unless we say otherwise, and do not reserve a seat.",
      ],
      cancellations: [
        "Fees are payable in advance for the month, term or course shown at enrolment. Classes missed by the student are not refunded, but we will help them catch up where we can.",
        { list: ["If you withdraw, the refund rules shown at enrolment apply; registration fees are not refundable.", "If we cancel a class, we will reschedule it or adjust the fee.", "We may end an enrolment for repeated misconduct or unpaid fees, after telling you in writing."] },
      ],
      yours: [
        "Arrive on time and bring what the class needs.",
        "Treat teachers, coaches and other students with respect.",
        "Tell us about any health condition that affects the student's participation.",
        "Parents or guardians must drop off and collect students under 12 at the agreed times.",
      ],
      quality: [
        "Our teachers and coaches deliver every class with care and follow the published syllabus or plan.",
        "Results in exams, tests, auditions or competitions depend on the student's own effort and are not guaranteed.",
        "If you are unhappy with a class or teacher, tell the centre head and we will put it right.",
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
    ...(text(info.industry).b2b
      ? []
      : [{
          id: "children",
          title: "Children",
          body: ["We collect data about children under 18 only with a parent or guardian's consent, usually when the parent books for them."],
        }]),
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
      body: [`These terms apply when you use this website or ${t.booking} with ${info.legalName}, trading as ${info.business}, at ${info.address}. ${t.b2b ? "By placing an order" : "By booking"}, you agree to them.`],
    },
    { id: "bookings", title: t.b2b ? "Quotes and orders" : "Bookings", body: [...t.terms.bookings, ...[info.deposit ?? t.terms.deposit].filter((x): x is string => !!x)] },
    {
      id: "prices",
      title: "Prices and payment",
      body: [
        t.b2b
          ? "Prices are in Indian Rupees and exclude GST unless stated otherwise. We accept bank transfer, UPI and cards, and we invoice approved accounts on agreed credit terms. The price in your quote or order confirmation is the one you pay."
          : t.professional
          ? "Fees are in Indian Rupees and exclude GST, which is added to every invoice. We accept bank transfer, UPI and cards. The fee agreed in your engagement letter or quote is the one you pay; work outside that scope is quoted separately before we start."
          : "Prices are in Indian Rupees and include GST unless stated otherwise. We accept UPI, debit and credit cards and cash. We may change prices from time to time; the price confirmed at booking is the one you pay.",
      ],
    },
    { id: "cancellations", title: t.b2b ? "Changes, cancellations and returns" : "Cancellations, late arrival and no-shows", body: t.terms.cancellations },
    { id: "yours", title: "What we ask of you", body: [{ list: t.terms.yours }] },
    { id: "quality", title: "If you're not happy", body: t.terms.quality },
    ...(t.b2b || t.professional
      ? []
      : [{
          id: "vouchers",
          title: "Gift vouchers",
          body: ["Gift vouchers are valid for 12 months from purchase, can be used for any service, and can't be exchanged for cash. Lost vouchers can be reissued if you have proof of purchase."],
        }]),
    {
      id: "liability",
      title: "Our responsibility",
      body: [
        t.b2b
          ? "We supply every product and service with reasonable care and skill and to the agreed specification. We are not liable for indirect or consequential losses, such as lost production or profit, as far as the law allows."
          : "We carry out every service with reasonable care and skill. We are not responsible for reactions or results caused by information you didn't share with us, or by not following our advice. Nothing in these terms limits your rights under the Consumer Protection Act, 2019.",
      ],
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
