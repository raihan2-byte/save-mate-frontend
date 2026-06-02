import { useState } from "react";
import { DollarSign, FileText, Calendar, Landmark, Plus, ReceiptText } from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import TransactionList from "../components/shared/TransactionList";
import ReusableFormModal from "../components/shared/ReusableFormModal";

function MandatoryExpense() {
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const [mandatoryExpenses, setMandatoryExpenses] = useState([
    {
      id: 1,
      amount: 1500000,
      description: "Bayar Kos",
      transaction_date: "2026-05-01",
    },
  ]);

  const totalMandatory = mandatoryExpenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0,
  );

  const handleSubmit = (data) => {
    if (editData) {
      setMandatoryExpenses((prev) =>
        prev.map((item) =>
          item.id === editData.id ? { ...item, ...data } : item,
        ),
      );

      setEditData(null);
      setShowModal(false);
      return;
    }

    setMandatoryExpenses((prev) => [
      {
        id: Date.now(),
        ...data,
      },
      ...prev,
    ]);

    setShowModal(false);
  };

  const handleDelete = (id) => {
    setMandatoryExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEdit = (item) => {
    setEditData(item);
    setShowModal(true);
  };

  const fields = [
    {
      key: "amount",
      label: "Nominal",
      type: "number",
      name: "amount",
      icon: DollarSign,
    },
    {
      key: "description",
      label: "Nama Tagihan",
      type: "text",
      name: "description",
      icon: FileText,
    },
    {
      key: "transaction_date",
      label: "Tanggal",
      type: "date",
      name: "transaction_date",
      icon: Calendar,
    },
    {
      key: "category",
      label: "Kategori",
      type: "text",
      name: "category",
      icon: Landmark,
      placeholder: "Kos, Listrik, Internet",
    },
  ];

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
            from-amber-500
            via-orange-400
            to-amber-600

            p-8
            lg:p-10

            text-white

            shadow-[0_25px_80px_rgba(245,158,11,0.25)]
          "
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute right-20 bottom-0 w-24 h-24 rounded-full bg-white/10" />

          <div className="relative">
            <p className="uppercase tracking-widest text-sm text-white/80">
              Mandatory Expense
            </p>

            <h1 className="text-4xl lg:text-6xl font-black mt-3">
              Rp {totalMandatory.toLocaleString("id-ID")}
            </h1>

            <div className="mt-5 inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full">
              <Landmark size={16} />
              {mandatoryExpenses.length} kewajiban tercatat
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900">
              Mandatory Expense 🏠
            </h2>

            <p className="text-slate-500 mt-2">
              Kelola seluruh kebutuhan dan kewajiban finansial rutinmu.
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

              bg-amber-500
              hover:bg-amber-600

              text-white
              font-semibold

              px-6
              py-4

              rounded-2xl

              shadow-[0_0_30px_rgba(245,158,11,0.25)]

              transition-all
            "
          >
            <Plus size={18} />
            Tambah Mandatory Expense
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div
            className="
              bg-white
              rounded-3xl
              p-6

              border border-white

              shadow-[0_15px_50px_rgba(15,23,42,0.08)]
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500">Total Kewajiban</p>

                <h3 className="text-3xl font-black text-amber-500 mt-2">
                  Rp {totalMandatory.toLocaleString("id-ID")}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">
                <Landmark size={26} className="text-amber-600" />
              </div>
            </div>
          </div>

          <div
            className="
              bg-white
              rounded-3xl
              p-6

              border border-white

              shadow-[0_15px_50px_rgba(15,23,42,0.08)]
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500">Jumlah Transaksi</p>

                <h3 className="text-3xl font-black text-slate-800 mt-2">
                  {mandatoryExpenses.length}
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
            Riwayat Mandatory Expense
          </h3>

          <TransactionList
            data={mandatoryExpenses}
            onDelete={handleDelete}
            onEdit={handleEdit}
            accent="amber"
            type="Mandatory Expense"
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
          title={
            editData ? "Edit Mandatory Expense" : "Tambah Mandatory Expense"
          }
          subtitle="Kelola kebutuhan wajib bulanan."
          submitText={
            editData ? "Simpan Perubahan" : "Tambah Mandatory Expense"
          }
          color="amber"
          icon={Landmark}
        />
      )}
    </div>
  );
}

export default MandatoryExpense;
