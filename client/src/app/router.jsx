// Application route map. Every public URL is declared once, here.
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";

import SiteLayout from "./SiteLayout";
import NotFoundPage from "./NotFoundPage";
import HomePage from "../pages/HomePage";

// Public pages
const AboutPage = lazy(() => import("../pages/business/AboutPage"));
const ServicesPage = lazy(() => import("../pages/business/ServicesPage"));
const PortfolioPage = lazy(() => import("../pages/business/PortfolioPage"));
const ReviewsPage = lazy(() => import("../pages/business/ReviewsPage"));
const FaqPage = lazy(() => import("../pages/business/FaqPage"));
const ProcessPage = lazy(() => import("../pages/business/ProcessPage"));
const ContactPage = lazy(() => import("../pages/business/ContactPage"));
const StartProjectPage = lazy(() => import("../pages/business/StartProjectPage"));
const EnquiryConfirmationPage = lazy(
  () => import("../pages/business/EnquiryConfirmationPage"),
);

const WebDevelopment = lazy(() => import("../pages/services/WebDevelopment"));
const SocialMediaMarketing = lazy(
  () => import("../pages/services/SocialMediaMarketing"),
);
const GraphicDesigning = lazy(() => import("../pages/services/GraphicDesigning"));
const VideoEditing = lazy(() => import("../pages/services/VideoEditing"));

const PrivacyPolicyPage = lazy(() => import("../pages/legal/PrivacyPolicyPage"));
const TermsPage = lazy(() => import("../pages/legal/TermsPage"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
        handle: {
          title: "NexCraft | Independent Creative Collective",
          description:
            "NexCraft brings creative thinking, design and technology together to create meaningful digital experiences and brand solutions.",
        },
      },
      {
        path: "about",
        element: <AboutPage />,
        handle: {
          title: "About NexCraft | Creative Collective",
          description:
            "Learn about NexCraft's vision, mission, values and collaborative approach to creative work.",
        },
      },
      {
        path: "services",
        element: <ServicesPage />,
        handle: {
          title: "Services | NexCraft",
          description:
            "Explore NexCraft's capabilities in web development, digital marketing, video editing and graphic design.",
        },
      },
      {
        path: "services/web-development",
        element: <WebDevelopment />,
        handle: {
          title: "Web Development | NexCraft",
          description:
            "Explore NexCraft's web development and digital experience capabilities.",
        },
      },
      {
        path: "services/social-media-marketing",
        element: <SocialMediaMarketing />,
        handle: {
          title: "Digital Marketing | NexCraft",
          description:
            "Explore NexCraft's social media and digital marketing capabilities.",
        },
      },
      {
        path: "services/graphic-designing",
        element: <GraphicDesigning />,
        handle: {
          title: "Graphic Design | NexCraft",
          description:
            "Explore NexCraft's graphic design and visual identity capabilities.",
        },
      },
      {
        path: "services/video-editing",
        element: <VideoEditing />,
        handle: {
          title: "Video Editing | NexCraft",
          description:
            "Explore NexCraft's video editing, post-production and visual storytelling capabilities.",
        },
      },
      {
        path: "work",
        element: <PortfolioPage />,
        handle: {
          title: "Portfolio | NexCraft",
          description:
            "Browse verified NexCraft project stories as approved work becomes available.",
        },
      },
      {
        path: "reviews",
        element: <ReviewsPage />,
        handle: {
          title: "Reviews | NexCraft",
          description:
            "Read verified client feedback when approved testimonials are available.",
        },
      },
      {
        path: "faq",
        element: <FaqPage />,
        handle: {
          title: "FAQs | NexCraft",
          description:
            "Answers about NexCraft's services, project enquiries, scope and creative process.",
        },
      },
      {
        path: "process",
        element: <ProcessPage />,
        handle: {
          title: "Our Process | NexCraft",
          description:
            "Discover NexCraft's collaborative project process, from discovery and planning to delivery.",
        },
      },
      {
        path: "contact",
        element: <ContactPage />,
        handle: {
          title: "Contact NexCraft",
          description:
            "Find current contact options and project enquiry information for NexCraft.",
        },
      },
      {
        path: "start-a-project",
        element: <StartProjectPage />,
        handle: {
          title: "Start a Project | NexCraft",
          description:
            "Share your project goals and service requirements with NexCraft.",
        },
      },
      {
        path: "privacy",
        element: <PrivacyPolicyPage />,
        handle: {
          title: "Privacy Policy Draft | NexCraft",
          description:
            "A draft privacy notice describing the current NexCraft website preview.",
        },
      },
      {
        path: "terms",
        element: <TermsPage />,
        handle: {
          title: "Terms Draft | NexCraft",
          description: "An editable draft of website terms for legal review.",
        },
      },
      {
        path: "enquiry-confirmation",
        element: <EnquiryConfirmationPage />,
        handle: {
          title: "Enquiry Confirmation | NexCraft",
          description:
            "Confirmation for a successfully received project enquiry.",
        },
      },
      {
        path: "*",
        element: <NotFoundPage />,
        handle: {
          title: "Page Not Found | NexCraft",
          description: "The requested NexCraft page could not be found.",
        },
      },
    ],
  },
]);

export default router;
