import { useEffect, useRef, lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AOS from "aos";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Footer from "./components/Footer";
import ShaderBackground from "./components/ShaderBackground";
import CtaSection from "./components/CtaSection";
import Home from "./pages/Home";

const Company = lazy(() => import("./pages/Company"));
const Leadership = lazy(() => import("./pages/Leadership"));
const OurJourney = lazy(() => import("./pages/Our Journey"));
const Web = lazy(() => import("./pages/Web"));
const Mobile = lazy(() => import("./pages/Mobile"));
const Ai = lazy(() => import("./pages/Ai"));
const DevOps = lazy(() => import("./pages/DevOps"));
const Cloud = lazy(() => import("./pages/Cloud"));
const ITConsulting = lazy(() => import("./pages/IT Consulting"));
const EnterpriseSoftware = lazy(() => import("./pages/Enterprise Software"));
const SaaS = lazy(() => import("./pages/SaaS"));
const Automations = lazy(() => import("./pages/Automations"));
const TalentOs = lazy(() => import("./pages/TalentOs"));
const Partnerships = lazy(() => import("./pages/Partnerships"));
const OpenPositions = lazy(() => import("./pages/Open Positions"));
const Enquiry = lazy(() => import("./pages/Enquiry"));
const BusinessContact = lazy(() => import("./pages/Business Contact"));

function App() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);
  const mainContentRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
    });

    const refreshAos = () => AOS.refreshHard();
    const handleLoad = () => {
      if (document.documentElement.classList.contains("is-preloading")) {
        window.addEventListener("artly:preloader-reveal", refreshAos, {
          once: true,
        });
      } else {
        refreshAos();
      }
    };
    window.addEventListener("load", handleLoad);

    let resizeTimer = null;
    let observer = null;
    const contentEl = mainContentRef.current;
    if (contentEl && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        if (document.documentElement.classList.contains("is-preloading")) return;
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(refreshAos, 150);
      });
      observer.observe(contentEl);
    }

    return () => {
      window.removeEventListener("load", handleLoad);
      window.removeEventListener("artly:preloader-reveal", refreshAos);
      if (resizeTimer) clearTimeout(resizeTimer);
      if (observer) observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
    const refreshTimer = setTimeout(() => {
      AOS.refreshHard();
    }, 120);

    return () => clearTimeout(refreshTimer);
  }, [pathname]);

  return (
    <>
      <Preloader />
      <Navbar />
      <div className="artly-main">
        <div className="artly-shader-bg-layer" aria-hidden="true">
          <ShaderBackground />
        </div>
        <div ref={mainContentRef} className="artly-main-content">
          <Suspense fallback={<div className="artly-route-fallback" />}>
            <Routes>
              <Route path="/" element={<Home />} />

              {/* About Us */}
              <Route path="/about/company" element={<Company />} />
              <Route path="/about/leadership" element={<Leadership />} />
              <Route path="/about/our-journey" element={<OurJourney />} />

              {/* Services */}
              <Route path="/services/web" element={<Web />} />
              <Route path="/services/mobile" element={<Mobile />} />
              <Route path="/services/ai" element={<Ai />} />
              <Route path="/services/devops" element={<DevOps />} />
              <Route path="/services/cloud" element={<Cloud />} />
              <Route path="/services/it-consulting" element={<ITConsulting />} />

              {/* Solutions */}
              <Route
                path="/solutions/enterprise-software"
                element={<EnterpriseSoftware />}
              />
              <Route path="/solutions/saas" element={<SaaS />} />
              <Route path="/solutions/automations" element={<Automations />} />

              {/* Products */}
              <Route path="/products/talentos" element={<TalentOs />} />

              {/* Partnerships */}
              <Route path="/partnerships" element={<Partnerships />} />

              {/* Careers */}
              <Route path="/careers/open-positions" element={<OpenPositions />} />

              {/* Contact Us */}
              <Route path="/contact/enquiry" element={<Enquiry />} />
              <Route
                path="/contact/business-contact"
                element={<BusinessContact />}
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          {!pathname.startsWith("/services/") && (
            <CtaSection key={`cta-${pathname}`} />
          )}
        </div>
      </div>
      <Footer key={`footer-${pathname}`} />
    </>
  );
}

export default App;
