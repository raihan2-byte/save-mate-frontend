const testimonials = [
  {
    name: "Theo Derick",
    role: "Fresh Graduate",
    saved: "Rp 12.500.000",
    avatar:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Theo",
    quote:
      "Kalau mau kaya, bukan cuma soal berapa besar gaji yang kamu dapat. Tapi seberapa banyak yang berhasil kamu simpan dan pertahankan.",
  },
  {
    name: "Sarah Putri",
    role: "Karyawan Swasta",
    saved: "Rp 28.300.000",
    avatar:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah",
    quote:
      "Banyak orang fokus mencari penghasilan tambahan, tapi lupa mengelola uang yang sudah dimiliki. Kebiasaan kecil setiap hari menentukan masa depan finansialmu.",
  },
  {
    name: "Rizky Pratama",
    role: "Freelancer",
    saved: "Rp 18.900.000",
    avatar:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Rizky",
    quote:
      "Menabung bukan menyiksa diri. Menabung adalah memberi kebebasan untuk dirimu di masa depan ketika kesempatan besar datang.",
  },
];

function TestimonialSection() {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        <div className="text-center mb-14 md:mb-16">
          <div
            className="
              inline-flex
              items-center
              px-4
              py-2
              rounded-full
              border
              border-emerald-500/20
              bg-emerald-500/10
              text-emerald-300
              text-sm
              font-medium
            "
          >
            Financial Mindset
          </div>

          <h2
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-black
              mt-5
              text-white
              leading-tight
            "
          >
            Bukan soal berapa yang kamu hasilkan
          </h2>

          <p
            className="
              text-slate-400
              mt-5
              max-w-2xl
              mx-auto
              text-sm
              md:text-base
            "
          >
            Kebebasan finansial dibangun dari kebiasaan kecil yang dilakukan
            secara konsisten setiap hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                p-6
                md:p-8
                hover:-translate-y-2
                hover:border-emerald-500/30
                transition-all
                duration-300
              "
            >
              <div
                className="
                  absolute
                  top-0
                  right-0
                  w-40
                  h-40
                  bg-emerald-500/10
                  blur-3xl
                  rounded-full
                "
              />

              <div className="relative z-10">
                <div
                  className="
                    text-5xl
                    md:text-6xl
                    text-emerald-400
                    leading-none
                  "
                >
                  "
                </div>

                <p
                  className="
                    text-sm
                    md:text-base
                    text-slate-300
                    leading-relaxed
                    mt-3
                  "
                >
                  {item.quote}
                </p>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="
                        w-12
                        h-12
                        md:w-14
                        md:h-14
                        rounded-full
                        border
                        border-white/10
                        bg-slate-800
                      "
                    />

                    <div>
                      <h4 className="font-bold text-white">
                        {item.name}
                      </h4>

                      <p className="text-sm text-slate-500">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span
                      className="
                        inline-flex
                        items-center
                        px-3
                        py-1
                        rounded-full
                        bg-emerald-500/10
                        border
                        border-emerald-500/20
                        text-emerald-300
                        text-xs
                        font-medium
                      "
                    >
                      Total Saving {item.saved}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="
            mt-14
            md:mt-16
            relative
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            p-6
            md:p-10
            text-center
          "
        >
          <div
            className="
              absolute
              inset-0
              bg-linear-to-r
              from-emerald-500/5
              via-transparent
              to-cyan-500/5
            "
          />

          <div className="relative z-10">
            <h3
              className="
                text-2xl
                md:text-3xl
                font-black
                text-white
                leading-tight
              "
            >
              SaveMate membantu mengubah kebiasaan menjadi hasil
            </h3>

            <p
              className="
                text-slate-400
                mt-4
                max-w-2xl
                mx-auto
                text-sm
                md:text-base
              "
            >
              Catat pemasukan, kendalikan pengeluaran, bangun target tabungan,
              dan biarkan AI membantu menjaga konsistensimu setiap minggu.
            </p>

            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-3
                gap-4
                mt-8
              "
            >
              <div
                className="
                  px-5
                  py-4
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10
                "
              >
                <p className="text-2xl font-black text-white">
                  10K+
                </p>

                <p className="text-sm text-slate-500">
                  Transaksi Dicatat
                </p>
              </div>

              <div
                className="
                  px-5
                  py-4
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10
                "
              >
                <p className="text-2xl font-black text-white">
                  95%
                </p>

                <p className="text-sm text-slate-500">
                  Konsistensi Saving
                </p>
              </div>

              <div
                className="
                  px-5
                  py-4
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10
                "
              >
                <p className="text-2xl font-black text-white">
                  24/7
                </p>

                <p className="text-sm text-slate-500">
                  AI Financial Coach
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;