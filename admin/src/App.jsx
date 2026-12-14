// Route map for the standalone NexCraft studio console.
import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import RequireAdmin from "./RequireAdmin";
import RouteLoading from "./components/RouteLoading";
import AdminLayout from "./layout/AdminLayout";

const AdminLoginPage = lazy(() => import("./pages/AdminLoginPage"));
const OverviewPage = lazy(() => import("./pages/OverviewPage"));
const EnquiriesPage = lazy(() => import("./pages/AdminEnquiriesPage"));
const EnquiryDetailPage = lazy(() => import("./pages/EnquiryDetailPage"));
const ContactsPage = lazy(() => import("./pages/AdminContactsPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const ClientsPage = lazy(() => import("./pages/ClientsPage"));
const ClientDetailPage = lazy(() => import("./pages/ClientDetailPage"));
const TeamPage = lazy(() => import("./pages/TeamPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const PortfolioPage = lazy(() => import("./pages/AdminPortfolioPage"));
const TestimonialsPage = lazy(() => import("./pages/AdminTestimonialsPage"));
const FaqsPage = lazy(() => import("./pages/AdminFaqsPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const AuditPage = lazy(() => import("./pages/AuditPage"));
const AuditDetailPage = lazy(() => import("./pages/AuditDetailPage"));
const EstimatorPage = lazy(() => import("./pages/EstimatorPage"));
const PortalPage = lazy(() => import("./pages/PortalPage"));
const BriefAssistantPage = lazy(() => import("./pages/BriefAssistantPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));

function Lazy({ children }) {
  return <Suspense fallback={<RouteLoading />}>{children}</Suspense>;
}

const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <Lazy>
        <AdminLoginPage />
      </Lazy>
    ),
    handle: {
      title: "Sign In | NexCraft Studio Console",
      description: "Sign in to the NexCraft studio console.",
    },
  },
  {
    path: "/",
    element: (
      <RequireAdmin>
        <AdminLayout />
      </RequireAdmin>
    ),
    children: [
      {
        index: true,
        element: (
          <Lazy>
            <OverviewPage />
          </Lazy>
        ),
        handle: {
          title: "Overview | NexCraft Console",
          description: "Executive overview of studio operations.",
        },
      },
      {
        path: "enquiries",
        element: (
          <Lazy>
            <EnquiriesPage />
          </Lazy>
        ),
        handle: {
          title: "Enquiries | NexCraft Console",
          description: "Review and manage project enquiries.",
        },
      },
      {
        path: "enquiries/:id",
        element: (
          <Lazy>
            <EnquiryDetailPage />
          </Lazy>
        ),
        handle: {
          title: "Enquiry detail | NexCraft Console",
          description: "Enquiry brief and CRM workspace.",
        },
      },
      {
        path: "contacts",
        element: (
          <Lazy>
            <ContactsPage />
          </Lazy>
        ),
        handle: {
          title: "Contact messages | NexCraft Console",
          description: "Messages from the public contact form.",
        },
      },
      {
        path: "projects",
        element: (
          <Lazy>
            <ProjectsPage />
          </Lazy>
        ),
        handle: {
          title: "Projects | NexCraft Console",
          description: "Manage delivery projects and workflow.",
        },
      },
      {
        path: "projects/:id",
        element: (
          <Lazy>
            <ProjectDetailPage />
          </Lazy>
        ),
        handle: {
          title: "Project workspace | NexCraft Console",
          description: "Project milestones, tasks and activity.",
        },
      },
      {
        path: "clients",
        element: (
          <Lazy>
            <ClientsPage />
          </Lazy>
        ),
        handle: {
          title: "Clients | NexCraft Console",
          description: "Client directory and relationship history.",
        },
      },
      {
        path: "clients/:id",
        element: (
          <Lazy>
            <ClientDetailPage />
          </Lazy>
        ),
        handle: {
          title: "Client profile | NexCraft Console",
          description: "Client profile and project history.",
        },
      },
      {
        path: "team",
        element: (
          <Lazy>
            <TeamPage />
          </Lazy>
        ),
        handle: {
          title: "Team | NexCraft Console",
          description: "Team workload and assignments.",
        },
      },
      {
        path: "services",
        element: (
          <Lazy>
            <ServicesPage />
          </Lazy>
        ),
        handle: {
          title: "Services | NexCraft Console",
          description: "Manage website service content.",
        },
      },
      {
        path: "portfolio",
        element: (
          <Lazy>
            <PortfolioPage />
          </Lazy>
        ),
        handle: {
          title: "Portfolio | NexCraft Console",
          description: "Draft, review and publish case studies.",
        },
      },
      {
        path: "testimonials",
        element: (
          <Lazy>
            <TestimonialsPage />
          </Lazy>
        ),
        handle: {
          title: "Testimonials | NexCraft Console",
          description: "Manage client feedback and consent.",
        },
      },
      {
        path: "faqs",
        element: (
          <Lazy>
            <FaqsPage />
          </Lazy>
        ),
        handle: {
          title: "FAQs | NexCraft Console",
          description: "Manage the public FAQ page.",
        },
      },
      {
        path: "analytics",
        element: (
          <Lazy>
            <AnalyticsPage />
          </Lazy>
        ),
        handle: {
          title: "Analytics | NexCraft Console",
          description: "Traffic, conversion and pipeline performance.",
        },
      },
      {
        path: "audit",
        element: (
          <Lazy>
            <AuditPage />
          </Lazy>
        ),
        handle: {
          title: "Website audit | NexCraft Console",
          description: "Performance and search audit reports.",
        },
      },
      {
        path: "audit/:id",
        element: (
          <Lazy>
            <AuditDetailPage />
          </Lazy>
        ),
        handle: {
          title: "Audit report | NexCraft Console",
          description: "Website audit results and history.",
        },
      },
      {
        path: "estimator",
        element: (
          <Lazy>
            <EstimatorPage />
          </Lazy>
        ),
        handle: {
          title: "Project estimator | NexCraft Console",
          description: "Guided project scoping and complexity review.",
        },
      },
      {
        path: "portal",
        element: (
          <Lazy>
            <PortalPage />
          </Lazy>
        ),
        handle: {
          title: "Client portal preview | NexCraft Console",
          description: "Preview the future client-facing project portal.",
        },
      },
      {
        path: "brief-assistant",
        element: (
          <Lazy>
            <BriefAssistantPage />
          </Lazy>
        ),
        handle: {
          title: "AI brief assistant | NexCraft Console",
          description: "Structure a project brief for human review.",
        },
      },
      {
        path: "settings",
        element: (
          <Lazy>
            <SettingsPage />
          </Lazy>
        ),
        handle: {
          title: "Settings | NexCraft Console",
          description: "Profile, preferences, roles and website configuration.",
        },
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
