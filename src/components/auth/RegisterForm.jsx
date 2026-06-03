import { Link } from "react-router-dom";

function RegisterForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("REGISTER");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300">Username</label>

        <input
          type="text"
          placeholder="Masukkan username"
          className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 outline-none focus:border-emerald-500/50 focus:bg-white/10 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300">Email</label>

        <input
          type="email"
          placeholder="Masukkan email"
          className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 outline-none focus:border-emerald-500/50 focus:bg-white/10 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300">Password</label>

        <input
          type="password"
          placeholder="Masukkan password"
          className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 outline-none focus:border-emerald-500/50 focus:bg-white/10 transition-all"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold shadow-[0_0_30px_rgba(16,185,129,0.35)] transition-all"
      >
        Daftar Gratis
      </button>

      <div className="flex items-center gap-4 py-2">
        <div className="flex-1 h-px bg-white/10" />

        <span className="text-xs uppercase tracking-widest text-slate-500">
          atau
        </span>

        <div className="flex-1 h-px bg-white/10" />
      </div>

      <p className="text-center text-sm text-slate-400">
        Sudah punya akun?{" "}
        <Link
          to="/login"
          className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
        >
          Masuk
        </Link>
      </p>
    </form>
  );
}

export default RegisterForm;
