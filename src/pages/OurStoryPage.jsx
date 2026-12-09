export default function OurStoryPage({ openPage }) {
  return (
    <section
      id="story"
      className="pt-20 pb-14 min-h-[75vh] bg-[#FAF7F2] animate-page-enter"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => openPage("home")}
            className="text-xs font-extrabold text-[#3E0067] hover:underline"
          >
            ← Back to Avvistra Home
          </button>
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFCE1F] text-[#181224] text-xs font-extrabold uppercase tracking-wider">
            Our Story • 2022 – 2026
          </span>
        </div>

        <div className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-black text-[#181224] leading-tight">
            From <span className="text-[#3E0067]">Everything Debs Digital</span>{" "}
            to{" "}
            <span className="underline decoration-[#FFCE1F] decoration-4">
              Avvistra.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#4B3B63] leading-relaxed">
            Started in 2022 to help beginners unlock income beyond degrees—now a
            full digital marketing agency, e-learning academy (
            <strong>250+ students trained</strong>), and remote talent bridge (
            <strong>10+ placements</strong>).
          </p>
        </div>

        {/* 3-Column Showcase on Desktop | Horizontal Swipe Carousel on Mobile */}
        <div
          style={{ gap: "20px" }}
          className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0"
        >
          {/* Card 1: Our Mission */}
          <div
            style={{ boxShadow: "6px 6px 0px #FFCE1F" }}
            className="min-w-[85vw] sm:min-w-[340px] lg:min-w-0 snap-center rounded-[28px] bg-[#3E0067] text-white border-2 border-[#3E0067] p-6 flex flex-col justify-between gap-5"
          >
            <p className="text-center text-base sm:text-lg font-extrabold leading-snug text-[#F3EBFA]">
              Unlocking Income Beyond Degrees for Individuals &amp; Brands
            </p>

            <div className="rounded-2xl bg-[#FAF7F2] border-4 border-[#181224] overflow-hidden shadow-inner">
              <div className="bg-[#2A0047] px-3 py-1.5 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FFCE1F]" />
                <span className="w-2 h-2 rounded-full bg-[#C770FF]" />
                <span className="w-2 h-2 rounded-full bg-white/40" />
                <span className="text-[9px] text-[#D5BEEB] ml-2 font-bold">
                  avvistra.mission
                </span>
              </div>
              <div className="p-4 text-[#181224] space-y-2">
                <ul className="space-y-1.5 text-[11px] font-semibold text-[#181224]">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#3E0067] font-black">•</span>
                    <span>Unlock Income Beyond Degrees.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#3E0067] font-black">•</span>
                    <span>
                      Raise a world-class army of digitally skilled individuals.
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#3E0067] font-black">•</span>
                    <span>
                      Help established brands stay leaders &amp; startups become
                      giants.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                <span className="px-3 py-1 rounded-full bg-white text-[#181224] text-[11px] font-extrabold">
                  Mission
                </span>
              </div>
              <h3 className="text-xl font-black text-white">Our Mission</h3>
              <p className="text-xs text-[#D5BEEB] leading-relaxed">
                Building a world-class army of digitally skilled talent while
                empowering startups and established brands to scale.
              </p>
            </div>
          </div>

          {/* Card 2: Our Vision */}
          <div
            style={{ boxShadow: "6px 6px 0px #3E0067" }}
            className="min-w-[85vw] sm:min-w-[340px] lg:min-w-0 snap-center rounded-[28px] bg-[#FFCE1F] text-[#181224] border-2 border-[#3E0067] p-6 flex flex-col justify-between gap-5"
          >
            <p className="text-center text-base sm:text-lg font-extrabold leading-snug text-[#181224]">
              A Future Where Digital Skills Power Sustainable Careers
            </p>

            <div className="rounded-2xl bg-[#3E0067] border-4 border-[#181224] overflow-hidden text-white">
              <div className="bg-[#181224] px-3 py-1.5 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FFCE1F]" />
                <span className="w-2 h-2 rounded-full bg-[#C770FF]" />
                <span className="w-2 h-2 rounded-full bg-white/40" />
                <span className="text-[9px] text-[#FFCE1F] ml-2 font-bold">
                  avvistra.vision
                </span>
              </div>
              <div className="p-4 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider bg-[#FFCE1F] text-[#181224] px-2 py-0.5 rounded">
                  Long-Term Goal
                </span>
                <p className="text-[11px] text-[#E4D5F3] leading-relaxed">
                  Every individual possesses the digital skills needed for
                  sustainable income—where startups grow into giants and brands
                  continually innovate.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                <span className="px-3 py-1 rounded-full bg-[#3E0067] text-white text-[11px] font-extrabold">
                  Vision
                </span>
              </div>
              <h3 className="text-xl font-black text-[#181224]">Our Vision</h3>
              <p className="text-xs text-[#181224]/85 font-medium leading-relaxed">
                Bridging education and execution so talent earns globally and
                transformational brands thrive.
              </p>
            </div>
          </div>

          {/* Card 3: Our Brand Promise */}
          <div
            style={{ boxShadow: "6px 6px 0px #FFCE1F" }}
            className="min-w-[85vw] sm:min-w-[340px] lg:min-w-0 snap-center rounded-[28px] bg-[#3E0067] text-white border-2 border-[#3E0067] p-6 flex flex-col justify-between gap-5"
          >
            <p className="text-center text-base sm:text-lg font-extrabold leading-snug text-[#F3EBFA]">
              Creating Digital Solutions for a Transformational Brand
            </p>

            <div className="rounded-2xl bg-[#FAF7F2] border-4 border-[#181224] overflow-hidden text-[#181224]">
              <div className="bg-[#2A0047] px-3 py-1.5 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FFCE1F]" />
                <span className="w-2 h-2 rounded-full bg-[#C770FF]" />
                <span className="w-2 h-2 rounded-full bg-white/40" />
                <span className="text-[9px] text-[#D5BEEB] ml-2 font-bold">
                  avvistra.promise
                </span>
              </div>
              <div className="p-4 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#3E0067] bg-[#EFEAF6] px-2 py-0.5 rounded">
                  How We Deliver
                </span>
                <ul className="space-y-1 text-[11px] font-semibold text-[#181224]">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#3E0067] font-black">•</span>
                    <span>Practical skill mastery over empty theory.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#3E0067] font-black">•</span>
                    <span>Verified credentials &amp; transparent vetting.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#3E0067] font-black">•</span>
                    <span>End-to-end hiring &amp; agency accountability.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                <span className="px-3 py-1 rounded-full bg-white text-[#181224] text-[11px] font-extrabold">
                  Brand Promise
                </span>
              </div>
              <h3 className="text-xl font-black text-white">
                Our Brand Promise
              </h3>
              <p className="text-xs text-[#D5BEEB] leading-relaxed">
                From Everything Debs Digital in 2022 to Avvistra today—training
                250+ learners and placing global creative talent.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
