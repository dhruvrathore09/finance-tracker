import { Pencil, Trash2 } from "lucide-react";

const TransactionList = ({ transactions, onEdit, onDelete }) => {
  if (!transactions.length) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center text-gray-400">
        No transactions yet. Add your first one above.
      </div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden sm:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left text-gray-500">
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Notes</th>
              <th className="px-4 py-3 font-medium text-right">Amount</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t._id} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-600">
                  {new Date(t.date).toLocaleDateString("en-IN")}
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 bg-primary-50 text-primary-700 rounded-md text-xs font-medium">
                    {t.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400">{t.notes || "—"}</td>
                <td
                  className={`px-4 py-3 text-right font-semibold ${
                    t.type === "income" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}₹{t.amount.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3 text-right space-x-3">
                  <button onClick={() => onEdit(t)} className="text-primary-600 hover:underline text-xs font-medium">
                    Edit
                  </button>
                  <button onClick={() => onDelete(t._id)} className="text-red-500 hover:underline text-xs font-medium">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="sm:hidden space-y-3">
        {transactions.map((t) => (
          <div key={t._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <div className="flex justify-between items-start mb-2">
              <span className="px-2 py-1 bg-primary-50 text-primary-700 rounded-md text-xs font-medium">
                {t.category}
              </span>
              <span
                className={`font-semibold ${t.type === "income" ? "text-green-600" : "text-red-500"}`}
              >
                {t.type === "income" ? "+" : "-"}₹{t.amount.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="text-xs text-gray-400 mb-1">
              {new Date(t.date).toLocaleDateString("en-IN")}
            </p>
            {t.notes && <p className="text-sm text-gray-500 mb-3">{t.notes}</p>}
            <div className="flex gap-4 pt-2 border-t border-gray-50">
              <button
                onClick={() => onEdit(t)}
                className="flex items-center gap-1 text-primary-600 text-xs font-medium"
              >
                <Pencil size={13} /> Edit
              </button>
              <button
                onClick={() => onDelete(t._id)}
                className="flex items-center gap-1 text-red-500 text-xs font-medium"
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default TransactionList;