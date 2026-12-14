// Public site shell: navigation, routed page, and footer.
import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ScrollToTop from "../components/layout/ScrollToTop";
import RouteLoading from "../components/layout/RouteLoading";
import PageTransition from "../lib/motion/PageTransition";
import RouteMeta from "./RouteMeta";

export default function SiteLayout() {
  const { pathname } = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<RouteLoading />}>
        <PageTransition key={pathname}>
          <RouteMeta />
          <Outlet />
        </PageTransition>
      </Suspense>
      <Footer />
    </MotionConfig>
  );
}
