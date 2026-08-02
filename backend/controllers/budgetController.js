const Budget = require("../models/Budget");
const Transaction = require("../models/Transaction");

// @desc  Get budgets for a given month/year, with amount already spent
// @route GET /api/budgets?month=7&year=2026
const getBudgets = async (req, res) => {
  try {
    const month = parseInt(req.query.month) || new Date().getMonth() + 1;
    const year = parseInt(req.query.year) || new Date().getFullYear();

    const budgets = await Budget.find({ user: req.user._id, month, year });

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    // Aggregate actual spend per category for that month
    const spendByCategory = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          type: "expense",
          date: { $gte: startDate, $lte: endDate },
        },
      },
      { $group: { _id: "$category", spent: { $sum: "$amount" } } },
    ]);

    const spentMap = {};
    spendByCategory.forEach((s) => (spentMap[s._id] = s.spent));

    const result = budgets.map((b) => ({
      _id: b._id,
      category: b.category,
      monthlyLimit: b.monthlyLimit,
      month: b.month,
      year: b.year,
      spent: spentMap[b.category] || 0,
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Create or update a budget for a category/month/year
// @route POST /api/budgets
const setBudget = async (req, res) => {
  try {
    const { category, monthlyLimit, month, year } = req.body;

    if (!category || monthlyLimit == null || !month || !year) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, category, month, year },
      { monthlyLimit },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Delete a budget
// @route DELETE /api/budgets/:id
const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.json({ message: "Budget removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBudgets, setBudget, deleteBudget };