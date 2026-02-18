const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.sqlite", (err) => {
  if (err) console.error(err.message);
  else console.log("Connected to SQLite database.");
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS authors (
      id INTEGER PRIMARY KEY,
      name TEXT,
      email TEXT,
      bank_account TEXT,
      ifsc TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY,
      title TEXT,
      author_id INTEGER,
      royalty_per_sale INTEGER,
      FOREIGN KEY(author_id) REFERENCES authors(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      book_id INTEGER,
      quantity INTEGER,
      sale_date TEXT,
      FOREIGN KEY(book_id) REFERENCES books(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS withdrawals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_id INTEGER,
      amount INTEGER,
      status TEXT,
      created_at TEXT,
      FOREIGN KEY(author_id) REFERENCES authors(id)
    )
  `);
});

module.exports = db;
