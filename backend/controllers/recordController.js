const Record = require("../models/Record");

// @desc  Get all records for logged-in user, plus per-person balance summary
// @route GET /api/records
const getRecords = async (req, res) => {
  try {
    const records = await Record.find({ user: req.user._id }).sort({ date: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get balance summary grouped by person
// @route GET /api/records/summary
const getSummary = async (req, res) => {
  try {
    const records = await Record.find({ user: req.user._id, settled: false });

    const map = {};
    records.forEach((r) => {
      if (!map[r.personName]) map[r.personName] = { personName: r.personName, netAmount: 0 };
      // "take" = they owe you (+), "give" = you owe them (-)
      map[r.personName].netAmount += r.type === "take" ? r.amount : -r.amount;
    });

    const summary = Object.values(map).map((p) => ({
      personName: p.personName,
      netAmount: Math.round(p.netAmount * 100) / 100,
      status: p.netAmount > 0 ? "owes_you" : p.netAmount < 0 ? "you_owe" : "settled",
    }));

    const totalYouAreOwed = summary.filter((p) => p.netAmount > 0).reduce((s, p) => s + p.netAmount, 0);
    const totalYouOwe = summary.filter((p) => p.netAmount < 0).reduce((s, p) => s + Math.abs(p.netAmount), 0);

    res.json({ people: summary, totalYouAreOwed, totalYouOwe });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Create a record
// @route POST /api/records
const createRecord = async (req, res) => {
  try {
    const { personName, type, amount, description, date } = req.body;

    if (!personName || !type || !amount) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const record = await Record.create({
      user: req.user._id,
      personName,
      type,
      amount,
      description,
      date: date || Date.now(),
    });

    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Update a record
// @route PUT /api/records/:id
const updateRecord = async (req, res) => {
  try {
    const record = await Record.findOne({ _id: req.params.id, user: req.user._id });
    if (!record) return res.status(404).json({ message: "Record not found" });

    Object.assign(record, req.body);
    const updated = await record.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Mark a record as settled/unsettled
// @route PATCH /api/records/:id/settle
const toggleSettled = async (req, res) => {
  try {
    const record = await Record.findOne({ _id: req.params.id, user: req.user._id });
    if (!record) return res.status(404).json({ message: "Record not found" });

    record.settled = !record.settled;
    const updated = await record.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Delete a record
// @route DELETE /api/records/:id
const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Record removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecords, getSummary, createRecord, updateRecord, toggleSettled, deleteRecord };