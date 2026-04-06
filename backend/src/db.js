const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.resolve(__dirname, '../data/db.sqlite');
const bd = new Database(dbPath);

bd.prepare(`
  CREATE TABLE IF NOT EXISTS goals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER DEFAULT 0
  )
`).run();

module.exports = bd;
