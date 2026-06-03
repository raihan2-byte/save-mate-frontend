function HeroSection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm font-medium mb-6">
          💰 Smart Saving Assistant
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight">
          Nabung bukan soal
          <br />
          <span className="text-white">menahan diri,</span>{" "}
          <span className=" bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            tapi strategi.
          </span>
        </h1>

        <p
          className="
        mt-6
        md:mt-8

        max-w-3xl
        mx-auto

        text-base
        sm:text-lg
        md:text-xl

        text-slate-400
        leading-relaxed
      "
        >
          SaveMate membantu kamu menentukan jumlah tabungan ideal, mengontrol
          pengeluaran harian, dan membangun kebiasaan finansial yang sehat
          berdasarkan gaji, UMP daerah, serta gaya hidup yang kamu pilih.
        </p>

        <div className="mt-8 md:mt-10 flex flex-wrap justify-center gap-2 md:gap-3">
          {[
            "Frugal Mode",
            "AI Recommendation",
            "Daily Expense Tracking",
            "Financial Motivation",
          ].map((item) => (
            <div
              key={item}
              className="
            px-3
            md:px-4

            py-2

            rounded-full

            bg-white/5
            border
            border-white/10

            text-slate-300

            text-xs
            sm:text-sm
          "
            >
              {item}
            </div>
          ))}
        </div>

        <div
          className="
        flex
        flex-col
        sm:flex-row

        items-center
        justify-center

        gap-3
        md:gap-4

        mt-10
        md:mt-12
      "
        >
          <button
            className="
          w-full
          sm:w-auto

          px-7
          py-4

          rounded-2xl

          bg-emerald-500
          hover:bg-emerald-400

          text-white
          font-semibold

          shadow-[0_0_40px_rgba(16,185,129,0.35)]

          transition-all
        "
          >
            Mulai Gratis
          </button>

          <button
            className="
          w-full
          sm:w-auto

          px-7
          py-4

          rounded-2xl

          border
          border-white/10

          bg-white/5
          hover:bg-white/10

          text-white
          font-semibold

          transition-all
        "
          >
            Lihat Demo
          </button>
        </div>

        <div
          className="
        mt-14
        md:mt-20

        grid
        grid-cols-2
        md:grid-cols-4

        gap-8
      "
        >
          <div>
            <h3 className="text-2xl md:text-3xl font-black text-emerald-400">
              3
            </h3>

            <p className="text-slate-500 text-xs md:text-sm mt-1">
              Saving Mode
            </p>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-black text-cyan-400">
              AI
            </h3>

            <p className="text-slate-500 text-xs md:text-sm mt-1">
              Financial Coach
            </p>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-black text-white">UMP</h3>

            <p className="text-slate-500 text-xs md:text-sm mt-1">
              Regional Analysis
            </p>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-black text-emerald-400">
              24/7
            </h3>

            <p className="text-slate-500 text-xs md:text-sm mt-1">
              Expense Tracking
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
