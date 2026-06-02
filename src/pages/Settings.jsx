import {
  User,
  Wallet,
  Target,
  Moon,
  RefreshCcw,
  Info,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";

function Settings() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-slate-100 to-slate-50 lg:flex">
      <Sidebar />

      <main
        className="
          flex-1
          pt-24
          lg:pt-8
          px-5
          lg:px-10
          pb-10
        "
      >
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-slate-900">
            Settings ⚙️
          </h1>

          <p className="text-slate-500 mt-2">
            Kelola preferensi aplikasi dan informasi pribadi.
          </p>
        </div>

        {/* PROFILE */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_15px_50px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center">
              <User className="text-emerald-600" size={28} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Raihan Alfarisi
              </h2>

              <p className="text-slate-500">
                Recommended Saver
              </p>
            </div>
          </div>
        </div>

        {/* SETTINGS LIST */}
        <div className="mt-8 space-y-4">
          {/* Salary */}
          <div className="bg-white rounded-3xl p-5 flex items-center justify-between shadow-[0_15px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <Wallet className="text-emerald-600" size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Monthly Salary
                </h3>

                <p className="text-sm text-slate-500">
                  Rp 5.000.000
                </p>
              </div>
            </div>

            <button className="text-emerald-500 font-semibold">
              Edit
            </button>
          </div>

          {/* Target */}
          <div className="bg-white rounded-3xl p-5 flex items-center justify-between shadow-[0_15px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">
                <Target className="text-blue-600" size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Saving Target
                </h3>

                <p className="text-sm text-slate-500">
                  Rp 20.000.000
                </p>
              </div>
            </div>

            <button className="text-blue-500 font-semibold">
              Edit
            </button>
          </div>

          {/* Dark Mode */}
          <div className="bg-white rounded-3xl p-5 flex items-center justify-between shadow-[0_15px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center">
                <Moon className="text-slate-700" size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Dark Mode
                </h3>

                <p className="text-sm text-slate-500">
                  Coming soon
                </p>
              </div>
            </div>

            <input type="checkbox" disabled />
          </div>

          {/* Reset */}
          <div className="bg-white rounded-3xl p-5 flex items-center justify-between shadow-[0_15px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center">
                <RefreshCcw className="text-red-500" size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Reset Data
                </h3>

                <p className="text-sm text-slate-500">
                  Hapus semua transaksi
                </p>
              </div>
            </div>

            <button className="text-red-500 font-semibold">
              Reset
            </button>
          </div>

          {/* About */}
          <div className="bg-white rounded-3xl p-5 flex items-center gap-4 shadow-[0_15px_50px_rgba(15,23,42,0.08)]">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center">
              <Info className="text-purple-600" size={22} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                About SaveMate
              </h3>

              <p className="text-sm text-slate-500">
                Version 1.0.0
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;