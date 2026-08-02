import { useEffect, useState } from "react";
import api from "../src/api/axios";
import BudgetCard from "../components/BudgetCard";
import { Target } from "lucide-react";
import { CATEGORIES } from "../src/constants/categories";

const now = new Date();

const Budgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({ category: "", monthlyLimit: "" });
  const [loading, setLoading] = useState(true);

  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  const fetchBudgets = async () => {
    setLoading(true);
    const { data } = await api.get(`/budgets?month=${month}&year=${year}`);
    setBudgets(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/budgets", { ...form, month, year });
    setForm({ category: "", monthlyLimit: "" });
    fetchBudgets();
  };

  const handleDelete = async (id) => {
    if (!confirm("Remove this budget?")) return;
    await api.delete(`/budgets/${id}`);
    fetchBudgets();
  };

  const totalBudgeted = budgets.reduce((sum, b) => sum + b.monthlyLimit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="font-heading text-xl sm:text-2xl font-bold text-ink-900 mb-1">Budgets</h1>
      <p className="text-sm text-gray-500 mb-6">
        {now.toLocaleString("default", { month: "long" })} {year}
      </p>

      {budgets.length > 0 && (
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
            <p className="text-xs text-gray-400 mb-1">Budgeted</p>
            <p className="text-base sm:text-lg font-bold text-ink-900">
              ₹{totalBudgeted.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
            <p className="text-xs text-gray-400 mb-1">Spent</p>
            <p className="text-base sm:text-lg font-bold text-red-500">
              ₹{totalSpent.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
            <p className="text-xs text-gray-400 mb-1">Categories</p>
            <p className="text-base sm:text-lg font-bold text-primary-600">{budgets.length}</p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
      >
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1 block">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1 block">Monthly Limit (₹)</label>
          <input
            type="number"
            name="monthlyLimit"
            value={form.monthlyLimit}
            onChange={handleChange}
            required
            min="0"
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <button
          type="submit"
          className="bg-brand-gradient text-white text-sm font-semibold py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-primary-500/20"
        >
          Set Budget
        </button>
      </form>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : budgets.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {budgets.map((b) => (
            <BudgetCard key={b._id} budget={b} onDelete={handleDelete} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-3">
            <Target size={24} className="text-gray-300" />
          </div>
          <p className="text-gray-500 font-medium mb-1">No budgets set for this month</p>
          <p className="text-gray-400 text-sm">Create one above to start tracking your spending limits</p>
        </div>
      )}
    </div>
  );
};

export default Budgets;