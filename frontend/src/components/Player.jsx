const Player = ({ rank, username, balance, isCurrentUser }) => {
  let rankClass = ''
  let rankDisplay = rank

  if (rank === 1) {
    rankClass = 'rank-1'
    rankDisplay = '🥇 1'
  } else if (rank === 2) {
    rankClass = 'rank-2'
    rankDisplay = '🥈 2'
  } else if (rank === 3) {
    rankClass = 'rank-3'
    rankDisplay = '🥉 3'
  }

  return (
    <div className={`leaderboard-row ${rankClass} ${isCurrentUser ? 'highlight' : ''}`}>
      <span className="rank">{rankDisplay}</span>
      <span className="player">{username}{isCurrentUser ? ' (Вы)' : ''}</span>
      <span className="score">{balance.toLocaleString()}</span>
    </div>
  )
}

export default Player
