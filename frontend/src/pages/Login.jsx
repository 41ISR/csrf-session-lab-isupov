import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../store'
import Input from '../components/Input'
import Button from '../components/Button'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setUser, setBalance } = useStore()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const res = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error)
        return
      }

      setUser(data.username)
      setBalance(data.balance)
      navigate('/game')
    } catch (err) {
      setError('Ошибка соединения')
    }
  }

  return (
    <div className="screen active">
      <div className="auth-container">
        <h1 className="casino-title">🎲 КАСТИНО</h1>
        <div className="auth-tabs">
          <button className="tab-btn active">
            Вход
          </button>
          <button className="tab-btn" onClick={() => navigate('/signup')}>
            Регистрация
          </button>
        </div>
        <form className="auth-form active" onSubmit={handleSubmit}>
          {error && <div style={{color: 'red', marginBottom: '10px'}}>{error}</div>}
          <div className="form-group">
            <label>Имя пользователя</label>
            <Input
              type="text"
              placeholder="Введите имя"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <Input
              type="password"
              placeholder="Введите пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="btn-primary">
            Войти
          </Button>
        </form>
      </div>
    </div>
  )
}

export default Login
