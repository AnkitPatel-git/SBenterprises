export const site = {
  name: "SB Enterprises",
  legalName: "SB Enterprises",
  tagline: "Reliable Transport. Real Peace of Mind.",
  motto: "Your Transport Partner, Every Mile of the Way.",
  description:
    "SB Enterprises provides dependable Pan-India road transportation for businesses, including full truck load, part load, and commercial cargo movement.",
  url: "https://sbenterprisess.com",
  email: "bishnu@sbenterprisess.com",
  phoneDisplay: "123 4567 890",
  phoneHref: "tel:1234567890",
  addressLines: [
    "2nd Floor, A4 Mitul Industrial Est., Sativali Road",
    "Next to Maruti Sai Service, Vasai East - 401208",
  ],
  address:
    "2nd Floor, A4 Mitul Industrial Est., Sativali Road, Next to Maruti Sai Service, Vasai East - 401208",
  mapsUrl:
    "https://maps.google.com/?q=2nd+Floor+A4+Mitul+Industrial+Est+Sativali+Road+Vasai+East+401208",
  logoSrc: "/brand/logo.png",
  logoWidth: 900,
  logoHeight: 578,
  profilePdf: "/docs/company-profile.pdf",
} as const;

export const ogImage = {
  url: "/images/hero-convoy.jpg",
  width: 1600,
  height: 1068,
  alt: "Freight trucks travelling together on a highway",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/contact/", label: "Contact" },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Enquire",
    body: "Share pickup and delivery locations, cargo type, approximate weight or volume, and preferred date.",
  },
  {
    number: "02",
    title: "Plan",
    body: "We review the requirement and discuss a suitable transport option and quotation.",
  },
  {
    number: "03",
    title: "Coordinate",
    body: "Transportation arrangements are coordinated with communication during the movement.",
  },
  {
    number: "04",
    title: "Deliver",
    body: "The process remains focused on a smooth and professional delivery experience.",
  },
] as const;

export const reasons = [
  {
    title: "Pan-India Focus",
    body: "Transport support for business shipments across destinations in India.",
  },
  {
    title: "FTL & LTL Options",
    body: "Flexible full-load and part-load solutions for different shipment sizes.",
  },
  {
    title: "Customer-First Approach",
    body: "Service discussions centered on cargo, route, and delivery requirements.",
  },
  {
    title: "Clear Communication",
    body: "Straightforward coordination and shipment-related communication.",
  },
  {
    title: "Careful Coordination",
    body: "Attention to pickup planning, movement arrangements, and delivery requirements.",
  },
  {
    title: "Practical Solutions",
    body: "Transport options discussed according to each shipment’s specific needs.",
  },
] as const;

export const enquiryDetails = [
  {
    title: "Pickup and delivery",
    body: "Share the pickup location and delivery destination for the shipment.",
  },
  {
    title: "Cargo type",
    body: "Describe the commercial goods so handling needs can be reviewed.",
  },
  {
    title: "Weight or volume",
    body: "Include an approximate weight or volume to help identify a suitable load option.",
  },
  {
    title: "Preferred date",
    body: "Mention the preferred schedule so pickup and delivery planning can be discussed.",
  },
] as const;

export const faqs = [
  {
    question: "What transport services does SB Enterprises provide?",
    answer:
      "SB Enterprises provides Pan-India road transportation for businesses, including full truck load, part load, commercial cargo, dedicated vehicles, pickup and delivery planning, business logistics, and intercity movement.",
  },
  {
    question: "What details should I share for a transport enquiry?",
    answer:
      "Share the pickup and delivery locations, cargo type, approximate weight or volume, and preferred date so a suitable transport option can be discussed.",
  },
  {
    question: "Do you handle both full truck load and part load shipments?",
    answer:
      "Yes. Full truck load is discussed when a shipment needs the capacity of an entire vehicle. Part load is available for consignments that do not require a full truck.",
  },
  {
    question: "When are vehicle availability and transit timelines confirmed?",
    answer:
      "Vehicle availability, route coverage, cargo acceptance, and transit timelines are confirmed at the time of enquiry.",
  },
  {
    question: "How can I contact SB Enterprises?",
    answer:
      "You can call 123 4567 890, email bishnu@sbenterprisess.com, or send pickup, delivery, and cargo details through the contact page.",
  },
] as const;

export const solutions = [
  {
    title: "Flexible Load Options",
    body: "From a full vehicle requirement to a smaller part-load consignment, we help customers identify an appropriate load option based on cargo volume and route.",
  },
  {
    title: "Route & Shipment Planning",
    body: "Pickup location, delivery destination, cargo details, and preferred timelines are considered during transport planning.",
  },
  {
    title: "Professional Coordination",
    body: "We focus on clear communication and coordinated arrangements for shipment-related discussions and updates.",
  },
  {
    title: "Customer-Focused Support",
    body: "Our service approach is built around understanding requirements, responding to queries, and working towards a smooth delivery experience.",
  },
] as const;
