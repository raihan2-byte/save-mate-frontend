function FoundationSection() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Sebelum nabung, kamu harus tahu pondasinya
          </h2>

          <p className="text-gray-500 mt-6">
            SaveMate membantu membangun kebiasaan finansial yang benar sejak awal.
          </p>

          <ul className="mt-8 space-y-4">
            <li>• Pisahkan mandatory expense</li>
            <li>• Tentukan target tabungan</li>
            <li>• Pantau pengeluaran mingguan</li>
            <li>• Konsisten lebih penting</li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
          <h3 className="font-bold mb-6">
            Distribusi ideal gaji bulananmu
          </h3>

          <div className="space-y-5">

            <div>
              <div className="flex justify-between mb-2">
                <span>Tabungan</span>
                <span>25%</span>
              </div>

              <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
                <div className="w-1/4 h-full bg-emerald-500"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Kebutuhan</span>
                <span>50%</span>
              </div>

              <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
                <div className="w-1/2 h-full bg-blue-500"></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default FoundationSection;