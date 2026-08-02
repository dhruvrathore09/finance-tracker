import { useEffect, useState } from "react";
import api from "../src/api/axios";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import { Receipt } from "lucide-react";

const filters = [
  { key: "all", label: "All" },
  { key: "income", label: "Income" },
  { key: "expense", label: "Expense" },
];

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchTransactions = async () => {
    setLoading(true);
    const { data } = await api.get("/transactions");
    setTransactions(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleSubmit = async (form) => {
    if (editing) {
      await api.put(`/transactions/${editing._id}`, form);
      setEditing(null);
    } else {
      await api.post("/transactions", form);
    }
    fetchTransactions();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this transaction?")) return;
    await api.delete(`/transactions/${id}`);
    fetchTransactions();
  };

  const filtered = filter === "all" ? transactions : transactions.filter((t) => t.type === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex items-center justify-between mb-1">
        <h1 className="font-heading text-xl sm:text-2xl font-bold text-ink-900">Transactions</h1>
      </div>
      <p className="text-sm text-gray-500 mb-6">
        {transactions.length} total transaction{transactions.length !== 1 ? "s" : ""}
      </p>

      <TransactionForm
        onSubmit={handleSubmit}
        editingTransaction={editing}
        onCancel={() => setEditing(null)}
      />

      {/* Filter chips */}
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
          {[1, 2, 3].map((i) => <div key={i} className="h-16 bg-gray-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : filtered.length ? (
        <TransactionList transactions={filtered} onEdit={setEditing} onDelete={handleDelete} />
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-3">
            <Receipt size={24} className="text-gray-300" />
          </div>
          <p className="text-gray-500 font-medium mb-1">No transactions found</p>
          <p className="text-gray-400 text-sm">
            {filter === "all" ? "Add your first transaction above" : `No ${filter} transactions yet`}
          </p>
        </div>
      )}
    </div>
  );
};

export default Transactions;