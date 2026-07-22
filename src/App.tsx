import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import LoadingOverlay from "./components/LoadingOverlay";

// Import pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

// Helper component to scroll to top on path changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant" as any, // "instant" bypasses any page-to-page smooth scrolling delays
    });
  }, [pathname]);

  return null;
}

// Page transition variants for premium Apple-like feel
const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1], // Ultra smooth Apple-like cubic-bezier easeOut
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.35,
      ease: [0.7, 0, 0.84, 0], // Clean easeIn for exits
    },
  },
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        className="w-full flex flex-col flex-grow"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          {/* Fallback routing */}
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const init = async () => {
      try {
        if (document.fonts) {
          await document.fonts.ready;
        }
      } catch (e) {
        console.warn("Fonts loading failed", e);
      }

      if (active) {
        // Small delay to make sure elements are fully painted and video starts
        setTimeout(() => {
          setIsLoading(false);
        }, 850);
      }
    };

    if (document.readyState === "complete") {
      init();
    } else {
      const handleLoad = () => {
        init();
      };
      window.addEventListener("load", handleLoad);
      return () => {
        active = false;
        window.removeEventListener("load", handleLoad);
      };
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />
      
      {/* Brand-aligned Cinematic Loading Overlay */}
      <AnimatePresence mode="wait">
        {isLoading && <LoadingOverlay />}
      </AnimatePresence>
      
      {/* Visual Enhancers */}
      <CustomCursor />
      <div className="film-grain" />

      <div className="relative min-h-screen bg-bg-base text-white flex flex-col justify-between overflow-x-hidden">
        {/* Navigation */}
        <Navbar />

        {/* Core Page Router with smooth transitions */}
        <main className="flex-grow w-full flex flex-col">
          <AnimatedRoutes />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}



