import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Wallet,
  Receipt,
  Landmark,
  Settings,
  LogOut,
} from "lucide-react";

const menus = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Daily Income", path: "/daily-income", icon: Wallet },
  { name: "Daily Expense", path: "/daily-expense", icon: Receipt },
  { name: "Mandatory Expense", path: "/mandatory-expense", icon: Landmark },
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#0B1120] text-white px-5 py-4 flex items-center justify-between shadow-lg border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-emerald-400 to-emerald-700 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L4 7v10l8 5 8-5V7L12 2z"
                fill="white"
                opacity="0.9"
              />
              <path
                d="M12 8v8M8.5 10l3.5 2 3.5-2"
                stroke="#065F46"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">
              SaveMate
            </h1>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Smart financial habit
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-slate-800 border border-slate-700 p-2.5 rounded-xl text-slate-300 hover:text-white transition"
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
        />
      )}

      <div
        className={`fixed lg:sticky lg:top-0 top-0 left-0 z-50 w-[320px] h-screen overflow-y-auto bg-[#0B1120] text-white flex flex-col transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 `}
      >
        <div className="flex items-center justify-between px-6 pt-7 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-emerald-400 to-emerald-700 flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L4 7v10l8 5 8-5V7L12 2z"
                  fill="white"
                  opacity="0.9"
                />
                <path
                  d="M12 8v8M8.5 10l3.5 2 3.5-2"
                  stroke="#065F46"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-[17px] font-bold text-white leading-none">
                SaveMate
              </h1>
              <p className="text-[11px] text-slate-500 mt-1">
                Smart financial habit
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden bg-slate-800 border border-slate-700 w-9 h-9 rounded-xl text-slate-400 hover:text-white transition flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <div className="mx-6 h-px bg-slate-800 mb-5" />

        <div className="mx-4">
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-linear-to-br from-emerald-400 to-emerald-800 flex items-center justify-center font-bold text-[15px] text-white shrink-0">
                R
              </div>
              <div>
                <h2 className="text-[14px] font-semibold text-slate-100 leading-tight">
                  Raihan Alfarisi
                </h2>
                <p className="text-[11px] text-emerald-400 mt-0.5">
                  ✦ Recommended Saver
                </p>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-3 flex items-center justify-between">
              <p className="text-[11px] text-slate-500 tracking-wide">
                Monthly Salary
              </p>
              <p className="text-[15px] font-bold text-slate-100">
                Rp 5.000.000
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 px-4 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-600 mb-3 px-2">
            Main Menu
          </p>
          <div className="space-y-1">
            {menus.map((menu) => {
              const Icon = menu.icon;
              return (
                <NavLink
                  key={menu.path}
                  to={menu.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group border
                    ${
                      isActive
                        ? "bg-[#063D26] border-emerald-900 text-emerald-400"
                        : "border-transparent text-slate-500 hover:bg-[#111827] hover:border-slate-800 hover:text-slate-300"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors
                        ${isActive ? "bg-emerald-900/60 text-emerald-400" : "bg-slate-900 text-slate-600 group-hover:text-slate-400"}`}
                      >
                        <Icon size={16} />
                      </div>
                      <span className="text-[13.5px] font-medium">
                        {menu.name}
                      </span>
                      {isActive && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>

        <div className="px-4 pb-6 mt-4">
          <div className="border-t border-slate-800 pt-4 space-y-1">
            <NavLink
              to="/settings"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-[#111827] hover:border-slate-800 hover:text-slate-300 border border-transparent transition-all duration-200 group"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center group-hover:text-slate-400 text-slate-600 transition-colors">
                <Settings size={16} />
              </div>
              <span className="text-[13.5px] font-medium">Settings</span>
            </NavLink>

            <button
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-red-950/40 hover:border-red-900/40 hover:text-red-400 border border-transparent transition-all duration-200 group"
              onClick={() => {
                /* handle logout */
              }}
            >
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center group-hover:bg-red-950/60 group-hover:text-red-400 text-slate-600 transition-colors">
                <LogOut size={16} />
              </div>
              <span className="text-[13.5px] font-medium">Log out</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
