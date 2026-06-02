import { Pencil, Trash2, Wallet, CalendarDays } from "lucide-react";

function TransactionCard({
  item,
  onDeleteRequest,
  onEdit,
  accent = "emerald",
  type = "Income",
}) {
  const accentStyles = {
    emerald: {
      badge: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      amount: "text-emerald-500",
      icon: `
        bg-gradient-to-br
        from-emerald-400
        to-emerald-600
      `,
      glow: "bg-emerald-400/20",
    },

    red: {
      badge: "bg-red-50 text-red-700 border border-red-200",
      amount: "text-red-500",
      icon: `
        bg-gradient-to-br
        from-red-400
        to-red-600
      `,
      glow: "bg-red-400/20",
    },

    amber: {
      badge: "bg-amber-50 text-amber-700 border border-amber-200",
      amount: "text-amber-500",
      icon: `
        bg-gradient-to-br
        from-amber-400
        to-amber-600
      `,
      glow: "bg-amber-400/20",
    },
  };

  const style = accentStyles[accent] || accentStyles.emerald;

  return (
    <div
      className="relative overflow-hidden rounded-3xl bg-white border border-slate-100 p-6 shadow-[0_0_60px_rgba(15,23,42,0.15)] hover:shadow-[0_0_80px_rgba(16,185,129,0.20)] hover:-translate-y-1 transition-all duration-300"
    >
      <div
        className={`
          absolute
          -top-20
          -right-20
          w-52
          h-52
          rounded-full
          blur-3xl
          ${style.glow}
        `}
      />

      <div
        className="
          absolute
          inset-0
          bg-linear-to-br
          from-white/70
          via-transparent
          to-transparent
          pointer-events-none
        "
      />

      <div className="absolute top-5 right-5 flex gap-2 z-20">
        <button
          onClick={() => onEdit(item)}
          className="
            w-10
            h-10
            rounded-xl
            bg-white
            border
            border-slate-200
            flex
            items-center
            justify-center
            text-slate-600
            hover:text-slate-900
            hover:shadow-lg
            transition-all
          "
        >
          <Pencil size={16} />
        </button>

        <button
          onClick={onDeleteRequest}
          className="
            w-10
            h-10
            rounded-xl
            bg-red-50
            border
            border-red-100
            text-red-500
            flex
            items-center
            justify-center
            hover:bg-red-100
            hover:shadow-lg
            transition-all
          "
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div
            className={`
              w-12
              h-12
              rounded-2xl
              flex
              items-center
              justify-center
              text-white
              shadow-lg
              ${style.icon}
            `}
          >
            <Wallet size={22} strokeWidth={2.5} />
          </div>

          <span
            className={`
              px-3
              py-1
              rounded-full
              text-xs
              font-bold
              ${style.badge}
            `}
          >
            {type}
          </span>
        </div>

        <div className="mt-5">
          <h2
            className={`
              text-3xl
              lg:text-4xl
              font-black
              tracking-tight
              wrap-break-words
              ${style.amount}
            `}
          >
            Rp {Number(item.amount).toLocaleString("id-ID")}
          </h2>
        </div>

        <div className="mt-5">
          <p className="text-lg font-bold text-slate-800 wrap-break-words">
            {item.description}
          </p>
        </div>

        <div
          className="
            inline-flex
            items-center
            gap-2
            mt-5
            px-3
            py-2
            rounded-xl
            bg-slate-50
            text-slate-500
            text-sm
            border
            border-slate-100
          "
        >
          <CalendarDays size={15} />
          <span>{item.transaction_date}</span>
        </div>
      </div>
    </div>
  );
}

export default TransactionCard;
