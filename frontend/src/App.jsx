import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import useStore from './store'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Game from './pages/Game'
import Leaderboard from './pages/Leaderboard'
import Logout from './pages/Logout'

function App() {
  const { user, setUser, setBalance } = useStore()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('http://localhost:3000/auth/check', {
          credentials: 'include'
        })
        if (res.ok) {
          const data = await res.json()
          if (data.authenticated) {
            setUser(data.username)
            setBalance(data.balance)
          }
        }
      } catch (err) {
        console.error(err)
      }
    }
    checkAuth()
  }, [setUser, setBalance])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/game" element={user ? <Game /> : <Navigate to="/login" />} />
        <Route path="/leaderboard" element={user ? <Leaderboard /> : <Navigate to="/login" />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/" element={<Navigate to={user ? "/game" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
