function HeroSection() {
  return (
    <section className="py-28">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          Kelola keuangan, raih kebebasan
        </div>

        <h1 className="text-5xl font-bold leading-tight">
          Nabung bukan soal <br />
          pelit — tapi soal{" "}
          <span className="text-emerald-500">
            strategi
          </span>
        </h1>

        <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg">
          SaveMate membantu mencatat pengeluaran harian,
          memantau tabungan, dan memberikan feedback
          mingguan berdasarkan gaya hidupmu sendiri.
        </p>

        <div className="flex items-center justify-center gap-4 mt-10">
          <button className="bg-emerald-500 text-white px-6 py-3 rounded-xl font-semibold">
            Mulai Gratis
          </button>

          <button className="border border-gray-300 px-6 py-3 rounded-xl font-semibold">
            Lihat Demo
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;