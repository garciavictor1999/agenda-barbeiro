const sqlite3 = require('sqlite3').verbose()
const path = require('path')
const db_path = path.join(__dirname, '../../resources/database.db') 
const db = new sqlite3.Database(db_path)

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS stylist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      phone TEXT
    )
  `)
})

module.exports = db
