import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { HERO_DECK_CARDS } from "../data/heroData";

export default function HeroDeck({ scrollToSection }) {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [dragStartX, setDragStartX] = useState(null);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const didSwipeRef = useRef(false);

  const nextDeckCard = () =>
    setActiveCardIndex((prev) => (prev + 1) % HERO_DECK_CARDS.length);
  const prevDeckCard = () =>
    setActiveCardIndex(
      (prev) => (prev - 1 + HERO_DECK_CARDS.length) % HERO_DECK_CARDS.length,
    );

  const onPointerDown = (e) => {
    didSwipeRef.current = false;
    setDragStartX(e.clientX);
    setIsDragging(true);
  };

  const onPointerMove = (e) => {
    if (!isDragging || dragStartX === null) return;
    const offset = e.clientX - dragStartX;
    if (Math.abs(offset) > 10) didSwipeRef.current = true;
    setDragOffsetX(offset);
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    if (dragOffsetX < -45) nextDeckCard();
    else if (dragOffsetX > 45) prevDeckCard();
    setDragStartX(null);
    setDragOffsetX(0);
    setIsDragging(false);
  };

  const handleCardClick = () => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    nextDeckCard();
  };

  return (
    <section
      id="hero"
      data-reveal=""
      className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 overflow-hidden"
    >
      <img
        src="/assets/avvistra-mark.png"
        alt=""
        aria-hidden="true"
        className="w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] absolute -bottom-20 -left-20 opacity-15 pointer-events-none select-none object-contain"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#181224] leading-[1.05]">
            Learn Practical{" "}
            <span className="relative inline-block px-2">
              <span className="relative z-10 text-[#3E0067]">SEO</span>
              <span className="absolute inset-x-0 bottom-1 h-4 bg-[#FFCE1F] -z-0 rounded-md" />
            </span>
            . Step Into <span className="text-[#3E0067]">Global Remote</span>{" "}
            Careers.
          </h1>

          <p className="text-base sm:text-lg text-[#4B3B63] leading-relaxed max-w-xl">
            <strong className="text-[#3E0067]">
              Unlock Income Beyond Degrees.
            </strong>{" "}
            Avvistra is a digital marketing agency and e-learning company
            connecting practical SEO training and the{" "}
            <strong className="text-[#181224]">
              Avvistra Scholars Program
            </strong>{" "}
            directly with global remote job opportunities.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => scrollToSection("scholars")}
              className="px-7 py-3.5 rounded-full text-sm font-extrabold bg-[#3E0067] hover:bg-[#2E174C] text-white shadow-lg shadow-[#3E0067]/20 flex items-center gap-2 transition active:scale-95"
            >
              Apply for Avvistra Scholars
              <ArrowRight className="w-4 h-4 text-[#FFCE1F]" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("seo-lab")}
              className="px-6 py-3.5 rounded-full text-sm font-extrabold bg-[#FFCE1F] hover:bg-[#f5be0b] text-[#181224] transition active:scale-95"
            >
              Try the Live SEO Lab
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center">
          <div
            className="relative w-full max-w-sm h-[360px] select-none touch-pan-y"
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
          >
            {HERO_DECK_CARDS.map((card, idx) => {
              const len = HERO_DECK_CARDS.length;
              const pos = (idx - activeCardIndex + len) % len;
              const isFront = pos === 0;
              const themeClasses =
                card.theme === "purple"
                  ? "bg-[#3E0067] text-white border-2 border-[#2A1546]"
                  : card.theme === "yellow"
                    ? "bg-[#FFCE1F] text-[#181224] border-2 border-[#3E0067]"
                    : card.theme === "lavender"
                      ? "bg-[#EFEAF6] text-[#181224] border-2 border-[#3E0067]"
                      : "bg-white text-[#181224] border-2 border-[#3E0067]";

              const transformStyle = isFront
                ? `translateX(${dragOffsetX}px) rotate(${dragOffsetX * 0.045}deg) scale(1)`
                : pos === 1
                  ? "translate(14px, 12px) rotate(2.5deg) scale(0.96)"
                  : pos === 2
                    ? "translate(26px, 22px) rotate(5deg) scale(0.92)"
                    : "translate(34px, 30px) rotate(7deg) scale(0.88)";

              return (
                <div
                  key={card.id}
                  onPointerDown={isFront ? onPointerDown : undefined}
                  onClick={handleCardClick}
                  style={{
                    zIndex: len - pos,
                    transform: transformStyle,
                    opacity: pos === 3 ? 0.78 : pos === 2 ? 0.9 : 1,
                    transition:
                      isFront && isDragging
                        ? "none"
                        : "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={`absolute inset-0 rounded-[2rem] p-7 flex flex-col justify-between shadow-xl ${themeClasses} ${
                    isFront
                      ? "cursor-grab active:cursor-grabbing"
                      : "cursor-pointer"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <img
                      src="/assets/avvistra-mark.png"
                      alt="Avvistra Mark"
                      className="w-12 h-12 object-contain pointer-events-none"
                    />
                    <span
                      className={`px-3.5 py-1 rounded-full text-xs font-extrabold ${
                        card.theme === "yellow"
                          ? "bg-[#3E0067] text-[#FFCE1F]"
                          : "bg-[#FFCE1F] text-[#181224]"
                      }`}
                    >
                      {card.tag}
                    </span>
                  </div>
                  <div className="my-auto space-y-2">
                    <p
                      className={`text-4xl font-black ${
                        card.theme === "purple"
                          ? "text-[#FFCE1F]"
                          : "text-[#3E0067]"
                      }`}
                    >
                      {card.stat}
                    </p>
                    <h3 className="text-xl font-black leading-snug">
                      {card.title}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        card.theme === "purple"
                          ? "text-[#E4D5F3]"
                          : "text-[#4B3B63]"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold opacity-80">
                    <span>{card.footerLeft}</span>
                    <span>{card.footerRight}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-3 mt-10">
            <button
              type="button"
              aria-label="Previous card"
              onClick={prevDeckCard}
              className="w-8 h-8 rounded-full bg-white border border-[#E7DFF0] text-[#3E0067] flex items-center justify-center hover:border-[#3E0067] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-center gap-2">
              {HERO_DECK_CARDS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`Show card ${idx + 1}`}
                  onClick={() => setActiveCardIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    activeCardIndex === idx
                      ? "w-7 bg-[#3E0067]"
                      : "w-2.5 bg-[#D5BEEB]"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next card"
              onClick={nextDeckCard}
              className="w-8 h-8 rounded-full bg-[#3E0067] text-white flex items-center justify-center hover:bg-[#2A0047] transition"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
