import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function ServicesStepper({ openPage }) {
  const [activeProcessStep, setActiveProcessStep] = useState(0);

  const PROCESS_STEPS = [
    {
      num: "01",
      title: "Learn & Practice",
      badge: "E-Learning & SEO Lab",
      summary:
        "Scholars complete hands-on SEO audits, keyword mapping, and content projects inside our gated Student LMS.",
      highlights: [
        "Weekly Video Modules",
        "Live Google SERP Lab",
        "Reviewed Deliverables",
      ],
      ctaLabel: "Open Student LMS",
      action: () => openPage("lms"),
    },
    {
      num: "02",
      title: "Verify Credentials",
      badge: "Public Registry",
      summary:
        "Graduates earn unique Avvistra Certificate IDs that employers and partners can verify publicly in one click.",
      highlights: [
        "Unique Graduate IDs",
        "Instant Employer Lookup",
        "Track & Cohort Proof",
      ],
      ctaLabel: "Try Certificate Lookup",
      action: () => openPage("verify"),
    },
    {
      num: "03",
      title: "Hire or Deliver",
      badge: "Agency & Recruitment",
      summary:
        "Brands either engage Avvistra for SEO and digital marketing services or request vetted remote talent from our pool.",
      highlights: [
        "10+ Remote Placements",
        "Privacy-Safe Candidate Pool",
        "Full Agency Execution",
      ],
      ctaLabel: "Explore Talent & Jobs",
      action: () => openPage("jobs"),
    },
  ];

  return (
    <section
      data-reveal=""
      className="py-14 bg-white border-b border-[#E7DFF0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-[#EFEAF6] text-[#3E0067] text-xs font-extrabold uppercase tracking-wider">
              Agency + E-Learning + Recruitment
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#181224]">
              What Avvistra Does &amp; How It Works
            </h2>
            <p className="text-sm text-[#4B3B63] leading-relaxed">
              Avvistra is more than a classroom—we partner with startups and
              established brands on digital growth while training and placing
              vetted remote talent.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#FAF7F2] border border-[#E7DFF0]">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeProcessStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveProcessStep(idx)}
                    className={`p-3 rounded-xl text-left transition-all flex flex-col sm:flex-row sm:items-center gap-2 ${
                      isActive
                        ? "bg-[#3E0067] text-white shadow-md scale-[1.01]"
                        : "text-[#4B3B63] hover:bg-white"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center shrink-0 ${
                        isActive
                          ? "bg-[#FFCE1F] text-[#181224]"
                          : "bg-[#EFEAF6] text-[#3E0067]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold leading-tight">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-7 rounded-3xl bg-[#3E0067] text-white border-2 border-[#3E0067] shadow-[8px_8px_0px_#FFCE1F] space-y-4 transition-all">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFCE1F] text-[#181224]">
                  Step {PROCESS_STEPS[activeProcessStep].num} •{" "}
                  {PROCESS_STEPS[activeProcessStep].badge}
                </span>
                <div className="flex items-center gap-1.5">
                  {PROCESS_STEPS.map((sItem, i) => (
                    <span
                      key={sItem.num}
                      className={`h-1.5 rounded-full transition-all ${
                        i <= activeProcessStep
                          ? "w-6 bg-[#FFCE1F]"
                          : "w-3 bg-[#2A0047]"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="text-2xl font-black text-white">
                {PROCESS_STEPS[activeProcessStep].title}
              </h3>
              <p className="text-sm text-[#E4D5F3] leading-relaxed">
                {PROCESS_STEPS[activeProcessStep].summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {PROCESS_STEPS[activeProcessStep].highlights.map((hl) => (
                  <span
                    key={hl}
                    className="text-xs font-bold px-3 py-1 rounded-full bg-[#2A0047] border border-[#C770FF]/35 text-[#FFCE1F]"
                  >
                    ✓ {hl}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/15">
                <button
                  type="button"
                  onClick={PROCESS_STEPS[activeProcessStep].action}
                  className="px-5 py-2.5 rounded-full text-xs font-extrabold bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] transition active:scale-95 inline-flex items-center gap-1.5"
                >
                  {PROCESS_STEPS[activeProcessStep].ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveProcessStep(
                      (prev) => (prev + 1) % PROCESS_STEPS.length,
                    )
                  }
                  className="text-xs font-bold text-[#D5BEEB] hover:text-[#FFCE1F] transition"
                >
                  Next Step →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 py-8 overflow-hidden relative select-none">
        <div className="-rotate-2 bg-[#3E0067] text-white py-3.5 shadow-lg -mx-6">
          <div className="animate-marquee-left items-center gap-6 text-sm sm:text-base font-black tracking-wide">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6">
                {[
                  "Search Engine Optimization",
                  "Content Creation",
                  "Paid Advertisement",
                  "Branding & Design",
                  "Social Media Management",
                ].map((svc) => (
                  <React.Fragment key={`${dup}-${svc}`}>
                    <span className="whitespace-nowrap">{svc}</span>
                    <span className="w-2 h-2 rounded-full bg-[#FFCE1F] shrink-0" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="rotate-2 bg-[#FFCE1F] text-[#3E0067] py-3.5 shadow-md -mx-6 -mt-2 border-y-2 border-[#3E0067]">
          <div className="animate-marquee-right items-center gap-6 text-sm sm:text-base font-black tracking-wide">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6">
                {[
                  "SEO Content Writing",
                  "Avvistra Scholars Program",
                  "Digital Marketing",
                  "Remote Talent Placement",
                  "Technical SEO Audits",
                ].map((item) => (
                  <React.Fragment key={`${dup}-${item}`}>
                    <span className="whitespace-nowrap">{item}</span>
                    <span className="w-2 h-2 rounded-full bg-[#3E0067] shrink-0" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
