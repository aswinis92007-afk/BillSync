const db = require('../db/connection');

function getBills(req, res) {
  const userId = req.userId;
  const query = 'SELECT * FROM bills WHERE user_id = ? ORDER BY due_date ASC';

  db.query(query, [userId], (err, results) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch bills' });

    const bills = results.map(b => ({
      ...b,
      dueDate: b.due_date.toISOString().split('T')[0],
    }));

    res.json(bills);
  });
}

function addBill(req, res) {
  const userId = req.userId;
  const { name, amount, dueDate, category, email } = req.body;

  if (!name || !amount || !dueDate) {
    return res.status(400).json({ error: 'name, amount, dueDate are required' });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

  let status = 'soon';
  if (diffDays < 0) status = 'overdue';

  const query = `
    INSERT INTO bills (user_id, name, amount, due_date, category, email, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(query, [userId, name, amount, dueDate, category || 'Other', email || '', status], (err, result) => {
    if (err) return res.status(500).json({ error: 'Failed to add bill' });

    res.status(201).json({
      message: 'Bill added',
      bill: {
        id: result.insertId,
        user_id: userId,
        name,
        amount,
        dueDate,
        category: category || 'Other',
        email: email || '',
        status,
      }
    });
  });
}

function markPaid(req, res) {
  const userId = req.userId;
  const billId = req.params.id;
  const query = 'UPDATE bills SET status = ? WHERE id = ? AND user_id = ?';

  db.query(query, ['paid', billId, userId], (err, result) => {
    if (err) return res.status(500).json({ error: 'Failed to update bill' });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Bill not found' });
    res.json({ message: 'Marked as paid' });
  });
}

function deleteBill(req, res) {
  const userId = req.userId;
  const billId = req.params.id;
  const query = 'DELETE FROM bills WHERE id = ? AND user_id = ?';

  db.query(query, [billId, userId], (err, result) => {
    if (err) return res.status(500).json({ error: 'Failed to delete bill' });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Bill not found' });
    res.json({ message: 'Bill deleted' });
  });
}

module.exports = { getBills, addBill, markPaid, deleteBill };