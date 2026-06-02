import { useState } from "react";
import {
  Plus,
  TrendingDown,
  ReceiptText,
  DollarSign,
  FileText,
  Calendar,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import TransactionList from "../components/shared/TransactionList";
import ReusableFormModal from "../components/shared/ReusableFormModal";
import ConfirmDeleteModal from "../components/shared/ConfirmDeleteModal";

function DailyExpense() {
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [expenses, setExpenses] = useState([
    {
      id: 1,
      amount: 5000000,
      description: "Bayar Kontrakan",
      transaction_date: "2026-05-01",
    },
  ]);

  const totalExpense = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0,
  );

  const handleSubmit = (data) => {
    if (editData) {
      setExpenses((prev) =>
        prev.map((item) =>
          item.id === editData.id ? { ...item, ...data } : item,
        ),
      );

      setEditData(null);
      setShowModal(false);
      return;
    }

    setExpenses((prev) => [
      {
        id: Date.now(),
        ...data,
      },
      ...prev,
    ]);

    setShowModal(false);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setExpenses((prev) => prev.filter((item) => item.id !== deleteId));

    setDeleteLoading(false);
    setDeleteId(null);
  };

  const handleEdit = (item) => {
    setEditData(item);
    setShowModal(true);
  };

  const fields = [
    {
      key: "amount",
      label: "Jumlah Pengeluaran",
      type: "number",
      name: "amount",
      placeholder: "500.000",
      icon: DollarSign,
      hint: "Masukkan nominal pengeluaran",
    },
    {
      key: "description",
      label: "Keterangan",
      type: "text",
      name: "description",
      placeholder: "Bayar kontrakan",
      icon: FileText,
      hint: "Deskripsi pengeluaran",
    },
    {
      key: "transaction_date",
      label: "Tanggal",
      type: "date",
      name: "transaction_date",
      icon: Calendar,
      hint: "Tanggal transaksi",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-slate-100 to-slate-50 lg:flex">
      <Sidebar />

      <main className="flex-1 pt-24 lg:pt-8 px-5 lg:px-10 pb-10">
        <div
          className="
            relative
            overflow-hidden
            rounded-4xl
            bg-linear-to-br
            from-red-500
            via-red-400
            to-rose-500

            p-8 lg:p-10

            text-white

            shadow-[0_0_60px_rgba(239,68,68,0.25)]
          "
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute right-20 bottom-0 w-24 h-24 rounded-full bg-white/10" />

          <div className="relative">
            <p className="text-white/80 uppercase tracking-widest text-sm">
              Total Expense
            </p>

            <h1 className="text-4xl lg:text-6xl font-black mt-3">
              Rp {totalExpense.toLocaleString("id-ID")}
            </h1>

            <div className="mt-5 inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full">
              <TrendingDown size={16} />
              {expenses.length} transaksi tercatat
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900">
              Daily Expense 💸
            </h2>

            <p className="text-slate-500 mt-2">
              Kelola dan pantau seluruh pengeluaran harianmu.
            </p>
          </div>

          <button
            onClick={() => {
              setEditData(null);
              setShowModal(true);
            }}
            className="
              inline-flex
              items-center
              justify-center
              gap-2

              bg-red-500
              hover:bg-red-600

              text-white
              font-semibold

              px-6
              py-4

              rounded-2xl

              shadow-[0_0_30px_rgba(239,68,68,0.25)]

              transition-all
            "
          >
            <Plus size={18} />
            Tambah Expense
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div
            className="
              bg-white
              rounded-3xl
              p-6

              shadow-[0_0_35px_rgba(15,23,42,0.08)]
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500">Total Pengeluaran</p>

                <h3 className="text-3xl font-black text-red-500 mt-2">
                  Rp {totalExpense.toLocaleString("id-ID")}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center">
                <TrendingDown size={26} className="text-red-500" />
              </div>
            </div>
          </div>

          <div
            className="
              bg-white
              rounded-3xl
              p-6

              shadow-[0_0_35px_rgba(15,23,42,0.08)]
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500">Jumlah Transaksi</p>

                <h3 className="text-3xl font-black text-slate-800 mt-2">
                  {expenses.length}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                <ReceiptText size={26} className="text-slate-700" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-bold text-slate-900 mb-5">
            Riwayat Pengeluaran
          </h3>

          <TransactionList
            data={expenses}
            onDelete={handleDelete}
            onEdit={handleEdit}
            accent="red"
            type="Expense"
          />
        </div>
      </main>

      {showModal && (
        <ReusableFormModal
          onClose={() => {
            setShowModal(false);
            setEditData(null);
          }}
          onSubmit={handleSubmit}
          editData={editData}
          fields={fields}
          title={editData ? "Edit Expense" : "Tambah Expense"}
          subtitle={
            editData ? "Perbarui data pengeluaran." : "Catat pengeluaran baru."
          }
          submitText={editData ? "Simpan Perubahan" : "Tambah Expense"}
          color="red"
          icon={TrendingDown}
        />
      )}
    </div>
  );
}

export default DailyExpense;
