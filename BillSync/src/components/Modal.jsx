import { useState } from "react";

const EMPTY_FORM = { name: "", amount: "", dueDate: "", email: "", category: "" };

function Modal({ onClose, onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);

  const today = new Date().toISOString().split("T")[0];

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  function handleSubmit() {
    if (!form.name || !form.amount || !form.dueDate || !form.email) {
      return; // parent Toast handles this; or you can add inline feedback
    }
    onAdd({ ...form, amount: parseFloat(form.amount) });
    setForm(EMPTY_FORM);
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        {/* Header */}
        <div className="modal-head">
          <div className="modal-title">Add New Bill</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Bill Name */}
        <div className="form-group">
          <label className="form-label">BILL NAME</label>
          <input
            className="form-input"
            placeholder="e.g. Netflix, Electricity..."
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        {/* Amount + Due Date side by side */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">AMOUNT (₹)</label>
            <input
              className="form-input"
              type="number"
              placeholder="0.00"
              min="0"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">DUE DATE</label>
            <input
              className="form-input"
              type="date"
              min={today}
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            />
          </div>
        </div>

        {/* Email */}
        <div className="form-group">
          <label className="form-label">EMAIL FOR REMINDERS</label>
          <input
            className="form-input"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        {/* Category */}
        <div className="form-group">
          <label className="form-label">CATEGORY</label>
          <select
            className="form-input"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="">Select category</option>
            <option value="Entertainment">🎵 Entertainment</option>
            <option value="Utilities">⚡ Utilities</option>
            <option value="Cloud">☁️ Cloud</option>
            <option value="Internet">🌐 Internet</option>
            <option value="Insurance">🛡️ Insurance</option>
            <option value="Rent">🏠 Rent</option>
            <option value="Food">🍔 Food</option>
            <option value="Other">📦 Other</option>
          </select>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-add" onClick={handleSubmit}>Add Bill ✓</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;