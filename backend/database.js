
const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'smart_ration.db');

const db = new Database(dbPath);

db.pragma('foreign_keys = ON');

console.log('Smart Ration SQLite Database Connected!');

module.exports = db;
