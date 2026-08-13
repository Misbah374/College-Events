// React import not required with new JSX transform
import { useAuth } from '../auth/AuthProvider'
import SidebarCalendar from '../components/SidebarCalendar'
import ClubList from '../components/ClubList'

export default function Portal({ onNavigate }: { onNavigate: (to: string) => void }) {
  const { user, logout } = useAuth()

  return (
    <div className="portal-root">
      <aside className="portal-sidebar">
        <div className="brand">
          <strong>Campus Events</strong>
          <div className="muted small">College Portal</div>
        </div>
        <div className="user-card">
          <div className="user-name">{user?.name}</div>
          <div className="muted">{user?.role.replaceAll('_', ' ')}</div>
          <button className="btn" onClick={() => { logout(); onNavigate('/login') }}>Sign out</button>
        </div>

        <div className="calendar-wrap">
          <SidebarCalendar />
        </div>
      </aside>

      <main className="portal-main">
        <header className="portal-header">
          <h2>Clubs</h2>
          <p className="muted">Browse clubs and upcoming events (mock data)</p>
        </header>

        <section className="portal-content">
          <ClubList onSelect={(id: string)=> onNavigate(`/club/${id}`)} />
        </section>
      </main>
    </div>
  )
}
