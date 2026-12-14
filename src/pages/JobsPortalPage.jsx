import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Briefcase,
  MapPin,
  Play,
  Send,
  ShieldCheck,
} from "lucide-react";
import { VERIFIED_CANDIDATES_POOL } from "../data/talentPoolData";

export default function JobsPortalPage({
  openPage,
  showToast,
  setCertQuery,
  runCertificateLookup,
}) {
  const [candidateFilter, setCandidateFilter] = useState("All");
  const [talentOriginFilter, setTalentOriginFilter] = useState("all");
  const [talentPage, setTalentPage] = useState(1);

  const COUNTRY_OPTIONS = [
    "Nigeria",
    "Ghana",
    "Kenya",
    "South Africa",
    "Mauritius",
    "United Kingdom",
    "United States",
    "Canada",
    "Other",
  ];

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  const isValidPhone = (phone) => /^\+?[\d\s\-()]{8,20}$/.test(phone.trim());
  const isValidUrl = (url) => {
    const v = url.trim();
    return (
      v.startsWith("http://") || v.startsWith("https://") || v.includes(".")
    );
  };

  // Employer Brief state
  const [companyName, setCompanyName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [roleNeeded, setRoleNeeded] = useState("SEO Specialist");
  const [employerBudget, setEmployerBudget] = useState("");
  const [hiringNotes, setHiringNotes] = useState("");
  const [wantsRetainer, setWantsRetainer] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [employerFormError, setEmployerFormError] = useState("");

  // Candidate 4-Step Wizard state
  const [requestPortalTab, setRequestPortalTab] = useState("employer");
  const [talentStep, setTalentStep] = useState(1);
  const [talentConsent, setTalentConsent] = useState(false);
  const [talentFormError, setTalentFormError] = useState("");
  const [talentOrigin, setTalentOrigin] = useState(
    "External Creative (Non-Student)",
  );
  const [waitlistName, setWaitlistName] = useState("");
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistCertId, setWaitlistCertId] = useState("");
  const [candForm, setCandForm] = useState({
    firstName: "",
    lastName: "",
    gender: "Prefer not to say",
    dob: "",
    phone: "",
    whatsapp: "",
    linkedin: "",
    portfolioUrl: "",
    country: "Nigeria",
    countryOther: "",
    city: "",
    nationality: "",
    employmentStatus: "Freelancer",
    availableToStart: "Immediately",
    workType: "Remote",
    selectedRole: "SEO Specialist",
    primarySkills: "",
    secondarySkills: "",
    tools: ["Google Analytics", "Canva"],
    yearsExp: "1–2 years",
    currentTitle: "",
    currentEmployer: "",
    industries: ["Technology", "E-commerce"],
    qualification: "Bachelor's Degree",
    institution: "",
    certifications: "",
    currency: "USD / NGN",
    minSalary: "",
    expectedSalary: "",
    negotiable: "Yes",
    englishRating: 5,
    cvFiles: [],
    targetIndustries: "",
    companySize: "Any",
    additionalInfo: "",
  });

  const toggleCandArray = (field, value) => {
    setCandForm((prev) => {
      const list = prev[field];
      return {
        ...prev,
        [field]: list.includes(value)
          ? list.filter((x) => x !== value)
          : [...list, value],
      };
    });
  };

  const getStepMissingFields = (step) => {
    const missing = [];
    if (step === 1) {
      if (!talentConsent) missing.push("Confidentiality & matching consent");
      if (!waitlistName.trim()) missing.push("Full Name");
      if (!candForm.firstName.trim()) missing.push("First Name");
      if (!candForm.lastName.trim()) missing.push("Last Name");
      if (!candForm.dob) missing.push("Date of Birth");
      if (!isValidEmail(waitlistEmail)) missing.push("Valid Email Address");
      if (!isValidPhone(candForm.phone))
        missing.push("Valid Phone Number (with country code)");
      if (!isValidPhone(candForm.whatsapp))
        missing.push("Valid WhatsApp Number (with country code)");
      if (!isValidUrl(candForm.linkedin))
        missing.push("Valid LinkedIn Profile URL");
      if (!isValidUrl(candForm.portfolioUrl))
        missing.push("Valid Portfolio Website URL");
      if (!candForm.country.trim()) missing.push("Country of Residence");
      if (candForm.country === "Other" && !candForm.countryOther.trim()) {
        missing.push("Specify Country of Residence");
      }
      if (!candForm.city.trim()) missing.push("State/Province & City");
      if (!candForm.nationality.trim()) missing.push("Nationality");
    } else if (step === 2) {
      if (!candForm.employmentStatus) missing.push("Current Employment Status");
      if (!candForm.availableToStart) missing.push("Available to Start");
      if (!candForm.workType) missing.push("Preferred Work Type");
      if (!candForm.selectedRole) missing.push("Role Seeking");
    } else if (step === 3) {
      if (!candForm.primarySkills.trim()) missing.push("Primary Skill(s)");
      if (!candForm.secondarySkills.trim()) missing.push("Secondary Skill(s)");
      if (candForm.tools.length === 0)
        missing.push("Software / Tools Proficiency");
      if (!candForm.yearsExp) missing.push("Years of Experience");
      if (!candForm.currentTitle.trim()) missing.push("Current Job Title");
      if (!candForm.currentEmployer.trim()) missing.push("Current Employer");
      if (candForm.industries.length === 0) missing.push("Industry Experience");
      if (!candForm.qualification) missing.push("Highest Qualification");
      if (!candForm.certifications.trim())
        missing.push("Certifications Obtained");
    } else if (step === 4) {
      if (!candForm.currency.trim()) missing.push("Preferred Currency");
      if (!candForm.minSalary.trim()) missing.push("Minimum Salary");
      if (!candForm.expectedSalary.trim()) missing.push("Expected Salary");
      if (!candForm.negotiable) missing.push("Open to Negotiation");
      if (!candForm.englishRating) missing.push("English Language Proficiency");
      if (!candForm.companySize) missing.push("Preferred Company Size");
      if (candForm.cvFiles.length === 0) missing.push("Resume/CV (PDF)");
      if (!waitlistCertId.trim())
        missing.push("Portfolio Link or Certificate ID");
      if (!candForm.targetIndustries.trim()) missing.push("Target Industries");
    }
    return missing;
  };

  const handleNextTalentStep = () => {
    const missing = getStepMissingFields(talentStep);
    if (missing.length > 0) {
      setTalentFormError(
        `Please complete all required (*) fields in Step ${talentStep}: ${missing.join(", ")}`,
      );
      showToast(`Missing required fields in Step ${talentStep}.`, "error");
      return;
    }
    setTalentFormError("");
    setTalentStep((s) => Math.min(4, s + 1));
  };

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    for (const step of [1, 2, 3, 4]) {
      const missing = getStepMissingFields(step);
      if (missing.length > 0) {
        setTalentStep(step);
        setTalentFormError(
          `Please complete all required (*) fields in Step ${step}: ${missing.join(", ")}`,
        );
        showToast(
          `Complete required fields in Step ${step} before submitting.`,
          "error",
        );
        return;
      }
    }
    setTalentFormError("");
    const fullName =
      waitlistName.trim() ||
      `${candForm.firstName} ${candForm.lastName}`.trim();
    const rolesSummary = candForm.selectedRole;
    setWaitlistName("");
    setWaitlistEmail("");
    setWaitlistCertId("");
    setTalentStep(1);
    setTalentConsent(false);
    showToast(
      `Application submitted for ${fullName} (${rolesSummary})! We'll reach out via email/WhatsApp.`,
    );
  };

  const handleHiringSubmit = (e) => {
    e.preventDefault();
    const missing = [];
    if (!companyName.trim()) missing.push("Company Name");
    if (!isValidEmail(companyEmail)) missing.push("Valid Work Email");
    if (!employerBudget.trim())
      missing.push("Estimated Budget & Engagement Type");
    if (!acceptedTerms) missing.push("Avvistra Recruitment Terms & Conditions");
    if (missing.length > 0) {
      const msg = `Please complete required fields: ${missing.join(", ")}`;
      setEmployerFormError(msg);
      showToast(msg, "error");
      return;
    }
    setEmployerFormError("");
    const submittedCompany = companyName.trim();
    setCompanyName("");
    setCompanyEmail("");
    setEmployerBudget("");
    setHiringNotes("");
    setAcceptedTerms(false);
    showToast(`Hiring request logged for ${submittedCompany}!`);
  };

  const filteredCandidates = VERIFIED_CANDIDATES_POOL.filter(
    (c) =>
      (candidateFilter === "All" || c.roleCategory === candidateFilter) &&
      (talentOriginFilter === "all" ||
        (talentOriginFilter === "alumni" ? c.isAlumni : !c.isAlumni)),
  );
  const PAGE_SIZE = 6;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredCandidates.length / PAGE_SIZE),
  );
  const safePage = Math.min(talentPage, totalPages);
  const pageItems = filteredCandidates.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  return (
    <section
      id="jobs"
      className="pt-20 pb-14 min-h-[75vh] bg-[#FAF7F2] animate-page-enter"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <button
          type="button"
          onClick={() => openPage("home")}
          className="text-xs font-extrabold text-[#3E0067] hover:underline"
        >
          ← Back to Avvistra Home
        </button>

        {/* Portal Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-6 h-1 bg-[#FFCE1F] inline-block shrink-0" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#3E0067]">
                Creative Industry Recruitment • 10+ Placements
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#181224]">
              Avvistra Jobs &amp; Creative Talent Portal
            </h1>
            <p className="text-sm text-[#4B3B63] mt-1 max-w-2xl">
              Connecting companies with vetted Writers, SEO Specialists, Content
              Creators, Social Media Managers, and Brand Identity Designers—open
              to both Avvistra graduates and external talent.
            </p>
          </div>
          <span className="text-[11px] font-extrabold px-3.5 py-1.5 rounded-full bg-white border border-[#E7DFF0] text-[#3E0067]">
            Terms &amp; Conditions Apply
          </span>
        </div>

        {/* 1. END-TO-END EMPLOYER RECRUITMENT PROCESS (2x2 Alternating Cards) */}
        <div className="space-y-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#3E0067]">
              How Avvistra Recruitment Works
            </span>
            <h2 className="text-2xl font-black text-[#181224]">
              End-to-End Hiring Support for Employers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Card 01: Light Lavender */}
            <div className="group relative rounded-[28px] bg-[#EFEAF6] text-[#181224] border-2 border-[#3E0067] p-6 sm:p-7 overflow-hidden flex items-center justify-between gap-4 shadow-[5px_5px_0px_#3E0067] hover:-translate-y-1 transition-all">
              <div className="relative z-10 space-y-3 max-w-[65%]">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-white text-[#3E0067]">
                  Step 01 • Intake
                </span>
                <h3 className="text-xl sm:text-2xl font-black leading-tight">
                  Share Your Brief, Budget &amp; Role
                </h3>
                <p className="text-xs text-[#4B3B63] leading-relaxed">
                  Tell us the creative role you need, project scope, and hiring
                  budget so we can calibrate your search.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRequestPortalTab("employer");
                    const el = document.getElementById("request-portal");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-full text-xs font-extrabold bg-[#181224] hover:bg-[#3E0067] text-white transition inline-flex items-center gap-1.5"
                >
                  Start Brief <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="shrink-0 w-28 sm:w-32 h-32 flex items-center justify-center relative">
                <div className="w-24 h-28 rounded-2xl bg-white border-2 border-[#3E0067] shadow-[4px_4px_0px_#FFCE1F] p-3 flex flex-col justify-between rotate-3 group-hover:rotate-0 transition-transform">
                  <div className="w-8 h-2 rounded-full bg-[#3E0067]" />
                  <div className="space-y-1.5">
                    <div className="w-full h-1.5 rounded-full bg-[#EFEAF6]" />
                    <div className="w-4/5 h-1.5 rounded-full bg-[#EFEAF6]" />
                    <div className="w-3/5 h-1.5 rounded-full bg-[#FFCE1F]" />
                  </div>
                  <span className="text-[10px] font-black text-[#3E0067]">
                    BRIEF.PDF
                  </span>
                </div>
              </div>
            </div>

            {/* Card 02: Deep Obsidian */}
            <div className="group relative rounded-[28px] bg-[#181224] text-white border-2 border-[#3E0067] p-6 sm:p-7 overflow-hidden flex items-center justify-between gap-4 shadow-[5px_5px_0px_#3E0067] hover:-translate-y-1 transition-all">
              <div className="relative z-10 space-y-3 max-w-[65%]">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#2A0047] text-[#FFCE1F] border border-[#C770FF]/30">
                  Step 02 • Screening
                </span>
                <h3 className="text-xl sm:text-2xl font-black leading-tight">
                  Sourcing, Shortlist &amp; Interview Recordings
                </h3>
                <p className="text-xs text-[#D5BEEB] leading-relaxed">
                  We source, shortlist, and interview top creatives—sending
                  recorded interviews straight to your inbox.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRequestPortalTab("employer");
                    const el = document.getElementById("request-portal");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-full text-xs font-extrabold bg-white hover:bg-[#FFCE1F] text-[#181224] transition inline-flex items-center gap-1.5"
                >
                  Request Shortlist <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="shrink-0 w-28 sm:w-32 h-32 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-[#3E0067] border-2 border-[#C770FF] flex flex-col items-center justify-center gap-1.5 shadow-[0_0_25px_rgba(199,112,255,0.35)] group-hover:scale-105 transition-transform">
                  <div className="w-9 h-9 rounded-full bg-[#FFCE1F] text-[#181224] flex items-center justify-center">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                  <span className="text-[9px] font-black tracking-wider text-[#FFCE1F]">
                    REC • 12:40
                  </span>
                </div>
              </div>
            </div>

            {/* Card 03: Sunburst Yellow */}
            <div className="group relative rounded-[28px] bg-[#FFF3C4] text-[#181224] border-2 border-[#3E0067] p-6 sm:p-7 overflow-hidden flex items-center justify-between gap-4 shadow-[5px_5px_0px_#3E0067] hover:-translate-y-1 transition-all">
              <div className="relative z-10 space-y-3 max-w-[65%]">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#FFCE1F] text-[#181224]">
                  Step 03 • Offer
                </span>
                <h3 className="text-xl sm:text-2xl font-black leading-tight">
                  Salary Negotiation &amp; Contract Issuance
                </h3>
                <p className="text-xs text-[#4B3B63] leading-relaxed">
                  Once you select your candidate, we negotiate compensation if
                  needed and issue clean contracts.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRequestPortalTab("employer");
                    const el = document.getElementById("request-portal");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-full text-xs font-extrabold bg-[#3E0067] hover:bg-[#181224] text-white transition inline-flex items-center gap-1.5"
                >
                  Hire With Us <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="shrink-0 w-28 sm:w-32 h-32 flex items-center justify-center">
                <div className="w-24 h-24 rounded-3xl bg-[#3E0067] text-[#FFCE1F] border-2 border-[#181224] flex flex-col items-center justify-center gap-1 -rotate-6 group-hover:rotate-0 transition-transform shadow-[4px_4px_0px_#181224]">
                  <Award className="w-8 h-8" />
                  <span className="text-[9px] font-black tracking-wider uppercase">
                    Signed
                  </span>
                </div>
              </div>
            </div>

            {/* Card 04: Deep Plum Purple */}
            <div className="group relative rounded-[28px] bg-[#3E0067] text-white border-2 border-[#3E0067] p-6 sm:p-7 overflow-hidden flex items-center justify-between gap-4 shadow-[5px_5px_0px_#FFCE1F] hover:-translate-y-1 transition-all">
              <div className="relative z-10 space-y-3 max-w-[65%]">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#2A0047] text-[#C770FF]">
                  Step 04 • Retainer
                </span>
                <h3 className="text-xl sm:text-2xl font-black leading-tight">
                  Optional Ongoing Performance Monitoring
                </h3>
                <p className="text-xs text-[#E4D5F3] leading-relaxed">
                  Want Avvistra to stay part of the journey? Retain us to
                  monitor output and support your hire.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRequestPortalTab("employer");
                    setWantsRetainer(true);
                    const el = document.getElementById("request-portal");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-full text-xs font-extrabold bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] transition inline-flex items-center gap-1.5"
                >
                  Add Retainer <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="shrink-0 w-28 sm:w-32 h-32 flex items-center justify-center">
                <div className="w-24 h-24 rounded-2xl bg-[#2A0047] border-2 border-[#FFCE1F] flex flex-col items-center justify-center gap-1.5 rotate-3 group-hover:rotate-0 transition-transform">
                  <ShieldCheck className="w-8 h-8 text-[#FFCE1F]" />
                  <span className="text-[9px] font-black tracking-wider text-white uppercase">
                    Retained
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. CURRENT JOB LISTINGS (0 Open Roles) */}
        <div data-reveal="" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-[#181224]">
              Current Job Listings
            </h2>
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-white border border-[#E7DFF0] text-[#4B3B63]">
              0 Open Roles
            </span>
          </div>
          <div className="p-8 rounded-3xl bg-white border-2 border-[#3E0067] shadow-[8px_8px_0px_#3E0067] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF3C4] text-[#3E0067] flex items-center justify-center shrink-0">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black text-[#181224]">
                  No Open Job Listings Right Now
                </h3>
                <p className="text-xs sm:text-sm text-[#4B3B63] max-w-xl leading-relaxed">
                  There are currently no active public job postings. Both
                  Avvistra alumni and external creatives can join our talent
                  pool below, and employers can browse vetted candidates or
                  submit a hiring brief.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setRequestPortalTab("talent");
                const el = document.getElementById("request-portal");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-5 py-2.5 rounded-full text-xs font-extrabold bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] shrink-0 transition"
            >
              Join Talent Pool →
            </button>
          </div>
        </div>

        {/* 3. VERIFIED TALENT POOL (Privacy-Safe Creative Passport Cards) */}
        <div data-reveal="" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-1 bg-[#FFCE1F] inline-block shrink-0" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#3E0067]">
                  Avvistra Alumni &amp; External Creatives
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#181224]">
                Verified Talent Pool
              </h2>
              <p className="text-xs sm:text-sm text-[#4B3B63] max-w-2xl">
                Personal contact details are kept private. Submit an employer
                brief below to request shortlisted profiles and interview
                recordings.
              </p>
            </div>

            {/* Origin Quick Toggle */}
            <div className="inline-flex p-1 rounded-full bg-white border-2 border-[#3E0067] shadow-[3px_3px_0px_#3E0067]">
              {[
                { id: "all", label: "All Vetted" },
                { id: "alumni", label: "Avvistra Alumni" },
                { id: "external", label: "External Vetted" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setTalentOriginFilter(tab.id);
                    setTalentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold transition ${
                    talentOriginFilter === tab.id
                      ? "bg-[#3E0067] text-[#FFCE1F]"
                      : "text-[#4B3B63] hover:text-[#3E0067]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Role Category Filter Pills with Live Counts */}
          <div className="flex flex-wrap gap-2">
            {[
              "All",
              "SEO Specialists",
              "Writers",
              "Content Creators",
              "Social Media Managers",
              "Brand Identity Designers",
            ].map((cat) => {
              const count = VERIFIED_CANDIDATES_POOL.filter(
                (c) =>
                  (cat === "All" || c.roleCategory === cat) &&
                  (talentOriginFilter === "all" ||
                    (talentOriginFilter === "alumni"
                      ? c.isAlumni
                      : !c.isAlumni)),
              ).length;
              const active = candidateFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCandidateFilter(cat);
                    setTalentPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition border-2 ${
                    active
                      ? "bg-[#FFCE1F] text-[#181224] border-[#3E0067] shadow-[3px_3px_0px_#3E0067] -translate-y-0.5"
                      : "bg-white text-[#3E0067] border-[#E7DFF0] hover:border-[#3E0067]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      active
                        ? "bg-[#3E0067] text-[#FFCE1F]"
                        : "bg-[#EFEAF6] text-[#3E0067]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Creative Passport Cards Grid (Paginated 6 per page) */}
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pageItems.map((cand) => {
                const initials = cand.displayName
                  .replace(".", "")
                  .split(" ")
                  .map((w) => w[0])
                  .join("");

                return (
                  <div
                    key={cand.id}
                    className="group rounded-[28px] bg-white border-2 border-[#3E0067] overflow-hidden flex flex-col justify-between transition-all duration-200 shadow-[5px_5px_0px_#3E0067] hover:shadow-[8px_8px_0px_#3E0067] hover:-translate-y-1"
                  >
                    <div>
                      <div
                        className={`px-5 py-4 flex items-center justify-between gap-3 border-b-2 border-[#3E0067] ${
                          cand.isAlumni
                            ? "bg-[#3E0067] text-white"
                            : "bg-[#EFEAF6] text-[#181224]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 border-2 transition-transform duration-200 -rotate-3 group-hover:rotate-0 ${
                              cand.isAlumni
                                ? "bg-[#FFCE1F] text-[#181224] border-white"
                                : "bg-[#3E0067] text-[#FFCE1F] border-[#3E0067]"
                            }`}
                          >
                            {initials}
                          </div>
                          <div className="min-w-0">
                            <span
                              className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wide ${
                                cand.isAlumni
                                  ? "text-[#FFCE1F]"
                                  : "text-[#3E0067]"
                              }`}
                            >
                              <ShieldCheck className="w-3 h-3 shrink-0" />
                              <span className="truncate">{cand.badge}</span>
                            </span>
                            <h3
                              className={`text-lg font-black leading-tight truncate ${
                                cand.isAlumni ? "text-white" : "text-[#181224]"
                              }`}
                            >
                              {cand.displayName}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <div className="p-5 space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#3E0067] bg-[#EFEAF6] px-2.5 py-1 rounded-lg">
                            {cand.roleCategory}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-[#FFF3C4] text-[#181224] border border-[#FFCE1F]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {cand.availability}
                          </span>
                        </div>

                        <p className="text-[11px] font-semibold text-[#6F5E87] flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#3E0067]" />{" "}
                          {cand.timezone}
                        </p>

                        <p className="text-xs text-[#4B3B63] leading-relaxed">
                          {cand.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {cand.skills.map((sk) => (
                            <span
                              key={sk}
                              className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] font-semibold hover:border-[#3E0067] transition"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 bg-[#FAF7F2] border-t border-[#E7DFF0] flex items-center justify-between gap-2">
                      {cand.certId ? (
                        <button
                          type="button"
                          onClick={() => {
                            setCertQuery(cand.certId);
                            runCertificateLookup(cand.certId);
                            openPage("verify");
                          }}
                          className="text-xs font-extrabold text-[#3E0067] hover:underline"
                        >
                          Verify {cand.certId} →
                        </button>
                      ) : (
                        <span className="text-[11px] font-semibold text-[#6F5E87]">
                          External Portfolio Vetted
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setRequestPortalTab("employer");
                          setHiringNotes(
                            `Interested in ${cand.displayName} (${cand.roleCategory})`,
                          );
                          const el = document.getElementById("request-portal");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="px-4 py-1.5 rounded-full text-xs font-black bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] transition active:scale-95 inline-flex items-center gap-1"
                      >
                        Request Intro <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs font-bold text-[#6F5E87]">
                Showing {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, filteredCandidates.length)} of{" "}
                {filteredCandidates.length} vetted talents
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setTalentPage((p) => Math.max(1, p - 1))}
                  className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-white border border-[#E7DFF0] text-[#3E0067] disabled:opacity-40 hover:border-[#3E0067] transition"
                >
                  ← Prev
                </button>
                <span className="text-xs font-black text-[#3E0067] px-2">
                  Page {safePage} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setTalentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-white border border-[#E7DFF0] text-[#3E0067] disabled:opacity-40 hover:border-[#3E0067] transition"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          id="request-portal"
          data-reveal=""
          className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#3E0067] shadow-[8px_8px_0px_#3E0067] space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black text-[#181224]">
                Submit a Hiring Brief or Talent Profile
              </h2>
              <p className="text-xs sm:text-sm text-[#4B3B63]">
                Employers: share your brief, role, and budget. Creatives
                (students &amp; non-students): join our talent pool.
              </p>
            </div>

            <div className="flex p-1 rounded-full bg-[#FAF7F2] border border-[#E7DFF0]">
              <button
                type="button"
                onClick={() => setRequestPortalTab("employer")}
                className={`px-4 py-2 rounded-full text-xs font-extrabold transition ${
                  requestPortalTab === "employer"
                    ? "bg-[#3E0067] text-[#FFCE1F]"
                    : "text-[#4B3B63] hover:text-[#3E0067]"
                }`}
              >
                I&apos;m an Employer Hiring
              </button>
              <button
                type="button"
                onClick={() => setRequestPortalTab("talent")}
                className={`px-4 py-2 rounded-full text-xs font-extrabold transition ${
                  requestPortalTab === "talent"
                    ? "bg-[#3E0067] text-[#FFCE1F]"
                    : "text-[#4B3B63] hover:text-[#3E0067]"
                }`}
              >
                I&apos;m Creative Talent
              </button>
            </div>
          </div>

          {requestPortalTab === "employer" ? (
            <form
              key="employer-form"
              onSubmit={handleHiringSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-tab-fade"
            >
              <div>
                <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                  Company Name *
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g., Horizon Digital Ltd"
                  className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                  Work Email *
                </label>
                <input
                  type="email"
                  value={companyEmail}
                  onChange={(e) => setCompanyEmail(e.target.value)}
                  placeholder="hiring@company.com"
                  className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                  Creative Role Needed
                </label>
                <select
                  value={roleNeeded}
                  onChange={(e) => setRoleNeeded(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                >
                  <option value="SEO Specialist">SEO Specialist</option>
                  <option value="Writer / Copywriter">
                    Writer / Copywriter
                  </option>
                  <option value="Content Creator">Content Creator</option>
                  <option value="Social Media Manager">
                    Social Media Manager
                  </option>
                  <option value="Brand Identity Designer">
                    Brand Identity Designer
                  </option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                  Estimated Budget &amp; Engagement Type *
                </label>
                <input
                  type="text"
                  value={employerBudget}
                  onChange={(e) => setEmployerBudget(e.target.value)}
                  placeholder="e.g., $600–$1,000/mo Full-Time Remote"
                  className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                  Project / Role Brief
                </label>
                <textarea
                  rows={2}
                  value={hiringNotes}
                  onChange={(e) => setHiringNotes(e.target.value)}
                  placeholder="Key deliverables, preferred time zone, or candidate reference..."
                  className="w-full px-4 py-2 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                />
              </div>
              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#3E0067] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wantsRetainer}
                    onChange={(e) => setWantsRetainer(e.target.checked)}
                    className="rounded accent-[#3E0067]"
                  />
                  Include optional Avvistra post-hire monitoring retainer
                </label>
                <label className="inline-flex items-center gap-2 text-xs text-[#4B3B63] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="rounded accent-[#3E0067]"
                  />
                  I agree that Avvistra Recruitment Terms &amp; Conditions apply
                  *
                </label>
              </div>
              {employerFormError && (
                <div className="md:col-span-2 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{employerFormError}</span>
                </div>
              )}
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="px-7 py-3 rounded-full text-sm font-extrabold bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] transition active:scale-95 inline-flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Employer Hiring Brief
                </button>
              </div>
            </form>
          ) : (
            <form
              key="talent-form"
              onSubmit={handleWaitlistSubmit}
              className="space-y-6 animate-tab-fade"
            >
              {/* 4-Step Progress Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { step: 1, label: "1. Personal & Consent" },
                  { step: 2, label: "2. Status & Roles" },
                  { step: 3, label: "3. Skills & History" },
                  { step: 4, label: "4. Pay, Files & Match" },
                ].map((s) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setTalentStep(s.step)}
                    className={`px-3 py-2.5 rounded-2xl text-xs font-extrabold border-2 transition text-left ${
                      talentStep === s.step
                        ? "bg-[#3E0067] text-[#FFCE1F] border-[#3E0067] shadow-[3px_3px_0px_#FFCE1F]"
                        : talentStep > s.step
                          ? "bg-[#EFEAF6] text-[#3E0067] border-[#3E0067]/40"
                          : "bg-[#FAF7F2] text-[#6F5E87] border-[#E7DFF0] hover:border-[#3E0067]"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* STEP 1: INTRO, CONSENT & PERSONAL INFO */}
              {talentStep === 1 && (
                <div className="space-y-5">
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] border border-[#E7DFF0] space-y-2.5 text-xs text-[#4B3B63]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-black text-sm text-[#3E0067]">
                        Avvistra Talent Registration Portal
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3C4] text-[#181224] font-extrabold text-[11px]">
                        Est. 10–15 mins
                      </span>
                    </div>
                    <p className="leading-relaxed">
                      Information is treated confidentially and used solely for
                      recruitment and talent-matching. Have your{" "}
                      <strong className="text-[#181224]">
                        Updated CV (PDF)
                      </strong>
                      , <strong className="text-[#181224]">Portfolio</strong>,
                      and{" "}
                      <strong className="text-[#181224]">Certifications</strong>{" "}
                      ready. Questions? Email{" "}
                      <strong className="text-[#3E0067]">
                        contact.avvistra@gmail.com
                      </strong>
                      .
                    </p>
                    <label className="inline-flex items-start gap-2 font-bold text-[#181224] cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={talentConsent}
                        onChange={(e) => setTalentConsent(e.target.checked)}
                        className="mt-0.5 rounded accent-[#3E0067]"
                      />
                      <span>
                        I agree to be considered for current and future
                        employment opportunities that match my qualifications. *
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={waitlistName}
                        onChange={(e) => setWaitlistName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={candForm.firstName}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            firstName: e.target.value,
                          })
                        }
                        placeholder="First name"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        value={candForm.lastName}
                        onChange={(e) =>
                          setCandForm({ ...candForm, lastName: e.target.value })
                        }
                        placeholder="Last name"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Gender
                      </label>
                      <select
                        value={candForm.gender}
                        onChange={(e) =>
                          setCandForm({ ...candForm, gender: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Prefer not to say">
                          Prefer not to say
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Date of Birth *
                      </label>
                      <input
                        type="date"
                        value={candForm.dob}
                        onChange={(e) =>
                          setCandForm({ ...candForm, dob: e.target.value })
                        }
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={waitlistEmail}
                        onChange={(e) => setWaitlistEmail(e.target.value)}
                        placeholder="you@gmail.com"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Phone Number (Country Code) *
                      </label>
                      <input
                        type="tel"
                        value={candForm.phone}
                        onChange={(e) =>
                          setCandForm({ ...candForm, phone: e.target.value })
                        }
                        placeholder="+234 800 000 0000"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        WhatsApp Number (Country Code) *
                      </label>
                      <input
                        type="tel"
                        value={candForm.whatsapp}
                        onChange={(e) =>
                          setCandForm({ ...candForm, whatsapp: e.target.value })
                        }
                        placeholder="+234 800 000 0000"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        LinkedIn Profile *
                      </label>
                      <input
                        type="url"
                        value={candForm.linkedin}
                        onChange={(e) =>
                          setCandForm({ ...candForm, linkedin: e.target.value })
                        }
                        placeholder="https://linkedin.com/in/..."
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Portfolio Website *
                      </label>
                      <input
                        type="url"
                        value={candForm.portfolioUrl}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            portfolioUrl: e.target.value,
                          })
                        }
                        placeholder="https://yourportfolio.com"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Country of Residence *
                      </label>
                      <select
                        value={candForm.country}
                        onChange={(e) =>
                          setCandForm({ ...candForm, country: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        {COUNTRY_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      {candForm.country === "Other" && (
                        <input
                          type="text"
                          value={candForm.countryOther}
                          onChange={(e) =>
                            setCandForm({
                              ...candForm,
                              countryOther: e.target.value,
                            })
                          }
                          placeholder="Enter your country"
                          className="mt-2 w-full px-4 py-2 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                        />
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        State/Province &amp; City *
                      </label>
                      <input
                        type="text"
                        value={candForm.city}
                        onChange={(e) =>
                          setCandForm({ ...candForm, city: e.target.value })
                        }
                        placeholder="e.g., Lagos / Port Louis"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Nationality *
                      </label>
                      <input
                        type="text"
                        value={candForm.nationality}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            nationality: e.target.value,
                          })
                        }
                        placeholder="e.g., Nigerian"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: EMPLOYMENT STATUS & SINGLE-ROLE LOCK */}
              {talentStep === 2 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Avvistra Background
                      </label>
                      <select
                        value={talentOrigin}
                        onChange={(e) => setTalentOrigin(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        <option value="External Creative (Non-Student)">
                          External Creative (Non-Student)
                        </option>
                        <option value="Avvistra Graduate / Scholar">
                          Avvistra Graduate / Scholar
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Current Employment Status *
                      </label>
                      <select
                        value={candForm.employmentStatus}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            employmentStatus: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        {[
                          "Employed Full-Time",
                          "Employed Part-Time",
                          "Freelancer",
                          "Self-Employed",
                          "Unemployed",
                          "Student",
                        ].map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Available to Start *
                      </label>
                      <select
                        value={candForm.availableToStart}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            availableToStart: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        {["Immediately", "2 Weeks", "1 Month", "2+ Months"].map(
                          (opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ),
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Preferred Work Type *
                      </label>
                      <select
                        value={candForm.workType}
                        onChange={(e) =>
                          setCandForm({ ...candForm, workType: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        {["Remote", "Hybrid", "On-site"].map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#3E0067]">
                      Section C: Role Seeking (Select one — submit another
                      application for additional roles) *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {[
                        {
                          group: "Digital Marketing",
                          roles: [
                            "Social Media Manager",
                            "Digital Marketing Specialist",
                            "SEO Specialist",
                            "Content Marketer",
                            "Email Marketing Specialist",
                          ],
                        },
                        {
                          group: "Design",
                          roles: [
                            "Graphic Designer",
                            "UI/UX Designer",
                            "Brand Designer",
                            "Motion Designer",
                          ],
                        },
                        {
                          group: "Business Support",
                          roles: [
                            "Virtual Assistant",
                            "Project Manager",
                            "Customer Support",
                            "Operations Manager",
                          ],
                        },
                        {
                          group: "Content",
                          roles: [
                            "Copywriter",
                            "Content Writer",
                            "Video Editor",
                          ],
                        },
                        {
                          group: "Sales",
                          roles: [
                            "Sales Representative",
                            "Business Development Executive",
                          ],
                        },
                      ].map((cat) => (
                        <div
                          key={cat.group}
                          className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E7DFF0] space-y-2"
                        >
                          <div className="text-xs font-black text-[#3E0067]">
                            {cat.group}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {cat.roles.map((role) => {
                              const picked = candForm.selectedRole === role;
                              return (
                                <button
                                  key={role}
                                  type="button"
                                  onClick={() =>
                                    setCandForm({
                                      ...candForm,
                                      selectedRole: role,
                                    })
                                  }
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                                    picked
                                      ? "bg-[#3E0067] text-[#FFCE1F] border-[#3E0067]"
                                      : "bg-white text-[#4B3B63] border-[#E7DFF0] hover:border-[#3E0067]"
                                  }`}
                                >
                                  {picked ? "✓ " : ""}
                                  {role}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: SKILLS, EXPERIENCE & CERTIFICATIONS */}
              {talentStep === 3 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Primary Skill(s) *
                      </label>
                      <input
                        type="text"
                        value={candForm.primarySkills}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            primarySkills: e.target.value,
                          })
                        }
                        placeholder="e.g., Technical SEO, On-Page Audits"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Secondary Skill(s) *
                      </label>
                      <input
                        type="text"
                        value={candForm.secondarySkills}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            secondarySkills: e.target.value,
                          })
                        }
                        placeholder="e.g., Copywriting, Social Media Strategy"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#4B3B63] mb-1.5">
                      Software / Tools Proficiency (Check all that apply) *
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Canva",
                        "Adobe Photoshop",
                        "Illustrator",
                        "Figma",
                        "WordPress",
                        "Shopify",
                        "HubSpot",
                        "Salesforce",
                        "Excel",
                        "Power BI",
                        "Tableau",
                        "SQL",
                        "Python",
                        "ChatGPT",
                        "Google Analytics",
                        "Meta Ads",
                        "Google Ads",
                        "Notion",
                        "Trello",
                        "Asana",
                        "ClickUp",
                      ].map((tool) => {
                        const active = candForm.tools.includes(tool);
                        return (
                          <button
                            key={tool}
                            type="button"
                            onClick={() => toggleCandArray("tools", tool)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                              active
                                ? "bg-[#FFCE1F] text-[#181224] border-[#3E0067]"
                                : "bg-[#FAF7F2] text-[#4B3B63] border-[#E7DFF0] hover:border-[#3E0067]"
                            }`}
                          >
                            {active ? "✓ " : ""}
                            {tool}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Years of Experience *
                      </label>
                      <select
                        value={candForm.yearsExp}
                        onChange={(e) =>
                          setCandForm({ ...candForm, yearsExp: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        {[
                          "Less than 1 year",
                          "1–2 years",
                          "3–5 years",
                          "5–10 years",
                          "10+ years",
                        ].map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Current Job Title *
                      </label>
                      <input
                        type="text"
                        value={candForm.currentTitle}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            currentTitle: e.target.value,
                          })
                        }
                        placeholder="e.g., SEO Content Writer"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Current Employer *
                      </label>
                      <input
                        type="text"
                        value={candForm.currentEmployer}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            currentEmployer: e.target.value,
                          })
                        }
                        placeholder="Company or Self-Employed"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#4B3B63] mb-1.5">
                      Industry Experience *
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Technology",
                        "Finance",
                        "Healthcare",
                        "Education",
                        "Retail",
                        "Real Estate",
                        "Manufacturing",
                        "NGO",
                        "E-commerce",
                        "Telecommunications",
                      ].map((ind) => {
                        const active = candForm.industries.includes(ind);
                        return (
                          <button
                            key={ind}
                            type="button"
                            onClick={() => toggleCandArray("industries", ind)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                              active
                                ? "bg-[#3E0067] text-white border-[#3E0067]"
                                : "bg-[#FAF7F2] text-[#4B3B63] border-[#E7DFF0] hover:border-[#3E0067]"
                            }`}
                          >
                            {ind}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Highest Qualification *
                      </label>
                      <select
                        value={candForm.qualification}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            qualification: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        {[
                          "High School",
                          "Diploma",
                          "Bachelor's Degree",
                          "Master's Degree",
                          "PhD",
                          "Professional Certification",
                        ].map((q) => (
                          <option key={q} value={q}>
                            {q}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Institution &amp; Field of Study
                      </label>
                      <input
                        type="text"
                        value={candForm.institution}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            institution: e.target.value,
                          })
                        }
                        placeholder="University / Discipline"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Certifications Obtained *
                      </label>
                      <input
                        type="text"
                        value={candForm.certifications}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            certifications: e.target.value,
                          })
                        }
                        placeholder="Google Digital Marketing, Meta, PMP..."
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: PAY, FILES & TARGET INDUSTRIES */}
              {talentStep === 4 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Preferred Currency *
                      </label>
                      <input
                        type="text"
                        value={candForm.currency}
                        onChange={(e) =>
                          setCandForm({ ...candForm, currency: e.target.value })
                        }
                        placeholder="Local + Foreign (e.g., NGN / USD)"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Minimum Salary *
                      </label>
                      <input
                        type="text"
                        value={candForm.minSalary}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            minSalary: e.target.value,
                          })
                        }
                        placeholder="e.g., $400 / ₦350,000"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Expected Salary *
                      </label>
                      <input
                        type="text"
                        value={candForm.expectedSalary}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            expectedSalary: e.target.value,
                          })
                        }
                        placeholder="e.g., $700 / ₦600,000"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Open to Negotiation? *
                      </label>
                      <select
                        value={candForm.negotiable}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            negotiable: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E7DFF0] space-y-2">
                      <label className="block text-xs font-bold text-[#3E0067]">
                        English Language Proficiency (1–5) *
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() =>
                              setCandForm({ ...candForm, englishRating: lvl })
                            }
                            className={`w-9 h-9 rounded-full text-xs font-black border-2 transition ${
                              candForm.englishRating >= lvl
                                ? "bg-[#FFCE1F] text-[#181224] border-[#3E0067]"
                                : "bg-white text-[#6F5E87] border-[#E7DFF0]"
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                        <span className="text-xs font-bold text-[#4B3B63] ml-2">
                          {candForm.englishRating}/5
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Preferred Company Size *
                      </label>
                      <select
                        value={candForm.companySize}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            companySize: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      >
                        {["Startup", "SME", "Large Corporate", "Any"].map(
                          (sz) => (
                            <option key={sz} value={sz}>
                              {sz}
                            </option>
                          ),
                        )}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Upload Resume/CV (PDF only, up to 5 files) *
                      </label>
                      <input
                        type="file"
                        accept=".pdf"
                        multiple
                        onChange={(e) => {
                          const files = Array.from(e.target.files || [])
                            .slice(0, 5)
                            .map((f) => f.name);
                          setCandForm({ ...candForm, cvFiles: files });
                        }}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224]"
                      />
                      {candForm.cvFiles.length > 0 && (
                        <p className="text-[11px] font-semibold text-emerald-700 mt-1">
                          Attached: {candForm.cvFiles.join(", ")}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Portfolio Link or Avvistra Certificate ID *
                      </label>
                      <input
                        type="text"
                        value={waitlistCertId}
                        onChange={(e) => setWaitlistCertId(e.target.value)}
                        placeholder="https://... or AVV-2026-001"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        What industries would you like to work in? *
                      </label>
                      <input
                        type="text"
                        value={candForm.targetIndustries}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            targetIndustries: e.target.value,
                          })
                        }
                        placeholder="e.g., SaaS, E-commerce, Fintech, Media"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#4B3B63] mb-1">
                        Additional Information (Optional)
                      </label>
                      <input
                        type="text"
                        value={candForm.additionalInfo}
                        onChange={(e) =>
                          setCandForm({
                            ...candForm,
                            additionalInfo: e.target.value,
                          })
                        }
                        placeholder="Anything else employers or Avvistra should know..."
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {talentFormError && (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{talentFormError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E7DFF0]">
                <button
                  type="button"
                  disabled={talentStep === 1}
                  onClick={() => {
                    setTalentFormError("");
                    setTalentStep((s) => Math.max(1, s - 1));
                  }}
                  className="px-5 py-2.5 rounded-full text-xs font-extrabold border border-[#E7DFF0] text-[#3E0067] disabled:opacity-40 hover:border-[#3E0067] transition"
                >
                  ← Previous Step
                </button>

                {talentStep < 4 ? (
                  <button
                    type="button"
                    onClick={handleNextTalentStep}
                    className="px-6 py-2.5 rounded-full text-xs font-black bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] transition active:scale-95 inline-flex items-center gap-1.5"
                  >
                    Next Step ({talentStep + 1}/4){" "}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-black bg-[#3E0067] hover:bg-[#2E174C] text-[#FFCE1F] shadow-[4px_4px_0px_#FFCE1F] transition active:scale-95 inline-flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit Application (Join Avvistra Talent Pool)
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
