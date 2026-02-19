const express = require('express')
const session = require('express-session')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const bcrypt = require('bcrypt')
const { db, createUser, getUserByUsername, getUserById, updateBalance, getLeaderboard } = require('./db')

const app = express()

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use(session({
  secret: 'super-secret-key-123',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  }
}))

const PAYOUTS = {
  '💯💯💯': 100,
  '🎓🎓🎓': 50,
  '🔥🔥🔥': 25,
  '🧠🧠🧠': 15,
  '📚📚📚': 10,
  '✏️✏️✏️': 8,
  '❌❌❌': 0,
}

const SYMBOLS = ['📚', '✏️', '🧠', '🎓', '🔥', '💯', '❌']

function getCombinationMultiplier(symbols) {
  const combo = symbols.join('')
  return PAYOUTS[combo] || 0
}

let csrfTokens = {}

app.get('/csrf-token', (req, res) => {
  const token = Math.random().toString(36).substring(2)
  csrfTokens[req.sessionID] = token
  res.json({ csrfToken: token })
})

app.post('/auth/signup', async (req, res) => {
  const { username, email, password } = req.body

  console.log('Signup request:', { username, email })

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Все поля обязательны' })
  }

  try {
    createUser(username, email, password)
    console.log('User created successfully:', username)
    res.json({ message: 'Регистрация успешна' })
  } catch (err) {
    console.error('Signup error:', err)
    res.status(400).json({ error: 'Пользователь уже существует' })
  }
})

app.post('/auth/login', (req, res) => {
  const { username, password } = req.body

  const user = getUserByUsername(username)
  if (!user) {
    return res.status(401).json({ error: 'Неверные данные' })
  }

  const isValid = bcrypt.compareSync(password, user.password)
  if (!isValid) {
    return res.status(401).json({ error: 'Неверные данные' })
  }

  req.session.userId = user.id
  res.json({ message: 'Вход выполнен', username: user.username, balance: user.balance })
})

app.get('/auth/check', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ authenticated: false })
  }

  const user = getUserById(req.session.userId)
  if (!user) {
    return res.status(401).json({ authenticated: false })
  }

  res.json({ authenticated: true, username: user.username, balance: user.balance })
})

app.post('/auth/logout', (req, res) => {
  req.session.destroy()
  res.json({ message: 'Выход выполнен' })
})

app.post('/api/spin', (req, res) => {
  const { bet, csrfToken } = req.body

  if (!req.session.userId) {
    return res.status(401).json({ error: 'Не авторизован' })
  }

  if (csrfTokens[req.sessionID] !== csrfToken) {
    return res.status(403).json({ error: 'Неверный CSRF токен' })
  }

  if (![10, 50, 100].includes(bet)) {
    return res.status(400).json({ error: 'Недопустимая ставка' })
  }

  try {
    const user = db.prepare('SELECT balance FROM users WHERE id = ?').get(req.session.userId)
    if (!user || user.balance < bet) {
      return res.status(400).json({ error: 'Недостаточно баллов' })
    }

    const resultSymbols = Array.from(
      { length: 3 },
      () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    )
    const multiplier = getCombinationMultiplier(resultSymbols)
    const winAmount = multiplier * bet

    const newBalance = user.balance - bet + winAmount
    db.prepare('UPDATE users SET balance = ? WHERE id = ?').run(
      newBalance,
      req.session.userId,
    )

    res.json({
      symbols: resultSymbols,
      winAmount,
      isWin: winAmount > 0,
      newBalance,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка сервера' })
  }
})

app.get('/api/leaderboard', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Не авторизован' })
  }

  const leaders = getLeaderboard()
  res.json(leaders)
})

app.listen(3000, () => {
  console.log('Сервер запущен на порту 3000')
})
