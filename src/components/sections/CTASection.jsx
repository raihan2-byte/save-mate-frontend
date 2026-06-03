import { ArrowRight, Sparkles, ShieldCheck, PiggyBank, Brain } from "lucide-react";

function CTASection() {
  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        <div
          className="
            relative
            overflow-hidden
            rounded-4xl
            md:rounded-[40px]

            border
            border-white/10

            bg-white/5
            backdrop-blur-2xl

            p-8
            md:p-12
            lg:p-16
          "
        >
          <div
            className="
              absolute
              -top-40
              left-1/2
              -translate-x-1/2

              w-125
              h-125

              rounded-full
              bg-emerald-500/20

              blur-[180px]
            "
          />

          <div
            className="
              absolute
              bottom-0
              right-0

              w-87.5
              h-87.5

              rounded-full
              bg-cyan-500/10

              blur-[140px]
            "
          />

          <div className="relative z-10 text-center">
            <div
              className="
                inline-flex
                items-center
                gap-2

                px-4
                py-2

                rounded-full

                bg-emerald-500/10
                border
                border-emerald-500/20

                text-emerald-300
                text-sm
                font-medium
              "
            >
              <Sparkles size={16} />
              Mulai membangun masa depan finansialmu
            </div>

            <h2
              className="
                mt-8

                text-2xl
                sm:text-4xl
                lg:text-6xl

                font-black
                leading-tight

                text-white
              "
            >
              Setiap rupiah yang kamu simpan hari ini
              <br />

              <span
                className="
                  bg-linear-to-r
                  from-emerald-400
                  to-cyan-400
                  bg-clip-text
                  text-transparent
                "
              >
                adalah kebebasan di masa depan.
              </span>
            </h2>

            <p
              className="
                mt-6

                max-w-3xl
                mx-auto

                text-sm
                md:text-lg

                text-slate-400
                leading-relaxed
              "
            >
              SaveMate membantu kamu mengelola pemasukan,
              mengontrol pengeluaran, menentukan target tabungan,
              dan mendapatkan rekomendasi finansial yang realistis
              berdasarkan kondisi hidupmu.
            </p>

            <div
              className="
                flex
                flex-wrap
                justify-center
                gap-3
                mt-8
              "
            >
              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm">
                AI Financial Coach
              </div>

              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm">
                Smart Saving Plan
              </div>

              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm">
                Daily Expense Tracking
              </div>

              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm">
                UMP Based Analysis
              </div>
            </div>

            <div
              className="
                flex
                flex-col
                sm:flex-row

                gap-4
                justify-center

                mt-10
              "
            >
              <button
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2

                  bg-emerald-500
                  hover:bg-emerald-400

                  px-8
                  py-4

                  rounded-2xl

                  font-semibold

                  text-white

                  shadow-[0_0_40px_rgba(16,185,129,0.35)]

                  transition-all
                "
              >
                Mulai Gratis
                <ArrowRight size={18} />
              </button>

              <button
                className="
                  px-8
                  py-4

                  rounded-2xl

                  border
                  border-white/10

                  bg-white/5
                  hover:bg-white/10

                  text-white

                  transition-all
                "
              >
                Lihat Demo
              </button>
            </div>

            <div
              className="
                mt-14

                grid
                grid-cols-1
                sm:grid-cols-3

                gap-4
              "
            >
              <div
                className="
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10

                  p-5
                "
              >
                <ShieldCheck
                  className="mx-auto text-emerald-400"
                  size={24}
                />

                <p className="text-3xl font-black text-white mt-3">
                  100%
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  Gratis Digunakan
                </p>
              </div>

              <div
                className="
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10

                  p-5
                "
              >
                <Brain
                  className="mx-auto text-cyan-400"
                  size={24}
                />

                <p className="text-3xl font-black text-white mt-3">
                  AI
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  Financial Coach
                </p>
              </div>

              <div
                className="
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10

                  p-5
                "
              >
                <PiggyBank
                  className="mx-auto text-emerald-400"
                  size={24}
                />

                <p className="text-3xl font-black text-white mt-3">
                  24/7
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  Monitoring Keuangan
                </p>
              </div>
            </div>

            <div
              className="
                mt-10
                pt-8
                border-t
                border-white/10
              "
            >
              <p className="text-slate-500 text-sm">
                Tidak perlu menjadi ahli keuangan untuk mulai menabung.
              </p>

              <p className="text-white font-semibold mt-2">
                Mulai dari memahami uangmu, sisanya biarkan SaveMate membantu.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;