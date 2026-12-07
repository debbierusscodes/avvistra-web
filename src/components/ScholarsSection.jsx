import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Send,
} from "lucide-react";
import { SEO_TRACKS } from "../data/scholarsData";

const COUNTRIES = [
  "Nigeria",
  "Ghana",
  "Kenya",
  "South Africa",
  "Mauritius",
  "Cameroon",
  "Rwanda",
  "United Kingdom",
  "United States",
  "Canada",
  "Other",
];

const countWords = (text) => text.trim().split(/\s+/).filter(Boolean).length;

export default function ScholarsSection({ openPage, showToast }) {
  const [selectedTrackId, setSelectedTrackId] = useState("on-page");
  const [enrollmentType, setEnrollmentType] = useState("paid");
  const [scholarStep, setScholarStep] = useState(1);

  // Shared & Paid Fields
  const [scholarName, setScholarName] = useState("");
  const [scholarEmail, setScholarEmail] = useState("");
  const [scholarPhone, setScholarPhone] = useState("");
  const [scholarCountry, setScholarCountry] = useState("Nigeria");
  const [otherCountry, setOtherCountry] = useState("");
  const [scholarTrackChoice, setScholarTrackChoice] = useState(
    "On-Page & Content SEO",
  );
  const [paidSchedule, setPaidSchedule] = useState("Weekend Cohort (Sat/Sun)");

  // Comprehensive Scholars Fields (3 Sections)
  const [scholarStatus, setScholarStatus] = useState("High School Student");
  const [financialContext, setFinancialContext] = useState(
    "Unable to afford course fees right now",
  );
  const [weeklyHours, setWeeklyHours] = useState("8–12 hrs/week");
  const [deviceAccess, setDeviceAccess] = useState(
    "Yes — Laptop & stable internet",
  );
  const [scholarPortfolio, setScholarPortfolio] = useState("");
  const [commitmentExample, setCommitmentExample] = useState("");
  const [scholarEssay, setScholarEssay] = useState("");
  const [scholarCommitment, setScholarCommitment] = useState(false);

  const [formError, setFormError] = useState("");
  const [scholarApplications, setScholarApplications] = useState([]);

  const activeTrack =
    SEO_TRACKS.find((t) => t.id === selectedTrackId) || SEO_TRACKS[0];
  const essayWordCount = countWords(scholarEssay);
  const resolvedCountry =
    scholarCountry === "Other" ? otherCountry.trim() : scholarCountry;

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  const isValidPhone = (val) => /^[+\d][\d\s()-]{7,}$/.test(val.trim());

  const validateBaseFields = () => {
    if (scholarName.trim().length < 2) return "Please enter your full name.";
    if (!isValidEmail(scholarEmail))
      return "Please enter a valid Gmail or email address (e.g. name@gmail.com).";
    if (!isValidPhone(scholarPhone))
      return "Please enter a valid phone/WhatsApp number with country code (at least 8 digits).";
    if (scholarCountry === "Other" && !otherCountry.trim())
      return "Please type your country name.";
    return "";
  };

  const validateScholarStep = (step) => {
    if (step === 1) return validateBaseFields();
    if (step === 2) {
      if (countWords(commitmentExample) < 10)
        return "Please share at least 10 words describing a time you stayed committed to finishing a difficult task.";
      return "";
    }
    if (step === 3) {
      if (essayWordCount < 100)
        return `Your scholarship essay must be at least 100 words (currently ${essayWordCount}/100 words).`;
      if (!scholarCommitment)
        return "Please confirm the cohort attendance and assignment commitment checkbox.";
      return "";
    }
    return "";
  };

  const handleNextScholarStep = () => {
    const err = validateScholarStep(scholarStep);
    if (err) {
      setFormError(err);
      showToast?.(err, "error");
      return;
    }
    setFormError("");
    setScholarStep((s) => Math.min(3, s + 1));
  };

  const handleScholarSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (enrollmentType === "paid") {
      const err = validateBaseFields();
      if (err) {
        setFormError(err);
        showToast?.(err, "error");
        return;
      }
    } else {
      for (const s of [1, 2, 3]) {
        const err = validateScholarStep(s);
        if (err) {
          setScholarStep(s);
          setFormError(err);
          showToast?.(err, "error");
          return;
        }
      }
    }

    const label =
      enrollmentType === "paid" ? "Paid Course Seat" : "Scholars Seat";
    setScholarApplications((prev) => [
      {
        id: Date.now(),
        name: scholarName.trim(),
        country: resolvedCountry,
        type: label,
        track: scholarTrackChoice,
      },
      ...prev,
    ]);
    showToast?.(`${label} application received for ${scholarName.trim()}!`);

    setScholarName("");
    setScholarEmail("");
    setScholarPhone("");
    setOtherCountry("");
    setScholarPortfolio("");
    setCommitmentExample("");
    setScholarEssay("");
    setScholarCommitment(false);
    setScholarStep(1);
    setFormError("");
  };

  return (
    <section
      id="scholars"
      className="py-16 bg-[#FFF6D6] border-y border-[#F3E2A6] relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="space-y-8">
          <div
            data-reveal=""
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <div className="max-w-2xl space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#3E0067] text-[#FFCE1F] text-xs font-extrabold uppercase tracking-wider">
                Avvistra Scholars Cohort
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#181224]">
                Meet Our Featured Cohort Scholars
              </h2>
              <p className="text-sm text-[#4B3B63] leading-relaxed">
                Scroll down to watch the cohort cards stack—featuring 20
                passionate learners in our one-month jumbo course on{" "}
                <strong className="text-[#3E0067]">
                  Digital Marketing, Content Creation, and SEO Content Writing
                </strong>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={() => openPage("lms")}
              className="px-5 py-2.5 rounded-full text-xs font-extrabold bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] border border-[#3E0067]/20 transition"
            >
              Open Student LMS Portal →
            </button>
          </div>

          <div className="relative max-w-lg mx-auto space-y-20 pb-16 pt-4">
            <div
              style={{ top: "78px", zIndex: 10 }}
              className="sticky rounded-[2rem] overflow-hidden bg-[#181224] text-white border border-[#3E0067] shadow-2xl"
            >
              <div className="bg-[#2A0047] p-3">
                <img
                  src="/assets/scholars_flyer_1_web.jpg"
                  alt="Avvistra Scholars Cohort Spotlight 1"
                  className="w-full max-h-[340px] sm:max-h-[380px] object-contain mx-auto rounded-2xl"
                />
              </div>
              <div className="p-4 sm:p-5 space-y-1.5">
                <h3 className="text-xl font-black text-[#FFCE1F]">
                  Avvistra Scholars • Digital Marketing &amp; SEO
                </h3>
                <p className="text-xs sm:text-sm text-[#E9DDF5] leading-relaxed">
                  Featuring Olajide Stephanie, Oseghale Eseohe, Oludare Junia,
                  Akinpelu Temitayo, Teriba Halimat, Adeyemo Grace, Oluwaloni
                  Oluwanishola, Sanni Zainab, Obasi Vanessa &amp; Fadipe
                  Precious.
                </p>
                <button
                  type="button"
                  onClick={() => openPage("lms")}
                  className="pt-1 inline-flex items-center gap-1.5 text-xs font-extrabold text-white hover:text-[#FFCE1F]"
                >
                  Open Student LMS Portal{" "}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div
              style={{ top: "96px", zIndex: 20 }}
              className="sticky rounded-[2rem] overflow-hidden bg-[#3E0067] text-white border border-[#C770FF]/30 shadow-2xl"
            >
              <div className="bg-[#2A0047] p-3">
                <img
                  src="/assets/scholars_flyer_2_web.jpg"
                  alt="Avvistra Scholars Cohort Spotlight 2"
                  className="w-full max-h-[340px] sm:max-h-[380px] object-contain mx-auto rounded-2xl"
                />
              </div>
              <div className="p-4 sm:p-5 space-y-1.5">
                <h3 className="text-xl font-black text-[#FFCE1F]">
                  Same Cohort • Content Creation &amp; SEO Writing
                </h3>
                <p className="text-xs sm:text-sm text-[#E9DDF5] leading-relaxed">
                  Featuring Bukola Adewale, Oluwabusayo Makinde, David Gift,
                  Oshodi Ifeoluwa, Owodunni Bukola, Aishat Ishola, Adebayo
                  Eunice, Funmilola Talabi, Simone-Marie Chukwu &amp; Awo Ebere.
                </p>
                <button
                  type="button"
                  onClick={() => openPage("verify")}
                  className="pt-1 inline-flex items-center gap-1.5 text-xs font-extrabold text-white hover:text-[#FFCE1F]"
                >
                  Verify Graduate Certificate{" "}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div
              style={{ top: "114px", zIndex: 30 }}
              className="sticky rounded-[2rem] overflow-hidden bg-[#110C1B] text-white border-2 border-[#FFCE1F] shadow-2xl"
            >
              <div className="bg-[#FFCE1F] p-6 text-[#181224] flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#3E0067]">
                    250+ Alumni • 10+ Remote Placements
                  </p>
                  <p className="text-2xl font-black mt-1">
                    1-Month Intensive SEO Journey
                  </p>
                </div>
                <GraduationCap className="w-10 h-10 text-[#3E0067] shrink-0" />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-black text-white">
                  Ready for the Next Scholars Cohort?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Complete weekly modules inside the Student LMS, build your
                  live SEO portfolio, and join our remote placement pipeline.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openPage("lms")}
                    className="px-4 py-2 rounded-full text-xs font-extrabold bg-[#FFCE1F] text-[#181224]"
                  >
                    Scholar LMS Login →
                  </button>
                  <button
                    type="button"
                    onClick={() => openPage("verify")}
                    className="px-4 py-2 rounded-full text-xs font-extrabold bg-[#3E0067] text-white"
                  >
                    Verify Cert
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div data-reveal="" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#3E0067] text-[#FFCE1F] text-xs font-extrabold uppercase tracking-wider mb-2">
                Avvistra Scholars Program
              </span>
              <h2 className="text-3xl font-black text-[#181224]">
                6-Week SEO &amp; Remote Readiness Curriculum
              </h2>
              <p className="text-sm text-[#4B3B63] mt-1">
                Explore each track below and submit your cohort application on
                the right.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SEO_TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition ${
                    selectedTrackId === track.id
                      ? "bg-[#3E0067] text-white border-[#3E0067]"
                      : "bg-white text-[#3E0067] border-[#E7DFF0] hover:border-[#3E0067]"
                  }`}
                >
                  {track.title}
                </button>
              ))}
            </div>

            <div className="p-6 rounded-3xl bg-white border border-[#E7DFF0] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-black text-[#181224]">
                  {activeTrack.title}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-3 py-1 rounded-full bg-[#FFCE1F] text-[#181224] font-extrabold">
                    {activeTrack.duration}
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full bg-[#EFEAF6] text-[#3E0067] font-bold">
                    {activeTrack.level}
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#4B3B63]">{activeTrack.summary}</p>

              <div className="space-y-2.5 pt-2">
                {activeTrack.modules.map((mod, idx) => (
                  <div
                    key={mod}
                    className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E7DFF0] flex items-center gap-3"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#3E0067] text-[#FFCE1F] text-xs font-extrabold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-[#181224]">
                      {mod}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 rounded-3xl bg-white border-2 border-[#3E0067] shadow-[8px_8px_0px_#3E0067] space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-[#181224] flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#3E0067]" />
                  Course Enrollment &amp; Scholars
                </h3>
                <p className="text-xs text-[#4B3B63]">
                  Choose your path below. Graduates earn an official Certificate
                  of Completion upon passing all assessments.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[#FAF7F2] border border-[#E7DFF0]">
                <button
                  type="button"
                  onClick={() => {
                    setEnrollmentType("paid");
                    setFormError("");
                  }}
                  className={`py-2 px-3 rounded-full text-xs font-extrabold transition ${
                    enrollmentType === "paid"
                      ? "bg-[#3E0067] text-[#FFCE1F]"
                      : "text-[#4B3B63] hover:text-[#3E0067]"
                  }`}
                >
                  Paid Course Seat
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEnrollmentType("scholars");
                    setFormError("");
                  }}
                  className={`py-2 px-3 rounded-full text-xs font-extrabold transition ${
                    enrollmentType === "scholars"
                      ? "bg-[#3E0067] text-[#FFCE1F]"
                      : "text-[#4B3B63] hover:text-[#3E0067]"
                  }`}
                >
                  Scholars Seat
                </button>
              </div>

              {formError && (
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              {enrollmentType === "paid" ? (
                <form
                  key="paid-form"
                  noValidate
                  onSubmit={handleScholarSubmit}
                  className="space-y-3.5 animate-tab-fade"
                >
                  <div className="p-3 rounded-2xl bg-[#EFEAF6] text-xs font-bold text-[#3E0067]">
                    Direct Paid Enrollment — Instant cohort slot reservation
                    with full LMS access.
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={scholarName}
                      onChange={(e) => setScholarName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                      Gmail Address (for LMS Access) *
                    </label>
                    <input
                      type="email"
                      value={scholarEmail}
                      onChange={(e) => setScholarEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        value={scholarPhone}
                        onChange={(e) => setScholarPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Country *
                      </label>
                      <select
                        value={scholarCountry}
                        onChange={(e) => setScholarCountry(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  {scholarCountry === "Other" && (
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Specify Country *
                      </label>
                      <input
                        type="text"
                        value={otherCountry}
                        onChange={(e) => setOtherCountry(e.target.value)}
                        placeholder="Type your country name"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                      Course Track *
                    </label>
                    <select
                      value={scholarTrackChoice}
                      onChange={(e) => setScholarTrackChoice(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                    >
                      <option value="On-Page & Content SEO">
                        On-Page &amp; Content SEO
                      </option>
                      <option value="Technical SEO">Technical SEO</option>
                      <option value="Analytics & Remote Career">
                        Analytics &amp; Remote Career
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                      Preferred Schedule *
                    </label>
                    <select
                      value={paidSchedule}
                      onChange={(e) => setPaidSchedule(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                    >
                      <option value="Weekend Cohort (Sat/Sun)">
                        Weekend Cohort (Sat/Sun)
                      </option>
                      <option value="Weekday Evening Cohort">
                        Weekday Evening Cohort
                      </option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full text-sm font-extrabold bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] transition active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Reserve Paid Course Seat
                  </button>
                </form>
              ) : (
                <form
                  key="scholars-form"
                  noValidate
                  onSubmit={handleScholarSubmit}
                  className="space-y-3.5 animate-tab-fade"
                >
                  {/* 3-Section Progress Pills */}
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { step: 1, label: "1. Background" },
                      { step: 2, label: "2. Commitment" },
                      { step: 3, label: "3. Essay" },
                    ].map((s) => (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => {
                          setFormError("");
                          setScholarStep(s.step);
                        }}
                        className={`py-2 px-2 rounded-xl text-[11px] font-extrabold border transition ${
                          scholarStep === s.step
                            ? "bg-[#3E0067] text-[#FFCE1F] border-[#3E0067]"
                            : "bg-[#FAF7F2] text-[#4B3B63] border-[#E7DFF0]"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  {/* SECTION 1: BACKGROUND & FINANCIAL NEED */}
                  {scholarStep === 1 && (
                    <div className="space-y-3">
                      <div className="p-3 rounded-2xl bg-[#FFF3C4] text-xs font-bold text-[#181224]">
                        Section 1 of 3 — Personal Background &amp; Financial
                        Need
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={scholarName}
                          onChange={(e) => setScholarName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                            Gmail Address *
                          </label>
                          <input
                            type="email"
                            value={scholarEmail}
                            onChange={(e) => setScholarEmail(e.target.value)}
                            placeholder="you@gmail.com"
                            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                            WhatsApp Number *
                          </label>
                          <input
                            type="tel"
                            value={scholarPhone}
                            onChange={(e) => setScholarPhone(e.target.value)}
                            placeholder="+234 800 000 0000"
                            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                            Country *
                          </label>
                          <select
                            value={scholarCountry}
                            onChange={(e) => setScholarCountry(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                          >
                            {COUNTRIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                            Current Status *
                          </label>
                          <select
                            value={scholarStatus}
                            onChange={(e) => setScholarStatus(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                          >
                            <option value="High School Student">
                              High School Student
                            </option>
                            <option value="University Student">
                              University Student
                            </option>
                            <option value="Recent Graduate">
                              Recent Graduate
                            </option>
                            <option value="Career Switcher">
                              Career Switcher
                            </option>
                            <option value="Job Seeker">Job Seeker</option>
                          </select>
                        </div>
                      </div>
                      {scholarCountry === "Other" && (
                        <div>
                          <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                            Specify Country *
                          </label>
                          <input
                            type="text"
                            value={otherCountry}
                            onChange={(e) => setOtherCountry(e.target.value)}
                            placeholder="Type your country name"
                            className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                          />
                        </div>
                      )}
                      <div>
                        <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                          Financial Situation *
                        </label>
                        <select
                          value={financialContext}
                          onChange={(e) => setFinancialContext(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                        >
                          <option value="Unable to afford course fees right now">
                            Unable to afford course fees right now
                          </option>
                          <option value="Student with no steady income">
                            Student with no steady income
                          </option>
                          <option value="Supporting family / career transition">
                            Supporting family / career transition
                          </option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* SECTION 2: COMMITMENT & READINESS */}
                  {scholarStep === 2 && (
                    <div className="space-y-3">
                      <div className="p-3 rounded-2xl bg-[#FFF3C4] text-xs font-bold text-[#181224]">
                        Section 2 of 3 — Commitment &amp; Learning Readiness
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                          Preferred Course Track *
                        </label>
                        <select
                          value={scholarTrackChoice}
                          onChange={(e) =>
                            setScholarTrackChoice(e.target.value)
                          }
                          className="w-full px-3 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                        >
                          <option value="On-Page & Content SEO">
                            On-Page &amp; Content SEO
                          </option>
                          <option value="Technical SEO">Technical SEO</option>
                          <option value="Analytics & Remote Career">
                            Analytics &amp; Remote Career
                          </option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                            Weekly Hours *
                          </label>
                          <select
                            value={weeklyHours}
                            onChange={(e) => setWeeklyHours(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                          >
                            <option value="5–8 hrs/week">5–8 hrs/week</option>
                            <option value="8–12 hrs/week">8–12 hrs/week</option>
                            <option value="12+ hrs/week">12+ hrs/week</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                            Device Access *
                          </label>
                          <select
                            value={deviceAccess}
                            onChange={(e) => setDeviceAccess(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                          >
                            <option value="Yes — Laptop & stable internet">
                              Laptop &amp; Internet
                            </option>
                            <option value="Smartphone + partial laptop">
                              Partial Laptop
                            </option>
                            <option value="Smartphone only">
                              Smartphone Only
                            </option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                          LinkedIn or Portfolio Link (Optional)
                        </label>
                        <input
                          type="url"
                          value={scholarPortfolio}
                          onChange={(e) => setScholarPortfolio(e.target.value)}
                          placeholder="https://linkedin.com/in/..."
                          className="w-full px-4 py-2 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                          Share an example of staying committed to a difficult
                          goal (min 50 words). *
                        </label>
                        <textarea
                          rows={3}
                          value={commitmentExample}
                          onChange={(e) => setCommitmentExample(e.target.value)}
                          placeholder="Describe a time you pushed through and completed what you started..."
                          className="w-full px-4 py-2 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                        />
                      </div>
                    </div>
                  )}

                  {/* SECTION 3: 100-WORD ESSAY & COMMITMENT PLEDGE */}
                  {scholarStep === 3 && (
                    <div className="space-y-3">
                      <div className="p-3 rounded-2xl bg-[#FFF3C4] text-xs font-bold text-[#181224]">
                        Section 3 of 3 — Scholarship Essay (100 Words Min) &amp;
                        Pledge
                      </div>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <label className="block text-xs font-bold text-[#4B3B63]">
                            Why do you deserve this scholarship &amp; how will
                            you use it? *
                          </label>
                          <span
                            className={`text-[11px] font-extrabold shrink-0 ${
                              essayWordCount >= 100
                                ? "text-emerald-700"
                                : "text-[#3E0067]"
                            }`}
                          >
                            {essayWordCount} / 100 words
                          </span>
                        </div>
                        <textarea
                          rows={5}
                          value={scholarEssay}
                          onChange={(e) => setScholarEssay(e.target.value)}
                          placeholder="Explain your financial need, learning goals, and how this training will impact your career (minimum 100 words)..."
                          className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                        />
                      </div>
                      <label className="inline-flex items-start gap-2 text-xs text-[#4B3B63] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={scholarCommitment}
                          onChange={(e) =>
                            setScholarCommitment(e.target.checked)
                          }
                          className="mt-0.5 rounded accent-[#3E0067]"
                        />
                        <span>
                          I confirm all information is truthful, and I commit to
                          completing all weekly modules and assignments if
                          selected. *
                        </span>
                      </label>
                    </div>
                  )}

                  {/* Section Navigation & Submit */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E7DFF0]">
                    <button
                      type="button"
                      disabled={scholarStep === 1}
                      onClick={() => {
                        setFormError("");
                        setScholarStep((s) => Math.max(1, s - 1));
                      }}
                      className="px-4 py-2 rounded-full text-xs font-extrabold border border-[#E7DFF0] text-[#3E0067] disabled:opacity-40"
                    >
                      ← Back
                    </button>

                    {scholarStep < 3 ? (
                      <button
                        type="button"
                        onClick={handleNextScholarStep}
                        className="px-5 py-2.5 rounded-full text-xs font-black bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] inline-flex items-center gap-1.5"
                      >
                        Next ({scholarStep + 1}/3){" "}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-full text-xs font-extrabold bg-[#3E0067] hover:bg-[#2E174C] text-[#FFCE1F] inline-flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Submit Application
                      </button>
                    )}
                  </div>
                </form>
              )}

              {scholarApplications.length > 0 && (
                <div className="pt-3 border-t border-[#E7DFF0] space-y-2">
                  <p className="text-xs font-extrabold text-[#3E0067]">
                    Saved Submissions ({scholarApplications.length})
                  </p>
                  {scholarApplications.slice(0, 2).map((app) => (
                    <div
                      key={app.id}
                      className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-xs flex justify-between gap-2"
                    >
                      <span className="font-bold text-[#181224] truncate">
                        {app.name} ({app.country})
                      </span>
                      <span className="text-[#3E0067] font-bold shrink-0">
                        {app.type}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
