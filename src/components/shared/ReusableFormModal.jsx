import { useEffect, useState, useRef } from "react";
import { X, CheckCircle2 } from "lucide-react";

function ReusableFormModal({
  title,
  subtitle,
  fields = [],
  editData,
  onSubmit,
  onClose,
  submitLabel,
  color = "emerald",
}) {
  const [form, setForm] = useState({});
  const [focused, setFocused] = useState(null);

  const overlayRef = useRef(null);

  useEffect(() => {
    if (editData) {
      setForm(editData);
      return;
    }

    const initial = {};

    fields.forEach((field) => {
      initial[field.name] = field.defaultValue || "";
    });

    setForm(initial);
  }, [editData, fields]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  const handleChange = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  const theme = {
    emerald: {
      header: "bg-gradient-to-br from-emerald-500 via-emerald-400 to-teal-500",
      focus: "border-emerald-400 ring-4 ring-emerald-50",
      button:
        "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600",
    },

    red: {
      header: "bg-gradient-to-br from-red-500 via-red-400 to-rose-500",
      focus: "border-red-400 ring-4 ring-red-50",
      button:
        "bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600",
    },

    amber: {
      header: "bg-gradient-to-br from-amber-500 via-yellow-400 to-orange-500",
      focus: "border-amber-400 ring-4 ring-amber-50",
      button:
        "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600",
    },
  };

  const style = theme[color];

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="
        fixed inset-0 z-50
        bg-black/50 backdrop-blur-md
        flex items-center justify-center
        px-4 py-6
      "
    >
      <div
        className="
          w-full max-w-md
          max-h-[calc(100vh-3rem)]
          overflow-y-auto
          hide-scrollbar
          rounded-3xl
          bg-white
          shadow-[0_25px_80px_rgba(0,0,0,0.25)]
        "
      >
        <div
          className={`
            relative
            px-6 lg:px-8
            pt-7 pb-12
            text-white
            ${style.header}
          `}
        >
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10" />

          <button
            type="button"
            onClick={onClose}
            className="
              absolute top-5 right-5
              w-10 h-10
              rounded-full
              bg-white/20
              hover:bg-white/30
              flex items-center justify-center
            "
          >
            <X size={18} />
          </button>

          <h2 className="text-2xl font-black">
            {editData ? `${title}` : title}
          </h2>

          <p className="text-white/70 mt-1 text-sm">{subtitle}</p>
        </div>

        <div className="p-6 lg:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>
                  <label className="block mb-2 text-xs font-bold uppercase tracking-widest text-slate-500">
                    {field.label}
                  </label>

                  <div
                    className={`
                      flex items-center
                      rounded-2xl
                      border
                      bg-slate-50
                      transition-all

                      ${
                        focused === field.name
                          ? style.focus
                          : "border-slate-200"
                      }
                    `}
                  >
                    {Icon && (
                      <div className="pl-4 text-slate-400">
                        <Icon size={16} />
                      </div>
                    )}

                    {field.type === "select" ? (
                      <select
                        value={form[field.name] || ""}
                        onChange={(e) =>
                          handleChange(field.name, e.target.value)
                        }
                        onFocus={() => setFocused(field.name)}
                        onBlur={() => setFocused(null)}
                        className="
                          flex-1
                          bg-transparent
                          px-3 py-4
                          outline-none
                        "
                      >
                        <option value="">Pilih {field.label}</option>

                        {field.options?.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        value={form[field.name] || ""}
                        placeholder={field.placeholder}
                        required={field.required}
                        onChange={(e) =>
                          handleChange(field.name, e.target.value)
                        }
                        onFocus={() => setFocused(field.name)}
                        onBlur={() => setFocused(null)}
                        className="
                          flex-1
                          bg-transparent
                          px-3 py-4
                          outline-none
                        "
                      />
                    )}
                  </div>

                  {field.hint && (
                    <p className="text-xs text-slate-400 mt-1">{field.hint}</p>
                  )}
                </div>
              );
            })}

            <button
              type="submit"
              className={`
                w-full
                py-4
                rounded-2xl
                text-white
                font-bold
                flex items-center justify-center gap-2
                transition-all
                ${style.button}
              `}
            >
              <CheckCircle2 size={18} />

              {submitLabel || (editData ? "Simpan Perubahan" : "Simpan")}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="
                w-full
                py-3
                rounded-2xl
                text-slate-500
                hover:bg-slate-50
              "
            >
              Batal
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ReusableFormModal;
