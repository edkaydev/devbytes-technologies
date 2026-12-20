export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://oneshiftagency.tetea.space").replace(/\/$/, "");

export const site = {
  name: "OneShift Agency",
  shortName: "OneShift",
  tagline: "Find the problem. Build the solution.",
  supportingLine: "Make the shift. Move forward.",
  description:
    "OneShift Agency helps businesses identify challenges, improve operations and unlock growth through practical technology-driven solutions.",
  mission:
    "To drive business growth by identifying challenges and delivering practical technology-driven solutions that improve how businesses operate, serve customers and grow.",
  vision:
    "To become a trusted business solutions and technology partner for organisations across Africa.",
  location: {
    city: "Kampala",
    country: "Uganda",
    display: "Kampala, Uganda",
  },
  whatsapp: {
    display: "+256 746 838 046",
    number: "256746838046",
  },
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
} as const;

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const whatsappMessages = {
  general: "Hello OneShift Agency, I'd like to talk about a challenge in my business.",
  consultation: "Hello OneShift Agency, I'd like to request a consultation about my business.",
  growth: "Hello OneShift Agency, I'd like to discuss a growth system for my business.",
  systems: "Hello OneShift Agency, I'd like to discuss a business system or platform.",
  automation: "Hello OneShift Agency, I'd like to discuss AI and automation.",
} as const;

export const navItems = [
  { label: "Approach", href: "#approach" },
  { label: "Solutions", href: "#solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Who We Help", href: "#who-we-help" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function sectionHref(hash: string, homeBase = true) {
  if (hash.startsWith("/")) return hash;
  return homeBase ? hash : `/${hash}`;
}

export type PillarIcon = "growth" | "systems" | "automation";

export interface Pillar {
  id: PillarIcon;
  number: string;
  icon: PillarIcon;
  name: string;
  short: string;
  lead: string;
  problems: string[];
  deliverables: string[];
  cta: { label: string; message: string };
  image?: string;
  alt?: string;
}

export const pillars: Pillar[] = [
  {
    id: "growth",
    number: "01",
    icon: "growth",
    name: "Business Growth",
    short: "Attract the right customers and turn interest into action.",
    lead:
      "We help the right people find your business, understand what you offer and take the next step — with a clear website, focused campaigns and a system for turning interest into enquiries.",
    problems: [
      "Visitors arrive but don't become enquiries.",
      "Leads wait too long for follow-up.",
      "Marketing isn't connected to a clear customer journey.",
    ],
    deliverables: [
      "Digital marketing",
      "Lead generation",
      "Website design and development",
      "Landing pages",
      "Conversion optimisation",
      "Customer acquisition systems",
    ],
    cta: { label: "Discuss a growth system", message: whatsappMessages.growth },
    image: "/assets/oneshift/solutions/growth.webp",
    alt: "A team reviewing a website experience together on a laptop in a bright modern office.",
  },
  {
    id: "systems",
    number: "02",
    icon: "systems",
    name: "Business Systems",
    short: "Capture, organise and manage the work that runs your business.",
    lead:
      "We bring customer information, operations and reporting into systems that are easier to use and depend on — whether that means a new platform or a better use of existing tools.",
    problems: [
      "Customer details are scattered across tools.",
      "Manual work slows the team down.",
      "Management chases updates to see performance.",
    ],
    deliverables: [
      "Custom business software",
      "CRM implementation",
      "Booking and reservation systems",
      "Business management systems",
      "API integrations",
      "Data management and reporting",
    ],
    cta: { label: "Discuss a business system", message: whatsappMessages.systems },
    image: "/assets/oneshift/solutions/systems.webp",
    alt: "A business professional reviewing organised digital records on a laptop in a modern office.",
  },
  {
    id: "automation",
    number: "03",
    icon: "automation",
    name: "AI & Automation",
    short: "Put repetitive work on autopilot and make information easier to act on.",
    lead:
      "We use AI and automation where they genuinely save time — answering common questions, following up promptly, moving information between tools and preparing reports.",
    problems: [
      "Enquiries wait too long for a reply.",
      "Staff spend hours on repetitive admin.",
      "Reports are out of date before they're ready.",
    ],
    deliverables: [
      "AI business assistants",
      "AI customer support",
      "WhatsApp automation",
      "Workflow automation",
      "Automated reporting",
      "Intelligent business processes",
    ],
    cta: { label: "Discuss automation", message: whatsappMessages.automation },
  },
];

export interface ProblemItem {
  title: string;
  copy: string;
}

export const businessProblems: ProblemItem[] = [
  {
    title: "Potential customers are lost through poor follow-up.",
    copy: "No one owns the next step.",
  },
  {
    title: "Business processes depend on repetitive manual work.",
    copy: "People spend their day copying and chasing.",
  },
  {
    title: "Customer information is scattered across different platforms.",
    copy: "Details live in chats, spreadsheets and inboxes.",
  },
  {
    title: "Websites generate traffic but fail to convert visitors.",
    copy: "The path to enquiry isn't clear.",
  },
  {
    title: "Teams use disconnected tools.",
    copy: "Information gets lost between systems.",
  },
  {
    title: "Management lacks visibility into business performance.",
    copy: "Decisions wait on manual reports.",
  },
];

export interface ConnectedStep {
  number: string;
  title: string;
  pillar: string;
  summary: string;
  detail: string;
  capabilities: string[];
}

export const connectedSteps: ConnectedStep[] = [
  {
    number: "01",
    title: "Attract",
    pillar: "Business Growth",
    summary: "Business Growth attracts potential customers.",
    detail: "A clear website, landing pages and campaigns built around the customer's problem.",
    capabilities: ["Website design and development", "Landing pages", "Digital marketing", "Lead generation"],
  },
  {
    number: "02",
    title: "Capture",
    pillar: "Business Systems",
    summary: "Business Systems capture and organise enquiries.",
    detail: "Enquiries land in one place, with the right details and owner.",
    capabilities: ["Enquiry forms", "CRM implementation", "Booking and reservation systems", "API integrations"],
  },
  {
    number: "03",
    title: "Follow up",
    pillar: "AI & Automation",
    summary: "AI & Automation handles appropriate follow-ups.",
    detail: "Routine replies, reminders and handovers happen promptly; your team handles judgement calls.",
    capabilities: ["WhatsApp automation", "AI customer support", "Workflow automation", "AI business assistants"],
  },
  {
    number: "04",
    title: "Understand",
    pillar: "Business Systems",
    summary: "Reporting helps management understand performance.",
    detail: "Leads, follow-ups and outcomes become clear enough to act on.",
    capabilities: ["Data management", "Automated reporting", "Performance dashboards", "Intelligent business processes"],
  },
];

export interface Industry {
  name: string;
  note: string;
  visual?: "real-estate";
  image?: string;
  alt?: string;
}

export const industries: Industry[] = [
  {
    name: "Hospitality",
    note: "Reservations, guest communication and a website that turns interest into bookings.",
    image: "/assets/oneshift/hero/efficient-business-environment.webp",
    alt: "Front desk staff using a tablet while assisting guests in a contemporary hotel lobby.",
  },
  {
    name: "Education",
    note: "Admissions enquiries, student records and clearer communication with parents and learners.",
    image: "/assets/oneshift/website-development/school-website-preview.webp",
    alt: "A school admissions website with campus photography displayed on a laptop.",
  },
  {
    name: "Retail and commerce",
    note: "Storefronts, orders, customer follow-up and loyalty that work as one system.",
    image: "/assets/oneshift/website-development/salon-website-preview.webp",
    alt: "A beauty and wellness brand website with online booking displayed on a reception monitor.",
  },
  {
    name: "Real estate",
    note: "Property listings, enquiry management and follow-up that keeps serious buyers moving.",
    visual: "real-estate",
  },
  {
    name: "Professional services",
    note: "Credible digital experiences, enquiry capture and client workflows that build trust.",
    image: "/assets/oneshift/website-development/corporate-website-preview.webp",
    alt: "A corporate website homepage displayed on a monitor in a modern office.",
  },
  {
    name: "Growing businesses and organisations",
    note: "Connected systems that bring customers, operations and reporting together as you grow.",
    image: "/assets/oneshift/hero/professional-software-dashboard.webp",
    alt: "A clean business operations dashboard displayed on a desktop monitor.",
  },
];

export type ConceptMock = "acquisition" | "crm" | "platform" | "booking" | "assistant" | "workflow";

export interface Concept {
  id: ConceptMock;
  slug: string;
  number: string;
  title: string;
  copy: string;
}

export const concepts: Concept[] = [
  {
    id: "acquisition",
    slug: "customer-acquisition-system",
    number: "01",
    title: "Customer acquisition systems",
    copy: "A connected path from first touch to enquiry — campaigns, landing pages and follow-up working as one.",
  },
  {
    id: "crm",
    slug: "crm-lead-management",
    number: "02",
    title: "CRM and lead management",
    copy: "One place to capture, organise and follow up on every enquiry, with a clear next step for each lead.",
  },
  {
    id: "platform",
    slug: "business-management-platform",
    number: "03",
    title: "Business management platforms",
    copy: "A practical platform for the day-to-day work — bookings, customers, tasks and reporting in one place.",
  },
  {
    id: "booking",
    slug: "booking-reservation-system",
    number: "04",
    title: "Booking and reservation systems",
    copy: "A simple way for customers to book, with availability, confirmations and reminders handled properly.",
  },
  {
    id: "assistant",
    slug: "ai-customer-assistant",
    number: "05",
    title: "AI customer assistants",
    copy: "An assistant that answers common questions, captures details and hands over to your team when needed.",
  },
  {
    id: "workflow",
    slug: "workflow-automation",
    number: "06",
    title: "Workflow automation",
    copy: "Repetitive steps between tools — notifications, updates and handovers — running automatically.",
  },
];

export interface ApproachStep {
  number: string;
  title: string;
  copy: string;
}

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Diagnose",
    copy: "Understand the business, its processes and the problem.",
  },
  {
    number: "02",
    title: "Design",
    copy: "Develop a practical solution based on the business's needs and budget.",
  },
  {
    number: "03",
    title: "Deliver",
    copy: "Implement, integrate, test and train.",
  },
  {
    number: "04",
    title: "Improve",
    copy: "Monitor performance and improve the system where agreed.",
  },
];

export const brandTraits = ["Observant", "Confident", "Practical", "Professional", "Forward-thinking"];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "What does OneShift Agency do?",
    answer:
      "We are a business solutions agency. We diagnose business challenges and deliver practical technology-driven solutions across growth, systems and automation.",
  },
  {
    question: "What types of businesses do you work with?",
    answer:
      "We work with organisations in hospitality, education, retail and commerce, real estate, professional services, and growing businesses. The best fit is a business ready to improve how it operates.",
  },
  {
    question: "Do you build custom business software?",
    answer:
      "Yes. We build custom platforms when an off-the-shelf tool does not fit how your business works — including management, booking and customer systems.",
  },
  {
    question: "Do you implement existing CRM platforms?",
    answer:
      "Yes. We can implement, configure and connect existing CRM platforms, or build a simpler lead-management workflow where that fits better.",
  },
  {
    question: "Can you automate WhatsApp and customer follow-ups?",
    answer:
      "Yes, where it makes sense. We can set up WhatsApp automation, enquiry routing, reminders and follow-up sequences, with human handover where judgement matters.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "Every engagement is scoped around the problem, solution and budget. We provide a clear scope and proposal before work begins, and never recommend more than the problem requires.",
  },
];

export const socialLinks: { label: string; href: string }[] = [];
