import { useNavigate } from 'react-router-dom'
import useStore from '../store'

const Header = () => {
  const navigate = useNavigate()
  const { user, balance } = useStore()

  return (
    <header className="game-header">
      <div className="user-info">
        <span className="username">{user}</span>
        <span className="balance">📊 {balance} баллов</span>
      </div>
      <nav className="game-nav">
        <button className="nav-btn" onClick={() => navigate('/leaderboard')}>
          🏆 Рейтинг
        </button>
        <button className="nav-btn" onClick={() => navigate('/logout')}>
          Выход
        </button>
      </nav>
    </header>
  )
}

export default Header
