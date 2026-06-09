const Database = require('better-sqlite3')
const path = require('path')

const db = new Database(path.join(__dirname, '../../db.sqlite'))

db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    text    TEXT NOT NULL,
    created_at INTEGER DEFAULT (unixepoch())
  )
`)

module.exports = db
