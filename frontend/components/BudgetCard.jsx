const BudgetCard = ({ budget, onDelete }) => {
  const percent = Math.min((budget.spent / budget.monthlyLimit) * 100, 100);
  const isOver = budget.spent > budget.monthlyLimit;
  const barColor = isOver ? "bg-red-500" : percent > 80 ? "bg-yellow-500" : "bg-primary-600";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-800">{budget.category}</h3>
        <button
          onClick={() => onDelete(budget._id)}
          className="text-xs text-gray-400 hover:text-red-500"
        >
          Remove
        </button>
      </div>
      <p className="text-sm text-gray-500 mb-3">
        ₹{budget.spent.toLocaleString("en-IN")} of ₹{budget.monthlyLimit.toLocaleString("en-IN")}
      </p>
      <div className="w-full bg-gray-100 rounded-full h-2.5">
        <div
          className={`h-2.5 rounded-full ${barColor} transition-all`}
          style={{ width: `${percent}%` }}
        />
      </div>
      {isOver && (
        <p className="text-xs text-red-500 mt-2 font-medium">Over budget!</p>
      )}
    </div>
  );
};

export default BudgetCard;