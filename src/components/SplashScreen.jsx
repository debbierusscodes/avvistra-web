export default function SplashScreen({ progress }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#3E0067] flex flex-col items-center justify-center
p-6 text-white select-none overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className="mb-5 transition-all duration-500"
          style={{
            transform:
              progress < 30
                ? "scale(0.75)"
                : progress < 90
                  ? "scale(1.08)"
                  : "scale(1)",
          }}
        >
          <img
            src="/assets/avvistra-mark.png"
            alt="Avvistra Transparent Mark"
            className="w-24 h-24 object-contain drop-shadow-2xl"
          />
        </div>
        <img
          src="/assets/avvistra-wordmark-white.png"
          alt="Avvistra."
          className="h-9 w-auto object-contain mb-2"
        />
        <p className="text-xs uppercase tracking-[0.22em] text-[#FFCE1F] font-bold">
          SEO Skills • Scholars • Remote Talent
        </p>
        <div className="w-56 h-1.5 bg-[#2A1546] rounded-full overflow-hidden mt-6">
          <div
            className="h-full bg-[#FFCE1F] transition-all duration-300 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
