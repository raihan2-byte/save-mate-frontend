import { useState } from "react";
import {
  User,
  MapPin,
  Briefcase,
  Wallet,
  Calendar,
  Target,
  PiggyBank,
  Sparkles,
} from "lucide-react";

function PersonalData() {
  const [form, setForm] = useState({
    full_name: "",
    city: "",
    employment_status: "EMPLOYEE",
    monthly_salary: "",
    payday_date: "",
    mandatory_expense: "",
    financial_goal: "",
    saving_type: "RECOMMENDED",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(form);
  };

  const savingOptions = [
    {
      value: "FRUGAL",
      title: "Frugal Mode",
      desc: "Fokus menabung secepat mungkin",
      saving: "50%",
      color: "border-emerald-500 bg-emerald-50",
    },
    {
      value: "RECOMMENDED",
      title: "Recommended",
      desc: "Dihitung AI berdasarkan kondisi finansial",
      saving: "AI",
      color: "border-blue-500 bg-blue-50",
    },
    {
      value: "NORMAL",
      title: "Normal Mode",
      desc: "Keseimbangan hidup dan tabungan",
      saving: "30%",
      color: "border-amber-500 bg-amber-50",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-slate-100 to-slate-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* HERO */}
        <div
          className="
            relative
            overflow-hidden
            rounded-4xl
            bg-linear-to-br
            from-emerald-500
            via-emerald-400
            to-teal-500
            p-8
            lg:p-10
            text-white
            shadow-[0_25px_80px_rgba(16,185,129,0.25)]
            mb-8
          "
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute right-20 bottom-0 w-24 h-24 rounded-full bg-white/10" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm">
              <Sparkles size={16} />
              Onboarding Finansial
            </div>

            <h1 className="text-4xl lg:text-5xl font-black mt-5">
              Selamat Datang di SaveMate 🚀
            </h1>

            <p className="mt-4 text-white/85 max-w-2xl">
              Kami akan membantu membuat strategi menabung terbaik
              berdasarkan kondisi finansial dan gaya hidupmu.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* DATA PRIBADI */}
          <div className="bg-white rounded-3xl p-8 shadow-[0_0_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3 mb-6">
              <User className="text-emerald-500" />
              <h2 className="text-2xl font-black text-slate-900">
                Data Pribadi
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Nama Lengkap
                </label>

                <input
                  type="text"
                  name="full_name"
                  value={form.full_name}
                  onChange={handleChange}
                  placeholder="Raihan Alfarisi"
                  className="w-full mt-2 px-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Kota / Kabupaten
                </label>

                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Bandung"
                  className="w-full mt-2 px-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold text-slate-700">
                Status Pekerjaan
              </label>

              <select
                name="employment_status"
                value={form.employment_status}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="STUDENT">Mahasiswa</option>
                <option value="FRESH_GRADUATE">Fresh Graduate</option>
                <option value="EMPLOYEE">Karyawan</option>
                <option value="FREELANCER">Freelancer</option>
                <option value="BUSINESS_OWNER">Wirausaha</option>
              </select>
            </div>
          </div>

          {/* FINANSIAL */}
          <div className="bg-white rounded-3xl p-8 shadow-[0_0_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3 mb-6">
              <Wallet className="text-emerald-500" />
              <h2 className="text-2xl font-black text-slate-900">
                Kondisi Finansial
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Gaji Bulanan
                </label>

                <input
                  type="number"
                  name="monthly_salary"
                  value={form.monthly_salary}
                  onChange={handleChange}
                  placeholder="5000000"
                  className="w-full mt-2 px-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Tanggal Gajian
                </label>

                <input
                  type="number"
                  min="1"
                  max="31"
                  name="payday_date"
                  value={form.payday_date}
                  onChange={handleChange}
                  placeholder="25"
                  className="w-full mt-2 px-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold text-slate-700">
                Pengeluaran Wajib Bulanan
              </label>

              <input
                type="number"
                name="mandatory_expense"
                value={form.mandatory_expense}
                onChange={handleChange}
                placeholder="2500000"
                className="w-full mt-2 px-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          {/* GOAL */}
          <div className="bg-white rounded-3xl p-8 shadow-[0_0_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3 mb-6">
              <Target className="text-emerald-500" />
              <h2 className="text-2xl font-black text-slate-900">
                Tujuan Finansial
              </h2>
            </div>

            <textarea
              rows="5"
              name="financial_goal"
              value={form.financial_goal}
              onChange={handleChange}
              placeholder="Dana darurat, beli rumah, menikah, investasi..."
              className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          {/* SAVING TYPE */}
          <div className="bg-white rounded-3xl p-8 shadow-[0_0_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3 mb-6">
              <PiggyBank className="text-emerald-500" />
              <h2 className="text-2xl font-black text-slate-900">
                Pilih Strategi Menabung
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {savingOptions.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      saving_type: item.value,
                    })
                  }
                  className={`rounded-3xl p-6 border-2 text-left transition-all hover:-translate-y-1 ${
                    form.saving_type === item.value
                      ? item.color
                      : "border-slate-200"
                  }`}
                >
                  <h3 className="font-black text-xl">
                    {item.title}
                  </h3>

                  <div className="text-4xl font-black mt-4">
                    {item.saving}
                  </div>

                  <p className="mt-3 text-sm text-slate-600">
                    {item.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="
              w-full
              bg-emerald-500
              hover:bg-emerald-600
              text-white
              py-5
              rounded-3xl
              font-bold
              text-lg
              shadow-[0_0_40px_rgba(16,185,129,0.25)]
              transition-all
            "
          >
            Simpan & Mulai Perjalanan Finansial 🚀
          </button>
        </form>
      </div>
    </div>
  );
}

export default PersonalData;