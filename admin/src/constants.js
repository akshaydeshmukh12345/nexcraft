// Shared vocabulary for the NexCraft studio console.
import {
  Clapperboard,
  Code2,
  Megaphone,
  Palette,
} from "lucide-react";

export const ENQUIRY_STAGES = [
  { id: "new", label: "New", tone: "amber", hint: "Awaiting first contact" },
  { id: "contacted", label: "Contacted", tone: "sky", hint: "Intro conversation started" },
  { id: "qualified", label: "Qualified", tone: "violet", hint: "Fit confirmed by the team" },
  { id: "proposal", label: "Proposal sent", tone: "gold", hint: "Scope and terms shared" },
  { id: "won", label: "Won", tone: "emerald", hint: "Converted to a project" },
  { id: "lost", label: "Lost", tone: "danger", hint: "Closed without a project" },
];

export const PROJECT_STAGES = [
  { id: "discovery", label: "Discovery", tone: "slate" },
  { id: "proposal", label: "Proposal", tone: "amber" },
  { id: "design", label: "Design", tone: "violet" },
  { id: "development", label: "Development", tone: "sky" },
  { id: "review", label: "Review", tone: "orange" },
  { id: "launch", label: "Launch", tone: "gold" },
  { id: "support", label: "Support", tone: "emerald" },
];

export const CLIENT_STATUSES = [
  { id: "prospect", label: "Prospect", tone: "amber" },
  { id: "active", label: "Active", tone: "emerald" },
  { id: "past", label: "Past client", tone: "slate" },
];

export const TEAM_ROLES = [
  "Studio admin",
  "Strategist",
  "Designer",
  "Developer",
  "Video editor",
  "Marketing",
  "Content",
];

export const CONTACT_STATUSES = [
  { id: "new", label: "New", tone: "amber" },
  { id: "read", label: "Read", tone: "sky" },
  { id: "replied", label: "Replied", tone: "emerald" },
  { id: "closed", label: "Closed", tone: "slate" },
];

// The live public website service catalogue. Kept as read-only reference so
// the console mirrors what the marketing site actually publishes.
export const SERVICE_CATALOG = [
  {
    id: "web-development",
    number: "01",
    category: "Web Development",
    title: "Web Development",
    shortTitle: "DIGITAL EXPERIENCES",
    description:
      "Modern, responsive websites and digital experiences shaped around your brand and goals.",
    overview:
      "Websites, UI/UX implementation, landing pages and digital functionality.",
    details: [
      "Responsive websites",
      "UI/UX implementation",
      "Landing pages",
      "Website functionality",
    ],
    suitableFor:
      "People and organizations looking to establish or improve a digital presence.",
    visual: "web",
    visualLabel: "CODE / BUILD / LAUNCH",
    path: "/services/web-development",
    icon: Code2,
  },
  {
    id: "social-media-marketing",
    number: "02",
    category: "Digital Marketing",
    title: "Social Media & Digital Marketing",
    shortTitle: "BRAND CONNECTIONS",
    description:
      "Creative content and strategic digital activity to help brands connect with their audiences.",
    overview:
      "Social media management, content strategy, campaign planning and brand visibility.",
    details: [
      "Social media management",
      "Content strategy",
      "Social media creatives",
      "Campaign planning",
      "Digital marketing strategy",
    ],
    suitableFor:
      "Brands looking for a considered approach to their digital presence and content.",
    visual: "marketing",
    visualLabel: "REACH / ENGAGE / CONNECT",
    path: "/services/social-media-marketing",
    icon: Megaphone,
  },
  {
    id: "video-editing",
    number: "03",
    category: "Video Editing",
    title: "Video Editing",
    shortTitle: "MOTION & STORYTELLING",
    description:
      "Visual storytelling through thoughtful edits, motion and polished video content.",
    overview:
      "Short-form edits, promotional videos, post-production and motion graphics.",
    details: [
      "Short-form videos and reels",
      "Promotional videos",
      "Video post-production",
      "Motion graphics",
      "Visual storytelling",
    ],
    suitableFor:
      "Teams and creators who have a story or footage they want to shape into video.",
    visual: "video",
    visualLabel: "FRAME / MOTION / STORY",
    path: "/services/video-editing",
    icon: Clapperboard,
  },
  {
    id: "graphic-design",
    number: "04",
    category: "Graphic Design",
    title: "Graphic Designing",
    shortTitle: "VISUAL IDENTITIES",
    description:
      "Purposeful visual communication, identity systems and creative design.",
    overview:
      "Branding, visual identity, social media designs and marketing creatives.",
    details: [
      "Brand identity",
      "Branding assets",
      "Social media designs",
      "Marketing creatives",
      "Typography and visual design",
    ],
    suitableFor:
      "Brands seeking a clear, consistent visual language across their materials.",
    visual: "design",
    visualLabel: "IMAGINE / DESIGN / DEFINE",
    path: "/services/graphic-designing",
    icon: Palette,
  },
];

export const AUDIT_METRICS = [
  { id: "performance", label: "Performance", hint: "Lighthouse performance score" },
  { id: "accessibility", label: "Accessibility", hint: "Lighthouse accessibility score" },
  { id: "bestPractices", label: "Best practices", hint: "Lighthouse best-practices score" },
  { id: "seo", label: "SEO", hint: "Lighthouse SEO score" },
];

export const CORE_VITALS = [
  { id: "lcp", label: "LCP", hint: "Largest Contentful Paint" },
  { id: "inp", label: "INP", hint: "Interaction to Next Paint" },
  { id: "cls", label: "CLS", hint: "Cumulative Layout Shift" },
];

export const ESTIMATE_PROJECT_TYPES = [
  "New website",
  "Website redesign",
  "Brand identity",
  "Social media campaign",
  "Video production",
  "Ongoing retainer",
];

export const ESTIMATE_DESIGN_LEVELS = [
  { id: "template", label: "Template-led", hint: "Adapted from an existing layout" },
  { id: "custom", label: "Custom design", hint: "Original art direction and pages" },
  { id: "premium", label: "Premium experience", hint: "Motion, custom illustration, detail" },
];

export const ESTIMATE_INTEGRATIONS = [
  "CMS",
  "E-commerce",
  "Payments",
  "CRM",
  "Email marketing",
  "Booking",
  "Analytics",
  "Third-party API",
];

export const ESTIMATE_CONTENT_OPTIONS = [
  "We will provide written content",
  "Need copywriting support",
  "Need photography or video",
  "Need brand assets",
];

export const PERMISSION_ROLES = [
  { id: "admin", label: "Administrator", hint: "Available after superadmin approval" },
  { id: "superadmin", label: "Superadmin", hint: "Full access including accounts and publishing" },
];

export const PERMISSION_AREAS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "enquiries", label: "Enquiries & contacts" },
  { id: "content", label: "Website content" },
  { id: "publication", label: "Publish / delete" },
  { id: "accounts", label: "Accounts & global settings" },
];

export const STARTER_PERMISSIONS = {
  admin: { dashboard: "view", enquiries: "edit", content: "edit", publication: "none", accounts: "none" },
  superadmin: { dashboard: "manage", enquiries: "manage", content: "manage", publication: "manage", accounts: "manage" },
};

export function findStage(stages, id) {
  return stages.find((stage) => stage.id === id) || stages[0];
}

export function scoreTone(score) {
  const value = Number(score) || 0;
  if (value >= 90) return "good";
  if (value >= 50) return "warn";
  return "bad";
}

export function serviceById(id) {
  return SERVICE_CATALOG.find((service) => service.id === id) || null;
}

export function initials(name = "") {
  return (
    String(name)
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "NC"
  );
}

export function slugify(value = "") {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
