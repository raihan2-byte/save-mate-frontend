import TransactionCard from "./TransactionCard";

function TransactionList({ data, onDeleteRequest, onEdit, accent, type }) {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
        <h2 className="text-2xl font-bold text-slate-700">Belum ada data</h2>

        <p className="text-slate-500 mt-2">
          Yuk mulai tambah {type.toLowerCase()} kamu.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {data.map((item) => (
        <TransactionCard
          key={item.id}
          item={item}
          onDeleteRequest={() => onDeleteRequest(item.id)}
          onEdit={onEdit}
          accent={accent}
          type={type}
        />
      ))}
    </div>
  );
}

export default TransactionList;
