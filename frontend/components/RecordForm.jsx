import { useState, useEffect } from "react";

const defaultForm = { personName: "", type: "take", amount: "", description: "", date: "" };

const RecordForm = ({ onSubmit, editingRecord, onCancel }) => {
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (editingRecord) {
      setForm({ ...editingRecord, date: editingRecord.date?.slice(0, 10) });
    } else {
      setForm(defaultForm);
    }
  }, [editingRecord]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(defaultForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6 space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <div>
          <label className="text-xs font-medium text-gray-500">Person's Name</label>
          <input
            type="text"
            name="personName"
            value={form.personName}
            onChange={handleChange}
            required
            placeholder="e.g. Rahul, Mom..."
            className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500">Type</label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="take">Take</option>
            <option value="give">Give</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500">Amount</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            required
            min="0"
            className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500">Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 rounded-lg transition-colors"
          >
            {editingRecord ? "Update" : "Add"}
          </button>
          {editingRecord && (
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-gray-500">Description (optional)</label>
        <input
          type="text"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="e.g. Dinner split, lent for movie tickets..."
          className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>
    </form>
  );
};

export default RecordForm;