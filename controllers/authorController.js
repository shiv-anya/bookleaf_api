const db = require("../database/db");

exports.getAllAuthors = (req, res) => {
  const query = `
    SELECT 
      a.id,
      a.name,
      IFNULL(SUM(s.quantity * b.royalty_per_sale), 0) as total_earnings,
      IFNULL(SUM(s.quantity * b.royalty_per_sale), 0) 
        - IFNULL((
            SELECT SUM(w.amount)
            FROM withdrawals w
            WHERE w.author_id = a.id
          ), 0) as current_balance
    FROM authors a
    LEFT JOIN books b ON a.id = b.author_id
    LEFT JOIN sales s ON b.id = s.book_id
    GROUP BY a.id
  `;

  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.getAuthorById = (req, res) => {
  const { id } = req.params;

  const authorQuery = `
    SELECT * FROM authors WHERE id = ?
  `;

  db.get(authorQuery, [id], (err, author) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!author) return res.status(404).json({ error: "Author not found" });

    const booksQuery = `
      SELECT 
        b.id,
        b.title,
        b.royalty_per_sale,
        IFNULL(SUM(s.quantity), 0) as total_sold,
        IFNULL(SUM(s.quantity * b.royalty_per_sale), 0) as total_royalty
      FROM books b
      LEFT JOIN sales s ON b.id = s.book_id
      WHERE b.author_id = ?
      GROUP BY b.id
    `;

    db.all(booksQuery, [id], (err, books) => {
      if (err) return res.status(500).json({ error: err.message });

      const totalEarnings = books.reduce(
        (sum, book) => sum + book.total_royalty,
        0
      );

      const withdrawalQuery = `
        SELECT IFNULL(SUM(amount), 0) as total_withdrawn
        FROM withdrawals
        WHERE author_id = ?
      `;

      db.get(withdrawalQuery, [id], (err, withdrawal) => {
        if (err) return res.status(500).json({ error: err.message });

        const currentBalance = totalEarnings - withdrawal.total_withdrawn;

        res.json({
          id: author.id,
          name: author.name,
          email: author.email,
          total_earnings: totalEarnings,
          current_balance: currentBalance,
          total_books: books.length,
          books,
        });
      });
    });
  });
};

exports.getAuthorSales = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT 
      b.title as book_title,
      s.quantity,
      (s.quantity * b.royalty_per_sale) as royalty_earned,
      s.sale_date
    FROM sales s
    JOIN books b ON s.book_id = b.id
    WHERE b.author_id = ?
    ORDER BY s.sale_date DESC
  `;

  db.all(query, [id], (err, sales) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(sales);
  });
};

exports.getAuthorWithdrawals = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT id, amount, status, created_at
    FROM withdrawals
    WHERE author_id = ?
    ORDER BY created_at DESC
  `;

  db.all(query, [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(rows);
  });
};
