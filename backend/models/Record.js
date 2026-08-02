const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    personName: { type: String, required: true, trim: true },
    type: { type: String, enum: ["give", "take"], required: true }, // give = you owe them, take = they owe you
    amount: { type: Number, required: true, min: 0 },
    description: { type: String, trim: true, default: "" },
    settled: { type: Boolean, default: false },
    date: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true }
);

recordSchema.index({ user: 1, personName: 1 });

module.exports = mongoose.model("Record", recordSchema);