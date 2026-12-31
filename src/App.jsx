import { lazy, Suspense, useEffect, useState, useCallback } from "react";

import { Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Preloader from "./components/Preloader";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";

// Lazy-loaded pages
const Appointment = lazy(() => import("./pages/Appointment"));
const TreatmentDetails = lazy(() => import("./pages/TreatmentDetails"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  // Preloader only on the first visit in this browser session
  const [showPreloader, setShowPreloader] = useState(() => {
    return sessionStorage.getItem("smile-preloader-shown") !== "true";
  });

  // Preloader completion
  const handlePreloaderComplete = useCallback(() => {
    sessionStorage.setItem("smile-preloader-shown", "true");
    setShowPreloader(false);
  }, []);

  // Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.2,
    });

    let frameId;

    function raf(time) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Reset scroll position on route changes */}
      <ScrollToTop />

      <Navbar />

      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/appointment" element={<Appointment />} />

            <Route path="/treatments/:slug" element={<TreatmentDetails />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <WhatsAppButton />

      {/* Premium Preloader - first visit only */}
      <AnimatePresence mode="wait">
        {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      </AnimatePresence>
    </>
  );
}

export default App;
