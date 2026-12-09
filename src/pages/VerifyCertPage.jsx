import { ArrowRight, Award, CheckCircle2, ShieldAlert } from "lucide-react";

export default function VerifyCertPage({
  openPage,
  certQuery,
  setCertQuery,
  certLookupResult,
  certNotFound,
  runCertificateLookup,
}) {
  return (
    <section
      id="verify"
      className="pt-20 pb-14 min-h-[75vh] bg-[#FAF7F2] animate-page-enter"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <button
          type="button"
          onClick={() => openPage("home")}
          className="text-xs font-extrabold text-[#3E0067] hover:underline"
        >
          ← Back to Avvistra Home
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Clean Registry Lookup Desk */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-1 bg-[#FFCE1F] inline-block shrink-0" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#3E0067]">
                  Public Credential Registry
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#181224] leading-tight">
                Verify an Avvistra Certificate.
              </h1>
              <p className="text-xs sm:text-sm text-[#4B3B63] leading-relaxed">
                Confirm the authenticity of an official Avvistra{" "}
                <strong>Certificate of Completion</strong>—issued as evidence
                that the graduate completed all coursework and passed all
                required assessments and projects.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCertificateLookup(certQuery);
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-xs font-bold text-[#181224] mb-1.5">
                  Certificate ID
                </label>
                <input
                  type="text"
                  value={certQuery}
                  onChange={(e) => setCertQuery(e.target.value)}
                  placeholder="Enter Certificate ID"
                  className="w-full px-4 py-3 text-sm font-mono font-bold uppercase tracking-wider rounded-xl bg-white border border-[#D8CDE6] text-[#181224] outline-none focus:border-[#3E0067] focus:ring-4 focus:ring-[#3E0067]/10 transition"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 px-6 rounded-xl text-sm font-extrabold bg-[#3E0067] hover:bg-[#2A0047] text-white transition active:scale-[0.99] flex items-center justify-center gap-2"
              >
                Verify Credential
                <ArrowRight className="w-4 h-4 text-[#FFCE1F]" />
              </button>
            </form>
          </div>

          {/* Right Column: Live Framed Certificate of Completion Specimen */}
          <div className="lg:col-span-7">
            {certLookupResult ? (
              <div className="relative rounded-[28px] bg-white p-3 sm:p-4 border border-[#D8CDE6] shadow-xl">
                <div className="relative rounded-[20px] bg-[#FAF7F2] border-2 border-[#3E0067] p-6 sm:p-8 overflow-hidden space-y-6">
                  <img
                    src="/assets/avvistra-mark.png"
                    alt=""
                    aria-hidden="true"
                    className="w-56 h-56 absolute -right-12 -bottom-12 opacity-[0.07] pointer-events-none select-none object-contain"
                  />

                  {/* Certificate Header */}
                  <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#E7DFF0] pb-5">
                    <div className="space-y-1.5">
                      <img
                        src="/assets/avvistra-wordmark-purple.png"
                        alt="Avvistra."
                        className="h-5 w-auto object-contain"
                      />
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#6F5E87]">
                        Certificate of Completion
                      </p>
                    </div>

                    <div className="px-3 py-1.5 rounded-full bg-[#3E0067] text-[#FFCE1F] text-[11px] font-extrabold inline-flex items-center gap-1.5 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {certLookupResult.status}
                    </div>
                  </div>

                  {/* Recipient Name & Program */}
                  <div className="relative z-10 space-y-3 py-2">
                    <p className="text-xs font-semibold text-[#6F5E87]">
                      This certifies that
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#181224]">
                      {certLookupResult.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4B3B63] leading-relaxed max-w-lg">
                      has successfully completed all required modules, practical
                      projects, and assessments for{" "}
                      <strong className="text-[#3E0067]">
                        {certLookupResult.program}
                      </strong>{" "}
                      in the{" "}
                      <strong className="text-[#181224]">
                        {certLookupResult.track}
                      </strong>{" "}
                      track.
                    </p>
                  </div>

                  {/* Footer Stamp & Registry Metadata */}
                  <div className="relative z-10 pt-5 border-t border-[#E7DFF0] grid grid-cols-2 sm:grid-cols-3 gap-4 items-end text-xs">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6F5E87]">
                        Date Issued
                      </p>
                      <p className="font-extrabold text-[#181224] mt-0.5">
                        {certLookupResult.issueDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6F5E87]">
                        Credential ID
                      </p>
                      <p className="font-mono font-extrabold text-[#3E0067] mt-0.5">
                        {certLookupResult.id}
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1 flex sm:justify-end">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF3C4] border border-[#FFCE1F] text-[#181224] font-black text-[11px]">
                        <Award className="w-4 h-4 text-[#3E0067]" />
                        Verified Record
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : certNotFound ? (
              <div className="rounded-[28px] bg-white p-8 border border-rose-200 shadow-lg space-y-4">
                <div className="flex items-start gap-3 text-rose-800">
                  <ShieldAlert className="w-6 h-6 shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">
                      Registry Lookup Failed
                    </p>
                    <h2 className="text-xl font-black text-[#181224]">
                      No matching certificate for &ldquo;{certQuery}&rdquo;
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4B3B63] leading-relaxed">
                      Double-check the code printed on the graduate&apos;s
                      Certificate of Completion, or email{" "}
                      <strong className="text-[#3E0067] underline">
                        contact.avvistra@gmail.com
                      </strong>{" "}
                      for manual verification.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-[28px] bg-white p-8 border border-[#D8CDE6] shadow-sm text-center space-y-2">
                <Award className="w-8 h-8 text-[#3E0067] mx-auto" />
                <h2 className="text-lg font-black text-[#181224]">
                  Credential Record Preview
                </h2>
                <p className="text-xs sm:text-sm text-[#4B3B63] max-w-md mx-auto">
                  Enter a graduate&apos;s Certificate ID on the left to inspect
                  their verified Avvistra Certificate of Completion.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
