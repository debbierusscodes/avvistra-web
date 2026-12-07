export default function Footer({ openPage, scrollToSection }) {
  return (
    <footer className="bg-[#3E0067] text-white border-t border-[#2A0047]">
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3
gap-8 items-start"
      >
        <div className="space-y-3">
          <img
            src="/assets/avvistra-wordmark-white.png"
            alt="Avvistra."
            className="h-7 w-auto object-contain"
          />
          <p className="text-xs text-[#FFCE1F] font-semibold">
            Creating Digital Solutions for a Transformational Brand.
          </p>
          <p className="text-xs text-[#D5BEEB]">
            Digital Marketing Agency, SEO E-Learning &amp; Remote Talent
            Placement.
          </p>
        </div>
        <div className="space-y-2 text-xs">
          <p className="font-bold uppercase tracking-wider text-[#FFCE1F]">
            Contact
          </p>
          <p className="text-[#E9DDF5]">
            <a
              href="mailto:contact.avvistra@gmail.com"
              className="hover:underline"
            >
              contact.avvistra@gmail.com
            </a>
          </p>
          <p className="text-[#E9DDF5]">+234 7089143904</p>
          <div className="flex items-center gap-4 pt-1 font-bold text-[#FFCE1F]">
            <a
              href="https://www.linkedin.com/company/avvistra"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/avvistra/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Instagram
            </a>
            <a
              href="https://twitter.com/avvistra"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              X (Twitter)
            </a>
          </div>
        </div>
        <div className="space-y-2 text-xs">
          <p className="font-bold uppercase tracking-wider text-[#FFCE1F]">
            Explore
          </p>
          <div className="flex flex-wrap gap-4 font-bold text-white">
            <button
              type="button"
              onClick={() => openPage("home")}
              className="hover:text-
[#FFCE1F]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => openPage("story")}
              className="hover:text-
[#FFCE1F]"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("seo-lab")}
              className="hover:text-[#FFCE1F]"
            >
              SEO Lab
            </button>
            <button
              type="button"
              onClick={() => openPage("lms")}
              className="hover:text-
[#FFCE1F]"
            >
              Student LMS
            </button>
            <button
              type="button"
              onClick={() => openPage("jobs")}
              className="hover:text-
[#FFCE1F]"
            >
              Jobs Portal
            </button>
            <button
              type="button"
              onClick={() => openPage("verify")}
              className="hover:text-
[#FFCE1F]"
            >
              Verify Certificate
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
