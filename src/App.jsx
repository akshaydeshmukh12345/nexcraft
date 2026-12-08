// Routes and shared layout for the homepage and service pages.
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layout Components
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Home Page Sections
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Work from "./components/sections/Work";

// Service Pages
import WebDevelopment from "./pages/WebDevelopment";
import SocialMediaMarketing from "./pages/SocialMediaMarketing";
import GraphicDesigning from "./pages/GraphicDesigning";
import VideoEditing from "./pages/VideoEditing";
import PageMeta from "./components/site/PageMeta";

const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const ServicesPage = lazy(() => import("./pages/ServicesPage.jsx"));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage.jsx"));
const ReviewsPage = lazy(() => import("./pages/ReviewsPage.jsx"));
const FaqPage = lazy(() => import("./pages/FaqPage.jsx"));
const ProcessPage = lazy(() => import("./pages/ProcessPage.jsx"));
const ContactPage = lazy(() => import("./pages/ContactPage.jsx"));
const StartProjectPage = lazy(() => import("./pages/StartProjectPage.jsx"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage.jsx"));
const TermsPage = lazy(() => import("./pages/TermsPage.jsx"));
const EnquiryConfirmationPage = lazy(
  () => import("./pages/EnquiryConfirmationPage.jsx"),
);

// Scroll Restoration
import ScrollToTop from "./components/ScrollToTop";

// Home Page
function HomePage() {
  return (
    <>
      <PageMeta
        title="NexCraft | Independent Creative Collective"
        description="NexCraft brings creative thinking, design and technology together to create meaningful digital experiences and brand solutions."
      />
      <main className="home-page">
        <Hero />
        <About />
        <Services />
        <Work />
      </main>
    </>
  );
}

function MetadataPage({ title, description, children }) {
  return (
    <>
      <PageMeta title={title} description={description} />
      {children}
    </>
  );
}

function App() {
  return (
    <>
      {/* Scroll to top whenever route changes */}
      <ScrollToTop />

      {/* Global Navbar */}
      <Navbar />

      {/* Application Routes */}
      <Suspense
        fallback={
          <main className="route-loading" role="status">
            Loading page…
          </main>
        }
      >
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          <Route
            path="/about"
            element={
              <MetadataPage
                title="About NexCraft | Creative Collective"
                description="Learn about NexCraft's vision, mission, values and collaborative approach to creative work."
              >
                <AboutPage />
              </MetadataPage>
            }
          />
          <Route
            path="/services"
            element={
              <MetadataPage
                title="Services | NexCraft"
                description="Explore NexCraft's capabilities in web development, digital marketing, video editing and graphic design."
              >
                <ServicesPage />
              </MetadataPage>
            }
          />
          <Route
            path="/work"
            element={
              <MetadataPage
                title="Portfolio | NexCraft"
                description="Browse verified NexCraft project stories as approved work becomes available."
              >
                <PortfolioPage />
              </MetadataPage>
            }
          />
          <Route
            path="/reviews"
            element={
              <MetadataPage
                title="Reviews | NexCraft"
                description="Read verified client feedback when approved testimonials are available."
              >
                <ReviewsPage />
              </MetadataPage>
            }
          />
          <Route
            path="/faq"
            element={
              <MetadataPage
                title="FAQs | NexCraft"
                description="Answers about NexCraft's services, project enquiries, scope and creative process."
              >
                <FaqPage />
              </MetadataPage>
            }
          />
          <Route
            path="/process"
            element={
              <MetadataPage
                title="Our Process | NexCraft"
                description="Discover NexCraft's collaborative project process, from discovery and planning to delivery."
              >
                <ProcessPage />
              </MetadataPage>
            }
          />
          <Route
            path="/contact"
            element={
              <MetadataPage
                title="Contact NexCraft"
                description="Find current contact options and project enquiry information for NexCraft."
              >
                <ContactPage />
              </MetadataPage>
            }
          />
          <Route
            path="/start-a-project"
            element={
              <MetadataPage
                title="Start a Project | NexCraft"
                description="Share your project goals and service requirements with NexCraft."
              >
                <StartProjectPage />
              </MetadataPage>
            }
          />
          <Route
            path="/privacy"
            element={
              <MetadataPage
                title="Privacy Policy Draft | NexCraft"
                description="A draft privacy notice describing the current NexCraft website preview."
              >
                <PrivacyPolicyPage />
              </MetadataPage>
            }
          />
          <Route
            path="/terms"
            element={
              <MetadataPage
                title="Terms Draft | NexCraft"
                description="An editable draft of website terms for legal review."
              >
                <TermsPage />
              </MetadataPage>
            }
          />
          <Route
            path="/enquiry-confirmation"
            element={
              <MetadataPage
                title="Enquiry Confirmation | NexCraft"
                description="Confirmation for a successfully received project enquiry."
              >
                <EnquiryConfirmationPage />
              </MetadataPage>
            }
          />

          {/* Service Pages */}
          <Route
            path="/services/web-development"
            element={
              <MetadataPage
                title="Web Development | NexCraft"
                description="Explore NexCraft's web development and digital experience capabilities."
              >
                <WebDevelopment />
              </MetadataPage>
            }
          />

          <Route
            path="/services/social-media-marketing"
            element={
              <MetadataPage
                title="Digital Marketing | NexCraft"
                description="Explore NexCraft's social media and digital marketing capabilities."
              >
                <SocialMediaMarketing />
              </MetadataPage>
            }
          />

          <Route
            path="/services/graphic-designing"
            element={
              <MetadataPage
                title="Graphic Design | NexCraft"
                description="Explore NexCraft's graphic design and visual identity capabilities."
              >
                <GraphicDesigning />
              </MetadataPage>
            }
          />

          <Route
            path="/services/video-editing"
            element={
              <MetadataPage
                title="Video Editing | NexCraft"
                description="Explore NexCraft's video editing, post-production and visual storytelling capabilities."
              >
                <VideoEditing />
              </MetadataPage>
            }
          />

          {/* Unknown Routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      {/* Global Footer */}
      <Footer />
    </>
  );
}

export default App;
