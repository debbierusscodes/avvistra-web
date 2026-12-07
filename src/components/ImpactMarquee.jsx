export default function ImpactMarquee() {
  return (
    <section
      id="impact"
      className="bg-[#3E0067] text-white py-5 border-y-2 border-[#FFCE1F]/60 overflow-hidden"
    >
      <div className="animate-marquee-left items-center">
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex items-center shrink-0">
            <span className="px-6 text-sm sm:text-base font-medium tracking-wide text-white">
              Search Engine Optimization
            </span>
            <span className="w-2 h-2 rounded-full bg-[#FFCE1F] shrink-0" />
            <span className="px-6 text-sm sm:text-base font-medium tracking-wide text-white">
              Paid Advertisement
            </span>
            <span className="w-2 h-2 rounded-full bg-[#FFCE1F] shrink-0" />
            <span className="px-6 text-sm sm:text-base font-medium tracking-wide text-white">
              Content Writing &amp; Creation
            </span>
            <span className="w-2 h-2 rounded-full bg-[#FFCE1F] shrink-0" />
            <span className="px-6 text-sm sm:text-base font-medium tracking-wide text-white">
              Brand Identity Design
            </span>
            <span className="w-2 h-2 rounded-full bg-[#FFCE1F] shrink-0" />
            <span className="px-6 text-sm sm:text-base font-medium tracking-wide text-[#FFCE1F] font-bold">
              Creative Talent Recruitment
            </span>
            <span className="w-2 h-2 rounded-full bg-[#FFCE1F] shrink-0" />
          </div>
        ))}
      </div>
    </section>
  );
}
