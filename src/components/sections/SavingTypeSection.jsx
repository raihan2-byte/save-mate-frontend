const savingTypes = [
  {
    title: "Frugal",
    percent: "40-50%",
    color: "bg-emerald-100",
  },
  {
    title: "Recommended",
    percent: "20-30%",
    color: "bg-blue-100",
  },
  {
    title: "Normal",
    percent: "10-15%",
    color: "bg-orange-100",
  },
];

function SavingTypeSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-emerald-500 font-semibold uppercase text-sm">
            Pilih gaya hidupmu
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Tipe saving yang sesuai kamu
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {savingTypes.map((item, index) => (
            <div
              key={index}
              className={`${item.color} rounded-3xl p-8`}
            >
              <h3 className="text-4xl font-bold">
                {item.percent}
              </h3>

              <p className="font-semibold mt-4">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default SavingTypeSection;