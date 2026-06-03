import { Link } from "react-router-dom";

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="relative min-h-screen bg-slate-950 overflow-hidden">
      <div
        className="
          absolute
          top-0
          left-0
          w-125
          h-125
          bg-emerald-500/20
          blur-[180px]
          rounded-full
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          w-125
          h-125
          bg-cyan-500/10
          blur-[180px]
          rounded-full
        "
      />

      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]
          bg-size-[60px_60px]
        "
      />

      <div className="relative z-10 min-h-screen flex">
        <div className="hidden md:flex w-[45%] lg:w-1/2 p-8 lg:p-16 flex-col justify-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl bg-linear-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-black shadow-[0_0_40px_rgba(16,185,129,0.35)]">
              S
            </div>

            <div>
              <h1 className="text-lg lg:text-xl font-black text-white">
                SaveMate
              </h1>

              <p className="text-xs lg:text-sm text-slate-400">
                Smart Saving Assistant
              </p>
            </div>
          </div>

          <div>
            <div className="inline-flex px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs lg:text-sm my-5">
              Financial Freedom Starts Here
            </div>

            <h2 className="text-3xl lg:text-6xl font-black text-white leading-tight">
              Kelola uangmu.
              <br />
              <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Bangun masa depanmu.
              </span>
            </h2>

            <p className="mt-4 lg:mt-6 text-sm lg:text-lg text-slate-400 max-w-md lg:max-w-lg">
              SaveMate membantu kamu mencatat pemasukan, mengontrol pengeluaran,
              dan membangun kebiasaan menabung yang konsisten.
            </p>
          </div>

          <div className="flex gap-4 lg:gap-8 flex-wrap">
            <div>
              <p className="text-xl lg:text-3xl font-black text-white">AI</p>

              <p className="text-xs lg:text-sm text-slate-500">
                Financial Coach
              </p>
            </div>

            <div>
              <p className="text-xl lg:text-3xl font-black text-emerald-400">
                24/7
              </p>

              <p className="text-xs lg:text-sm text-slate-500">
                Expense Tracking
              </p>
            </div>

            <div>
              <p className="text-xl lg:text-3xl font-black text-cyan-400">
                UMP
              </p>

              <p className="text-xs lg:text-sm text-slate-500">
                Smart Analysis
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 md:px-6 py-8 md:py-10">
          <div className="w-full max-w-sm lg:max-w-md rounded-[28px] lg:rounded-4xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 md:p-8 lg:p-10 shadow-[0_0_80px_rgba(0,0,0,0.35)]">
            <div className="mb-8">
              <h1 className="text-2xl lg:text-3xl font-black text-white">
                {title}
              </h1>

              <p className="text-slate-400 mt-2 text-sm lg:text-base">
                {subtitle}
              </p>
            </div>

            {children}

            <div className="mt-8 text-center">
              <Link
                to="/"
                className="text-sm text-emerald-400 hover:text-emerald-300 transition-all"
              >
                ← Kembali ke Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
