import { ArrowUpRight, Menu, X } from "lucide-react";
export default function Navbar({
  activePage,
  openPage,
  scrollToSection,
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  const navBtn = (id, label) => (
    <button
      key={id}
      type="button"
      onClick={() => openPage(id)}
      className={`px-4 py-2 rounded-full text-xs font-bold transition ${
        activePage === id
          ? "bg-[#3E0067] text-white"
          : "text-[#3E0067] hover:bg-[#EFEAF6]"
      }`}
    >
      {label}
    </button>
  );
  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DFF0] bg-[#FAF7F2]/95 backdropblur-md">
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between
gap-4"
      >
        <button
          type="button"
          onClick={() => openPage("home")}
          className="flex items-center
shrink-0"
        >
          <img
            src="/assets/avvistra-wordmark-purple.png"
            alt="Avvistra."
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navBtn("home", "Home")}
          {navBtn("story", "Our Story")}
          <button
            type="button"
            onClick={() => scrollToSection("seo-lab")}
            className="px-4 py-2 rounded-full text-xs font-bold text-[#3E0067] hover:bg-
[#EFEAF6] transition"
          >
            SEO Lab
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("scholars")}
            className="px-4 py-2 rounded-full text-xs font-bold text-[#3E0067] hover:bg-
[#EFEAF6] transition"
          >
            Scholars
          </button>
          {navBtn("lms", "Student LMS")}
          {navBtn("jobs", "Jobs")}
          {navBtn("verify", "Verify Cert")}
        </nav>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollToSection("scholars")}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full
text-xs font-extrabold bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] shadow-sm transition
active:scale-95"
          >
            Join Scholars
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-xl bg-white border border-[#E7DFF0] text-
[#3E0067]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="md:hidden px-4 pb-4 space-y-1.5 border-t border-[#E7DFF0] pt-3 bg-
[#FAF7F2]"
        >
          {[
            ["Home", () => openPage("home")],
            ["Our Story", () => openPage("story")],
            ["Interactive SEO Lab", () => scrollToSection("seo-lab")],
            ["Scholars Program", () => scrollToSection("scholars")],
            ["Student LMS Portal", () => openPage("lms")],
            ["Jobs Portal", () => openPage("jobs")],
            ["Verify Certificate", () => openPage("verify")],
          ].map(([label, handler]) => (
            <button
              key={label}
              type="button"
              onClick={handler}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold text-
[#3E0067] hover:bg-[#EFEAF6] transition"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
