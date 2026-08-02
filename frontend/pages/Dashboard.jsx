import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../src/api/axios";
import SummaryCards from "../components/SummaryCards";
import Calculator from "../components/Calculator";
import { useAuth } from "../context/AuthContext";
import { ArrowRight, Receipt } from "lucide-react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from "recharts";

const COLORS = ["#059669", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4", "#a855f7", "#ec4899"];

const Dashboard = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [breakdown, setBreakdown] = useState([]);
  const [trend, setTrend] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [s, b, t, r] = await Promise.all([
          api.get("/dashboard/summary"),
          api.get("/dashboard/category-breakdown"),
          api.get("/dashboard/monthly-trend"),
          api.get("/transactions"),
        ]);
        setSummary(s.data);
        setBreakdown(b.data);
        setTrend(t.data);
        setRecent(r.data.slice(0, 5));
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const firstName = user?.name?.split(" ")[0];

  const savingsRate = summary.income > 0
    ? Math.max(0, Math.round((summary.balance / summary.income) * 100))
    : null;

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="animate-pulse space-y-4">
          <div className="h-28 bg-gray-200 rounded-2xl" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <div key={i} className="h-24 bg-gray-200 rounded-2xl" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Gradient welcome banner */}
      <div className="relative bg-brand-gradient rounded-2xl p-6 sm:p-8 mb-6 overflow-hidden">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full" />
        <div className="absolute -right-2 bottom-0 w-24 h-24 bg-white/10 rounded-full" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <h1 className="font-heading text-xl sm:text-2xl font-bold text-white mb-1">
              Welcome back, {firstName} 👋
            </h1>
            <p className="text-sm text-white/80">Here's your financial overview for today</p>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs text-white/70">Savings Rate</p>
            <p className="font-heading text-3xl font-bold text-white">
              {savingsRate === null ? "—" : `${savingsRate}%`}
            </p>
            {savingsRate === null && (
              <p className="text-[11px] text-white/60 mt-0.5">Add income to see this</p>
            )}
          </div>
        </div>
      </div>

      <SummaryCards summary={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="font-heading font-semibold text-ink-900 mb-4">Spending by Category</h2>
          {breakdown.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={breakdown}
                  dataKey="total"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label={(entry) => entry.category}
                >
                  {breakdown.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart text="No expense data yet" sub="Add a transaction to see this chart" />
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="font-heading font-semibold text-ink-900 mb-4">Monthly Trend</h2>
          {trend.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f1" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart text="No data yet" sub="Trends appear once you log transactions" />
          )}
        </div>
      </div>

      {/* Recent transactions + Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-ink-900">Recent Transactions</h2>
            <Link
              to="/transactions"
              className="flex items-center gap-1 text-xs font-medium text-primary-600 hover:underline"
            >
              View all <ArrowRight size={13} />
            </Link>
          </div>

          {recent.length ? (
            <div className="space-y-1">
              {recent.map((t) => (
                <div
                  key={t._id}
                  className="flex items-center justify-between py-2.5 px-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        t.type === "income" ? "bg-green-50" : "bg-red-50"
                      }`}
                    >
                      <Receipt size={16} className={t.type === "income" ? "text-green-600" : "text-red-500"} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink-800">{t.category}</p>
                      <p className="text-xs text-gray-400">
                        {new Date(t.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-semibold ${t.type === "income" ? "text-green-600" : "text-red-500"}`}
                  >
                    {t.type === "income" ? "+" : "-"}₹{t.amount.toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyChart text="No transactions yet" sub="Your recent activity will show up here" />
          )}
        </div>

        <div className="lg:col-span-1">
          <Calculator />
        </div>
      </div>
    </div>
  );
};

const EmptyChart = ({ text, sub }) => (
  <div className="py-14 text-center">
    <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-3">
      <Receipt size={20} className="text-gray-300" />
    </div>
    <p className="text-gray-400 text-sm">{text}</p>
    <p className="text-gray-300 text-xs mt-1">{sub}</p>
  </div>
);

export default Dashboard;