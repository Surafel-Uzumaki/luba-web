import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function PageLayout() {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Scroll to top smoothly on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden flex flex-col text-[#0E2746] selection:bg-[#0E2746] selection:text-[#FFFFFF]">
      {/* Top Precision Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#0E2746] z-50 origin-left"
        style={{ scaleX }}
      />

      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#0E2746] focus:px-4 focus:py-2 focus:text-[#FFFFFF] focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Full-width sticky Navigation */}
      <Navbar />

      {/* Full-screen / Full-width Main Viewport */}
      <main id="content" className="flex-1 w-full relative">
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="w-full"
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Full-width modern Footer */}
      <Footer />
    </div>
  );
}
