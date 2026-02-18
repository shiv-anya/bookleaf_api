const db = require("./database/db");

db.serialize(() => {
  db.run("DELETE FROM authors");
  db.run("DELETE FROM books");
  db.run("DELETE FROM sales");
  db.run("DELETE FROM withdrawals");

  db.run(
    `INSERT INTO authors VALUES (1, 'Priya Sharma', 'priya@email.com', '1234567890', 'HDFC0001234')`
  );
  db.run(
    `INSERT INTO authors VALUES (2, 'Rahul Verma', 'rahul@email.com', '0987654321', 'ICIC0005678')`
  );
  db.run(
    `INSERT INTO authors VALUES (3, 'Anita Desai', 'anita@email.com', '5678901234', 'SBIN0009012')`
  );

  db.run(`INSERT INTO books VALUES (1, 'The Silent River', 1, 45)`);
  db.run(`INSERT INTO books VALUES (2, 'Midnight in Mumbai', 1, 60)`);
  db.run(`INSERT INTO books VALUES (3, 'Code & Coffee', 2, 75)`);
  db.run(`INSERT INTO books VALUES (4, 'Startup Diaries', 2, 50)`);
  db.run(`INSERT INTO books VALUES (5, 'Poetry of Pain', 2, 30)`);
  db.run(`INSERT INTO books VALUES (6, 'Garden of Words', 3, 40)`);

  db.run(
    `INSERT INTO sales (book_id, quantity, sale_date) VALUES (1, 25, '2025-01-05')`
  );
  db.run(
    `INSERT INTO sales (book_id, quantity, sale_date) VALUES (1, 40, '2025-01-12')`
  );
  db.run(
    `INSERT INTO sales (book_id, quantity, sale_date) VALUES (2, 15, '2025-01-08')`
  );
  db.run(
    `INSERT INTO sales (book_id, quantity, sale_date) VALUES (3, 60, '2025-01-03')`
  );
  db.run(
    `INSERT INTO sales (book_id, quantity, sale_date) VALUES (3, 45, '2025-01-15')`
  );
  db.run(
    `INSERT INTO sales (book_id, quantity, sale_date) VALUES (4, 30, '2025-01-10')`
  );
  db.run(
    `INSERT INTO sales (book_id, quantity, sale_date) VALUES (5, 20, '2025-01-18')`
  );
  db.run(
    `INSERT INTO sales (book_id, quantity, sale_date) VALUES (6, 10, '2025-01-20')`
  );
});
