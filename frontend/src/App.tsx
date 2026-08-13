import { useEffect, useState } from 'react'
import './App.css'
import './styles/portal.css'
import { AuthProvider, useAuth } from './auth/AuthProvider'
import Login from './pages/Login'
import Register from './pages/Register'
import Portal from './pages/Portal'
import ClubEvents from './pages/ClubEvents.tsx'
import EventDetails from './pages/EventDetails.tsx'

// Router uses string paths to allow club/event routes

function Router() {
  const [route, setRoute] = useState<string>(getPath())

  useEffect(() => {
    const onPop = () => setRoute(getPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    window.history.replaceState({}, '', route)
  }, [])

  const navigate = (to: string) => {
    if (to === route) return
    window.history.pushState({}, '', to)
    setRoute(to)
  }

  // simple guard: if user logged in and goes to login/register push to portal
  const { user } = useAuth()
  useEffect(() => {
    if (user && (route === '/login' || route === '/register')) {
      navigate('/portal')
    }
  }, [user])

  return (
    <div className="app-root">
      {route === '/' && (
        <div className="landing" style={{ padding: 48 }}>
          <h1>Campus Events Portal</h1>
          <p className="muted">Centralized college club events</p>
          <div style={{ marginTop: 20 }}>
            <button className="btn primary" onClick={() => navigate('/login')}>Sign in</button>
            <button className="btn" onClick={() => navigate('/register')} style={{ marginLeft: 12 }}>Register</button>
          </div>
        </div>
      )}

      {route === '/login' && <Login onNavigate={navigate} />}
      {route === '/register' && <Register onNavigate={navigate} />}
      {route === '/portal' && <Portal onNavigate={navigate} />}

      {/* club and event routes: /club/:clubId and /club/:clubId/event/:eventId */}
      {route.startsWith('/club/') && !route.includes('/event/') && (
        <ClubEvents onNavigate={navigate} route={route} />
      )}
      {route.includes('/event/') && (
        <EventDetails onNavigate={navigate} route={route} />
      )}
    </div>
  )
}

function getPath(): string {
  return window.location.pathname || '/'
}

export default function App() {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  )
}
