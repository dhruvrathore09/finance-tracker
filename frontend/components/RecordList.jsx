import { Pencil, Trash2, CheckCircle, Circle } from "lucide-react";

const RecordList = ({ records, onEdit, onDelete, onToggleSettle }) => {
  if (!records.length) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center text-gray-400">
        No records yet. Add your first one above.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="divide-y divide-gray-50">
        {records.map((r) => (
          <div
            key={r._id}
            className={`flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 transition-colors ${
              r.settled ? "opacity-50" : ""
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <button onClick={() => onToggleSettle(r._id)} className="shrink-0">
                {r.settled ? (
                  <CheckCircle size={20} className="text-green-500" />
                ) : (
                  <Circle size={20} className="text-gray-300 hover:text-primary-400" />
                )}
              </button>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink-800 truncate">
                  {r.personName}
                  {r.settled && <span className="text-xs text-gray-400 ml-2">(Settled)</span>}
                </p>
                <p className="text-xs text-gray-400 truncate">
                  {r.description || "No description"} ·{" "}
                  {new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span
                className={`text-sm font-semibold ${
                  r.type === "take" ? "text-green-600" : "text-red-500"
                }`}
              >
                {r.type === "take" ? "+" : "-"}₹{r.amount.toLocaleString("en-IN")}
              </span>
              <button onClick={() => onEdit(r)} className="text-gray-400 hover:text-primary-600">
                <Pencil size={14} />
              </button>
              <button onClick={() => onDelete(r._id)} className="text-gray-400 hover:text-red-500">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecordList;