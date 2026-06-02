import { Trash2, Loader2 } from "lucide-react";

function ConfirmDeleteModal({
  open,
  loading,
  title = "Hapus Data?",
  description = "Data yang sudah dihapus tidak dapat dikembalikan.",
  onClose,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-[0_25px_80px_rgba(0,0,0,0.25)]">
        <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center mb-4">
          <Trash2 size={24} className="text-red-500" />
        </div>

        <h2 className="text-xl font-black text-slate-900">
          {title}
        </h2>

        <p className="text-slate-500 mt-2">
          {description}
        </p>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            disabled={loading}
            className="
              flex-1
              py-3
              rounded-2xl
              border
              border-slate-200
              text-slate-600
              font-medium
              hover:bg-slate-50
              transition
            "
          >
            Batal
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="
              flex-1
              py-3
              rounded-2xl
              bg-red-500
              hover:bg-red-600
              text-white
              font-semibold
              flex
              items-center
              justify-center
              gap-2
              transition
            "
          >
            {loading ? (
              <>
                <Loader2
                  size={18}
                  className="animate-spin"
                />
                Menghapus...
              </>
            ) : (
              <>
                <Trash2 size={18} />
                Hapus
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteModal;