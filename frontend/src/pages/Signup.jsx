import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'

const Signup = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Пароли не совпадают')
      return
    }

    try {
      const res = await fetch('http://localhost:3000/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error)
        return
      }

      navigate('/login')
    } catch (err) {
      setError('Ошибка соединения')
    }
  }

  return (
    <div className="screen active">
      <div className="auth-container">
        <h1 className="casino-title">🎲 КАСТИНО</h1>
        <div className="auth-tabs">
          <button className="tab-btn" onClick={() => navigate('/login')}>
            Вход
          </button>
          <button className="tab-btn active">
            Регистрация
          </button>
        </div>
        <form className="auth-form active" onSubmit={handleSubmit}>
          {error && <div style={{color: 'red', marginBottom: '10px'}}>{error}</div>}
          <div className="form-group">
            <label>Имя пользователя</label>
            <Input
              type="text"
              placeholder="Придумайте имя"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <Input
              type="email"
              placeholder="Введите email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <Input
              type="password"
              placeholder="Придумайте пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Подтвердите пароль</label>
            <Input
              type="password"
              placeholder="Повторите пароль"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="btn-primary">
            Создать аккаунт
          </Button>
        </form>
      </div>
    </div>
  )
}

export default Signup
