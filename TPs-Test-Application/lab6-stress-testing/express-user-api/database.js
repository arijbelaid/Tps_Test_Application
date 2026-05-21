const Database = require("better-sqlite3");

const db = new Database(":memory:");
db.pragma("journal_mode = WAL"); // WAL mode for better concurrency under high load

db.exec(`
    CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL
    )
`);

module.exports = db;
