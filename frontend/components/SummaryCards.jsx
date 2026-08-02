import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

const Card = ({ label, value, color, bg, Icon }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex-1 flex items-center gap-4">
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
      <Icon size={20} className={color} />
    </div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className={`text-lg sm:text-xl font-bold ${color}`}>
        ₹{value.toLocaleString("en-IN")}
      </p>
    </div>
  </div>
);

const SummaryCards = ({ summary }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <Card label="Total Balance" value={summary.balance} color="text-primary-700" bg="bg-primary-50" Icon={Wallet} />
      <Card label="Total Income" value={summary.income} color="text-green-600" bg="bg-green-50" Icon={TrendingUp} />
      <Card label="Total Expense" value={summary.expense} color="text-red-500" bg="bg-red-50" Icon={TrendingDown} />
    </div>
  );
};

export default SummaryCards;