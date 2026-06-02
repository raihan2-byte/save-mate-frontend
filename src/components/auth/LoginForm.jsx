import { Link } from "react-router-dom";

function LoginForm() {
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("LOGIN");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div>
        <label className="block mb-2 font-medium">
          Email
        </label>

        <input
          type="email"
          placeholder="masukkan email"
          className="w-full border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-emerald-500"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Password
        </label>

        <input
          type="password"
          placeholder="masukkan password"
          className="w-full border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-emerald-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-emerald-500 hover:bg-emerald-600 transition text-white py-3 rounded-2xl font-semibold"
      >
        Masuk
      </button>

      <p className="text-center text-sm text-gray-500">
        Belum punya akun?{" "}
        <Link
          to="/register"
          className="text-emerald-500 font-semibold"
        >
          Daftar
        </Link>
      </p>

    </form>
  );
}

export default LoginForm;