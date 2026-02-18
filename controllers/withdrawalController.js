const db = require("../database/db");

exports.createWithdrawal = (req, res) => {
  const { author_id, amount } = req.body;

  if (!author_id || !amount)
    return res.status(400).json({ error: "author_id and amount required" });

  if (amount < 500)
    return res.status(400).json({ error: "Minimum withdrawal is ₹500" });

  db.get("SELECT * FROM authors WHERE id = ?", [author_id], (err, author) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!author) return res.status(404).json({ error: "Author not found" });

    const earningsQuery = `
      SELECT IFNULL(SUM(s.quantity * b.royalty_per_sale), 0) as total
      FROM books b
      LEFT JOIN sales s ON b.id = s.book_id
      WHERE b.author_id = ?
    `;

    db.get(earningsQuery, [author_id], (err, earnings) => {
      if (err) return res.status(500).json({ error: err.message });

      db.get(
        "SELECT IFNULL(SUM(amount), 0) as withdrawn FROM withdrawals WHERE author_id = ?",
        [author_id],
        (err, withdrawn) => {
          if (err) return res.status(500).json({ error: err.message });

          const currentBalance = earnings.total - withdrawn.withdrawn;

          if (amount > currentBalance)
            return res
              .status(400)
              .json({ error: "Amount exceeds current balance" });

          const createdAt = new Date().toISOString();

          db.run(
            `INSERT INTO withdrawals (author_id, amount, status, created_at)
             VALUES (?, ?, 'pending', ?)`,
            [author_id, amount, createdAt],
            function (err) {
              if (err) return res.status(500).json({ error: err.message });

              res.status(201).json({
                id: this.lastID,
                author_id,
                amount,
                status: "pending",
                created_at: createdAt,
                new_balance: currentBalance - amount,
              });
            }
          );
        }
      );
    });
  });
};
