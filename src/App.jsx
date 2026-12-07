import { useState, useEffect } from "react";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import HeroDeck from "./components/HeroDeck";
import ImpactMarquee from "./components/ImpactMarquee";
import ServicesStepper from "./components/ServicesStepper";
import SeoLab from "./components/SeoLab";
import ScholarsSection from "./components/ScholarsSection";
import ReviewsDeck from "./components/ReviewsDeck";
import Footer from "./components/Footer";

export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [splashProgress, setSplashProgress] = useState(15);

  useEffect(() => {
    const t1 = setTimeout(() => setSplashProgress(55), 320);
    const t2 = setTimeout(() => setSplashProgress(90), 820);
    const t3 = setTimeout(() => setSplashProgress(100), 1200);
    const done = setTimeout(() => setIsSplashVisible(false), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(done);
    };
  }, []);

  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    if (isSplashVisible) return;
    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (targets.length === 0) return;

    const revealEl = (el) => el.setAttribute("data-reveal", "visible");
    const checkInView = () => {
      const vh =
        window.innerHeight || document.documentElement.clientHeight || 800;
      targets.forEach((el) => {
        if (el.getAttribute("data-reveal") === "visible") return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.9 && rect.bottom > 0) revealEl(el);
      });
    };

    checkInView();
    window.addEventListener("scroll", checkInView, true);
    window.addEventListener("resize", checkInView);
    return () => {
      window.removeEventListener("scroll", checkInView, true);
      window.removeEventListener("resize", checkInView);
    };
  }, [isSplashVisible, activePage]);

  const openPage = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (activePage !== "home") {
      setActivePage("home");
      setTimeout(
        () =>
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
        80,
      );
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#181224] flex flex-col">
      {isSplashVisible && <SplashScreen progress={splashProgress} />}

      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-2xl text-xs font-extrabold shadow-xl ${
            toast.type === "error"
              ? "bg-rose-600 text-white"
              : "bg-[#3E0067] text-[#FFCE1F]"
          }`}
        >
          {toast.message}
        </div>
      )}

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
        ) : (
          <section
            data-reveal=""
            className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center"
          >
            <h1 className="text-3xl font-black text-[#3E0067]">
              Active Page: {activePage.toUpperCase()}
            </h1>
          </section>
        )}
      </main>

      <Footer openPage={openPage} scrollToSection={scrollToSection} />
    </div>
  );
}
