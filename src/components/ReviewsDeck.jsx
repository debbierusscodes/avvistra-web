import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, X } from "lucide-react";

const REVIEW_SCREENSHOT_DECK = [
  {
    id: "shot-1",
    src: "/assets/review_shot_1.jpg",
    name: "Ayobami Oshodi",
    track: "Avvistra Course Cohort",
    date: "Feb 20, 2024",
    caption: "Ayobami Oshodi • Avvistra Course Cohort (Feb 20, 2024)",
  },
  {
    id: "shot-2",
    src: "/assets/review_shot_2.jpg",
    name: "Grace",
    track: "Digital Marketing Cohort",
    date: "Jan 4, 2024",
    caption: "Grace • Digital Marketing Cohort (Jan 4, 2024)",
  },
  {
    id: "shot-3",
    src: "/assets/review_shot_5.jpg",
    name: "Millicent Ukachi",
    track: "Digital Combo Course (Early Cohort • EDD)",
    date: "Nov 20, 2022",
    caption:
      "Millicent Ukachi • Formerly Everything Debs Digital (Nov 20, 2022)",
  },
  {
    id: "shot-4",
    src: "/assets/review_shot_3.jpg",
    name: "Basilia",
    track: "Digital Marketing Class (Early Cohort • EDD)",
    date: "EDD Edition 3",
    caption: "Basilia • Formerly Everything Debs Digital (Edition 3)",
  },
  {
    id: "shot-5",
    src: "/assets/review_shot_4.jpg",
    name: "Omolola Falusi",
    track: "Digital Masterclass (Early Cohort • EDD)",
    date: "Nov 2022",
    caption: "Omolola Falusi • Formerly Everything Debs Digital (Edition 1)",
  },
];

export default function ReviewsDeck() {
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [zoomedReviewImg, setZoomedReviewImg] = useState(null);

  return (
    <section className="pb-16 pt-4 bg-[#FFF6D6] border-b border-[#F3E2A6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div data-reveal="" className="pt-4 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#3E0067] text-[#FFCE1F] text-xs font-extrabold uppercase tracking-wider mb-2">
                250+ Alumni Voices • 2022–2026
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#181224]">
                What Learners Say About the Path
              </h3>
              <p className="text-xs sm:text-sm text-[#4B3B63] mt-1">
                Real feedback from our early cohorts (formerly{" "}
                <strong>Everything Debs Digital</strong>, 2022) through our
                rebrand to <strong>Avvistra</strong>.
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E7DFF0] text-xs font-extrabold text-[#3E0067]">
              <Star className="w-4 h-4 fill-[#FFCE1F] text-[#FFCE1F]" />
              <span>4.9 / 5.0 Cohort Satisfaction</span>
            </div>
          </div>

          <div className="relative flex flex-col items-center pt-4 pb-4">
            {/* Left Floating Animated Quote Pills */}
            <div className="hidden lg:flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#E7DFF0] shadow-lg hover:shadow-xl hover:border-[#3E0067] hover:scale-105 transition-all duration-300 text-xs font-extrabold text-[#181224] absolute left-4 xl:left-10 top-14 animate-float-left select-none z-20">
              <Star className="w-4 h-4 fill-[#FFCE1F] text-[#FFCE1F] shrink-0" />
              <span>&ldquo;Practical, structured and easy to apply&rdquo;</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#E7DFF0] shadow-lg hover:shadow-xl hover:border-[#3E0067] hover:scale-105 transition-all duration-300 text-xs font-extrabold text-[#181224] absolute left-8 xl:left-16 bottom-24 animate-float-left-alt select-none z-20">
              <Star className="w-4 h-4 fill-[#FFCE1F] text-[#FFCE1F] shrink-0" />
              <span>&ldquo;Cleared up every SEO confusion I had&rdquo;</span>
            </div>

            {/* Right Floating Animated Quote Pills */}
            <div className="hidden lg:flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#E7DFF0] shadow-lg hover:shadow-xl hover:border-[#3E0067] hover:scale-105 transition-all duration-300 text-xs font-extrabold text-[#181224] absolute right-4 xl:right-10 top-20 animate-float-right select-none z-20">
              <Star className="w-4 h-4 fill-[#FFCE1F] text-[#FFCE1F] shrink-0" />
              <span>&ldquo;Real hands-on feedback every week&rdquo;</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#E7DFF0] shadow-lg hover:shadow-xl hover:border-[#3E0067] hover:scale-105 transition-all duration-300 text-xs font-extrabold text-[#181224] absolute right-8 xl:right-16 bottom-16 animate-float-right-alt select-none z-20">
              <Star className="w-4 h-4 fill-[#FFCE1F] text-[#FFCE1F] shrink-0" />
              <span>&ldquo;Built my confidence for remote work&rdquo;</span>
            </div>

            {/* Fanned Screenshot Deck */}
            <div className="relative w-full max-w-[300px] sm:max-w-[320px] h-[470px] mx-auto select-none">
              {REVIEW_SCREENSHOT_DECK.map((item, idx) => {
                const len = REVIEW_SCREENSHOT_DECK.length;
                const pos = (idx - activeReviewIdx + len) % len;
                const isFront = pos === 0;

                let cardTransform;
                let zIdx;
                if (isFront) {
                  cardTransform = "translateX(0px) rotate(0deg) scale(1)";
                  zIdx = 30;
                } else if (pos === 1) {
                  cardTransform = "translateX(26px) rotate(6deg) scale(0.93)";
                  zIdx = 20;
                } else {
                  cardTransform = "translateX(-26px) rotate(-6deg) scale(0.93)";
                  zIdx = 10;
                }

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (isFront) {
                        setZoomedReviewImg({
                          src: item.src,
                          title: item.caption,
                        });
                      } else {
                        setActiveReviewIdx(idx);
                      }
                    }}
                    style={{
                      zIndex: zIdx,
                      transform: cardTransform,
                      transition:
                        "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="absolute inset-0 rounded-[1.75rem] bg-white border-[3px] border-[#3E0067] shadow-2xl overflow-hidden cursor-pointer flex flex-col justify-between"
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="flex-1 min-h-0 w-full object-cover object-top"
                    />
                    <div className="bg-[#3E0067] text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0 border-t-2 border-[#FFCE1F]">
                      <div className="min-w-0">
                        <p className="text-sm font-black text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#D5BEEB] truncate">
                          {item.track}
                        </p>
                      </div>
                      <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#FFCE1F] text-[#181224] shrink-0">
                        {item.date}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Circular < and > Navigation Buttons */}
            <div className="flex items-center gap-4 mt-6">
              <button
                type="button"
                onClick={() =>
                  setActiveReviewIdx(
                    (prev) =>
                      (prev - 1 + REVIEW_SCREENSHOT_DECK.length) %
                      REVIEW_SCREENSHOT_DECK.length,
                  )
                }
                aria-label="Previous review"
                className="w-11 h-11 rounded-full bg-white border-2 border-[#3E0067] text-[#3E0067] hover:bg-[#3E0067] hover:text-[#FFCE1F] flex items-center justify-center shadow-sm transition active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-extrabold text-[#3E0067]">
                {activeReviewIdx + 1} / {REVIEW_SCREENSHOT_DECK.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveReviewIdx(
                    (prev) => (prev + 1) % REVIEW_SCREENSHOT_DECK.length,
                  )
                }
                aria-label="Next review"
                className="w-11 h-11 rounded-full bg-white border-2 border-[#3E0067] text-[#3E0067] hover:bg-[#3E0067] hover:text-[#FFCE1F] flex items-center justify-center shadow-sm transition active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Zoomed Review Screenshot Lightbox */}
      {zoomedReviewImg && (
        <div
          onClick={() => setZoomedReviewImg(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full bg-[#181224] rounded-3xl border-2 border-[#FFCE1F] overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3.5 flex items-center justify-between border-b border-white/10 text-white">
              <span className="text-xs font-extrabold text-[#FFCE1F]">
                {zoomedReviewImg.title}
              </span>
              <button
                type="button"
                onClick={() => setZoomedReviewImg(null)}
                aria-label="Close review preview"
                className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3">
              <img
                src={zoomedReviewImg.src}
                alt={zoomedReviewImg.title}
                className="w-full max-h-[75vh] object-contain rounded-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
