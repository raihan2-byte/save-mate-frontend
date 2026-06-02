import { Link } from "react-router-dom";

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">

      <div className="hidden lg:flex w-1/2 bg-emerald-500 text-white p-16 flex-col justify-between">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white text-emerald-500 flex items-center justify-center font-bold">
            S
          </div>

          <h1 className="text-2xl font-bold">
            SaveMate
          </h1>
        </div>

        <div>
          <h2 className="text-5xl font-bold leading-tight">
            Kelola uangmu.
            <br />
            Bangun masa depanmu.
          </h2>

          <p className="mt-6 text-lg text-emerald-100">
            SaveMate membantu kamu lebih disiplin
            dalam mengatur keuangan harian.
          </p>
        </div>

        <p className="text-sm text-emerald-100">
          © 2025 SaveMate
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-10">

        <div className="w-full max-w-md bg-white rounded-3xl p-10 shadow-sm border border-gray-200">

          <div className="mb-8">
            <h1 className="text-3xl font-bold">
              {title}
            </h1>

            <p className="text-gray-500 mt-2">
              {subtitle}
            </p>
          </div>

          {children}

          <div className="mt-8 text-center text-sm text-gray-500">
            <Link
              to="/"
              className="text-emerald-500 font-medium"
            >
              ← Kembali ke Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AuthLayout;