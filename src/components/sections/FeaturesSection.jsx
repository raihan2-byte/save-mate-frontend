const features = [
  {
    title: "Tracking harian",
    desc: "Catat pemasukan dan pengeluaran setiap hari.",
  },
  {
    title: "Tujuan tabungan",
    desc: "Pantau progress tabungan mingguan.",
  },
  {
    title: "Motivasi mingguan",
    desc: "Dapat feedback dan motivasi finansial.",
  },
];

function FeaturesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-emerald-500 font-semibold uppercase text-sm">
            Kenapa SaveMate
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Semua yang kamu butuhkan
          </h2>

          <p className="text-gray-500 mt-4">
            Dari pencatatan harian sampai laporan mingguan.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-gray-200 p-8"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 mb-6"></div>

              <h3 className="font-bold text-xl mb-3">
                {item.title}
              </h3>

              <p className="text-gray-500">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;