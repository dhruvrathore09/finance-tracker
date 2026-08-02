import { useEffect, useState } from "react";
import api from "../src/api/axios";
import RecordForm from "../components/RecordForm";
import RecordList from "../components/RecordList";
import Calculator from "../components/Calculator";
import { Users, TrendingUp, TrendingDown } from "lucide-react";

const filters = [
  { key: "all", label: "All" },
  { key: "take", label: "Owed" },
  { key: "give", label: "Owe" },
];

const Ledger = () => {
  const [records, setRecords] = useState([]);
  const [summary, setSummary] = useState({ people: [], totalYouAreOwed: 0, totalYouOwe: 0 });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchData = async () => {
    setLoading(true);
    const [r, s] = await Promise.all([api.get("/records"), api.get("/records/summary")]);
    setRecords(r.data);
    setSummary(s.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (form) => {
    if (editing) {
      await api.put(`/records/${editing._id}`, form);
      setEditing(null);
    } else {
      await api.post("/records", form);
    }
    fetchData();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this record?")) return;
    await api.delete(`/records/${id}`);
    fetchData();
  };

  const handleToggleSettle = async (id) => {
    await api.patch(`/records/${id}/settle`);
    fetchData();
  };

  const filtered = filter === "all" ? records : records.filter((r) => r.type === filter);
  const net = summary.totalYouAreOwed - summary.totalYouOwe;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="font-heading text-xl sm:text-2xl font-bold text-ink-900 mb-1">Ledger</h1>
      <p className="text-sm text-gray-500 mb-6">Track give & take with friends and family</p>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
            <TrendingUp size={20} className="text-green-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Owed to you</p>
            <p className="text-lg sm:text-xl font-bold text-green-600">
              ₹{summary.totalYouAreOwed.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
            <TrendingDown size={20} className="text-red-500" />
          </div>
          <div>
            <p className="text-xs text-gray-500">You owe</p>
            <p className="text-lg sm:text-xl font-bold text-red-500">
              ₹{summary.totalYouOwe.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
            <Users size={20} className="text-primary-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Net Balance</p>
            <p className={`text-lg sm:text-xl font-bold ${net >= 0 ? "text-primary-700" : "text-red-500"}`}>
              ₹{Math.abs(net).toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </div>

      {/* Per-person breakdown */}
      {summary.people.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
          <h2 className="font-heading font-semibold text-ink-900 mb-3">By Person</h2>
          <div className="flex flex-wrap gap-2">
            {summary.people.map((p) => (
              <span
                key={p.personName}
                className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                  p.status === "owes_you"
                    ? "bg-green-50 text-green-700"
                    : p.status === "you_owe"
                    ? "bg-red-50 text-red-600"
                    : "bg-gray-50 text-gray-500"
                }`}
              >
                {p.personName}: {p.status === "owes_you" ? "+" : p.status === "you_owe" ? "-" : ""}₹
                {Math.abs(p.netAmount).toLocaleString("en-IN")}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        <div className="lg:col-span-2">
          <RecordForm onSubmit={handleSubmit} editingRecord={editing} onCancel={() => setEditing(null)} />

          <div className="flex gap-2 mb-4">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  filter === f.key
                    ? "bg-ink-900 text-white"
                    : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => <div key={i} className="h-14 bg-gray-100 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <RecordList
              records={filtered}
              onEdit={setEditing}
              onDelete={handleDelete}
              onToggleSettle={handleToggleSettle}
            />
          )}
        </div>

        <div className="lg:col-span-1">
          <Calculator />
        </div>
      </div>
    </div>
  );
};

export default Ledger;