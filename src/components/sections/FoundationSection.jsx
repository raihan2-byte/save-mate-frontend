function FoundationSection() {
  const foundations = [
    {
      title: "Hitung Pengeluaran Wajib",
      desc: "Kontrakan, listrik, internet, cicilan, dan kebutuhan utama lainnya.",
    },
    {
      title: "Tentukan Target Finansial",
      desc: "Dana darurat, menikah, rumah, kendaraan, atau investasi.",
    },
    {
      title: "Analisis Gaji & UMP",
      desc: "Rekomendasi saving disesuaikan dengan daerah tempat tinggalmu.",
    },
    {
      title: "Bangun Konsistensi",
      desc: "Progress kecil yang konsisten lebih penting daripada target besar.",
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <div
            className="
              inline-flex
              items-center
              px-4
              py-2
              rounded-full
              bg-emerald-500/10
              border
              border-emerald-500/20
              text-emerald-400
              text-xs
              md:text-sm
              font-medium
            "
          >
            Financial Foundation
          </div>

          <h2
            className="
              mt-5
              text-3xl
              md:text-5xl
              font-black
              text-white
              leading-tight
            "
          >
            Menabung bukan langkah pertama.
          </h2>

          <p
            className="
              text-slate-400
              text-base
              md:text-lg
              mt-5
              leading-relaxed
            "
          >
            SaveMate membantu memastikan kondisi keuanganmu sehat
            terlebih dahulu sebelum menentukan target tabungan.
            Karena strategi yang tepat selalu dimulai dari pondasi
            yang kuat.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-4">
            {foundations.map((item, index) => (
              <div
                key={index}
                className="
                  group
                  bg-white/5
                  border
                  border-white/10
                  backdrop-blur-xl
                  rounded-3xl
                  p-5
                  md:p-6
                  hover:border-emerald-500/30
                  transition-all
                "
              >
                <div className="flex gap-4">
                  <div
                    className="
                      shrink-0
                      w-11
                      h-11
                      rounded-xl
                      bg-emerald-500/15
                      flex
                      items-center
                      justify-center
                      text-emerald-400
                      font-bold
                    "
                  >
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="font-bold text-white text-lg">
                      {item.title}
                    </h3>

                    <p className="text-slate-400 mt-2 text-sm md:text-base">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="
              relative
              overflow-hidden

              bg-white/5
              backdrop-blur-xl

              border
              border-white/10

              rounded-4xl
              p-6
              md:p-8
            "
          >
            <div
              className="
                absolute
                top-0
                right-0
                w-60
                h-60
                bg-emerald-500/10
                blur-[100px]
                rounded-full
              "
            />

            <div className="relative z-10">
              <h3 className="text-xl md:text-2xl font-bold text-white">
                Distribusi Gaji Rp 5.000.000
              </h3>

              <p className="text-slate-400 mt-2 text-sm">
                Contoh perhitungan rekomendasi SaveMate
              </p>

              <div className="space-y-6 mt-8">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-300">
                      Kebutuhan Wajib
                    </span>

                    <span className="font-bold text-cyan-400">
                      Rp 2.500.000
                    </span>
                  </div>

                  <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div className="w-1/2 h-full bg-cyan-500 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-300">
                      Tabungan
                    </span>

                    <span className="font-bold text-emerald-400">
                      Rp 1.500.000
                    </span>
                  </div>

                  <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div className="w-[30%] h-full bg-emerald-500 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-300">
                      Lifestyle
                    </span>

                    <span className="font-bold text-violet-400">
                      Rp 1.000.000
                    </span>
                  </div>

                  <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div className="w-[20%] h-full bg-violet-500 rounded-full" />
                  </div>
                </div>
              </div>

              <div
                className="
                  mt-8

                  border
                  border-emerald-500/20

                  bg-emerald-500/10

                  rounded-2xl
                  p-5
                "
              >
                <p className="text-sm text-emerald-300 leading-relaxed">
                  💡 SaveMate tidak memakai rumus tetap.
                  Perhitungan saving akan disesuaikan dengan:
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {[
                    "Gaji",
                    "UMP Daerah",
                    "Expense Wajib",
                    "Target Finansial",
                  ].map((item) => (
                    <span
                      key={item}
                      className="
                        px-3
                        py-1.5
                        rounded-full
                        bg-white/5
                        border
                        border-white/10
                        text-xs
                        text-slate-300
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-6">
                <div className="bg-white/5 rounded-2xl p-4 text-center">
                  <p className="text-emerald-400 font-black text-xl">
                    30%
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Saving
                  </p>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 text-center">
                  <p className="text-cyan-400 font-black text-xl">
                    50%
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Needs
                  </p>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 text-center">
                  <p className="text-violet-400 font-black text-xl">
                    20%
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Lifestyle
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FoundationSection;