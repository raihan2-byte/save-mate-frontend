import Sidebar from "../components/layout/Sidebar";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  PiggyBank,
  TrendingUp,
} from "lucide-react";

function Dashboard() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-slate-100 to-slate-50 lg:flex">
      <Sidebar />

      <main
        className="
          flex-1
          pt-24 lg:pt-10
          p-5 lg:p-10
          overflow-y-auto
        "
      >
        <div
          className="
            relative
            overflow-hidden
            rounded-4xl
            bg-linear-to-br
            from-emerald-500
            via-emerald-400
            to-teal-500
            p-8 lg:p-10
            text-white

            shadow-[0_0_60px_rgba(16,185,129,0.25)]
          "
        >
          <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
          <div className="absolute right-20 bottom-0 w-24 h-24 rounded-full bg-white/10" />

          <div className="relative z-10">
            <p className="text-white/80 text-sm uppercase tracking-widest">
              Total Balance
            </p>

            <h1 className="mt-3 text-4xl lg:text-6xl font-black">
              Rp 5.300.000
            </h1>

            <div className="mt-6 inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <TrendingUp size={16} />
              +12.8% dari bulan lalu
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl lg:text-4xl font-black text-slate-900">
            Halo Raihan 👋
          </h2>

          <p className="text-slate-500 mt-2">
            Berikut ringkasan kondisi keuanganmu hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
          <div
            className="
              bg-white
              rounded-3xl
              p-6
              border border-white/60

              shadow-[0_0_30px_rgba(15,23,42,0.08)]
            "
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm">
                  Total Income
                </p>

                <h2 className="text-3xl font-black mt-3 text-emerald-500">
                  Rp 8.500.000
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <ArrowDownCircle
                  size={28}
                  className="text-emerald-600"
                />
              </div>
            </div>
          </div>

          <div
            className="
              bg-white
              rounded-3xl
              p-6
              border border-white/60

              shadow-[0_0_30px_rgba(15,23,42,0.08)]
            "
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm">
                  Total Expense
                </p>

                <h2 className="text-3xl font-black mt-3 text-red-500">
                  Rp 3.200.000
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center">
                <ArrowUpCircle
                  size={28}
                  className="text-red-600"
                />
              </div>
            </div>
          </div>

          <div
            className="
              bg-white
              rounded-3xl
              p-6
              border border-white/60

              shadow-[0_0_30px_rgba(15,23,42,0.08)]
            "
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm">
                  Saving Progress
                </p>

                <h2 className="text-3xl font-black mt-3 text-amber-500">
                  68%
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">
                <PiggyBank
                  size={28}
                  className="text-amber-600"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          <div
            className="
              bg-white
              rounded-3xl
              p-8

              shadow-[0_0_35px_rgba(15,23,42,0.08)]
            "
          >
            <h3 className="text-xl font-bold text-slate-900">
              Financial Health
            </h3>

            <div className="mt-6">
              <div className="flex justify-between mb-3">
                <span className="text-slate-500">
                  Kondisi Keuangan
                </span>

                <span className="font-bold text-emerald-500">
                  Sangat Baik
                </span>
              </div>

              <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[82%] bg-linear-to-r from-emerald-400 to-emerald-600 rounded-full" />
              </div>
            </div>
          </div>

          <div
            className="
              rounded-3xl
              p-8
              bg-linear-to-br
              from-slate-900
              via-slate-800
              to-slate-900
              text-white

              shadow-[0_0_50px_rgba(15,23,42,0.15)]
            "
          >
            <h3 className="text-xl font-bold">
              Weekly Motivation 🚀
            </h3>

            <p className="mt-5 text-slate-300 leading-relaxed">
              Kamu sudah cukup konsisten minggu ini.
              Pengeluaran kebutuhan primer masih aman dan
              rasio tabungan berada di atas target.
              Pertahankan ritme ini agar tujuan finansialmu
              tercapai lebih cepat.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;