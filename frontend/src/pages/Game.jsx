import { useState, useEffect } from 'react'
import useStore from '../store'
import Header from '../components/Header'
import SlotMachine from '../components/SlotMachine'
import PayoutTable from '../components/PayoutTable'

const Game = () => {
  const [currentBet, setCurrentBet] = useState(10)
  const [isSpinning, setIsSpinning] = useState(false)
  const [reelResults, setReelResults] = useState(['📚', '✏️', '🧠'])
  const [message, setMessage] = useState('')
  const { balance, setBalance, csrfToken, setCsrfToken } = useStore()

  useEffect(() => {
    const fetchCsrfToken = async () => {
      try {
        const res = await fetch('http://localhost:3000/csrf-token', {
          credentials: 'include'
        })
        const data = await res.json()
        setCsrfToken(data.csrfToken)
      } catch (err) {
        console.error(err)
      }
    }
    fetchCsrfToken()
  }, [setCsrfToken])

  const spin = async () => {
    if (balance < currentBet) {
      setMessage('❌ Недостаточно баллов')
      return
    }

    setIsSpinning(true)
    setMessage('')

    try {
      const res = await fetch('http://localhost:3000/api/spin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ bet: currentBet, csrfToken })
      })

      const data = await res.json()

      if (!res.ok) {
        setMessage(`❌ ${data.error}`)
        setIsSpinning(false)
        return
      }

      animateAndSetResult(data.symbols, data.winAmount, data.isWin)
      setBalance(data.newBalance)
    } catch (err) {
      console.error(err)
      setMessage('❌ Ошибка соединения с сервером')
      setIsSpinning(false)
    }
  }

  const animateAndSetResult = (symbols, winAmount, isWin) => {
    setTimeout(() => {
      setReelResults(symbols)

      if (isWin) {
        setMessage(`🎉 ПОЗДРАВЛЯЕМ! Вы получили ${winAmount} баллов! 🎉`)
      } else {
        setMessage('😢 Не повезло! Попробуйте еще раз!')
      }

      setIsSpinning(false)
    }, 1000)
  }

  const selectBet = (amount) => {
    if (!isSpinning) setCurrentBet(amount)
  }

  return (
    <div className="screen active">
      <div className="game-container">
        <Header />

        <div className="slot-machine">
          <div className="slot-machine-header">
            <h2>🎲 КАСТИНО 🎲</h2>
          </div>
          <SlotMachine symbols={reelResults} isSpinning={isSpinning} />
          <div className="win-message">{message}</div>
          <div className="bet-section">
            <h3>Выберите ставку</h3>
            <div className="bet-buttons">
              {[10, 50, 100].map((amount) => (
                <button
                  key={amount}
                  className={`bet-btn ${currentBet === amount ? 'active' : ''}`}
                  onClick={() => selectBet(amount)}
                  disabled={isSpinning}>
                  <span className="bet-amount">{amount}</span>
                  <span className="bet-label">баллов</span>
                </button>
              ))}
            </div>
          </div>
          <button
            className="spin-btn"
            onClick={spin}
            disabled={isSpinning || balance < currentBet}>
            <span className="spin-text">КРУТИТЬ</span>
            <span className="spin-cost">Стоимость: {currentBet} баллов</span>
          </button>
        </div>

        <PayoutTable />
      </div>
    </div>
  )
}

export default Game
