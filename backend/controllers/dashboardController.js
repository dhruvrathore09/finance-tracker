const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");

// @desc  Overall summary - total income, expense, balance
// @route GET /api/dashboard/summary
const getSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    const result = await Transaction.aggregate([
      { $match: { user: userId } },
      { $group: { _id: "$type", total: { $sum: "$amount" } } },
    ]);

    let income = 0;
    let expense = 0;
    result.forEach((r) => {
      if (r._id === "income") income = r.total;
      if (r._id === "expense") expense = r.total;
    });

    res.json({ income, expense, balance: income - expense });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Expense breakdown by category (for pie chart)
// @route GET /api/dashboard/category-breakdown
const getCategoryBreakdown = async (req, res) => {
  try {
    const breakdown = await Transaction.aggregate([
      { $match: { user: req.user._id, type: "expense" } },
      { $group: { _id: "$category", total: { $sum: "$amount" } } },
      { $sort: { total: -1 } },
    ]);

    res.json(breakdown.map((b) => ({ category: b._id, total: b.total })));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Monthly income vs expense trend (for bar/line chart)
// @route GET /api/dashboard/monthly-trend
const getMonthlyTrend = async (req, res) => {
  try {
    const trend = await Transaction.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
            type: "$type",
          },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    // reshape into { month: "2026-07", income, expense }
    const map = {};
    trend.forEach((t) => {
      const key = `${t._id.year}-${String(t._id.month).padStart(2, "0")}`;
      if (!map[key]) map[key] = { month: key, income: 0, expense: 0 };
      map[key][t._id.type] = t.total;
    });

    res.json(Object.values(map));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSummary, getCategoryBreakdown, getMonthlyTrend };