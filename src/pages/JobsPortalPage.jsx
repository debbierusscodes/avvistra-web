import { useState } from "react";
import {
  ArrowRight,
  Award,
  Briefcase,
  MapPin,
  Play,
  ShieldCheck,
} from "lucide-react";
import { VERIFIED_CANDIDATES_POOL } from "../data/talentPoolData";

export default function JobsPortalPage({
  openPage,
  setCertQuery,
  runCertificateLookup,
}) {
  const [candidateFilter, setCandidateFilter] = useState("All");
  const [talentOriginFilter, setTalentOriginFilter] = useState("all");
  const [talentPage, setTalentPage] = useState(1);

  // Day 10 will wire the full Employer Brief & 4-Step Candidate Registration state here
  const [requestPortalTab, setRequestPortalTab] = useState("employer");
  const [hiringNotes, setHiringNotes] = useState("");
  const [wantsRetainer, setWantsRetainer] = useState(false);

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

        {/* 4. REQUEST PORTAL PLACEHOLDER (Completed on Day 10) */}
        <div
          id="request-portal"
          data-reveal=""
          className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#3E0067] shadow-[8px_8px_0px_#3E0067]"
        >
          <p className="text-sm font-bold text-[#3E0067]">
            Request Portal ({requestPortalTab}) — Employer Brief &amp; 4-Step
            Candidate Registration will be wired here soon.
            {wantsRetainer ? " (Retainer selected)" : ""}
            {hiringNotes ? ` • Note: ${hiringNotes}` : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
