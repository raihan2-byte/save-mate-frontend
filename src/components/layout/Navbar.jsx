import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="
        sticky
        top-0
        z-50
        backdrop-blur-2xl
        bg-slate-950/70
        border-b
        border-white/10
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link
          to="/"
          className="flex items-center gap-3 group"
        >
          <div
            className="
              w-10
              h-10
              rounded-2xl
              bg-linear-to-br
              from-emerald-400
              to-emerald-600
              text-white
              flex
              items-center
              justify-center
              font-black
              shadow-[0_0_30px_rgba(16,185,129,0.45)]
              group-hover:scale-110
              transition-all
            "
          >
            S
          </div>

          <div>
            <h1 className="font-black text-lg text-white">
              SaveMate
            </h1>

            <p className="text-xs text-slate-400">
              Smart Saving Assistant
            </p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {[
            "Fitur",
            "Tipe Saving",
            "Testimoni",
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="
                relative
                text-slate-300
                font-medium
                hover:text-white
                transition-all
                after:absolute
                after:left-0
                after:-bottom-2
                after:h-0.5
                after:w-0
                after:bg-emerald-400
                after:transition-all
                hover:after:w-full
              "
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="
              px-5
              py-2.5
              rounded-xl
              border
              border-white/10
              text-slate-300
              hover:text-white
              hover:border-emerald-500/40
              hover:bg-emerald-500/10
              transition-all
            "
          >
            Masuk
          </Link>

          <Link
            to="/register"
            className="
              px-5
              py-2.5
              rounded-xl
              bg-emerald-500
              hover:bg-emerald-400
              text-white
              font-semibold
              shadow-[0_0_30px_rgba(16,185,129,0.35)]
              hover:scale-105
              transition-all
            "
          >
            Daftar Gratis
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="
            md:hidden
            w-11
            h-11
            rounded-xl
            border
            border-white/10
            bg-white/5
            flex
            items-center
            justify-center
            text-white
          "
        >
          {mobileOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </div>

      <div
        className={`
          md:hidden
          overflow-hidden
          transition-all
          duration-300
          ${
            mobileOpen
              ? "max-h-125 opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div
          className="
            px-6
            pb-6
            border-t
            border-white/10
            bg-slate-950/95
            backdrop-blur-xl
          "
        >
          <div className="flex flex-col gap-5 py-5">
            <a
              href="#"
              className="text-slate-300 hover:text-emerald-400"
            >
              Fitur
            </a>

            <a
              href="#"
              className="text-slate-300 hover:text-emerald-400"
            >
              Tipe Saving
            </a>

            <a
              href="#"
              className="text-slate-300 hover:text-emerald-400"
            >
              Testimoni
            </a>
          </div>

          <div className="flex flex-col gap-3 mt-4">
            <Link
              to="/login"
              className="
                text-center
                py-3
                rounded-xl
                border
                border-white/10
                text-slate-300
              "
            >
              Masuk
            </Link>

            <Link
              to="/register"
              className="
                text-center
                py-3
                rounded-xl
                bg-emerald-500
                text-white
                font-semibold
                shadow-[0_0_20px_rgba(16,185,129,0.35)]
              "
            >
              Daftar Gratis
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;