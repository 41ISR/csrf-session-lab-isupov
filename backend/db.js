const Database = require('better-sqlite3')
const bcrypt = require('bcrypt')

const db = new Database('database.db')

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    balance INTEGER DEFAULT 1000
  )
`)

function createUser(username, email, password) {
  const hashedPassword = bcrypt.hashSync(password, 10)
  const stmt = db.prepare('INSERT INTO users (username, email, password) VALUES (?, ?, ?)')
  return stmt.run(username, email, hashedPassword)
}

function getUserByUsername(username) {
  const stmt = db.prepare('SELECT * FROM users WHERE username = ?')
  return stmt.get(username)
}

function getUserById(id) {
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?')
  return stmt.get(id)
}

function updateBalance(userId, newBalance) {
  const stmt = db.prepare('UPDATE users SET balance = ? WHERE id = ?')
  return stmt.run(newBalance, userId)
}

function getLeaderboard() {
  const stmt = db.prepare('SELECT username, balance FROM users ORDER BY balance DESC LIMIT 10')
  return stmt.all()
}

module.exports = {
  db,
  createUser,
  getUserByUsername,
  getUserById,
  updateBalance,
  getLeaderboard
}
