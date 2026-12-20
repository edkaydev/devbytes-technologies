import type { ConceptMock } from "@/lib/site";

export type ProjectStatus = "completed" | "ongoing" | "concept";
export type ProjectFilter = "all" | ProjectStatus;

export interface ProjectStatusMeta {
  label: string;
  longLabel: string;
  description: string;
}

export const projectStatusMeta: Record<ProjectStatus, ProjectStatusMeta> = {
  completed: {
    label: "Completed",
    longLabel: "Completed project",
    description: "A completed client project, published only when disclosure has been authorised.",
  },
  ongoing: {
    label: "Ongoing",
    longLabel: "Ongoing project",
    description: "A client project currently in progress.",
  },
  concept: {
    label: "Concept",
    longLabel: "Concept demonstration",
    description: "An illustrative concept or demonstration — not a completed client project.",
  },
};

export const projectStatusOrder: ProjectStatus[] = ["completed", "ongoing", "concept"];

export interface ProjectApproachStep {
  title: string;
  description: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectTimelineEntry {
  period: string;
  title: string;
  description: string;
}

export type ProjectVisual =
  | { type: "mockup"; mock: ConceptMock; label: string }
  | { type: "image"; src: string; alt: string };

export type ProjectGalleryItem =
  | { type: "mockup"; mock: ConceptMock; caption: string }
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "diagram"; caption: string };

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  shortDescription: string;
  status: ProjectStatus;
  industry: string;
  solutionType: string;
  services: string[];
  technologies: string[];
  client?: string;
  duration?: string;
  completion?: string;
  year?: string;
  cover: ProjectVisual;
  challenge: {
    summary: string;
    points: string[];
  };
  objectives: string[];
  approach: ProjectApproachStep[];
  solution: {
    summary: string;
    features: ProjectFeature[];
  };
  timeline: ProjectTimelineEntry[];
  results: {
    summary: string;
    points: string[];
    metrics?: ProjectMetric[];
  };
  gallery: ProjectGalleryItem[];
  relatedSlugs: string[];
  published: boolean;
}

const conceptNotice =
  "This is an illustrative concept demonstration created to show how OneShift could approach this type of solution. It is not a completed client project, and no client, engagement timeline, or measured business results are claimed.";

const conceptApproach: ProjectApproachStep[] = [
  {
    title: "Problem framing",
    description: "Define the business problem the concept explores and the outcome it should demonstrate.",
  },
  {
    title: "Workflow mapping",
    description: "Map the customer or operational journey and identify where the concept can remove friction.",
  },
  {
    title: "Interface concept",
    description: "Shape a clear, practical interface around the steps that matter to the business.",
  },
  {
    title: "Concept review",
    description: "Present the demonstration as a discussion tool to test the direction before any build begins.",
  },
];

export const projects: Project[] = [
  {
    slug: "customer-acquisition-system",
    name: "Customer Acquisition System",
    shortDescription:
      "A connected path from first touch to enquiry, bringing campaigns, landing pages and follow-up into one clear journey.",
    status: "concept",
    industry: "Cross-industry",
    solutionType: "Customer acquisition system",
    services: ["Business Growth", "Website design and development", "Landing pages", "Conversion optimisation", "Customer acquisition systems"],
    technologies: [],
    cover: {
      type: "mockup",
      mock: "acquisition",
      label: "Illustrative concept interface for a customer acquisition system.",
    },
    challenge: {
      summary:
        "A business can generate interest and still lose it before an enquiry happens. When campaigns, landing pages and follow-up operate separately, potential customers are left to work out the next step on their own.",
      points: [
        "Interest created by marketing is not captured in a consistent way.",
        "The path from first visit to enquiry is unclear.",
        "Follow-up depends on someone noticing the enquiry and remembering to act.",
      ],
    },
    objectives: [
      "Show how a campaign, landing page and enquiry capture can work as one journey.",
      "Make the next step obvious for a potential customer.",
      "Demonstrate where a new enquiry can trigger a clear follow-up cue.",
    ],
    approach: conceptApproach,
    solution: {
      summary:
        "The concept connects a campaign message to a focused landing page and a simple enquiry step. Once an enquiry is captured, the demonstration shows where the next action would sit, so the business can respond consistently.",
      features: [
        { title: "Campaign-to-page journey", description: "The same clear message carries from the first touch into the landing page." },
        { title: "Focused enquiry capture", description: "A short, simple form keeps the path to action visible and easy to complete." },
        { title: "Follow-up cue", description: "New enquiries are queued so the next step is visible to the business." },
      ],
    },
    timeline: [],
    results: {
      summary:
        "No measured client results or performance statistics are claimed. The concept demonstrates the practical capabilities a connected acquisition system would provide.",
      points: [
        "A clearer path from initial interest to enquiry.",
        "One place to see an enquiry and its next step.",
        "A foundation for connecting marketing activity with follow-up.",
      ],
    },
    gallery: [
      {
        type: "mockup",
        mock: "acquisition",
        caption: "Illustrative concept interface — not a live product or client screenshot.",
      },
      {
        type: "diagram",
        caption: "Illustrative concept blueprint showing how the journey connects.",
      },
    ],
    relatedSlugs: ["crm-lead-management", "workflow-automation"],
    published: true,
  },
  {
    slug: "crm-lead-management",
    name: "CRM and Lead Management",
    shortDescription:
      "A single place to capture, organise and follow up every enquiry, with a clear next step for each lead.",
    status: "concept",
    industry: "Cross-industry",
    solutionType: "CRM and lead management",
    services: ["Business Systems", "CRM implementation", "Custom business software", "Data management and reporting"],
    technologies: [],
    cover: {
      type: "mockup",
      mock: "crm",
      label: "Illustrative concept interface for CRM and lead management.",
    },
    challenge: {
      summary:
        "Enquiries often arrive through several channels and end up in different inboxes, chats and spreadsheets. Without one shared place to track them, it is difficult to know who owns the next step or which leads are waiting.",
      points: [
        "Customer details are spread across disconnected tools.",
        "There is no consistent view of where each enquiry stands.",
        "Follow-up depends on memory instead of a visible process.",
      ],
    },
    objectives: [
      "Bring every enquiry into one organised pipeline.",
      "Give each lead a clear status and next step.",
      "Make it easier for management to see what needs attention.",
    ],
    approach: conceptApproach,
    solution: {
      summary:
        "The concept presents a small, clear pipeline that moves a lead from new enquiry through contact to qualified. Each stage shows what is happening, while the record keeps the details in one place.",
      features: [
        { title: "Shared enquiry record", description: "One place for contact details, source and conversation context." },
        { title: "Pipeline stages", description: "A simple view of new, contacted and qualified leads." },
        { title: "Clear ownership", description: "Each lead shows who is responsible for the next action." },
      ],
    },
    timeline: [],
    results: {
      summary:
        "No measured client results are claimed. The concept demonstrates how a CRM structure can make follow-up more visible and consistent.",
      points: [
        "One shared view of active enquiries.",
        "Fewer details lost between channels.",
        "A clearer picture of where follow-up stands.",
      ],
    },
    gallery: [
      {
        type: "mockup",
        mock: "crm",
        caption: "Illustrative concept interface — not a live product or client screenshot.",
      },
      {
        type: "diagram",
        caption: "Illustrative concept blueprint showing the lead-management stages.",
      },
    ],
    relatedSlugs: ["customer-acquisition-system", "business-management-platform"],
    published: true,
  },
  {
    slug: "business-management-platform",
    name: "Business Management Platform",
    shortDescription:
      "A practical platform that brings everyday operations, bookings, customers and reporting into one organised view.",
    status: "concept",
    industry: "Cross-industry",
    solutionType: "Business management platform",
    services: ["Business Systems", "Business management systems", "Custom business software", "Data management and reporting"],
    technologies: [],
    cover: {
      type: "mockup",
      mock: "platform",
      label: "Illustrative concept interface for a business management platform.",
    },
    challenge: {
      summary:
        "As a business grows, work spreads across more tools, spreadsheets and conversations. Teams duplicate updates, managers chase information, and nobody has a reliable view of what is happening day to day.",
      points: [
        "Teams work in disconnected tools with repeated data entry.",
        "Important updates are shared informally and easily missed.",
        "Management lacks a simple view of current work and performance.",
      ],
    },
    objectives: [
      "Bring core daily work into one understandable system.",
      "Reduce duplicated updates and scattered records.",
      "Give management a clearer view of operations.",
    ],
    approach: conceptApproach,
    solution: {
      summary:
        "The concept shows a straightforward management workspace: a small navigation, key operational summaries and a table of current work. The aim is to make everyday information easy to find without overwhelming the team.",
      features: [
        { title: "One operational view", description: "A focused overview of what is happening across the business." },
        { title: "Customers and bookings", description: "Core records grouped together instead of scattered across tools." },
        { title: "Tasks and ownership", description: "Work is visible with a clear person responsible for the next step." },
        { title: "Reporting overview", description: "Simple summaries that help management spot what needs attention." },
      ],
    },
    timeline: [],
    results: {
      summary:
        "No measured client results are claimed. The concept demonstrates the kind of shared visibility a practical management platform can provide.",
      points: [
        "A single place for day-to-day operational information.",
        "Less duplication between disconnected tools.",
        "A clearer basis for management decisions.",
      ],
    },
    gallery: [
      {
        type: "mockup",
        mock: "platform",
        caption: "Illustrative concept interface — not a live product or client screenshot.",
      },
      {
        type: "diagram",
        caption: "Illustrative concept blueprint showing the core platform modules.",
      },
    ],
    relatedSlugs: ["crm-lead-management", "booking-reservation-system"],
    published: true,
  },
  {
    slug: "booking-reservation-system",
    name: "Booking and Reservation System",
    shortDescription:
      "A simple booking flow for customers, with availability, confirmations and reminders handled in one place.",
    status: "concept",
    industry: "Cross-industry",
    solutionType: "Booking and reservation system",
    services: ["Business Systems", "Booking and reservation systems", "API integrations", "Workflow automation"],
    technologies: [],
    cover: {
      type: "mockup",
      mock: "booking",
      label: "Illustrative concept interface for a booking and reservation system.",
    },
    challenge: {
      summary:
        "When bookings are handled through back-and-forth messages, availability is easy to misread and customer details get scattered. Staff spend time confirming the same information, and customers are left waiting for a clear answer.",
      points: [
        "Availability is checked manually across conversations.",
        "Booking details live in chats rather than one record.",
        "Confirmations and reminders depend on manual follow-up.",
      ],
    },
    objectives: [
      "Make availability and booking simple for customers.",
      "Keep every reservation in one organised record.",
      "Show how confirmations and reminders can happen consistently.",
    ],
    approach: conceptApproach,
    solution: {
      summary:
        "The concept presents a clear date and time selection flow with a visible summary. A reservation is captured as a record, with confirmation and reminder steps shown as part of the same experience.",
      features: [
        { title: "Availability selection", description: "Customers see clear day and time options before confirming." },
        { title: "Reservation capture", description: "Booking details are collected once and stored in one place." },
        { title: "Confirmation and reminders", description: "The concept shows where confirmations and reminders would be triggered." },
        { title: "Central booking record", description: "Staff can see upcoming reservations without searching through chats." },
      ],
    },
    timeline: [],
    results: {
      summary:
        "No measured client results are claimed. The concept demonstrates how a booking flow can reduce back-and-forth and keep reservation details organised.",
      points: [
        "A clearer experience for customers choosing a time.",
        "Booking information kept in one consistent record.",
        "A practical base for confirmations and reminders.",
      ],
    },
    gallery: [
      {
        type: "mockup",
        mock: "booking",
        caption: "Illustrative concept interface — not a live product or client screenshot.",
      },
      {
        type: "diagram",
        caption: "Illustrative concept blueprint showing the reservation flow.",
      },
    ],
    relatedSlugs: ["business-management-platform", "ai-customer-assistant"],
    published: true,
  },
  {
    slug: "ai-customer-assistant",
    name: "AI Customer Assistant",
    shortDescription:
      "A conversational assistant that answers common questions, captures details and hands over to a team when needed.",
    status: "concept",
    industry: "Cross-industry",
    solutionType: "AI customer support",
    services: ["AI & Automation", "AI business assistants", "AI customer support", "WhatsApp automation"],
    technologies: [],
    cover: {
      type: "mockup",
      mock: "assistant",
      label: "Illustrative concept interface for an AI customer assistant.",
    },
    challenge: {
      summary:
        "Customers often ask the same questions and expect a quick reply. When every message depends on a busy team member, response times vary and routine questions take time away from more valuable work.",
      points: [
        "Common questions are answered manually again and again.",
        "First responses can be delayed when the team is busy.",
        "Enquiries need a clear handover when a person is required.",
      ],
    },
    objectives: [
      "Show how routine questions can be handled promptly.",
      "Capture enquiry details in a consistent way.",
      "Keep a clear route to a human team member when needed.",
    ],
    approach: conceptApproach,
    solution: {
      summary:
        "The concept shows a simple conversation experience that handles a common question, offers a useful reply and keeps a handover option visible. It does not claim autonomous handling of complex or sensitive conversations.",
      features: [
        { title: "Common question handling", description: "A focused assistant reply for frequent, straightforward questions." },
        { title: "Enquiry capture", description: "The conversation collects the details needed for a useful follow-up." },
        { title: "Human handover", description: "A clear route to the team when a conversation needs judgement." },
        { title: "Conversation record", description: "The exchange is kept so the team has context when they step in." },
      ],
    },
    timeline: [],
    results: {
      summary:
        "No measured client results or performance claims are made. The concept demonstrates how an assistant can support routine conversations while keeping people in control.",
      points: [
        "Faster handling of repeated, straightforward questions.",
        "More consistent capture of enquiry details.",
        "A clearer boundary between automation and human support.",
      ],
    },
    gallery: [
      {
        type: "mockup",
        mock: "assistant",
        caption: "Illustrative concept interface — not a live product or client screenshot.",
      },
      {
        type: "diagram",
        caption: "Illustrative concept blueprint showing the assistant conversation flow.",
      },
    ],
    relatedSlugs: ["workflow-automation", "crm-lead-management"],
    published: true,
  },
  {
    slug: "workflow-automation",
    name: "Workflow Automation",
    shortDescription:
      "A connected workflow that moves new enquiries through replies, assignment and record updates automatically.",
    status: "concept",
    industry: "Cross-industry",
    solutionType: "Workflow automation",
    services: ["AI & Automation", "Workflow automation", "API integrations", "Automated reporting"],
    technologies: [],
    cover: {
      type: "mockup",
      mock: "workflow",
      label: "Illustrative concept interface for workflow automation.",
    },
    challenge: {
      summary:
        "Repetitive steps between tools quietly consume time. A new enquiry might need a reply, an assignment and a record update — and if each step depends on a person remembering, updates are delayed or missed.",
      points: [
        "The same information is copied between tools manually.",
        "Handovers wait until someone notices a new item.",
        "Records fall out of date when steps are skipped.",
      ],
    },
    objectives: [
      "Show how a trigger can start a clear sequence of actions.",
      "Keep notifications and record updates consistent.",
      "Leave exceptions visible for the team to handle.",
    ],
    approach: conceptApproach,
    solution: {
      summary:
        "The concept maps a simple automation: a new enquiry triggers a reply, the item is assigned, and the record is updated. Each step is visible, so the team can see what ran and where a person may need to step in.",
      features: [
        { title: "Trigger and action flow", description: "A new enquiry starts a defined sequence of steps." },
        { title: "Notification routing", description: "The right person is alerted without manual forwarding." },
        { title: "Record updates", description: "The relevant system is updated as the workflow runs." },
        { title: "Exception handoff", description: "Items that need attention remain visible for the team." },
      ],
    },
    timeline: [],
    results: {
      summary:
        "No measured client results are claimed. The concept demonstrates how repetitive handovers can be made more consistent and visible.",
      points: [
        "Fewer manual steps between connected tools.",
        "More consistent notifications and record updates.",
        "A clearer view of where a process needs human attention.",
      ],
    },
    gallery: [
      {
        type: "mockup",
        mock: "workflow",
        caption: "Illustrative concept interface — not a live product or client screenshot.",
      },
      {
        type: "diagram",
        caption: "Illustrative concept blueprint showing the workflow steps.",
      },
    ],
    relatedSlugs: ["ai-customer-assistant", "customer-acquisition-system"],
    published: true,
  },
];

export const publishedProjects = projects.filter((project) => project.published);

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "completed", label: "Completed" },
  { id: "ongoing", label: "Ongoing" },
  { id: "concept", label: "Concept" },
];

export const conceptProjectNotice = conceptNotice;

export function getProjectBySlug(slug: string) {
  return publishedProjects.find((project) => project.slug === slug);
}

export function getProjectByConceptMock(mock: ConceptMock) {
  return publishedProjects.find(
    (project) => project.cover.type === "mockup" && project.cover.mock === mock,
  );
}

export function getRelatedProjects(project: Project) {
  const related = project.relatedSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is Project => Boolean(item && item.slug !== project.slug));

  if (related.length >= 3) return related.slice(0, 3);

  const fallback = publishedProjects.filter(
    (item) => item.slug !== project.slug && !related.some((existing) => existing.slug === item.slug),
  );

  return [...related, ...fallback].slice(0, 3);
}
