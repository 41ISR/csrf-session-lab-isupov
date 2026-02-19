import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../store'

const Logout = () => {
  const navigate = useNavigate()
  const { logout } = useStore()

  useEffect(() => {
    const performLogout = async () => {
      try {
        await fetch('http://localhost:3000/auth/logout', {
          method: 'POST',
          credentials: 'include'
        })
        logout()
        navigate('/login')
      } catch (err) {
        console.error(err)
      }
    }
    performLogout()
  }, [logout, navigate])

  return (
    <div className="screen active">
      <div className="auth-container">
        <h1 className="casino-title">Выход...</h1>
      </div>
    </div>
  )
}

export default Logout
