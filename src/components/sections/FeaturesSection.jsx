import {
  Wallet,
  PiggyBank,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "Tracking Harian",
    desc: "Catat pemasukan dan pengeluaran setiap hari tanpa ribet.",
    stat: "24/7 Monitoring",
  },
  {
    icon: PiggyBank,
    title: "Target Tabungan",
    desc: "Pantau progres tabungan dan capai tujuan finansial lebih cepat.",
    stat: "3 Saving Mode",
  },
  {
    icon: Sparkles,
    title: "AI Motivation",
    desc: "Dapatkan insight, motivasi, dan evaluasi finansial setiap minggu.",
    stat: "AI Powered",
  },
];

function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-20 md:py-28"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-6">

        <div className="text-center mb-12 md:mb-16">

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
              font-semibold
            "
          >
            ✨ Core Features
          </div>

          <h2
            className="
              mt-5

              text-3xl
              sm:text-4xl
              md:text-5xl

              font-black
              tracking-tight
            "
          >
            Semua Yang Kamu Butuhkan
          </h2>

          <p
            className="
              mt-5
              max-w-2xl
              mx-auto

              text-slate-400

              text-sm
              md:text-lg
            "
          >
            SaveMate bukan hanya aplikasi pencatatan keuangan.
            Kami membantu kamu membangun kebiasaan finansial
            yang sehat dan berkelanjutan.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="
                  group
                  relative

                  overflow-hidden

                  bg-white/5
                  backdrop-blur-xl

                  border
                  border-white/10

                  rounded-3xl
                  p-7

                  hover:-translate-y-2
                  hover:border-emerald-500/30

                  transition-all
                  duration-300
                "
              >
                <div
                  className="
                    absolute
                    -top-20
                    -right-20

                    w-40
                    h-40

                    rounded-full

                    bg-emerald-500/10

                    blur-3xl

                    opacity-0
                    group-hover:opacity-100

                    transition-all
                  "
                />

                <div
                  className="
                    relative
                    z-10

                    w-14
                    h-14

                    rounded-2xl

                    bg-emerald-500/15

                    flex
                    items-center
                    justify-center

                    mb-6
                  "
                >
                  <Icon
                    size={28}
                    className="text-emerald-400"
                  />
                </div>

                <h3
                  className="
                    text-xl
                    md:text-2xl

                    font-bold
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    text-slate-400

                    mt-4

                    leading-relaxed
                  "
                >
                  {item.desc}
                </p>

                <div
                  className="
                    mt-6

                    inline-flex

                    px-3
                    py-2

                    rounded-xl

                    bg-white/5
                    border
                    border-white/10

                    text-xs
                    font-semibold

                    text-emerald-400
                  "
                >
                  {item.stat}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="
            mt-16

            grid
            grid-cols-2
            md:grid-cols-4

            gap-8

            text-center
          "
        >
          <div>
            <h3 className="text-3xl font-black text-emerald-400">
              3
            </h3>

            <p className="text-slate-500 text-sm">
              Saving Modes
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-black text-cyan-400">
              AI
            </h3>

            <p className="text-slate-500 text-sm">
              Recommendation
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-black text-white">
              UMP
            </h3>

            <p className="text-slate-500 text-sm">
              Regional Analysis
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-black text-emerald-400">
              24/7
            </h3>

            <p className="text-slate-500 text-sm">
              Monitoring
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default FeaturesSection;