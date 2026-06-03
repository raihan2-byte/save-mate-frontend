import { Link } from "react-router-dom";

function LoginForm() {
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("LOGIN");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div>
        <label className="block mb-2 text-slate-300 font-medium">
          Email
        </label>

        <input
          type="email"
          placeholder="masukkan email"
          className="
            w-full

            bg-white/5
            border
            border-white/10

            text-white
            placeholder:text-slate-500

            rounded-2xl
            px-4
            py-3

            outline-none

            focus:border-emerald-500
            focus:ring-2
            focus:ring-emerald-500/20

            transition-all
          "
        />
      </div>

      <div>
        <label className="block mb-2 text-slate-300 font-medium">
          Password
        </label>

        <input
          type="password"
          placeholder="masukkan password"
          className="
            w-full

            bg-white/5
            border
            border-white/10

            text-white
            placeholder:text-slate-500

            rounded-2xl
            px-4
            py-3

            outline-none

            focus:border-emerald-500
            focus:ring-2
            focus:ring-emerald-500/20

            transition-all
          "
        />
      </div>

      <button
        type="submit"
        className="
          w-full

          py-3

          rounded-2xl

          bg-emerald-500
          hover:bg-emerald-400

          text-white
          font-semibold

          shadow-[0_0_30px_rgba(16,185,129,0.35)]

          transition-all
        "
      >
        Masuk
      </button>

      <p className="text-center text-sm text-slate-500">
        Belum punya akun?{" "}
        <Link
          to="/register"
          className="
            text-emerald-400
            hover:text-emerald-300
            font-semibold
          "
        >
          Daftar
        </Link>
      </p>
    </form>
  );
}

export default LoginForm;