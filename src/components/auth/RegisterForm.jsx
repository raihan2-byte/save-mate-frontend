import { Link } from "react-router-dom";

function RegisterForm() {
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("REGISTER");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div>
        <label className="block mb-2 font-medium">
          Username
        </label>

        <input
          type="text"
          placeholder="masukkan username"
          className="w-full border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-emerald-500"
        />
      </div>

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
        Daftar Gratis
      </button>

      <p className="text-center text-sm text-gray-500">
        Sudah punya akun?{" "}
        <Link
          to="/login"
          className="text-emerald-500 font-semibold"
        >
          Masuk
        </Link>
      </p>

    </form>
  );
}

export default RegisterForm;