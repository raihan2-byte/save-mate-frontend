import { useState } from "react";
import {
  Plus,
  TrendingUp,
  WalletCards,
  DollarSign,
  FileText,
  Calendar,
  Wallet,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import TransactionList from "../components/shared/TransactionList";
import ReusableFormModal from "../components/shared/ReusableFormModal";
import ConfirmDeleteModal from "../components/shared/ConfirmDeleteModal";

function DailyIncome() {
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedDeleteId, setSelectedDeleteId] = useState(null);

  const [incomes, setIncomes] = useState([
    {
      id: 1,
      amount: 5000000,
      description: "Gaji Bulanan",
      transaction_date: "2026-05-01",
    },
  ]);

  const totalIncome = incomes.reduce(
    (sum, item) => sum + Number(item.amount),
    0,
  );

  const fields = [
    {
      key: "amount",
      name: "amount",
      label: "Jumlah",
      type: "number",
      placeholder: "5000000",
      icon: DollarSign,
      hint: "Masukkan nominal pemasukan",
      required: true,
    },
    {
      key: "description",
      name: "description",
      label: "Keterangan",
      type: "text",
      placeholder: "Gaji bulanan",
      icon: FileText,
      hint: "Deskripsi pemasukan",
      required: true,
    },
    {
      key: "transaction_date",
      name: "transaction_date",
      label: "Tanggal Transaksi",
      type: "date",
      icon: Calendar,
      hint: "Tanggal pemasukan diterima",
      required: true,
    },
  ];

  const handleSubmit = (data) => {
    if (editData) {
      setIncomes((prev) =>
        prev.map((item) =>
          item.id === editData.id ? { ...item, ...data } : item,
        ),
      );

      setEditData(null);
      setShowModal(false);
      return;
    }

    setIncomes((prev) => [
      {
        id: Date.now(),
        ...data,
      },
      ...prev,
    ]);

    setShowModal(false);
  };

  const handleDeleteRequest = (id) => {
    console.log("DELETE CLICKED", id);
    setSelectedDeleteId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    setIncomes((prev) => prev.filter((item) => item.id !== selectedDeleteId));

    setSelectedDeleteId(null);
    setShowDeleteModal(false);
  };

  const handleDelete = (id) => {
    setIncomes((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEdit = (item) => {
    setEditData(item);
    setShowModal(true);
  };

  console.log(showDeleteModal);
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-slate-100 to-slate-50 lg:flex">
      <Sidebar />

      <main
        className="
          flex-1
          pt-24
          lg:pt-8
          px-5
          lg:px-10
          pb-10
        "
      >
        <div
          className="
            relative
            overflow-hidden
            rounded-4xl
            bg-linear-to-br
            from-emerald-500
            via-emerald-400
            to-teal-500
            p-8 lg:p-10
            text-white
            shadow-[0_25px_80px_rgba(16,185,129,0.25)]
          "
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute right-20 bottom-0 w-24 h-24 rounded-full bg-white/10" />

          <div className="relative">
            <p className="uppercase tracking-widest text-sm text-white/80">
              Total Income
            </p>

            <h1 className="text-4xl lg:text-6xl font-black mt-3">
              Rp {totalIncome.toLocaleString("id-ID")}
            </h1>

            <div className="mt-5 inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full">
              <TrendingUp size={16} />
              {incomes.length} transaksi tercatat
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900">
              Daily Income 💰
            </h2>

            <p className="text-slate-500 mt-2">
              Kelola dan pantau seluruh pemasukan harianmu.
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
              bg-emerald-500
              hover:bg-emerald-600
              text-white
              font-semibold
              px-6
              py-4
              rounded-2xl
              shadow-[0_0_30px_rgba(16,185,129,0.25)]
              transition-all
            "
          >
            <Plus size={18} />
            Tambah Income
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-3xl p-6 border border-white shadow-[0_15px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500">Total Pemasukan</p>

                <h3 className="text-3xl font-black text-emerald-500 mt-2">
                  Rp {totalIncome.toLocaleString("id-ID")}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <TrendingUp size={26} className="text-emerald-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-white shadow-[0_15px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500">Jumlah Transaksi</p>

                <h3 className="text-3xl font-black text-slate-800 mt-2">
                  {incomes.length}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                <WalletCards size={26} className="text-slate-700" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-bold text-slate-900 mb-5">
            Riwayat Pemasukan
          </h3>

          <TransactionList
            data={incomes}
            onDeleteRequest={handleDeleteRequest}
            onEdit={handleEdit}
            accent="emerald"
            type="Income"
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
          title={editData ? "Edit Income" : "Tambah Income"}
          subtitle={
            editData ? "Perbarui data pemasukan." : "Catat pemasukan baru."
          }
          submitText={editData ? "Simpan Perubahan" : "Tambah Income"}
          color="emerald"
          icon={Wallet}
        />
      )}
      {showDeleteModal && (
        <ConfirmDeleteModal
          open={showDeleteModal}
          title="Hapus Income"
          description="Data income yang dihapus tidak dapat dikembalikan."
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}

export default DailyIncome;
