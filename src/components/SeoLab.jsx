import { useState, useMemo } from "react";
import { Monitor, Smartphone, CheckCircle2, AlertCircle } from "lucide-react";

const SEO_PRESETS = [
  {
    label: "Remote SEO Agency Page",
    keyword: "remote seo specialist",
    title: "Hire a Vetted Remote SEO Specialist | Avvistra Talent",
    slug: "hire-remote-seo-specialist",
    meta: "Connect with trained remote SEO specialists from Avvistra. Get technical site audits, keyword strategy, and organic growth support for your global team.",
  },
  {
    label: "Scholars Program Page",
    keyword: "avvistra scholars program",
    title: "Avvistra Scholars Program — Learn SEO & Digital Skills",
    slug: "avvistra-scholars-program",
    meta: "Apply to the Avvistra Scholars Program to learn practical SEO, analytics, and digital marketing skills alongside 250+ trained alumni.",
  },
  {
    label: "Needs Fixing (Too Short)",
    keyword: "technical seo",
    title: "Home Page",
    slug: "page-1",
    meta: "Welcome to our website.",
  },
];

export default function SeoLab({ showToast }) {
  const [seoKeyword, setSeoKeyword] = useState("avvistra scholars program");
  const [seoTitle, setSeoTitle] = useState(
    "Avvistra Scholars Program — Learn SEO & Digital Skills",
  );
  const [seoSlug, setSeoSlug] = useState("avvistra-scholars-program");
  const [seoMeta, setSeoMeta] = useState(
    "Apply to the Avvistra Scholars Program to learn practical SEO, analytics, and digital marketing skills alongside 250+ trained alumni.",
  );
  const [serpPreviewDevice, setSerpPreviewDevice] = useState("desktop");

  const seoAudit = useMemo(() => {
    const cleanKw = seoKeyword.trim().toLowerCase();
    const titleLen = seoTitle.trim().length;
    const metaLen = seoMeta.trim().length;
    const slugClean = seoSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-");

    const titleOptimal = titleLen >= 45 && titleLen <= 60;
    const metaOptimal = metaLen >= 120 && metaLen <= 160;
    const kwInTitle = cleanKw
      ? seoTitle.toLowerCase().includes(cleanKw)
      : false;
    const kwInMeta = cleanKw ? seoMeta.toLowerCase().includes(cleanKw) : false;
    const kwInSlug = cleanKw
      ? slugClean.includes(cleanKw.replace(/\s+/g, "-"))
      : false;

    let score = 0;
    if (titleOptimal) score += 25;
    else if (titleLen >= 30 && titleLen <= 70) score += 15;

    if (metaOptimal) score += 25;
    else if (metaLen >= 80 && metaLen <= 175) score += 15;

    if (kwInTitle) score += 25;
    if (kwInMeta) score += 15;
    if (kwInSlug) score += 10;

    const checks = [
      {
        label: `Title tag length (${titleLen}/60 chars — ideal 45–60)`,
        passed: titleOptimal,
      },
      {
        label: `Meta description length (${metaLen}/160 chars — ideal 120–160)`,
        passed: metaOptimal,
      },
      {
        label: "Focus keyword appears in SEO Title",
        passed: kwInTitle,
      },
      {
        label: "Focus keyword appears in Meta Description",
        passed: kwInMeta,
      },
      {
        label: "Clean URL slug includes focus keyword",
        passed: kwInSlug,
      },
    ];

    return { score, titleLen, metaLen, slugClean, checks };
  }, [seoKeyword, seoTitle, seoSlug, seoMeta]);

  return (
    <section id="seo-lab" data-reveal="" className="py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFCE1F] text-[#181224] text-xs font-extrabold uppercase tracking-wider mb-2">
              Interactive Practice Tool
            </span>
            <h2 className="text-3xl font-black text-[#181224]">
              Avvistra SEO &amp; SERP Learning Lab
            </h2>
            <p className="text-sm text-[#4B3B63] mt-1">
              Test how Google displays your page and audit your keyword
              placement in real time.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SEO_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setSeoKeyword(preset.keyword);
                  setSeoTitle(preset.title);
                  setSeoSlug(preset.slug);
                  setSeoMeta(preset.meta);
                  showToast?.(`Loaded "${preset.label}" exercise`);
                }}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white hover:bg-[#EFEAF6] border border-[#E7DFF0] text-[#3E0067] transition"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 rounded-3xl bg-white border border-[#E7DFF0] space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-[#3E0067] mb-1.5">
                1. Target Focus Keyword
              </label>
              <input
                type="text"
                value={seoKeyword}
                onChange={(e) => setSeoKeyword(e.target.value)}
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span>2. SEO Title Tag</span>
                <span
                  className={
                    seoAudit.titleLen >= 45 && seoAudit.titleLen <= 60
                      ? "text-emerald-700"
                      : "text-[#3E0067]"
                  }
                >
                  {seoAudit.titleLen} / 60 chars
                </span>
              </div>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">
                3. URL Slug
              </label>
              <div className="flex items-center rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] overflow-hidden">
                <span className="px-3 text-xs font-semibold text-[#6F5E87] border-r border-[#E7DFF0]">
                  avvistra.com/
                </span>
                <input
                  type="text"
                  value={seoSlug}
                  onChange={(e) => setSeoSlug(e.target.value)}
                  className="flex-1 px-3 py-2.5 text-sm bg-transparent text-[#181224] outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span>4. Meta Description</span>
                <span
                  className={
                    seoAudit.metaLen >= 120 && seoAudit.metaLen <= 160
                      ? "text-emerald-700"
                      : "text-[#3E0067]"
                  }
                >
                  {seoAudit.metaLen} / 160 chars
                </span>
              </div>
              <textarea
                rows={3}
                value={seoMeta}
                onChange={(e) => setSeoMeta(e.target.value)}
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#FAF7F2] border border-[#E7DFF0] text-[#181224] outline-none focus:border-[#3E0067]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="p-6 rounded-3xl bg-white border border-[#E7DFF0] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#3E0067]">
                  Live Google SERP Preview
                </span>
                <div className="flex p-1 rounded-full bg-[#FAF7F2] border border-[#E7DFF0]">
                  <button
                    type="button"
                    onClick={() => setSerpPreviewDevice("desktop")}
                    className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                      serpPreviewDevice === "desktop"
                        ? "bg-[#3E0067] text-white"
                        : "text-[#4B3B63]"
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" /> Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setSerpPreviewDevice("mobile")}
                    className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                      serpPreviewDevice === "mobile"
                        ? "bg-[#3E0067] text-white"
                        : "text-[#4B3B63]"
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" /> Mobile
                  </button>
                </div>
              </div>

              <div
                className={`p-5 rounded-2xl bg-[#FAF7F2] border border-[#E7DFF0] transition-all ${
                  serpPreviewDevice === "mobile" ? "max-w-sm mx-auto" : "w-full"
                }`}
              >
                <p className="text-xs text-[#4B3B63] truncate">
                  https://avvistra.com/{seoAudit.slugClean || "page"}
                </p>
                <h3 className="text-lg font-medium text-[#1a0dab] hover:underline mt-0.5 leading-snug">
                  {seoTitle.trim() || "Your SEO Title Will Appear Here"}
                </h3>
                <p className="text-xs sm:text-sm text-[#4d5156] mt-1 leading-relaxed">
                  {seoMeta.trim() ||
                    "Write a compelling meta description to improve click-through rate."}
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#3E0067] text-white space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D5BEEB]">
                    On-Page SEO Readiness Score
                  </p>
                  <p className="text-3xl font-black text-[#FFCE1F] mt-0.5">
                    {seoAudit.score}{" "}
                    <span className="text-sm font-semibold text-white">
                      / 100
                    </span>
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-[#FFCE1F] text-[#181224]">
                  {seoAudit.score >= 80
                    ? "Search Ready"
                    : seoAudit.score >= 50
                      ? "Needs Refinement"
                      : "Low Optimization"}
                </span>
              </div>

              <div className="space-y-2">
                {seoAudit.checks.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 text-xs"
                  >
                    {item.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#FFCE1F] shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#C770FF] shrink-0" />
                    )}
                    <span
                      className={
                        item.passed
                          ? "text-white font-medium"
                          : "text-[#D5BEEB]"
                      }
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
