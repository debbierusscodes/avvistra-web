import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroDeck from "./components/HeroDeck";
import ImpactMarquee from "./components/ImpactMarquee";
import ServicesStepper from "./components/ServicesStepper";
import SeoLab from "./components/SeoLab";
import ScholarsSection from "./components/ScholarsSection";
import ReviewsDeck from "./components/ReviewsDeck";
import { VERIFIED_CERTIFICATES } from "./data/talentPoolData";
import OurStoryPage from "./pages/OurStoryPage";
import VerifyCertPage from "./pages/VerifyCertPage";
import JobsPortalPage from "./pages/JobsPortalPage";
import StudentLmsPage from "./pages/StudentLmsPage";

const VALID_PAGES = ["home", "story", "verify", "jobs", "lms"];

function getInitialPage() {
  const hash = window.location.hash.replace("#", "").trim();
  return VALID_PAGES.includes(hash) ? hash : "home";
}

export default function App() {
  const [activePage, setActivePage] = useState(() => getInitialPage());
  const [isSplashVisible, setIsSplashVisible] = useState(() => {
    if (getInitialPage() === "lms") return false;
    return !sessionStorage.getItem("avvistra_splash_seen");
  });
  const [splashProgress, setSplashProgress] = useState(12);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const [certQuery, setCertQuery] = useState("");
  const [certLookupResult, setCertLookupResult] = useState(null);
  const [certNotFound, setCertNotFound] = useState(false);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    if (!isSplashVisible) return undefined;
    const t1 = setTimeout(() => setSplashProgress(55), 250);
    const t2 = setTimeout(() => setSplashProgress(100), 900);
    const t3 = setTimeout(() => {
      sessionStorage.setItem("avvistra_splash_seen", "true");
      setIsSplashVisible(false);
    }, 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isSplashVisible]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (isSplashVisible) return;

    const checkInView = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94 && rect.bottom > 0) {
          el.setAttribute("data-reveal", "visible");
        }
      });
    };

    checkInView();
    window.addEventListener("scroll", checkInView, true);
    window.addEventListener("resize", checkInView);

    let observer = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-reveal", "visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 },
      );
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (el.getAttribute("data-reveal") !== "visible") observer.observe(el);
      });
    }

    return () => {
      window.removeEventListener("scroll", checkInView, true);
      window.removeEventListener("resize", checkInView);
      if (observer) observer.disconnect();
    };
  }, [isSplashVisible, activePage]);

  const openPage = (page) => {
    setActivePage(page);
    window.history.replaceState(null, "", page === "home" ? "#" : `#${page}`);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (activePage !== "home") {
      setActivePage("home");
      window.history.replaceState(null, "", "#");
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const runCertificateLookup = (rawId) => {
    const cleanId = rawId.trim().toUpperCase();
    if (!cleanId) {
      showToast("Please enter a Certificate ID.", "error");
      return;
    }
    const found = VERIFIED_CERTIFICATES[cleanId];
    if (found) {
      setCertLookupResult(found);
      setCertNotFound(false);
      showToast(`Verified credential for ${found.name}`);
    } else {
      setCertLookupResult(null);
      setCertNotFound(true);
      showToast(`No certificate found for "${cleanId}"`, "error");
    }
  };

  if (isSplashVisible) {
    return <SplashScreen progress={splashProgress} />;
  }

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#181224] selection:bg-[#FFCE1F] selection:text-[#3E0067]"
      style={{ fontFamily: "'Instrument Sans', sans-serif", overflowX: "clip" }}
    >
      <Navbar
        activePage={activePage}
        openPage={openPage}
        scrollToSection={scrollToSection}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="flex-1">
        {activePage === "home" ? (
          <>
            <HeroDeck scrollToSection={scrollToSection} />
            <ImpactMarquee />
            <ServicesStepper openPage={openPage} />
            <SeoLab showToast={showToast} />
            <ScholarsSection openPage={openPage} showToast={showToast} />
            <ReviewsDeck />
          </>
        ) : activePage === "story" ? (
          <OurStoryPage openPage={openPage} />
        ) : activePage === "verify" ? (
          <VerifyCertPage
            openPage={openPage}
            certQuery={certQuery}
            setCertQuery={setCertQuery}
            certLookupResult={certLookupResult}
            certNotFound={certNotFound}
            runCertificateLookup={runCertificateLookup}
          />
        ) : activePage === "jobs" ? (
          <JobsPortalPage
            openPage={openPage}
            showToast={showToast}
            setCertQuery={setCertQuery}
            runCertificateLookup={runCertificateLookup}
          />
        ) : activePage === "lms" ? (
          <StudentLmsPage
            showToast={showToast}
            openPage={openPage}
            scrollToSection={scrollToSection}
          />
        ) : (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
            <h2 className="text-2xl font-black text-[#3E0067] uppercase">
              {activePage}
            </h2>
            <p className="text-sm text-[#4B3B63] mt-2">
              This page will be built soon.
            </p>
          </section>
        )}
      </main>

      <Footer openPage={openPage} scrollToSection={scrollToSection} />

      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2 ${
            toast.type === "error"
              ? "bg-rose-50 border-rose-200 text-rose-800"
              : "bg-[#3E0067] border-[#2A0047] text-white"
          }`}
        >
          {toast.type === "error" ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#FFCE1F] shrink-0" />
          )}
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  );
}
