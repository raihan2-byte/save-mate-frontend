function TestimonialSection() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-emerald-500 font-semibold uppercase text-sm">
            Kata mereka
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Orang-orang yang sudah buktiin
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {[1,2,3].map((item) => (
            <div
              key={item}
              className="border border-gray-200 rounded-3xl p-8"
            >
              <p className="text-gray-600 leading-relaxed">
                “SaveMate bantu saya lebih disiplin mengatur uang.”
              </p>

              <div className="mt-8">
                <h4 className="font-bold">
                  Theo Derick
                </h4>

                <p className="text-sm text-gray-500">
                  Fresh graduate
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default TestimonialSection;