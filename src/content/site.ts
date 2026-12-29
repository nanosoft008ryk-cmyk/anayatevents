export const site = {
  name: "Anayat Events & Catering",
  // The entity name must match the Google Business Profile exactly: search
  // terms in a business name read as keyword stuffing (audit, 30 Dec 2026).
  legalName: "Anayat Events & Catering",
  short: "Anayat Events",
  tagline: "You Think. We Do.",
  category: "Event management company",
  description:
    "Anayat Events & Catering is a luxury event management and catering house in Lahore, designing weddings, celebrations and corporate occasions with an unhurried, editorial hand.",
  rating: { value: "5.0", count: 63 },
  address: {
    // Owner, 23 Dec 2026: the previous address is no longer in use and the
    // new one is still to be confirmed. Until then the business is listed as
    // serving the whole of Lahore, with no street address or coordinates.
    street: "",
    locality: "Lahore",
    region: "Punjab",
    postalCode: "",
    country: "PK",
    full: "Lahore, Punjab, Pakistan",
  },
  // Contact details taken from the business's own published listings (Instagram
  // @anayat_events_catering) and confirmed directly by the business.
  contacts: [
    // Order matches the Google Business Profile: 0321 0333224 is primary.
    {
      name: "Mian Asif",
      display: "0321 033 3224",
      tel: "tel:+923210333224",
      whatsapp: "https://wa.me/923210333224",
    },
    {
      name: "Mian Saif",
      display: "0321 416 9707",
      tel: "tel:+923214169707",
      whatsapp: "https://wa.me/923214169707",
    },
  ],
  phoneDisplay: "0321 033 3224",
  phoneHref: "tel:+923210333224",
  phoneE164: "+92 321 0333224",
  whatsappDisplay: "0321 033 3224",
  whatsappHref: "https://wa.me/923210333224",
  instagram: "https://www.instagram.com/anayat_events_catering/",
  /** Published enquiry address. Setting this lights up the mailto: submission
   *  route in the proposal modal, the enquiry letter and the journal invite,
   *  and adds `email` to the LocalBusiness / ContactPoint markup.
   *  Keep this identical to the address on the Google Business Profile — NAP
   *  consistency is what ties the two records together. */
  email: "miansaif953@gmail.com" as string,
  emailHref: "mailto:miansaif953@gmail.com",

  hours: "Open daily, 12:00 PM – 10:00 PM",
  hoursSchema: ["Mo-Su 12:00-22:00"],
  /** Canonical Google Business Profile link (opens the verified listing). */
  mapsUrl: "https://maps.app.goo.gl/Ss3oQGNPi72YhEu39",
  /** Direct "write a review" deep link for the Google Business Profile. */
  reviewUrl: "https://g.page/r/CSTvh8Mt67BeEBM/review",
  facebook: "https://www.facebook.com/anayatevents",
  mapEmbed: "https://www.google.com/maps?q=Lahore,+Pakistan&output=embed",
  founded: "2016",
  serviceArea: "All of Lahore",
  /** Named neighbourhoods served — used verbatim in LocalBusiness areaServed. */
  areaServedList: [
    "DHA Lahore",
    "Bahria Town Lahore",
    "Gulberg Lahore",
    "Johar Town Lahore",
    "Model Town Lahore",
    "Cantt & Askari Lahore",
    "Green Acres Lahore",
  ],
  responseTime: "Within 12 working hours",
};

export const consultationSteps = [
  {
    step: "01",
    title: "The Enquiry",
    body: "Share your date, guest count and the feeling you want the evening to leave behind. A single planner reads every enquiry — never a queue, never a form robot.",
  },
  {
    step: "02",
    title: "The Conversation",
    body: "We meet at the farmhouse or over a call. We listen more than we present. By the end we know your families, your constraints and your non-negotiables.",
  },
  {
    step: "03",
    title: "The Proposal",
    body: "A designed document: floor plans, elevation sketches, palette, floral schedule, menu direction and a transparent investment range. One revision round is included as standard.",
  },
  {
    step: "04",
    title: "The Build",
    body: "Production begins weeks out. Fabrication, florals, lighting design, kitchen trials. You receive a weekly note; nothing is a surprise on the day.",
  },
  {
    step: "05",
    title: "The Evening",
    body: "A full crew on site from dawn. You arrive as a guest at your own celebration — which is the only measure of a plan that worked.",
  },
];

export const stats = [
  { value: "5.0", label: "Google rating", sub: "63 verified reviews" },
  { value: "500+", label: "Celebrations delivered", sub: "Since 2016" },
  { value: "11", label: "Service areas", sub: "Across Lahore" },
  { value: "40+", label: "In-house crew", sub: "Design, floral, kitchen" },
];
