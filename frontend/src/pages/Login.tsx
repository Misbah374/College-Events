import React, { useState } from 'react'
import { useAuth, getMockUsersPublic } from '../auth/AuthProvider'

export default function Login({ onNavigate }: { onNavigate: (to: string) => void }) {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(email.trim(), password)
      onNavigate('/portal')
    } catch (err: any) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const quick = (email: string) => {
    setEmail(email)
    setPassword('password')
  }

  const mocks = getMockUsersPublic()

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Sign in</h2>
        <p className="muted">Use your college email or student ID to sign in.</p>
        <form onSubmit={submit} className="auth-form">
          <label>
            College Email / Student ID
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          </label>
          <label>
            Password
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
          </label>

          {error && <div className="form-error">{error}</div>}

          <div className="auth-actions">
            <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
            <div className="links">
              <a onClick={() => onNavigate('/register')}>Register</a>
              <a onClick={() => alert('Forgot password is not implemented for mock UI.')}>Forgot Password</a>
            </div>
          </div>
        </form>

        <hr />
        <div className="quick-login">
          <div className="muted">Quick sign-in for testing</div>
          <div className="quick-list">
            {mocks.map((m) => (
              <button key={m.id} className="btn" onClick={() => quick(m.email)}>{m.name} — {m.role}</button>
            ))}
            <button className="btn" onClick={() => { setEmail(''); setPassword('') }}>Clear</button>
          </div>
        </div>
      </div>
    </div>
  )
}
