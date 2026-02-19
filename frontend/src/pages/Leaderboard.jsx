import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../store'
import Player from '../components/Player'

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([])
  const navigate = useNavigate()
  const { user } = useStore()

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/leaderboard', {
          credentials: 'include'
        })
        const data = await res.json()
        setLeaders(data)
      } catch (err) {
        console.error(err)
      }
    }
    fetchLeaderboard()
  }, [])

  return (
    <div className="screen active">
      <div className="leaderboard-container">
        <button className="back-btn" onClick={() => navigate('/game')}>
          ← Назад к игре
        </button>
        <h1>🏆 Рейтинг лучших 🏆</h1>
        <div className="leaderboard-table">
          <div className="leaderboard-header">
            <span>Место</span>
            <span>Студент</span>
            <span>Баллы</span>
          </div>
          {leaders.map((leader, index) => (
            <Player
              key={index}
              rank={index + 1}
              username={leader.username}
              balance={leader.balance}
              isCurrentUser={leader.username === user}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
