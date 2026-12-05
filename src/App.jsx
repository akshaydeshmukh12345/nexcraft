import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Work from "./components/sections/Work";

import WebDevelopment from "./pages/WebDevelopment";
import SocialMediaMarketing from "./pages/SocialMediaMarketing";
import GraphicDesigning from "./pages/GraphicDesigning";
import VideoEditing from "./pages/VideoEditing";

import "./App.css";

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Work />
    </main>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<HomePage />} />

        {/* Service Pages */}
        <Route path="/services/web-development" element={<WebDevelopment />} />

        <Route
          path="/services/social-media-marketing"
          element={<SocialMediaMarketing />}
        />

        <Route
          path="/services/graphic-designing"
          element={<GraphicDesigning />}
        />

        {/* Video Editing Page */}
        <Route path="/services/video-editing" element={<VideoEditing />} />

        {/* Unknown URLs redirect to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
