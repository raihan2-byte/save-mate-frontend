import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-bold">
            S
          </div>

          <h1 className="font-bold text-lg">SaveMate</h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <a href="#">Fitur</a>
          <a href="#">Tipe Saving</a>
          <a href="#">Testimoni</a>
        </div>

        <div className="flex items-center gap-3">
          <Link
    to="/login"
    className="px-4 py-2 rounded-xl border border-emerald-500 text-emerald-600 font-medium"
  >
    Masuk
  </Link>

  <Link
    to="/register"
    className="px-4 py-2 rounded-xl bg-emerald-500 text-white font-medium"
  >
    Daftar Gratis
  </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;