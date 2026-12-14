// Grouped module map for the standalone admin console.
import {
  BarChart3,
  Briefcase,
  Calculator,
  FolderKanban,
  GaugeCircle,
  HelpCircle,
  Image,
  Inbox,
  LayoutDashboard,
  MessageSquareQuote,
  MonitorSmartphone,
  Settings,
  Sparkles,
  Users,
  UsersRound,
} from "lucide-react";
import { ADMIN_PERMISSION } from "./permissions";

export const navGroups = [
  {
    label: "Workspace",
    items: [
      {
        label: "Overview",
        to: "/",
        end: true,
        icon: LayoutDashboard,
        requiredPermission: ADMIN_PERMISSION.dashboardRead,
      },
    ],
  },
  {
    label: "Revenue",
    items: [
      {
        label: "Enquiries",
        to: "/enquiries",
        icon: Inbox,
        badgeKey: "enquiries",
        requiredPermission: ADMIN_PERMISSION.enquiriesRead,
      },
      { label: "Clients", to: "/clients", icon: Users },
      { label: "Estimator", to: "/estimator", icon: Calculator },
    ],
  },
  {
    label: "Delivery",
    items: [
      { label: "Projects", to: "/projects", icon: FolderKanban },
      { label: "Team", to: "/team", icon: UsersRound },
      { label: "Client portal", to: "/portal", icon: MonitorSmartphone },
    ],
  },
  {
    label: "Content",
    items: [
      { label: "Services", to: "/services", icon: Briefcase, requiredPermission: ADMIN_PERMISSION.contentRead },
      { label: "Portfolio", to: "/portfolio", icon: Image, requiredPermission: ADMIN_PERMISSION.contentRead },
      { label: "Testimonials", to: "/testimonials", icon: MessageSquareQuote, requiredPermission: ADMIN_PERMISSION.contentRead },
      { label: "FAQs", to: "/faqs", icon: HelpCircle, requiredPermission: ADMIN_PERMISSION.contentRead },
    ],
  },
  {
    label: "Growth",
    items: [
      { label: "Analytics", to: "/analytics", icon: BarChart3, requiredPermission: ADMIN_PERMISSION.dashboardRead },
      { label: "Website audit", to: "/audit", icon: GaugeCircle },
      { label: "AI brief assistant", to: "/brief-assistant", icon: Sparkles },
    ],
  },
  {
    label: "System",
    items: [{ label: "Settings", to: "/settings", icon: Settings }],
  },
];

export const flatNav = navGroups.flatMap((group) =>
  group.items.map((item) => ({ ...item, group: group.label })),
);

export const routeLabels = {
  "": "Overview",
  enquiries: "Enquiries",
  contacts: "Contact messages",
  projects: "Projects",
  clients: "Clients",
  team: "Team",
  services: "Services",
  portfolio: "Portfolio",
  testimonials: "Testimonials",
  faqs: "FAQs",
  analytics: "Analytics",
  audit: "Website audit",
  estimator: "Project estimator",
  portal: "Client portal",
  "brief-assistant": "AI brief assistant",
  settings: "Settings",
  login: "Sign in",
};

export function breadcrumbsFor(pathname) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return [{ label: "Overview", to: "/" }];

  const crumbs = [];
  let path = "";

  segments.forEach((segment, index) => {
    path += `/${segment}`;
    const isId = /^[a-z]+_|^[0-9a-f]{24}$/i.test(segment) && index > 0;
    crumbs.push({
      label: isId
        ? "Detail"
        : routeLabels[segment] ||
          segment.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
      to: path,
    });
  });

  return crumbs;
}
